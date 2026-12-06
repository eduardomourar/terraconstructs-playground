"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *
 * The TypeScript interfaces and type definitions together with their corresponding namespaces
 * are derived from the WASI specification hosted here:
 *
 * https://github.com/WebAssembly/WASI/blob/main/phases/snapshot/docs.md
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.fd_prestat_dir_name = exports.fd_prestat_get = exports.fd_pread = exports.fd_filestat_set_times = exports.fd_filestat_set_size = exports.fd_filestat_get = exports.fd_fdstat_set_flags = exports.fd_fdstat_get = exports.fd_datasync = exports.fd_close = exports.fd_allocate = exports.fd_advise = exports.environ_get = exports.environ_sizes_get = exports.clock_time_get = exports.clock_res_get = exports.args_get = exports.args_sizes_get = exports.WasiPath = exports.Sdflags = exports.Roflags = exports.Riflags = exports.Subscription = exports.Subscription_u = exports.Subscription_fd_readwrite = exports.Subscription_clock = exports.Subclockflags = exports.Event = exports.Event_fd_readwrite = exports.Eventrwflags = exports.Eventtype = exports.Dirent = exports.Ciovec = exports.Iovec = exports.Prestat = exports.Fstflags = exports.Fdstat = exports.Whence = exports.Filestat = exports.Filesize = exports.Advise = exports.Filetype = exports.Preopentype = exports.Clockid = exports.Oflags = exports.Lookupflags = exports.Fdflags = exports.Rights = exports.WasiError = exports.Errno = void 0;
exports.thread_exit = exports.thread_spawn = exports.sock_shutdown = exports.sock_accept = exports.random_get = exports.sched_yield = exports.proc_exit = exports.poll_oneoff = exports.path_unlink_file = exports.path_symlink = exports.path_rename = exports.path_remove_directory = exports.path_readlink = exports.path_open = exports.path_link = exports.path_filestat_set_times = exports.path_filestat_get = exports.path_create_directory = exports.fd_write = exports.fd_tell = exports.fd_sync = exports.fd_seek = exports.fd_renumber = exports.fd_readdir = exports.fd_read = exports.fd_pwrite = void 0;
const wasiMeta_1 = require("./wasiMeta");
class StructArray {
    memory;
    ptr;
    len;
    struct;
    constructor(memory, ptr, len, struct) {
        this.memory = memory;
        this.ptr = ptr;
        this.len = len;
        this.struct = struct;
    }
    [Symbol.iterator]() {
        return this.values();
    }
    values() {
        let index = 0;
        const result = {
            [Symbol.iterator]: () => {
                return result;
            },
            next: () => {
                if (index >= this.len) {
                    return { done: true, value: undefined };
                }
                else {
                    return { done: false, value: this.struct.create(this.memory, this.ptr + index++ * this.struct.size) };
                }
            }
        };
        return result;
    }
    get(index) {
        if (index < 0 || index >= this.len) {
            throw new WasiError(Errno.inval);
        }
        return this.struct.create(this.memory, this.ptr + index * this.struct.size);
    }
}
class PointerArray {
    memory;
    ptr;
    len;
    constructor(memory, ptr, len) {
        this.memory = memory;
        this.ptr = ptr;
        this.len = len;
    }
    get(index) {
        if (index < 0 || index >= this.len) {
            throw new WasiError(Errno.inval);
        }
        return this.memory.getUint32(this.ptr + index * 4, true);
    }
    set(index, value) {
        if (index < 0 || index >= this.len) {
            throw new WasiError(Errno.inval);
        }
        this.memory.setUint32(this.ptr + index * 4, value, true);
    }
    [Symbol.iterator]() {
        return this.values();
    }
    values() {
        let index = 0;
        const result = {
            [Symbol.iterator]: () => {
                return result;
            },
            next: () => {
                if (index >= this.len) {
                    return { done: true, value: undefined };
                }
                else {
                    return { done: false, value: this.memory.getUint32(this.ptr + index++ * 4, true) };
                }
            }
        };
        return result;
    }
}
var Fd;
(function (Fd) {
    Fd.$param = wasiMeta_1.U32.$param;
    Fd.$ptr = wasiMeta_1.Ptr.$param;
    Fd.$transfer = wasiMeta_1.U32.$transfer;
})(Fd || (Fd = {}));
var Exitcode;
(function (Exitcode) {
    Exitcode.$param = wasiMeta_1.U32.$param;
})(Exitcode || (Exitcode = {}));
var Errno;
(function (Errno) {
    /**
     * No error occurred. System call completed successfully.
     */
    Errno.success = 0;
    /**
     * Argument list too long.
     */
    Errno.toobig = 1;
    /**
     *  Permission denied.
     */
    Errno.acces = 2;
    /**
     * Address in use.
     */
    Errno.addrinuse = 3;
    /**
     * Address not available.
     */
    Errno.addrnotavail = 4;
    /**
     * Address family not supported.
     */
    Errno.afnosupport = 5;
    /**
     * Resource unavailable, or operation would block.
     */
    Errno.again = 6;
    /**
     * Connection already in progress.
     */
    Errno.already = 7;
    /**
     * Bad file descriptor.
     */
    Errno.badf = 8;
    /**
     * Bad message.
     */
    Errno.badmsg = 9;
    /**
     * Device or resource busy.
     */
    Errno.busy = 10;
    /**
     * Operation canceled.
     */
    Errno.canceled = 11;
    /**
     *  No child processes.
     */
    Errno.child = 12;
    /**
     * Connection aborted.
     */
    Errno.connaborted = 13;
    /**
     * Connection refused.
     */
    Errno.connrefused = 14;
    /**
     * Connection reset.
     */
    Errno.connreset = 15;
    /**
     * Resource deadlock would occur.
     */
    Errno.deadlk = 16;
    /**
     * Destination address required.
     */
    Errno.destaddrreq = 17;
    /**
     * Mathematics argument out of domain of function.
     */
    Errno.dom = 18;
    /**
     * Reserved.
     */
    Errno.dquot = 19;
    /**
     * File exists.
     */
    Errno.exist = 20;
    /**
     * Bad address.
     */
    Errno.fault = 21;
    /**
     * File too large.
     */
    Errno.fbig = 22;
    /**
     * Host is unreachable.
     */
    Errno.hostunreach = 23;
    /**
     * Identifier removed.
     */
    Errno.idrm = 24;
    /**
     * Illegal byte sequence.
     */
    Errno.ilseq = 25;
    /**
     * Operation in progress.
     */
    Errno.inprogress = 26;
    /**
     * Interrupted function.
     */
    Errno.intr = 27;
    /**
     * Invalid argument.
     */
    Errno.inval = 28;
    /**
     * I/O error.
     */
    Errno.io = 29;
    /**
     * Socket is connected.
     */
    Errno.isconn = 30;
    /**
     * Is a directory.
     */
    Errno.isdir = 31;
    /**
     * Too many levels of symbolic links.
     */
    Errno.loop = 32;
    /**
     * File descriptor value too large.
     */
    Errno.mfile = 33;
    /**
     * Too many links.
     */
    Errno.mlink = 34;
    /**
     * Message too large.
     */
    Errno.msgsize = 35;
    /**
     * Reserved.
     */
    Errno.multihop = 36;
    /**
     * Filename too long.
     */
    Errno.nametoolong = 37;
    /**
     * Network is down.
     */
    Errno.netdown = 38;
    /**
     * Connection aborted by network.
     */
    Errno.netreset = 39;
    /**
     * Network unreachable.
     */
    Errno.netunreach = 40;
    /**
     * Too many files open in system.
     */
    Errno.nfile = 41;
    /**
     * No buffer space available.
     */
    Errno.nobufs = 42;
    /**
     * No such device.
     */
    Errno.nodev = 43;
    /**
     * No such file or directory.
     */
    Errno.noent = 44;
    /**
     * Executable file format error.
     */
    Errno.noexec = 45;
    /**
     * No locks available.
     */
    Errno.nolck = 46;
    /**
     * Reserved.
     */
    Errno.nolink = 47;
    /**
     * Not enough space.
     */
    Errno.nomem = 48;
    /**
     * No message of the desired type.
     */
    Errno.nomsg = 49;
    /**
     * Protocol not available.
     */
    Errno.noprotoopt = 50;
    /**
     * No space left on device.
     */
    Errno.nospc = 51;
    /**
     * Function not supported.
     */
    Errno.nosys = 52;
    /**
     * The socket is not connected.
     */
    Errno.notconn = 53;
    /**
     * Not a directory or a symbolic link to a directory.
     */
    Errno.notdir = 54;
    /**
     * Directory not empty.
     */
    Errno.notempty = 55;
    /**
     * State not recoverable.
     */
    Errno.notrecoverable = 56;
    /**
     * Not a socket.
     */
    Errno.notsock = 57;
    /**
     * Not supported, or operation not supported on socket.
     */
    Errno.notsup = 58;
    /**
     * Inappropriate I/O control operation.
     */
    Errno.notty = 59;
    /**
     * No such device or address.
     */
    Errno.nxio = 60;
    /**
     * Value too large to be stored in data type.
     */
    Errno.overflow = 61;
    /**
     * Previous owner died.
     */
    Errno.ownerdead = 62;
    /**
     * Operation not permitted.
     */
    Errno.perm = 63;
    /**
     * Broken pipe.
     */
    Errno.pipe = 64;
    /**
     * Protocol error.
     */
    Errno.proto = 65;
    /**
     * Protocol not supported.
     */
    Errno.protonosupport = 66;
    /**
     * Protocol wrong type for socket.
     */
    Errno.prototype = 67;
    /**
     * Result too large.
     */
    Errno.range = 68;
    /**
     * Read-only file system.
     */
    Errno.rofs = 69;
    /**
     * Invalid seek.
     */
    Errno.spipe = 70;
    /**
     * No such process.
     */
    Errno.srch = 71;
    /**
     * Reserved.
     */
    Errno.stale = 72;
    /**
     * Connection timed out.
     */
    Errno.timedout = 73;
    /**
     * Text file busy.
     */
    Errno.txtbsy = 74;
    /**
     * Cross-device link.
     */
    Errno.xdev = 75;
    /**
     * Extension: Capabilities insufficient.
     */
    Errno.notcapable = 76;
    function toString(value) {
        switch (value) {
            case Errno.success: return 'success';
            case Errno.toobig: return 'toobig';
            case Errno.acces: return 'acces';
            case Errno.addrinuse: return 'addrinuse';
            case Errno.addrnotavail: return 'addrnotavail';
            case Errno.afnosupport: return 'afnosupport';
            case Errno.again: return 'again';
            case Errno.already: return 'already';
            case Errno.badf: return 'badf';
            case Errno.badmsg: return 'badmsg';
            case Errno.busy: return 'busy';
            case Errno.canceled: return 'canceled';
            case Errno.child: return 'child';
            case Errno.connaborted: return 'connaborted';
            case Errno.connrefused: return 'connrefused';
            case Errno.connreset: return 'connreset';
            case Errno.deadlk: return 'deadlk';
            case Errno.destaddrreq: return 'destaddrreq';
            case Errno.dom: return 'dom';
            case Errno.dquot: return 'dquot';
            case Errno.exist: return 'exist';
            case Errno.fault: return 'fault';
            case Errno.fbig: return 'fbig';
            case Errno.hostunreach: return 'hostunreach';
            case Errno.idrm: return 'idrm';
            case Errno.ilseq: return 'ilseq';
            case Errno.inprogress: return 'inprogress';
            case Errno.intr: return 'intr';
            case Errno.inval: return 'inval';
            case Errno.io: return 'io';
            case Errno.isconn: return 'isconn';
            case Errno.isdir: return 'isdir';
            case Errno.loop: return 'loop';
            case Errno.mfile: return 'mfile';
            case Errno.mlink: return 'mlink';
            case Errno.msgsize: return 'msgsize';
            case Errno.multihop: return 'multihop';
            case Errno.nametoolong: return 'nametoolong';
            case Errno.netdown: return 'netdown';
            case Errno.netreset: return 'netreset';
            case Errno.netunreach: return 'netunreach';
            case Errno.nfile: return 'nfile';
            case Errno.nobufs: return 'nobufs';
            case Errno.nodev: return 'nodev';
            case Errno.noent: return 'noent';
            case Errno.noexec: return 'noexec';
            case Errno.nolck: return 'nolck';
            case Errno.nolink: return 'nolink';
            case Errno.nomem: return 'nomem';
            case Errno.nomsg: return 'nomsg';
            case Errno.noprotoopt: return 'noprotoopt';
            case Errno.nospc: return 'nospc';
            case Errno.nosys: return 'nosys';
            case Errno.notconn: return 'notconn';
            case Errno.notdir: return 'notdir';
            case Errno.notempty: return 'notempty';
            case Errno.notrecoverable: return 'notrecoverable';
            case Errno.notsock: return 'notsock';
            case Errno.notsup: return 'notsup';
            case Errno.notty: return 'notty';
            case Errno.nxio: return 'nxio';
            case Errno.overflow: return 'overflow';
            case Errno.ownerdead: return 'ownerdead';
            case Errno.perm: return 'perm';
            case Errno.pipe: return 'pipe';
            case Errno.proto: return 'proto';
            case Errno.protonosupport: return 'protonosupport';
            case Errno.prototype: return 'prototype';
            case Errno.range: return 'range';
            case Errno.rofs: return 'rofs';
            case Errno.spipe: return 'spipe';
            case Errno.srch: return 'srch';
            case Errno.stale: return 'stale';
            case Errno.timedout: return 'timedout';
            case Errno.txtbsy: return 'txtbsy';
            case Errno.xdev: return 'xdev';
            case Errno.notcapable: return 'notcapable';
            default: return value.toString();
        }
    }
    Errno.toString = toString;
})(Errno || (exports.Errno = Errno = {}));
class WasiError extends Error {
    errno;
    constructor(errno) {
        super();
        this.errno = errno;
    }
}
exports.WasiError = WasiError;
var Rights;
(function (Rights) {
    /**
     * The right to invoke fd_datasync. If path_open is set, includes the right
     * to invoke path_open with fdflags::dsync.
     */
    Rights.fd_datasync = 1n << 0n; // 1
    /**
     * The right to invoke fd_read and sock_recv. If rights::fd_seek is set,
     * includes the right to invoke fd_pread.
     */
    Rights.fd_read = 1n << 1n; // 2
    /**
     * The right to invoke fd_seek. This flag implies rights::fd_tell.
     */
    Rights.fd_seek = 1n << 2n; // 4
    /**
     * The right to invoke fd_fdstat_set_flags.
     */
    Rights.fd_fdstat_set_flags = 1n << 3n; // 8
    /**
     * The right to invoke fd_sync. If path_open is set, includes the right to
     * invoke path_open with fdflags::rsync and fdflags::dsync.
     */
    Rights.fd_sync = 1n << 4n; // 16
    /**
     * The right to invoke fd_seek in such a way that the file offset remains
     * unaltered (i.e., whence::cur with offset zero), or to invoke fd_tell.
     */
    Rights.fd_tell = 1n << 5n; // 32
    /**
     * The right to invoke fd_write and sock_send. If rights::fd_seek is set,
     * includes the right to invoke fd_pwrite.
     */
    Rights.fd_write = 1n << 6n; // 64
    /**
     * The right to invoke fd_advise.
     */
    Rights.fd_advise = 1n << 7n; // 128
    /**
     * The right to invoke fd_allocate.
     */
    Rights.fd_allocate = 1n << 8n; // 256
    /**
     * The right to invoke path_create_directory.
     */
    Rights.path_create_directory = 1n << 9n; // 512
    /**
     * If path_open is set, the right to invoke path_open with oflags::creat.
     */
    Rights.path_create_file = 1n << 10n; // 1'024
    /**
     * The right to invoke path_link with the file descriptor as the source
     * directory.
     */
    Rights.path_link_source = 1n << 11n; // 2'048
    /**
     * The right to invoke path_link with the file descriptor as the target
     * directory.
     */
    Rights.path_link_target = 1n << 12n; // 4'096
    /**
     * The right to invoke path_open.
     */
    Rights.path_open = 1n << 13n; // 8'192
    /**
     * The right to invoke fd_readdir.
     */
    Rights.fd_readdir = 1n << 14n; // 16'384
    /**
     * The right to invoke path_readlink.
     */
    Rights.path_readlink = 1n << 15n; // 32'768
    /**
     * The right to invoke path_rename with the file descriptor as the source
     * directory.
     */
    Rights.path_rename_source = 1n << 16n; // 65'536
    /**
     * The right to invoke path_rename with the file descriptor as the target
     * directory.
     */
    Rights.path_rename_target = 1n << 17n; // 131'072
    /**
     * The right to invoke path_filestat_get.
     */
    Rights.path_filestat_get = 1n << 18n; // 262'144
    /**
     * The right to change a file's size (there is no path_filestat_set_size).
     * If path_open is set, includes the right to invoke path_open with
     * oflags::trunc.
     */
    Rights.path_filestat_set_size = 1n << 19n; // 524'288
    /**
     * The right to invoke path_filestat_set_times.
     */
    Rights.path_filestat_set_times = 1n << 20n; // 1'048'576
    /**
     * The right to invoke fd_filestat_get.
     */
    Rights.fd_filestat_get = 1n << 21n; // 2'097'152
    /**
     * The right to invoke fd_filestat_set_size.
     */
    Rights.fd_filestat_set_size = 1n << 22n; // 4'194'304
    /**
     * The right to invoke fd_filestat_set_times.
     */
    Rights.fd_filestat_set_times = 1n << 23n; // 8'388'608
    /**
     * The right to invoke path_symlink.
     */
    Rights.path_symlink = 1n << 24n; // 16'777'216
    /**
     * The right to invoke path_remove_directory.
     */
    Rights.path_remove_directory = 1n << 25n; // 33'554'432
    /**
     * The right to invoke path_unlink_file.
     */
    Rights.path_unlink_file = 1n << 26n; // 67'108'864
    /**
     * If rights::fd_read is set, includes the right to invoke poll_oneoff to
     * subscribe to eventtype::fd_read. If rights::fd_write is set, includes
     * the right to invoke poll_oneoff to subscribe to eventtype::fd_write.
     */
    Rights.poll_fd_readwrite = 1n << 27n; // 134'217'728
    /**
     * The right to invoke sock_shutdown.
     */
    Rights.sock_shutdown = 1n << 28n; // 268'435'456
    /**
     * The right to invoke sock_accept.
     */
    Rights.sock_accept = 1n << 29n; // 536'870'912
    /**
     * Check if the given rights contain the requested rights.
     * @param rights The granted rights.
     * @param check The rights to check.
     * @returns true if the granted rights contain the rights to check.
     */
    function contains(rights, check) {
        return (rights & check) === check;
    }
    Rights.contains = contains;
    /**
     * Check if the given rights support the requested flags
     * @param rights The granted rights.
     * @param fdflags The requested flags.
     * @returns true if the granted rights support the given flags
     */
    function supportFdflags(rights, fdflags) {
        if (fdflags === Fdflags.none) {
            return true;
        }
        if (Fdflags.dsyncOn(fdflags)) {
            return contains(rights, Rights.fd_datasync | Rights.fd_sync);
        }
        if (Fdflags.rsyncOn(fdflags)) {
            return contains(rights, Rights.fd_sync);
        }
        return true;
    }
    Rights.supportFdflags = supportFdflags;
    /**
     * Check if the given rights support the requested flags
     * @param rights The granted rights.
     * @param fdflags The requested flags.
     * @returns true if the granted rights support the given flags
     */
    function supportOflags(rights, oflags) {
        if (oflags === Oflags.none) {
            return true;
        }
        if (Oflags.creatOn(oflags)) {
            return contains(rights, Rights.path_create_file);
        }
        if (Oflags.truncOn(oflags)) {
            return contains(rights, Rights.path_filestat_set_size);
        }
        return true;
    }
    Rights.supportOflags = supportOflags;
    /**
     * No rights
     */
    Rights.None = 0n;
    /**
     * All rights
     */
    Rights.All = Rights.fd_datasync | Rights.fd_read | Rights.fd_seek | Rights.fd_fdstat_set_flags |
        Rights.fd_sync | Rights.fd_tell | Rights.fd_write | Rights.fd_advise | Rights.fd_allocate | Rights.path_create_directory |
        Rights.path_create_file | Rights.path_link_source | Rights.path_link_target | Rights.path_open | Rights.fd_readdir |
        Rights.path_readlink | Rights.path_rename_source | Rights.path_rename_target | Rights.path_filestat_get |
        Rights.path_filestat_set_size | Rights.path_filestat_set_times | Rights.fd_filestat_get |
        Rights.fd_filestat_set_size | Rights.fd_filestat_set_times | Rights.path_symlink | Rights.path_remove_directory |
        Rights.path_unlink_file | Rights.poll_fd_readwrite | Rights.sock_shutdown | Rights.sock_accept;
    /**
     * All read rights in terms of modifying disk state.
     */
    Rights.ReadOnly = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.path_open | Rights.fd_readdir |
        Rights.path_readlink | Rights.path_filestat_get | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
    function toString(value) {
        const parts = [];
        if (contains(value, Rights.fd_datasync)) {
            parts.push('fd_datasync');
        }
        if (contains(value, Rights.fd_read)) {
            parts.push('fd_read');
        }
        if (contains(value, Rights.fd_seek)) {
            parts.push('fd_seek');
        }
        if (contains(value, Rights.fd_fdstat_set_flags)) {
            parts.push('fd_fdstat_set_flags');
        }
        if (contains(value, Rights.fd_sync)) {
            parts.push('fd_sync');
        }
        if (contains(value, Rights.fd_tell)) {
            parts.push('fd_tell');
        }
        if (contains(value, Rights.fd_write)) {
            parts.push('fd_write');
        }
        if (contains(value, Rights.fd_advise)) {
            parts.push('fd_advise');
        }
        if (contains(value, Rights.fd_allocate)) {
            parts.push('fd_allocate');
        }
        if (contains(value, Rights.path_create_directory)) {
            parts.push('path_create_directory');
        }
        if (contains(value, Rights.path_create_file)) {
            parts.push('path_create_file');
        }
        if (contains(value, Rights.path_link_source)) {
            parts.push('path_link_source');
        }
        if (contains(value, Rights.path_link_target)) {
            parts.push('path_link_target');
        }
        if (contains(value, Rights.path_open)) {
            parts.push('path_open');
        }
        if (contains(value, Rights.fd_readdir)) {
            parts.push('fd_readdir');
        }
        if (contains(value, Rights.path_readlink)) {
            parts.push('path_readlink');
        }
        if (contains(value, Rights.path_rename_source)) {
            parts.push('path_rename_source');
        }
        if (contains(value, Rights.path_rename_target)) {
            parts.push('path_rename_target');
        }
        if (contains(value, Rights.path_filestat_get)) {
            parts.push('path_filestat_get');
        }
        if (contains(value, Rights.path_filestat_set_size)) {
            parts.push('path_filestat_set_size');
        }
        if (contains(value, Rights.path_filestat_set_times)) {
            parts.push('path_filestat_set_times');
        }
        if (contains(value, Rights.fd_filestat_get)) {
            parts.push('fd_filestat_get');
        }
        if (contains(value, Rights.fd_filestat_set_size)) {
            parts.push('fd_filestat_set_size');
        }
        if (contains(value, Rights.fd_filestat_set_times)) {
            parts.push('fd_filestat_set_times');
        }
        if (contains(value, Rights.path_symlink)) {
            parts.push('path_symlink');
        }
        if (contains(value, Rights.path_remove_directory)) {
            parts.push('path_remove_directory');
        }
        if (contains(value, Rights.path_unlink_file)) {
            parts.push('path_unlink_file');
        }
        if (contains(value, Rights.poll_fd_readwrite)) {
            parts.push('poll_fd_readwrite');
        }
        if (contains(value, Rights.sock_shutdown)) {
            parts.push('sock_shutdown');
        }
        if (contains(value, Rights.sock_accept)) {
            parts.push('sock_accept');
        }
        if (parts.length === 0) {
            return 'none';
        }
        return parts.join(' | ');
    }
    Rights.toString = toString;
})(Rights || (exports.Rights = Rights = {}));
(function (Rights) {
    Rights.$param = wasiMeta_1.U64.$param;
})(Rights || (exports.Rights = Rights = {}));
var Dircookie;
(function (Dircookie) {
    Dircookie.$param = wasiMeta_1.U64.$param;
})(Dircookie || (Dircookie = {}));
var Fdflags;
(function (Fdflags) {
    /**
     * No flags.
     */
    Fdflags.none = 0;
    /**
     * Append mode: Data written to the file is always appended to the file's
     * end.
     */
    Fdflags.append = 1 << 0;
    function appendOn(value) {
        return (value & Fdflags.append) !== 0;
    }
    Fdflags.appendOn = appendOn;
    /**
     * Write according to synchronized I/O data integrity completion. Only the
     * data stored in the file is synchronized.
     */
    Fdflags.dsync = 1 << 1;
    function dsyncOn(value) {
        return (value & Fdflags.dsync) !== 0;
    }
    Fdflags.dsyncOn = dsyncOn;
    /**
     * Non-blocking mode.
     */
    Fdflags.nonblock = 1 << 2;
    function nonblockOn(value) {
        return (value & Fdflags.nonblock) !== 0;
    }
    Fdflags.nonblockOn = nonblockOn;
    /**
     * Synchronized read I/O operations.
     */
    Fdflags.rsync = 1 << 3;
    function rsyncOn(value) {
        return (value & Fdflags.rsync) !== 0;
    }
    Fdflags.rsyncOn = rsyncOn;
    /**
     * Write according to synchronized I/O file integrity completion. In
     * addition to synchronizing the data stored in the file, the
     * implementation may also synchronously update the file's metadata.
     */
    Fdflags.sync = 1 << 4;
    function syncOn(value) {
        return (value & Fdflags.sync) !== 0;
    }
    Fdflags.syncOn = syncOn;
    function toString(value) {
        const parts = [];
        if (appendOn(value)) {
            parts.push('append');
        }
        if (dsyncOn(value)) {
            parts.push('dsync');
        }
        if (nonblockOn(value)) {
            parts.push('nonblock');
        }
        if (rsyncOn(value)) {
            parts.push('rsync');
        }
        if (syncOn(value)) {
            parts.push('sync');
        }
        if (parts.length === 0) {
            return 'none';
        }
        return parts.join(' | ');
    }
    Fdflags.toString = toString;
})(Fdflags || (exports.Fdflags = Fdflags = {}));
(function (Fdflags) {
    Fdflags.$param = wasiMeta_1.U16.$param;
})(Fdflags || (exports.Fdflags = Fdflags = {}));
var Lookupflags;
(function (Lookupflags) {
    /**
     * No flags.
     */
    Lookupflags.none = 0;
    /**
     * As long as the resolved path corresponds to a symbolic link, it is
     * expanded.
     */
    Lookupflags.symlink_follow = 1 << 0;
    function symlink_followOn(value) {
        return (value & Lookupflags.symlink_follow) !== 0;
    }
    Lookupflags.symlink_followOn = symlink_followOn;
    function toString(value) {
        const parts = [];
        if (symlink_followOn(value)) {
            parts.push('symlink_follow');
        }
        if (parts.length === 0) {
            return 'none';
        }
        return parts.join(' | ');
    }
    Lookupflags.toString = toString;
})(Lookupflags || (exports.Lookupflags = Lookupflags = {}));
(function (Lookupflags) {
    Lookupflags.$param = wasiMeta_1.U32.$param;
})(Lookupflags || (exports.Lookupflags = Lookupflags = {}));
var Oflags;
(function (Oflags) {
    /**
     * No flags.
     */
    Oflags.none = 0;
    /**
     * Create file if it does not exist.
     */
    Oflags.creat = 1 << 0;
    function creatOn(value) {
        return (value & Oflags.creat) !== 0;
    }
    Oflags.creatOn = creatOn;
    function creatOff(value) {
        return (value & Oflags.creat) === 0;
    }
    Oflags.creatOff = creatOff;
    /**
     * Fail if not a directory.
     */
    Oflags.directory = 1 << 1;
    function directoryOn(value) {
        return (value & Oflags.directory) !== 0;
    }
    Oflags.directoryOn = directoryOn;
    /**
     * Fail if file already exists.
     */
    Oflags.excl = 1 << 2;
    function exclOn(value) {
        return (value & Oflags.excl) !== 0;
    }
    Oflags.exclOn = exclOn;
    /**
     * Truncate file to size 0.
     */
    Oflags.trunc = 1 << 3;
    function truncOn(value) {
        return (value & Oflags.trunc) !== 0;
    }
    Oflags.truncOn = truncOn;
    function toString(value) {
        const parts = [];
        if (creatOn(value)) {
            parts.push('creat');
        }
        if (directoryOn(value)) {
            parts.push('directory');
        }
        if (exclOn(value)) {
            parts.push('excl');
        }
        if (truncOn(value)) {
            parts.push('trunc');
        }
        if (parts.length === 0) {
            parts.push('none');
        }
        return parts.join(' | ');
    }
    Oflags.toString = toString;
})(Oflags || (exports.Oflags = Oflags = {}));
(function (Oflags) {
    Oflags.$param = wasiMeta_1.U16.$param;
})(Oflags || (exports.Oflags = Oflags = {}));
var Clockid;
(function (Clockid) {
    /**
     * The clock measuring real time. Time value zero corresponds with
     * 1970-01-01T00:00:00Z.
     */
    Clockid.realtime = 0;
    /**
     * The store-wide monotonic clock, which is defined as a clock measuring
     * real time, whose value cannot be adjusted and which cannot have negative
     * clock jumps. The epoch of this clock is undefined. The absolute time
     * value of this clock therefore has no meaning.
     */
    Clockid.monotonic = 1;
    /**
     * The CPU-time clock associated with the current process.
     */
    Clockid.process_cputime_id = 2;
    /**
     * The CPU-time clock associated with the current thread.
     */
    Clockid.thread_cputime_id = 3;
    function toString(value) {
        switch (value) {
            case Clockid.realtime: return 'realtime';
            case Clockid.monotonic: return 'monotonic';
            case Clockid.process_cputime_id: return 'process_cputime_id';
            case Clockid.thread_cputime_id: return 'thread_cputime_id';
            default: return value.toString();
        }
    }
    Clockid.toString = toString;
})(Clockid || (exports.Clockid = Clockid = {}));
(function (Clockid) {
    Clockid.$param = wasiMeta_1.U32.$param;
    Clockid.$transfer = wasiMeta_1.U32.$transfer;
})(Clockid || (exports.Clockid = Clockid = {}));
var Preopentype;
(function (Preopentype) {
    /**
     * A pre-opened directory.
     */
    Preopentype.dir = 0;
})(Preopentype || (exports.Preopentype = Preopentype = {}));
var Filetype;
(function (Filetype) {
    /**
     * The type of the file descriptor or file is unknown or is different from
     * any of the other types specified.
     */
    Filetype.unknown = 0;
    /**
     * The file descriptor or file refers to a block device inode.
     */
    Filetype.block_device = 1;
    /**
     * The file descriptor or file refers to a character device inode.
     */
    Filetype.character_device = 2;
    /**
     * The file descriptor or file refers to a directory inode.
     */
    Filetype.directory = 3;
    /**
     * The file descriptor or file refers to a regular file inode.
     */
    Filetype.regular_file = 4;
    /**
     * The file descriptor or file refers to a datagram socket.
     */
    Filetype.socket_dgram = 5;
    /**
     * The file descriptor or file refers to a byte-stream socket.
     */
    Filetype.socket_stream = 6;
    /**
     * The file refers to a symbolic link inode.
     */
    Filetype.symbolic_link = 7;
    function toString(value) {
        switch (value) {
            case Filetype.unknown: return 'unknown';
            case Filetype.block_device: return 'block_device';
            case Filetype.character_device: return 'character_device';
            case Filetype.directory: return 'directory';
            case Filetype.regular_file: return 'regular_file';
            case Filetype.socket_dgram: return 'socket_dgram';
            case Filetype.socket_stream: return 'socket_stream';
            case Filetype.symbolic_link: return 'symbolic_link';
            default: return value.toString();
        }
    }
    Filetype.toString = toString;
})(Filetype || (exports.Filetype = Filetype = {}));
/**
 * File or memory access pattern advisory information.
 */
