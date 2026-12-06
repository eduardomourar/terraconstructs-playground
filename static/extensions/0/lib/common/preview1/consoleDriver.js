"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uri = void 0;
exports.create = create;
const wasi_1 = require("./wasi");
const deviceDriver_1 = require("../deviceDriver");
const fileDescriptor_1 = require("../fileDescriptor");
const ral_1 = __importDefault(require("../ral"));
const vscode_1 = require("vscode");
const ConsoleBaseRights = wasi_1.Rights.fd_read | wasi_1.Rights.fd_fdstat_set_flags | wasi_1.Rights.fd_write |
    wasi_1.Rights.fd_filestat_get | wasi_1.Rights.poll_fd_readwrite;
const ConsoleInheritingRights = 0n;
class ConsoleFileDescriptor extends fileDescriptor_1.BaseFileDescriptor {
    constructor(deviceId, fd, rights_base, rights_inheriting, fdflags, inode) {
        super(deviceId, fd, wasi_1.Filetype.character_device, rights_base, rights_inheriting, fdflags, inode);
    }
    with(change) {
        return new ConsoleFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
    }
}
exports.uri = vscode_1.Uri.from({ scheme: 'wasi-console', authority: 'f36f1dd6-913a-417f-a53c-360730fde485' });
function create(deviceId) {
    let inodeCounter = 0n;
    const decoder = (0, ral_1.default)().TextDecoder.create();
    function createConsoleFileDescriptor(fd) {
        return new ConsoleFileDescriptor(deviceId, fd, ConsoleBaseRights, ConsoleInheritingRights, 0, inodeCounter++);
    }
    const deviceDriver = {
        kind: deviceDriver_1.DeviceDriverKind.character,
        id: deviceId,
        uri: exports.uri,
        createStdioFileDescriptor(fd) {
            return createConsoleFileDescriptor(fd);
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
            (0, ral_1.default)().console.log(decoder.decode(buffer));
            return Promise.resolve(buffer.byteLength);
        }
    };
    return Object.assign({}, deviceDriver_1.NoSysDeviceDriver, deviceDriver);
}
//# sourceMappingURL=consoleDriver.js.map