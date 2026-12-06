"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = create;
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
const vscode_1 = require("vscode");
const deviceDriver_1 = require("../deviceDriver");
const fileDescriptor_1 = require("../fileDescriptor");
const wasi_1 = require("./wasi");
const TerminalBaseRights = wasi_1.Rights.fd_read | wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.fd_write |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.poll_fd_readwrite;
const TerminalInheritingRights = 0n;
class TerminalFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.character_device, rights_base, rights_inheriting, fdflags, inode);
    }
    with(change) {
        return new TerminalFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
    }
}
function create(deviceId, terminal) {
    let inodeCounter = 0n;
    function createTerminalFileDescriptor(fd) {
        return new TerminalFileDescriptor(deviceId, fd, TerminalBaseRights, TerminalInheritingRights, 0, inodeCounter++);
    }
    const deviceDriver = {
        kind: deviceDriver_1.DeviceDriverKind.character,
        id: deviceId,
        uri: vscode_1.Uri.from({ scheme: 'wasi-terminal', authority: deviceId.toString() }),
        createStdioFileDescriptor(fd) {
            return createTerminalFileDescriptor(fd);
        },
        fd_fdstat_get(fileDescriptor, result) {
            result.fs_filetype = fileDescriptor.fileType;
            result.fs_flags = fileDescriptor.fdflags;
            result.fs_rights_base = fileDescriptor.rights_base;
            result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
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
        async fd_read(_fileDescriptor, buffers) {
            if (buffers.length === 0) {
                return 0;
            }
            const maxBytesToRead = buffers.reduce((prev, current) => prev + current.length, 0);
            const result = await terminal.read(maxBytesToRead);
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
        fd_write(_fileDescriptor, buffers) {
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
            return terminal.write(buffer);
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, deviceDriver);
}
//# sourceMappingURL=terminalDriver.js.map