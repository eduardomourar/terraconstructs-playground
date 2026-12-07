"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const ral_1 = __importDefault(require("../ral"));
const assert_1 = __importDefault(require("assert"));
const wasi_1 = require("../preview1/wasi");
const testEnvironment_1 = __importDefault(require("./testEnvironment"));
const FileBaseRights = wasi_1.Rights.fd_datasync | wasi_1.Rights.fd_read | wasi_1.Rights.fd_seek | wasi_1.Rights.fd_fdstat_set_flags |
    wasi_1.Rights.fd_sync | wasi_1.Rights.fd_tell | wasi_1.Rights.fd_write | wasi_1.Rights.fd_advise | wasi_1.Rights.fd_allocate | wasi_1.Rights.fd_filestat_get |
    wasi_1.Rights.fd_filestat_set_size | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.poll_fd_readwrite;
const FileInheritingRights = 0n;
const DirectoryBaseRights = wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.path_create_directory |
    wasi_1.Rights.path_create_file | wasi_1.Rights.path_link_source | wasi_1.Rights.path_link_target | wasi_1.Rights.path_open |
    wasi_1.Rights.fd_readdir | wasi_1.Rights.path_readlink | wasi_1.Rights.path_rename_source | wasi_1.Rights.path_rename_target |
    wasi_1.Rights.path_filestat_get | wasi_1.Rights.path_filestat_set_size | wasi_1.Rights.path_filestat_set_times |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.fd_filestat_set_times | wasi_1.Rights.path_remove_directory | wasi_1.Rights.path_unlink_file |
    wasi_1.Rights.path_symlink;
const DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
// namespace Timestamp {
// 	export function inNanoseconds(time: Date): bigint {
// 		return BigInt(time.getTime()) * 1000000n;
// 	}
// }
const encoder = (0, ral_1.default)().TextEncoder.create();
const decoder = (0, ral_1.default)().TextDecoder.create();
const wasi = testEnvironment_1.default.wasi();
const createMemory = testEnvironment_1.default.createMemory;
const memoryQualifier = testEnvironment_1.default.qualifier();
var FileSystem;
(function (FileSystem) {
    function openFile(memory, parentFd, name) {
        const fd = memory.allocUint32(0);
        const path = memory.allocString(name);
        let errno = wasi.path_open(parentFd, 0, path.$ptr, path.byteLength, 0, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        return fd.value;
    }
    FileSystem.openFile = openFile;
    function createFile(memory, parentFd, name, content) {
        const fd = memory.allocUint32(0);
        const path = memory.allocString(name);
        let errno = wasi.path_open(parentFd, 0, path.$ptr, path.byteLength, wasi_1.Oflags.creat, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        let _stat = stat(memory, fd.value);
        assert_1.default.strictEqual(_stat.filetype, wasi_1.Filetype.regular_file);
        if (content === undefined) {
            return fd.value;
        }
        if (typeof content === 'string') {
            content = encoder.encode(content);
        }
        const iovecs = memory.allocStructArray(1, wasi_1.Iovec);
        const buffer = memory.allocBytes(content);
        iovecs.get(0).buf = buffer.$ptr;
        iovecs.get(0).buf_len = buffer.byteLength;
        const bytesWritten = memory.allocUint32();
        errno = wasi.fd_write(fd.value, iovecs.$ptr, iovecs.size, bytesWritten.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(bytesWritten.value, content.byteLength);
        _stat = stat(memory, fd.value);
        assert_1.default.strictEqual(_stat.size, BigInt(content.byteLength));
        const newOffset = memory.allocBigUint64();
        errno = wasi.fd_seek(fd.value, 0n, wasi_1.Whence.set, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 0n);
        return fd.value;
    }
    FileSystem.createFile = createFile;
    function createFolder(memory, parentFd, name) {
        const path = memory.allocString(name);
        let errno = wasi.path_create_directory(parentFd, path.$ptr, path.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
    }
    FileSystem.createFolder = createFolder;
    function openFolder(memory, parentFd, name) {
        const fd = memory.allocUint32(0);
        const path = memory.allocString(name);
        let errno = wasi.path_open(parentFd, 0, path.$ptr, path.byteLength, 0, DirectoryBaseRights, DirectoryInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        return fd.value;
    }
    FileSystem.openFolder = openFolder;
    function stat(memory, fd) {
        const stat = memory.allocStruct(wasi_1.Filestat);
        let errno = wasi.fd_filestat_get(fd, stat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        return stat;
    }
    FileSystem.stat = stat;
    function read(memory, fd) {
        const _stat = stat(memory, fd);
        const iovecs = memory.allocStructArray(1, wasi_1.Iovec);
        const buffer = memory.alloc(BigInts.asNumber(_stat.size));
        iovecs.get(0).buf = buffer.$ptr;
        iovecs.get(0).buf_len = buffer.byteLength;
        const bytesRead = memory.allocUint32();
        let errno = wasi.fd_read(fd, iovecs.$ptr, iovecs.size, bytesRead.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        return memory.readBytes(buffer.$ptr, bytesRead.value);
    }
    FileSystem.read = read;
    function createFileClose(memory, parentFd, filename, content) {
        close(createFile(memory, parentFd, filename, content));
    }
    FileSystem.createFileClose = createFileClose;
    function write(memory, fd, content) {
        if (typeof content === 'string') {
            content = encoder.encode(content);
        }
        const iovecs = memory.allocStructArray(1, wasi_1.Iovec);
        const buffer = memory.allocBytes(content);
        iovecs.get(0).buf = buffer.$ptr;
        iovecs.get(0).buf_len = buffer.byteLength;
        const bytesWritten = memory.allocUint32();
        let errno = wasi.fd_write(fd, iovecs.$ptr, iovecs.size, bytesWritten.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(bytesWritten.value, content.byteLength);
    }
    FileSystem.write = write;
    function close(fd) {
        let errno = wasi.fd_close(fd);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
    }
    FileSystem.close = close;
})(FileSystem || (FileSystem = {}));
var BigInts;
(function (BigInts) {
    const MAX_VALUE_AS_BIGINT = BigInt(Number.MAX_VALUE);
    function asNumber(value) {
        if (value > MAX_VALUE_AS_BIGINT) {
            throw new wasi_1.WasiError(wasi_1.Errno.fbig);
        }
        return Number(value);
    }
    BigInts.asNumber = asNumber;
})(BigInts || (BigInts = {}));
suite(`Simple test - ${memoryQualifier}`, () => {
    test('argv', () => {
        const memory = testEnvironment_1.default.createMemory();
        const args = ['arg1', 'arg22', 'arg333'];
        const argvCount = memory.allocUint32();
        const argvBufSize = memory.allocUint32();
        let errno = wasi.args_sizes_get(argvCount.$ptr, argvBufSize.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const expectedArgs = ['testApp'].concat(...args);
        assert_1.default.strictEqual(argvCount.value, expectedArgs.length);
        const expectedBufferLength = expectedArgs.reduce((previous, value) => {
            return previous + encoder.encode(value).length + 1;
        }, 0);
        assert_1.default.strictEqual(argvBufSize.value, expectedBufferLength);
        const argv = memory.allocUint32Array(argvCount.value);
        const argvBuf = memory.alloc(argvBufSize.value);
        errno = wasi.args_get(argv.$ptr, argvBuf.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        for (let i = 0; i < argvCount.value; i++) {
            const valueStartOffset = argv.get(i);
            const arg = memory.readString(valueStartOffset);
            assert_1.default.strictEqual(arg, expectedArgs[i]);
        }
    });
    test('clock', () => {
        const memory = createMemory();
        for (const clockid of [wasi_1.Clockid.realtime, wasi_1.Clockid.monotonic, wasi_1.Clockid.process_cputime_id, wasi_1.Clockid.thread_cputime_id]) {
            const timestamp = memory.allocBigUint64();
            const errno = wasi.clock_res_get(clockid, timestamp.$ptr);
            assert_1.default.strictEqual(errno, wasi_1.Errno.success);
            assert_1.default.strictEqual(timestamp.value, 1n);
        }
        const delta = (100n * 1000000n); // 100 ms
        const time = memory.allocBigUint64();
        let errno = wasi.clock_time_get(wasi_1.Clockid.realtime, 0n, time.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        // Clock realtime is in ns but date now in ms.
        const now = BigInt(Date.now()) * 1000000n;
        assert_1.default.ok(now - delta < time.value && time.value < now + delta, `realtime [${now}, ${time.value}]`);
        errno = wasi.clock_time_get(wasi_1.Clockid.monotonic, 0n, time.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const hrtime = (0, ral_1.default)().clock.monotonic();
        assert_1.default.ok(hrtime - delta < time.value && time.value < hrtime + delta, `monotonic [${hrtime}, ${time.value}]`);
        errno = wasi.clock_time_get(wasi_1.Clockid.process_cputime_id, 0n, time.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        errno = wasi.clock_time_get(wasi_1.Clockid.thread_cputime_id, 0n, time.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
    });
    test('env', () => {
        const memory = createMemory();
        const environCount = memory.allocUint32();
        const environBufSize = memory.allocUint32();
        let errno = wasi.environ_sizes_get(environCount.$ptr, environBufSize.$ptr);
        assert_1.default.strictEqual(errno, 0);
        const env = { 'var1': 'value1', 'var2': 'value2' };
        const keys = Object.keys(env);
        assert_1.default.strictEqual(environCount.value, keys.length);
        let expectedBufferLength = 0;
        for (const key of keys) {
            expectedBufferLength += encoder.encode(key).length + 1 /* = */ + encoder.encode(env[key]).length + 1 /* 0 */;
        }
        assert_1.default.strictEqual(environBufSize.value, expectedBufferLength);
        const environ = memory.allocUint32Array(environCount.value);
        const environBuf = memory.alloc(environBufSize.value);
        errno = wasi.environ_get(environ.$ptr, environBuf.$ptr);
        assert_1.default.strictEqual(errno, 0);
        for (let i = 0; i < environCount.value; i++) {
            const valueStartOffset = environ.get(i);
            const value = memory.readString(valueStartOffset);
            const values = value.split('=');
            assert_1.default.strictEqual(values.length, 2);
            assert_1.default.strictEqual(env[values[0]], values[1]);
        }
    });
});
suite(`Filesystem - ${memoryQualifier}`, () => {
    const rootFd = 4;
    test(`fd_prestat`, () => {
        const memory = createMemory();
        const prestat = memory.allocStruct(wasi_1.Prestat);
        let errno = wasi.fd_prestat_get(rootFd, prestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const buffer = memory.allocStringBuffer(prestat.len);
        errno = wasi.fd_prestat_dir_name(rootFd, buffer.$ptr, prestat.len);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        // We only have one prestat directory
        errno = wasi.fd_prestat_get(5, prestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.badf);
    });
    test(`path_open - exists`, () => {
        const memory = createMemory();
        const fd = memory.allocUint32();
        const path = memory.allocString('fixture/read/helloWorld.txt');
        let errno = wasi.path_open(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, wasi_1.Oflags.none, FileBaseRights, FileInheritingRights, wasi_1.Fdflags.none, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(fd.value, 5);
        errno = wasi.fd_close(fd.value);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
    });
    test(`fd_filestat_get`, () => {
        const memory = createMemory();
        const name = 'fixture/read/helloWorld.txt';
        const fd = FileSystem.openFile(memory, rootFd, name);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        let errno = wasi.fd_filestat_get(fd, filestat.$ptr);
        FileSystem.close(fd);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(filestat.filetype, wasi_1.Filetype.regular_file);
        assert_1.default.strictEqual(filestat.size, 11n);
        assert_1.default.strictEqual(filestat.nlink, 1n);
        assert_1.default.strictEqual(filestat.atim, testEnvironment_1.default.stats().mtime);
        assert_1.default.strictEqual(filestat.ctim, testEnvironment_1.default.stats().ctime);
        assert_1.default.strictEqual(filestat.mtim, testEnvironment_1.default.stats().mtime);
    });
    test('fd_read - single iovec', () => {
        const memory = createMemory();
        const name = 'fixture/read/helloWorld.txt';
        const content = 'Hello World';
        const fd = FileSystem.openFile(memory, rootFd, name);
        const stat = FileSystem.stat(memory, fd);
        const iovecs = memory.allocStructArray(1, wasi_1.Iovec);
        const buffer = memory.alloc(1024);
        iovecs.get(0).buf = buffer.$ptr;
        iovecs.get(0).buf_len = buffer.byteLength;
        const bytesRead = memory.allocUint32();
        let errno = wasi.fd_read(fd, iovecs.$ptr, iovecs.size, bytesRead.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(BigInt(bytesRead.value), stat.size);
        assert_1.default.strictEqual(decoder.decode(memory.readBytes(buffer.$ptr, bytesRead.value)), content);
        FileSystem.close(fd);
    });
    test('fd_read - multiple iovec', () => {
        const memory = createMemory();
        const name = 'fixture/read/large.txt';
        const fd = FileSystem.openFile(memory, rootFd, name);
        const stat = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(stat.size, 3000n);
        const iovecs = memory.allocStructArray(3, wasi_1.Iovec);
        for (let i = 0; i < iovecs.size; i++) {
            const buffer = memory.alloc(1024);
            iovecs.get(i).buf = buffer.$ptr;
            iovecs.get(i).buf_len = buffer.byteLength;
        }
        const bytesRead = memory.allocUint32();
        let errno = wasi.fd_read(fd, iovecs.$ptr, iovecs.size, bytesRead.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(BigInt(bytesRead.value), stat.size);
        let rest = 3000;
        for (let i = 0; i < iovecs.size; i++) {
            const iovec = iovecs.get(i);
            const toRead = rest >= 1024 ? 1024 : rest;
            assert_1.default.strictEqual(decoder.decode(memory.readBytes(iovec.buf, toRead)), '1'.repeat(toRead));
            rest -= toRead;
        }
        FileSystem.close(fd);
    });
    test('path_open - create file', () => {
        const memory = createMemory();
        const name = '/tmp/test.txt';
        const fd = memory.allocUint32(0);
        const path = memory.allocString(name);
        let errno = wasi.path_open(rootFd, 0, path.$ptr, path.byteLength, wasi_1.Oflags.creat, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.notStrictEqual(fd.value, 0);
        const stat = FileSystem.stat(memory, fd.value);
        assert_1.default.strictEqual(stat.filetype, wasi_1.Filetype.regular_file);
        FileSystem.close(fd.value);
    });
    test('fd_write - single ciovec', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const hw = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename);
        const ciovecs = memory.allocStructArray(1, wasi_1.Ciovec);
        const content = memory.allocBytes(encoder.encode(hw));
        ciovecs.get(0).buf = content.$ptr;
        ciovecs.get(0).buf_len = content.byteLength;
        const bytesWritten = memory.allocUint32();
        let errno = wasi.fd_write(fd, ciovecs.$ptr, 1, bytesWritten.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(bytesWritten.value, content.byteLength);
        FileSystem.close(fd);
        const check = FileSystem.openFile(memory, rootFd, filename);
        const written = FileSystem.read(memory, check);
        assert_1.default.strictEqual(decoder.decode(written), hw);
        FileSystem.close(check);
    });
    test('path_open - truncate file', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.close(FileSystem.createFile(memory, rootFd, filename, 'Hello World'));
        const fd = memory.allocUint32();
        const p = memory.allocString(filename);
        let errno = wasi.path_open(rootFd, 0, p.$ptr, p.byteLength, wasi_1.Oflags.trunc, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.notStrictEqual(fd.value, 0);
        const stat = FileSystem.stat(memory, fd.value);
        assert_1.default.strictEqual(stat.size, 0n);
        FileSystem.close(fd.value);
    });
    test('path_open - fail if file exists', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.close(FileSystem.createFile(memory, rootFd, filename, 'Hello World'));
        const fd = memory.allocUint32(0);
        const p = memory.allocString(filename);
        let errno = wasi.path_open(rootFd, 0, p.$ptr, p.byteLength, wasi_1.Oflags.excl, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.exist);
    });
    test('path_open - fail if not directory', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.close(FileSystem.createFile(memory, rootFd, filename, 'Hello World'));
        const fd = memory.allocUint32(0);
        const p = memory.allocString(filename);
        const errno = wasi.path_open(rootFd, 0, p.$ptr, p.byteLength, wasi_1.Oflags.directory, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.notdir);
    });
    test('path_open - is directory', () => {
        const memory = createMemory();
        const foldername = `fixture/read`;
        const fd = memory.allocUint32(0);
        const p = memory.allocString(foldername);
        const errno = wasi.path_open(rootFd, 0, p.$ptr, p.byteLength, wasi_1.Oflags.directory, FileBaseRights, FileInheritingRights, 0, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.notStrictEqual(fd.value, 0);
        FileSystem.close(fd.value);
    });
    test('path_open - append mode', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.close(FileSystem.createFile(memory, rootFd, filename, 'Hello'));
        const fd = memory.allocUint32(0);
        const p = memory.allocString(filename);
        let errno = wasi.path_open(rootFd, 0, p.$ptr, p.byteLength, 0, FileBaseRights, FileInheritingRights, wasi_1.Fdflags.append, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.write(memory, fd.value, ' World');
        FileSystem.close(fd.value);
        const check = FileSystem.openFile(memory, rootFd, filename);
        assert_1.default.strictEqual(decoder.decode(FileSystem.read(memory, check)), 'Hello World');
    });
    test('fd_seek', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const hw = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, hw);
        const newOffset = memory.allocBigUint64();
        let errno = wasi.fd_seek(fd, 6n, wasi_1.Whence.set, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 6n);
        errno = wasi.fd_seek(fd, 2n, wasi_1.Whence.cur, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 8n);
        errno = wasi.fd_seek(fd, -4n, wasi_1.Whence.cur, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 4n);
        errno = wasi.fd_seek(fd, 3n, wasi_1.Whence.end, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 8n);
        FileSystem.close(fd);
    });
    test('fd_advise - sequential', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        // VS Code has no advise support. So all advises should result in success
        const errno = wasi.fd_advise(fd, 0n, 3n, wasi_1.Advise.sequential);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.close(fd);
    });
    test('fd_advise - random', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        // VS Code has no advise support. So all advises should result in success
        const errno = wasi.fd_advise(fd, 0n, 3n, wasi_1.Advise.random);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.close(fd);
    });
    test('fd_advise - willneed', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        // VS Code has no advise support. So all advises should result in success
        const errno = wasi.fd_advise(fd, 0n, 3n, wasi_1.Advise.willneed);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.close(fd);
    });
    test('fd_advise - dontneed', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        // VS Code has no advise support. So all advises should result in success
        const errno = wasi.fd_advise(fd, 0n, 3n, wasi_1.Advise.dontneed);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.close(fd);
    });
    test('fd_advise - noreuse', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        // VS Code has no advise support. So all advises should result in success
        const errno = wasi.fd_advise(fd, 0n, 3n, wasi_1.Advise.noreuse);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        FileSystem.close(fd);
    });
    test('fd_allocate - start', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.createFileClose(memory, rootFd, filename, 'Hello World');
        const fd = FileSystem.openFile(memory, rootFd, filename);
        const before = FileSystem.stat(memory, fd);
        const errno = wasi.fd_allocate(fd, 0n, 5n);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const after = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(before.size + 5n, after.size);
        const buffer = FileSystem.read(memory, fd);
        for (let i = 0; i < 5; i++) {
            assert_1.default.strictEqual(buffer[i], 0);
        }
        assert_1.default.notStrictEqual(buffer[5], 0);
        FileSystem.close(fd);
    });
    test('fd_allocate - middle', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.createFileClose(memory, rootFd, filename, 'Hello World');
        const fd = FileSystem.openFile(memory, rootFd, filename);
        const before = FileSystem.stat(memory, fd);
        const errno = wasi.fd_allocate(fd, 5n, 11n);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const after = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(before.size + 11n, after.size);
        const buffer = FileSystem.read(memory, fd);
        for (let i = 5; i < 5 + 11; i++) {
            assert_1.default.strictEqual(buffer[i], 0);
        }
        assert_1.default.notStrictEqual(buffer[5 + 11], 0);
        FileSystem.close(fd);
    });
    test('fd_allocate - end', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.createFileClose(memory, rootFd, filename, 'Hello World');
        const fd = FileSystem.openFile(memory, rootFd, filename);
        const before = FileSystem.stat(memory, fd);
        const errno = wasi.fd_allocate(fd, 11n, 7n);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const after = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(before.size + 7n, after.size);
        const buffer = FileSystem.read(memory, fd);
        assert_1.default.strictEqual(buffer.length, 11 + 7);
        for (let i = 11; i < 11 + 7; i++) {
            assert_1.default.strictEqual(buffer[i], 0);
        }
        FileSystem.close(fd);
    });
    test('fd_datasync', async () => {
        // In VS Code data sync writes `blindly` to disk since no other
        // options are available.
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        const before = FileSystem.stat(memory, fd);
        await new Promise(resolve => (0, ral_1.default)().timer.setTimeout(resolve, 5));
        const errno = wasi.fd_datasync(fd);
        const after = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.ok(before.mtim < after.mtim);
        FileSystem.close(fd);
    });
    test('fd_fdstat_get', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename, 'Hello World');
        const fdstat = memory.allocStruct(wasi_1.Fdstat);
        const errno = wasi.fd_fdstat_get(fd, fdstat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(fdstat.fs_filetype, wasi_1.Filetype.regular_file);
        assert_1.default.strictEqual(fdstat.fs_flags, 0);
        assert_1.default.strictEqual(fdstat.fs_rights_base, FileBaseRights);
        assert_1.default.strictEqual(fdstat.fs_rights_inheriting, FileInheritingRights);
        FileSystem.close(fd);
    });
    test('fd_fdstat_set_flags', () => {
        function setFlags(memory, fd, flags) {
            let errno = wasi.fd_fdstat_set_flags(fd, flags);
            assert_1.default.strictEqual(errno, wasi_1.Errno.success);
            const fdstat = memory.allocStruct(wasi_1.Fdstat);
            errno = wasi.fd_fdstat_get(fd, fdstat.$ptr);
            assert_1.default.strictEqual(errno, wasi_1.Errno.success);
            assert_1.default.notStrictEqual(fdstat.fs_flags & flags, 0);
        }
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const fd = FileSystem.createFile(memory, rootFd, filename);
        setFlags(memory, fd, wasi_1.Fdflags.dsync);
        setFlags(memory, fd, wasi_1.Fdflags.nonblock);
        setFlags(memory, fd, wasi_1.Fdflags.rsync);
        setFlags(memory, fd, wasi_1.Fdflags.sync);
        FileSystem.close(fd);
    });
    test('fd_filestat_set_size', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const stat = FileSystem.stat(memory, fd);
        const errno = wasi.fd_filestat_set_size(fd, stat.size + 13n);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const newSize = FileSystem.stat(memory, fd).size;
        assert_1.default.strictEqual(newSize, stat.size + 13n);
        const originalLength = encoder.encode(content).byteLength;
        FileSystem.close(fd);
        const check = FileSystem.openFile(memory, rootFd, filename);
        const buffer = FileSystem.read(memory, check);
        assert_1.default.strictEqual(buffer.length, originalLength + 13);
        for (let i = originalLength; i < buffer.length; i++) {
            assert_1.default.strictEqual(buffer[i], 0);
        }
        FileSystem.close(check);
    });
    test('fd_filestat_set_times', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const errno = wasi.fd_filestat_set_times(fd, 10n, 10n, wasi_1.Fstflags.atim | wasi_1.Fstflags.mtim);
        assert_1.default.strictEqual(errno, wasi_1.Errno.nosys);
        FileSystem.close(fd);
    });
    test('fd_pread', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        FileSystem.createFileClose(memory, rootFd, filename, content);
        const fd = FileSystem.openFile(memory, rootFd, filename);
        const stat = FileSystem.stat(memory, fd);
        const iovecs = memory.allocStructArray(1, wasi_1.Iovec);
        const buffer = memory.alloc(1024);
        iovecs.get(0).buf = buffer.$ptr;
        iovecs.get(0).buf_len = buffer.byteLength;
        const bytesRead = memory.allocUint32();
        const offset = 6n;
        let errno = wasi.fd_pread(fd, iovecs.$ptr, iovecs.size, offset, bytesRead.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(BigInt(bytesRead.value), stat.size - offset);
        assert_1.default.strictEqual(decoder.decode(memory.readBytes(buffer.$ptr, bytesRead.value)), 'World');
    });
    test('path_create_directory', () => {
        const memory = createMemory();
        const folderName = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const path = memory.allocString(folderName);
        let errno = wasi.path_create_directory(rootFd, path.$ptr, path.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const fd = memory.allocUint32(0);
        errno = wasi.path_open(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, wasi_1.Oflags.directory, DirectoryBaseRights, DirectoryInheritingRights, wasi_1.Fdflags.none, fd.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const stat = FileSystem.stat(memory, fd.value);
        assert_1.default.strictEqual(stat.filetype, wasi_1.Filetype.directory);
        FileSystem.close(fd.value);
    });
    test('fd_readdir - single read', () => {
        const memory = createMemory();
        const fileNames = new Set();
        const folderName = '/tmp/readdir-single';
        FileSystem.createFolder(memory, rootFd, folderName);
        const folderFd = FileSystem.openFolder(memory, rootFd, folderName);
        for (let i = 1; i <= 11; i++) {
            const fileName = `test${i}.txt`;
            FileSystem.createFileClose(memory, folderFd, fileName, `${i}`.repeat(i));
            fileNames.add(fileName);
        }
        const buffer = memory.alloc(2048);
        const bufUsed = memory.allocUint32();
        let errno = wasi.fd_readdir(folderFd, buffer.$ptr, buffer.byteLength, 0n, bufUsed.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        let index = buffer.$ptr;
        let next = 1n;
        const end = index + bufUsed.value;
        while (index < end) {
            const dirent = memory.readStruct(index, wasi_1.Dirent);
            assert_1.default.strictEqual(dirent.d_next, next);
            assert_1.default.strictEqual(dirent.d_type, wasi_1.Filetype.regular_file);
            const name = decoder.decode(memory.readBytes(index + wasi_1.Dirent.size, dirent.d_namlen));
            assert_1.default.ok(fileNames.has(name), 'Known file name');
            fileNames.delete(name);
            index += wasi_1.Dirent.size + dirent.d_namlen;
            next++;
        }
        assert_1.default.strictEqual(0, fileNames.size);
    });
    test('fd_readdir - multiple read', () => {
        const memory = createMemory();
        const fileNames = new Set();
        const folderName = '/tmp/readdir-multi';
        FileSystem.createFolder(memory, rootFd, folderName);
        const folderFd = FileSystem.openFolder(memory, rootFd, folderName);
        for (let i = 1; i <= 11; i++) {
            const fileName = `test${i}.txt`;
            FileSystem.createFileClose(memory, folderFd, fileName, `${i}`.repeat(i));
            fileNames.add(fileName);
        }
        const buffSize = 128;
        let bufUsed;
        let dircookie = 0n;
        do {
            const buffer = memory.alloc(buffSize);
            bufUsed = memory.allocUint32();
            let errno = wasi.fd_readdir(folderFd, buffer.$ptr, buffer.byteLength, dircookie, bufUsed.$ptr);
            assert_1.default.strictEqual(errno, wasi_1.Errno.success);
            let index = buffer.$ptr;
            let spaceLeft = buffSize;
            while (spaceLeft >= wasi_1.Dirent.size && index - buffer.$ptr < bufUsed.value) {
                const dirent = memory.readStruct(index, wasi_1.Dirent);
                assert_1.default.strictEqual(dirent.d_next, dircookie + 1n);
                assert_1.default.strictEqual(dirent.d_type, wasi_1.Filetype.regular_file);
                spaceLeft -= wasi_1.Dirent.size;
                index += wasi_1.Dirent.size;
                if (spaceLeft >= dirent.d_namlen) {
                    const name = decoder.decode(memory.readBytes(index, dirent.d_namlen));
                    assert_1.default.ok(fileNames.has(name), 'Known file name');
                    fileNames.delete(name);
                    index += dirent.d_namlen;
                    spaceLeft -= dirent.d_namlen;
                    dircookie = dirent.d_next;
                }
                else {
                    spaceLeft = 0;
                }
            }
        } while (bufUsed.value === buffSize);
        assert_1.default.strictEqual(0, fileNames.size);
    });
    test('fd_sync', async () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const before = FileSystem.stat(memory, fd);
        await new Promise((resolve) => (0, ral_1.default)().timer.setTimeout(resolve, 5)); // Wait for 5ms to ensure mtim changes
        const errno = wasi.fd_sync(fd);
        const after = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.ok(before.mtim < after.mtim);
    });
    test('fd_tell', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const newOffset = memory.allocBigUint64();
        let errno = wasi.fd_seek(fd, 3n, wasi_1.Whence.set, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const tellOffset = memory.allocBigUint64();
        errno = wasi.fd_tell(fd, tellOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, tellOffset.value);
    });
    test('fd_write - multiple ciovec', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const hw = ['Hello ', 'World ', '!!!'];
        const fd = FileSystem.createFile(memory, rootFd, filename);
        const ciovecs = memory.allocStructArray(3, wasi_1.Ciovec);
        let contentLength = 0;
        for (let i = 0; i < hw.length; i++) {
            const content = memory.allocBytes(encoder.encode(hw[i]));
            ciovecs.get(i).buf = content.$ptr;
            ciovecs.get(i).buf_len = content.byteLength;
            contentLength += content.byteLength;
        }
        const bytesWritten = memory.allocUint32();
        let errno = wasi.fd_write(fd, ciovecs.$ptr, ciovecs.size, bytesWritten.$ptr);
        FileSystem.close(fd);
        const check = FileSystem.openFile(memory, rootFd, filename);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(bytesWritten.value, contentLength);
        assert_1.default.strictEqual(decoder.decode(FileSystem.read(memory, check)), hw.join(''));
        FileSystem.close(check);
    });
    test('path_filestat_get', () => {
        const memory = createMemory();
        const filename = '/fixture/read/helloWorld.txt';
        const path = memory.allocString(filename);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        let errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(filestat.filetype, wasi_1.Filetype.regular_file);
        assert_1.default.strictEqual(filestat.size, 11n);
        assert_1.default.strictEqual(filestat.nlink, 1n);
        assert_1.default.strictEqual(filestat.atim, testEnvironment_1.default.stats().mtime);
        assert_1.default.strictEqual(filestat.ctim, testEnvironment_1.default.stats().ctime);
        assert_1.default.strictEqual(filestat.mtim, testEnvironment_1.default.stats().mtime);
    });
    test('path_filestat_set_times', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        FileSystem.close(fd);
        const path = memory.allocString(filename);
        const errno = wasi.path_filestat_set_times(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, 10n, 10n, wasi_1.Fstflags.atim | wasi_1.Fstflags.mtim);
        assert_1.default.strictEqual(errno, wasi_1.Errno.nosys);
    });
    test('path_link', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        FileSystem.close(fd);
        const oldPath = memory.allocString(filename);
        const newPath = memory.allocString(`/tmp/${(0, ral_1.default)().crypto.randomUUID()}`);
        const errno = wasi.path_link(rootFd, wasi_1.Lookupflags.none, oldPath.$ptr, oldPath.byteLength, rootFd, newPath.$ptr, newPath.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.nosys);
    });
    test('path_readlink', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        FileSystem.close(fd);
        const path = memory.allocString(filename);
        const buffer = memory.alloc(1024);
        const bufUsed = memory.allocUint32();
        const errno = wasi.path_readlink(rootFd, path.$ptr, path.byteLength, buffer.$ptr, buffer.byteLength, bufUsed.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.nolink);
    });
    test('path_remove_directory', () => {
        const memory = createMemory();
        const foldername = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        FileSystem.createFolder(memory, rootFd, foldername);
        const path = memory.allocString(foldername);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        let errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(filestat.filetype, wasi_1.Filetype.directory);
        errno = wasi.path_remove_directory(rootFd, path.$ptr, path.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.noent);
    });
    test('path_rename', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        FileSystem.close(fd);
        const oldPath = memory.allocString(filename);
        const newPath = memory.allocString(`/tmp/${(0, ral_1.default)().crypto.randomUUID()}`);
        let errno = wasi.path_rename(rootFd, oldPath.$ptr, oldPath.byteLength, rootFd, newPath.$ptr, newPath.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, oldPath.$ptr, oldPath.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.noent);
        errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, newPath.$ptr, newPath.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
    });
    test('path_rename - open file descriptor', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const oldPath = memory.allocString(filename);
        const newPath = memory.allocString(`/tmp/${(0, ral_1.default)().crypto.randomUUID()}`);
        let errno = wasi.path_rename(rootFd, oldPath.$ptr, oldPath.byteLength, rootFd, newPath.$ptr, newPath.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const stat = FileSystem.stat(memory, fd);
        assert_1.default.strictEqual(stat.filetype, wasi_1.Filetype.regular_file);
        FileSystem.close(fd);
    });
    test('path_symlink', () => {
        // VS Code has no symlink support. So we can only test
        // that the call is processed correctly.
        const memory = createMemory();
        const oldPath = memory.allocString(`/tmp/${(0, ral_1.default)().crypto.randomUUID()}`);
        const newPath = memory.allocString(`/tmp/${(0, ral_1.default)().crypto.randomUUID()}`);
        const errno = wasi.path_symlink(oldPath.$ptr, oldPath.byteLength, rootFd, newPath.$ptr, newPath.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.nosys);
    });
    test('path_unlink_file', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        FileSystem.close(fd);
        const path = memory.allocString(filename);
        let errno = wasi.path_unlink_file(rootFd, path.$ptr, path.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.noent);
    });
    test('path_unlink_file - open file descriptor', () => {
        const memory = createMemory();
        const filename = `/tmp/${(0, ral_1.default)().crypto.randomUUID()}`;
        const content = 'Hello World';
        const fd = FileSystem.createFile(memory, rootFd, filename, content);
        const newOffset = memory.allocBigUint64();
        let errno = wasi.fd_seek(fd, 0n, wasi_1.Whence.set, newOffset.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        assert_1.default.strictEqual(newOffset.value, 0n);
        const path = memory.allocString(filename);
        errno = wasi.path_unlink_file(rootFd, path.$ptr, path.byteLength);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const filestat = memory.allocStruct(wasi_1.Filestat);
        errno = wasi.fd_filestat_get(fd, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.success);
        const bytes = FileSystem.read(memory, fd);
        assert_1.default.strictEqual(decoder.decode(bytes), content);
        FileSystem.close(fd);
        errno = wasi.fd_filestat_get(fd, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.badf);
        errno = wasi.path_filestat_get(rootFd, wasi_1.Lookupflags.none, path.$ptr, path.byteLength, filestat.$ptr);
        assert_1.default.strictEqual(errno, wasi_1.Errno.noent);
    });
});
//# sourceMappingURL=wasi.worker.test.js.map