"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const vscode_1 = require("vscode");
const converter_1 = require("../common/converter");
const deviceDriver_1 = require("../common/deviceDriver");
const fileDescriptor_1 = require("../common/fileDescriptor");
const ral_1 = __importDefault(require("../common/ral"));
const wasi_1 = require("../common/preview1/wasi");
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
// const _FileInheritingRights: rights = 0n;
// const _FileInheritingRightsReadonly = _FileInheritingRights & Rights.ReadOnly;
// Needed when we allow creation of stdio file descriptors
// function getFileInheritingRights(readOnly: boolean = false): rights {
// 	return readOnly ? _FileInheritingRightsReadonly : _FileInheritingRights;
// }
const DirectoryOnlyBaseRights = getDirectoryBaseRights() & ~getFileBaseRights();
const FileOnlyBaseRights = getFileBaseRights() & ~getDirectoryBaseRights();
class GenericFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    _cursor;
    handle;
    constructor(deviceId, fd, filetype, rights_base, fdflags, inode, handle) {
        super(deviceId, fd, filetype, rights_base, 0n, fdflags, inode);
        this.handle = handle;
        this._cursor = 0;
    }
    with(change) {
        return new GenericFileDescriptor(this.deviceId, change.fd, this.fileType, this.rights_base, this.fdflags, this.inode, this.handle);
    }
    dispose() {
        return this.handle.close();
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
    handle;
    _dir;
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode, handle, dir) {
        super(deviceId, fd, wasi_1.Filetype.directory, rights_base, rights_inheriting, fdflags, inode);
        this.handle = handle;
        this._dir = dir;
    }
    get dir() {
        return this._dir;
    }
    async dispose() {
        await this.handle.close();
        await this._dir.close();
    }
    async reOpenDir() {
        const path = this._dir.path;
        this._dir = await promises_1.default.opendir(path);
    }
    with(change) {
        return new DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.handle, this.dir);
    }
    childDirectoryRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~FileOnlyBaseRights;
    }
    childFileRights(requested_rights) {
        return (this.rights_inheriting & requested_rights) & ~DirectoryOnlyBaseRights;
    }
}
function create(deviceId, basePath, readOnly = false) {
    function createGenericDescriptor(fd, filetype, rights_base, fdflags, inode, handle) {
        return new GenericFileDescriptor(deviceId, fd, filetype, rights_base, fdflags, inode, handle);
    }
    function assertGenericDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof GenericFileDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function createDirectoryDescriptor(fd, rights_base, rights_inheriting, fdflags, inode, handle, dir) {
        return new DirectoryFileDescriptor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode, handle, dir);
    }
    function assertDirectoryDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof DirectoryFileDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    function assertHandleDescriptor(fileDescriptor) {
        if (!(fileDescriptor instanceof GenericFileDescriptor) && !(fileDescriptor instanceof DirectoryFileDescriptor)) {
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    }
    async function getRootFileDescriptor(fd) {
        try {
            const stat = await promises_1.default.stat(basePath, { bigint: true });
            if (!stat.isDirectory()) {
                throw new wasi_1.WasiError(wasi_1.Errno.notdir);
            }
            const handle = await promises_1.default.open(basePath);
            const dir = await promises_1.default.opendir(basePath);
            return new DirectoryFileDescriptor(deviceId, fd, getDirectoryBaseRights(readOnly), getDirectoryInheritingRights(readOnly), 0, stat.ino, handle, dir);
        }
        catch (error) {
            throw handleError(error);
        }
    }
    async function assertDirectoryExists(fileDescriptor) {
        try {
            const stat = await fileDescriptor.handle.stat();
            if (!stat.isDirectory()) {
                throw new wasi_1.WasiError(wasi_1.Errno.notdir);
            }
        }
        catch (error) {
            throw new wasi_1.WasiError(wasi_1.Errno.notdir);
        }
    }
    function getFiletype(item) {
        if (item.isFile()) {
            return wasi_1.Filetype.regular_file;
        }
        else if (item.isDirectory()) {
            return wasi_1.Filetype.directory;
        }
        else if (item.isCharacterDevice()) {
            return wasi_1.Filetype.character_device;
        }
        else if (item.isBlockDevice()) {
            return wasi_1.Filetype.block_device;
        }
        else if (item.isSymbolicLink()) {
            return wasi_1.Filetype.symbolic_link;
        }
        else if (item.isSocket()) {
            return wasi_1.Filetype.socket_stream;
        }
        else {
            return wasi_1.Filetype.unknown;
        }
    }
    function assignStat(result, inode, stat) {
        result.dev = deviceId;
        result.ino = inode;
        result.filetype = getFiletype(stat);
        result.nlink = stat.nlink;
        result.size = stat.size;
        result.atim = stat.atimeNs;
        result.ctim = stat.ctimeNs;
        result.mtim = stat.mtimeNs;
    }
    async function followSymlink(fullpath) {
        while (true) {
            const stat = await promises_1.default.stat(fullpath);
            if (stat.isSymbolicLink()) {
                fullpath = await promises_1.default.readlink(fullpath);
            }
            else {
                return fullpath;
            }
        }
    }
    const node2Wasi = new Map([
        ['ERR_ACCESS_DENIED', wasi_1.Errno.acces],
        ['ERR_CHILD_CLOSED_BEFORE_REPLY', wasi_1.Errno.child],
        ['ERR_DIR_CLOSED', wasi_1.Errno.io],
        ['ERR_DIR_CONCURRENT_OPERATION', wasi_1.Errno.io],
        ['ERR_FS_CP_DIR_TO_NON_DIR', wasi_1.Errno.notdir],
        ['ERR_FS_CP_EEXIST', wasi_1.Errno.exist],
        ['ERR_FS_CP_EINVAL', wasi_1.Errno.inval],
        ['ERR_FS_CP_NON_DIR_TO_DIR', wasi_1.Errno.isdir],
        ['ERR_FS_CP_SYMLINK_TO_SUBDIRECTORY', wasi_1.Errno.inval],
        ['ERR_FS_CP_UNKNOWN', wasi_1.Errno.inval],
        ['ERR_FS_EISDIR', wasi_1.Errno.isdir],
        ['ERR_FS_FILE_TOO_LARGE', wasi_1.Errno.fbig],
        ['ERR_FS_INVALID_SYMLINK_TYPE', wasi_1.Errno.inval]
    ]);
    function getNodeErrorCode(error) {
        if (!(error instanceof Error)) {
            return undefined;
        }
        return typeof error.code === 'string' ? error.code : undefined;
    }
    function handleError(error, def = wasi_1.Errno.badf) {
        if (error instanceof wasi_1.WasiError) {
            return error;
        }
        else if (error instanceof Error) {
            const code = typeof error.code === 'string' ? error.code : undefined;
            if (code !== undefined) {
                return new wasi_1.WasiError(node2Wasi.get(code) ?? def);
            }
        }
        return new wasi_1.WasiError(def);
    }
    const $this = {
        kind: deviceDriver_1.DeviceDriverKind.fileSystem,
        id: deviceId,
        uri: vscode_1.Uri.from({ scheme: 'node-fs', path: '/' }),
        joinPath() {
            return undefined;
        },
        createStdioFileDescriptor(_dirflags = wasi_1.Lookupflags.none, _path, _oflags = wasi_1.Oflags.none, _fs_rights_base, _fdflags = wasi_1.Fdflags.none, _fd) {
            // The file system shouldn't be used to give WASM processes access to the workspace files, even not on the desktop.
            // It main purpose is to read file from the extensions installation directory. So we don't support stdio operations.
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        },
        fd_create_prestat_fd(fd) {
            return Promise.resolve(getRootFileDescriptor(fd));
        },
        fd_advise(fileDescriptor, _offset, _length, _advise) {
            assertGenericDescriptor(fileDescriptor);
            // We don't have advisory in NodeFS. So treat it as successful.
            return Promise.resolve();
        },
        async fd_allocate(fileDescriptor, offset, len) {
            assertGenericDescriptor(fileDescriptor);
            try {
                const buffer = await fileDescriptor.handle.readFile();
                const newBuffer = Buffer.alloc(buffer.byteLength + converter_1.BigInts.asNumber(len));
                buffer.copy(newBuffer, 0, 0, converter_1.BigInts.asNumber(offset));
                buffer.copy(newBuffer, converter_1.BigInts.asNumber(offset + len), converter_1.BigInts.asNumber(offset));
                await fileDescriptor.handle.write(newBuffer);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_close(fileDescriptor) {
            try {
                assertHandleDescriptor(fileDescriptor);
                if (fileDescriptor.dispose !== undefined) {
                    try {
                        await fileDescriptor.dispose();
                    }
                    catch (error) {
                        const code = getNodeErrorCode(error);
                        if (code === undefined || code !== 'ERR_DIR_CLOSED') {
                            throw error;
                        }
                    }
                }
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_datasync(fileDescriptor) {
            try {
                assertGenericDescriptor(fileDescriptor);
                await fileDescriptor.handle.datasync();
            }
            catch (error) {
                throw handleError(error);
            }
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
            try {
                assertHandleDescriptor(fileDescriptor);
                assignStat(result, fileDescriptor.inode, await fileDescriptor.handle.stat({ bigint: true }));
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_filestat_set_size(fileDescriptor, size) {
            try {
                assertGenericDescriptor(fileDescriptor);
                await fileDescriptor.handle.truncate(converter_1.BigInts.asNumber(size));
            }
            catch (error) {
                throw handleError(error);
            }
        },
        fd_filestat_set_times(_fileDescriptor, _atim, _mtim, _fst_flags) {
            // For new we do nothing. We could cache the timestamp in memory
            // But we would loose them during reload. We could also store them
            // in local storage
            throw new wasi_1.WasiError(wasi_1.Errno.nosys);
        },
        async fd_pread(fileDescriptor, offset, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            try {
                assertGenericDescriptor(fileDescriptor);
                const handle = fileDescriptor.handle;
                let pos = converter_1.BigInts.asNumber(offset);
                return (await handle.readv(buffers, pos)).bytesRead;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_pwrite(fileDescriptor, offset, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            try {
                assertGenericDescriptor(fileDescriptor);
                const handle = fileDescriptor.handle;
                let pos = converter_1.BigInts.asNumber(offset);
                return (await handle.writev(buffers, pos)).bytesWritten;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_read(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            try {
                assertGenericDescriptor(fileDescriptor);
                const handle = fileDescriptor.handle;
                const bytesRead = (await handle.readv(buffers, fileDescriptor.cursor)).bytesRead;
                fileDescriptor.cursor = fileDescriptor.cursor + bytesRead;
                return bytesRead;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_readdir(fileDescriptor) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                const path = fileDescriptor.dir.path;
                const result = [];
                for await (const entry of fileDescriptor.dir) {
                    const stat = await promises_1.default.stat(node_path_1.default.join(path, entry.name), { bigint: true });
                    result.push({ d_ino: stat.ino, d_type: getFiletype(entry), d_name: entry.name });
                }
                await fileDescriptor.reOpenDir();
                return result;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_seek(fileDescriptor, _offset, whence) {
            assertGenericDescriptor(fileDescriptor);
            const offset = converter_1.BigInts.asNumber(_offset);
            switch (whence) {
                case wasi_1.Whence.set:
                    fileDescriptor.cursor = offset;
                    break;
                case wasi_1.Whence.cur:
                    fileDescriptor.cursor = fileDescriptor.cursor + offset;
                    break;
                case wasi_1.Whence.end:
                    const size = (await fileDescriptor.handle.stat()).size;
                    fileDescriptor.cursor = Math.max(0, size - offset);
                    break;
            }
            return BigInt(fileDescriptor.cursor);
        },
        fd_renumber(fileDescriptor, _to) {
            assertGenericDescriptor(fileDescriptor);
            return Promise.resolve();
        },
        async fd_sync(fileDescriptor) {
            try {
                assertGenericDescriptor(fileDescriptor);
                await fileDescriptor.handle.sync();
            }
            catch (error) {
                throw handleError(error);
            }
        },
        fd_tell(fileDescriptor) {
            assertGenericDescriptor(fileDescriptor);
            return Promise.resolve(BigInt(fileDescriptor.cursor));
        },
        async fd_write(fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            try {
                assertGenericDescriptor(fileDescriptor);
                const handle = fileDescriptor.handle;
                const bytesWritten = (await handle.writev(buffers, fileDescriptor.cursor)).bytesWritten;
                fileDescriptor.cursor = fileDescriptor.cursor + bytesWritten;
                return bytesWritten;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_create_directory(fileDescriptor, path) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const fullpath = node_path_1.default.join(fileDescriptor.dir.path, path);
                await promises_1.default.mkdir(fullpath, { recursive: true });
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_filestat_get(fileDescriptor, flags, path, result) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const fullpath = wasi_1.Lookupflags.symlink_followOn(flags) ? await followSymlink(node_path_1.default.join(fileDescriptor.dir.path, path)) : node_path_1.default.join(fileDescriptor.dir.path, path);
                const stat = await promises_1.default.stat(fullpath, { bigint: true });
                assignStat(result, stat.ino, stat);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_filestat_set_times(fileDescriptor, flags, path, atim, mtim, fst_flags) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                let fullpath = wasi_1.Lookupflags.symlink_followOn(flags) ? await followSymlink(node_path_1.default.join(fileDescriptor.dir.path, path)) : node_path_1.default.join(fileDescriptor.dir.path, path);
                const now = (0, ral_1.default)().clock.realtime();
                if (wasi_1.Fstflags.atim_nowOn(fst_flags)) {
                    atim = now;
                }
                if (wasi_1.Fstflags.mtim_nowOn(fst_flags)) {
                    mtim = now;
                }
                await promises_1.default.utimes(fullpath, converter_1.BigInts.asNumber(atim), converter_1.BigInts.asNumber(mtim));
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_link(oldFileDescriptor, old_flags, old_path, newFileDescriptor, new_path) {
            try {
                assertDirectoryDescriptor(oldFileDescriptor);
                await assertDirectoryExists(oldFileDescriptor);
                const oldFullpath = wasi_1.Lookupflags.symlink_followOn(old_flags) ? await followSymlink(node_path_1.default.join(oldFileDescriptor.dir.path, old_path)) : node_path_1.default.join(oldFileDescriptor.dir.path, old_path);
                assertDirectoryDescriptor(newFileDescriptor);
                await assertDirectoryExists(newFileDescriptor);
                const newFullpath = node_path_1.default.join(newFileDescriptor.dir.path, new_path);
                await promises_1.default.link(oldFullpath, newFullpath);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_open(fileDescriptor, dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fdProvider) {
            assertDirectoryDescriptor(fileDescriptor);
            await assertDirectoryExists(fileDescriptor);
            const fullpath = wasi_1.Lookupflags.symlink_followOn(dirflags) ? await followSymlink(node_path_1.default.join(fileDescriptor.dir.path, path)) : node_path_1.default.join(fileDescriptor.dir.path, path);
            let nodeFlags = 0;
            let needs_rights_base = 0n;
            let needs_rights_inheriting = 0n;
            const read = (fs_rights_base & (wasi_1.Rights.fd_read | wasi_1.Rights.fd_readdir)) !== 0n;
            const write = (fs_rights_base & (wasi_1.Rights.fd_write | wasi_1.Rights.fd_datasync | wasi_1.Rights.fd_allocate | wasi_1.Rights.fd_filestat_set_size)) !== 0n;
            if (write && read) {
                nodeFlags |= promises_1.default.constants.O_RDWR;
            }
            else if (read) {
                nodeFlags |= promises_1.default.constants.O_RDONLY;
            }
            else if (write) {
                nodeFlags |= promises_1.default.constants.O_WRONLY;
            }
            if (wasi_1.Oflags.creatOn(oflags)) {
                nodeFlags |= promises_1.default.constants.O_CREAT;
                needs_rights_base |= wasi_1.Rights.path_create_file;
            }
            if (wasi_1.Oflags.directoryOn(oflags)) {
                nodeFlags |= promises_1.default.constants.O_DIRECTORY;
            }
            if (wasi_1.Oflags.exclOn(oflags)) {
                nodeFlags |= promises_1.default.constants.O_EXCL;
            }
            if (wasi_1.Oflags.truncOn(oflags)) {
                nodeFlags |= promises_1.default.constants.O_TRUNC;
                needs_rights_base |= wasi_1.Rights.path_filestat_set_size;
            }
            if (wasi_1.Fdflags.appendOn(fdflags)) {
                nodeFlags |= promises_1.default.constants.O_APPEND;
            }
            if (wasi_1.Fdflags.dsyncOn(fdflags)) {
                nodeFlags |= promises_1.default.constants.O_DSYNC;
                needs_rights_inheriting |= wasi_1.Rights.fd_datasync;
            }
            if (wasi_1.Fdflags.nonblockOn(fdflags)) {
                nodeFlags = promises_1.default.constants.O_NONBLOCK;
            }
            if (wasi_1.Fdflags.rsyncOn(fdflags)) {
                nodeFlags |= promises_1.default.constants.O_SYNC;
                needs_rights_inheriting |= wasi_1.Rights.fd_sync;
            }
            if (wasi_1.Fdflags.syncOn(fdflags)) {
                nodeFlags |= promises_1.default.constants.O_SYNC;
                needs_rights_inheriting = wasi_1.Rights.fd_sync;
            }
            if (write && (nodeFlags & (promises_1.default.constants.O_APPEND | promises_1.default.constants.O_TRUNC)) === 0) {
                needs_rights_inheriting |= wasi_1.Rights.fd_seek;
            }
            fileDescriptor.assertBaseRights(needs_rights_base);
            fileDescriptor.assertInheritingRights(needs_rights_inheriting);
            try {
                const handle = await promises_1.default.open(fullpath, nodeFlags);
                const stat = await handle.stat({ bigint: true });
                const filetype = getFiletype(stat);
                const result = filetype === wasi_1.Filetype.directory
                    ? createDirectoryDescriptor(fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | getDirectoryInheritingRights(readOnly), fdflags, stat.ino, handle, await promises_1.default.opendir(fullpath))
                    : createGenericDescriptor(fdProvider.next(), filetype, fileDescriptor.childFileRights(fs_rights_base), fdflags, stat.ino, handle);
                return result;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_readlink(fileDescriptor, path) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const fullpath = node_path_1.default.join(fileDescriptor.dir.path, path);
                const stat = await promises_1.default.stat(fullpath);
                const result = stat.isSymbolicLink() ? await promises_1.default.readlink(fullpath) : fullpath;
                return result;
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_remove_directory(fileDescriptor, path) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const fullpath = node_path_1.default.join(fileDescriptor.dir.path, path);
                await promises_1.default.rm(fullpath, { recursive: true });
            }
            catch (error) {
                throw handleError(error, wasi_1.Errno.notempty);
            }
        },
        async path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath) {
            try {
                assertDirectoryDescriptor(oldFileDescriptor);
                await assertDirectoryExists(oldFileDescriptor);
                const oldFullpath = node_path_1.default.join(oldFileDescriptor.dir.path, oldPath);
                assertDirectoryDescriptor(newFileDescriptor);
                await assertDirectoryExists(newFileDescriptor);
                const newFullpath = node_path_1.default.join(newFileDescriptor.dir.path, newPath);
                await promises_1.default.rename(oldFullpath, newFullpath);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_symlink(oldPath, fileDescriptor, newPath) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const oldFullpath = node_path_1.default.join(fileDescriptor.dir.path, oldPath);
                const newFullpath = node_path_1.default.join(fileDescriptor.dir.path, newPath);
                await promises_1.default.symlink(oldFullpath, newFullpath);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async path_unlink_file(fileDescriptor, path) {
            try {
                assertDirectoryDescriptor(fileDescriptor);
                await assertDirectoryExists(fileDescriptor);
                const fullpath = node_path_1.default.join(fileDescriptor.dir.path, path);
                await promises_1.default.unlink(fullpath);
            }
            catch (error) {
                throw handleError(error);
            }
        },
        async fd_bytesAvailable(fileDescriptor) {
            try {
                assertGenericDescriptor(fileDescriptor);
                const stat = await fileDescriptor.handle.stat();
                return BigInt(Math.max(0, stat.size - fileDescriptor.cursor));
            }
            catch (error) {
                throw handleError(error);
            }
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, $this, readOnly ? deviceDriver_1.WritePermDeniedDeviceDriver : {});
}
//# sourceMappingURL=nodeFileSystem.js.map