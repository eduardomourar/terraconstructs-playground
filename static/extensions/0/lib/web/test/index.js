"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = run;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ril_1 = __importDefault(require("../ril"));
ril_1.default.install();
const promises_1 = require("../../common/preview1/promises");
const index_1 = require("../../common/test/index");
const messages_1 = require("../../common/test/messages");
const process_1 = require("../process");
async function run() {
    const workspaceContent = await (0, index_1.createWorkspaceContent)();
    await doRun(workspaceContent, true);
    try {
        await (0, index_1.cleanupTmp)(workspaceContent);
    }
    catch (err) {
        console.error(err);
    }
    await (0, index_1.createTmp)(workspaceContent);
    await doRun(workspaceContent, false);
    try {
        await (0, index_1.cleanupWorkspaceContent)(workspaceContent);
    }
    catch (err) {
        console.error(err);
    }
    require('mocha/mocha');
    // Create the mocha test
    mocha.setup({
        ui: 'tdd',
        color: true,
        reporter: undefined
    });
    require('../../common/test/deviceDriver.main.test');
    return new Promise((resolve, reject) => {
        mocha.run(failures => {
            if (failures > 0) {
                reject(new Error(`${failures} tests failed.`));
            }
            else {
                resolve();
            }
        });
    });
}
class TestBrowserServiceConnection extends process_1.BrowserServiceConnection {
    _testDone;
    constructor(wasiService, port) {
        super(wasiService, port);
        this._testDone = promises_1.CapturedPromise.create();
    }
    testDone() {
        return this._testDone.promise;
    }
    async handleMessage(message) {
        if (messages_1.TestsDoneMessage.is(message)) {
            if (message.failures > 0) {
                this._testDone.reject(new Error(`${message.failures} tests failed.`));
            }
            else {
                this._testDone.resolve();
            }
        }
        else if (messages_1.ConsoleMessage.is(message)) {
            console[message.severity](...message.args);
        }
        else {
            return super.handleMessage(message);
        }
    }
}
async function doRun(workspaceContent, shared) {
    const wasiService = (0, index_1.createWasiService)(workspaceContent);
    const workerURL = 'http://localhost:3000/static/devextensions/dist/web/test/testWorker.js?vscode-coi=3';
    const worker = new Worker(workerURL);
    const connection = new TestBrowserServiceConnection(wasiService, worker);
    await connection.workerReady();
    const message = { method: 'testSetup', shared, stats: workspaceContent.stats };
    connection.postMessage(message);
    return connection.testDone();
}
//# sourceMappingURL=index.js.map