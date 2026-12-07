/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { commands } from 'vscode';
import { Wasm } from '@vscode/wasm-wasi/v1';
import { ApiLoader } from './api';
import { CoreUtils } from './coreUtils';
import { WebShell } from './webShell';
import { WebShellContributions } from './webShellContributions';
export async function activate(context) {
    const wasm = await Wasm.load();
    await WebShell.initialize(wasm, WebShellContributions);
    new CoreUtils(context).contributeHandlers(WebShell);
    commands.registerCommand('ms-vscode.webshell.create', async () => {
        const webShell = new WebShell(wasm, '/workspace');
        void webShell.runCommandLoop();
    });
    return new ApiLoader(context);
}
export function deactivate() {
    return Promise.resolve();
}
//# sourceMappingURL=extension.js.map