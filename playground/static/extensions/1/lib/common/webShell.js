/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { EventEmitter, commands, window } from 'vscode';
import { Filetype, PseudoterminalState } from '@vscode/wasm-wasi/v1';
import RAL from './ral';
import { nextLine } from './stdio';
const paths = RAL().path;
export class WebShell {
    static contributions;
    static commandHandlers;
    static rootFs;
    static userBin;
    // Fired whenever a command handler is registered or unregistered, since that mutates the
    // `/usr/bin` memory mount directly rather than through `workspace.fs` - a caller that
    // caches a snapshot of the whole root filesystem (see `CoreUtils.filesystemBridge`) has no
    // other way to learn that `/usr/bin`'s contents just changed.
    static _onDidChangeCommands = new EventEmitter();
    static onDidChangeCommands = WebShell._onDidChangeCommands.event;
    static async initialize(wasm, contributions) {
        this.contributions = contributions;
        this.commandHandlers = new Map();
        this.userBin = await wasm.createMemoryFileSystem();
        const fsContributions = WebShell.contributions.getDirectoryMountPoints().map(entry => ({ kind: 'extensionLocation', extension: entry.extension, path: entry.path, mountPoint: entry.mountPoint }));
        const mountPoints = [
            { kind: 'workspaceFolder' },
            { kind: 'memoryFileSystem', fileSystem: this.userBin, mountPoint: '/usr/bin' },
            ...fsContributions
        ];
        this.rootFs = await wasm.createRootFileSystem(mountPoints);
        for (const contribution of this.contributions.getCommandMountPoints()) {
            this.registerCommandContribution(contribution);
        }
        this.contributions.onChanged((event) => {
            for (const add of event.commands.added) {
                this.registerCommandContribution(add);
            }
            for (const remove of event.commands.removed) {
                this.unregisterCommandContribution(remove);
            }
        });
    }
    static registerCommandContribution(contribution) {
        const basename = paths.basename(contribution.mountPoint);
        const dirname = paths.dirname(contribution.mountPoint);
        if (dirname === '/usr/bin') {
            this.registerCommandHandler(basename, async (command, args, cwd, stdio, rootFileSystem) => {
                await contribution.extension.activate();
                return commands.executeCommand(contribution.command, command, args, cwd, stdio, rootFileSystem);
            });
        }
    }
    static unregisterCommandContribution(contribution) {
        const basename = paths.basename(contribution.mountPoint);
        this.unregisterCommandHandler(basename);
    }
    static registerCommandHandler(command, handler) {
        this.userBin.createFile(command, { size: 0n, reader: () => { throw new Error('No permissions'); } });
        this.commandHandlers.set(command, handler);
        this._onDidChangeCommands.fire();
    }
    static unregisterCommandHandler(command) {
        this.commandHandlers.delete(command);
        this._onDidChangeCommands.fire();
    }
    wasm;
    pty;
    terminal;
    prompt;
    cwd;
    constructor(wasm, cwd, prompt = '$ ') {
        this.wasm = wasm;
        this.prompt = prompt;
        this.pty = this.wasm.createPseudoterminal({ history: true });
        this.terminal = window.createTerminal({ name: 'wesh', pty: this.pty, isTransient: true });
        this.terminal.show();
        this.cwd = cwd;
    }
    async runCommandLoop() {
        while (true) {
            void this.pty.prompt(this.getPrompt());
            // Not `this.pty.readline()` directly: a command that finished (or was aborted)
            // without ever consuming its own pending stdin read left the terminal still
            // waiting on it (see `nextLine`'s own comment), and calling `readline()` again
            // while one is already pending throws. Reading through the same shared queue
            // transparently picks that read back up instead.
            const line = await nextLine(this.pty);
            if (line.length === 0) {
                // Ctrl+D at an empty prompt: exit the shell, like a real terminal.
                await this.pty.write('\r\n');
                this.terminal.dispose();
                return;
            }
            await this.pty.write(vscSeq('C')); // Command executed
            const { command, args } = this.parseCommand(line);
            if (command.trim().length === 0) {
                continue; // no-op
            }
            this.pty.setState(PseudoterminalState.busy);
            let exitCode;
            switch (command) {
                case 'exit':
                    this.terminal.dispose();
                    return;
                case 'pwd':
                    void this.pty.write(`${this.cwd}\r\n`);
                    exitCode = 0;
                    break;
                case 'cd':
                    exitCode = await this.handleCd(args);
                    break;
                default:
                    const handler = WebShell.commandHandlers.get(command);
                    if (handler !== undefined) {
                        try {
                            exitCode = await handler(command, args, this.cwd, this.pty.stdio, WebShell.rootFs);
                        }
                        catch (error) {
                            const message = error.message ?? error.toString();
                            void this.pty.write(`-wesh: executing ${command} failed: ${message}\r\n`);
                            exitCode = 1;
                        }
                    }
                    else {
                        void this.pty.write(`-wesh: ${command}: command not found\r\n`);
                        exitCode = 1;
                    }
                    break;
            }
            // A command may have closed stdin reading its own input (e.g. `cat`
            // ending on Ctrl+D); reset state before the next prompt reads again.
            this.pty.setState(PseudoterminalState.idle);
            await this.pty.write(vscSeq(`E;${line}`)); // Command line
            await this.pty.write(vscSeq(`D;${exitCode}`)); // Command finished
        }
    }
    async handleCd(args) {
        if (args.length > 1) {
            void this.pty.write(`-wesh: cd: too many arguments\r\n`);
            return 1;
        }
        const path = RAL().path;
        let target = args[0];
        if (!path.isAbsolute(target)) {
            target = path.join(this.cwd, target);
        }
        try {
            const stat = await WebShell.rootFs.stat(target);
            if (stat.filetype === Filetype.directory) {
                this.cwd = target;
                return 0;
            }
        }
        catch (error) {
            // Do nothing
        }
        await this.pty.write(`-wesh: cd: ${target}: No such file or directory\r\n`);
        return 1;
    }
    parseCommand(line) {
        if (line.endsWith('\n')) {
            line = line.slice(0, -1);
        }
        const items = line.split(' ');
        return { command: items[0], args: items.slice(1).map(arg => arg.trim()).filter(arg => arg.length > 0) };
    }
    getPrompt() {
        return (
        // Prompt start
        vscSeq(`A`) +
            // Cwd property
            vscSeq(`P;Cwd=${this.cwd}`) +
            // User-visible prompt
            `\x1b[01;34m${this.cwd}\x1b[0m ${this.prompt}` +
            // Command start
            vscSeq(`B`));
    }
}
function vscSeq(data) {
    return `\x1b]633;${data}\x1b\\`;
}
//# sourceMappingURL=webShell.js.map