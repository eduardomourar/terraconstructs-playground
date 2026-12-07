"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ptr = exports.S64 = exports.U64 = exports.Size = exports.U32 = exports.U16 = exports.Bytes = exports.Byte = exports.U8 = exports.WasiFunctions = exports.ReverseTransfer = exports.MemoryTransfer = exports.ArgumentsTransfer = exports.MemoryTransferDirection = exports.WasiFunctionSignature = exports.DataKind = exports.ParamKind = void 0;
var ParamKind;
(function (ParamKind) {
    ParamKind[ParamKind["ptr"] = 1] = "ptr";
    ParamKind[ParamKind["number"] = 2] = "number";
    ParamKind[ParamKind["bigint"] = 3] = "bigint";
})(ParamKind || (exports.ParamKind = ParamKind = {}));
var DataKind;
(function (DataKind) {
    DataKind[DataKind["param"] = 1] = "param";
    DataKind[DataKind["result"] = 2] = "result";
    DataKind[DataKind["both"] = 3] = "both";
})(DataKind || (exports.DataKind = DataKind = {}));
const ptr_size = 4;
const PtrParam = { kind: ParamKind.ptr, size: ptr_size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
var WasiFunctionSignature;
(function (WasiFunctionSignature) {
    function create(params) {
        return {
            params,
            memorySize: getMemorySize(params)
        };
    }
    WasiFunctionSignature.create = create;
    function getMemorySize(params) {
        let result = 0;
        for (const param of params) {
            result += param.size;
        }
        return result;
    }
})(WasiFunctionSignature || (exports.WasiFunctionSignature = WasiFunctionSignature = {}));
var MemoryTransferDirection;
(function (MemoryTransferDirection) {
    MemoryTransferDirection[MemoryTransferDirection["param"] = 1] = "param";
    MemoryTransferDirection[MemoryTransferDirection["result"] = 2] = "result";
    MemoryTransferDirection[MemoryTransferDirection["both"] = 3] = "both";
})(MemoryTransferDirection || (exports.MemoryTransferDirection = MemoryTransferDirection = {}));
var ArgumentsTransfer;
(function (ArgumentsTransfer) {
    ArgumentsTransfer.Null = {
        items: [],
        size: 0
    };
    function create(items) {
        return {
            items,
            size: getMemorySize(items)
        };
    }
    ArgumentsTransfer.create = create;
    function getMemorySize(transfers) {
        let result = 0;
        for (const transfer of transfers) {
            result += transfer.memorySize;
        }
        return result;
    }
})(ArgumentsTransfer || (exports.ArgumentsTransfer = ArgumentsTransfer = {}));
var MemoryTransfer;
(function (MemoryTransfer) {
    function isCustom(transfer) {
        const candidate = transfer;
        return candidate && typeof candidate.copy === 'function' && typeof candidate.size === 'number';
    }
    MemoryTransfer.isCustom = isCustom;
    function isArguments(transfer) {
        const candidate = transfer;
        return candidate && Array.isArray(candidate.items) && typeof candidate.size === 'number';
    }
    MemoryTransfer.isArguments = isArguments;
})(MemoryTransfer || (exports.MemoryTransfer = MemoryTransfer = {}));
var ReverseTransfer;
(function (ReverseTransfer) {
    function isCustom(transfer) {
        const candidate = transfer;
        return candidate && typeof candidate.copy === 'function';
    }
    ReverseTransfer.isCustom = isCustom;
    function isArguments(transfer) {
        const candidate = transfer;
        return candidate && Array.isArray(candidate);
    }
    ReverseTransfer.isArguments = isArguments;
})(ReverseTransfer || (exports.ReverseTransfer = ReverseTransfer = {}));
var _WasiFunctions;
(function (_WasiFunctions) {
    const callbacks = [];
    const name2Index = new Map();
    const index2Name = new Map();
    function functionAt(index) {
        if (index >= callbacks.length) {
            throw new Error('Should never happen');
        }
        return callbacks[index];
    }
    _WasiFunctions.functionAt = functionAt;
    function get(name) {
        const index = name2Index.get(name);
        if (index === undefined) {
            throw new Error('Should never happen');
        }
        return callbacks[index];
    }
    _WasiFunctions.get = get;
    function getIndex(name) {
        const result = name2Index.get(name);
        if (result === undefined) {
            throw new Error('Should never happen');
        }
        return result;
    }
    _WasiFunctions.getIndex = getIndex;
    function getName(index) {
        const result = index2Name.get(index);
        if (result === undefined) {
            throw new Error('Should never happen');
        }
        return result;
    }
    _WasiFunctions.getName = getName;
    function add(wasiFunction) {
        const index = callbacks.length;
        callbacks.push(wasiFunction);
        name2Index.set(wasiFunction.name, index);
        index2Name.set(index, wasiFunction.name);
    }
    _WasiFunctions.add = add;
})(_WasiFunctions || (_WasiFunctions = {}));
exports.WasiFunctions = _WasiFunctions;
var U8;
(function (U8) {
    U8.size = 1;
    U8.$ptr = PtrParam;
    U8.$param = { kind: ParamKind.number, size: U8.size, write: (view, offset, value) => view.setUint8(offset, value), read: (view, offset) => view.getUint8(offset) };
})(U8 || (exports.U8 = U8 = {}));
exports.Byte = U8;
var Bytes;
(function (Bytes) {
    Bytes.$ptr = PtrParam;
    function createTransfer(length, direction) {
        return {
            memorySize: length,
            copy: (wasmMemory, from, transferMemory, to) => {
                if (direction === MemoryTransferDirection.param || direction === MemoryTransferDirection.both) {
                    new Uint8Array(transferMemory, to, length).set(new Uint8Array(wasmMemory, from, length));
                }
                return direction === MemoryTransferDirection.param ? undefined : { from: to, to: from, size: length };
            }
        };
    }
    Bytes.createTransfer = createTransfer;
})(Bytes || (exports.Bytes = Bytes = {}));
var U16;
(function (U16) {
    U16.size = 2;
    U16.$ptr = PtrParam;
    U16.$param = { kind: ParamKind.number, size: U16.size, write: (view, offset, value) => view.setUint16(offset, value, true), read: (view, offset) => view.getUint16(offset, true) };
})(U16 || (exports.U16 = U16 = {}));
var U32;
(function (U32) {
    U32.size = 4;
    U32.$ptr = PtrParam;
    U32.$param = { kind: ParamKind.number, size: U32.size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
    U32.$transfer = {
        memorySize: U32.size,
        copy: (_wasmMemory, from, _transferMemory, to) => {
            // We have a result pointer so we only need instructions to copy the
            // result back into the wasm memory
            return { from: to, to: from, size: U32.size };
        }
    };
})(U32 || (exports.U32 = U32 = {}));
exports.Size = U32;
var U64;
(function (U64) {
    U64.size = 8;
    U64.$ptr = PtrParam;
    U64.$param = { kind: ParamKind.bigint, size: U64.size, write: (view, offset, value) => view.setBigUint64(offset, value, true), read: (view, offset) => view.getBigUint64(offset, true) };
    U64.$transfer = {
        memorySize: U64.size,
        copy: (_wasmMemory, from, _transferMemory, to) => {
            // We have a result pointer so we only need instructions to copy the
            // result back into the wasm memory
            return { from: to, to: from, size: U64.size };
        }
    };
})(U64 || (exports.U64 = U64 = {}));
var S64;
(function (S64) {
    S64.size = 8;
    S64.$ptr = PtrParam;
    S64.$param = { kind: ParamKind.bigint, size: S64.size, write: (view, offset, value) => view.setBigInt64(offset, value, true), read: (view, offset) => view.getBigInt64(offset, true) };
})(S64 || (exports.S64 = S64 = {}));
var Ptr;
(function (Ptr) {
    Ptr.size = 4;
    Ptr.$param = PtrParam;
    function createTransfer(length, direction) {
        return {
            memorySize: length * Ptr.size,
            copy: (wasmMemory, from, transferMemory, to) => {
                if (direction === MemoryTransferDirection.param || direction === MemoryTransferDirection.both) {
                    new Uint8Array(transferMemory, to, Ptr.size).set(new Uint8Array(wasmMemory, from, Ptr.size));
                }
                return direction === MemoryTransferDirection.param ? undefined : { from: to, to: from, size: Ptr.size };
            }
        };
    }
    Ptr.createTransfer = createTransfer;
})(Ptr || (exports.Ptr = Ptr = {}));
//# sourceMappingURL=wasiMeta.js.map