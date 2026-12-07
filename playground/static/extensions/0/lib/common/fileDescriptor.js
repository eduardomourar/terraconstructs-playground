"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileDescriptors = exports.BaseFileDescriptor = void 0;
const wasi_1 = require("./preview1/wasi");
class BaseFileDescriptor {
    deviceId;
    fd;
    fileType;
    rights_base;
    rights_inheriting;
    fdflags;
    inode;
    constructor(deviceId, fd, fileType, rights_base, rights_inheriting, fdflags, inode) {
        this.deviceId = deviceId;
        this.fd = fd;
        this.fileType = fileType;
        this.rights_base = rights_base;
        this.rights_inheriting = rights_inheriting;
        this.fdflags = fdflags;
        this.inode = inode;
    }
    containsBaseRights(rights) {
        return (this.rights_base & rights) === rights;
    }
    assertRights(rights) {
        if (((this.rights_base | this.rights_inheriting) & rights) === rights) {
            return;
        }
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    }
    assertBaseRights(rights) {
        if ((this.rights_base & rights) === rights) {
            return;
        }
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    }
    assertInheritingRights(rights) {
        if ((this.rights_inheriting & rights) === rights) {
            return;
        }
        throw new wasi_1.WasiError(wasi_1.Errno.perm);
    }
    assertFdflags(fdflags) {
        if (!wasi_1.Rights.supportFdflags(this.rights_base, fdflags)) {
            throw new wasi_1.WasiError(wasi_1.Errno.perm);
        }
    }
    assertOflags(oflags) {
        if (!wasi_1.Rights.supportOflags(this.rights_base, oflags)) {
            throw new wasi_1.WasiError(wasi_1.Errno.perm);
        }
    }
    assertIsDirectory() {
        if (this.fileType !== wasi_1.Filetype.directory) {
            throw new wasi_1.WasiError(wasi_1.Errno.notdir);
        }
    }
}
exports.BaseFileDescriptor = BaseFileDescriptor;
class FileDescriptors {
    descriptors = new Map();
    rootDescriptors = new Map();
    mode = 'init';
    counter = 0;
    firstReal = 3;
    constructor() {
    }
    get firstRealFileDescriptor() {
        return this.firstReal;
    }
    next() {
        if (this.mode === 'init') {
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        }
        return this.counter++;
    }
    switchToRunning(start) {
        if (this.mode === 'running') {
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        }
        this.mode = 'running';
        this.counter = start;
        this.firstReal = start;
    }
    add(descriptor) {
        this.descriptors.set(descriptor.fd, descriptor);
    }
    get(fd) {
        const descriptor = this.descriptors.get(fd);
        if (!descriptor) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
        return descriptor;
    }
    has(fd) {
        return this.descriptors.has(fd);
    }
    delete(descriptor) {
        return this.descriptors.delete(descriptor.fd);
    }
    setRoot(driver, descriptor) {
        this.rootDescriptors.set(driver.id, descriptor);
    }
    getRoot(driver) {
        return this.rootDescriptors.get(driver.id);
    }
    entries() {
        return this.descriptors.entries();
    }
    keys() {
        return this.descriptors.keys();
    }
    values() {
        return this.descriptors.values();
    }
    [Symbol.iterator]() {
        return this.entries();
    }
}
exports.FileDescriptors = FileDescriptors;
//# sourceMappingURL=fileDescriptor.js.map