"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryFileSystem = void 0;
exports.create = create;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
const ral_1 = __importDefault(require("./ral"));
const deviceDriver_1 = require("./deviceDriver");
const wasi_1 = require("./preview1/wasi");
const converter_1 = require("./converter");
const fs = __importStar(require("./fileSystem"));
const streams_1 = require("./preview1/streams");
const paths = (0, ral_1.default)().path;
function timeInNanoseconds(timeInMilliseconds) {
    return BigInt(timeInMilliseconds) * 1000000n;
}
var FileNode;
(function (FileNode) {
    function create(parent, inode, name, time, content) {
        return {
            filetype: wasi_1.Filetype.regular_file,
            inode,
            name,
            ctime: time,
            mtime: time,
            atime: time,
            refs: 0,
            parent,
            content: content
        };
    }
    FileNode.create = create;
    function size(node) {
        if (node.content instanceof Uint8Array) {
            return BigInt(node.content.length);
        }
        else {
            return node.content.size;
        }
    }
    FileNode.size = size;
})(FileNode || (FileNode = {}));
var DirectoryNode;
(function (DirectoryNode) {
    function create(parent, id, name, time) {
        return {
            filetype: wasi_1.Filetype.directory,
            inode: id,
            name,
            ctime: time,
            mtime: time,
            atime: time,
            refs: 0,
            parent,
            entries: new Map()
        };
    }
    DirectoryNode.create = create;
    function size(node) {
        return BigInt((Math.trunc(node.entries.size * 24 / 4096) + 1) * 4096);
    }
    DirectoryNode.size = size;
})(DirectoryNode || (DirectoryNode = {}));
var CharacterDeviceNode;
(function (CharacterDeviceNode) {
    function create(parent, inode, name, time, readable, writable) {
        return {
            filetype: wasi_1.Filetype.character_device,
            inode: inode,
            name,
            ctime: time,
            mtime: time,
            atime: time,
            refs: 0,
            parent,
            readable,
            writable
        };
    }
    CharacterDeviceNode.create = create;
})(CharacterDeviceNode || (CharacterDeviceNode = {}));
class MemoryFileSystem extends fs.BaseFileSystem {
    uri = vscode_1.Uri.from({ scheme: 'wasi-memfs', authority: (0, ral_1.default)().crypto.randomUUID() });
    constructor() {
        super(DirectoryNode.create(undefined, 1n, '/', timeInNanoseconds(Date.now())));
    }
    createDirectory(path) {
        const dirname = paths.dirname(path);
        const basename = paths.basename(path);
        const parent = this.getDirectoryNode(dirname);
        const node = DirectoryNode.create(parent, this.nextInode(), basename, timeInNanoseconds(Date.now()));
        parent.entries.set(basename, node);
    }
    createFile(path, content) {
        const dirname = paths.dirname(path);
        const basename = paths.basename(path);
        const parent = this.getDirectoryNode(dirname);
        const node = FileNode.create(parent, this.nextInode(), basename, timeInNanoseconds(Date.now()), content);
        parent.entries.set(basename, node);
    }
    createReadable(path) {
        const dirname = paths.dirname(path);
        const basename = paths.basename(path);
        const parent = this.getDirectoryNode(dirname);
        const node = CharacterDeviceNode.create(parent, this.nextInode(), basename, timeInNanoseconds(Date.now()), new streams_1.ReadableStream(), undefined);
        parent.entries.set(basename, node);
        return node.readable;
    }
    createWritable(path, encoding) {
        const dirname = paths.dirname(path);
        const basename = paths.basename(path);
        const parent = this.getDirectoryNode(dirname);
        const node = CharacterDeviceNode.create(parent, this.nextInode(), basename, timeInNanoseconds(Date.now()), undefined, new streams_1.WritableStream(encoding));
        parent.entries.set(basename, node);
        return node.writable;
    }
    getDirectoryNode(path) {
        const result = this.findNode(path);
        if (result === undefined) {
            throw new Error(`ENOENT: no such directory ${path}`);
        }
        if (result.filetype !== wasi_1.Filetype.directory) {
            throw new Error(`ENOTDIR: not a directory ${path}`);
        }
        return result;
    }
    async readFile(node, offset, buffers) {
        const content = await this.getContent(node);
        return this.read(content, offset, buffers);
    }
    async readCharacterDevice(node, buffers) {
        const maxBytes = buffers.reduce((previousValue, current) => { return previousValue + current.byteLength; }, 0);
        const content = await node.writable.read('max', maxBytes);
        return this.read(content, 0n, buffers);
    }
    async writeFile(node, offset, buffers) {
        const content = await this.getContent(node);
        const [newContent, bytesWritten] = this.write(content, offset, buffers);
        node.content = newContent;
        return bytesWritten;
    }
    async writeCharacterDevice(node, buffers) {
        const allBytes = buffers.reduce((previousValue, current) => { return previousValue + current.byteLength; }, 0);
        const buffer = new Uint8Array(allBytes);
        let offset = 0;
        for (const b of buffers) {
            buffer.set(b, offset);
            offset += b.byteLength;
        }
        await node.readable.write(buffer);
        return allBytes;
    }
    async getContent(node) {
        if (node.content instanceof Uint8Array) {
            return Promise.resolve(node.content);
        }
        else {
            const result = await node.content.reader();
            node.content = result;
            return result;
        }
    }
    read(content, _offset, buffers) {
        let offset = converter_1.BigInts.asNumber(_offset);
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
    write(content, _offset, buffers) {
        let offset = converter_1.BigInts.asNumber(_offset);
        let bytesToWrite = 0;
        for (const bytes of buffers) {
            bytesToWrite += bytes.byteLength;
        }
        // Do we need to increase the buffer
        if (offset + bytesToWrite > content.byteLength) {
            const newContent = new Uint8Array(offset + bytesToWrite);
            newContent.set(content);
            content = newContent;
        }
        for (const bytes of buffers) {
            content.set(bytes, offset);
            offset += bytes.length;
        }
        return [content, bytesToWrite];
    }
}
exports.MemoryFileSystem = MemoryFileSystem;
// When mounted the file system is readonly for now. We need to invest to make this writable and we need a use case first.
const DirectoryBaseRights = wasi_1.Rights.fd_readdir | wasi_1.Rights.path_filestat_get | wasi_1.Rights.fd_filestat_get | wasi_1.Rights.path_open | wasi_1.Rights.path_create_file | wasi_1.Rights.path_create_directory;
const FileBaseRights = wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek | wasi_1.Rights.fd_tell | wasi_1.Rights.fd_advise | wasi_1.Rights.fd_filestat_get | wasi_1.Rights.poll_fd_readwrite;
const DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
const DirectoryOnlyBaseRights = DirectoryBaseRights & ~FileBaseRights;
const FileOnlyBaseRights = FileBaseRights & DirectoryBaseRights;
function create(deviceId, memfs) {
    const $fs = memfs;
    function assertFileDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof fs.FileNodeDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function assertReadDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof fs.FileNodeDescriptor) && !(fileDescriptor instanceof fs.CharacterDeviceNodeDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
        if (fileDescriptor instanceof fs.CharacterDeviceNodeDescriptor && fileDescriptor.node.writable === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.perm);
        }
    }
    function assertWriteDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof fs.FileNodeDescriptor) && !(fileDescriptor instanceof fs.CharacterDeviceNodeDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
        if (fileDescriptor instanceof fs.CharacterDeviceNodeDescriptor && fileDescriptor.node.readable === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.perm);
        }
    }
    function assertDirectoryDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof fs.DirectoryNodeDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function assertDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof fs.FileNodeDescriptor) && !(fileDescriptor instanceof fs.DirectoryNodeDescriptor) && !(fileDescriptor instanceof fs.CharacterDeviceNodeDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function getSize(node) {
        switch (node.filetype) {
            case wasi_1.Filetype.regular_file:
                return FileNode.size(node);
            case wasi_1.Filetype.directory:
                return DirectoryNode.size(node);
            case wasi_1.Filetype.character_device:
                return 1n;
        }
    }
    function assignStat(result, node) {
        result.dev = deviceId;
        result.ino = node.inode;
        result.filetype = node.filetype;
        result.nlink = 1n;
        result.size = getSize(node);
        result.atim = node.atime;
        result.ctim = node.ctime;
        result.mtim = node.mtime;
    }
    const $driver = {
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        uri: $fs.uri,
        id: deviceId,
        joinPath() {
            return undefined;
        },
        createStdioFileDescriptor(_dirflags = wasi_1.Lookupflags.none, _path, _oflags = wasi_1.Oflags.none, _fs_rights_base, _fdflags = wasi_1.Fdflags.none, _fd) {
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        fd_create_prestat_fd(fd) {
            const root = $fs.getRoot();
            return Promise.resolve(new fs.DirectoryNodeDescriptor(deviceId, fd, DirectoryBaseRights, DirectoryInheritingRights, wasi_1.Fdflags.none, root.inode, root));
        },
        fd_advise(fileDescriptor, _offset, _length, _advise) {
            assertFileDescriptor(fileDescriptor);
            // We don't have advisory in NodeFS. So treat it as successful.
            return Promise.resolve();
        },
        fd_close(fileDescriptor) {
            assertDescriptor(fileDescriptor);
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
        async fd_pread(fileDescriptor, offset, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertReadDescriptor(fileDescriptor);
            if (fileDescriptor instanceof fs.FileNodeDescriptor) {
                return $fs.readFile(fileDescriptor.node, offset, buffers);
            }
            else {
                return $fs.readCharacterDevice(fileDescriptor.node, buffers);
            }
        },
        async fd_read(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertReadDescriptor(fileDescriptor);
            let totalBytesRead = 0;
            if (fileDescriptor instanceof fs.FileNodeDescriptor) {
                totalBytesRead = await $fs.readFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
                fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
            }
            else {
                totalBytesRead = await $fs.readCharacterDevice(fileDescriptor.node, buffers);
            }
            return totalBytesRead;
        },
        fd_readdir(fileDescriptor) {
            assertDirectoryDescriptor(fileDescriptor);
            const result = [];
            for (const entry of fileDescriptor.node.entries.values()) {
                result.push({ d_ino: entry.inode, d_type: entry.filetype, d_name: entry.name });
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
                    const size = FileNode.size(fileDescriptor.node);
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
        async fd_pwrite(fileDescriptor, offset, buffers) {
            assertWriteDescriptor(fileDescriptor);
            let bytesWritten = 0;
            if (fileDescriptor instanceof fs.FileNodeDescriptor) {
                bytesWritten = await $fs.writeFile(fileDescriptor.node, offset, buffers);
            }
            else {
                bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
            }
            return bytesWritten;
        },
        async fd_write(fileDescriptor, buffers) {
            assertWriteDescriptor(fileDescriptor);
            let bytesWritten = 0;
            if (fileDescriptor instanceof fs.FileNodeDescriptor) {
                // We have append mode on. According to POSIX we need to
                // move the cursor to the end of the file on every write
                if (wasi_1.Fdflags.appendOn(fileDescriptor.fdflags)) {
                    fileDescriptor.cursor = BigInt((await $fs.getContent(fileDescriptor.node)).byteLength);
                }
                bytesWritten = await $fs.writeFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
                fileDescriptor.cursor = fileDescriptor.cursor + BigInt(bytesWritten);
            }
            else {
                bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
            }
            return bytesWritten;
        },
        async path_filestat_get(fileDescriptor, _flags, path, result) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.noent);
            }
            assignStat(result, target);
        },
        path_open(fileDescriptor, _dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                if (wasi_1.Oflags.creatOn(oflags)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.perm);
                }
                throw new wasi_1.WasiError(wasi_1.Errno.noent);
            }
            if (target.filetype !== wasi_1.Filetype.directory && wasi_1.Oflags.directoryOn(oflags)) {
                throw new wasi_1.WasiError(wasi_1.Errno.notdir);
            }
            if (wasi_1.Oflags.exclOn(oflags)) {
                throw new wasi_1.WasiError(wasi_1.Errno.exist);
            }
            if (target.filetype === wasi_1.Filetype.regular_file && (wasi_1.Oflags.truncOn(oflags) || wasi_1.Fdflags.appendOn(fdflags) || wasi_1.Fdflags.syncOn(fdflags))) {
                throw new wasi_1.WasiError(wasi_1.Errno.perm);
            }
            const write = (fs_rights_base & (wasi_1.Rights.fd_write | wasi_1.Rights.fd_datasync | wasi_1.Rights.fd_allocate | wasi_1.Rights.fd_filestat_set_size)) !== 0n;
            if (target.filetype === wasi_1.Filetype.regular_file && write) {
                throw new wasi_1.WasiError(wasi_1.Errno.perm);
            }
            let descriptor;
            switch (target.filetype) {
                case wasi_1.Filetype.regular_file:
                    descriptor = new fs.FileNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base, DirectoryOnlyBaseRights), fdflags, target.inode, target);
                    break;
                case wasi_1.Filetype.directory:
                    descriptor = new fs.DirectoryNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base, FileOnlyBaseRights), fs_rights_inheriting | DirectoryInheritingRights, fdflags, target.inode, target);
                    break;
                case wasi_1.Filetype.character_device:
                    let rights = fileDescriptor.childFileRights(fs_rights_base, FileOnlyBaseRights) | wasi_1.Rights.fd_write;
                    descriptor = new fs.CharacterDeviceNodeDescriptor(deviceId, fdProvider.next(), rights, fdflags, target.inode, target);
                    break;
            }
            if (descriptor === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.noent);
            }
            return Promise.resolve(descriptor);
        },
        path_readlink(fileDescriptor, path) {
            assertDirectoryDescriptor(fileDescriptor);
            const target = $fs.findNode(fileDescriptor.node, path);
            if (target === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.noent);
            }
            throw new wasi_1.WasiError(wasi_1.Errno.nolink);
        },
        fd_bytesAvailable(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            return Promise.resolve(converter_1.BigInts.max(0n, FileNode.size(fileDescriptor.node) - fileDescriptor.cursor));
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, deviceDriver_1.WritePermDeniedDeviceDriver, $driver);
}
//# sourceMappingURL=memoryFileSystemDriver.js.map