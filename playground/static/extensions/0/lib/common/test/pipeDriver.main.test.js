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
const pipeDriver = __importStar(require("../preview1/pipeDriver"));
const streams_1 = require("../preview1/streams");
const wasi_1 = require("../preview1/wasi");
suite('Pipe Driver Tests', () => {
    test('non-blocking stdin', async () => {
        const stdin = new streams_1.WritableStream();
        const driver = pipeDriver.create(1n, stdin, undefined, undefined, wasi_1.Fdflags.nonblock);
        const descriptor = driver.createStdioFileDescriptor(0);
        const stat = wasi_1.Fdstat.create(new DataView(new ArrayBuffer(wasi_1.Fdstat.size)), 0);
        await driver.fd_fdstat_get(descriptor, stat);
        assert_1.default.strictEqual(stat.fs_flags, wasi_1.Fdflags.nonblock);
        assert_1.default.strictEqual(await driver.fd_read(descriptor, [new Uint8Array(0)]), 0);
        await assert_1.default.rejects(driver.fd_read(descriptor, [new Uint8Array(1)]), (error) => error instanceof wasi_1.WasiError && error.errno === wasi_1.Errno.again);
        await stdin.write(new Uint8Array([42]));
        const buffer = new Uint8Array(1);
        assert_1.default.strictEqual(await driver.fd_read(descriptor, [buffer]), 1);
        assert_1.default.strictEqual(buffer[0], 42);
        stdin.end();
        assert_1.default.strictEqual(await driver.fd_read(descriptor, [buffer]), 0);
    });
    test('set stdin non-blocking', async () => {
        const stdin = new streams_1.WritableStream();
        const driver = pipeDriver.create(1n, stdin, undefined, undefined);
        const descriptor = driver.createStdioFileDescriptor(0);
        await driver.fd_fdstat_set_flags(descriptor, wasi_1.Fdflags.nonblock);
        await assert_1.default.rejects(driver.fd_read(descriptor, [new Uint8Array(1)]), (error) => error instanceof wasi_1.WasiError && error.errno === wasi_1.Errno.again);
    });
});
//# sourceMappingURL=pipeDriver.main.test.js.map