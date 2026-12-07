"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BigInts = exports.code2Wasi = void 0;
const code = __importStar(require("vscode"));
const wasi = __importStar(require("./preview1/wasi"));
var code2Wasi;
(function (code2Wasi) {
    function asFileType(fileType) {
        switch (fileType) {
            case code.FileType.File:
                return wasi.Filetype.regular_file;
            case code.FileType.Directory:
                return wasi.Filetype.directory;
            case code.FileType.SymbolicLink:
                return wasi.Filetype.symbolic_link;
            default:
                return wasi.Filetype.unknown;
        }
    }
    code2Wasi.asFileType = asFileType;
    function asErrno(code) {
        switch (code) {
            case 'FileNotFound':
                return wasi.Errno.noent;
            case 'FileExists':
                return wasi.Errno.exist;
            case 'FileNotADirectory':
                return wasi.Errno.notdir;
            case 'FileIsADirectory':
                return wasi.Errno.isdir;
            case 'NoPermissions':
                return wasi.Errno.perm;
            case 'Unavailable':
                return wasi.Errno.busy;
            default:
                return wasi.Errno.inval;
        }
    }
    code2Wasi.asErrno = asErrno;
})(code2Wasi || (exports.code2Wasi = code2Wasi = {}));
var BigInts;
(function (BigInts) {
    const MAX_VALUE_AS_BIGINT = BigInt(Number.MAX_VALUE);
    function asNumber(value) {
        if (value > MAX_VALUE_AS_BIGINT) {
            throw new wasi.WasiError(wasi.Errno.fbig);
        }
        return Number(value);
    }
    BigInts.asNumber = asNumber;
    function max(...args) {
        return args.reduce((m, e) => e > m ? e : m);
    }
    BigInts.max = max;
    function min(...args) {
        return args.reduce((m, e) => e < m ? e : m);
    }
    BigInts.min = min;
})(BigInts || (exports.BigInts = BigInts = {}));
//# sourceMappingURL=converter.js.map