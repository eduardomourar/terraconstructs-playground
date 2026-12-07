"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrowserWasiProcess = exports.BrowserServiceConnection = void 0;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
const ral_1 = __importDefault(require("../common/ral"));
const process_1 = require("../common/preview1/process");
const service_1 = require("../common/preview1/service");
class BrowserServiceConnection extends service_1.ServiceConnection {
    port;
    constructor(wasiService, port, logChannel) {
        super(wasiService, logChannel);
        this.port = port;
        this.port.onmessage = ((event) => {
            this.handleMessage(event.data).catch((error) => (0, ral_1.default)().console.error(error));
        });
    }
    postMessage(message) {
        try {
            this.port.postMessage(message);
        }
        catch (error) {
            (0, ral_1.default)().console.error(error);
        }
    }
}
exports.BrowserServiceConnection = BrowserServiceConnection;
class BrowserWasiProcess extends process_1.WasiProcess {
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
    async procExit() {
        if (this.mainWorker !== undefined) {
            this.mainWorker.terminate();
        }
        await this.cleanUpWorkers();
        await this.destroyStreams();
        await this.cleanupFileDescriptors();
    }
    async terminate() {
        const result = 0;
        await this.procExit();
        // when terminated, web workers silently exit, and there are no events
        // to hook on to know when they are done. To ensure that the run promise resolves,
        // we call it here so callers awaiting `process.run()` will get a result.
        this.resolveRunPromise(result);
        return result;
    }
    async startMain(wasiService) {
        const filename = vscode_1.Uri.joinPath(this.baseUri, './dist/web/mainWorker.js').toString();
        this.mainWorker = new Worker(filename);
        const connection = new BrowserServiceConnection(wasiService, this.mainWorker, this.options.trace);
        await connection.workerReady();
        const module = await this.module;
        this.importsMemory = this.doesImportMemory(module);
        if (this.importsMemory && this.memory === undefined) {
            if (this.memoryDescriptor === undefined) {
                throw new Error('Web assembly imports memory but no memory descriptor was provided.');
            }
            this.memory = new WebAssembly.Memory(this.memoryDescriptor);
        }
        const message = { method: 'startMain', module: await this.module, memory: this.memory, trace: this.options.trace !== undefined };
        connection.postMessage(message);
        connection.workerDone().then(async () => {
            await this.cleanUpWorkers();
            await this.cleanupFileDescriptors();
            this.resolveRunPromise(0);
        }).catch((error) => { (0, ral_1.default)().console.error(error); });
        return Promise.resolve();
    }
    async startThread(wasiService, tid, start_arg) {
        if (this.mainWorker === undefined) {
            throw new Error('Main worker not started');
        }
        if (!this.importsMemory || this.memory === undefined) {
            throw new Error('Multi threaded applications need to import shared memory.');
        }
        const filename = vscode_1.Uri.joinPath(this.baseUri, './dist/web/threadWorker.js').toString();
        const worker = new Worker(filename);
        const connection = new BrowserServiceConnection(wasiService, worker, this.options.trace);
        await connection.workerReady();
        const message = { method: 'startThread', module: await this.module, memory: this.memory, tid, start_arg, trace: this.options.trace !== undefined };
        connection.postMessage(message);
        this.threadWorkers.set(tid, worker);
        return Promise.resolve();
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
            worker.terminate();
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
exports.BrowserWasiProcess = BrowserWasiProcess;
//# sourceMappingURL=process.js.map