var Advise;
(function (Advise) {
    /**
     * The application has no advice to give on its behavior with respect to
     * the specified data.
     */
    Advise.normal = 0;
    /**
     * The application expects to access the specified data sequentially from
     * lower offsets to higher offsets.
     */
    Advise.sequential = 1;
    /**
     * The application expects to access the specified data in a random order.
     */
    Advise.random = 2;
    /**
     * The application expects to access the specified data in the near future.
     */
    Advise.willneed = 3;
    /**
     * The application expects that it will not access the specified data in
     * the near future.
     */
    Advise.dontneed = 4;
    /**
     * The application expects to access the specified data once and then not
     * reuse it thereafter.
     */
    Advise.noreuse = 5;
    function toString(value) {
        switch (value) {
            case Advise.normal: return 'normal';
            case Advise.sequential: return 'sequential';
            case Advise.random: return 'random';
            case Advise.willneed: return 'willneed';
            case Advise.dontneed: return 'dontneed';
            case Advise.noreuse: return 'noreuse';
            default: return value.toString();
        }
    }
    Advise.toString = toString;
})(Advise || (exports.Advise = Advise = {}));
(function (Advise) {
    Advise.$ptr = wasiMeta_1.U8.$ptr;
    Advise.$param = wasiMeta_1.U8.$param;
})(Advise || (exports.Advise = Advise = {}));
var Filesize;
(function (Filesize) {
    Filesize.$ptr = wasiMeta_1.Ptr.$param;
    Filesize.$param = wasiMeta_1.U64.$param;
    Filesize.$transfer = wasiMeta_1.U64.$transfer;
})(Filesize || (exports.Filesize = Filesize = {}));
var Timestamp;
(function (Timestamp) {
    Timestamp.$ptr = wasiMeta_1.Ptr.$param;
    Timestamp.$param = wasiMeta_1.U64.$param;
    Timestamp.$transfer = wasiMeta_1.U64.$transfer;
})(Timestamp || (Timestamp = {}));
var Filestat;
(function (Filestat) {
    /**
     * The size in bytes.
     */
    Filestat.size = 64;
    const offsets = {
        dev: 0,
        ino: 8,
        filetype: 16,
        nlink: 24,
        size: 32,
        atim: 40,
        mtim: 48,
        ctim: 56
    };
    function create(memory, ptr) {
        return {
            get $ptr() { return ptr; },
            get dev() { return memory.getBigUint64(ptr + offsets.dev, true); },
            set dev(value) { memory.setBigUint64(ptr + offsets.dev, value, true); },
            get ino() { return memory.getBigUint64(ptr + offsets.ino, true); },
            set ino(value) { memory.setBigUint64(ptr + offsets.ino, value, true); },
            get filetype() { return memory.getUint8(ptr + offsets.filetype); },
            set filetype(value) { memory.setUint8(ptr + offsets.filetype, value); },
            get nlink() { return memory.getBigUint64(ptr + offsets.nlink, true); },
            set nlink(value) { memory.setBigUint64(ptr + offsets.nlink, value, true); },
            get size() { return memory.getBigUint64(ptr + offsets.size, true); },
            set size(value) { memory.setBigUint64(ptr + offsets.size, value, true); },
            get atim() { return memory.getBigUint64(ptr + offsets.atim, true); },
            set atim(value) { memory.setBigUint64(ptr + offsets.atim, value, true); },
            get mtim() { return memory.getBigUint64(ptr + offsets.mtim, true); },
            set mtim(value) { memory.setBigUint64(ptr + offsets.mtim, value, true); },
            get ctim() { return memory.getBigUint64(ptr + offsets.ctim, true); },
            set ctim(value) { memory.setBigUint64(ptr + offsets.ctim, value, true); }
        };
    }
    Filestat.create = create;
    function createHeap() {
        return {
            get $ptr() { throw new WasiError(Errno.inval); },
            dev: 0n,
            ino: 0n,
            filetype: Filetype.unknown,
            nlink: 0n,
            size: 0n,
            atim: 0n,
            mtim: 0n,
            ctim: 0n
        };
    }
    Filestat.createHeap = createHeap;
})(Filestat || (exports.Filestat = Filestat = {}));
(function (Filestat) {
    Filestat.$ptr = wasiMeta_1.Ptr.$param;
    Filestat.$transfer = wasiMeta_1.Bytes.createTransfer(Filestat.size, wasiMeta_1.MemoryTransferDirection.result);
})(Filestat || (exports.Filestat = Filestat = {}));
var Filedelta;
(function (Filedelta) {
    Filedelta.$param = wasiMeta_1.S64.$param;
})(Filedelta || (Filedelta = {}));
var Whence;
(function (Whence) {
    /**
     * Seek relative to start-of-file.
     */
    Whence.set = 0;
    /**
     * Seek relative to current position.
     */
    Whence.cur = 1;
    /**
     * Seek relative to end-of-file.
     */
    Whence.end = 2;
    function toString(value) {
        switch (value) {
            case Whence.set: return 'set';
            case Whence.cur: return 'cur';
            case Whence.end: return 'end';
            default: return value.toString();
        }
    }
    Whence.toString = toString;
})(Whence || (exports.Whence = Whence = {}));
(function (Whence) {
    Whence.$param = wasiMeta_1.U8.$param;
})(Whence || (exports.Whence = Whence = {}));
var Fdstat;
(function (Fdstat) {
    /**
     * The size in bytes.
     */
    Fdstat.size = 24;
    Fdstat.alignment = 8;
    const offsets = {
        fs_filetype: 0,
        fs_flags: 2,
        fs_rights_base: 8,
        fs_rights_inheriting: 16
    };
    function create(memory, ptr) {
        return {
            get $ptr() { return ptr; },
            get fs_filetype() { return memory.getUint8(ptr + offsets.fs_filetype); },
            set fs_filetype(value) { memory.setUint8(ptr + offsets.fs_filetype, value); },
            get fs_flags() { return memory.getUint16(ptr + offsets.fs_flags, true); },
            set fs_flags(value) { memory.setUint16(ptr + offsets.fs_flags, value, true); },
            get fs_rights_base() { return memory.getBigUint64(ptr + offsets.fs_rights_base, true); },
            set fs_rights_base(value) { memory.setBigUint64(ptr + offsets.fs_rights_base, value, true); },
            get fs_rights_inheriting() { return memory.getBigUint64(ptr + offsets.fs_rights_inheriting, true); },
            set fs_rights_inheriting(value) { memory.setBigUint64(ptr + offsets.fs_rights_inheriting, value, true); }
        };
    }
    Fdstat.create = create;
})(Fdstat || (exports.Fdstat = Fdstat = {}));
(function (Fdstat) {
    Fdstat.$ptr = wasiMeta_1.Ptr.$param;
    Fdstat.$transfer = wasiMeta_1.Bytes.createTransfer(Fdstat.size, wasiMeta_1.MemoryTransferDirection.result);
})(Fdstat || (exports.Fdstat = Fdstat = {}));
var Fstflags;
(function (Fstflags) {
    /**
     * Adjust the last data access timestamp to the value stored in
     * filestat::atim.
     */
    Fstflags.atim = 1 << 0;
    function atimOn(flags) { return (flags & Fstflags.atim) !== 0; }
    Fstflags.atimOn = atimOn;
    /**
     * Adjust the last data access timestamp to the time of clock
     * clockid::realtime.
     */
    Fstflags.atim_now = 1 << 1;
    function atim_nowOn(flags) { return (flags & Fstflags.atim_now) !== 0; }
    Fstflags.atim_nowOn = atim_nowOn;
    /**
     * Adjust the last data modification timestamp to the value stored in
     * filestat::mtim.
     */
    Fstflags.mtim = 1 << 2;
    function mtimOn(flags) { return (flags & Fstflags.mtim) !== 0; }
    Fstflags.mtimOn = mtimOn;
    /**
     * Adjust the last data modification timestamp to the time of clock
     * clockid::realtime.
     */
    Fstflags.mtim_now = 1 << 3;
    function mtim_nowOn(flags) { return (flags & Fstflags.mtim_now) !== 0; }
    Fstflags.mtim_nowOn = mtim_nowOn;
    function toString(value) {
        const parts = [];
        if (atimOn(value)) {
            parts.push('atim');
        }
        if (atim_nowOn(value)) {
            parts.push('atim_now');
        }
        if (mtimOn(value)) {
            parts.push('mtim');
        }
        if (mtim_nowOn(value)) {
            parts.push('mtim_now');
        }
        return parts.join(' | ');
    }
    Fstflags.toString = toString;
})(Fstflags || (exports.Fstflags = Fstflags = {}));
(function (Fstflags) {
    Fstflags.$param = wasiMeta_1.U16.$param;
})(Fstflags || (exports.Fstflags = Fstflags = {}));
var Prestat;
(function (Prestat) {
    /**
     * The size in bytes.
     */
    Prestat.size = 8;
    Prestat.alignment = 4;
    const offsets = {
        tag: 0,
        len: 4
    };
    function create(memory, ptr) {
        memory.setUint8(ptr, Preopentype.dir);
        return {
            get $ptr() { return ptr; },
            get preopentype() {
                return memory.getUint8(ptr + offsets.tag);
            },
            set preopentype(value) {
                memory.setUint8(ptr + offsets.tag, value);
            },
            get len() {
                return memory.getUint32(ptr + offsets.len, true);
            },
            set len(value) {
                memory.setUint32(ptr + offsets.len, value, true);
            }
        };
    }
    Prestat.create = create;
})(Prestat || (exports.Prestat = Prestat = {}));
(function (Prestat) {
    Prestat.$ptr = wasiMeta_1.Ptr.$param;
    Prestat.$transfer = wasiMeta_1.Bytes.createTransfer(Prestat.size, wasiMeta_1.MemoryTransferDirection.result);
})(Prestat || (exports.Prestat = Prestat = {}));
var Iovec;
(function (Iovec) {
    /**
     * The size in bytes.
     */
    Iovec.size = 8;
    const offsets = {
        buf: 0,
        buf_len: 4,
    };
    function create(memory, ptr) {
        return {
            get $ptr() { return ptr; },
            get buf() { return memory.getUint32(ptr + offsets.buf, true); },
            set buf(value) { memory.setUint32(ptr + offsets.buf, value, true); },
            get buf_len() { return memory.getUint32(ptr + offsets.buf_len, true); },
            set buf_len(value) { memory.setUint32(ptr + offsets.buf_len, value, true); }
        };
    }
    Iovec.create = create;
})(Iovec || (exports.Iovec = Iovec = {}));
(function (Iovec) {
    Iovec.$ptr = wasiMeta_1.Ptr.$param;
    function createTransfer(memory, iovec, iovs_len) {
        let dataSize = Iovec.size * iovs_len;
        for (const item of new StructArray(memory, iovec, iovs_len, Iovec).values()) {
            dataSize += item.buf_len;
        }
        return {
            memorySize: dataSize,
            copy: (wasmMemory, from, transferMemory, to) => {
                if (from !== iovec) {
                    throw new Error(`IovecPtrParam needs to be used as an instance object`);
                }
                const forms = new StructArray(new DataView(wasmMemory), from, iovs_len, Iovec);
                const tos = new StructArray(new DataView(transferMemory), to, iovs_len, Iovec);
                let bufferIndex = to + Iovec.size * iovs_len;
                const result = [];
                for (let i = 0; i < iovs_len; i++) {
                    const fromIovec = forms.get(i);
                    const toIovec = tos.get(i);
                    toIovec.buf = bufferIndex;
                    toIovec.buf_len = fromIovec.buf_len;
                    // Iovecs are used to read data. So we don't need to copy anything into the
                    // transfer memory. We only need to copy the result back into the wasm memory
                    bufferIndex += toIovec.buf_len;
                    result.push({ from: toIovec.buf, to: fromIovec.buf, size: toIovec.buf_len });
                }
                return result;
            }
        };
    }
    Iovec.createTransfer = createTransfer;
})(Iovec || (exports.Iovec = Iovec = {}));
var Ciovec;
(function (Ciovec) {
    /**
     * The size in bytes.
     */
    Ciovec.size = 8;
    const offsets = {
        buf: 0,
        buf_len: 4,
    };
    function create(memory, ptr) {
        return {
            get $ptr() { return ptr; },
            get buf() { return memory.getUint32(ptr + offsets.buf, true); },
            set buf(value) { memory.setUint32(ptr + offsets.buf, value, true); },
            get buf_len() { return memory.getUint32(ptr + offsets.buf_len, true); },
            set buf_len(value) { memory.setUint32(ptr + offsets.buf_len, value, true); }
        };
    }
    Ciovec.create = create;
})(Ciovec || (exports.Ciovec = Ciovec = {}));
(function (Ciovec) {
    Ciovec.$ptr = wasiMeta_1.Ptr.$param;
    function createTransfer(memory, ciovec, ciovs_len) {
        let dataSize = Ciovec.size * ciovs_len;
        for (const item of new StructArray(memory, ciovec, ciovs_len, Ciovec).values()) {
            dataSize += item.buf_len;
        }
        return {
            memorySize: dataSize,
            copy: (wasmMemory, from, transferMemory, to) => {
                if (from !== ciovec) {
                    throw new Error(`CiovecPtrParam needs to be used as an instance object`);
                }
                const forms = new StructArray(new DataView(wasmMemory), from, ciovs_len, Ciovec);
                const tos = new StructArray(new DataView(transferMemory), to, ciovs_len, Ciovec);
                const transferBuffer = new Uint8Array(transferMemory);
                let bufferIndex = to + Ciovec.size * ciovs_len;
                for (let i = 0; i < ciovs_len; i++) {
                    const fromIovec = forms.get(i);
                    const toIovec = tos.get(i);
                    toIovec.buf = bufferIndex;
                    toIovec.buf_len = fromIovec.buf_len;
                    transferBuffer.set(new Uint8Array(wasmMemory, fromIovec.buf, fromIovec.buf_len), toIovec.buf);
                    bufferIndex += toIovec.buf_len;
                }
                // Ciovec is used to write data to disk. So no need to copy anything
                // back from the actual write call.
                return [];
            }
        };
    }
    Ciovec.createTransfer = createTransfer;
})(Ciovec || (exports.Ciovec = Ciovec = {}));
var Dirent;
(function (Dirent) {
    Dirent.size = 24;
    const offsets = {
        d_next: 0,
        d_ino: 8,
        d_namlen: 16,
        d_type: 20
    };
    function create(memory, ptr) {
        return {
            get $ptr() { return ptr; },
            get d_next() { return memory.getBigUint64(ptr + offsets.d_next, true); },
            set d_next(value) { memory.setBigUint64(ptr + offsets.d_next, value, true); },
            get d_ino() { return memory.getBigUint64(ptr + offsets.d_ino, true); },
            set d_ino(value) { memory.setBigUint64(ptr + offsets.d_ino, value, true); },
            get d_namlen() { return memory.getUint32(ptr + offsets.d_namlen, true); },
            set d_namlen(value) { memory.setUint32(ptr + offsets.d_namlen, value, true); },
            get d_type() { return memory.getUint8(ptr + offsets.d_type); },
            set d_type(value) { memory.setUint8(ptr + offsets.d_type, value); }
        };
    }
    Dirent.create = create;
})(Dirent || (exports.Dirent = Dirent = {}));
(function (Dirent) {
    Dirent.$ptr = wasiMeta_1.Ptr.$param;
    function createTransfer(byteLength) {
        return wasiMeta_1.Bytes.createTransfer(byteLength, wasiMeta_1.MemoryTransferDirection.result);
    }
    Dirent.createTransfer = createTransfer;
})(Dirent || (exports.Dirent = Dirent = {}));
var Eventtype;
(function (Eventtype) {
    /**
     * The time value of clock subscription_clock::id has reached timestamp
     * subscription_clock::timeout.
     */
    Eventtype.clock = 0;
    /**
     * File descriptor subscription_fd_readwrite::file_descriptor has data
     * available for reading. This event always triggers for regular files.
     */
    Eventtype.fd_read = 1;
    /**
     * File descriptor subscription_fd_readwrite::file_descriptor has capacity
     * available for writing. This event always triggers for regular files.
     */
    Eventtype.fd_write = 2;
})(Eventtype || (exports.Eventtype = Eventtype = {}));
var Eventrwflags;
(function (Eventrwflags) {
    /**
     * The peer of this socket has closed or disconnected.
     */
    Eventrwflags.fd_readwrite_hangup = 1 << 0;
})(Eventrwflags || (exports.Eventrwflags = Eventrwflags = {}));
var Event_fd_readwrite;
(function (Event_fd_readwrite) {
    Event_fd_readwrite.size = 16;
    Event_fd_readwrite.alignment = 8;
    const offsets = {
        nbytes: 0,
        flags: 8
    };
    function create(memory, ptr) {
        return {
            set nbytes(value) { memory.setBigUint64(ptr + offsets.nbytes, value, true); },
            set flags(value) { memory.setUint16(ptr + offsets.flags, value, true); }
        };
    }
    Event_fd_readwrite.create = create;
})(Event_fd_readwrite || (exports.Event_fd_readwrite = Event_fd_readwrite = {}));
var Event;
(function (Event) {
    Event.size = 32;
    Event.alignment = 8;
    const offsets = {
        userdata: 0,
        error: 8,
        type: 10,
        fd_readwrite: 16
    };
    function create(memory, ptr) {
        return {
            set userdata(value) { memory.setBigUint64(ptr + offsets.userdata, value, true); },
            set error(value) { memory.setUint16(ptr + offsets.error, value, true); },
            set type(value) { memory.setUint8(ptr + offsets.type, value); },
            get fd_readwrite() {
                return Event_fd_readwrite.create(memory, ptr + offsets.fd_readwrite);
            }
        };
    }
    Event.create = create;
})(Event || (exports.Event = Event = {}));
(function (Event) {
    Event.$ptr = wasiMeta_1.Ptr.$param;
    function createTransfer(length) {
        return wasiMeta_1.Bytes.createTransfer(Event.size * length, wasiMeta_1.MemoryTransferDirection.result);
    }
    Event.createTransfer = createTransfer;
})(Event || (exports.Event = Event = {}));
var Subclockflags;
(function (Subclockflags) {
    /**
     * If set, treat the timestamp provided in subscription_clock::timeout as an
     * absolute timestamp of clock subscription_clock::id. If clear, treat the
     * timestamp provided in subscription_clock::timeout relative to the current
     * time value of clock subscription_clock::id.
     */
    Subclockflags.subscription_clock_abstime = 1 << 0;
})(Subclockflags || (exports.Subclockflags = Subclockflags = {}));
var Subscription_clock;
(function (Subscription_clock) {
    Subscription_clock.size = 32;
    Subscription_clock.alignment = 8;
    const offsets = {
        id: 0,
        timeout: 8,
        precision: 16,
        flags: 24
    };
    function create(memory, ptr) {
        return {
            get id() { return memory.getUint32(ptr + offsets.id, true); },
            get timeout() { return memory.getBigUint64(ptr + offsets.timeout, true); },
            get precision() { return memory.getBigUint64(ptr + offsets.precision, true); },
            get flags() { return memory.getUint16(ptr + offsets.flags, true); }
        };
    }
    Subscription_clock.create = create;
})(Subscription_clock || (exports.Subscription_clock = Subscription_clock = {}));
var Subscription_fd_readwrite;
(function (Subscription_fd_readwrite) {
    Subscription_fd_readwrite.size = 4;
    Subscription_fd_readwrite.alignment = 4;
    const offsets = {
        file_descriptor: 0
    };
    function create(memory, ptr) {
        return {
            get file_descriptor() { return memory.getUint32(ptr + offsets.file_descriptor, true); }
        };
    }
    Subscription_fd_readwrite.create = create;
})(Subscription_fd_readwrite || (exports.Subscription_fd_readwrite = Subscription_fd_readwrite = {}));
var Subscription_u;
(function (Subscription_u) {
    Subscription_u.size = 40;
    Subscription_u.alignment = 8;
    Subscription_u.tag_size = 1;
    // The first byte is the tag to decide whether we have a clock, read or
    // write poll. So the actual offset of the data struct starts at 8 since
    // we have an alignment of 8.
    const offsets = {
        type: 0,
        clock: 8,
        fd_read: 8,
        fd_write: 8
    };
    function create(memory, ptr) {
        return {
            get type() { return memory.getUint8(ptr + offsets.type); },
            get clock() {
                if (memory.getUint8(ptr + offsets.type) !== Eventtype.clock) {
                    throw new WasiError(Errno.inval);
                }
                return Subscription_clock.create(memory, ptr + offsets.clock);
            },
            get fd_read() {
                if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_read) {
                    throw new WasiError(Errno.inval);
                }
                return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_read);
            },
            get fd_write() {
                if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_write) {
                    throw new WasiError(Errno.inval);
                }
                return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_write);
            }
        };
    }
    Subscription_u.create = create;
})(Subscription_u || (exports.Subscription_u = Subscription_u = {}));
var Subscription;
(function (Subscription) {
    Subscription.size = 48;
    Subscription.alignment = 8;
    const offsets = {
        userdata: 0,
        u: 8,
    };
    function create(memory, ptr) {
        return {
            get userdata() { return memory.getBigUint64(ptr + offsets.userdata, true); },
            get u() { return Subscription_u.create(memory, ptr + offsets.u); }
        };
    }
    Subscription.create = create;
})(Subscription || (exports.Subscription = Subscription = {}));
(function (Subscription) {
    Subscription.$ptr = wasiMeta_1.Ptr.$param;
    function createTransfer(length) {
        return wasiMeta_1.Bytes.createTransfer(length * Subscription.size, wasiMeta_1.MemoryTransferDirection.param);
    }
    Subscription.createTransfer = createTransfer;
})(Subscription || (exports.Subscription = Subscription = {}));
/**
 * Flags provided to sock_recv.
 */
