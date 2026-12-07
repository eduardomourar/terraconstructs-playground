"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ril_1 = __importDefault(require("../ril"));
ril_1.default.install();
const messages_1 = require("../../common/test/messages");
const connection_1 = require("../connection");
const testEnvironment_1 = __importDefault(require("../../common/test/testEnvironment"));
const promises_1 = require("../../common/preview1/promises");
function warpConsoleMethod(hostConnection, severity) {
    Object.defineProperty(console, severity, {
        set: () => { },
        get: () => (...args) => {
            const message = { method: 'console', severity, args };
            hostConnection.postMessage(message);
        }
    });
}
function warpConsole(hostConnection) {
    warpConsoleMethod(hostConnection, 'log');
    warpConsoleMethod(hostConnection, 'info');
    warpConsoleMethod(hostConnection, 'warn');
    warpConsoleMethod(hostConnection, 'error');
}
class TestBrowserHostConnection extends connection_1.BrowserHostConnection {
    _testSetup;
    constructor(port) {
        super(port);
        this._testSetup = promises_1.CapturedPromise.create();
    }
    testSetup() {
        return this._testSetup.promise;
    }
    handleMessage(message) {
        if (messages_1.TestSetupMessage.is(message)) {
            this._testSetup.resolve(Object.assign({}, message, { method: undefined }));
        }
        return Promise.resolve();
    }
}
async function run() {
    const connection = new TestBrowserHostConnection(self);
    connection.postMessage({ method: 'workerReady' });
    const setup = await connection.testSetup();
    testEnvironment_1.default.setup(connection, setup);
    warpConsole(connection);
    require('mocha/mocha');
    // Create the mocha test
    mocha.setup({
        ui: 'tdd',
        color: true,
        reporter: undefined
    });
    require('../../common/test/wasi.worker.test');
    mocha.run(failures => {
        const message = { method: 'testsDone', failures };
        connection.postMessage(message);
    });
}
run().catch(console.error);
//# sourceMappingURL=testWorker.js.map