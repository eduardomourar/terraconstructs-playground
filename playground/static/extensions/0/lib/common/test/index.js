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
exports.createWorkspaceContent = createWorkspaceContent;
exports.createTmp = createTmp;
exports.cleanupTmp = cleanupTmp;
exports.cleanupWorkspaceContent = cleanupWorkspaceContent;
exports.createWasiService = createWasiService;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ral_1 = __importDefault(require("../ral"));
const vscode_1 = __importDefault(require("vscode"));
const service_1 = require("../preview1/service");
const fileDescriptor_1 = require("../fileDescriptor");
const kernel_1 = __importDefault(require("../kernel"));
const vscfs = __importStar(require("../vscodeFileSystemDriver"));
const service_2 = require("../preview1/service");
async function createWorkspaceContent() {
    const path = (0, ral_1.default)().path;
    // We have no workspace folder so we will create one and
    // add it to the workspace
    if (vscode_1.default.workspace.workspaceFolders === undefined || vscode_1.default.workspace.workspaceFolders.length === 0) {
        throw new Error(`No test workspace found`);
    }
    const folder = vscode_1.default.workspace.workspaceFolders[0].uri;
    const encoder = (0, ral_1.default)().TextEncoder.create();
    // This is fixture data
    const fixture = folder.with({ path: path.join(folder.path, 'fixture') });
    await vscode_1.default.workspace.fs.createDirectory(fixture);
    // Setup a fixture to test path_open
    const read = fixture.with({ path: path.join(fixture.path, 'read') });
    const helloWorld = folder.with({ path: path.join(read.path, 'helloWorld.txt') });
    await vscode_1.default.workspace.fs.writeFile(helloWorld, encoder.encode('Hello World'));
    const stats = await vscode_1.default.workspace.fs.stat(helloWorld);
    await vscode_1.default.workspace.fs.writeFile(folder.with({ path: path.join(read.path, 'large.txt') }), encoder.encode('1'.repeat(3000)));
    // This is to store tmp data
    const tmp = folder.with({ path: path.join(folder.path, 'tmp') });
    await vscode_1.default.workspace.fs.createDirectory(tmp);
    return {
        root: folder,
        fixture: fixture,
        tmp: tmp,
        stats: {
            mtime: BigInt(stats.mtime) * 1000000n,
            ctime: BigInt(stats.ctime) * 1000000n
        }
    };
}
async function createTmp(workspaceContent) {
    await vscode_1.default.workspace.fs.createDirectory(workspaceContent.tmp);
}
async function cleanupTmp(workspaceContent) {
    await vscode_1.default.workspace.fs.delete(workspaceContent.tmp, { recursive: true });
}
async function cleanupWorkspaceContent(workspaceContent) {
    await vscode_1.default.workspace.fs.delete(workspaceContent.tmp, { recursive: true });
    await vscode_1.default.workspace.fs.delete(workspaceContent.fixture, { recursive: true });
}
function createWasiService(workspaceContent) {
    const fileDescriptors = new fileDescriptor_1.FileDescriptors();
    const deviceDrivers = kernel_1.default.deviceDrivers;
    const fileSystem = vscfs.create(kernel_1.default.nextDeviceId(), workspaceContent.root);
    deviceDrivers.add(fileSystem);
    const preOpenDirectories = new Map([
        ['/workspace', fileSystem]
    ]);
    const env = { 'var1': 'value1', 'var2': 'value2' };
    const options = {
        args: ['arg1', 'arg22', 'arg333'],
        env: env
    };
    const clock = service_1.Clock.create();
    const fileSystemService = service_2.DeviceWasiService.create(deviceDrivers, fileDescriptors, clock, undefined, options);
    const environmentService = service_1.EnvironmentWasiService.create(fileDescriptors, 'testApp', preOpenDirectories.entries(), options);
    const clockService = service_1.ClockWasiService.create(clock);
    const result = Object.assign({}, service_1.NoSysWasiService, environmentService, clockService, fileSystemService);
    return result;
}
//# sourceMappingURL=index.js.map