var Riflags;
(function (Riflags) {
    /**
     * Returns the message without removing it from the socket's receive queue.
     */
    Riflags.recv_peek = 1 << 0;
    /**
     * On byte-stream sockets, block until the full amount of data can be returned.
     */
    Riflags.recv_waitall = 1 << 1;
})(Riflags || (exports.Riflags = Riflags = {}));
var Roflags;
(function (Roflags) {
    /**
     * Returned by sock_recv: Message data has been truncated.
     */
    Roflags.recv_data_truncated = 1 << 0;
})(Roflags || (exports.Roflags = Roflags = {}));
var Sdflags;
(function (Sdflags) {
    /**
     * Disables further receive operations.
     */
    Sdflags.rd = 1 << 0;
    /**
     * Disables further send operations.
     */
    Sdflags.wr = 1 << 1;
    function toString(value) {
        const parts = [];
        if (value & Sdflags.rd) {
            parts.push('rd');
        }
        if (value & Sdflags.wr) {
            parts.push('wr');
        }
        return parts.join(' | ');
    }
    Sdflags.toString = toString;
})(Sdflags || (exports.Sdflags = Sdflags = {}));
(function (Sdflags) {
    Sdflags.$param = wasiMeta_1.U8.$param;
})(Sdflags || (exports.Sdflags = Sdflags = {}));
var WasiPath;
(function (WasiPath) {
    WasiPath.$ptr = wasiMeta_1.Ptr.$param;
    WasiPath.$len = wasiMeta_1.Size.$param;
    function createTransfer(path_len, direction) {
        return wasiMeta_1.Bytes.createTransfer(path_len, direction);
    }
    WasiPath.createTransfer = createTransfer;
})(WasiPath || (exports.WasiPath = WasiPath = {}));
var args_sizes_get;
(function (args_sizes_get) {
    args_sizes_get.name = 'args_sizes_get';
    args_sizes_get.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.U32.$ptr, wasiMeta_1.U32.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.U32.$transfer, wasiMeta_1.U32.$transfer]);
    function transfers() {
        return _transfers;
    }
    args_sizes_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(args_sizes_get);
})(args_sizes_get || (exports.args_sizes_get = args_sizes_get = {}));
var args_get;
(function (args_get) {
    args_get.name = 'args_get';
    args_get.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.Ptr.$param, wasiMeta_1.Ptr.$param]);
    function transfers(_memory, argvCount, argvBufSize) {
        return {
            size: argvCount * wasiMeta_1.Ptr.size + argvBufSize,
            copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
                // On the call side we only need to fill in the arguments;
                const transfer_argv_ptr = 0;
                const transfer_argvBuf_ptr = 0 + argvCount * wasiMeta_1.Ptr.size;
                const paramView = new DataView(paramBuffer);
                // In the transfer memory the result is written at index 0
                paramView.setUint32(paramIndex, transfer_argv_ptr, true);
                paramView.setUint32(paramIndex + wasiMeta_1.Ptr.size, transfer_argvBuf_ptr, true);
                return {
                    copy() {
                        // Copy the pointers back and adjust their offsets.
                        const wasm_argv_ptr = args[0];
                        const wasm_argvBuf_ptr = args[1];
                        const diff = wasm_argvBuf_ptr - transfer_argvBuf_ptr;
                        const wasm_argv_array = new PointerArray(new DataView(wasmMemory), wasm_argv_ptr, argvCount);
                        const transfer_argv_array = new PointerArray(new DataView(transferMemory), transfer_argv_ptr, argvCount);
                        for (let i = 0; i < argvCount; i++) {
                            wasm_argv_array.set(i, transfer_argv_array.get(i) + diff);
                        }
                        // Copy the actual strings
                        new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_argvBuf_ptr, argvBufSize), wasm_argvBuf_ptr);
                    },
                };
            },
        };
    }
    args_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(args_get);
})(args_get || (exports.args_get = args_get = {}));
var clock_res_get;
(function (clock_res_get) {
    clock_res_get.name = 'clock_res_get';
    clock_res_get.signature = wasiMeta_1.WasiFunctionSignature.create([Clockid.$param, Timestamp.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Timestamp.$transfer]);
    function transfers() {
        return _transfers;
    }
    clock_res_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(clock_res_get);
})(clock_res_get || (exports.clock_res_get = clock_res_get = {}));
var clock_time_get;
(function (clock_time_get) {
    clock_time_get.name = 'clock_time_get';
    clock_time_get.signature = wasiMeta_1.WasiFunctionSignature.create([Clockid.$param, Timestamp.$param, Timestamp.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Timestamp.$transfer]);
    function transfers() {
        return _transfers;
    }
    clock_time_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(clock_time_get);
})(clock_time_get || (exports.clock_time_get = clock_time_get = {}));
var environ_sizes_get;
(function (environ_sizes_get) {
    environ_sizes_get.name = 'environ_sizes_get';
    environ_sizes_get.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.U32.$ptr, wasiMeta_1.U32.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.U32.$transfer, wasiMeta_1.U32.$transfer]);
    function transfers() {
        return _transfers;
    }
    environ_sizes_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(environ_sizes_get);
})(environ_sizes_get || (exports.environ_sizes_get = environ_sizes_get = {}));
var environ_get;
(function (environ_get) {
    environ_get.name = 'environ_get';
    environ_get.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.Ptr.$param, wasiMeta_1.Ptr.$param]);
    function transfers(_memory, argvCount, argvBufSize) {
        return {
            size: argvCount * wasiMeta_1.Ptr.size + argvBufSize,
            copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
                // On the call side we only need to fill in the arguments;
                const transfer_environ_ptr = 0;
                const transfer_environBuf_ptr = 0 + argvCount * wasiMeta_1.Ptr.size;
                const paramView = new DataView(paramBuffer);
                // In the transfer memory the result is written at index 0
                paramView.setUint32(paramIndex, transfer_environ_ptr, true);
                paramView.setUint32(paramIndex + wasiMeta_1.Ptr.size, transfer_environBuf_ptr, true);
                return {
                    copy() {
                        // Copy the pointers back and adjust their offsets.
                        const wasm_environ_ptr = args[0];
                        const wasm_environBuf_ptr = args[1];
                        const diff = wasm_environBuf_ptr - transfer_environBuf_ptr;
                        const wasm_environ_array = new PointerArray(new DataView(wasmMemory), wasm_environ_ptr, argvCount);
                        const transfer_environ_array = new PointerArray(new DataView(transferMemory), transfer_environ_ptr, argvCount);
                        for (let i = 0; i < argvCount; i++) {
                            wasm_environ_array.set(i, transfer_environ_array.get(i) + diff);
                        }
                        // Copy the actual strings
                        new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_environBuf_ptr, argvBufSize), wasm_environBuf_ptr);
                    },
                };
            },
        };
    }
    environ_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(environ_get);
})(environ_get || (exports.environ_get = environ_get = {}));
var fd_advise;
(function (fd_advise) {
    fd_advise.name = 'fd_advise';
    fd_advise.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param, Advise.$param]);
    wasiMeta_1.WasiFunctions.add(fd_advise);
})(fd_advise || (exports.fd_advise = fd_advise = {}));
var fd_allocate;
(function (fd_allocate) {
    fd_allocate.name = 'fd_allocate';
    fd_allocate.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param]);
    wasiMeta_1.WasiFunctions.add(fd_allocate);
})(fd_allocate || (exports.fd_allocate = fd_allocate = {}));
var fd_close;
(function (fd_close) {
    fd_close.name = 'fd_close';
    fd_close.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param]);
    wasiMeta_1.WasiFunctions.add(fd_close);
})(fd_close || (exports.fd_close = fd_close = {}));
var fd_datasync;
(function (fd_datasync) {
    fd_datasync.name = 'fd_datasync';
    fd_datasync.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param]);
    wasiMeta_1.WasiFunctions.add(fd_datasync);
})(fd_datasync || (exports.fd_datasync = fd_datasync = {}));
var fd_fdstat_get;
(function (fd_fdstat_get) {
    fd_fdstat_get.name = 'fd_fdstat_get';
    fd_fdstat_get.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Fdstat.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Fdstat.$transfer]);
    function transfers() {
        return _transfers;
    }
    fd_fdstat_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_fdstat_get);
})(fd_fdstat_get || (exports.fd_fdstat_get = fd_fdstat_get = {}));
var fd_fdstat_set_flags;
(function (fd_fdstat_set_flags) {
    fd_fdstat_set_flags.name = 'fd_fdstat_set_flags';
    fd_fdstat_set_flags.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Fdflags.$param]);
    wasiMeta_1.WasiFunctions.add(fd_fdstat_set_flags);
})(fd_fdstat_set_flags || (exports.fd_fdstat_set_flags = fd_fdstat_set_flags = {}));
var fd_filestat_get;
(function (fd_filestat_get) {
    fd_filestat_get.name = 'fd_filestat_get';
    fd_filestat_get.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Filestat.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Filestat.$transfer]);
    function transfers() {
        return _transfers;
    }
    fd_filestat_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_filestat_get);
})(fd_filestat_get || (exports.fd_filestat_get = fd_filestat_get = {}));
var fd_filestat_set_size;
(function (fd_filestat_set_size) {
    fd_filestat_set_size.name = 'fd_filestat_set_size';
    fd_filestat_set_size.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Filesize.$param]);
    wasiMeta_1.WasiFunctions.add(fd_filestat_set_size);
})(fd_filestat_set_size || (exports.fd_filestat_set_size = fd_filestat_set_size = {}));
var fd_filestat_set_times;
(function (fd_filestat_set_times) {
    fd_filestat_set_times.name = 'fd_filestat_set_times';
    fd_filestat_set_times.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
    wasiMeta_1.WasiFunctions.add(fd_filestat_set_times);
})(fd_filestat_set_times || (exports.fd_filestat_set_times = fd_filestat_set_times = {}));
var fd_pread;
(function (fd_pread) {
    fd_pread.name = 'fd_pread';
    fd_pread.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, wasiMeta_1.U32.$param, Filesize.$param, wasiMeta_1.U32.$ptr]);
    function transfers(memory, iovs_ptr, iovs_len) {
        return wasiMeta_1.ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), wasiMeta_1.U32.$transfer]);
    }
    fd_pread.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_pread);
})(fd_pread || (exports.fd_pread = fd_pread = {}));
var fd_prestat_get;
(function (fd_prestat_get) {
    fd_prestat_get.name = 'fd_prestat_get';
    fd_prestat_get.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Prestat.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Prestat.$transfer]);
    function transfers() {
        return _transfers;
    }
    fd_prestat_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_prestat_get);
})(fd_prestat_get || (exports.fd_prestat_get = fd_prestat_get = {}));
var fd_prestat_dir_name;
(function (fd_prestat_dir_name) {
    fd_prestat_dir_name.name = 'fd_prestat_dir_name';
    fd_prestat_dir_name.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _pathPtr, pathLen) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, wasiMeta_1.MemoryTransferDirection.result)]);
    }
    fd_prestat_dir_name.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_prestat_dir_name);
})(fd_prestat_dir_name || (exports.fd_prestat_dir_name = fd_prestat_dir_name = {}));
var fd_pwrite;
(function (fd_pwrite) {
    fd_pwrite.name = 'fd_pwrite';
    fd_pwrite.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, wasiMeta_1.U32.$param, Filesize.$param, wasiMeta_1.U32.$ptr]);
    function transfers(memory, ciovs_ptr, ciovs_len) {
        return wasiMeta_1.ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), wasiMeta_1.U32.$transfer]);
    }
    fd_pwrite.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_pwrite);
})(fd_pwrite || (exports.fd_pwrite = fd_pwrite = {}));
var fd_read;
(function (fd_read) {
    fd_read.name = 'fd_read';
    fd_read.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, wasiMeta_1.U32.$param, wasiMeta_1.U32.$ptr]);
    function transfers(memory, iovs_ptr, iovs_len) {
        return wasiMeta_1.ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), wasiMeta_1.U32.$transfer]);
    }
    fd_read.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_read);
})(fd_read || (exports.fd_read = fd_read = {}));
var fd_readdir;
(function (fd_readdir) {
    fd_readdir.name = 'fd_readdir';
    fd_readdir.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Dirent.$ptr, wasiMeta_1.Size.$param, Dircookie.$param, wasiMeta_1.U32.$ptr]);
    function transfers(_memory, _buf_ptr, buf_len) {
        return wasiMeta_1.ArgumentsTransfer.create([Dirent.createTransfer(buf_len), wasiMeta_1.U32.$transfer]);
    }
    fd_readdir.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_readdir);
})(fd_readdir || (exports.fd_readdir = fd_readdir = {}));
var fd_renumber;
(function (fd_renumber) {
    fd_renumber.name = 'fd_renumber';
    fd_renumber.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Fd.$param]);
    wasiMeta_1.WasiFunctions.add(fd_renumber);
})(fd_renumber || (exports.fd_renumber = fd_renumber = {}));
var fd_seek;
(function (fd_seek) {
    fd_seek.name = 'fd_seek';
    fd_seek.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Filedelta.$param, Whence.$param, wasiMeta_1.U64.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.U64.$transfer]);
    function transfers() {
        return _transfers;
    }
    fd_seek.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_seek);
})(fd_seek || (exports.fd_seek = fd_seek = {}));
var fd_sync;
(function (fd_sync) {
    fd_sync.name = 'fd_sync';
    fd_sync.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param]);
    wasiMeta_1.WasiFunctions.add(fd_sync);
})(fd_sync || (exports.fd_sync = fd_sync = {}));
var fd_tell;
(function (fd_tell) {
    fd_tell.name = 'fd_tell';
    fd_tell.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, wasiMeta_1.U64.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.U64.$transfer]);
    function transfers() {
        return _transfers;
    }
    fd_tell.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_tell);
})(fd_tell || (exports.fd_tell = fd_tell = {}));
var fd_write;
(function (fd_write) {
    fd_write.name = 'fd_write';
    fd_write.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, wasiMeta_1.U32.$param, wasiMeta_1.U32.$ptr]);
    function transfers(memory, ciovs_ptr, ciovs_len) {
        return wasiMeta_1.ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), wasiMeta_1.U32.$transfer]);
    }
    fd_write.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(fd_write);
})(fd_write || (exports.fd_write = fd_write = {}));
var path_create_directory;
(function (path_create_directory) {
    path_create_directory.name = 'path_create_directory';
    path_create_directory.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _path_ptr, path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_create_directory.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_create_directory);
})(path_create_directory || (exports.path_create_directory = path_create_directory = {}));
var path_filestat_get;
(function (path_filestat_get) {
    path_filestat_get.name = 'path_filestat_get';
    path_filestat_get.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Filestat.$ptr]);
    function transfers(_memory, _path_ptr, path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param), Filestat.$transfer]);
    }
    path_filestat_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_filestat_get);
})(path_filestat_get || (exports.path_filestat_get = path_filestat_get = {}));
var path_filestat_set_times;
(function (path_filestat_set_times) {
    path_filestat_set_times.name = 'path_filestat_set_times';
    path_filestat_set_times.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
    function transfers(_memory, _path_ptr, path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_filestat_set_times.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_filestat_set_times);
})(path_filestat_set_times || (exports.path_filestat_set_times = path_filestat_set_times = {}));
var path_link;
(function (path_link) {
    path_link.name = 'path_link';
    path_link.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, wasiMeta_1.MemoryTransferDirection.param), WasiPath.createTransfer(new_path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_link.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_link);
})(path_link || (exports.path_link = path_link = {}));
var path_open;
(function (path_open) {
    path_open.name = 'path_open';
    path_open.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Oflags.$param, Rights.$param, Rights.$param, Fdflags.$param, Fd.$ptr]);
    function transfers(_memory, _path, pathLen) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, wasiMeta_1.MemoryTransferDirection.param), Fd.$transfer]);
    }
    path_open.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_open);
})(path_open || (exports.path_open = path_open = {}));
var path_readlink;
(function (path_readlink) {
    path_readlink.name = 'path_readlink';
    path_readlink.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, wasiMeta_1.Bytes.$ptr, wasiMeta_1.Size.$param, wasiMeta_1.U32.$ptr]);
    function transfers(_memory, _path_ptr, path_len, _buf, buf_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param), wasiMeta_1.Bytes.createTransfer(buf_len, wasiMeta_1.MemoryTransferDirection.result), wasiMeta_1.U32.$transfer]);
    }
    path_readlink.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_readlink);
})(path_readlink || (exports.path_readlink = path_readlink = {}));
var path_remove_directory;
(function (path_remove_directory) {
    path_remove_directory.name = 'path_remove_directory';
    path_remove_directory.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _path_ptr, path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_remove_directory.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_remove_directory);
})(path_remove_directory || (exports.path_remove_directory = path_remove_directory = {}));
var path_rename;
(function (path_rename) {
    path_rename.name = 'path_rename';
    path_rename.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, wasiMeta_1.MemoryTransferDirection.param), WasiPath.createTransfer(new_path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_rename.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_rename);
})(path_rename || (exports.path_rename = path_rename = {}));
var path_symlink;
(function (path_symlink) {
    path_symlink.name = 'path_symlink';
    path_symlink.signature = wasiMeta_1.WasiFunctionSignature.create([WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, wasiMeta_1.MemoryTransferDirection.param), WasiPath.createTransfer(new_path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_symlink.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_symlink);
})(path_symlink || (exports.path_symlink = path_symlink = {}));
var path_unlink_file;
(function (path_unlink_file) {
    path_unlink_file.name = 'path_unlink_file';
    path_unlink_file.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
    function transfers(_memory, _path_ptr, path_len) {
        return wasiMeta_1.ArgumentsTransfer.create([WasiPath.createTransfer(path_len, wasiMeta_1.MemoryTransferDirection.param)]);
    }
    path_unlink_file.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(path_unlink_file);
})(path_unlink_file || (exports.path_unlink_file = path_unlink_file = {}));
var poll_oneoff;
(function (poll_oneoff) {
    poll_oneoff.name = 'poll_oneoff';
    poll_oneoff.signature = wasiMeta_1.WasiFunctionSignature.create([Subscription.$ptr, Event.$ptr, wasiMeta_1.Size.$param, wasiMeta_1.U32.$ptr]);
    function transfers(_memory, _input, _output, subscriptions) {
        return wasiMeta_1.ArgumentsTransfer.create([Subscription.createTransfer(subscriptions), Event.createTransfer(subscriptions), wasiMeta_1.U32.$transfer]);
    }
    poll_oneoff.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(poll_oneoff);
})(poll_oneoff || (exports.poll_oneoff = poll_oneoff = {}));
var proc_exit;
(function (proc_exit) {
    proc_exit.name = 'proc_exit';
    proc_exit.signature = wasiMeta_1.WasiFunctionSignature.create([Exitcode.$param]);
    wasiMeta_1.WasiFunctions.add(proc_exit);
})(proc_exit || (exports.proc_exit = proc_exit = {}));
var sched_yield;
(function (sched_yield) {
    sched_yield.name = 'sched_yield';
    sched_yield.signature = wasiMeta_1.WasiFunctionSignature.create([]);
    wasiMeta_1.WasiFunctions.add(sched_yield);
})(sched_yield || (exports.sched_yield = sched_yield = {}));
var random_get;
(function (random_get) {
    random_get.name = 'random_get';
    random_get.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.Byte.$ptr, wasiMeta_1.Size.$param]);
    function transfers(_memory, _buf, buf_len) {
        return wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.Bytes.createTransfer(buf_len, wasiMeta_1.MemoryTransferDirection.result)]);
    }
    random_get.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(random_get);
})(random_get || (exports.random_get = random_get = {}));
var sock_accept;
(function (sock_accept) {
    sock_accept.name = 'sock_accept';
    sock_accept.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Fdflags.$param, Fd.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([Fd.$transfer]);
    function transfers() {
        return _transfers;
    }
    sock_accept.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(sock_accept);
})(sock_accept || (exports.sock_accept = sock_accept = {}));
var sock_shutdown;
(function (sock_shutdown) {
    sock_shutdown.name = 'sock_shutdown';
    sock_shutdown.signature = wasiMeta_1.WasiFunctionSignature.create([Fd.$param, Sdflags.$param]);
    wasiMeta_1.WasiFunctions.add(sock_shutdown);
})(sock_shutdown || (exports.sock_shutdown = sock_shutdown = {}));
var thread_spawn;
(function (thread_spawn) {
    thread_spawn.name = 'thread-spawn';
    thread_spawn.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.U32.$ptr]);
    const _transfers = wasiMeta_1.ArgumentsTransfer.create([wasiMeta_1.U32.$transfer]);
    function transfers() {
        return _transfers;
    }
    thread_spawn.transfers = transfers;
    wasiMeta_1.WasiFunctions.add(thread_spawn);
})(thread_spawn || (exports.thread_spawn = thread_spawn = {}));
var thread_exit;
(function (thread_exit) {
    thread_exit.name = 'thread_exit';
    thread_exit.signature = wasiMeta_1.WasiFunctionSignature.create([wasiMeta_1.U32.$param]);
    wasiMeta_1.WasiFunctions.add(thread_exit);
})(thread_exit || (exports.thread_exit = thread_exit = {}));
//# sourceMappingURL=wasi.js.map