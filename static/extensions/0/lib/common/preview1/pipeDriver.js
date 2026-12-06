"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
const vscode_1 = require("vscode");
const deviceDriver_1 = require("../deviceDriver");
const fileDescriptor_1 = require("../fileDescriptor");
const wasi_1 = require("./wasi");
const PipeBaseRights = wasi_1.Rights.fd_read | wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.fd_write |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.poll_fd_readwrite;
const PipeInheritingRights = 0n;
class PipeFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.character_device, rights_base, rights_inheriting, fdflags, inode);
    }
    with(change) {
        return new PipeFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
    }
}
function create(deviceId, stdin, stdout, stderr, stdinFdflags = wasi_1.Fdflags.none) {
    let inodeCounter = 0n;
    function createPipeFileDescriptor(fd) {
        const fdflags = fd === 0 ? stdinFdflags : wasi_1.Fdflags.none;
        return new PipeFileDescriptor(deviceId, fd, PipeBaseRights, PipeInheritingRights, fdflags, inodeCounter++);
    }
    const deviceDriver = {
        kind: deviceDriver_1.DeviceDriverKind.character,
        id: deviceId,
        uri: vscode_1.Uri.from({ scheme: 'wasi-pipe', authority: deviceId.toString() }),
        createStdioFileDescriptor(fd) {
            if (fd === 0 && stdin !== undefined) {
                return createPipeFileDescriptor(fd);
            }
            else if (fd === 1 && stdout !== undefined) {
                return createPipeFileDescriptor(fd);
            }
            else if (fd === 2 && stderr !== undefined) {
                return createPipeFileDescriptor(fd);
            }
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        },
        fd_fdstat_get(fileDescriptor, result) {
            result.fs_filetype = fileDescriptor.fileType;
            result.fs_flags = fileDescriptor.fdflags;
            result.fs_rights_base = fileDescriptor.rights_base;
            result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
            return Promise.resolve();
        },
        fd_fdstat_set_flags(fileDescriptor, fdflags) {
            fileDescriptor.assertFdflags(fdflags);
            fileDescriptor.fdflags = fdflags;
            return Promise.resolve();
        },
        fd_filestat_get(fileDescriptor, result) {
            result.dev = fileDescriptor.deviceId;
            result.ino = fileDescriptor.inode;
            result.filetype = wasi_1.Filetype.character_device;
            result.nlink = 0n;
            result.size = 101n;
            const now = BigInt(Date.now());
            result.atim = now;
            result.ctim = now;
            result.mtim = now;
            return Promise.resolve();
        },
        async fd_read(fileDescriptor, buffers) {
            const maxBytesToRead = buffers.reduce((prev, current) => prev + current.length, 0);
            if (maxBytesToRead === 0) {
                return 0;
            }
            if (stdin === undefined) {
                throw new wasi_1.WasiError(wasi_1.Errno.badf);
            }
            if (wasi_1.Fdflags.nonblockOn(fileDescriptor.fdflags) && stdin.size === 0 && !stdin.ended) {
                throw new wasi_1.WasiError(wasi_1.Errno.again);
            }
            const result = await stdin.read('max', maxBytesToRead);
            let offset = 0;
            let totalBytesRead = 0;
            for (const buffer of buffers) {
                const toCopy = Math.min(buffer.length, result.length - offset);
                buffer.set(result.subarray(offset, offset + toCopy));
                offset += toCopy;
                totalBytesRead += toCopy;
                if (toCopy < buffer.length) {
                    break;
                }
            }
            return totalBytesRead;
        },
        async fd_write(fileDescriptor, buffers) {
            let buffer;
            if (buffers.length === 1) {
                buffer = buffers[0];
            }
            else {
                const byteLength = buffers.reduce((prev, current) => prev + current.length, 0);
                buffer = new Uint8Array(byteLength);
                let offset = 0;
                for (const item of buffers) {
                    buffer.set(item, offset);
                    offset = item.byteLength;
                }
            }
            if (fileDescriptor.fd === 1 && stdout !== undefined) {
                await stdout.write(buffer);
                return Promise.resolve(buffer.byteLength);
            }
            else if (fileDescriptor.fd === 2 && stderr !== undefined) {
                await stderr.write(buffer);
                return Promise.resolve(buffer.byteLength);
            }
            throw new wasi_1.WasiError(wasi_1.Errno.badf);
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, deviceDriver);
}
//# sourceMappingURL=pipeDriver.js.map