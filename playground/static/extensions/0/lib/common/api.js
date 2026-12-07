"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
/// <reference path="../../typings/webAssemblyCommon.d.ts" preserve="true" />
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.APILoader = exports.Filetype = exports.OpenFlags = exports.PseudoterminalState = void 0;
const fileDescriptor_1 = require("./fileDescriptor");
const fileSystem_1 = require("./fileSystem");
const kernel_1 = __importDefault(require("./kernel"));
const memoryFileSystemDriver_1 = require("./memoryFileSystemDriver");
const streams_1 = require("./preview1/streams");
const terminal_1 = require("./preview1/terminal");
const vscodeDirectoryHandle_1 = require("./vscodeDirectoryHandle");
var PseudoterminalState;
(function (PseudoterminalState) {
    /**
     * The pseudoterminal is not in use.
     */
    PseudoterminalState[PseudoterminalState["free"] = 1] = "free";
    /**
     *  The pseudoterminal is in use however no process is currently running.
     */
    PseudoterminalState[PseudoterminalState["idle"] = 2] = "idle";
    /**
     * The pseudoterminal is in use and a process is currently running.
     */
    PseudoterminalState[PseudoterminalState["busy"] = 3] = "busy";
})(PseudoterminalState || (exports.PseudoterminalState = PseudoterminalState = {}));
/**
 * Flags used to open a file.
 */
var OpenFlags;
(function (OpenFlags) {
    /**
     * No flags.
     */
    OpenFlags.none = 0;
    /**
     * Create file if it does not exist.
     */
    OpenFlags.create = 1 << 0;
    /**
     * Fail if not a directory.
     */
    OpenFlags.directory = 1 << 1;
    /**
     * Fail if file already exists.
     */
    OpenFlags.exclusive = 1 << 2;
    /**
     * Truncate file to size 0.
     */
    OpenFlags.truncate = 1 << 3;
})(OpenFlags || (exports.OpenFlags = OpenFlags = {}));
var Filetype;
(function (Filetype) {
    /**
     * The type of the file descriptor or file is unknown or is different from
     * any of the other types specified.
     */
    Filetype[Filetype["unknown"] = 0] = "unknown";
    /**
     * The file descriptor or file refers to a directory inode.
     */
    Filetype[Filetype["directory"] = 1] = "directory";
    /**
     * The file descriptor or file refers to a regular file inode.
     */
    Filetype[Filetype["regular_file"] = 2] = "regular_file";
    /**
     * The file descriptor or file refers to a character device.
     */
    Filetype[Filetype["character_device"] = 3] = "character_device";
})(Filetype || (exports.Filetype = Filetype = {}));
/**
 * Loads the ES module `preview3/` on first use.
 *
 * The `as string` cast keeps esbuild's static import (see `previewShimBrowserDistPlugin` in
 * `bin/esbuild.js`) and stops tsc from resolving the module under Node16 rules, where it fails.
 */
