"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const fs = __importStar(require("node:fs/promises"));
const os = __importStar(require("node:os"));
const path = __importStar(require("node:path"));
const find_process_1 = __importDefault(require("find-process"));
const test_electron_1 = require("@vscode/test-electron");
async function main() {
    let testDir;
    try {
        process.env['WASM_WASI_BUNDLED_WORKERS'] = 'false';
        const extensionDevelopmentPath = path.resolve(__dirname, '../../../');
        const extensionTestsPath = path.resolve(__dirname, './index');
        testDir = path.join(os.tmpdir(), Date.now().toString());
        await fs.mkdir(testDir, { recursive: true });
        const userDataDir = path.join(testDir, 'userData');
        await fs.mkdir(userDataDir);
        const extensionDir = path.join(testDir, 'extensions');
        await fs.mkdir(extensionDir);
        const workspaceFolder = path.join(extensionDevelopmentPath, '.vscode-test-workspace');
        // Under Linux we quite often run the tests using Xvfb.
        // In case we have no display set and Xvfb is running use
        // the Xvfb display port as a DISPLAY setting
        let extensionTestsEnv = undefined;
        if (process.platform === 'linux' && !process.env['DISPLAY']) {
            let display;
            const processes = await (0, find_process_1.default)('name', '/usr/bin/Xvfb');
            for (const item of processes) {
                if (item.name !== 'Xvfb') {
                    continue;
                }
                if (item.cmd !== undefined && item.cmd.length > 0) {
                    display = item.cmd.split(' ')[1];
                }
            }
            if (display !== undefined) {
                extensionTestsEnv = { 'DISPLAY': display };
            }
        }
        // Download VS Code, unzip it and run the integration test
        await (0, test_electron_1.runTests)({
            version: 'insiders',
            extensionDevelopmentPath,
            extensionTestsPath,
            launchArgs: [
                '--user-data-dir', userDataDir,
                '--extensions-dir', extensionDir,
                '--enable-proposed-api', 'ms-vscode.wasm-wasi-core',
                workspaceFolder
            ],
            extensionTestsEnv
        });
    }
    catch (err) {
        console.error('Failed to run tests', err);
        process.exit(1);
    }
    finally {
        if (testDir !== undefined) {
            await fs.rm(testDir, { recursive: true });
        }
    }
}
main().catch(console.error);
//# sourceMappingURL=runTests.js.map