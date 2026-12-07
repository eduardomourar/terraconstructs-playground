"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
/// <reference path="../../typings/webAssemblyNode.d.ts" preserve="true" />
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodeWasiProcess = exports.NodeServiceConnection = void 0;
const node_worker_threads_1 = require("node:worker_threads");
const vscode_1 = require("vscode");
const process_1 = require("../common/preview1/process");
const ral_1 = __importDefault(require("../common/ral"));
const service_1 = require("../common/preview1/service");
class NodeServiceConnection extends service_1.ServiceConnection {
    port;
    constructor(wasiService, port, logChannel) {
        super(wasiService, logChannel);
        this.port = port;
        this.port.on('message', (message) => {
            this.handleMessage(message).catch((0, ral_1.default)().console.error);
        });
    }
    postMessage(message) {
        this.port.postMessage(message);
    }
}
exports.NodeServiceConnection = NodeServiceConnection;
class NodeWasiProcess extends process_1.WasiProcess {
    baseUri;
    module;
    importsMemory;
    memoryDescriptor;
    memory;
    mainWorker;
    threadWorkers;
    constructor(baseUri, programName, module, memory, options = {}) {
        super(programName, options);
        this.baseUri = baseUri;
        this.threadWorkers = new Map();
        this.module = module instanceof WebAssembly.Module
            ? Promise.resolve(module)
            : module;
        if (memory instanceof WebAssembly.Memory) {
            this.memory = memory;
        }
        else {
            this.memoryDescriptor = memory;
        }
    }
    async startMain(wasiService) {
        const filename = vscode_1.Uri.joinPath(this.baseUri, './dist/desktop/mainWorker.js').fsPath;
        this.mainWorker = new node_worker_threads_1.Worker(filename);
        this.mainWorker.on('exit', async (exitCode) => {
            this.cleanUpWorkers().catch(error => (0, ral_1.default)().console.error(error));
            this.cleanupFileDescriptors().catch(error => (0, ral_1.default)().console.error(error));
            // We might be in proc_exit state.
            if (this.state !== 'exiting') {
                this.resolveRunPromise(exitCode);
            }
        });
        const connection = new NodeServiceConnection(wasiService, this.mainWorker, this.options.trace);
        await connection.workerReady();
        const module = await this.module;
        this.importsMemory = this.doesImportMemory(module);
        if (this.importsMemory) {
            if (this.memoryDescriptor === undefined) {
                throw new Error('Web assembly imports memory but no memory descriptor was provided.');
            }
            this.memory = new WebAssembly.Memory(this.memoryDescriptor);
        }
        const message = { method: 'startMain', module: await this.module, memory: this.memory, trace: this.options.trace !== undefined };
        connection.postMessage(message);
        return Promise.resolve();
    }
    async startThread(wasiService, tid, start_arg) {
        if (this.mainWorker === undefined) {
            throw new Error('Main worker not started');
        }
        if (!this.importsMemory || this.memory === undefined) {
            throw new Error('Multi threaded applications need to import shared memory.');
        }
        const filename = vscode_1.Uri.joinPath(this.baseUri, './dist/desktop/threadWorker.js').fsPath;
        const worker = new node_worker_threads_1.Worker(filename);
        worker.on('exit', () => {
            this.threadWorkers.delete(tid);
        });
        const connection = new NodeServiceConnection(wasiService, worker, this.options.trace);
        await connection.workerReady();
        const message = { method: 'startThread', module: await this.module, memory: this.memory, tid, start_arg, trace: this.options.trace !== undefined };
        connection.postMessage(message);
        this.threadWorkers.set(tid, worker);
        return Promise.resolve();
    }
    async procExit() {
        await this.mainWorker?.terminate();
        await this.cleanUpWorkers();
        await this.destroyStreams();
        await this.cleanupFileDescriptors();
    }
    async terminate() {
        let result = 0;
        if (this.mainWorker !== undefined) {
            result = await this.mainWorker.terminate();
        }
        await this.cleanUpWorkers();
        await this.destroyStreams();
        await this.cleanupFileDescriptors();
        return result;
    }
    async cleanUpWorkers() {
        for (const worker of this.threadWorkers.values()) {
            await worker.terminate();
        }
        this.threadWorkers.clear();
    }
    async threadEnded(tid) {
        const worker = this.threadWorkers.get(tid);
        if (worker !== undefined) {
            this.threadWorkers.delete(tid);
            await worker.terminate();
        }
    }
    doesImportMemory(module) {
        const imports = WebAssembly.Module.imports(module);
        for (const item of imports) {
            if (item.kind === 'memory' && item.name === 'memory') {
                return true;
            }
        }
        return false;
    }
}
exports.NodeWasiProcess = NodeWasiProcess;
//# sourceMappingURL=process.js.map