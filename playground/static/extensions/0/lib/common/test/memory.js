"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Memory = void 0;
const ral_1 = __importDefault(require("../ral"));
const wasi_1 = require("../preview1/wasi");
class Memory {
    raw;
    dataView;
    index;
    encoder;
    decoder;
    constructor(byteLength = 65536, shared = false) {
        this.raw = shared ? new SharedArrayBuffer(byteLength) : new ArrayBuffer(byteLength);
        this.dataView = new DataView(this.raw);
        this.index = 0;
        this.encoder = (0, ral_1.default)().TextEncoder.create();
        this.decoder = (0, ral_1.default)().TextDecoder.create();
    }
    get buffer() {
        return this.raw;
    }
    grow(_delta) {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    }
    getRaw() {
        return this.raw;
    }
    alloc(bytes) {
        const result = this.index;
        this.index += bytes;
        return { $ptr: result, byteLength: bytes };
    }
    allocStruct(info) {
        const ptr = this.allocRaw(info.size);
        return info.create(this.dataView, ptr);
    }
    allocStructArray(size, info) {
        const ptr = this.allocRaw(size * info.size);
        const structs = new Array(size);
        for (let i = 0; i < size; i++) {
            const struct = info.create(this.dataView, ptr + i * info.size);
            structs[i] = struct;
        }
        return {
            get $ptr() { return ptr; },
            get size() { return size; },
            get(index) { return structs[index]; }
        };
    }
    readStruct(ptr, info) {
        return info.create(this.dataView, ptr);
    }
    allocUint32(value) {
        const ptr = this.allocRaw(Uint32Array.BYTES_PER_ELEMENT);
        value !== undefined && this.dataView.setUint32(ptr, value, true);
        const view = this.dataView;
        return {
            get $ptr() { return ptr; },
            get value() { return view.getUint32(ptr, true); },
            set value(value) { view.setUint32(ptr, value, true); }
        };
    }
    allocUint32Array(size) {
        const ptr = this.allocRaw(Uint32Array.BYTES_PER_ELEMENT * size);
        const view = this.dataView;
        return {
            get $ptr() { return ptr; },
            get size() { return size; },
            get(index) { return view.getUint32(ptr + index * Uint32Array.BYTES_PER_ELEMENT, true); },
            set(index, value) { view.setUint32(ptr + index * Uint32Array.BYTES_PER_ELEMENT, value, true); }
        };
    }
    allocBigUint64(value) {
        const ptr = this.allocRaw(BigUint64Array.BYTES_PER_ELEMENT);
        value !== undefined && this.dataView.setBigUint64(ptr, value, true);
        const view = this.dataView;
        return {
            get $ptr() { return ptr; },
            get value() { return view.getBigUint64(ptr, true); },
            set value(value) { view.setBigUint64(ptr, value, true); }
        };
    }
    allocString(value) {
        const bytes = this.encoder.encode(value);
        const ptr = this.allocRaw(bytes.length);
        (new Uint8Array(this.raw)).set(bytes, ptr);
        return {
            get $ptr() { return ptr; },
            get byteLength() { return bytes.length; }
        };
    }
    allocStringBuffer(length) {
        const ptr = this.allocRaw(length);
        const raw = this.raw;
        const that = this;
        return {
            get $ptr() { return ptr; },
            get value() {
                return that.decoder.decode((new Uint8Array(raw, ptr, length)).slice(0));
            }
        };
    }
    readString(ptr) {
        const length = this.getStringLength(ptr);
        if (length === -1) {
            throw new Error(`No null terminate character found`);
        }
        return this.decoder.decode((new Uint8Array(this.raw, ptr, length)).slice(0));
    }
    allocBytes(bytes) {
        const ptr = this.allocRaw(bytes.length);
        (new Uint8Array(this.raw)).set(bytes, ptr);
        return {
            get $ptr() { return ptr; },
            get byteLength() { return bytes.length; }
        };
    }
    readBytes(ptr, length) {
        return new Uint8Array(this.raw, ptr, length);
    }
    allocRaw(bytes) {
        const result = this.index;
        this.index += bytes;
        return result;
    }
    getStringLength(start) {
        const bytes = new Uint8Array(this.raw);
        let index = start;
        while (index < bytes.byteLength) {
            if (bytes[index] === 0) {
                return index - start;
            }
            index++;
        }
        return -1;
    }
}
exports.Memory = Memory;
//# sourceMappingURL=memory.js.map