function loadPreview3Module() {
    return import('./preview3/index.js');
}
function loadPreview2Module() {
    return import('./preview2/preview2.js');
}
const preview3Namespace = {
    async createImportScope(options) {
        const mod = await loadPreview3Module();
        return mod.createWasiPreview3ImportScope(options);
    },
    async runCommand(factory, getCoreModule, createImports, options) {
        const mod = await loadPreview3Module();
        return mod.runPreview3Command(factory, getCoreModule, createImports, options);
    },
    async createPreview2ImportScope(options) {
        const mod = await loadPreview2Module();
        return mod.createWasiPreview2ImportScope(options);
    },
    async runPreview2Component(factory, getCoreModule, createImports, use) {
        const mod = await loadPreview2Module();
        return mod.runPreview2Component(factory, getCoreModule, createImports, use);
    },
    async createFilesystemAdapter() {
        const mod = await loadPreview3Module();
        return new mod.AsyncDirectoryFilesystemAdapter();
    },
    async loadDirectoryCapability(handle) {
        const mod = await loadPreview3Module();
        return mod.loadAsyncDirectoryCapability(handle);
    },
    async createInMemoryDirectoryHandle() {
        const mod = await loadPreview3Module();
        return new mod.InMemoryDirectoryHandle();
    },
    async createDeviceDriverFilesystemAdapter(uri) {
        const driver = await kernel_1.default.getOrCreateFileSystemByDescriptor(kernel_1.default.deviceDrivers, { kind: 'vscodeFileSystem', uri, mountPoint: '/' });
        const mod = await loadPreview3Module();
        const capability = await mod.loadDeviceDriverCapability(driver);
        return { adapter: new mod.DeviceDriverFilesystemAdapter(), capability };
    },
    async createDeviceDriverFilesystemAdapterForRootFileSystem(rootFileSystem) {
        const driver = rootFileSystem.getDeviceDriverFacade();
        const mod = await loadPreview3Module();
        const capability = await mod.loadDeviceDriverCapability(driver);
        return { adapter: new mod.DeviceDriverFilesystemAdapter(), capability };
    }
};
var MemoryDescriptor;
(function (MemoryDescriptor) {
    function is(value) {
        const candidate = value;
        return candidate && typeof candidate === 'object'
            && typeof candidate.initial === 'number'
            && (typeof candidate.maximum === 'number' || candidate.maximum === undefined)
            && (typeof candidate.shared === 'boolean' || candidate.shared === undefined);
    }
    MemoryDescriptor.is = is;
})(MemoryDescriptor || (MemoryDescriptor = {}));
var WasiCoreImpl;
(function (WasiCoreImpl) {
    function create(context, processConstructor, compile) {
        const version = context.extension.packageJSON?.version;
        if (typeof version !== 'string') {
            throw new Error(`Failed to determine extension version. Found ${version}`);
        }
        return {
            version,
            versions: { api: 1, extension: version },
            createPseudoterminal(options) {
                return new terminal_1.WasmPseudoterminalImpl(options);
            },
            createMemoryFileSystem() {
                return Promise.resolve(new memoryFileSystemDriver_1.MemoryFileSystem());
            },
            async createRootFileSystem(mountDescriptors) {
                const fileDescriptors = new fileDescriptor_1.FileDescriptors();
                const info = await kernel_1.default.createRootFileSystem(fileDescriptors, mountDescriptors);
                const result = new fileSystem_1.WasmRootFileSystemImpl(info, fileDescriptors);
                await result.initialize();
                return result;
            },
            createReadable() {
                return new streams_1.ReadableStream();
            },
            createWritable(optionsOrEncoding) {
                if (optionsOrEncoding === undefined) {
                    return new streams_1.WritableStream();
                }
                let ctor = streams_1.WritableStream;
                let encoding = undefined;
                if (typeof optionsOrEncoding === 'string') {
                    if (optionsOrEncoding !== 'utf-8') {
                        throw new Error(`Unsupported encoding: ${optionsOrEncoding}`);
                    }
                    encoding = optionsOrEncoding;
                }
                else {
                    if (optionsOrEncoding.encoding !== undefined && optionsOrEncoding.encoding !== 'utf-8') {
                        throw new Error(`Unsupported encoding: ${optionsOrEncoding.encoding}`);
                    }
                    encoding = optionsOrEncoding.encoding;
                    if (optionsOrEncoding.eot) {
                        ctor = streams_1.WritableStreamEOT;
                    }
                }
                return new ctor(encoding);
            },
            async createProcess(name, module, memoryOrOptions, optionsOrMapWorkspaceFolders) {
                let memory;
                let options;
                if (memoryOrOptions instanceof WebAssembly.Memory || MemoryDescriptor.is(memoryOrOptions)) {
                    memory = memoryOrOptions;
                    options = optionsOrMapWorkspaceFolders;
                }
                else {
                    options = memoryOrOptions;
                }
                const result = new processConstructor(context.extensionUri, name, module, memory, options);
                await result.initialize();
                return result;
            },
            compile
        };
    }
    WasiCoreImpl.create = create;
})(WasiCoreImpl || (WasiCoreImpl = {}));
class APILoader {
    context;
    processConstructor;
    compile;
    constructor(context, processConstructor, compile) {
        this.context = context;
        this.processConstructor = processConstructor;
        this.compile = compile;
    }
    load(apiVersion) {
        const wasm = WasiCoreImpl.create(this.context, this.processConstructor, this.compile);
        if (apiVersion === 2) {
            const wasm2 = {
                ...wasm,
                versions: { api: 2, extension: wasm.versions.extension },
                preview3: preview3Namespace,
                createVSCodeDirectoryHandle(uri) {
                    return (0, vscodeDirectoryHandle_1.createVSCodeDirectoryHandle)(uri);
                }
            };
            return wasm2;
        }
        return wasm;
    }
}
exports.APILoader = APILoader;
//# sourceMappingURL=api.js.map