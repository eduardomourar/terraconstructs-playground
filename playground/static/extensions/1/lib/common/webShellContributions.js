/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { EventEmitter, extensions as Extensions, Uri } from 'vscode';
export var CommandMountPointContribution;
(function (CommandMountPointContribution) {
    function is(value) {
        const candidate = value;
        return candidate && typeof candidate.command === 'string' && typeof candidate.mountPoint === 'string';
    }
    CommandMountPointContribution.is = is;
})(CommandMountPointContribution || (CommandMountPointContribution = {}));
export var DirectoryMountPointContribution;
(function (DirectoryMountPointContribution) {
    function is(value) {
        const candidate = value;
        return candidate && typeof candidate.path === 'string' && typeof candidate.mountPoint === 'string';
    }
    DirectoryMountPointContribution.is = is;
})(DirectoryMountPointContribution || (DirectoryMountPointContribution = {}));
class WebShellContributionsImpl {
    commandMountPoints;
    directoryMountPoints;
    _onChanged;
    constructor() {
        this.commandMountPoints = [];
        this.directoryMountPoints = [];
        this._onChanged = new EventEmitter();
    }
    get onChanged() {
        return this._onChanged.event;
    }
    initialize() {
        const { commands, directories } = this.parseExtensions();
        this.commandMountPoints = commands;
        this.directoryMountPoints = directories;
        Extensions.onDidChange(() => {
            this.handleExtensionsChanged();
        });
    }
    getCommandMountPoints() {
        return this.commandMountPoints;
    }
    getDirectoryMountPoints() {
        return this.directoryMountPoints;
    }
    parseExtensions() {
        const result = { commands: [], directories: [] };
        for (const extension of Extensions.all) {
            const packageJSON = extension.packageJSON;
            const mountPoints = packageJSON?.contributes?.webShellMountPoints;
            if (mountPoints !== undefined) {
                for (const mountPoint of mountPoints) {
                    if (CommandMountPointContribution.is(mountPoint)) {
                        result.commands.push(Object.assign({ extension }, mountPoint));
                    }
                    else if (DirectoryMountPointContribution.is(mountPoint)) {
                        result.directories.push(Object.assign({}, mountPoint, { extension }));
                    }
                }
            }
        }
        return result;
    }
    handleExtensionsChanged() {
        const { commands, directories } = this.parseExtensions();
        const oldCommands = new Map(this.commandMountPoints.map(command => [command.command, command]));
        const newCommands = new Map(commands.map(command => [command.command, command]));
        const addedCommands = [];
        const removedCommands = [];
        for (const [command, newCommand] of newCommands) {
            if (oldCommands.has(command)) {
                oldCommands.delete(command);
            }
            else {
                addedCommands.push(newCommand);
            }
        }
        for (const oldCommand of oldCommands.values()) {
            removedCommands.push(oldCommand);
        }
        const oldDirectories = new Map(this.directoryMountPoints.map(directory => [Uri.joinPath(directory.extension.extensionUri, directory.path).toString(), directory]));
        const newDirectories = new Map(directories.map(directory => [Uri.joinPath(directory.extension.extensionUri, directory.path).toString(), directory]));
        const addedDirectories = [];
        const removedDirectories = [];
        for (const [path, newDirectory] of newDirectories) {
            if (oldDirectories.has(path)) {
                oldDirectories.delete(path);
            }
            else {
                addedDirectories.push(newDirectory);
            }
        }
        for (const oldDirectory of oldDirectories.values()) {
            removedDirectories.push(oldDirectory);
        }
        this._onChanged.fire({ commands: { added: addedCommands, removed: removedCommands }, directories: { added: addedDirectories, removed: removedDirectories } });
    }
}
export const WebShellContributions = new WebShellContributionsImpl();
WebShellContributions.initialize();
//# sourceMappingURL=webShellContributions.js.map