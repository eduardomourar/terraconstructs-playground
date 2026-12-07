"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.CapturedPromise = void 0;
var CapturedPromise;
(function (CapturedPromise) {
    function create() {
        let _resolve;
        let _reject;
        const promise = new Promise((resolve, reject) => {
            _resolve = resolve;
            _reject = reject;
        });
        return {
            promise, resolve: _resolve, reject: _reject
        };
    }
    CapturedPromise.create = create;
})(CapturedPromise || (exports.CapturedPromise = CapturedPromise = {}));
//# sourceMappingURL=promises.js.map