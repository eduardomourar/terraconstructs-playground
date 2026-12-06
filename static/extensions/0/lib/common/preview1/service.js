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
exports.NoSysWasiService = exports.FileSystemService = exports.DeviceWasiService = exports.ClockWasiService = exports.Clock = exports.EnvironmentWasiService = exports.ServiceConnection = void 0;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode = __importStar(require("vscode"));
const ral_1 = __importDefault(require("../ral"));
const wasi_1 = require("./wasi");
const connection_1 = require("./connection");
const wasiMeta_1 = require("./wasiMeta");
const deviceDriver_1 = require("../deviceDriver");
const converter_1 = require("../converter");
const promises_1 = require("./promises");
class ServiceConnection {
    wasiService;
    logChannel;
    _workerReady;
    _workerDone;
    constructor(wasiService, logChannel) {
        this.wasiService = wasiService;
        this.logChannel = logChannel;
        this._workerReady = promises_1.CapturedPromise.create();
        this._workerDone = promises_1.CapturedPromise.create();
    }
    workerReady() {
        return this._workerReady.promise;
    }
    workerDone() {
        return this._workerDone.promise;
    }
    async handleMessage(message) {
        if (connection_1.WasiCallMessage.is(message)) {
            try {
                await this.handleWasiCallMessage(message);
            }
            catch (error) {
                (0, ral_1.default)().console.error(error);
            }
        }
        else if (connection_1.WorkerReadyMessage.is(message)) {
            this._workerReady.resolve();
        }
        else if (connection_1.WorkerDoneMessage.is(message)) {
            this._workerDone.resolve();
        }
        else if (this.logChannel !== undefined) {
            if (connection_1.TraceMessage.is(message)) {
                const timeTaken = message.timeTaken;
                const final = `${message.message} (${timeTaken}ms)`;
                if (timeTaken > 10) {
                    this.logChannel.error(final);
                }
                else if (timeTaken > 5) {
                    this.logChannel.warn(final);
                }
                else {
                    this.logChannel.info(final);
                }
            }
            else if (connection_1.TraceSummaryMessage.is(message)) {
                if (message.summary.length === 0) {
                    return;
                }
                this.logChannel.info(`Call summary:\n\t${message.summary.join('\n\t')}`);
            }
        }
    }
    async handleWasiCallMessage(message) {
        const [paramBuffer, wasmMemory] = message;
        const paramView = new DataView(paramBuffer);
        try {
            const method = paramView.getUint32(connection_1.Offsets.method_index, true);
            const func = wasiMeta_1.WasiFunctions.functionAt(method);
            if (func === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.inval);
            }
            const params = this.getParams(func.signature, paramBuffer);
            const result = await this.wasiService[func.name](wasmMemory, ...params);
            paramView.setUint16(connection_1.Offsets.errno_index, result, true);
        }
        catch (err) {
            if (err instanceof wasi_1.WasiError) {
                paramView.setUint16(connection_1.Offsets.errno_index, err.errno, true);
            }
            else {
                paramView.setUint16(connection_1.Offsets.errno_index, wasi_1.Errno.inval, true);
            }
        }
        const sync = new Int32Array(paramBuffer, 0, 1);
        Atomics.store(sync, 0, 1);
        Atomics.notify(sync, 0);
    }
    getParams(signature, paramBuffer) {
        const paramView = new DataView(paramBuffer);
        const params = [];
        let offset = connection_1.Offsets.header_size;
        for (let i = 0; i < signature.params.length; i++) {
            const param = signature.params[i];
            params.push(param.read(paramView, offset));
            offset += param.size;
        }
        return params;
    }
}
exports.ServiceConnection = ServiceConnection;
var EnvironmentWasiService;
(function (EnvironmentWasiService) {
    function create(fileDescriptors, programName, preStats, options) {
        const $encoder = (0, ral_1.default)().TextEncoder.create(options?.encoding);
        const $preStatDirnames = new Map();
        const result = {
            args_sizes_get: (memory, argvCount_ptr, argvBufSize_ptr) => {
                let count = 0;
                let size = 0;
                function processValue(str) {
                    const value = `${str}\0`;
                    size += $encoder.encode(value).byteLength;
                    count++;
                }
                processValue(programName);
                for (const arg of options.args ?? []) {
                    processValue(arg);
                }
                const view = new DataView(memory);
                view.setUint32(argvCount_ptr, count, true);
                view.setUint32(argvBufSize_ptr, size, true);
                return Promise.resolve(wasi_1.Errno.success);
            },
            args_get: (memory, argv_ptr, argvBuf_ptr) => {
                const memoryView = new DataView(memory);
                const memoryBytes = new Uint8Array(memory);
                let entryOffset = argv_ptr;
                let valueOffset = argvBuf_ptr;
                function processValue(str) {
                    const data = $encoder.encode(`${str}\0`);
                    memoryView.setUint32(entryOffset, valueOffset, true);
                    entryOffset += 4;
                    memoryBytes.set(data, valueOffset);
                    valueOffset += data.byteLength;
                }
                processValue(programName);
                for (const arg of options.args ?? []) {
                    processValue(arg);
                }
                return Promise.resolve(wasi_1.Errno.success);
            },
            environ_sizes_get: (memory, environCount_ptr, environBufSize_ptr) => {
                let count = 0;
                let size = 0;
                for (const entry of Object.entries(options.env ?? {})) {
                    const value = `${entry[0]}=${entry[1]}\0`;
                    size += $encoder.encode(value).byteLength;
                    count++;
                }
                const view = new DataView(memory);
                view.setUint32(environCount_ptr, count, true);
                view.setUint32(environBufSize_ptr, size, true);
                return Promise.resolve(wasi_1.Errno.success);
            },
            environ_get: (memory, environ_ptr, environBuf_ptr) => {
                const view = new DataView(memory);
                const bytes = new Uint8Array(memory);
                let entryOffset = environ_ptr;
                let valueOffset = environBuf_ptr;
                for (const entry of Object.entries(options.env ?? {})) {
                    const data = $encoder.encode(`${entry[0]}=${entry[1]}\0`);
                    view.setUint32(entryOffset, valueOffset, true);
                    entryOffset += 4;
                    bytes.set(data, valueOffset);
                    valueOffset += data.byteLength;
                }
                return Promise.resolve(wasi_1.Errno.success);
            },
            fd_prestat_get: async (memory, fd, bufPtr) => {
                try {
                    const next = preStats.next();
                    if (next.done === true) {
                        fileDescriptors.switchToRunning(fd);
                        return wasi_1.Errno.badf;
                    }
                    const [mountPoint, driver] = next.value;
                    const fileDescriptor = await driver.fd_create_prestat_fd(fd);
                    fileDescriptors.add(fileDescriptor);
                    fileDescriptors.setRoot(driver, fileDescriptor);
                    $preStatDirnames.set(fileDescriptor.fd, mountPoint);
                    const view = new DataView(memory);
                    const prestat = wasi_1.Prestat.create(view, bufPtr);
                    prestat.preopentype = wasi_1.Preopentype.dir;
                    prestat.len = $encoder.encode(mountPoint).byteLength;
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_prestat_dir_name: (memory, fd, pathPtr, pathLen) => {
                try {
                    const fileDescriptor = fileDescriptors.get(fd);
                    const dirname = $preStatDirnames.get(fileDescriptor.fd);
                    if (dirname === undefined) {
                        return Promise.resolve(wasi_1.Errno.badf);
                    }
                    const bytes = $encoder.encode(dirname);
                    if (bytes.byteLength !== pathLen) {
                        wasi_1.Errno.badmsg;
                    }
                    const raw = new Uint8Array(memory, pathPtr);
                    raw.set(bytes);
                    return Promise.resolve(wasi_1.Errno.success);
                }
                catch (error) {
                    return Promise.resolve(handleError(error));
                }
            }
        };
        function handleError(error, def = wasi_1.Errno.badf) {
            if (error instanceof wasi_1.WasiError) {
                return error.errno;
            }
            else if (error instanceof vscode.FileSystemError) {
                return converter_1.code2Wasi.asErrno(error.code);
            }
            return def;
        }
        return result;
    }
    EnvironmentWasiService.create = create;
})(EnvironmentWasiService || (exports.EnvironmentWasiService = EnvironmentWasiService = {}));
var Clock;
(function (Clock) {
    function create() {
        const thread_start = (0, ral_1.default)().clock.realtime();
        function now(id, _precision) {
            switch (id) {
                case wasi_1.Clockid.realtime:
                    return (0, ral_1.default)().clock.realtime();
                case wasi_1.Clockid.monotonic:
                    return (0, ral_1.default)().clock.monotonic();
                case wasi_1.Clockid.process_cputime_id:
                case wasi_1.Clockid.thread_cputime_id:
                    return (0, ral_1.default)().clock.monotonic() - thread_start;
                default:
                    throw new wasi_1.WasiError(wasi_1.Errno.inval);
            }
        }
        return {
            now
        };
    }
    Clock.create = create;
})(Clock || (exports.Clock = Clock = {}));
var ClockWasiService;
(function (ClockWasiService) {
    function create(clock) {
        const $clock = clock;
        const result = {
            clock_res_get: (memory, id, timestamp_ptr) => {
                const view = new DataView(memory);
                switch (id) {
                    case wasi_1.Clockid.realtime:
                    case wasi_1.Clockid.monotonic:
                    case wasi_1.Clockid.process_cputime_id:
                    case wasi_1.Clockid.thread_cputime_id:
                        view.setBigUint64(timestamp_ptr, 1n, true);
                        return Promise.resolve(wasi_1.Errno.success);
                    default:
                        view.setBigUint64(timestamp_ptr, 0n, true);
                        return Promise.resolve(wasi_1.Errno.inval);
                }
            },
            clock_time_get: (memory, id, precision, timestamp_ptr) => {
                const time = $clock.now(id, precision);
                const view = new DataView(memory);
                view.setBigUint64(timestamp_ptr, time, true);
                return Promise.resolve(wasi_1.Errno.success);
            },
        };
        return result;
    }
    ClockWasiService.create = create;
})(ClockWasiService || (exports.ClockWasiService = ClockWasiService = {}));
var DeviceWasiService;
(function (DeviceWasiService) {
    function create(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options) {
        const $directoryEntries = new Map();
        const $clock = clock;
        const $encoder = (0, ral_1.default)().TextEncoder.create(options?.encoding);
        const $decoder = (0, ral_1.default)().TextDecoder.create(options?.encoding);
        const $path = (0, ral_1.default)().path;
        const result = {
            fd_advise: async (_memory, fd, offset, length, advise) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_advise);
                    await getDeviceDriver(fileDescriptor).fd_advise(fileDescriptor, offset, length, advise);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_allocate: async (_memory, fd, offset, len) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_allocate);
                    await getDeviceDriver(fileDescriptor).fd_allocate(fileDescriptor, offset, len);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_close: async (_memory, fd) => {
                const fileDescriptor = getFileDescriptor(fd);
                try {
                    await getDeviceDriver(fileDescriptor).fd_close(fileDescriptor);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
                finally {
                    fileDescriptors.delete(fileDescriptor);
                    if (fileDescriptor.dispose !== undefined) {
                        await fileDescriptor.dispose();
                    }
                }
            },
            fd_datasync: async (_memory, fd) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_datasync);
                    await getDeviceDriver(fileDescriptor).fd_datasync(fileDescriptor);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_fdstat_get: async (memory, fd, fdstat_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    await getDeviceDriver(fileDescriptor).fd_fdstat_get(fileDescriptor, wasi_1.Fdstat.create(new DataView(memory), fdstat_ptr));
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_fdstat_set_flags: async (_memory, fd, fdflags) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_fdstat_set_flags);
                    await getDeviceDriver(fileDescriptor).fd_fdstat_set_flags(fileDescriptor, fdflags);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_filestat_get: async (memory, fd, filestat_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_filestat_get);
                    await getDeviceDriver(fileDescriptor).fd_filestat_get(fileDescriptor, wasi_1.Filestat.create(new DataView(memory), filestat_ptr));
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error, wasi_1.Errno.perm);
                }
            },
            fd_filestat_set_size: async (_memory, fd, size) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_filestat_set_size);
                    await getDeviceDriver(fileDescriptor).fd_filestat_set_size(fileDescriptor, size);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_filestat_set_times: async (_memory, fd, atim, mtim, fst_flags) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_filestat_set_times);
                    await getDeviceDriver(fileDescriptor).fd_filestat_set_times(fileDescriptor, atim, mtim, fst_flags);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_pread: async (memory, fd, iovs_ptr, iovs_len, offset, bytesRead_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek);
                    const view = new DataView(memory);
                    const buffers = read_iovs(memory, iovs_ptr, iovs_len);
                    const bytesRead = await getDeviceDriver(fileDescriptor).fd_pread(fileDescriptor, offset, buffers);
                    view.setUint32(bytesRead_ptr, bytesRead, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_pwrite: async (memory, fd, ciovs_ptr, ciovs_len, offset, bytesWritten_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_write | wasi_1.Rights.fd_seek);
                    const view = new DataView(memory);
                    const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
                    const bytesWritten = await getDeviceDriver(fileDescriptor).fd_pwrite(fileDescriptor, offset, buffers);
                    view.setUint32(bytesWritten_ptr, bytesWritten, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_read: async (memory, fd, iovs_ptr, iovs_len, bytesRead_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_read);
                    const view = new DataView(memory);
                    const buffers = read_iovs(memory, iovs_ptr, iovs_len);
                    const bytesRead = await getDeviceDriver(fileDescriptor).fd_read(fileDescriptor, buffers);
                    view.setUint32(bytesRead_ptr, bytesRead, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_readdir: async (memory, fd, buf_ptr, buf_len, cookie, buf_used_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_readdir);
                    fileDescriptor.assertIsDirectory();
                    const driver = getDeviceDriver(fileDescriptor);
                    const view = new DataView(memory);
                    // We have a cookie > 0 but no directory entries. So return end  of list
                    // todo@dirkb this is actually specified different. According to the spec if
                    // the used buffer size is less than the provided buffer size then no
                    // additional readdir call should happen. However at least under Rust we
                    // receive another call.
                    //
                    // Also unclear whether we have to include '.' and '..'
                    //
                    // See also https://github.com/WebAssembly/wasi-filesystem/issues/3
                    if (cookie !== 0n && !$directoryEntries.has(fileDescriptor.fd)) {
                        view.setUint32(buf_used_ptr, 0, true);
                        return wasi_1.Errno.success;
                    }
                    if (cookie === 0n) {
                        $directoryEntries.set(fileDescriptor.fd, await driver.fd_readdir(fileDescriptor));
                    }
                    const entries = $directoryEntries.get(fileDescriptor.fd);
                    if (entries === undefined) {
                        throw new wasi_1.WasiError(wasi_1.Errno.badmsg);
                    }
                    let i = Number(cookie);
                    let ptr = buf_ptr;
                    let spaceLeft = buf_len;
                    for (; i < entries.length && spaceLeft >= wasi_1.Dirent.size; i++) {
                        const entry = entries[i];
                        const name = entry.d_name;
                        const nameBytes = $encoder.encode(name);
                        const dirent = wasi_1.Dirent.create(view, ptr);
                        dirent.d_next = BigInt(i + 1);
                        dirent.d_ino = entry.d_ino;
                        dirent.d_type = entry.d_type;
                        dirent.d_namlen = nameBytes.byteLength;
                        spaceLeft -= wasi_1.Dirent.size;
                        const spaceForName = Math.min(spaceLeft, nameBytes.byteLength);
                        (new Uint8Array(memory, ptr + wasi_1.Dirent.size, spaceForName)).set(nameBytes.subarray(0, spaceForName));
                        ptr += wasi_1.Dirent.size + spaceForName;
                        spaceLeft -= spaceForName;
                    }
                    if (i === entries.length) {
                        view.setUint32(buf_used_ptr, ptr - buf_ptr, true);
                        $directoryEntries.delete(fileDescriptor.fd);
                    }
                    else {
                        view.setUint32(buf_used_ptr, buf_len, true);
                    }
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_seek: async (memory, fd, offset, whence, new_offset_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    if (whence === wasi_1.Whence.cur && offset === 0n && !fileDescriptor.containsBaseRights(wasi_1.Rights.fd_seek) && !fileDescriptor.containsBaseRights(wasi_1.Rights.fd_tell)) {
                        throw new wasi_1.WasiError(wasi_1.Errno.perm);
                    }
                    else {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.fd_seek);
                    }
                    const view = new DataView(memory);
                    const newOffset = await getDeviceDriver(fileDescriptor).fd_seek(fileDescriptor, offset, whence);
                    view.setBigUint64(new_offset_ptr, BigInt(newOffset), true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_renumber: (_memory, fd, to) => {
                try {
                    if (fd < fileDescriptors.firstRealFileDescriptor || to < fileDescriptors.firstRealFileDescriptor) {
                        return Promise.resolve(wasi_1.Errno.notsup);
                    }
                    if ((fileDescriptors.has(to))) {
                        return Promise.resolve(wasi_1.Errno.badf);
                    }
                    const fileDescriptor = getFileDescriptor(fd);
                    const toFileDescriptor = fileDescriptor.with({ fd: to });
                    fileDescriptors.delete(fileDescriptor);
                    fileDescriptors.add(toFileDescriptor);
                    return Promise.resolve(wasi_1.Errno.success);
                }
                catch (error) {
                    return Promise.resolve(handleError(error));
                }
            },
            fd_sync: async (_memory, fd) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_sync);
                    await getDeviceDriver(fileDescriptor).fd_sync(fileDescriptor);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_tell: async (memory, fd, offset_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_tell | wasi_1.Rights.fd_seek);
                    const view = new DataView(memory);
                    const offset = await getDeviceDriver(fileDescriptor).fd_tell(fileDescriptor);
                    view.setBigUint64(offset_ptr, BigInt(offset), true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            fd_write: async (memory, fd, ciovs_ptr, ciovs_len, bytesWritten_ptr) => {
                try {
                    const fileDescriptor = getFileDescriptor(fd);
                    fileDescriptor.assertBaseRights(wasi_1.Rights.fd_write);
                    const view = new DataView(memory);
                    const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
                    const bytesWritten = await getDeviceDriver(fileDescriptor).fd_write(fileDescriptor, buffers);
                    view.setUint32(bytesWritten_ptr, bytesWritten, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_create_directory: async (memory, fd, path_ptr, path_len) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_create_directory);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_create_directory);
                        fileDescriptor.assertIsDirectory();
                    }
                    await deviceDriver.path_create_directory(fileDescriptor, path);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_filestat_get: async (memory, fd, flags, path_ptr, path_len, filestat_ptr) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_filestat_get);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_filestat_get);
                        fileDescriptor.assertIsDirectory();
                    }
                    await deviceDriver.path_filestat_get(fileDescriptor, flags, path, wasi_1.Filestat.create(new DataView(memory), filestat_ptr));
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_filestat_set_times: async (memory, fd, flags, path_ptr, path_len, atim, mtim, fst_flags) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_filestat_set_times);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_filestat_get);
                        fileDescriptor.assertIsDirectory();
                    }
                    await deviceDriver.path_filestat_set_times(fileDescriptor, flags, path, atim, mtim, fst_flags);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_link: async (memory, old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                try {
                    const oldParentFileDescriptor = getFileDescriptor(old_fd);
                    oldParentFileDescriptor.assertBaseRights(wasi_1.Rights.path_link_source);
                    oldParentFileDescriptor.assertIsDirectory();
                    const newParentFileDescriptor = getFileDescriptor(new_fd);
                    newParentFileDescriptor.assertBaseRights(wasi_1.Rights.path_link_target);
                    newParentFileDescriptor.assertIsDirectory();
                    if (oldParentFileDescriptor.deviceId !== newParentFileDescriptor.deviceId) {
                        // currently we have no support to link across devices
                        return wasi_1.Errno.nosys;
                    }
                    const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
                    const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
                    if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor.deviceId !== newFileDescriptor.deviceId) {
                        // currently we have no support to link across devices
                        return wasi_1.Errno.nosys;
                    }
                    if (oldFileDescriptor !== oldParentFileDescriptor) {
                        oldFileDescriptor.assertBaseRights(wasi_1.Rights.path_link_source);
                        oldFileDescriptor.assertIsDirectory();
                    }
                    if (newFileDescriptor !== newParentFileDescriptor) {
                        newFileDescriptor.assertBaseRights(wasi_1.Rights.path_link_target);
                        newFileDescriptor.assertIsDirectory();
                    }
                    await oldDeviceDriver.path_link(oldFileDescriptor, old_flags, oldPath, newFileDescriptor, newPath);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_open: async (memory, fd, dirflags, path_ptr, path_len, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fd_ptr) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_open);
                    parentFileDescriptor.assertFdflags(fdflags);
                    parentFileDescriptor.assertOflags(oflags);
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_open);
                        fileDescriptor.assertFdflags(fdflags);
                        fileDescriptor.assertOflags(oflags);
                    }
                    const result = await deviceDriver.path_open(fileDescriptor, dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fdflags, fileDescriptors);
                    fileDescriptors.add(result);
                    const view = new DataView(memory);
                    view.setUint32(fd_ptr, result.fd, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_readlink: async (memory, fd, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_readlink);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_readlink);
                        fileDescriptor.assertIsDirectory();
                    }
                    const target = $encoder.encode(await deviceDriver.path_readlink(fileDescriptor, path));
                    if (target.byteLength > buf_len) {
                        return wasi_1.Errno.inval;
                    }
                    new Uint8Array(memory, buf_ptr, buf_len).set(target);
                    new DataView(memory).setUint32(result_size_ptr, target.byteLength, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_remove_directory: async (memory, fd, path_ptr, path_len) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_remove_directory);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_remove_directory);
                        fileDescriptor.assertIsDirectory();
                    }
                    await deviceDriver.path_remove_directory(fileDescriptor, path);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_rename: async (memory, old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
                try {
                    const oldParentFileDescriptor = getFileDescriptor(old_fd);
                    oldParentFileDescriptor.assertBaseRights(wasi_1.Rights.path_rename_source);
                    oldParentFileDescriptor.assertIsDirectory();
                    const newParentFileDescriptor = getFileDescriptor(new_fd);
                    newParentFileDescriptor.assertBaseRights(wasi_1.Rights.path_rename_target);
                    newParentFileDescriptor.assertIsDirectory();
                    const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
                    const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
                    if (oldDeviceDriver !== newDeviceDriver) {
                        return wasi_1.Errno.nosys;
                    }
                    if (oldFileDescriptor !== oldParentFileDescriptor) {
                        oldFileDescriptor.assertBaseRights(wasi_1.Rights.path_rename_source);
                        oldFileDescriptor.assertIsDirectory();
                    }
                    if (newFileDescriptor !== newParentFileDescriptor) {
                        newFileDescriptor.assertBaseRights(wasi_1.Rights.path_rename_target);
                        newFileDescriptor.assertIsDirectory();
                    }
                    await oldDeviceDriver.path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_symlink: async (memory, old_path_ptr, old_path_len, fd, new_path_ptr, new_path_len) => {
                // VS Code has no support to create a symlink.
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_symlink);
                    parentFileDescriptor.assertIsDirectory();
                    const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
                    const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
                    if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor !== newFileDescriptor) {
                        return wasi_1.Errno.nosys;
                    }
                    if (oldFileDescriptor !== parentFileDescriptor) {
                        oldFileDescriptor.assertBaseRights(wasi_1.Rights.path_symlink);
                        oldFileDescriptor.assertIsDirectory();
                    }
                    await oldDeviceDriver.path_symlink(oldPath, oldFileDescriptor, newPath);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            path_unlink_file: async (memory, fd, path_ptr, path_len) => {
                try {
                    const parentFileDescriptor = getFileDescriptor(fd);
                    parentFileDescriptor.assertBaseRights(wasi_1.Rights.path_unlink_file);
                    parentFileDescriptor.assertIsDirectory();
                    const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
                    if (fileDescriptor !== parentFileDescriptor) {
                        fileDescriptor.assertBaseRights(wasi_1.Rights.path_unlink_file);
                        fileDescriptor.assertIsDirectory();
                    }
                    await deviceDriver.path_unlink_file(fileDescriptor, path);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            poll_oneoff: async (memory, input, output, subscriptions, result_size_ptr) => {
                try {
                    const view = new DataView(memory);
                    let { events, timeout } = await handleSubscriptions(view, input, subscriptions);
                    if (timeout !== undefined && timeout !== 0n) {
                        // Timeout is in ns but sleep API is in ms.
                        await new Promise((resolve) => {
                            (0, ral_1.default)().timer.setTimeout(resolve, converter_1.BigInts.asNumber(timeout / 1000000n));
                        });
                        // Reread the events. Timer will not change however the rest could have.
                        events = (await handleSubscriptions(view, input, subscriptions)).events;
                    }
                    let event_offset = output;
                    for (const item of events) {
                        const event = wasi_1.Event.create(view, event_offset);
                        event.userdata = item.userdata;
                        event.type = item.type;
                        event.error = item.error;
                        event.fd_readwrite.nbytes = item.fd_readwrite.nbytes;
                        event.fd_readwrite.flags = item.fd_readwrite.flags;
                        event_offset += wasi_1.Event.size;
                    }
                    view.setUint32(result_size_ptr, events.length, true);
                    return wasi_1.Errno.success;
                }
                catch (error) {
                    return handleError(error);
                }
            },
            proc_exit: async (_memory, _rval) => {
                return Promise.resolve(wasi_1.Errno.success);
            },
            sched_yield: () => {
                return Promise.resolve(wasi_1.Errno.success);
            },
            random_get: (memory, buf, buf_len) => {
                const random = (0, ral_1.default)().crypto.randomGet(buf_len);
                new Uint8Array(memory, buf, buf_len).set(random);
                return Promise.resolve(wasi_1.Errno.success);
            },
            sock_accept: (_memory, _fd, _flags, _result_fd_ptr) => {
                return Promise.resolve(wasi_1.Errno.nosys);
            },
            sock_recv: (_memory, _fd, _ri_data_ptr, _ri_data_len, _ri_flags, _ro_datalen_ptr, _roflags_ptr) => {
                return Promise.resolve(wasi_1.Errno.nosys);
            },
            sock_send: (_memory, _fd, _si_data_ptr, _si_data_len, _si_flags, _si_datalen_ptr) => {
                return Promise.resolve(wasi_1.Errno.nosys);
            },
            sock_shutdown: (_memory, _fd, _sdflags) => {
                return Promise.resolve(wasi_1.Errno.nosys);
            },
            thread_exit: async (_memory, _tid) => {
                return Promise.resolve(wasi_1.Errno.success);
            },
            'thread-spawn': async (_memory, _start_args_ptr) => {
                return Promise.resolve(wasi_1.Errno.nosys);
            }
        };
        async function handleSubscriptions(memory, input, subscriptions) {
            let subscription_offset = input;
            const events = [];
            let timeout;
            for (let i = 0; i < subscriptions; i++) {
                const subscription = wasi_1.Subscription.create(memory, subscription_offset);
                const u = subscription.u;
                switch (u.type) {
                    case wasi_1.Eventtype.clock:
                        const clockResult = handleClockSubscription(subscription);
                        timeout = clockResult.timeout;
                        events.push(clockResult.event);
                        break;
                    case wasi_1.Eventtype.fd_read:
                        const readEvent = await handleReadSubscription(subscription);
                        events.push(readEvent);
                        break;
                    case wasi_1.Eventtype.fd_write:
                        const writeEvent = handleWriteSubscription(subscription);
                        events.push(writeEvent);
                        break;
                }
                subscription_offset += wasi_1.Subscription.size;
            }
            return { events, timeout };
        }
        function handleClockSubscription(subscription) {
            const result = {
                userdata: subscription.userdata,
                type: wasi_1.Eventtype.clock,
                error: wasi_1.Errno.success,
                fd_readwrite: {
                    nbytes: 0n,
                    flags: 0
                }
            };
            const clock = subscription.u.clock;
            // Timeout is in ns.
            let timeout;
            if ((clock.flags & wasi_1.Subclockflags.subscription_clock_abstime) !== 0) {
                const time = $clock.now(wasi_1.Clockid.realtime, 0n);
                timeout = BigInt(Math.max(0, converter_1.BigInts.asNumber(time - clock.timeout)));
            }
            else {
                timeout = clock.timeout;
            }
            return { event: result, timeout };
        }
        async function handleReadSubscription(subscription) {
            const fd = subscription.u.fd_read.file_descriptor;
            try {
                const fileDescriptor = getFileDescriptor(fd);
                if (!fileDescriptor.containsBaseRights(wasi_1.Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(wasi_1.Rights.fd_read)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.perm);
                }
                const available = await getDeviceDriver(fileDescriptor).fd_bytesAvailable(fileDescriptor);
                return {
                    userdata: subscription.userdata,
                    type: wasi_1.Eventtype.fd_read,
                    error: wasi_1.Errno.success,
                    fd_readwrite: {
                        nbytes: available,
                        flags: 0
                    }
                };
            }
            catch (error) {
                return {
                    userdata: subscription.userdata,
                    type: wasi_1.Eventtype.fd_read,
                    error: handleError(error),
                    fd_readwrite: {
                        nbytes: 0n,
                        flags: 0
                    }
                };
            }
        }
        function handleWriteSubscription(subscription) {
            const fd = subscription.u.fd_write.file_descriptor;
            try {
                const fileDescriptor = getFileDescriptor(fd);
                if (!fileDescriptor.containsBaseRights(wasi_1.Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(wasi_1.Rights.fd_write)) {
                    throw new wasi_1.WasiError(wasi_1.Errno.perm);
                }
                return {
                    userdata: subscription.userdata,
                    type: wasi_1.Eventtype.fd_write,
                    error: wasi_1.Errno.success,
                    fd_readwrite: {
                        nbytes: 0n,
                        flags: 0
                    }
                };
            }
            catch (error) {
                return {
                    userdata: subscription.userdata,
                    type: wasi_1.Eventtype.fd_write,
                    error: handleError(error),
                    fd_readwrite: {
                        nbytes: 0n,
                        flags: 0
                    }
                };
            }
        }
        function handleError(error, def = wasi_1.Errno.badf) {
            if (error instanceof wasi_1.WasiError) {
                return error.errno;
            }
            else if (error instanceof vscode.FileSystemError) {
                return converter_1.code2Wasi.asErrno(error.code);
            }
            return def;
        }
        // Used when writing data
        function read_ciovs(memory, iovs, iovsLen) {
            const view = new DataView(memory);
            const buffers = [];
            let ptr = iovs;
            for (let i = 0; i < iovsLen; i++) {
                const vec = wasi_1.Ciovec.create(view, ptr);
                // We need to copy the underlying memory since if it is a shared buffer
                // the WASM executable could already change it before we finally read it.
                const copy = new Uint8Array(vec.buf_len);
                copy.set(new Uint8Array(memory, vec.buf, vec.buf_len));
                buffers.push(copy);
                ptr += wasi_1.Ciovec.size;
            }
            return buffers;
        }
        // Used when reading data
        function read_iovs(memory, iovs, iovsLen) {
            const view = new DataView(memory);
            const buffers = [];
            let ptr = iovs;
            for (let i = 0; i < iovsLen; i++) {
                const vec = wasi_1.Iovec.create(view, ptr);
                // We need a view onto the memory since we write the result into it.
                buffers.push(new Uint8Array(memory, vec.buf, vec.buf_len));
                ptr += wasi_1.Iovec.size;
            }
            return buffers;
        }
        function getDeviceDriver(fileDescriptor) {
            return deviceDrivers.get(fileDescriptor.deviceId);
        }
        function getDeviceDriverWithPath(fileDescriptor, path) {
            const result = deviceDrivers.get(fileDescriptor.deviceId);
            if (!$path.isAbsolute(path) && virtualRootFileSystem !== undefined && virtualRootFileSystem !== result && deviceDriver_1.FileSystemDeviceDriver.is(result)) {
                path = $path.normalize(path);
                if (path.startsWith('..')) {
                    const virtualPath = virtualRootFileSystem.makeVirtualPath(result, path);
                    if (virtualPath === undefined) {
                        throw new wasi_1.WasiError(wasi_1.Errno.noent);
                    }
                    const rootDescriptor = fileDescriptors.getRoot(virtualRootFileSystem);
                    if (rootDescriptor === undefined) {
                        throw new wasi_1.WasiError(wasi_1.Errno.noent);
                    }
                    return [virtualRootFileSystem, rootDescriptor, virtualPath];
                }
            }
            return [result, fileDescriptor, path];
        }
        function getFileDescriptor(fd) {
            const result = fileDescriptors.get(fd);
            if (result === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.badf);
            }
            return result;
        }
        return result;
    }
    DeviceWasiService.create = create;
})(DeviceWasiService || (exports.DeviceWasiService = DeviceWasiService = {}));
var FileSystemService;
(function (FileSystemService) {
    function create(deviceDrivers, fileDescriptors, virtualRootFileSystem, preOpens, options) {
        const clock = Clock.create();
        return Object.assign({}, EnvironmentWasiService.create(fileDescriptors, 'virtualRootFileSystem', preOpens.entries(), {}), DeviceWasiService.create(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options));
    }
    FileSystemService.create = create;
})(FileSystemService || (exports.FileSystemService = FileSystemService = {}));
exports.NoSysWasiService = {
    args_sizes_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    args_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    environ_sizes_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    environ_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_prestat_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_prestat_dir_name: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    clock_res_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    clock_time_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_advise: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_allocate: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_close: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_datasync: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_fdstat_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_fdstat_set_flags: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_set_size: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_filestat_set_times: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_pread: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_pwrite: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_read: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_readdir: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_seek: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_renumber: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_sync: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_tell: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    fd_write: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_create_directory: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_filestat_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_filestat_set_times: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_link: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_open: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_readlink: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_remove_directory: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_rename: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_symlink: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    path_unlink_file: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    poll_oneoff: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    sched_yield: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    random_get: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    sock_accept: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    sock_shutdown: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    proc_exit: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    thread_exit: () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    },
    'thread-spawn': () => {
        throw new wasi_1.WasiError(wasi_1.Errno.nosys);
    }
};
//# sourceMappingURL=service.js.map