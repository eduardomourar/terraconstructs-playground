"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
const host_1 = require("../preview1/host");
const memory_1 = require("./memory");
var TestEnvironment;
(function (TestEnvironment) {
    let _wasi;
    let _setup;
    function setup(connection, setup) {
        _wasi = host_1.WasiHost.create(connection);
        _setup = setup;
    }
    TestEnvironment.setup = setup;
    function wasi() {
        if (_wasi === undefined) {
            throw new Error('TestEnvironment not initialized');
        }
        return _wasi;
    }
    TestEnvironment.wasi = wasi;
    function createMemory(byteLength = 65536) {
        if (_setup === undefined) {
            throw new Error('TestEnvironment not initialized');
        }
        const result = new memory_1.Memory(byteLength, _setup.shared);
        _wasi?.initialize(result);
        return result;
    }
    TestEnvironment.createMemory = createMemory;
    function qualifier() {
        if (_setup === undefined) {
            throw new Error('TestEnvironment not initialized');
        }
        return _setup.shared ? 'SharedArrayBuffer' : 'ArrayBuffer';
    }
    TestEnvironment.qualifier = qualifier;
    function stats() {
        if (_setup === undefined) {
            throw new Error('TestEnvironment not initialized');
        }
        return _setup?.stats;
    }
    TestEnvironment.stats = stats;
})(TestEnvironment || (TestEnvironment = {}));
exports.default = TestEnvironment;
//# sourceMappingURL=testEnvironment.js.map