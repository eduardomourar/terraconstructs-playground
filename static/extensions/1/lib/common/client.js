/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { extensions as Extensions } from 'vscode';
/**
 * Loads the Webshell extension's public API, the same way
 * `@vscode/wasm-wasi/v1`'s `Wasm` namespace loads `wasm-wasi-core`'s.
 */
export var WebShell;
(function (WebShell) {
    let $promise;
    async function load() {
        if ($promise !== undefined) {
            return $promise;
        }
        const webshellExt = Extensions.getExtension('ms-vscode.webshell');
        if (webshellExt === undefined) {
            throw new Error(`Unable to load Webshell extension.`);
        }
        $promise = doLoad(webshellExt);
        return $promise;
    }
    WebShell.load = load;
    async function doLoad(webshellExt) {
        const loader = await webshellExt.activate();
        return loader.load(1);
    }
})(WebShell || (WebShell = {}));
//# sourceMappingURL=client.js.map