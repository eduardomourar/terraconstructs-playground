"use strict";
/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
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
exports.ManageKind = void 0;
const vscode_1 = require("vscode");
const ral_1 = __importDefault(require("./ral"));
const wasi_1 = require("./preview1/wasi");
const ConsoleDriver = __importStar(require("./preview1/consoleDriver"));
const vscfs = __importStar(require("./vscodeFileSystemDriver"));
const extlocfs = __importStar(require("./extLocFileSystemDriver"));
const memfs = __importStar(require("./memoryFileSystemDriver"));
const vrfs = __importStar(require("./rootFileSystemDriver"));
class DeviceDriversImpl {
    devices;
    devicesByUri;
    constructor() {
        this.devices = new Map();
        this.devicesByUri = new Map();
    }
    add(driver) {
        this.devices.set(driver.id, driver);
        this.devicesByUri.set(driver.uri.toString(true), driver);
    }
    has(id) {
        return this.devices.has(id);
    }
    hasByUri(uri) {
        return this.devicesByUri.has(uri.toString(true));
    }
    get(id) {
        const driver = this.devices.get(id);
        if (driver === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.nxio);
        }
        return driver;
    }
    getByUri(uri) {
        const driver = this.devicesByUri.get(uri.toString(true));
        if (driver === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.nxio);
        }
        return driver;
    }
    remove(id) {
        const driver = this.devices.get(id);
        if (driver === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.nxio);
        }
        this.devices.delete(id);
        this.devicesByUri.delete(driver.uri.toString(true));
    }
    removeByUri(uri) {
        const key = uri.toString(true);
        const driver = this.devicesByUri.get(key);
        if (driver === undefined) {
            throw new wasi_1.WasiError(wasi_1.Errno.nxio);
        }
        this.devices.delete(driver.id);
        this.devicesByUri.delete(key);
    }
    get size() {
        return this.devices.size;
    }
    values() {
        return this.devices.values();
    }
    entries() {
        return this.devices.entries();
    }
    [Symbol.iterator]() {
        return this.entries();
    }
}
class LocalDeviceDrivers {
    nextDrivers;
    devices;
    devicesByUri;
    constructor(next) {
        this.nextDrivers = next;
        this.devices = new Map();
        this.devicesByUri = new Map();
    }
    add(driver) {
        this.devices.set(driver.id, driver);
        this.devicesByUri.set(driver.uri.toString(true), driver);
    }
    has(id) {
        if (this.nextDrivers.has(id)) {
            return true;
        }
        return this.devices.has(id);
    }
    hasByUri(uri) {
        if (this.nextDrivers.hasByUri(uri)) {
            return true;
        }
        return this.devicesByUri.has(uri.toString(true));
    }
    get(id) {
        const result = this.devices.get(id);
        if (result !== undefined) {
            return result;
        }
        return this.nextDrivers.get(id);
    }
    getByUri(uri) {
        const result = this.devicesByUri.get(uri.toString(true));
        if (result !== undefined) {
            return result;
        }
        return this.nextDrivers.getByUri(uri);
    }
    remove(id) {
        const driver = this.devices.get(id);
        if (driver !== undefined) {
            this.devices.delete(id);
            this.devicesByUri.delete(driver.uri.toString(true));
            return;
        }
        this.nextDrivers.remove(id);
    }
    removeByUri(uri) {
        const key = uri.toString(true);
        const driver = this.devicesByUri.get(key);
        if (driver !== undefined) {
            this.devices.delete(driver.id);
            this.devicesByUri.delete(key);
            return;
        }
        this.nextDrivers.removeByUri(uri);
    }
    get size() {
        return this.devices.size + this.nextDrivers.size;
    }
    entries() {
        let local = this.devices.entries();
        const next = this.nextDrivers.entries();
        const iterator = {
            [Symbol.iterator]: () => {
                return iterator;
            },
            next: () => {
                if (local !== undefined) {
                    const result = local.next();
                    if (!result.done) {
                        return result;
                    }
                    local = undefined;
                }
                return next.next();
            }
        };
        return iterator;
    }
    values() {
        let local = this.devices.values();
        const next = this.nextDrivers.values();
        const iterator = {
            [Symbol.iterator]: () => {
                return iterator;
            },
            next: () => {
                if (local !== undefined) {
                    const result = local.next();
                    if (!result.done) {
                        return result;
                    }
                    local = undefined;
                }
                return next.next();
            }
        };
        return iterator;
    }
    [Symbol.iterator]() {
        return this.entries();
    }
}
var ExtensionDataFileSystem;
(function (ExtensionDataFileSystem) {
    function is(value) {
        const candidate = value;
        return candidate && candidate.kind === 'extensionData' && typeof candidate.id === 'string' && typeof candidate.path === 'string' && typeof candidate.mountPoint === 'string';
    }
    ExtensionDataFileSystem.is = is;
})(ExtensionDataFileSystem || (ExtensionDataFileSystem = {}));
var FileSystem;
(function (FileSystem) {
    function is(value) {
        return ExtensionDataFileSystem.is(value);
    }
    FileSystem.is = is;
})(FileSystem || (FileSystem = {}));
function getSegments(path) {
    if (path.charAt(0) === '/') {
        path = path.substring(1);
    }
    if (path.charAt(path.length - 1) === '/') {
        path = path.substring(0, path.length - 1);
    }
    return path.normalize().split('/');
}
var MapDirDescriptors;
(function (MapDirDescriptors) {
    function isExtensionLocation(descriptor) {
        return descriptor.kind === 'extensionLocation';
    }
    MapDirDescriptors.isExtensionLocation = isExtensionLocation;
    function isMemoryDescriptor(descriptor) {
        return descriptor.kind === 'memoryFileSystem';
    }
    MapDirDescriptors.isMemoryDescriptor = isMemoryDescriptor;
    function isVSCodeFileSystemDescriptor(descriptor) {
        return descriptor.kind === 'vscodeFileSystem';
    }
    MapDirDescriptors.isVSCodeFileSystemDescriptor = isVSCodeFileSystemDescriptor;
    function getExtensionLocationKey(descriptor) {
        return vscode_1.Uri.joinPath(descriptor.extension.extensionUri, ...getSegments(descriptor.path));
    }
    MapDirDescriptors.getExtensionLocationKey = getExtensionLocationKey;
    function getMemoryKey(descriptor) {
        return descriptor.fileSystem.uri;
    }
    MapDirDescriptors.getMemoryKey = getMemoryKey;
    function getVScodeFileSystemKey(descriptor) {
        return descriptor.uri;
    }
    MapDirDescriptors.getVScodeFileSystemKey = getVScodeFileSystemKey;
    function key(descriptor) {
        switch (descriptor.kind) {
            case 'extensionLocation':
                return getExtensionLocationKey(descriptor);
            case 'memoryFileSystem':
                return getMemoryKey(descriptor);
            case 'vscodeFileSystem':
                return getVScodeFileSystemKey(descriptor);
            default:
                throw new Error(`Unknown MapDirDescriptor kind ${JSON.stringify(descriptor, undefined, 0)}`);
        }
    }
    MapDirDescriptors.key = key;
    function getDescriptors(descriptors) {
        const extensions = [];
        const vscodeFileSystems = [];
        const memoryFileSystems = [];
        if (descriptors === undefined) {
            return { extensions, vscodeFileSystems, memoryFileSystems: memoryFileSystems };
        }
        for (const descriptor of descriptors) {
            if (descriptor.kind === 'workspaceFolder') {
                const folders = vscode_1.workspace.workspaceFolders;
                if (folders !== undefined) {
                    if (folders.length === 1) {
                        vscodeFileSystems.push(mapWorkspaceFolder(folders[0], true));
                    }
                    else {
                        for (const folder of folders) {
                            vscodeFileSystems.push(mapWorkspaceFolder(folder, false));
                        }
                    }
                }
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
        return { extensions, vscodeFileSystems, memoryFileSystems: memoryFileSystems };
    }
    MapDirDescriptors.getDescriptors = getDescriptors;
    function mapWorkspaceFolder(folder, single) {
        const path = (0, ral_1.default)().path;
        const mountPoint = single
            ? path.join(path.sep, 'workspace')
            : path.join(path.sep, 'workspaces', folder.name);
        return { kind: 'vscodeFileSystem', uri: folder.uri, mountPoint };
    }
})(MapDirDescriptors || (MapDirDescriptors = {}));
var ManageKind;
(function (ManageKind) {
    ManageKind[ManageKind["no"] = 1] = "no";
    ManageKind[ManageKind["yes"] = 2] = "yes";
    ManageKind[ManageKind["default"] = 3] = "default";
})(ManageKind || (exports.ManageKind = ManageKind = {}));
class FileSystems {
    contributionIdToUri;
    contributedFileSystems;
    fileSystemDeviceDrivers;
    constructor() {
        this.contributionIdToUri = new Map();
        this.contributedFileSystems = new Map();
        this.fileSystemDeviceDrivers = new Map();
        // Handle workspace folders
        this.parseWorkspaceFolders();
        vscode_1.workspace.onDidChangeWorkspaceFolders(event => this.handleWorkspaceFoldersChanged(event));
        const fileSystems = this.parseFileSystems();
        for (const fileSystem of fileSystems) {
            this.contributedFileSystems.set(fileSystem.id.toString(), fileSystem.mapDir);
            this.contributionIdToUri.set(fileSystem.contributionId, fileSystem.id);
        }
        vscode_1.extensions.onDidChange(() => this.handleExtensionsChanged());
    }
    async getFileSystem(uri) {
        const key = uri.toString();
        let result = this.fileSystemDeviceDrivers.get(key);
        if (result !== undefined) {
            return result;
        }
        const mapDir = this.contributedFileSystems.get(key);
        if (mapDir !== undefined) {
            if (mapDir.kind === 'extensionLocation') {
                try {
                    const result = await this.createExtensionLocationFileSystem(mapDir);
                    this.fileSystemDeviceDrivers.set(key, result);
                }
                catch (error) {
                    return undefined;
                }
            }
        }
        return undefined;
    }
    async createRootFileSystem(fileDescriptors, descriptors) {
        const fileSystems = [];
        const preOpens = new Map();
        const { extensions, vscodeFileSystems, memoryFileSystems } = MapDirDescriptors.getDescriptors(descriptors);
        if (extensions.length > 0) {
            for (const descriptor of extensions) {
                const key = MapDirDescriptors.getExtensionLocationKey(descriptor);
                let fs = this.fileSystemDeviceDrivers.get(key.toString());
                if (fs === undefined) {
                    fs = await this.createExtensionLocationFileSystem(descriptor);
                    this.fileSystemDeviceDrivers.set(key.toString(), fs);
                }
                fileSystems.push(fs);
                preOpens.set(descriptor.mountPoint, fs);
            }
        }
        if (vscodeFileSystems.length > 0) {
            for (const descriptor of vscodeFileSystems) {
                const key = MapDirDescriptors.getVScodeFileSystemKey(descriptor);
                let fs = this.fileSystemDeviceDrivers.get(key.toString());
                if (fs === undefined) {
                    fs = vscfs.create(WasiKernel.nextDeviceId(), descriptor.uri, !(vscode_1.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
                    this.fileSystemDeviceDrivers.set(key.toString(), fs);
                }
                fileSystems.push(fs);
                preOpens.set(descriptor.mountPoint, fs);
            }
        }
        if (memoryFileSystems.length > 0) {
            for (const descriptor of memoryFileSystems) {
                const fs = memfs.create(WasiKernel.nextDeviceId(), descriptor.fileSystem);
                fileSystems.push(fs);
                preOpens.set(descriptor.mountPoint, fs);
            }
        }
        let needsRootFs = false;
        for (const mountPoint of preOpens.keys()) {
            if (mountPoint === '/') {
                if (preOpens.size > 1) {
                    throw new Error(`Cannot mount root directory when other directories are mounted as well.`);
                }
            }
            else {
                needsRootFs = true;
            }
        }
        const deviceDrivers = new DeviceDriversImpl();
        let result;
        if (needsRootFs) {
            const mountPoints = new Map(Array.from(preOpens.entries()));
            const fs = vrfs.create(WasiKernel.nextDeviceId(), fileDescriptors, mountPoints);
            preOpens.set('/', fs);
            fileSystems.push(fs);
            result = { kind: 'virtual', fileSystem: fs, deviceDrivers, preOpens };
        }
        else {
            result = { kind: 'single', fileSystem: fileSystems[0], deviceDrivers, preOpens };
        }
        for (const fs of fileSystems) {
            deviceDrivers.add(fs);
        }
        return result;
    }
    async getOrCreateFileSystemByDescriptor(deviceDrivers, descriptor, manage = ManageKind.default) {
        const key = MapDirDescriptors.key(descriptor);
        if (deviceDrivers.hasByUri(key)) {
            return deviceDrivers.getByUri(key);
        }
        let result = this.fileSystemDeviceDrivers.get(key.toString());
        if (result !== undefined) {
            deviceDrivers.add(result);
            return result;
        }
        if (MapDirDescriptors.isExtensionLocation(descriptor)) {
            result = await this.createExtensionLocationFileSystem(descriptor);
            if (manage === ManageKind.default) {
                manage = ManageKind.yes;
            }
        }
        else if (MapDirDescriptors.isMemoryDescriptor(descriptor)) {
            result = memfs.create(WasiKernel.nextDeviceId(), descriptor.fileSystem);
            if (manage === ManageKind.default) {
                manage = ManageKind.no;
            }
        }
        else if (MapDirDescriptors.isVSCodeFileSystemDescriptor(descriptor)) {
            result = vscfs.create(WasiKernel.nextDeviceId(), descriptor.uri, !(vscode_1.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
            if (manage === ManageKind.default) {
                manage = ManageKind.yes;
            }
        }
        if (result !== undefined && manage === ManageKind.yes) {
            this.fileSystemDeviceDrivers.set(key.toString(), result);
        }
        if (result === undefined) {
            throw new Error(`Unable to create file system for ${JSON.stringify(descriptor, undefined, 0)}`);
        }
        deviceDrivers.add(result);
        return result;
    }
    parseFileSystems() {
        const result = [];
        for (const extension of vscode_1.extensions.all) {
            const packageJSON = extension.packageJSON;
            const fileSystems = packageJSON?.contributes?.wasm?.fileSystems;
            if (fileSystems !== undefined) {
                for (const contribution of fileSystems) {
                    if (ExtensionDataFileSystem.is(contribution)) {
                        const mapDir = {
                            kind: 'extensionLocation',
                            extension: extension,
                            path: contribution.path,
                            mountPoint: contribution.mountPoint
                        };
                        const id = vscode_1.Uri.joinPath(extension.extensionUri, ...getSegments(contribution.path));
                        result.push({ id, contributionId: contribution.id, mapDir });
                    }
                }
            }
        }
        return result;
    }
    handleExtensionsChanged() {
        const oldFileSystems = new Map(this.contributedFileSystems.entries());
        const newFileSystems = new Map(this.parseFileSystems().map(fileSystem => [fileSystem.id.toString(), fileSystem.mapDir]));
        const added = new Map();
        for (const [id, newFileSystem] of newFileSystems) {
            if (oldFileSystems.has(id)) {
                oldFileSystems.delete(id);
            }
            else {
                added.set(id, newFileSystem);
            }
        }
        for (const [id, add] of added) {
            this.contributedFileSystems.set(id, add);
        }
        for (const id of oldFileSystems.keys()) {
            this.contributedFileSystems.delete(id);
            this.fileSystemDeviceDrivers.delete(id);
        }
    }
    parseWorkspaceFolders() {
        const folders = vscode_1.workspace.workspaceFolders;
        if (folders !== undefined) {
            for (const folder of folders) {
                const key = folder.uri.toString();
                if (!this.fileSystemDeviceDrivers.has(key)) {
                    const driver = vscfs.create(WasiKernel.nextDeviceId(), folder.uri, !(vscode_1.workspace.fs.isWritableFileSystem(folder.uri.scheme) ?? true));
                    this.fileSystemDeviceDrivers.set(key, driver);
                }
            }
        }
    }
    handleWorkspaceFoldersChanged(event) {
        for (const added of event.added) {
            const key = added.uri.toString();
            if (!this.fileSystemDeviceDrivers.has(key)) {
                const driver = vscfs.create(WasiKernel.nextDeviceId(), added.uri, !(vscode_1.workspace.fs.isWritableFileSystem(added.uri.scheme) ?? true));
                this.fileSystemDeviceDrivers.set(key, driver);
            }
        }
        for (const removed of event.removed) {
            const key = removed.uri.toString();
            this.fileSystemDeviceDrivers.delete(key);
        }
    }
    async createExtensionLocationFileSystem(descriptor) {
        let extensionUri = descriptor.extension.extensionUri;
        extensionUri = extensionUri.with({ path: (0, ral_1.default)().path.join(extensionUri.path, descriptor.path) });
        const paths = (0, ral_1.default)().path;
        const basename = paths.basename(descriptor.path);
        const dirname = paths.dirname(descriptor.path);
        const dirDumpFileUri = vscode_1.Uri.joinPath(descriptor.extension.extensionUri, dirname, `${basename}.dir.json`);
        try {
            const content = await vscode_1.workspace.fs.readFile(dirDumpFileUri);
            const dirDump = JSON.parse((0, ral_1.default)().TextDecoder.create().decode(content));
            const extensionFS = extlocfs.create(WasiKernel.nextDeviceId(), extensionUri, dirDump);
            return extensionFS;
        }
        catch (error) {
            (0, ral_1.default)().console.error(`Failed to read directory dump file ${dirDumpFileUri.toString()}: ${error}`);
            throw error;
        }
    }
}
var WasiKernel;
(function (WasiKernel) {
    let deviceCounter = 1n;
    function nextDeviceId() {
        return deviceCounter++;
    }
    WasiKernel.nextDeviceId = nextDeviceId;
    const fileSystems = new FileSystems();
    function getOrCreateFileSystemByDescriptor(deviceDrivers, descriptor) {
        return fileSystems.getOrCreateFileSystemByDescriptor(deviceDrivers, descriptor);
    }
    WasiKernel.getOrCreateFileSystemByDescriptor = getOrCreateFileSystemByDescriptor;
    function createRootFileSystem(fileDescriptors, descriptors) {
        return fileSystems.createRootFileSystem(fileDescriptors, descriptors);
    }
    WasiKernel.createRootFileSystem = createRootFileSystem;
    WasiKernel.deviceDrivers = new DeviceDriversImpl();
    // By default we have a console
    WasiKernel.console = ConsoleDriver.create(nextDeviceId());
    WasiKernel.deviceDrivers.add(WasiKernel.console);
    function createLocalDeviceDrivers() {
        return new LocalDeviceDrivers(WasiKernel.deviceDrivers);
    }
    WasiKernel.createLocalDeviceDrivers = createLocalDeviceDrivers;
})(WasiKernel || (WasiKernel = {}));
exports.default = WasiKernel;
//# sourceMappingURL=kernel.js.map