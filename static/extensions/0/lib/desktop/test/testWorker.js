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
const ril_1 = __importDefault(require("../ril"));
ril_1.default.install();
const path = __importStar(require("node:path"));
const node_worker_threads_1 = require("node:worker_threads");
const mocha_1 = __importDefault(require("mocha"));
const glob_1 = require("glob");
const messages_1 = require("../../common/test/messages");
const testEnvironment_1 = __importDefault(require("../../common/test/testEnvironment"));
const connection_1 = require("../connection");
const promises_1 = require("../../common/preview1/promises");
class TestNodeHostConnection extends connection_1.NodeHostConnection {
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
    if (node_worker_threads_1.parentPort === null) {
        throw new Error('Test must run in a web worker');
    }
    const testsRoot = path.join(__dirname, '..', '..', 'common', 'test');
    const files = (await (0, glob_1.glob)('**/**worker.test.js', { cwd: testsRoot })).map(f => path.resolve(testsRoot, f));
    const connection = new TestNodeHostConnection(node_worker_threads_1.parentPort);
    connection.postMessage({ method: 'workerReady' });
    const setup = await connection.testSetup();
    testEnvironment_1.default.setup(connection, setup);
    // Create the mocha test
    const mocha = new mocha_1.default({
        ui: 'tdd',
        color: true
    });
    // Add files to the test suite
    files.forEach(f => mocha.addFile(f));
    mocha.run(failures => {
        const message = { method: 'testsDone', failures };
        connection.postMessage(message);
    });
}
run().catch(console.error);
//# sourceMappingURL=testWorker.js.map