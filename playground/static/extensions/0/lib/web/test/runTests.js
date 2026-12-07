"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const test_web_1 = require("@vscode/test-web");
async function main() {
    try {
        const workspaceRoot = node_path_1.default.resolve(__dirname, '..', '..', '..', '..');
        const extensionDevelopmentPath = node_path_1.default.join(workspaceRoot, 'wasm-wasi-core');
        const folderPath = node_path_1.default.join(workspaceRoot, 'wasm-wasi-core', '.vscode-test-workspace');
        const extensionTestsPath = node_path_1.default.join(extensionDevelopmentPath, 'dist', 'web', 'test', 'index.js');
        /**
         * Basic usage
         */
        await (0, test_web_1.runTests)({
            browserType: 'chromium',
            version: 'insiders',
            extensionDevelopmentPath,
            extensionTestsPath,
            folderPath: folderPath,
            devTools: false,
            headless: true,
            // verbose: true,
            // printServerLog: true,
            coi: true
        });
    }
    catch (err) {
        console.error('Failed to run tests', err);
        process.exitCode = 1;
    }
}
process.on('uncaughtException', (error) => {
    console.error(error);
});
main().catch(console.error);
//# sourceMappingURL=runTests.js.map