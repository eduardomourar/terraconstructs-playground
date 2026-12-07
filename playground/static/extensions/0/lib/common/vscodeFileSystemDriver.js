"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
const ral_1 = __importDefault(require("./ral"));
const linkedMap_1 = require("./linkedMap");
const wasi_1 = require("./preview1/wasi");
const converter_1 = require("./converter");
const fileDescriptor_1 = require("./fileDescriptor");
const deviceDriver_1 = require("./deviceDriver");
const _DirectoryBaseRights = wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.path_create_directory |
    wasi_1.Rights.path_create_file | wasi_1.Rights.path_link_source | wasi_1.Rights.path_link_target | wasi_1.Rights.path_open |
    wasi_1.Rights.fd_readdir | wasi_1.Rights.path_readlink | wasi_1.Rights.path_rename_source | wasi_1.Rights.path_rename_target |
    wasi_1.Rights.path_filestat_get | wasi_1.Rights.path_filestat_set_size | wasi_1.Rights.path_filestat_set_times |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.path_remove_directory | wasi_1.Rights.path_unlink_file |
    wasi_1.Rights.path_symlink;
const _DirectoryBaseRightsReadonly = _DirectoryBaseRights & wasi_1.Rights.ReadOnly;
function getDirectoryBaseRights(readOnly = false) {
    return readOnly ? _DirectoryBaseRightsReadonly : _DirectoryBaseRights;
}
const _FileBaseRights = wasi_1.Rights.fd_datasync | wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek | wasi_1.Rights.fd_fdstat_set_flags |
    wasi_1.Rights.fd_sync | wasi_1.Rights.fd_tell | wasi_1.Rights.fd_write | wasi_1.Rights.fd_advise | wasi_1.Rights.fd_allocate | wasi_1.Rights.fd_filestat_get |
    wasi_1.Rights.fd_filestat_set_size | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.poll_fd_readwrite;
