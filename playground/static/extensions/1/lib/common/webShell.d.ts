import { Event } from 'vscode';
import { Wasm } from '@vscode/wasm-wasi/v1';
import { CommandHandler } from './types';
import { WebShellContributions } from './webShellContributions';
export declare class WebShell {
    private static contributions;
    private static commandHandlers;
    private static rootFs;
    private static userBin;
    private static readonly _onDidChangeCommands;
    static readonly onDidChangeCommands: Event<void>;
    static initialize(wasm: Wasm, contributions: WebShellContributions): Promise<void>;
    private static registerCommandContribution;
    private static unregisterCommandContribution;
    static registerCommandHandler(command: string, handler: CommandHandler): void;
    static unregisterCommandHandler(command: string): void;
    private readonly wasm;
    private readonly pty;
    private readonly terminal;
    private readonly prompt;
    private cwd;
    constructor(wasm: Wasm, cwd: string, prompt?: string);
    runCommandLoop(): Promise<void>;
    private handleCd;
    private parseCommand;
    private getPrompt;
}
//# sourceMappingURL=webShell.d.ts.map