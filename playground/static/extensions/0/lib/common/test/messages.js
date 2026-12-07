"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestSetupMessage = exports.ConsoleMessage = exports.TestsDoneMessage = void 0;
var TestsDoneMessage;
(function (TestsDoneMessage) {
    function is(message) {
        const candidate = message;
        return candidate.method === 'testsDone';
    }
    TestsDoneMessage.is = is;
})(TestsDoneMessage || (exports.TestsDoneMessage = TestsDoneMessage = {}));
var ConsoleMessage;
(function (ConsoleMessage) {
    function is(message) {
        const candidate = message;
        return candidate.method === 'console';
    }
    ConsoleMessage.is = is;
})(ConsoleMessage || (exports.ConsoleMessage = ConsoleMessage = {}));
var TestSetupMessage;
(function (TestSetupMessage) {
    function is(message) {
        const candidate = message;
        return candidate.method === 'testSetup';
    }
    TestSetupMessage.is = is;
})(TestSetupMessage || (exports.TestSetupMessage = TestSetupMessage = {}));
//# sourceMappingURL=messages.js.map