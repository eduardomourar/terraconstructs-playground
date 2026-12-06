"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
const wasi_1 = require("../preview1/wasi");
const deviceDriver_1 = require("../deviceDriver");
function create(deviceId, uri) {
    const result = Object.create(null);
    return Object.assign(result, deviceDriver_1.NoSysDeviceDriver, {
        id: deviceId,
        uri: uri,
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        joinPath() {
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        createStdioFileDescriptor() {
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        }
    });
}
//# sourceMappingURL=testFileSystemDeviceDriver.js.map