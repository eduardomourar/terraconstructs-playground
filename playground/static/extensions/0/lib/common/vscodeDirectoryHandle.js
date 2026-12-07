"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVSCodeDirectoryHandle = createVSCodeDirectoryHandle;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
/**
 * An `AsyncDirectoryHandle` backed by `vscode.workspace.fs`, so Preview 3
 * components can preopen a workspace folder through
 * `AsyncDirectoryFilesystemAdapter`.
 *
 * VS Code's filesystem providers don't expose symlinks in a way this can
 * create or follow, so symlinks in a loaded tree are dropped rather than
 * persisted (`AsyncDirectoryFilesystemAdapter` already does this for any
 * host that can't represent them).
 */
function child(parent, name) {
    if (name === '' || name === '.' || name === '..' || name.includes('/') || name.includes('\\')) {
        throw new Error(`Invalid entry name: ${name}`);
    }
    return vscode_1.Uri.joinPath(parent, name);
}
class VscodeDirectoryHandle {
    uri;
    constructor(uri) {
        this.uri = uri;
    }
    async list() {
        const entries = await vscode_1.workspace.fs.readDirectory(this.uri);
        return entries
            .filter(([, type]) => (type & vscode_1.FileType.SymbolicLink) === 0 && (type & (vscode_1.FileType.File | vscode_1.FileType.Directory)) !== 0)
            .map(([name, type]) => ({ name, isDirectory: (type & vscode_1.FileType.Directory) !== 0 }));
    }
    getDirectory(name) {
        return new VscodeDirectoryHandle(child(this.uri, name));
    }
    async readFile(name) {
        return vscode_1.workspace.fs.readFile(child(this.uri, name));
    }
    async writeFile(name, content) {
        await vscode_1.workspace.fs.writeFile(child(this.uri, name), content);
    }
    async getOrCreateDirectory(name) {
        const uri = child(this.uri, name);
        // Idempotent: does nothing if the directory already exists.
        await vscode_1.workspace.fs.createDirectory(uri);
        return new VscodeDirectoryHandle(uri);
    }
    async remove(name, options) {
        await vscode_1.workspace.fs.delete(child(this.uri, name), { recursive: options.recursive, useTrash: false });
    }
}
function createVSCodeDirectoryHandle(uri) {
    return new VscodeDirectoryHandle(uri);
}
//# sourceMappingURL=vscodeDirectoryHandle.js.map