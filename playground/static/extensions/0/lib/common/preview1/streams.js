"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadableStream = exports.WritableStreamEOT = exports.WritableStream = exports.Stream = exports.DestroyError = void 0;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
const promises_1 = require("./promises");
const ral_1 = __importDefault(require("../ral"));
class DestroyError extends Error {
    constructor() {
        super('Pipe got destroyed');
    }
}
exports.DestroyError = DestroyError;
class Stream {
    static BufferSize = 16384;
    chunks;
    fillLevel;
    awaitForFillLevel;
    awaitForData;
    constructor() {
        this.chunks = [];
        this.fillLevel = 0;
        this.awaitForFillLevel = [];
        this.awaitForData = [];
    }
    get size() {
        return this.fillLevel;
    }
    async write(chunk) {
        // We don't write chunks of size 0 since they would indicate the end of the stream
        // on the receiving side. If we want to support closing a stream via a write we should
        // support writing null.
        if (chunk.byteLength === 0) {
            return;
        }
        // We have enough space
        if (this.fillLevel + chunk.byteLength <= Stream.BufferSize) {
            this.chunks.push(chunk);
            this.fillLevel += chunk.byteLength;
            this.signalData();
            return;
        }
        // Wait for the necessary space.
        const targetFillLevel = Math.max(0, Stream.BufferSize - chunk.byteLength);
        try {
            await this.awaitFillLevel(targetFillLevel);
            if (this.fillLevel > targetFillLevel) {
                throw new Error(`Invalid state: fillLevel should be <= ${targetFillLevel}`);
            }
            this.chunks.push(chunk);
            this.fillLevel += chunk.byteLength;
            this.signalData();
            return;
        }
        catch (error) {
            if (error instanceof DestroyError) {
                return;
            }
            throw error;
        }
    }
    async read(mode, size) {
        const maxBytes = mode === 'max' ? size : undefined;
        if (this.chunks.length === 0) {
            try {
                await this.awaitData();
            }
            catch (error) {
                if (error instanceof DestroyError) {
                    return new Uint8Array(0);
                }
                throw error;
            }
        }
        if (this.chunks.length === 0) {
            throw new Error('Invalid state: no bytes available after awaiting data');
        }
        // No max bytes or all data fits into the result.
        if (maxBytes === undefined || maxBytes > this.fillLevel) {
            const result = new Uint8Array(this.fillLevel);
            let offset = 0;
            for (const chunk of this.chunks) {
                result.set(chunk, offset);
                offset += chunk.byteLength;
            }
            this.chunks = [];
            this.fillLevel = 0;
            this.signalSpace();
            return result;
        }
        const chunk = this.chunks[0];
        // The first chunk is bigger than the maxBytes. Although not optimal we need
        // to split it up
        if (chunk.byteLength > maxBytes) {
            const result = chunk.subarray(0, maxBytes);
            this.chunks[0] = chunk.subarray(maxBytes);
            this.fillLevel -= maxBytes;
            this.signalSpace();
            return result;
        }
        else {
            let resultSize = chunk.byteLength;
            for (let i = 1; i < this.chunks.length; i++) {
                if (resultSize + this.chunks[i].byteLength > maxBytes) {
                    break;
                }
                resultSize += this.chunks[i].byteLength;
            }
            const result = new Uint8Array(resultSize);
            let offset = 0;
            while (offset < resultSize) {
                const chunk = this.chunks.shift();
                result.set(chunk, offset);
                offset += chunk.byteLength;
                this.fillLevel -= chunk.byteLength;
            }
            this.signalSpace();
            return result;
        }
    }
    end() {
    }
    destroy() {
        this.chunks = [];
        this.fillLevel = 0;
        const error = new DestroyError();
        for (const { promise } of this.awaitForFillLevel) {
            promise.reject(error);
        }
        this.awaitForFillLevel = [];
        for (const promise of this.awaitForData) {
            promise.reject(error);
        }
        this.awaitForData = [];
    }
    awaitFillLevel(targetFillLevel) {
        if (this.awaitForFillLevel.length === 0 && this.fillLevel <= targetFillLevel) {
            return Promise.resolve();
        }
        const result = promises_1.CapturedPromise.create();
        this.awaitForFillLevel.push({ fillLevel: targetFillLevel, promise: result });
        return result.promise;
    }
    awaitData() {
        const result = promises_1.CapturedPromise.create();
        this.awaitForData.push(result);
        return result.promise;
    }
    signalSpace() {
        if (this.awaitForFillLevel.length === 0) {
            return;
        }
        const { fillLevel, promise } = this.awaitForFillLevel[0];
        // Not enough space.
        if (this.fillLevel > fillLevel) {
            return;
        }
        this.awaitForFillLevel.shift();
        promise.resolve();
    }
    signalData() {
        if (this.awaitForData.length === 0) {
            return;
        }
        const promise = this.awaitForData.shift();
        promise.resolve();
    }
}
exports.Stream = Stream;
var StreamState;
(function (StreamState) {
    StreamState["open"] = "open";
    StreamState["closed"] = "closed";
})(StreamState || (StreamState = {}));
class WritableStream extends Stream {
    encoding;
    encoder;
    streamState;
    constructor(encoding) {
        super();
        this.encoding = encoding ?? 'utf-8';
        this.encoder = (0, ral_1.default)().TextEncoder.create(this.encoding);
        this.streamState = StreamState.open;
    }
    get ended() {
        return this.streamState === StreamState.closed;
    }
    write(chunk, _encoding) {
        if (this.streamState !== StreamState.open) {
            return Promise.reject(new Error('Stream is closed'));
        }
        return super.write(typeof chunk === 'string' ? this.encoder.encode(chunk) : chunk);
    }
    read(mode, size) {
        if (this.streamState === StreamState.closed && this.chunks.length === 0) {
            return Promise.resolve(new Uint8Array(0));
        }
        return mode !== undefined ? super.read(mode, size) : super.read();
    }
    end() {
        this.streamState = StreamState.closed;
    }
    destroy() {
        this.streamState = StreamState.closed;
        super.destroy();
    }
}
exports.WritableStream = WritableStream;
class WritableStreamEOT extends WritableStream {
    constructor(encoding) {
        super(encoding);
    }
    async write(chunk, encoding) {
        if (this.streamState !== StreamState.open) {
            throw new Error('Stream is closed');
        }
        let eot = false;
        try {
            if (typeof chunk === 'string') {
                if (chunk.length > 0 && chunk.charCodeAt(chunk.length - 1) === 0x04 /* EOT */) {
                    eot = true;
                    if (chunk.length >= 1) {
                        chunk = chunk.substring(0, chunk.length - 1);
                        await super.write(chunk, encoding);
                    }
                }
                else {
                    await super.write(chunk, encoding);
                }
            }
            else {
                if (chunk.length > 0 && chunk[chunk.length - 1] === 0x04 /* EOT */) {
                    eot = true;
                    if (chunk.length >= 1) {
                        chunk = chunk.subarray(0, chunk.length - 1);
                        await super.write(chunk);
                    }
                }
                else {
                    await super.write(chunk);
                }
            }
        }
        finally {
            if (eot) {
                this.streamState = StreamState.closed;
            }
        }
    }
}
exports.WritableStreamEOT = WritableStreamEOT;
var ReadableStreamMode;
(function (ReadableStreamMode) {
    ReadableStreamMode[ReadableStreamMode["initial"] = 0] = "initial";
    ReadableStreamMode[ReadableStreamMode["flowing"] = 1] = "flowing";
    ReadableStreamMode[ReadableStreamMode["paused"] = 2] = "paused";
})(ReadableStreamMode || (ReadableStreamMode = {}));
class ReadableStream extends Stream {
    mode;
    _onData;
    _onDataEvent;
    timer;
    constructor() {
        super();
        this.mode = ReadableStreamMode.initial;
        this._onData = new vscode_1.EventEmitter();
        this._onDataEvent = (listener, thisArgs, disposables) => {
            if (this.mode === ReadableStreamMode.initial) {
                this.mode = ReadableStreamMode.flowing;
            }
            return this._onData.event(listener, thisArgs, disposables);
        };
    }
    get onData() {
        return this._onDataEvent;
    }
    pause(flush = false) {
        // When we are in flowing mode emit all chunks as data events
        // before switching to paused mode.
        if (this.mode === ReadableStreamMode.flowing) {
            if (this.timer !== undefined) {
                this.timer.dispose();
                this.timer = undefined;
            }
            if (flush) {
                this.emitAll();
            }
        }
        this.mode = ReadableStreamMode.paused;
    }
    resume() {
        this.mode = ReadableStreamMode.flowing;
        if (this.chunks.length > 0) {
            this.signalData();
        }
    }
    async read(mode, size) {
        if (this.mode === ReadableStreamMode.flowing) {
            throw new Error('Cannot read from stream in flowing mode');
        }
        return mode === undefined ? super.read() : super.read(mode, size);
    }
    end() {
        if (this.mode === ReadableStreamMode.flowing) {
            if (this.timer !== undefined) {
                this.timer.dispose();
                this.timer = undefined;
            }
            this.emitAll();
        }
        return super.destroy();
    }
    signalData() {
        if (this.mode === ReadableStreamMode.flowing) {
            if (this.timer !== undefined) {
                return;
            }
            this.timer = (0, ral_1.default)().timer.setImmediate(() => this.triggerData());
        }
        else {
            super.signalData();
        }
    }
    emitAll() {
        if (this.chunks.length > 0) {
            for (const chunk of this.chunks) {
                try {
                    this._onData.fire(chunk);
                }
                catch (error) {
                    (0, ral_1.default)().console.error(`[ReadableStream]: Error while emitting data event: ${error}`);
                }
            }
            this.chunks = [];
            this.fillLevel = 0;
        }
    }
    triggerData() {
        this.timer = undefined;
        if (this.chunks.length === 0) {
            return;
        }
        const chunk = this.chunks.shift();
        this.fillLevel -= chunk.byteLength;
        this._onData.fire(chunk);
        this.signalSpace();
        if (this.chunks.length > 0 && this.mode === ReadableStreamMode.flowing) {
            this.timer = (0, ral_1.default)().timer.setImmediate(() => this.triggerData());
        }
    }
}
exports.ReadableStream = ReadableStream;
//# sourceMappingURL=streams.js.map