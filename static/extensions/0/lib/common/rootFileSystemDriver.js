"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
const vscode_1 = require("vscode");
const deviceDriver_1 = require("./deviceDriver");
const fileDescriptor_1 = require("./fileDescriptor");
const wasi_1 = require("./preview1/wasi");
const wasi_2 = require("./preview1/wasi");
const ral_1 = __importDefault(require("./ral"));
const DirectoryBaseRights = wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.path_create_directory |
    wasi_1.Rights.path_create_file | wasi_1.Rights.path_link_source | wasi_1.Rights.path_link_target | wasi_1.Rights.path_open |
    wasi_1.Rights.fd_readdir | wasi_1.Rights.path_readlink | wasi_1.Rights.path_rename_source | wasi_1.Rights.path_rename_target |
    wasi_1.Rights.path_filestat_get | wasi_1.Rights.path_filestat_set_size | wasi_1.Rights.path_filestat_set_times |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.path_remove_directory | wasi_1.Rights.path_unlink_file |
    wasi_1.Rights.path_symlink;
const FileBaseRights = wasi_1.Rights.fd_datasync | wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek | wasi_1.Rights.fd_fdstat_set_flags |
    wasi_1.Rights.fd_sync | wasi_1.Rights.fd_tell | wasi_1.Rights.fd_write | wasi_1.Rights.fd_advise | wasi_1.Rights.fd_allocate | wasi_1.Rights.fd_filestat_get |
    wasi_1.Rights.fd_filestat_set_size | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.poll_fd_readwrite;
const DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
class DirectoryFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.directory, rights_base, rights_inheriting, fdflags, inode);
    }
    with(change) {
        return new DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
    }
}
var NodeKind;
(function (NodeKind) {
    NodeKind[NodeKind["VirtualDirectory"] = 0] = "VirtualDirectory";
    NodeKind[NodeKind["MountPoint"] = 1] = "MountPoint";
})(NodeKind || (NodeKind = {}));
var VirtualDirectoryNode;
(function (VirtualDirectoryNode) {
    function create(id, parent, name) {
        return {
            kind: NodeKind.VirtualDirectory,
            inode: id,
            parent,
            name,
            entries: new Map()
        };
    }
    VirtualDirectoryNode.create = create;
})(VirtualDirectoryNode || (VirtualDirectoryNode = {}));
var MountPointNode;
(function (MountPointNode) {
    function create(id, parent, name, deviceDriver) {
        return {
            kind: NodeKind.MountPoint,
            inode: id,
            parent,
            name,
            deviceDriver
        };
    }
    MountPointNode.create = create;
})(MountPointNode || (MountPointNode = {}));
class VirtualRootFileSystem {
    static inodeCounter = 1n;
    deviceId;
    inodes;
    root;
    deviceDrivers;
    mountPoints;
    constructor(deviceId) {
        this.deviceId = deviceId;
        this.inodes = new Map();
        this.root = VirtualDirectoryNode.create(VirtualRootFileSystem.inodeCounter++, undefined, '/');
        this.inodes.set(this.root.inode, this.root);
        this.deviceDrivers = new Map();
        this.mountPoints = new Map();
    }
    isRoot(node) {
        return node.inode === this.root.inode;
    }
    addMountPoint(filepath, deviceDriver) {
        if (filepath.length === 0) {
            throw new Error('Cannot mount root');
        }
        const path = (0, ral_1.default)().path;
        if (filepath.charAt(0) !== path.sep) {
            throw new Error(`Cannot mount relative path: ${filepath}`);
        }
        const segments = filepath.split(path.sep);
        segments.shift();
        let current = this.root;
        for (let i = 0; i < segments.length; i++) {
            if (current.kind === NodeKind.MountPoint) {
                throw new Error(`Cannot create virtual folder over mount point: ${path.sep}${segments.slice(0, i + 1).join(path.sep)}`);
            }
            const segment = segments[i];
            if (i === segments.length - 1) {
                const child = MountPointNode.create(VirtualRootFileSystem.inodeCounter++, current, segment, deviceDriver);
                this.inodes.set(child.inode, child);
                current.entries.set(segment, child);
                this.deviceDrivers.set(deviceDriver, child);
                this.mountPoints.set(filepath, child);
            }
            else {
                let child = current.entries.get(segment);
                if (child === undefined) {
                    child = VirtualDirectoryNode.create(VirtualRootFileSystem.inodeCounter++, current, segment);
                    current.entries.set(segment, child);
                    this.inodes.set(child.inode, child);
                }
                current = child;
            }
        }
    }
    getNode(inode) {
        const node = this.inodes.get(inode);
        if (node === undefined) {
            throw new wasi_1.WasiError(wasi_2.Errno.badf);
        }
        return node;
    }
    findNode(parentNode, filePath) {
        const path = (0, ral_1.default)().path;
        filePath = path.normalize(filePath);
        if (filePath === '/') {
            return [this.root, filePath];
        }
        else if (filePath === '.') {
            return parentNode.kind === NodeKind.VirtualDirectory ? [parentNode, undefined] : [parentNode, filePath];
        }
        else if (filePath === '..') {
            if (parentNode.parent === undefined) {
                return [this.root, undefined];
            }
            else {
                return [parentNode.parent, undefined];
            }
        }
        const segments = filePath.split(path.sep);
        // The filepath is absolute, so the first segment is empty.
        if (segments[0] === '') {
            // We have an absolute path so we need to start at the root. Otherwise
            // the path is not valid.
            if (parentNode !== this.root) {
                throw new wasi_1.WasiError(wasi_2.Errno.noent);
            }
            segments.shift();
        }
        let current = parentNode;
        for (let i = 0; i < segments.length; i++) {
            if (current.kind === NodeKind.MountPoint) {
                return [current, path.join(...segments.slice(i))];
            }
            const segment = segments[i];
            const child = current.entries.get(segment);
            if (child === undefined) {
                throw new wasi_1.WasiError(wasi_2.Errno.noent);
            }
            else if (i === segments.length - 1) {
                return child.kind === NodeKind.VirtualDirectory ? [child, undefined] : [child, '.'];
            }
            current = child;
        }
        throw new wasi_1.WasiError(wasi_2.Errno.noent);
    }
    makeVirtualPath(deviceDriver, filepath) {
        const node = this.deviceDrivers.get(deviceDriver);
        if (node === undefined) {
            return undefined;
        }
        const nodePath = this.getPath(node);
        return (0, ral_1.default)().path.join(nodePath, filepath);
    }
    getDeviceDriver(path) {
        const [node, relativePath] = this.findNode(this.root, path);
        if (node.kind === NodeKind.MountPoint) {
            return [node.deviceDriver, relativePath];
        }
        else {
            return [undefined, path];
        }
    }
    getMountPoint(uri) {
        const uriStr = uri.toString();
        for (const [mountPoint, node] of this.mountPoints) {
            const root = node.deviceDriver.uri;
            const rootStr = root.toString();
            if (uriStr === rootStr || (uriStr.startsWith(rootStr) && (rootStr.charAt(rootStr.length - 1) === '/' || uriStr.charAt(rootStr.length) === '/'))) {
                return [mountPoint, root];
            }
        }
        return [undefined, uri];
    }
    getPath(inode) {
        const parts = [];
        let current = inode;
        do {
            parts.push(current.name);
            current = current.parent;
        } while (current !== undefined);
        return (0, ral_1.default)().path.join(...parts.reverse());
    }
}
function create(deviceId, rootFileDescriptors, mountPoints) {
    let $atim = BigInt(Date.now()) * 1000000n;
    let $mtim = $atim;
    let $ctim = $atim;
    function assertDirectoryDescriptor(fileDescriptor) {
        if (fileDescriptor.fileType !== wasi_1.Filetype.directory) {
            throw new wasi_1.WasiError(wasi_2.Errno.badf);
        }
    }
    function createFileDescriptor(fd, inode) {
        return new DirectoryFileDescriptor(deviceId, fd, DirectoryBaseRights, DirectoryInheritingRights, 0, inode);
    }
    function createRootFileDescriptor(fd) {
        return createFileDescriptor(fd, $fs.root.inode);
    }
    const $fs = new VirtualRootFileSystem(deviceId);
    for (const [filepath, driver] of mountPoints) {
        $fs.addMountPoint(filepath, driver);
    }
    const $driver = {
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        id: deviceId,
        uri: vscode_1.Uri.from({ scheme: 'wasi-root', path: '/' }),
        makeVirtualPath(deviceDriver, filepath) {
            return $fs.makeVirtualPath(deviceDriver, filepath);
        },
        getDeviceDriver(path) {
            return $fs.getDeviceDriver(path);
        },
        getMountPoint(uri) {
            return $fs.getMountPoint(uri);
        },
        joinPath() {
            return undefined;
        },
        createStdioFileDescriptor() {
            throw new Error(`Virtual root FS can't provide stdio file descriptors`);
        },
        fd_create_prestat_fd(fd) {
            return Promise.resolve(createRootFileDescriptor(fd));
        },
        fd_close(_fileDescriptor) {
            return Promise.resolve();
        },
        fd_fdstat_get(fileDescriptor, result) {
            result.fs_filetype = fileDescriptor.fileType;
            result.fs_flags = fileDescriptor.fdflags;
            result.fs_rights_base = fileDescriptor.rights_base;
            result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
            return Promise.resolve();
        },
        fd_fdstat_set_flags(fileDescriptor, fdflags) {
            fileDescriptor.fdflags = fdflags;
            return Promise.resolve();
        },
        fd_filestat_get(fileDescriptor, result) {
            assertDirectoryDescriptor(fileDescriptor);
            const node = $fs.getNode(fileDescriptor.inode);
            if (node.kind === NodeKind.MountPoint) {
                throw new wasi_1.WasiError(wasi_2.Errno.badf);
            }
            result.dev = fileDescriptor.deviceId;
            result.ino = fileDescriptor.inode;
            result.filetype = fileDescriptor.fileType;
            result.nlink = 1n;
            result.size = BigInt(node.entries.size);
            result.atim = $atim;
            result.mtim = $mtim;
            result.ctim = $ctim;
            return Promise.resolve();
        },
        fd_filestat_set_times(_fileDescriptor, atim, mtim, _fst_flags) {
            $atim = atim;
            $mtim = mtim;
            return Promise.resolve();
        },
        async fd_readdir(fileDescriptor) {
            assertDirectoryDescriptor(fileDescriptor);
            const result = [];
            const node = $fs.getNode(fileDescriptor.inode);
            if (node.kind === NodeKind.MountPoint) {
                throw new wasi_1.WasiError(wasi_2.Errno.badf);
            }
            for (const child of node.entries.values()) {
                result.push({ d_name: child.name, d_type: wasi_1.Filetype.directory, d_ino: child.inode });
            }
            return result;
        },
        async path_filestat_get(fileDescriptor, flags, path, result) {
            assertDirectoryDescriptor(fileDescriptor);
            const parentNode = $fs.getNode(fileDescriptor.inode);
            if ($fs.isRoot(parentNode) && (path === '.' || path === '..' || path === '/')) {
                return this.fd_filestat_get(rootFileDescriptors.getRoot($this), result);
            }
            const [node, pathRemainder] = $fs.findNode(parentNode, path);
            // The leave is a file system device driver. Forward the call to it.
            if (node.kind === NodeKind.MountPoint) {
                const driver = node.deviceDriver;
                const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
                if (rootFileDescriptor === undefined) {
                    throw new wasi_1.WasiError(wasi_2.Errno.badf);
                }
                return driver.path_filestat_get(rootFileDescriptor, flags, pathRemainder, result);
            }
            result.dev = fileDescriptor.deviceId;
            result.ino = node.inode;
            result.filetype = wasi_1.Filetype.directory;
            result.nlink = 1n;
            result.size = BigInt(node.entries.size);
            result.atim = $atim;
            result.mtim = $mtim;
            result.ctim = $ctim;
            return Promise.resolve();
        },
        async path_open(parentDescriptor, dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) {
            assertDirectoryDescriptor(parentDescriptor);
            const parentNode = $fs.getNode(parentDescriptor.inode);
            const [node, pathRemainder] = $fs.findNode(parentNode, path);
            // The leave is a file system device driver. Forward the call to it.
            if (node.kind === NodeKind.MountPoint) {
                const driver = node.deviceDriver;
                const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
                if (rootFileDescriptor === undefined) {
                    throw new wasi_1.WasiError(wasi_2.Errno.noent);
                }
                return driver.path_open(rootFileDescriptor, dirflags, pathRemainder, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider);
            }
            // It is a virtual directory. Create a file descriptor for it.
            return createFileDescriptor(fdProvider.next(), node.inode);
        },
    };
    const $this = Object.assign({}, deviceDriver_1.NoSysDeviceDriver, $driver, deviceDriver_1.WritePermDeniedDeviceDriver);
    return $this;
}
//# sourceMappingURL=rootFileSystemDriver.js.map