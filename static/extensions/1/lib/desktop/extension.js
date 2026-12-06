"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ril_1 = __importDefault(require("./ril"));
ril_1.default.install();
const extension_1 = require("../common/extension");
exports.activate = extension_1.activate;
exports.deactivate = extension_1.deactivate;
//# sourceMappingURL=extension.js.map