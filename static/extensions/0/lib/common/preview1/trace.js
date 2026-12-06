"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TraceMessage = exports.Memory = void 0;
const ral_1 = __importDefault(require("../ral"));
const wasi_1 = require("./wasi");
class Memory {
    raw;
    dataView;
    decoder;
    constructor(raw) {
        this.raw = raw;
        this.dataView = new DataView(this.raw);
        this.decoder = (0, ral_1.default)().TextDecoder.create();
    }
    readUint32(ptr) {
        return this.dataView.getUint32(ptr, true);
    }
    readUint32Array(ptr, size) {
        const view = this.dataView;
        return {
            get $ptr() { return ptr; },
            get size() { return size; },
            get(index) { return view.getUint32(ptr + index * Uint32Array.BYTES_PER_ELEMENT, true); },
            set(index, value) { view.setUint32(ptr + index * Uint32Array.BYTES_PER_ELEMENT, value, true); }
        };
    }
    readUint64(ptr) {
        return this.dataView.getBigUint64(ptr, true);
    }
    readStruct(ptr, info) {
        return info.create(this.dataView, ptr);
    }
    readString(ptr, len = -1) {
        const length = len === -1 ? this.getStringLength(ptr) : len;
        if (length === -1) {
            throw new Error(`No null terminate character found`);
        }
        return this.decoder.decode((new Uint8Array(this.raw, ptr, length)).slice(0));
    }
    readBytes(ptr, length) {
        return new Uint8Array(this.raw, ptr, length);
    }
    getStringLength(start) {
        const bytes = new Uint8Array(this.raw);
        let index = start;
        while (index < bytes.byteLength) {
            if (bytes[index] === 0) {
                return index - start;
            }
            index++;
        }
        return -1;
    }
}
exports.Memory = Memory;
var TraceMessage;
(function (TraceMessage) {
    function create() {
        let argvCount = 0;
        let argvBufSize = 0;
        let environCount = 0;
        let environBufSize = 0;
        const preStats = new Map();
        const fileDescriptors = new Map();
        function getFileDescriptorPath(fd) {
            switch (fd) {
                case 0: return 'stdin';
                case 1: return 'stdout';
                case 2: return 'stderr';
                default: return fileDescriptors.get(fd) || `fd: ${fd}`;
            }
        }
        return {
            args_sizes_get: (_memory, result, argvCount_ptr, argvBufSize_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    argvCount = memory.readUint32(argvCount_ptr);
                    argvBufSize = memory.readUint32(argvBufSize_ptr);
                    return `args_sizes_get() => [count: ${argvCount}, bufSize: ${argvBufSize}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `args_sizes_get() => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            args_get: (_memory, result, argv_ptr, _argvBuf_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const argv = memory.readUint32Array(argv_ptr, argvCount);
                    const buffer = [`args_get() => [result: ${wasi_1.Errno.toString(result)}]`];
                    for (let i = 0; i < argvCount; i++) {
                        const valueStartOffset = argv.get(i);
                        const arg = memory.readString(valueStartOffset);
                        buffer.push(`\t${i}: ${arg}`);
                    }
                    return buffer.join('\n');
                }
                else {
                    return `args_get() => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            environ_sizes_get: (_memory, result, environCount_ptr, environBufSize_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    environCount = memory.readUint32(environCount_ptr);
                    environBufSize = memory.readUint32(environBufSize_ptr);
                    return `environ_sizes_get() => [envCount: ${environCount}, envBufSize: ${environBufSize}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `environ_sizes_get() => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            environ_get: (_memory, result, environ_ptr, _environBuf_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const environ = memory.readUint32Array(environ_ptr, environCount);
                    const buffer = [`environ_get() => [result: ${wasi_1.Errno.toString(result)}]`];
                    for (let i = 0; i < environCount; i++) {
                        const valueStartOffset = environ.get(i);
                        const env = memory.readString(valueStartOffset);
                        buffer.push(`\t${i}: ${env}`);
                    }
                    return buffer.join('\n');
                }
                else {
                    return `environ_get() => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_prestat_get: (_memory, result, fd, bufPtr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const prestat = memory.readStruct(bufPtr, wasi_1.Prestat);
                    return `fd_prestat_get(fd: ${fd}) => [prestat: ${JSON.stringify(prestat, undefined, 0)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_prestat_get(fd: ${fd}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_prestat_dir_name: (_memory, result, fd, pathPtr, pathLen) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const path = memory.readString(pathPtr, pathLen);
                    preStats.set(fd, path);
                    fileDescriptors.set(fd, path);
                    return `fd_prestat_dir_name(fd: ${fd}) => [path: ${path}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_prestat_dir_name(fd: ${fd}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            clock_res_get: (_memory, result, id, timestamp_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `clock_res_get(id: ${wasi_1.Clockid.toString(id)}) => [timestamp: ${memory.readUint64(timestamp_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `clock_res_get(id: ${wasi_1.Clockid.toString(id)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            clock_time_get: (_memory, result, id, precision, timestamp_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `clock_time_get(id: ${wasi_1.Clockid.toString(id)}, precision: ${precision}) => [timestamp: ${memory.readUint64(timestamp_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `clock_time_get(id: ${wasi_1.Clockid.toString(id)}, precision: ${precision}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_advise: (_memory, result, fd, offset, length, advise) => {
                return `fd_advise(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}, length: ${length}, advise: ${wasi_1.Advise.toString(advise)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_allocate: (_memory, result, fd, offset, len) => {
                return `fd_allocate(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}, len: ${len}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_close: (_memory, result, fd) => {
                const message = `fd_close(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                fileDescriptors.delete(fd);
                return message;
            },
            fd_datasync: (_memory, result, fd) => {
                return `fd_datasync(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_fdstat_get: (_memory, result, fd, fdstat_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const fdstat = memory.readStruct(fdstat_ptr, wasi_1.Fdstat);
                    return `fd_fdstat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [fdstat: ${wasi_1.Filetype.toString(fdstat.fs_filetype)}}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_fdstat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_fdstat_set_flags: (_memory, result, fd, fdflags) => {
                return `fd_fdstat_set_flags(fd: ${fd} => ${getFileDescriptorPath(fd)}, fdflags: ${wasi_1.Fdflags.toString(fdflags)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_filestat_get: (_memory, result, fd, filestat_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    const filestat = memory.readStruct(filestat_ptr, wasi_1.Filestat);
                    return `fd_filestat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [filestat: ${wasi_1.Filetype.toString(filestat.filetype)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_filestat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_filestat_set_size: (_memory, result, fd, size) => {
                return `fd_filestat_set_size(fd: ${fd} => ${getFileDescriptorPath(fd)}, size: ${size}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_filestat_set_times: (_memory, result, fd, atim, mtim, fst_flags) => {
                return `fd_filestat_set_times(fd: ${fd} => ${getFileDescriptorPath(fd)}, atim: ${atim}, mtim: ${mtim}, fst_flags: ${wasi_1.Fstflags.toString(fst_flags)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_pread: (_memory, result, fd, _iovs_ptr, _iovs_len, offset, bytesRead_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_pread(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}) => [bytesRead: ${memory.readUint32(bytesRead_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_pread(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_pwrite: (_memory, result, fd, _ciovs_ptr, _ciovs_len, offset, bytesWritten_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_pwrite(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}) => [bytesWritten: ${memory.readUint32(bytesWritten_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_pwrite(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_read: (_memory, result, fd, _iovs_ptr, _iovs_len, bytesRead_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_read(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [bytesRead: ${memory.readUint32(bytesRead_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_read(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_readdir: (_memory, result, fd, _buf_ptr, _buf_len, cookie, buf_used_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_readdir(fd: ${fd} => ${getFileDescriptorPath(fd)}, cookie: ${cookie}) => [buf_used: ${memory.readUint32(buf_used_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_readdir(fd: ${fd} => ${getFileDescriptorPath(fd)}, cookie: ${cookie}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_seek: (_memory, result, fd, offset, whence, new_offset_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_seek(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}, whence: ${wasi_1.Whence.toString(whence)}) => [new_offset: ${memory.readUint64(new_offset_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_seek(fd: ${fd} => ${getFileDescriptorPath(fd)}, offset: ${offset}, whence: ${wasi_1.Whence.toString(whence)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_renumber: (_memory, result, fd, to) => {
                const message = `fd_renumber(fd: ${fd} => ${getFileDescriptorPath(fd)}, to: ${to}) => [result: ${wasi_1.Errno.toString(result)}]`;
                if (result === wasi_1.Errno.success) {
                    fileDescriptors.set(to, fileDescriptors.get(fd));
                    fileDescriptors.delete(fd);
                }
                return message;
            },
            fd_sync: (_memory, result, fd) => {
                return `fd_sync(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            fd_tell: (_memory, result, fd, offset_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_tell(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [offset: ${memory.readUint64(offset_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_tell(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            fd_write: (_memory, result, fd, _ciovs_ptr, _ciovs_len, bytesWritten_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `fd_write(fd: ${fd} => ${getFileDescriptorPath(fd)}) => [bytesWritten: ${memory.readUint32(bytesWritten_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `fd_write(fd: ${fd} => ${fd === 1 || fd === 2 ? fd : fileDescriptors.get(fd)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            path_create_directory: (_memory, result, fd, path_ptr, path_len) => {
                const memory = new Memory(_memory);
                return `path_create_directory(fd: ${fd} => ${getFileDescriptorPath(fd)}, path: ${memory.readString(path_ptr, path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_filestat_get: (_memory, result, fd, flags, path_ptr, path_len, filestat_ptr) => {
                const memory = new Memory(_memory);
                if (result === wasi_1.Errno.success) {
                    const filestat = memory.readStruct(filestat_ptr, wasi_1.Filestat);
                    return `path_filestat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}, flags: ${wasi_1.Lookupflags.toString(flags)} path: ${memory.readString(path_ptr, path_len)}) => [filestat: ${wasi_1.Filetype.toString(filestat.filetype)} result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `path_filestat_get(fd: ${fd} => ${getFileDescriptorPath(fd)}, flags: ${wasi_1.Lookupflags.toString(flags)} path: ${memory.readString(path_ptr, path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            path_filestat_set_times: (_memory, result, fd, flags, path_ptr, path_len, atim, mtim, fst_flags) => {
                const memory = new Memory(_memory);
                return `path_filestat_set_times(fd: ${fd} => ${getFileDescriptorPath(fd)}, flags: ${wasi_1.Lookupflags.toString(flags)} path: ${memory.readString(path_ptr, path_len)}, atim: ${atim}, mtim: ${mtim}, fst_flags: ${wasi_1.Fstflags.toString(fst_flags)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_link: (_memory, result, old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                const memory = new Memory(_memory);
                return `path_link(old_fd: ${old_fd} => ${fileDescriptors.get(old_fd)}, old_flags: ${wasi_1.Lookupflags.toString(old_flags)}, old_path: ${memory.readString(old_path_ptr, old_path_len)}, new_fd: ${new_fd} => ${fileDescriptors.get(new_fd)}, new_path: ${memory.readString(new_path_ptr, new_path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_open: (_memory, result, fd, dirflags, path_ptr, path_len, oflags, _fs_rights_base, _fs_rights_inheriting, fdflags, fd_ptr) => {
                const memory = new Memory(_memory);
                const path = memory.readString(path_ptr, path_len);
                if (result === wasi_1.Errno.success) {
                    const resultFd = memory.readUint32(fd_ptr);
                    const message = `path_open(fd: ${fd} => ${getFileDescriptorPath(fd)}, dirflags: ${wasi_1.Lookupflags.toString(dirflags)}, path: ${path}, oflags: ${wasi_1.Oflags.toString(oflags)}, fdflags: ${wasi_1.Fdflags.toString(fdflags)}) => [fd: ${resultFd}, result: ${wasi_1.Errno.toString(result)}]`;
                    if (result === wasi_1.Errno.success) {
                        const parentPath = fileDescriptors.get(fd);
                        fileDescriptors.set(resultFd, parentPath !== undefined ? (0, ral_1.default)().path.join(parentPath, path) : path);
                    }
                    return message;
                }
                else {
                    return `path_open(fd: ${fd} => ${getFileDescriptorPath(fd)}, dirflags: ${wasi_1.Lookupflags.toString(dirflags)}, path: ${path}, oflags: ${wasi_1.Oflags.toString(oflags)}, fdflags: ${wasi_1.Fdflags.toString(fdflags)}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            path_readlink: (_memory, result, fd, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr) => {
                const memory = new Memory(_memory);
                if (result === wasi_1.Errno.success) {
                    const resultSize = memory.readUint32(result_size_ptr);
                    return `path_readlink(fd: ${fd} => ${getFileDescriptorPath(fd)}, path: ${memory.readString(path_ptr, path_len)}, buf_len: ${buf_len}) => [target: ${memory.readString(buf_ptr, resultSize)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `path_readlink(fd: ${fd} => ${getFileDescriptorPath(fd)}, path: ${memory.readString(path_ptr, path_len)}, buf_len: ${buf_len}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            path_remove_directory: (_memory, result, fd, path_ptr, path_len) => {
                const memory = new Memory(_memory);
                return `path_remove_directory(fd: ${fd} => ${getFileDescriptorPath(fd)}, path: ${memory.readString(path_ptr, path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_rename: (_memory, result, old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                const memory = new Memory(_memory);
                return `path_rename(old_fd: ${old_fd} => ${fileDescriptors.get(old_fd)}, old_path: ${memory.readString(old_path_ptr, old_path_len)}, new_fd: ${new_fd} => ${fileDescriptors.get(new_fd)}, new_path: ${memory.readString(new_path_ptr, new_path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_symlink: (_memory, result, old_path_ptr, old_path_len, fd, new_path_ptr, new_path_len) => {
                const memory = new Memory(_memory);
                return `path_symlink(old_path: ${memory.readString(old_path_ptr, old_path_len)}, fd: ${fd} => ${getFileDescriptorPath(fd)}, new_path: ${memory.readString(new_path_ptr, new_path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            path_unlink_file: (_memory, result, fd, path_ptr, path_len) => {
                const memory = new Memory(_memory);
                return `path_unlink_file(fd: ${fd} => ${getFileDescriptorPath(fd)}, path: ${memory.readString(path_ptr, path_len)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            poll_oneoff: (_memory, result, _input, _output, _subscriptions, _result_size_ptr) => {
                return `poll_oneoff(...) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            proc_exit: (_memory, result, rval) => {
                return `proc_exit(rval: ${rval}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            sched_yield: (_memory, result) => {
                return `sched_yield() => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            random_get: (_memory, result, _buf, _buf_len) => {
                return `random_get(...) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            sock_accept: (_memory, result, fd, flags, result_fd_ptr) => {
                if (result === wasi_1.Errno.success) {
                    const memory = new Memory(_memory);
                    return `sock_accept(fd: ${fd}}, flags: ${flags}) => [result_fd: ${memory.readUint32(result_fd_ptr)}, result: ${wasi_1.Errno.toString(result)}]`;
                }
                else {
                    return `sock_accept(fd: ${fd}}, flags: ${flags}) => [result: ${wasi_1.Errno.toString(result)}]`;
                }
            },
            sock_shutdown: (_memory, result, fd, sdflags) => {
                return `sock_shutdown(fd: ${fd}, sdflags: ${wasi_1.Sdflags.toString(sdflags)}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            thread_exit: (_memory, result, tid) => {
                return `thread_exit(tid: ${tid}) => [result: ${wasi_1.Errno.toString(result)}]`;
            },
            'thread-spawn': (_memory, result, _start_args_ptr) => {
                return `thread-spawn(...) => [result: ${wasi_1.Errno.toString(result)}]`;
            }
        };
    }
    TraceMessage.create = create;
})(TraceMessage || (exports.TraceMessage = TraceMessage = {}));
//# sourceMappingURL=trace.js.map