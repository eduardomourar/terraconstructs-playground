"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ril_1 = __importDefault(require("./ril"));
ril_1.default.install();
const vscode_1 = require("vscode");
const api_1 = require("../common/api");
const process_1 = require("./process");
async function activate(context) {
    return new api_1.APILoader(context, process_1.NodeWasiProcess, async (source) => {
        const bits = await vscode_1.workspace.fs.readFile(source);
        return WebAssembly.compile(bits);
    });
}
function deactivate() {
}
//# sourceMappingURL=extension.js.map