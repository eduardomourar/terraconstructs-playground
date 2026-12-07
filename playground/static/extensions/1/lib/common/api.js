/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { WebShell } from './webShell';
export class ApiLoader {
    context;
    constructor(context) {
        this.context = context;
    }
    load(_apiVersion) {
        const version = this.context.extension.packageJSON?.version;
        if (typeof version !== 'string') {
            throw new Error(`Failed to determine extension version. Found ${version}`);
        }
        return {
            versions: { api: 1, extension: version },
            registerCommandHandler(command, handler) {
                WebShell.registerCommandHandler(command, handler);
            },
            unregisterCommandHandler(command) {
                WebShell.unregisterCommandHandler(command);
            }
        };
    }
}
//# sourceMappingURL=api.js.map