const _FileBaseRightsReadOnly = _FileBaseRights & wasi_1.Rights.ReadOnly;
function getFileBaseRights(readOnly = false) {
    return readOnly ? _FileBaseRightsReadOnly : _FileBaseRights;
}
const _DirectoryInheritingRights = _DirectoryBaseRights | _FileBaseRights;
const _DirectoryInheritingRightsReadonly = _DirectoryInheritingRights & wasi_1.Rights.ReadOnly;
function getDirectoryInheritingRights(readOnly = false) {
    return readOnly ? _DirectoryInheritingRightsReadonly : _DirectoryInheritingRights;
}
const _FileInheritingRights = 0n;
const _FileInheritingRightsReadonly = _FileInheritingRights & wasi_1.Rights.ReadOnly;
function getFileInheritingRights(readOnly = false) {
    return readOnly ? _FileInheritingRightsReadonly : _FileInheritingRights;
}
const DirectoryOnlyBaseRights = getDirectoryBaseRights() & ~getFileBaseRights();
const FileOnlyBaseRights = getFileBaseRights() & ~getDirectoryBaseRights();
const StdInFileRights = wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek | wasi_1.Rights.fd_tell | wasi_1.Rights.fd_advise | wasi_1.Rights.fd_filestat_get | wasi_1.Rights.poll_fd_readwrite;
const StdoutFileRights = getFileBaseRights() & ~wasi_1.Rights.fd_read;
class FileFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    /**
     * The cursor into the file's content;
     */
    _cursor;
    constructor(deviceId, fd, rights_base, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.regular_file, rights_base, 0n, fdflags, inode);
        this._cursor = 0;
    }
    with(change) {
        return new FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode);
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
class DirectoryFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.directory, rights_base, rights_inheriting, fdflags, inode);
    }
    with(change) {
        return new DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
    }
    childDirectoryRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~FileOnlyBaseRights;
    }
    childFileRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~DirectoryOnlyBaseRights;
    }
}
var NodeKind;
(function (NodeKind) {
    NodeKind[NodeKind["File"] = 0] = "File";
    NodeKind[NodeKind["Directory"] = 1] = "Directory";
})(NodeKind || (NodeKind = {}));
var FileNode;
(function (FileNode) {
    function create(id, parent) {
        return {
            kind: NodeKind.File,
            inode: id,
            refs: 0,
            parent,
            name: undefined
        };
    }
    FileNode.create = create;
})(FileNode || (FileNode = {}));
var DirectoryNode;
(function (DirectoryNode) {
    function create(id, parent) {
        return {
            kind: NodeKind.Directory,
            inode: id,
            refs: 0,
            parent,
            name: undefined,
            entries: new Map()
        };
    }
    DirectoryNode.create = create;
})(DirectoryNode || (DirectoryNode = {}));
class FileSystem {
    static inodeCounter = 1n;
    vscfs;
    root;
    inodes;
    // Cache contents of files
    contents;
    // Cached stats for deleted files and directories if there is still
    // an open file descriptor
    stats;
    deletedNodes;
    pathCache;
    constructor(vscfs) {
        this.vscfs = vscfs;
        this.root = {
            kind: NodeKind.Directory,
            inode: FileSystem.inodeCounter++,
            parent: undefined,
            refs: 1,
            name: '/',
            entries: new Map()
        };
        this.inodes = new Map();
        this.inodes.set(this.root.inode, this.root);
        this.contents = new Map();
        this.stats = new Map();
        this.deletedNodes = new Map();
        this.pathCache = new linkedMap_1.LRUCache(256);
    }
    getRoot() {
        return this.root;
    }
    getUri(node, fsPath) {
        const paths = (0, ral_1.default)().path;
        const finalPath = fsPath === undefined || fsPath === '.' ? this.getPath(node) : paths.join(this.getPath(node), fsPath);
        return this.vscfs.with({ path: paths.join(this.vscfs.path, finalPath) });
    }
    getNode(id, kind) {
        const node = this.inodes.get(id) ?? this.deletedNodes.get(id);
        if (node === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.noent);
        }
        this.assertNodeKind(node, kind);
        return node;
    }
    getOrCreateNode(parent, path, kind, ref) {
        const parts = this.getPathSegments(path);
        if (parts.length === 1) {
            if (parts[0] === '.') {
                return parent;
            }
            else if (parts[0] === '..') {
                if (parent.parent !== undefined) {
                    return parent.parent;
                }
                else {
                    throw new wasi_1.WasiError(wasi_1.Errno.noent);
                }
            }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
            switch (current.kind) {
                case NodeKind.File:
                    throw new wasi_1.WasiError(wasi_1.Errno.notdir);
                case NodeKind.Directory:
                    let entry = current.entries.get(parts[i]);
                    if (entry === undefined) {
                        if (i === parts.length - 1) {
                            entry = kind === NodeKind.File
                                ? FileNode.create(FileSystem.inodeCounter++, current)
                                : DirectoryNode.create(FileSystem.inodeCounter++, current);
                            if (ref) {
                                entry.refs++;
                            }
                        }
                        else {
                            entry = DirectoryNode.create(FileSystem.inodeCounter++, current);
                        }
                        current.entries.set(parts[i], entry);
                        // Cache the name for faster lookup.
                        entry.name = parts[i];
                        this.inodes.set(entry.inode, entry);
                    }
                    else {
                        if (i === parts.length - 1 && ref) {
                            entry.refs++;
                        }
                    }
                    current = entry;
                    break;
            }
        }
        return current;
    }
    getNodeByPath(parent, path, kind) {
        const parts = this.getPathSegments(path);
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
        if (current !== undefined) {
            this.assertNodeKind(current, kind);
        }
        return current;
    }
    existsNode(parent, path) {
        return this.getNodeByPath(parent, path) !== undefined;
    }
    setContent(inode, content) {
        this.contents.set(inode.inode, content);
    }
    async getContent(inode, contentProvider) {
        let content = this.contents.get(inode.inode);
        if (content === undefined) {
            content = await contentProvider.readFile(this.getUri(inode));
            this.contents.set(inode.inode, content);
        }
        return Promise.resolve(content);
    }
    getStat(inode) {
        const result = this.stats.get(inode);
        if (result === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.noent);
        }
        return result;
    }
    deleteNode(node, stat, content) {
        if (node.parent === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
        if (node.refs > 0 && (stat === undefined || (node.kind === NodeKind.File && content === undefined))) {
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        }
        const name = this.getName(node);
        node.parent.entries.delete(name);
        if (content !== undefined) {
            this.contents.set(node.inode, content);
        }
        if (stat !== undefined) {
            this.stats.set(node.inode, stat);
        }
        this.freeNode(node);
    }
    isNodeDeleted(inode) {
        return this.deletedNodes.has(inode);
    }
    renameNode(oldNode, stat, content, newParent, newPath) {
        this.deleteNode(oldNode, stat, content);
        this.getOrCreateNode(newParent, newPath, oldNode.kind, false);
    }
    closeNode(id) {
        const node = this.getNode(id);
        if (node.refs <= 0) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
        node.refs--;
        if (node.refs === 0) {
            if (node.kind === NodeKind.File) {
                this.contents.delete(node.inode);
                this.stats.delete(node.inode);
            }
            this.deletedNodes.delete(node.inode);
        }
    }
    assertNodeKind(node, kind) {
        if (kind === undefined) {
            return;
        }
        if (kind === NodeKind.File && node.kind !== NodeKind.File) {
            throw new wasi_1.WasiError(wasi_1.Errno.isdir);
        }
        else if (kind === NodeKind.Directory && node.kind !== NodeKind.Directory) {
            throw new wasi_1.WasiError(wasi_1.Errno.notdir);
        }
    }
    freeNode(inode) {
        this.inodes.delete(inode.inode);
        this.pathCache.delete(inode);
        inode.name = undefined;
        if (inode.refs > 0) {
            // We still have a reference to the node. So make sure we can still
            // access it with its inode id
            this.deletedNodes.set(inode.inode, inode);
        }
        if (inode.kind === NodeKind.Directory) {
            for (const child of inode.entries.values()) {
                this.freeNode(child);
            }
        }
    }
    getPathSegments(path) {
        if (path.charAt(0) === '/') {
            path = path.substring(1);
        }
        if (path.charAt(path.length - 1) === '/') {
            path = path.substring(0, path.length - 1);
        }
        return path.normalize().split('/');
    }
    getPath(inode) {
        let result = this.pathCache.get(inode);
        if (result === undefined) {
            const parts = [];
            let current = inode;
            do {
                parts.push(this.getName(current));
                current = current.parent;
            } while (current !== undefined);
            result = parts.reverse().join('/');
            this.pathCache.set(inode, result);
        }
        return result;
    }
    getName(inode) {
        if (inode.name !== undefined) {
            return inode.name;
        }
        const parent = inode.parent;
        if (parent === undefined) {
            throw new Error('The root node must always have a name');
        }
        for (const [name, child] of parent.entries) {
            if (child === inode) {
                inode.name = name;
                return name;
            }
        }
        throw new wasi_1.WasiError(wasi_1.Errno.noent);
    }
}
function create(deviceId, baseUri, readOnly = false) {
    const vscode_fs = vscode_1.workspace.fs;
    const fs = new FileSystem(baseUri);
    function createFileDescriptor(parentDescriptor, fd, rights_base, fdflags, path) {
        const parentNode = fs.getNode(parentDescriptor.inode, NodeKind.Directory);
        return new FileFileDescriptor(deviceId, fd, rights_base, fdflags, fs.getOrCreateNode(parentNode, path, NodeKind.File, true).inode);
    }
    function assertFileDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof FileFileDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function createDirectoryDescriptor(parentDescriptor, fd, rights_base, rights_inheriting, fdflags, path) {
        const parentNode = fs.getNode(parentDescriptor.inode, NodeKind.Directory);
        return new DirectoryFileDescriptor(deviceId, fd, rights_base, rights_inheriting, fdflags, fs.getOrCreateNode(parentNode, path, NodeKind.Directory, true).inode);
    }
    function assertDirectoryDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof DirectoryFileDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function createRootFileDescriptor(fd) {
        return new DirectoryFileDescriptor(deviceId, fd, getDirectoryBaseRights(readOnly), getDirectoryInheritingRights(readOnly), 0, fs.getRoot().inode);
    }
    async function doGetFiletype(fileDescriptor, path) {
        const inode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
        try {
            const stat = await vscode_fs.stat(fs.getUri(inode, path));
            return converter_1.code2Wasi.asFileType(stat.type);
        }
        catch {
            return undefined;
        }
    }
    function assignStat(result, inode, vStat) {
        result.dev = deviceId;
        result.ino = inode;
        result.filetype = converter_1.code2Wasi.asFileType(vStat.type);
        // nlink denotes the number of hard links (not soft links)
        // Since VS Code doesn't support hard links on files we
        // always return 1.
        result.nlink = 1n;
        result.size = BigInt(vStat.size);
        result.atim = timeInNanoseconds(vStat.mtime);
        result.ctim = timeInNanoseconds(vStat.ctime);
        result.mtim = timeInNanoseconds(vStat.mtime);
    }
    function timeInNanoseconds(timeInMilliseconds) {
        return BigInt(timeInMilliseconds) * 1000000n;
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
    function write(content, offset, buffers) {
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
    async function createOrTruncate(fileDescriptor) {
        const content = new Uint8Array(0);
        const inode = fs.getNode(fileDescriptor.inode, NodeKind.File);
        fileDescriptor.cursor = 0;
        return writeContent(inode, content);
    }
    async function writeContent(node, content) {
        const toWrite = content ?? await fs.getContent(node, vscode_fs);
        await vscode_fs.writeFile(fs.getUri(node), toWrite);
        if (content !== undefined) {
            fs.setContent(node, content);
        }
    }
    const $this = {
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        uri: baseUri,
        id: deviceId,
        joinPath(...pathSegments) {
            return vscode_1.Uri.joinPath(baseUri, ...pathSegments);
        },
        createStdioFileDescriptor(dirflags = wasi_1.Lookupflags.none, path, _oflags = wasi_1.Oflags.none, _fs_rights_base, fdflags = wasi_1.Fdflags.none, fd) {
            if (path.length === 0) {
                throw new wasi_1.WasiError(wasi_1.Errno.inval);
            }
            const fs_rights_base = _fs_rights_base ?? fd === 0
                ? StdInFileRights
                : StdoutFileRights;
            const oflags = _oflags ?? fd === 0
                ? wasi_1.Oflags.none
                : wasi_1.Oflags.creat | wasi_1.Oflags.trunc;
            // Fake a parent descriptor
            const parentDescriptor = createRootFileDescriptor(999999);
            return $this.path_open(parentDescriptor, dirflags, path, oflags, fs_rights_base, getFileInheritingRights(readOnly), fdflags, { next: () => fd });
        },
        fd_create_prestat_fd(fd) {
            return Promise.resolve(createRootFileDescriptor(fd));
        },
        fd_advise(_fileDescriptor, _offset, _length, _advise) {
            // We don't have advisory in VS Code. So treat it as successful.
            return Promise.resolve();
        },
        async fd_allocate(fileDescriptor, _offset, _len) {
            assertFileDescriptor(fileDescriptor);
            const offset = converter_1.BigInts.asNumber(_offset);
            const len = converter_1.BigInts.asNumber(_len);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.File);
            const content = await fs.getContent(inode, vscode_fs);
            if (offset > content.byteLength) {
                throw new wasi_1.WasiError(wasi_1.Errno.inval);
            }
            const newContent = new Uint8Array(content.byteLength + len);
            newContent.set(content.subarray(0, offset), 0);
            newContent.set(content.subarray(offset), offset + len);
            return writeContent(inode, newContent);
        },
        fd_close(fileDescriptor) {
            fs.closeNode(fileDescriptor.inode);
            return Promise.resolve();
        },
        fd_datasync(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            const node = fs.getNode(fileDescriptor.inode, NodeKind.File);
            return writeContent(node);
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
        async fd_filestat_get(fileDescriptor, result) {
            if (fs.isNodeDeleted(fileDescriptor.inode)) {
                assignStat(result, fileDescriptor.inode, fs.getStat(fileDescriptor.inode));
                return;
            }
            const inode = fs.getNode(fileDescriptor.inode);
            const vStat = await vscode_fs.stat(fs.getUri(inode));
            assignStat(result, inode.inode, vStat);
        },
        async fd_filestat_set_size(fileDescriptor, _size) {
            assertFileDescriptor(fileDescriptor);
            const size = converter_1.BigInts.asNumber(_size);
            const node = fs.getNode(fileDescriptor.inode, NodeKind.File);
            const content = await fs.getContent(node, vscode_fs);
            if (content.byteLength === size) {
                return;
            }
            else if (content.byteLength < size) {
                const newContent = new Uint8Array(size);
                newContent.set(content);
                await writeContent(node, newContent);
            }
            else if (content.byteLength > size) {
                const newContent = new Uint8Array(size);
                newContent.set(content.subarray(0, size));
                await writeContent(node, newContent);
            }
        },
        fd_filestat_set_times(_fileDescriptor, _atim, _mtim, _fst_flags) {
            // For new we do nothing. We could cache the timestamp in memory
            // But we would loose them during reload. We could also store them
            // in local storage
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        async fd_pread(fileDescriptor, _offset, buffers) {
            const offset = converter_1.BigInts.asNumber(_offset);
            const content = await fs.getContent(fs.getNode(fileDescriptor.inode, NodeKind.File), vscode_fs);
            return read(content, offset, buffers);
        },
        async fd_pwrite(fileDescriptor, _offset, buffers) {
            const offset = converter_1.BigInts.asNumber(_offset);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.File);
            const [newContent, bytesWritten] = write(await fs.getContent(inode, vscode_fs), offset, buffers);
            await writeContent(inode, newContent);
            return bytesWritten;
        },
        async fd_read(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertFileDescriptor(fileDescriptor);
            const content = await fs.getContent(fs.getNode(fileDescriptor.inode, NodeKind.File), vscode_fs);
            const offset = fileDescriptor.cursor;
            const totalBytesRead = read(content, offset, buffers);
            fileDescriptor.cursor = fileDescriptor.cursor + totalBytesRead;
            return totalBytesRead;
        },
        async fd_readdir(fileDescriptor) {
            assertDirectoryDescriptor(fileDescriptor);
            // Also unclear whether we have to include '.' and '..'
            // See also https://github.com/WebAssembly/wasi-filesystem/issues/3
            const directoryNode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
            const entries = await vscode_fs.readDirectory(fs.getUri(directoryNode));
            const result = [];
            for (const entry of entries) {
                const name = entry[0];
                const filetype = converter_1.code2Wasi.asFileType(entry[1]);
                const nodeKind = filetype === wasi_1.Filetype.directory ? NodeKind.Directory : NodeKind.File;
                result.push({ d_ino: fs.getOrCreateNode(directoryNode, name, nodeKind, false).inode, d_type: filetype, d_name: name });
            }
            return result;
        },
        async fd_seek(fileDescriptor, _offset, whence) {
            assertFileDescriptor(fileDescriptor);
            const offset = converter_1.BigInts.asNumber(_offset);
            switch (whence) {
                case wasi_1.Whence.set:
                    fileDescriptor.cursor = offset;
                    break;
                case wasi_1.Whence.cur:
                    fileDescriptor.cursor = fileDescriptor.cursor + offset;
                    break;
                case wasi_1.Whence.end:
                    const content = await fs.getContent(fs.getNode(fileDescriptor.inode, NodeKind.File), vscode_fs);
                    fileDescriptor.cursor = Math.max(0, content.byteLength - offset);
                    break;
            }
            return BigInt(fileDescriptor.cursor);
        },
        fd_renumber(fileDescriptor, _to) {
            assertFileDescriptor(fileDescriptor);
            return Promise.resolve();
        },
        async fd_sync(fileDescriptor) {
            return writeContent(fs.getNode(fileDescriptor.inode, NodeKind.File));
        },
        fd_tell(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            return Promise.resolve(BigInt(fileDescriptor.cursor));
        },
        async fd_write(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            assertFileDescriptor(fileDescriptor);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.File);
            const content = await fs.getContent(inode, vscode_fs);
            // We have append mode on. According to POSIX we need to
            // move the cursor to the end of the file on every write
            if (wasi_1.Fdflags.appendOn(fileDescriptor.fdflags)) {
                fileDescriptor.cursor = content.byteLength;
            }
            const [newContent, bytesWritten] = write(content, fileDescriptor.cursor, buffers);
            await writeContent(inode, newContent);
            fileDescriptor.cursor = fileDescriptor.cursor + bytesWritten;
            return bytesWritten;
        },
        async path_create_directory(fileDescriptor, path) {
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
            await vscode_fs.createDirectory(fs.getUri(inode, path));
        },
        async path_filestat_get(fileDescriptor, _flags, path, result) {
            assertDirectoryDescriptor(fileDescriptor);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
            const vStat = await vscode_fs.stat(fs.getUri(inode, path));
            assignStat(result, fs.getOrCreateNode(inode, path, vStat.type === vscode_1.FileType.Directory ? NodeKind.Directory : NodeKind.File, false).inode, vStat);
        },
        path_filestat_set_times(_fileDescriptor, _flags, _path, _atim, _mtim, _fst_flags) {
            // For now we do nothing. We could cache the timestamp in memory
            // But we would loose them during reload. We could also store them
            // in local storage
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        path_link(_oldFileDescriptor, _old_flags, _old_path, _newFileDescriptor, _new_path) {
            // For now we do nothing. If we need to implement this we need
            // support from the VS Code API.
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        async path_open(parentDescriptor, _dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) {
            assertDirectoryDescriptor(parentDescriptor);
            parentDescriptor.assertRights(fs_rights_base);
            parentDescriptor.assertInheritingRights(fs_rights_inheriting);
            // We ignore lookup flags that request to follow symlinks. The POSIX FS
            // implementation we have right now doesn't support symlinks and VS Code
            // has no API to follow / resolve a symlink.
            let filetype = await doGetFiletype(parentDescriptor, path);
            const entryExists = filetype !== undefined;
            if (entryExists) {
                if (wasi_1.Oflags.exclOn(oflags)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.exist);
                }
                else if (wasi_1.Oflags.directoryOn(oflags) && filetype !== wasi_1.Filetype.directory) {
                    throw new wasi_1.WasiError(wasi_1.Errno.notdir);
                }
            }
            else {
                // Entry does not exist;
                if (wasi_1.Oflags.creatOff(oflags)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.noent);
                }
            }
            let createFile = false;
            if (wasi_1.Oflags.creatOn(oflags) && !entryExists) {
                // Ensure parent handle is directory
                parentDescriptor.assertIsDirectory();
                const dirname = (0, ral_1.default)().path.dirname(path);
                // The name has a directory part. Ensure that the directory exists
                if (dirname !== '.') {
                    const dirFiletype = await doGetFiletype(parentDescriptor, dirname);
                    if (dirFiletype === undefined || dirFiletype !== wasi_1.Filetype.directory) {
                        throw new wasi_1.WasiError(wasi_1.Errno.noent);
                    }
                }
                filetype = wasi_1.Filetype.regular_file;
                createFile = true;
            }
            else {
                if (filetype === undefined) {
                    throw new wasi_1.WasiError(wasi_1.Errno.noent);
                }
            }
            // VS Code file system has only files and directories
            if (filetype !== wasi_1.Filetype.regular_file && filetype !== wasi_1.Filetype.directory) {
                throw new wasi_1.WasiError(wasi_1.Errno.badf);
            }
            // Currently VS Code doesn't offer a generic API to open a file
            // or a directory. Since we were able to stat the file we create
            // a file descriptor for it and lazy get the file content on read.
            const result = filetype === wasi_1.Filetype.regular_file
                ? createFileDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childFileRights(fs_rights_base), fdflags, path)
                : createDirectoryDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | getDirectoryInheritingRights(readOnly), fdflags, path);
            if (result instanceof FileFileDescriptor && (createFile || wasi_1.Oflags.truncOn(oflags))) {
                await createOrTruncate(result);
            }
            return result;
        },
        path_readlink(_fileDescriptor, _path) {
            // For now we do nothing. If we need to implement this we need
            // support from the VS Code API.
            throw new wasi_1.WasiError(wasi_1.Errno.nolink);
        },
        async path_remove_directory(fileDescriptor, path) {
            assertDirectoryDescriptor(fileDescriptor);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
            const targetNode = fs.getNodeByPath(inode, path, NodeKind.Directory);
            // We have a target node and there is an open file descriptor.
            let filestat;
            if (targetNode !== undefined && targetNode.refs > 0) {
                try {
                    filestat = await vscode_fs.stat(fs.getUri(targetNode));
                }
                catch {
                    filestat = { type: vscode_1.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0 };
                }
            }
            await vscode_fs.delete(fs.getUri(inode, path), { recursive: false, useTrash: (0, ral_1.default)().workbench.hasTrash });
            if (targetNode !== undefined) {
                if (filestat !== undefined) {
                    fs.deleteNode(targetNode, filestat);
                }
                else {
                    fs.deleteNode(targetNode);
                }
            }
        },
        async path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath) {
            assertDirectoryDescriptor(oldFileDescriptor);
            assertDirectoryDescriptor(newFileDescriptor);
            const newParentNode = fs.getNode(newFileDescriptor.inode, NodeKind.Directory);
            if (fs.existsNode(newParentNode, newPath)) {
                throw new wasi_1.WasiError(wasi_1.Errno.exist);
            }
            const oldParentNode = fs.getNode(oldFileDescriptor.inode, NodeKind.Directory);
            const oldNode = fs.getNodeByPath(oldParentNode, oldPath);
            let filestat;
            let content;
            if (oldNode !== undefined && oldNode.refs > 0) {
                try {
                    const uri = fs.getUri(oldNode);
                    filestat = await vscode_fs.stat(uri);
                    if (oldNode.kind === NodeKind.File) {
                        content = await vscode_fs.readFile(uri);
                    }
                }
                catch {
                    filestat = { type: vscode_1.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
                    content = new Uint8Array(0);
                }
            }
            const oldUri = fs.getUri(oldParentNode, oldPath);
            const newUri = fs.getUri(newParentNode, newPath);
            await vscode_fs.rename(oldUri, newUri, { overwrite: false });
            if (oldNode !== undefined) {
                fs.renameNode(oldNode, filestat, content, newParentNode, newPath);
            }
        },
        path_symlink(_oldPath, _fileDescriptor, _newPath) {
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        async path_unlink_file(fileDescriptor, path) {
            assertDirectoryDescriptor(fileDescriptor);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.Directory);
            const targetNode = fs.getNodeByPath(inode, path, NodeKind.File);
            let filestat;
            let content;
            if (targetNode !== undefined && targetNode.refs > 0) {
                try {
                    const uri = fs.getUri(targetNode);
                    filestat = await vscode_fs.stat(uri);
                    content = await vscode_fs.readFile(uri);
                }
                catch {
                    filestat = { type: vscode_1.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
                    content = new Uint8Array(0);
                }
            }
            await vscode_fs.delete(fs.getUri(inode, path), { recursive: false, useTrash: (0, ral_1.default)().workbench.hasTrash });
            if (targetNode !== undefined) {
                if (filestat !== undefined && content !== undefined) {
                    fs.deleteNode(targetNode, filestat, content);
                }
                else {
                    fs.deleteNode(targetNode);
                }
            }
        },
        async fd_bytesAvailable(fileDescriptor) {
            assertFileDescriptor(fileDescriptor);
            const inode = fs.getNode(fileDescriptor.inode, NodeKind.File);
            const cursor = fileDescriptor.cursor;
            const content = await fs.getContent(inode, vscode_fs);
            return BigInt(Math.max(0, content.byteLength - cursor));
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, $this, readOnly ? deviceDriver_1.WritePermDeniedDeviceDriver : {});
}
//# sourceMappingURL=vscodeFileSystemDriver.js.map