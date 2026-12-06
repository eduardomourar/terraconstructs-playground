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
const ral_1 = __importDefault(require("../common/ral"));
const path = __importStar(require("./path"));
// In Browser environments we can only encode / decode utf-8
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const _ril = Object.freeze({
    TextEncoder: Object.freeze({
        create(_encoding = 'utf-8') {
            return encoder;
        }
    }),
    TextDecoder: Object.freeze({
        create(_encoding = 'utf-8') {
            return {
                decode(input) {
                    if (input === undefined) {
                        return decoder.decode(input);
                    }
                    else {
                        if (input.buffer instanceof SharedArrayBuffer) {
                            return decoder.decode(input.slice(0));
                        }
                        else {
                            return decoder.decode(input);
                        }
                    }
                }
            };
        }
    }),
    console: console,
    timer: Object.freeze({
        setTimeout(callback, ms, ...args) {
            const handle = setTimeout(callback, ms, ...args);
            return { dispose: () => clearTimeout(handle) };
        },
        setImmediate(callback, ...args) {
            const handle = setTimeout(callback, 0, ...args);
            return { dispose: () => clearTimeout(handle) };
        },
        setInterval(callback, ms, ...args) {
            const handle = setInterval(callback, ms, ...args);
            return { dispose: () => clearInterval(handle) };
        },
    }),
    clock: Object.freeze({
        realtime() {
            // Date.now is in ms but clock API is in ns.
            return BigInt(Date.now()) * 1000000n;
        },
        monotonic() {
            // digits are ms, decimal places are fractions of ms.
            const now = self.performance.timeOrigin + self.performance.now();
            const ms = Math.trunc(now);
            const msf = now - ms;
            // We need to convert everything into nanoseconds
            return BigInt(ms) * 1000000n + BigInt(Math.round(msf * 1000000));
        },
    }),
    crypto: Object.freeze({
        randomGet(size) {
            const result = new Uint8Array(size);
            self.crypto.getRandomValues(result);
            return result;
        },
        randomUUID() {
            if (crypto.randomUUID) {
                return crypto.randomUUID();
            }
            return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4)).toString(16));
        }
    }),
    path: path,
    workbench: Object.freeze({
        hasTrash: false
    })
});
function RIL() {
    return _ril;
}
(function (RIL) {
    function install() {
        if (!ral_1.default.isInstalled()) {
            ral_1.default.install(_ril);
        }
    }
    RIL.install = install;
})(RIL || (RIL = {}));
if (!ral_1.default.isInstalled()) {
    ral_1.default.install(_ril);
}
exports.default = RIL;
//# sourceMappingURL=ril.js.map