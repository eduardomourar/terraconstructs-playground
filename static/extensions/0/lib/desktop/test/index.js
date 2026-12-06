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
const node_path_1 = __importDefault(require("node:path"));
const node_worker_threads_1 = require("node:worker_threads");
const glob_1 = require("glob");
const mocha_1 = __importDefault(require("mocha"));
const promises_1 = require("../../common/preview1/promises");
const index_1 = require("../../common/test/index");
const messages_1 = require("../../common/test/messages");
const process_1 = require("../process");
class TestNodeServiceConnection extends process_1.NodeServiceConnection {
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
        else {
            return super.handleMessage(message);
        }
    }
}
async function run(_testRoot) {
    const workspaceContent = await (0, index_1.createWorkspaceContent)();
    try {
        await doRunWorkerTests(workspaceContent, true);
    }
    catch (error) {
        console.error(error);
    }
    finally {
        try {
            await (0, index_1.cleanupTmp)(workspaceContent);
        }
        catch (err) {
            console.error(err);
        }
    }
    try {
        await (0, index_1.createTmp)(workspaceContent);
        await doRunWorkerTests(workspaceContent, false);
    }
    catch (error) {
        console.error(error);
    }
    finally {
        try {
            await (0, index_1.cleanupWorkspaceContent)(workspaceContent);
        }
        catch (err) {
            console.error(err);
        }
    }
    const commonTestRoot = node_path_1.default.join(__dirname, '..', '..', 'common', 'test');
    const files = (await (0, glob_1.glob)('**/**main.test.js', { cwd: commonTestRoot })).map(f => node_path_1.default.resolve(commonTestRoot, f));
    // Create the mocha test
    const mocha = new mocha_1.default({
        ui: 'tdd',
        color: true
    });
    // Add files to the test suite
    files.forEach(f => mocha.addFile(f));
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
async function doRunWorkerTests(workspaceContent, shared) {
    const wasiService = (0, index_1.createWasiService)(workspaceContent);
    const worker = new node_worker_threads_1.Worker(node_path_1.default.join(__dirname, 'testWorker'));
    const connection = new TestNodeServiceConnection(wasiService, worker);
    await connection.workerReady();
    const message = { method: 'testSetup', shared, stats: workspaceContent.stats };
    connection.postMessage(message);
    await connection.testDone();
}
//# sourceMappingURL=index.js.map