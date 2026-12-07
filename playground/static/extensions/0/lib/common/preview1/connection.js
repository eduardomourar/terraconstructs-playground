"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
/// <reference path="../../../typings/webAssemblyCommon.d.ts" preserve="true" />
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasiCallMessage = exports.TraceSummaryMessage = exports.TraceMessage = exports.WorkerDoneMessage = exports.WorkerReadyMessage = exports.StartThreadMessage = exports.StartMainMessage = exports.Offsets = void 0;
var Offsets;
(function (Offsets) {
    Offsets.lock_size = 4;
    Offsets.lock_index = 0;
    // Method to call.
    Offsets.method_size = 4;
    Offsets.method_index = Offsets.lock_index + Offsets.lock_size;
    // Errno
    Offsets.errno_size = 2;
    Offsets.errno_index = Offsets.method_index + Offsets.method_size;
    // params
    Offsets.params_index = Offsets.errno_index + Offsets.errno_size + 2; // 4 bytes alignment
    Offsets.header_size = Offsets.params_index;
})(Offsets || (exports.Offsets = Offsets = {}));
var StartMainMessage;
(function (StartMainMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'startMain';
    }
    StartMainMessage.is = is;
})(StartMainMessage || (exports.StartMainMessage = StartMainMessage = {}));
var StartThreadMessage;
(function (StartThreadMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'startThread';
    }
    StartThreadMessage.is = is;
})(StartThreadMessage || (exports.StartThreadMessage = StartThreadMessage = {}));
var WorkerReadyMessage;
(function (WorkerReadyMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'workerReady';
    }
    WorkerReadyMessage.is = is;
})(WorkerReadyMessage || (exports.WorkerReadyMessage = WorkerReadyMessage = {}));
var WorkerDoneMessage;
(function (WorkerDoneMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'workerDone';
    }
    WorkerDoneMessage.is = is;
})(WorkerDoneMessage || (exports.WorkerDoneMessage = WorkerDoneMessage = {}));
var TraceMessage;
(function (TraceMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'trace';
    }
    TraceMessage.is = is;
})(TraceMessage || (exports.TraceMessage = TraceMessage = {}));
var TraceSummaryMessage;
(function (TraceSummaryMessage) {
    function is(message) {
        const candidate = message;
        return candidate && candidate.method === 'traceSummary';
    }
    TraceSummaryMessage.is = is;
})(TraceSummaryMessage || (exports.TraceSummaryMessage = TraceSummaryMessage = {}));
var WasiCallMessage;
(function (WasiCallMessage) {
    function is(message) {
        return Array.isArray(message) && message.length === 2 && message[0] instanceof SharedArrayBuffer && message[1] instanceof SharedArrayBuffer;
    }
    WasiCallMessage.is = is;
})(WasiCallMessage || (exports.WasiCallMessage = WasiCallMessage = {}));
//# sourceMappingURL=connection.js.map