"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ril_1 = __importDefault(require("./ril"));
ril_1.default.install();
const worker_threads_1 = require("worker_threads");
const host_1 = require("../common/preview1/host");
const connection_1 = require("./connection");
const connection_2 = require("../common/preview1/connection");
const promises_1 = require("../common/preview1/promises");
if (worker_threads_1.parentPort === null) {
    throw new Error('This file is only intended to be run in a worker thread');
}
class MainNodeHostConnection extends connection_1.NodeHostConnection {
    _done;
    constructor(port) {
        super(port);
        this._done = promises_1.CapturedPromise.create();
    }
    done() {
        return this._done.promise;
    }
    async handleMessage(message) {
        if (connection_2.StartMainMessage.is(message)) {
            const module = message.module;
            const memory = message.memory;
            let host = host_1.WasiHost.create(this);
            let tracer;
            if (message.trace) {
                tracer = host_1.TraceWasiHost.create(this, host);
                host = tracer.tracer;
            }
            const imports = {
                wasi_snapshot_preview1: host,
                wasi: host
            };
            if (memory !== undefined) {
                imports.env = {
                    memory: memory
                };
            }
            const instance = await WebAssembly.instantiate(module, imports);
            host.initialize(memory ?? instance);
            instance.exports._start();
            if (tracer !== undefined) {
                tracer.printSummary();
            }
            this._done.resolve();
        }
    }
}
async function main(port) {
    const connection = new MainNodeHostConnection(port);
    const ready = { method: 'workerReady' };
    connection.postMessage(ready);
    await connection.done();
    connection.destroy();
}
main(worker_threads_1.parentPort)
    .catch((error) => {
    (0, ril_1.default)().console.error('Running main thread failed', error);
})
    .finally(() => {
    worker_threads_1.parentPort?.unref();
});
//# sourceMappingURL=mainWorker.js.map