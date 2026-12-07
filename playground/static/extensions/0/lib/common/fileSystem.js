"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasmRootFileSystemImpl = exports.DirectoryNodeDescriptor = exports.CharacterDeviceNodeDescriptor = exports.FileNodeDescriptor = exports.BaseFileSystem = exports.Filetypes = void 0;
const ral_1 = __importDefault(require("./ral"));
const api_1 = require("./api");
const wasi_1 = require("./preview1/wasi");
const deviceDriver_1 = require("./deviceDriver");
const fileDescriptor_1 = require("./fileDescriptor");
const service_1 = require("./preview1/service");
var Filetypes;
(function (Filetypes) {
    function from(filetype) {
        switch (filetype) {
            case wasi_1.Filetype.directory:
                return api_1.Filetype.directory;
            case wasi_1.Filetype.regular_file:
                return api_1.Filetype.regular_file;
            case wasi_1.Filetype.character_device:
                return api_1.Filetype.character_device;
            default:
                return api_1.Filetype.unknown;
        }
    }
    Filetypes.from = from;
    function to(filetype) {
        switch (filetype) {
            case api_1.Filetype.regular_file:
                return wasi_1.Filetype.regular_file;
            case api_1.Filetype.directory:
                return wasi_1.Filetype.directory;
            case api_1.Filetype.character_device:
                return wasi_1.Filetype.character_device;
            default:
                return wasi_1.Filetype.unknown;
        }
    }
    Filetypes.to = to;
})(Filetypes || (exports.Filetypes = Filetypes = {}));
class BaseFileSystem {
    inodeCounter;
    root;
    constructor(root) {
        // 1n is reserved for root
        this.inodeCounter = 2n;
        this.root = root;
    }
    nextInode() {
        return this.inodeCounter++;
    }
    getRoot() {
        return this.root;
    }
    findNode(parentOrPath, p) {
        let parent;
        let path;
        if (typeof parentOrPath === 'string') {
            parent = this.root;
            path = parentOrPath;
        }
        else {
            parent = parentOrPath;
            path = p;
        }
        const parts = this.getSegmentsFromPath(path);
        if (parts.length === 1) {
            if (parts[0] === '.') {
                return parent;
            }
            else if (parts[0] === '..') {
                return parent.parent;
            }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
            switch (current.filetype) {
                case wasi_1.Filetype.regular_file:
                    return undefined;
                case wasi_1.Filetype.directory:
                    current = current.entries.get(parts[i]);
                    if (current === undefined) {
                        return undefined;
                    }
                    break;
            }
        }
        return current;
    }
    getSegmentsFromPath(path) {
        if (path.charAt(0) === '/') {
            path = path.substring(1);
        }
        if (path.charAt(path.length - 1) === '/') {
            path = path.substring(0, path.length - 1);
        }
        return path.normalize().split('/');
    }
}
exports.BaseFileSystem = BaseFileSystem;
class NodeDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    node;
    constructor(deviceId, fd, filetype, rights_base, rights_inheriting, fdflags, inode, node) {
        super(deviceId, fd, filetype, rights_base, rights_inheriting, fdflags, inode);
        this.node = node;
        this.node.refs++;
    }
    dispose() {
        this.node.refs--;
        return Promise.resolve();
    }
}
class FileNodeDescriptor extends NodeDescriptor {
    _cursor;
    constructor(deviceId, fd, rights_base, fdflags, inode, node) {
        super(deviceId, fd, wasi_1.Filetype.regular_file, rights_base, 0n, fdflags, inode, node);
        this._cursor = 0n;
    }
    with(change) {
        return new FileNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
    }
    get cursor() {
        return this._cursor;
    }
    set cursor(value) {
        if (value < 0) {
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        }
        this._cursor = value;
    }
}
exports.FileNodeDescriptor = FileNodeDescriptor;
class CharacterDeviceNodeDescriptor extends NodeDescriptor {
    constructor(deviceId, fd, rights_base, fdflags, inode, node) {
        super(deviceId, fd, wasi_1.Filetype.regular_file, rights_base, 0n, fdflags, inode, node);
    }
    with(change) {
        return new CharacterDeviceNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
    }
}
exports.CharacterDeviceNodeDescriptor = CharacterDeviceNodeDescriptor;
class DirectoryNodeDescriptor extends NodeDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode, node) {
        super(deviceId, fd, wasi_1.Filetype.directory, rights_base, rights_inheriting, fdflags, inode, node);
    }
    with(change) {
        return new DirectoryNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
    }
    childDirectoryRights(requested_rights, fileOnlyBaseRights) {
        return (this.rights_inheriting & requested_rights) & ~fileOnlyBaseRights;
    }
    childFileRights(requested_rights, directoryOnlyBaseRights) {
        return (this.rights_inheriting & requested_rights) & ~directoryOnlyBaseRights;
    }
}
exports.DirectoryNodeDescriptor = DirectoryNodeDescriptor;
class WasmRootFileSystemImpl {
    deviceDrivers;
    preOpens;
    fileDescriptors;
    service;
    virtualFileSystem;
    singleFileSystem;
    constructor(info, fileDescriptors) {
        this.deviceDrivers = info.deviceDrivers;
        this.preOpens = info.preOpens;
        this.fileDescriptors = fileDescriptors;
        if (info.kind === 'virtual') {
            this.service = service_1.FileSystemService.create(info.deviceDrivers, fileDescriptors, info.fileSystem, info.preOpens, {});
            this.virtualFileSystem = info.fileSystem;
        }
        else {
            this.service = service_1.FileSystemService.create(info.deviceDrivers, fileDescriptors, undefined, info.preOpens, {});
            this.singleFileSystem = info.fileSystem;
        }
    }
    async initialize() {
        let fd = 3;
        let errno;
        const memory = new ArrayBuffer(1024);
        do {
            errno = await this.service.fd_prestat_get(memory, fd++, 0);
        } while (errno === wasi_1.Errno.success);
    }
    getDeviceDrivers() {
        return Array.from(this.deviceDrivers.values());
    }
    getPreOpenDirectories() {
        return this.preOpens;
    }
    getVirtualRootFileSystem() {
        return this.virtualFileSystem;
    }
    /**
     * A `FileSystemDeviceDriver` facade that routes every operation to the driver
     * that actually owns the file descriptor it's given, by `deviceId` - the way
     * `FileSystemService` dispatches wasip1 syscalls.
     *
     * Needed because this root's own driver only handles descriptors it created
     * itself (e.g. the prestat root, or a virtual directory entry between mount
     * points). Crossing into an actual mount point (`path_open` resolving into
     * `/workspace`, say) returns a descriptor owned by *that* mount's driver, and
     * every later call against it (`fd_readdir`, `fd_pread`, `fd_close`, ...) must
     * go to that same driver, not back to this root's.
     */
    getDeviceDriverFacade() {
        const root = this.virtualFileSystem ?? this.singleFileSystem;
        const deviceDrivers = this.deviceDrivers;
        const driverFor = (fileDescriptor) => {
            const driver = deviceDrivers.get(fileDescriptor.deviceId);
            return deviceDriver_1.FileSystemDeviceDriver.is(driver) ? driver : root;
        };
        // `path_open` resolving onto a mount's own root (e.g. opening `/workspace` itself,
        // which `rootFileSystemDriver.ts`'s `findNode` resolves to that mount's path '.')
        // hands back the driver's permanent root reference the same way `fd_create_prestat_fd`
        // does, without incrementing any refcount for it. `fd_close`ing it would still
        // decrement one it never acquired, breaking that mount's *next* open. Descriptors
        // crossing into a different driver than the one `path_open` was called against are
        // tracked here and never actually closed, the same way the top-level root isn't.
        const borrowedMountRoots = new WeakSet();
        return {
            ...root,
            fd_close: fileDescriptor => borrowedMountRoots.has(fileDescriptor) ? Promise.resolve() : driverFor(fileDescriptor).fd_close(fileDescriptor),
            fd_filestat_get: (fileDescriptor, result) => driverFor(fileDescriptor).fd_filestat_get(fileDescriptor, result),
            fd_readdir: fileDescriptor => driverFor(fileDescriptor).fd_readdir(fileDescriptor),
            fd_pread: (fileDescriptor, offset, buffers) => driverFor(fileDescriptor).fd_pread(fileDescriptor, offset, buffers),
            fd_pwrite: (fileDescriptor, offset, buffers) => driverFor(fileDescriptor).fd_pwrite(fileDescriptor, offset, buffers),
            fd_filestat_set_size: (fileDescriptor, size) => driverFor(fileDescriptor).fd_filestat_set_size(fileDescriptor, size),
            path_filestat_get: (fileDescriptor, flags, path, result) => driverFor(fileDescriptor).path_filestat_get(fileDescriptor, flags, path, result),
            path_open: async (fileDescriptor, dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) => {
                const sourceDriver = driverFor(fileDescriptor);
                const result = await sourceDriver.path_open(fileDescriptor, dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider);
                if (driverFor(result) !== sourceDriver) {
                    borrowedMountRoots.add(result);
                }
                return result;
            },
            path_create_directory: (fileDescriptor, path) => driverFor(fileDescriptor).path_create_directory(fileDescriptor, path),
            path_unlink_file: (fileDescriptor, path) => driverFor(fileDescriptor).path_unlink_file(fileDescriptor, path),
            path_remove_directory: (fileDescriptor, path) => driverFor(fileDescriptor).path_remove_directory(fileDescriptor, path),
            path_rename: (fileDescriptor, old_path, newFileDescriptor, new_path) => {
                const driver = driverFor(fileDescriptor);
                if (driver !== driverFor(newFileDescriptor)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.xdev);
                }
                return driver.path_rename(fileDescriptor, old_path, newFileDescriptor, new_path);
            },
            // The prestat root is always this root's own descriptor, never a mount's.
            fd_create_prestat_fd: fd => root.fd_create_prestat_fd(fd)
        };
    }
    async toVSCode(path) {
        try {
            const [deviceDriver, relativePath] = this.getDeviceDriver(path);
            if (deviceDriver === undefined) {
                return undefined;
            }
            return deviceDriver.joinPath(...relativePath.split('/'));
        }
        catch (error) {
            if (error instanceof wasi_1.WasiError && error.errno === wasi_1.Errno.noent) {
                return undefined;
            }
            throw error;
        }
    }
    async toWasm(uri) {
        try {
            const [mountPoint, root] = this.getMountPoint(uri);
            if (mountPoint === undefined) {
                return undefined;
            }
            const relative = uri.toString().substring(root.toString().length + 1);
            return (0, ral_1.default)().path.join(mountPoint, relative);
        }
        catch (error) {
            if (error instanceof wasi_1.WasiError && error.errno === wasi_1.Errno.noent) {
                return undefined;
            }
            throw error;
        }
    }
    async stat(path) {
        const [fileDescriptor, relativePath] = this.getFileDescriptor(path);
        if (fileDescriptor !== undefined) {
            const deviceDriver = this.deviceDrivers.get(fileDescriptor.deviceId);
            if (deviceDriver !== undefined && deviceDriver.kind === 'fileSystem') {
                const result = wasi_1.Filestat.createHeap();
                await deviceDriver.path_filestat_get(fileDescriptor, wasi_1.Lookupflags.none, relativePath, result);
                return { filetype: Filetypes.from(result.filetype) };
            }
        }
        throw new wasi_1.WasiError(wasi_1.Errno.noent);
    }
    getFileDescriptor(path) {
        if (this.virtualFileSystem !== undefined) {
            const [deviceDriver, rest] = this.virtualFileSystem.getDeviceDriver(path);
            if (deviceDriver !== undefined) {
                return [this.fileDescriptors.getRoot(deviceDriver), rest];
            }
            else {
                return [this.fileDescriptors.getRoot(this.virtualFileSystem), path];
            }
        }
        else if (this.singleFileSystem !== undefined) {
            return [this.fileDescriptors.getRoot(this.singleFileSystem), path];
        }
        else {
            return [undefined, path];
        }
    }
    getDeviceDriver(path) {
        if (this.virtualFileSystem !== undefined) {
            return this.virtualFileSystem.getDeviceDriver(path);
        }
        else if (this.singleFileSystem !== undefined) {
            return [this.singleFileSystem, path];
        }
        else {
            return [undefined, path];
        }
    }
    getMountPoint(uri) {
        if (this.virtualFileSystem !== undefined) {
            return this.virtualFileSystem.getMountPoint(uri);
        }
        else if (this.singleFileSystem !== undefined) {
            const uriStr = uri.toString();
            const rootStr = this.singleFileSystem.uri.toString();
            if (uriStr === rootStr || (uriStr.startsWith(rootStr) && uriStr.charAt(rootStr.length) === '/')) {
                return ['/', this.singleFileSystem.uri];
            }
        }
        return [undefined, uri];
    }
}
exports.WasmRootFileSystemImpl = WasmRootFileSystemImpl;
//# sourceMappingURL=fileSystem.js.map