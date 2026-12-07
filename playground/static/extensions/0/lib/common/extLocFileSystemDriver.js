"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
const vscode_1 = require("vscode");
const deviceDriver_1 = require("../common/deviceDriver");
const fileDescriptor_1 = require("../common/fileDescriptor");
const wasi_1 = require("../common/preview1/wasi");
const wasi_2 = require("../common/preview1/wasi");
const wasi_3 = require("../common/preview1/wasi");
const wasi_4 = require("../common/preview1/wasi");
const converter_1 = require("../common/converter");
// The Unpkg file system is readonly.
const DirectoryBaseRights = wasi_4.Rights.path_open | wasi_4.Rights.fd_readdir | wasi_4.Rights.path_filestat_get | wasi_4.Rights.fd_filestat_get;
const FileBaseRights = wasi_4.Rights.fd_read | wasi_4.Rights.fd_seek | wasi_4.Rights.fd_tell | wasi_4.Rights.fd_advise | wasi_4.Rights.fd_filestat_get | wasi_4.Rights.poll_fd_readwrite;
const DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
const DirectoryOnlyBaseRights = DirectoryBaseRights & ~FileBaseRights;
const FileOnlyBaseRights = FileBaseRights & DirectoryBaseRights;
var NodeKind;
(function (NodeKind) {
    NodeKind[NodeKind["File"] = 0] = "File";
    NodeKind[NodeKind["Directory"] = 1] = "Directory";
})(NodeKind || (NodeKind = {}));
var FileNode;
(function (FileNode) {
    function create(parent, inode, name, time, size) {
        return {
            kind: NodeKind.File,
            parent,
            inode,
            name,
            time,
            size,
            refs: 0,
            content: undefined
        };
    }
    FileNode.create = create;
})(FileNode || (FileNode = {}));
var DirectoryNode;
(function (DirectoryNode) {
    function create(parent, id, name, time, size) {
        return {
            kind: NodeKind.Directory,
            inode: id,
            name,
            time,
            size,
            refs: 0,
            parent,
            entries: new Map()
        };
    }
    DirectoryNode.create = create;
})(DirectoryNode || (DirectoryNode = {}));
class FileSystem {
    baseUri;
    root;
    constructor(baseUri, dump) {
        this.baseUri = baseUri;
        this.root = this.parseDump(dump);
    }
    getRoot() {
        return this.root;
    }
    refNode(node) {
        node.refs++;
    }
    unrefNode(node) {
        node.refs--;
        if (node.refs === 0 && node.kind === NodeKind.File) {
            node.content = undefined;
        }
    }
    async getContent(node) {
        if (node.content !== undefined) {
            return node.content;
        }
        try {
            const segments = this.getSegmentsFromNode(node);
            const vscode_fs = vscode_1.Uri.joinPath(this.baseUri, ...segments);
            const content = await vscode_1.workspace.fs.readFile(vscode_fs);
            node.content = content;
            return node.content;
        }
        catch (error) {
            throw new wasi_3.WasiError(wasi_2.Errno.noent);
        }
    }
    findNode(parent, path) {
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
            switch (current.kind) {
                case NodeKind.File:
                    return undefined;
                case NodeKind.Directory:
                    current = current.entries.get(parts[i]);
                    if (current === undefined) {
                        return undefined;
                    }
                    break;
            }
        }
        return current;
    }
    getSegmentsFromNode(node) {
        const parts = [];
        let current = node;
        do {
            parts.push(current.name);
            current = current.parent;
        } while (current !== undefined);
        return parts.reverse();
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
    parseDump(dump) {
        let inodeCounter = 1n;
        const root = DirectoryNode.create(undefined, inodeCounter++, dump.name, BigInt(dump.ctime), BigInt(dump.size));
        this.processDirectoryNode(dump, root, inodeCounter);
        return root;
    }
    processDirectoryNode(dump, fs, inodeCounter) {
        for (const entry of Object.values(dump.children)) {
            if (entry.kind === 'directory') {
                const child = DirectoryNode.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
                fs.entries.set(entry.name, child);
                this.processDirectoryNode(entry, child, inodeCounter);
            }
            else {
                const child = FileNode.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
                fs.entries.set(entry.name, child);
            }
        }
    }
}
class FileFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    _cursor;
    node;
    constructor(deviceId, fd, rights_base, fdflags, inode, node) {
        super(deviceId, fd, wasi_1.Filetype.regular_file, rights_base, 0n, fdflags, inode);
        this.node = node;
        this._cursor = 0n;
    }
    with(change) {
        return new FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
    }
    get cursor() {
        return this._cursor;
    }
    set cursor(value) {
        if (value < 0) {
            throw new wasi_3.WasiError(wasi_2.Errno.inval);
        }
        this._cursor = value;
    }
}
class DirectoryFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    node;
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode, node) {
        super(deviceId, fd, wasi_1.Filetype.directory, rights_base, rights_inheriting, fdflags, inode);
        this.node = node;
    }
    with(change) {
        return new DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
    }
    childDirectoryRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~FileOnlyBaseRights;
    }
    childFileRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~DirectoryOnlyBaseRights;
    }
}
function create(deviceId, baseUri, dump) {
    const $fs = new FileSystem(baseUri, dump);
    function assertFileDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof FileFileDescriptor)) {
            throw new wasi_3.WasiError(wasi_2.Errno.badf);
        }
    }
    function assertDirectoryDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof DirectoryFileDescriptor)) {
            throw new wasi_3.WasiError(wasi_2.Errno.badf);
        }
    }
    function assertDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof FileFileDescriptor) && !(fileDescriptor instanceof DirectoryFileDescriptor)) {
            throw new wasi_3.WasiError(wasi_2.Errno.badf);
        }
    }
    function assignStat(result, node) {
        result.dev = deviceId;
        result.ino = node.inode;
        result.filetype = node.kind === NodeKind.File ? wasi_1.Filetype.regular_file : wasi_1.Filetype.directory;
        result.nlink = 1n;
        result.size = node.size;
        result.atim = node.time;
        result.ctim = node.time;
        result.mtim = node.time;
    }
    function read(content, offset, buffers) {
        let totalBytesRead = 0;
        for (const buffer of buffers) {
            const toRead = Math.min(buffer.length, content.byteLength - offset);
            buffer.set(content.subarray(offset, offset + toRead));
            totalBytesRead += toRead;
            if (toRead < buffer.length) {
                break;
            }
            offset += toRead;
        }
        return totalBytesRead;
    }
    const $driver = {
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        uri: baseUri,
        id: deviceId,
        joinPath(...pathSegments) {
            return vscode_1.Uri.joinPath(baseUri, ...pathSegments);
        },
        createStdioFileDescriptor(_dirflags = wasi_1.Lookupflags.none, _path, _oflags = wasi_1.Oflags.none, _fs_rights_base, _fdflags = wasi_1.Fdflags.none, _fd) {
            throw new wasi_3.WasiError(wasi_2.Errno.nosys);
        },
        fd_create_prestat_fd(fd) {
            const root = $fs.getRoot();
            $fs.refNode(root);
            return Promise.resolve(new DirectoryFileDescriptor(deviceId, fd, DirectoryBaseRights, DirectoryInheritingRights, wasi_1.Fdflags.none, root.inode, root));
        },
        fd_advise(fileDescriptor, _offset, _length, _advise) {
            assertFileDescriptor(fileDescriptor);
            // We don't have advisory in NodeFS. So treat it as successful.
            return Promise.resolve();
        },
        fd_close(fileDescriptor) {
            assertDescriptor(fileDescriptor);
            $fs.unrefNode(fileDescriptor.node);
            return Promise.resolve();
        },
        fd_fdstat_get(fileDescriptor, result) {
            result.fs_filetype = fileDescriptor.fileType;
            result.fs_flags = fileDescriptor.fdflags;
            result.fs_rights_base = fileDescriptor.rights_base;
            result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
            return Promise.resolve();
        },
        fd_filestat_get(fileDescriptor, result) {
            assertFileDescriptor(fileDescriptor);
            assignStat(result, fileDescriptor.node);
            return Promise.resolve();
        },
        async fd_pread(fileDescriptor, _offset, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertFileDescriptor(fileDescriptor);
            const offset = converter_1.BigInts.asNumber(_offset);
            const content = await $fs.getContent(fileDescriptor.node);
            return read(content, offset, buffers);
        },
        async fd_read(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertFileDescriptor(fileDescriptor);
            const content = await $fs.getContent(fileDescriptor.node);
            const offset = fileDescriptor.cursor;
            const totalBytesRead = read(content, converter_1.BigInts.asNumber(offset), buffers);
            fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
            return totalBytesRead;
        },
        fd_readdir(fileDescriptor) {
            assertDirectoryDescriptor(fileDescriptor);
            const result = [];
            for (const entry of fileDescriptor.node.entries.values()) {
                result.push({ d_ino: entry.inode, d_type: entry.kind === NodeKind.File ? wasi_1.Filetype.regular_file : wasi_1.Filetype.directory, d_name: entry.name });
            }
            return Promise.resolve(result);
        },
        async fd_seek(fileDescriptor, offset, whence) {
            assertFileDescriptor(fileDescriptor);
            switch (whence) {
                case wasi_1.Whence.set:
                    fileDescriptor.cursor = offset;
                    break;
                case wasi_1.Whence.cur:
                    fileDescriptor.cursor = fileDescriptor.cursor + offset;
                    break;
                case wasi_1.Whence.end:
                    const size = fileDescriptor.node.size;
                    fileDescriptor.cursor = converter_1.BigInts.max(0n, size - offset);
                    break;
            }
            return BigInt(fileDescriptor.cursor);
        },
        fd_renumber(fileDescriptor, _to) {
            assertDescriptor(fileDescriptor);
            return Promise.resolve();
        },
        fd_tell(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            return Promise.resolve(fileDescriptor.cursor);
        },
        async path_filestat_get(fileDescriptor, _flags, path, result) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                throw new wasi_3.WasiError(wasi_2.Errno.noent);
            }
            assignStat(result, target);
        },
        path_open(fileDescriptor, _dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                if (wasi_1.Oflags.creatOn(oflags)) {
                    throw new wasi_3.WasiError(wasi_2.Errno.perm);
                }
                throw new wasi_3.WasiError(wasi_2.Errno.noent);
            }
            if (target.kind !== NodeKind.Directory && wasi_1.Oflags.directoryOn(oflags)) {
                throw new wasi_3.WasiError(wasi_2.Errno.notdir);
            }
            if (wasi_1.Oflags.exclOn(oflags)) {
                throw new wasi_3.WasiError(wasi_2.Errno.exist);
            }
            if (wasi_1.Oflags.truncOn(oflags) || wasi_1.Fdflags.appendOn(fdflags) || wasi_1.Fdflags.syncOn(fdflags)) {
                throw new wasi_3.WasiError(wasi_2.Errno.perm);
            }
            const write = (fs_rights_base & (wasi_4.Rights.fd_write | wasi_4.Rights.fd_datasync | wasi_4.Rights.fd_allocate | wasi_4.Rights.fd_filestat_set_size)) !== 0n;
            if (write) {
                throw new wasi_3.WasiError(wasi_2.Errno.perm);
            }
            const result = target.kind === NodeKind.Directory
                ? new DirectoryFileDescriptor(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | DirectoryInheritingRights, fdflags, target.inode, target)
                : new FileFileDescriptor(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base), fdflags, target.inode, target);
            $fs.refNode(target);
            return Promise.resolve(result);
        },
        path_readlink(fileDescriptor, path) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                throw new wasi_3.WasiError(wasi_2.Errno.noent);
            }
            throw new wasi_3.WasiError(wasi_2.Errno.nolink);
        },
        fd_bytesAvailable(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            return Promise.resolve(converter_1.BigInts.max(0n, fileDescriptor.node.size - fileDescriptor.cursor));
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, $driver, deviceDriver_1.WritePermDeniedDeviceDriver);
}
//# sourceMappingURL=extLocFileSystemDriver.js.map