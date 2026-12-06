"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/* --------------------------------------------------------------------------------------------
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 * ------------------------------------------------------------------------------------------ */
/// <reference path="../../typings/webAssemblyNode.d.ts" preserve="true" />
const node_path_1 = __importDefault(require("node:path"));
const vscode_1 = require("vscode");
const ral_1 = __importDefault(require("../common/ral"));
const _ril = Object.freeze({
    path: node_path_1.default.posix,
    webAssembly: Object.freeze({
        async compile(uri) {
            const bits = await vscode_1.workspace.fs.readFile(uri);
            return WebAssembly.compile(bits);
        }
    })
});
function RIL() {
    return _ril;
}
(function (RIL) {
    function install() {
        ral_1.default.install(_ril);
    }
    RIL.install = install;
})(RIL || (RIL = {}));
if (!ral_1.default.isInstalled()) {
    ral_1.default.install(_ril);
}
exports.default = RIL;
//# sourceMappingURL=ril.js.map