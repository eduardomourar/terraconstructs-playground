"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TraceWasiHost = exports.WasiHost = exports.HostConnection = void 0;
const connection_1 = require("./connection");
const trace_1 = require("./trace");
const wasi_1 = require("./wasi");
const wasiMeta_1 = require("./wasiMeta");
class HostConnection {
    timeout;
    constructor(timeout) {
        this.timeout = timeout;
    }
    call(func, args, wasmMemory, transfers) {
        const signature = func.signature;
        if (signature.params.length !== args.length) {
            throw new wasi_1.WasiError(wasi_1.Errno.inval);
        }
        const [paramBuffer, resultBuffer, reverseTransfer] = this.createCallArrays(func.name, signature, args, wasmMemory, transfers);
        const result = this.doCall(paramBuffer, resultBuffer);
        if (result !== wasi_1.Errno.success || resultBuffer === wasmMemory || reverseTransfer === undefined) {
            return result;
        }
        // Copy the results back into the WASM memory.
        const targetMemory = new Uint8Array(wasmMemory);
        if (wasiMeta_1.ReverseTransfer.isCustom(reverseTransfer)) {
            reverseTransfer.copy();
        }
        else if (wasiMeta_1.ReverseTransfer.isArguments(reverseTransfer)) {
            let reverseIndex = 0;
            for (let i = 0; i < args.length; i++) {
                const param = signature.params[i];
                if (param.kind !== wasiMeta_1.ParamKind.ptr) {
                    continue;
                }
                const reverse = reverseTransfer[reverseIndex++];
                if (reverse !== undefined) {
                    if (Array.isArray(reverse)) {
                        for (const single of reverse) {
                            targetMemory.set(new Uint8Array(resultBuffer, single.from, single.size), single.to);
                        }
                    }
                    else {
                        targetMemory.set(new Uint8Array(resultBuffer, reverse.from, reverse.size), reverse.to);
                    }
                }
            }
        }
        return result;
    }
    doCall(paramBuffer, resultBuffer) {
        const sync = new Int32Array(paramBuffer, connection_1.Offsets.lock_index, 1);
        Atomics.store(sync, 0, 0);
        this.postMessage([paramBuffer, resultBuffer]);
        // Wait for the answer
        const result = Atomics.wait(sync, 0, 0, this.timeout);
        switch (result) {
            case 'timed-out':
                return wasi_1.Errno.timedout;
            case 'not-equal':
                const value = Atomics.load(sync, 0);
                // If the value === 1 the service has already
                // provided the result. Otherwise we actually
                // don't know what happened :-(.
                if (value !== 1) {
                    return wasi_1.Errno.nosys;
                }
        }
        return new Uint16Array(paramBuffer, connection_1.Offsets.errno_index, 1)[0];
    }
    createCallArrays(name, signature, args, wasmMemory, transfer) {
        const paramBuffer = new SharedArrayBuffer(connection_1.Offsets.header_size + signature.memorySize);
        const paramView = new DataView(paramBuffer);
        paramView.setUint32(connection_1.Offsets.method_index, wasiMeta_1.WasiFunctions.getIndex(name), true);
        // The WASM memory is shared so we can share it with the kernel thread.
        // So no need to copy data into yet another shared array.
        if (wasmMemory instanceof SharedArrayBuffer) {
            let offset = connection_1.Offsets.header_size;
            for (let i = 0; i < args.length; i++) {
                const param = signature.params[i];
                param.write(paramView, offset, args[i]);
                offset += param.size;
            }
            return [paramBuffer, wasmMemory, []];
        }
        else {
            const resultBuffer = new SharedArrayBuffer(transfer?.size ?? 0);
            let reverse = undefined;
            let offset = connection_1.Offsets.header_size;
            let result_ptr = 0;
            if (wasiMeta_1.MemoryTransfer.isCustom(transfer)) {
                reverse = transfer.copy(wasmMemory, args, paramBuffer, offset, resultBuffer);
            }
            else if (wasiMeta_1.MemoryTransfer.isArguments(transfer)) {
                let transferIndex = 0;
                reverse = [];
                for (let i = 0; i < args.length; i++) {
                    const param = signature.params[i];
                    if (param.kind === wasiMeta_1.ParamKind.ptr) {
                        param.write(paramView, offset, result_ptr);
                        const transferItem = transfer?.items[transferIndex++];
                        if (transferItem === undefined) {
                            throw new wasi_1.WasiError(wasi_1.Errno.inval);
                        }
                        reverse.push(transferItem.copy(wasmMemory, args[i], resultBuffer, result_ptr));
                        result_ptr += transferItem.memorySize;
                    }
                    else {
                        param.write(paramView, offset, args[i]);
                    }
                    offset += param.size;
                }
            }
            else {
                // Only copy params
                for (let i = 0; i < args.length; i++) {
                    const param = signature.params[i];
                    param.write(paramView, offset, args[i]);
                    offset += param.size;
                }
            }
            return [paramBuffer, resultBuffer, reverse];
        }
    }
}
exports.HostConnection = HostConnection;
var WasiHost;
(function (WasiHost) {
    function create(connection) {
        let $instance;
        let $memory;
        const args_size = { count: 0, bufferSize: 0 };
        const environ_size = { count: 0, bufferSize: 0 };
        function memory() {
            if ($memory !== undefined) {
                return $memory.buffer;
            }
            if ($instance === undefined || $instance.exports.memory === undefined) {
                throw new Error(`WASI layer is not initialized. Missing WebAssembly instance or memory module.`);
            }
            return $instance.exports.memory.buffer;
        }
        function memoryView() {
            if ($memory !== undefined) {
                return new DataView($memory.buffer);
            }
            if ($instance === undefined || $instance.exports.memory === undefined) {
                throw new Error(`WASI layer is not initialized. Missing WebAssembly instance or memory module.`);
            }
            return new DataView($instance.exports.memory.buffer);
        }
        function handleError(error, def = wasi_1.Errno.badf) {
            if (error instanceof wasi_1.WasiError) {
                return error.errno;
            }
            return def;
        }
        const wasi = {
            initialize: (instOrMemory) => {
                if (instOrMemory instanceof WebAssembly.Instance) {
                    $instance = instOrMemory;
                    $memory = undefined;
                }
                else {
                    $instance = undefined;
                    $memory = instOrMemory;
                }
            },
            memory: () => {
                return memory();
            },
            args_sizes_get: (argvCount_ptr, argvBufSize_ptr) => {
                try {
                    args_size.count = 0;
                    args_size.bufferSize = 0;
                    const result = connection.call(wasi_1.args_sizes_get, [argvCount_ptr, argvBufSize_ptr], memory(), wasi_1.args_sizes_get.transfers());
                    if (result === wasi_1.Errno.success) {
                        const view = memoryView();
                        args_size.count = view.getUint32(argvCount_ptr, true);
                        args_size.bufferSize = view.getUint32(argvBufSize_ptr, true);
                    }
                    return result;
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            args_get: (argv_ptr, argvBuf_ptr) => {
                if (args_size.count === 0 || args_size.bufferSize === 0) {
                    return wasi_1.Errno.inval;
                }
                try {
                    return connection.call(wasi_1.args_get, [argv_ptr, argvBuf_ptr], memory(), wasi_1.args_get.transfers(memoryView(), args_size.count, args_size.bufferSize));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            clock_res_get: (id, timestamp_ptr) => {
                try {
                    return connection.call(wasi_1.clock_res_get, [id, timestamp_ptr], memory(), wasi_1.clock_res_get.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            clock_time_get: (id, precision, timestamp_ptr) => {
                try {
                    return connection.call(wasi_1.clock_time_get, [id, precision, timestamp_ptr], memory(), wasi_1.clock_time_get.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            environ_sizes_get: (environCount_ptr, environBufSize_ptr) => {
                try {
                    environ_size.count = 0;
                    environ_size.bufferSize = 0;
                    const result = connection.call(wasi_1.environ_sizes_get, [environCount_ptr, environBufSize_ptr], memory(), wasi_1.environ_sizes_get.transfers());
                    if (result === wasi_1.Errno.success) {
                        const view = memoryView();
                        environ_size.count = view.getUint32(environCount_ptr, true);
                        environ_size.bufferSize = view.getUint32(environBufSize_ptr, true);
                    }
                    return result;
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            environ_get: (environ_ptr, environBuf_ptr) => {
                if (environ_size.count === 0 || environ_size.bufferSize === 0) {
                    return wasi_1.Errno.inval;
                }
                try {
                    return connection.call(wasi_1.environ_get, [environ_ptr, environBuf_ptr], memory(), wasi_1.environ_get.transfers(memoryView(), environ_size.count, environ_size.bufferSize));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_advise: (fd, offset, length, advise) => {
                try {
                    return connection.call(wasi_1.fd_advise, [fd, offset, length, advise], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_allocate: (fd, offset, len) => {
                try {
                    return connection.call(wasi_1.fd_allocate, [fd, offset, len], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_close: (fd) => {
                try {
                    return connection.call(wasi_1.fd_close, [fd], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_datasync: (fd) => {
                try {
                    return connection.call(wasi_1.fd_datasync, [fd], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_fdstat_get: (fd, fdstat_ptr) => {
                try {
                    return connection.call(wasi_1.fd_fdstat_get, [fd, fdstat_ptr], memory(), wasi_1.fd_fdstat_get.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_fdstat_set_flags: (fd, fdflags) => {
                try {
                    return connection.call(wasi_1.fd_fdstat_set_flags, [fd, fdflags], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_filestat_get: (fd, filestat_ptr) => {
                try {
                    return connection.call(wasi_1.fd_filestat_get, [fd, filestat_ptr], memory(), wasi_1.fd_filestat_get.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_filestat_set_size: (fd, size) => {
                try {
                    return connection.call(wasi_1.fd_filestat_set_size, [fd, size], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_filestat_set_times: (fd, atim, mtim, fst_flags) => {
                try {
                    return connection.call(wasi_1.fd_filestat_set_times, [fd, atim, mtim, fst_flags], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_pread: (fd, iovs_ptr, iovs_len, offset, bytesRead_ptr) => {
                try {
                    return connection.call(wasi_1.fd_pread, [fd, iovs_ptr, iovs_len, offset, bytesRead_ptr], memory(), wasi_1.fd_pread.transfers(memoryView(), iovs_ptr, iovs_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_prestat_get: (fd, bufPtr) => {
                try {
                    return connection.call(wasi_1.fd_prestat_get, [fd, bufPtr], memory(), wasi_1.fd_prestat_get.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_prestat_dir_name: (fd, pathPtr, pathLen) => {
                try {
                    return connection.call(wasi_1.fd_prestat_dir_name, [fd, pathPtr, pathLen], memory(), wasi_1.fd_prestat_dir_name.transfers(memoryView(), pathPtr, pathLen));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_pwrite: (fd, ciovs_ptr, ciovs_len, offset, bytesWritten_ptr) => {
                try {
                    return connection.call(wasi_1.fd_pwrite, [fd, ciovs_ptr, ciovs_len, offset, bytesWritten_ptr], memory(), wasi_1.fd_pwrite.transfers(memoryView(), ciovs_ptr, ciovs_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_read: (fd, iovs_ptr, iovs_len, bytesRead_ptr) => {
                try {
                    return connection.call(wasi_1.fd_read, [fd, iovs_ptr, iovs_len, bytesRead_ptr], memory(), wasi_1.fd_read.transfers(memoryView(), iovs_ptr, iovs_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_readdir: (fd, buf_ptr, buf_len, cookie, buf_used_ptr) => {
                try {
                    return connection.call(wasi_1.fd_readdir, [fd, buf_ptr, buf_len, cookie, buf_used_ptr], memory(), wasi_1.fd_readdir.transfers(memoryView(), buf_ptr, buf_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_seek: (fd, offset, whence, new_offset_ptr) => {
                try {
                    return connection.call(wasi_1.fd_seek, [fd, offset, whence, new_offset_ptr], memory(), wasi_1.fd_seek.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_renumber: (fd, to) => {
                try {
                    return connection.call(wasi_1.fd_renumber, [fd, to], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_sync: (fd) => {
                try {
                    return connection.call(wasi_1.fd_sync, [fd], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_tell: (fd, offset_ptr) => {
                try {
                    return connection.call(wasi_1.fd_tell, [fd, offset_ptr], memory(), wasi_1.fd_tell.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            fd_write: (fd, ciovs_ptr, ciovs_len, bytesWritten_ptr) => {
                try {
                    return connection.call(wasi_1.fd_write, [fd, ciovs_ptr, ciovs_len, bytesWritten_ptr], memory(), wasi_1.fd_write.transfers(memoryView(), ciovs_ptr, ciovs_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_create_directory: (fd, path_ptr, path_len) => {
                try {
                    return connection.call(wasi_1.path_create_directory, [fd, path_ptr, path_len], memory(), wasi_1.path_create_directory.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_filestat_get: (fd, flags, path_ptr, path_len, filestat_ptr) => {
                try {
                    return connection.call(wasi_1.path_filestat_get, [fd, flags, path_ptr, path_len, filestat_ptr], memory(), wasi_1.path_filestat_get.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_filestat_set_times: (fd, flags, path_ptr, path_len, atim, mtim, fst_flags) => {
                try {
                    return connection.call(wasi_1.path_filestat_set_times, [fd, flags, path_ptr, path_len, atim, mtim, fst_flags], memory(), wasi_1.path_filestat_set_times.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_link: (old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                try {
                    return connection.call(wasi_1.path_link, [old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len], memory(), wasi_1.path_link.transfers(memoryView(), old_path_ptr, old_path_len, new_path_ptr, new_path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_open: (fd, dirflags, path_ptr, path_len, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fd_ptr) => {
                try {
                    return connection.call(wasi_1.path_open, [fd, dirflags, path_ptr, path_len, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fd_ptr], memory(), wasi_1.path_open.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_readlink: (fd, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr) => {
                try {
                    return connection.call(wasi_1.path_readlink, [fd, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr], memory(), wasi_1.path_readlink.transfers(memoryView(), path_ptr, path_len, buf_ptr, buf_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_remove_directory: (fd, path_ptr, path_len) => {
                try {
                    return connection.call(wasi_1.path_remove_directory, [fd, path_ptr, path_len], memory(), wasi_1.path_remove_directory.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_rename: (old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                try {
                    return connection.call(wasi_1.path_rename, [old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len], memory(), wasi_1.path_rename.transfers(memoryView(), old_path_ptr, old_path_len, new_path_ptr, new_path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_symlink: (old_path_ptr, old_path_len, fd, new_path_ptr, new_path_len) => {
                try {
                    return connection.call(wasi_1.path_symlink, [old_path_ptr, old_path_len, fd, new_path_ptr, new_path_len], memory(), wasi_1.path_symlink.transfers(memoryView(), old_path_ptr, old_path_len, new_path_ptr, new_path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            path_unlink_file: (fd, path_ptr, path_len) => {
                try {
                    return connection.call(wasi_1.path_unlink_file, [fd, path_ptr, path_len], memory(), wasi_1.path_unlink_file.transfers(memoryView(), path_ptr, path_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            poll_oneoff: (input, output, subscriptions, result_size_ptr) => {
                try {
                    return connection.call(wasi_1.poll_oneoff, [input, output, subscriptions, result_size_ptr], memory(), wasi_1.poll_oneoff.transfers(memoryView(), input, output, subscriptions));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            proc_exit: (rval) => {
                try {
                    return connection.call(wasi_1.proc_exit, [rval], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            sched_yield: () => {
                try {
                    return connection.call(wasi_1.sched_yield, [], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            thread_exit: (tid) => {
                try {
                    return connection.call(wasi_1.thread_exit, [tid], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            random_get: (buf, buf_len) => {
                try {
                    return connection.call(wasi_1.random_get, [buf, buf_len], memory(), wasi_1.random_get.transfers(memoryView(), buf, buf_len));
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            sock_accept: (_fd, _flags, _result_fd_ptr) => {
                try {
                    return connection.call(wasi_1.sock_accept, [_fd, _flags, _result_fd_ptr], memory(), wasi_1.sock_accept.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            sock_recv: (_fd, _ri_data_ptr, _ri_data_len, _ri_flags, _ro_datalen_ptr, _roflags_ptr) => {
                return wasi_1.Errno.nosys;
            },
            sock_send: (_fd, _si_data_ptr, _si_data_len, _si_flags, _si_datalen_ptr) => {
                return wasi_1.Errno.nosys;
            },
            sock_shutdown: (fd, sdflags) => {
                try {
                    return connection.call(wasi_1.sock_shutdown, [fd, sdflags], memory());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            },
            'thread-spawn': (start_args_ptr) => {
                try {
                    return connection.call(wasi_1.thread_spawn, [start_args_ptr], memory(), wasi_1.thread_spawn.transfers());
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.inval);
                }
            }
        };
        return wasi;
    }
    WasiHost.create = create;
})(WasiHost || (exports.WasiHost = WasiHost = {}));
var TraceWasiHost;
(function (TraceWasiHost) {
    function create(connection, host) {
        const timePerFunction = new Map();
        const traceMessage = trace_1.TraceMessage.create();
        function printSummary() {
            const summary = [];
            for (const [name, { count, time }] of timePerFunction.entries()) {
                summary.push(`${name} was called ${count} times and took ${time}ms in total. Average time: ${time / count}ms.`);
            }
            connection.postMessage({ method: 'traceSummary', summary: summary });
        }
        const proxy = new Proxy(host, {
            get: (target, property, receiver) => {
                const value = Reflect.get(target, property, receiver);
                const propertyName = property.toString();
                if (typeof value === 'function') {
                    return (...args) => {
                        if (propertyName === 'proc_exit') {
                            printSummary();
                        }
                        const start = Date.now();
                        const result = value.apply(target, args);
                        const timeTaken = Date.now() - start;
                        const traceFunction = traceMessage[propertyName];
                        const message = traceFunction !== undefined
                            ? traceFunction(host.memory(), result, ...args)
                            : `Missing trace function for ${propertyName}. Execution took ${timeTaken}ms.`;
                        connection.postMessage({ method: 'trace', message, timeTaken });
                        if (propertyName !== 'fd_read' || (args[0] !== 0 && args[0] !== 1 && args[0] !== 2)) {
                            let perFunction = timePerFunction.get(property.toString());
                            if (perFunction === undefined) {
                                perFunction = { count: 0, time: 0 };
                                timePerFunction.set(property.toString(), perFunction);
                            }
                            perFunction.count++;
                            perFunction.time += timeTaken;
                        }
                        return result;
                    };
                }
                else {
                    return value;
                }
            }
        });
        return {
            tracer: proxy,
            printSummary: printSummary
        };
    }
    TraceWasiHost.create = create;
})(TraceWasiHost || (exports.TraceWasiHost = TraceWasiHost = {}));
//# sourceMappingURL=host.js.map