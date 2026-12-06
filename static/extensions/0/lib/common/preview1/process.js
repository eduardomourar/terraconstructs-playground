"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
/// <reference path="../../../typings/webAssemblyCommon.d.ts" preserve="true" />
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
exports.WasiProcess = void 0;
const ral_1 = __importDefault(require("../ral"));
const vscode_1 = require("vscode");
const fileDescriptor_1 = require("../fileDescriptor");
const vrfs = __importStar(require("../rootFileSystemDriver"));
const tdd = __importStar(require("./terminalDriver"));
const pdd = __importStar(require("./pipeDriver"));
const service_1 = require("./service");
const kernel_1 = __importDefault(require("../kernel"));
const wasi_1 = require("./wasi");
const streams_1 = require("./streams");
const fileSystem_1 = require("../fileSystem");
var MapDirDescriptor;
(function (MapDirDescriptor) {
    function getDescriptors(descriptors) {
        let workspaceFolders;
        const extensions = [];
        const vscodeFileSystems = [];
        const memoryFileSystems = [];
        if (descriptors === undefined) {
            return { workspaceFolders, extensions, vscodeFileSystems, memoryFileSystems };
        }
        for (const descriptor of descriptors) {
            if (descriptor.kind === 'workspaceFolder') {
                workspaceFolders = descriptor;
            }
            else if (descriptor.kind === 'extensionLocation') {
                extensions.push(descriptor);
            }
            else if (descriptor.kind === 'vscodeFileSystem') {
                vscodeFileSystems.push(descriptor);
            }
            else if (descriptor.kind === 'memoryFileSystem') {
                memoryFileSystems.push(descriptor);
            }
        }
        return { workspaceFolders, extensions, vscodeFileSystems, memoryFileSystems };
    }
    MapDirDescriptor.getDescriptors = getDescriptors;
})(MapDirDescriptor || (MapDirDescriptor = {}));
var MountPointOptions;
(function (MountPointOptions) {
    function is(value) {
        const candidate = value;
        return candidate && Array.isArray(candidate.mountPoints);
    }
    MountPointOptions.is = is;
})(MountPointOptions || (MountPointOptions = {}));
var RootFileSystemOptions;
(function (RootFileSystemOptions) {
    function is(value) {
        const candidate = value;
        return candidate && candidate.rootFileSystem instanceof fileSystem_1.WasmRootFileSystemImpl;
    }
    RootFileSystemOptions.is = is;
})(RootFileSystemOptions || (RootFileSystemOptions = {}));
let $channel;
function channel() {
    if ($channel === undefined) {
        $channel = vscode_1.window.createOutputChannel('Wasm Core', { log: true });
    }
    return $channel;
}
class WasiProcess {
    _state;
    programName;
    options;
    localDeviceDrivers;
    resolveCallback;
    threadIdCounter;
    fileDescriptors;
    environmentService;
    processService;
    preOpenDirectories;
    virtualRootFileSystem;
    _stdin;
    _stdout;
    _stderr;
    constructor(programName, options = {}) {
        this.programName = programName;
        let opt = Object.assign({}, options);
        delete opt.trace;
        if (options.trace === true) {
            this.options = Object.assign({}, opt, { trace: channel() });
        }
        else {
            this.options = Object.assign({}, opt, { trace: undefined });
        }
        this.threadIdCounter = 2;
        this.localDeviceDrivers = kernel_1.default.createLocalDeviceDrivers();
        this.fileDescriptors = new fileDescriptor_1.FileDescriptors();
        this.preOpenDirectories = new Map();
        this._state = 'created';
        this._stdin = undefined;
        this._stdout = undefined;
        this._stderr = undefined;
    }
    get stdin() {
        return this._stdin;
    }
    get stdout() {
        return this._stdout;
    }
    get stderr() {
        return this._stderr;
    }
    get state() {
        return this._state;
    }
    async initialize() {
        if (this._state !== 'created') {
            throw new Error('WasiProcess already initialized or running');
        }
        if (MountPointOptions.is(this.options)) {
            const { workspaceFolders, extensions, vscodeFileSystems, memoryFileSystems } = MapDirDescriptor.getDescriptors(this.options.mountPoints);
            if (workspaceFolders !== undefined) {
                const folders = vscode_1.workspace.workspaceFolders;
                if (folders !== undefined) {
                    if (folders.length === 1) {
                        await this.mapWorkspaceFolder(folders[0], true);
                    }
                    else {
                        for (const folder of folders) {
                            await this.mapWorkspaceFolder(folder, false);
                        }
                    }
                }
            }
            if (extensions.length > 0) {
                for (const descriptor of extensions) {
                    const extensionFS = await kernel_1.default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
                    this.preOpenDirectories.set(descriptor.mountPoint, extensionFS);
                }
            }
            if (vscodeFileSystems.length > 0) {
                for (const descriptor of vscodeFileSystems) {
                    const fs = await kernel_1.default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
                    this.preOpenDirectories.set(descriptor.mountPoint, fs);
                }
            }
            if (memoryFileSystems.length > 0) {
                for (const descriptor of memoryFileSystems) {
                    const dd = await kernel_1.default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, descriptor);
                    this.preOpenDirectories.set(descriptor.mountPoint, dd);
                }
            }
            let needsRootFs = false;
            for (const mountPoint of this.preOpenDirectories.keys()) {
                if (mountPoint === '/') {
                    if (this.preOpenDirectories.size > 1) {
                        throw new Error(`Cannot mount root directory when other directories are mounted as well.`);
                    }
                }
                else {
                    needsRootFs = true;
                }
            }
            if (needsRootFs) {
                const mountPoints = new Map(Array.from(this.preOpenDirectories.entries()));
                this.virtualRootFileSystem = vrfs.create(kernel_1.default.nextDeviceId(), this.fileDescriptors, mountPoints);
                this.preOpenDirectories.set('/', this.virtualRootFileSystem);
                this.localDeviceDrivers.add(this.virtualRootFileSystem);
            }
        }
        else if (RootFileSystemOptions.is(this.options)) {
            const devices = this.options.rootFileSystem.getDeviceDrivers();
            const preOpens = this.options.rootFileSystem.getPreOpenDirectories();
            this.virtualRootFileSystem = this.options.rootFileSystem.getVirtualRootFileSystem();
            for (const entry of preOpens) {
                this.preOpenDirectories.set(entry[0], entry[1]);
            }
            for (const device of devices) {
                this.localDeviceDrivers.add(device);
            }
        }
        const args = this.options.args !== undefined ? [] : undefined;
        if (this.options.args !== undefined && args !== undefined) {
            const path = (0, ral_1.default)().path;
            const uriToMountPoint = [];
            for (const [mountPoint, driver] of this.preOpenDirectories) {
                let vsc_uri = driver.uri.toString(true);
                if (!vsc_uri.endsWith(path.sep)) {
                    vsc_uri += path.sep;
                }
                uriToMountPoint.push([vsc_uri, mountPoint]);
            }
            for (const arg of this.options.args) {
                if (typeof arg === 'string') {
                    args.push(arg);
                }
                else if (arg instanceof vscode_1.Uri) {
                    const arg_str = arg.toString(true);
                    let mapped = false;
                    for (const [uri, mountPoint] of uriToMountPoint) {
                        if (arg_str.startsWith(uri)) {
                            args.push(path.join(mountPoint, arg_str.substring(uri.length)));
                            mapped = true;
                            break;
                        }
                    }
                    if (!mapped) {
                        throw new Error(`Could not map argument ${arg_str} to a mount point.`);
                    }
                }
                else {
                    throw new Error('Invalid argument type');
                }
            }
        }
        // Setup stdio file descriptors
        const con = { kind: 'console' };
        const stdio = Object.assign({ in: con, out: con, err: con }, this.options.stdio);
        await this.handleConsole(stdio);
        await this.handleTerminal(stdio);
        await this.handleFiles(stdio);
        await this.handlePipes(stdio);
        const noArgsOptions = Object.assign({}, this.options);
        delete noArgsOptions.args;
        const options = Object.assign({}, noArgsOptions, { args });
        this.environmentService = service_1.EnvironmentWasiService.create(this.fileDescriptors, this.programName, this.preOpenDirectories.entries(), options);
        this.processService = {
            proc_exit: async (_memory, exitCode) => {
                this._state = 'exiting';
                await this.procExit();
                this.resolveRunPromise(exitCode);
                return Promise.resolve(wasi_1.Errno.success);
            },
            thread_exit: async (_memory, tid) => {
                await this.threadEnded(tid);
                return Promise.resolve(wasi_1.Errno.success);
            },
            'thread-spawn': async (_memory, start_args) => {
                try {
                    const tid = this.threadIdCounter++;
                    const clock = service_1.Clock.create();
                    const wasiService = Object.assign({}, this.environmentService, service_1.ClockWasiService.create(clock), service_1.DeviceWasiService.create(this.localDeviceDrivers, this.fileDescriptors, clock, this.virtualRootFileSystem, options), this.processService);
                    await this.startThread(wasiService, tid, start_args);
                    return Promise.resolve(tid);
                }
                catch (error) {
                    return Promise.resolve(-1);
                }
            }
        };
        this._state = 'initialized';
    }
    async run() {
        if (this._state !== 'initialized') {
            throw new Error('WasiProcess is not initialized');
        }
        return new Promise(async (resolve, reject) => {
            this.resolveCallback = resolve;
            const clock = service_1.Clock.create();
            const wasiService = Object.assign({}, this.environmentService, service_1.ClockWasiService.create(clock), service_1.DeviceWasiService.create(this.localDeviceDrivers, this.fileDescriptors, clock, this.virtualRootFileSystem, this.options), this.processService);
            this.startMain(wasiService).catch(reject);
            this._state = 'running';
        }).then((exitCode) => {
            this._state = 'exited';
            return exitCode;
        });
    }
    async destroyStreams() {
        if (this._stdin !== undefined) {
            await this._stdin.destroy();
            this._stdin = undefined;
        }
        if (this._stdout !== undefined) {
            await this._stdout.destroy();
            this._stdout = undefined;
        }
        if (this._stderr !== undefined) {
            await this._stderr.destroy();
            this._stderr = undefined;
        }
    }
    async cleanupFileDescriptors() {
        // Dispose any resources that are still allocated with a file descriptor
        for (const fd of this.fileDescriptors.values()) {
            if (fd.dispose !== undefined) {
                await fd.dispose();
            }
        }
    }
    resolveRunPromise(exitCode) {
        if (this.resolveCallback !== undefined) {
            this.resolveCallback(exitCode);
        }
    }
    mapWorkspaceFolder(folder, single) {
        const path = (0, ral_1.default)().path;
        const mountPoint = single
            ? path.join(path.sep, 'workspace')
            : path.join(path.sep, 'workspaces', folder.name);
        return this.mapDirEntry(folder.uri, mountPoint);
    }
    async mapDirEntry(vscode_fs, mountPoint) {
        const fs = await kernel_1.default.getOrCreateFileSystemByDescriptor(this.localDeviceDrivers, { kind: 'vscodeFileSystem', uri: vscode_fs, mountPoint });
        this.preOpenDirectories.set(mountPoint, fs);
    }
    async handleConsole(stdio) {
        if (stdio.in.kind === 'console') {
            this.fileDescriptors.add(kernel_1.default.console.createStdioFileDescriptor(0));
        }
        if (stdio.out.kind === 'console') {
            this.fileDescriptors.add(kernel_1.default.console.createStdioFileDescriptor(1));
        }
        if (stdio.out.kind === 'console') {
            this.fileDescriptors.add(kernel_1.default.console.createStdioFileDescriptor(2));
        }
    }
    async handleTerminal(stdio) {
        const terminalDevices = new Map();
        if (stdio.in.kind === 'terminal') {
            this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.in.terminal).createStdioFileDescriptor(0));
        }
        if (stdio.out.kind === 'terminal') {
            this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.out.terminal).createStdioFileDescriptor(1));
        }
        if (stdio.err.kind === 'terminal') {
            this.fileDescriptors.add(this.getTerminalDevice(terminalDevices, stdio.err.terminal).createStdioFileDescriptor(2));
        }
    }
    getTerminalDevice(devices, terminal) {
        let result = devices.get(terminal);
        if (result === undefined) {
            result = tdd.create(kernel_1.default.nextDeviceId(), terminal);
            devices.set(terminal, result);
            this.localDeviceDrivers.add(result);
        }
        return result;
    }
    async handleFiles(stdio) {
        if (stdio.in.kind === 'file') {
            await this.handleFileDescriptor(stdio.in, 0);
        }
        if (stdio.out.kind === 'file') {
            await this.handleFileDescriptor(stdio.out, 1);
        }
        if (stdio.err.kind === 'file') {
            await this.handleFileDescriptor(stdio.err, 2);
        }
    }
    async handleFileDescriptor(descriptor, fd) {
        const preOpened = Array.from(this.preOpenDirectories.entries());
        for (const entry of preOpened) {
            const mountPoint = entry[0];
            if (mountPoint[mountPoint.length - 1] !== '/') {
                entry[0] = mountPoint + '/';
            }
        }
        preOpened.sort((a, b) => b[0].length - a[0].length);
        for (const preOpenEntry of preOpened) {
            const mountPoint = preOpenEntry[0];
            if (descriptor.path.startsWith(mountPoint)) {
                const driver = preOpenEntry[1];
                const fileDescriptor = await driver.createStdioFileDescriptor(wasi_1.Lookupflags.none, descriptor.path.substring(mountPoint.length), descriptor.openFlags, undefined, descriptor.openFlags, fd);
                this.fileDescriptors.add(fileDescriptor);
                break;
            }
        }
    }
    async handlePipes(stdio) {
        if (stdio.in.kind === 'pipeIn') {
            this._stdin = stdio.in.pipe ?? new streams_1.WritableStream(this.options.encoding);
        }
        if (stdio.out.kind === 'pipeOut') {
            this._stdout = stdio.out.pipe ?? new streams_1.ReadableStream();
        }
        if (stdio.err.kind === 'pipeOut') {
            this._stderr = stdio.err.pipe ?? new streams_1.ReadableStream();
        }
        if (this._stdin === undefined && this._stdout === undefined && this._stderr === undefined) {
            return;
        }
        const stdinFdflags = stdio.in.kind === 'pipeIn' && stdio.in.nonBlocking === true ? wasi_1.Fdflags.nonblock : wasi_1.Fdflags.none;
        const pipeDevice = pdd.create(kernel_1.default.nextDeviceId(), this._stdin, this._stdout, this._stderr, stdinFdflags);
        if (this._stdin !== undefined) {
            this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(0));
        }
        if (this._stdout !== undefined) {
            this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(1));
        }
        if (this._stderr !== undefined) {
            this.fileDescriptors.add(pipeDevice.createStdioFileDescriptor(2));
        }
        this.localDeviceDrivers.add(pipeDevice);
    }
}
exports.WasiProcess = WasiProcess;
//# sourceMappingURL=process.js.map