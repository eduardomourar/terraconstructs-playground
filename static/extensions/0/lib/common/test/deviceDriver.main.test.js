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
const assert_1 = __importDefault(require("assert"));
const kernel_1 = __importDefault(require("../kernel"));
const fileDescriptor_1 = require("../fileDescriptor");
const vrfs = __importStar(require("../rootFileSystemDriver"));
const tfs = __importStar(require("./testFileSystemDeviceDriver"));
const vscode_1 = require("vscode");
suite('RootFileSystem', () => {
    test('getMountPoint - root', () => {
        const fileDescriptors = new fileDescriptor_1.FileDescriptors();
        const mountPoints = new Map();
        const rootUri = vscode_1.Uri.from({ scheme: 'fs-scheme', path: '/' });
        mountPoints.set('/usr/files', tfs.create(kernel_1.default.nextDeviceId(), rootUri));
        const fs = vrfs.create(kernel_1.default.nextDeviceId(), fileDescriptors, mountPoints);
        const mountPoint = fs.getMountPoint(vscode_1.Uri.from({ scheme: 'fs-scheme', path: '/abc.txt' }));
        assert_1.default.strictEqual(mountPoint[0], '/usr/files');
        assert_1.default.strictEqual(mountPoint[1].toString(), rootUri.toString());
    });
    test('getMountPoint - no root', () => {
        const fileDescriptors = new fileDescriptor_1.FileDescriptors();
        const mountPoints = new Map();
        const rootUri = vscode_1.Uri.from({ scheme: 'fs-scheme', path: '/folder' });
        mountPoints.set('/usr/files', tfs.create(kernel_1.default.nextDeviceId(), rootUri));
        const fs = vrfs.create(kernel_1.default.nextDeviceId(), fileDescriptors, mountPoints);
        const mountPoint = fs.getMountPoint(vscode_1.Uri.from({ scheme: 'fs-scheme', path: '/folder/abc.txt' }));
        assert_1.default.strictEqual(mountPoint[0], '/usr/files');
        assert_1.default.strictEqual(mountPoint[1].toString(), rootUri.toString());
    });
});
//# sourceMappingURL=deviceDriver.main.test.js.map