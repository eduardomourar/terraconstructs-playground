"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.WritePermDeniedDeviceDriver = exports.NoSysDeviceDriver = exports.FileSystemDeviceDriver = exports.DeviceDriverKind = void 0;
const wasi_1 = require("./preview1/wasi");
var DeviceDriverKind;
(function (DeviceDriverKind) {
    DeviceDriverKind["character"] = "character";
    DeviceDriverKind["fileSystem"] = "fileSystem";
})(DeviceDriverKind || (exports.DeviceDriverKind = DeviceDriverKind = {}));
var FileSystemDeviceDriver;
(function (FileSystemDeviceDriver) {
    function is(value) {
        const candidate = value;
        return candidate.kind === DeviceDriverKind.fileSystem;
    }
    FileSystemDeviceDriver.is = is;
})(FileSystemDeviceDriver || (exports.FileSystemDeviceDriver = FileSystemDeviceDriver = {}));
exports.NoSysDeviceDriver = {
    fd_advise() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_allocate() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_close() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_datasync() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_fdstat_get() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_fdstat_set_flags() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_get() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_set_size() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_set_times() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_pread() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_pwrite() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_read() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_readdir() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_seek() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_renumber() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_sync() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_tell() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_write() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_create_directory() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_filestat_get() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_filestat_set_times() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_link() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_open() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_readlink() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_remove_directory() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_rename() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_symlink() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_unlink_file() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_create_prestat_fd() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_bytesAvailable() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    }
};
exports.WritePermDeniedDeviceDriver = {
    fd_allocate() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_datasync() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_fdstat_set_flags() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_filestat_set_size() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_filestat_set_times() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_pwrite() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_renumber() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_sync() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    fd_write() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_create_directory() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_filestat_set_times() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_link() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_remove_directory() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_rename() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_symlink() {
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    },
    path_unlink_file() {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    }
};
//# sourceMappingURL=deviceDriver.js.map