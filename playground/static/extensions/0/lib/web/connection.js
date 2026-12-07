"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrowserHostConnection = void 0;
const ral_1 = __importDefault(require("../common/ral"));
const host_1 = require("../common/preview1/host");
class BrowserHostConnection extends host_1.HostConnection {
    port;
    constructor(port) {
        super();
        this.port = port;
        this.port.onmessage = ((event) => {
            this.handleMessage(event.data).catch((0, ral_1.default)().console.error);
        });
    }
    postMessage(message) {
        this.port.postMessage(message);
    }
    destroy() {
        this.port.onmessage = null;
    }
}
exports.BrowserHostConnection = BrowserHostConnection;
//# sourceMappingURL=connection.js.map