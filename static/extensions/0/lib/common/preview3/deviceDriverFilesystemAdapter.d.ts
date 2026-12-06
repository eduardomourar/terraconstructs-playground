import type { BrowserFilesystemDescriptor } from '@bytecodealliance/preview2-shim/filesystem';
import type { BrowserFilesystemAdapter } from '@bytecodealliance/preview3-shim/filesystem';
interface FdLike {
    readonly fd: number;
    readonly rights_inheriting?: bigint;
    readonly deviceId?: bigint;
}
interface FdProviderLike {
    next(): number;
}
interface ReaddirEntryLike {
    readonly d_type: number;
    readonly d_name: string;
}
interface FilestatLike {
    dev: bigint;
    ino: bigint;
    filetype: number;
    nlink: bigint;
    size: bigint;
    atim: bigint;
    mtim: bigint;
    ctim: bigint;
}
/** Structural subset of `FileSystemDeviceDriver`. */
export interface DriverLike {
    fd_readdir(fileDescriptor: FdLike): Promise<ReaddirEntryLike[]>;
    fd_pread(fileDescriptor: FdLike, offset: bigint, buffers: Uint8Array[]): Promise<number>;
    fd_pwrite(fileDescriptor: FdLike, offset: bigint, buffers: Uint8Array[]): Promise<number>;
    fd_close(fileDescriptor: FdLike): Promise<void>;
    fd_filestat_get(fileDescriptor: FdLike, result: FilestatLike): Promise<void>;
    fd_filestat_set_size(fileDescriptor: FdLike, size: bigint): Promise<void>;
    path_filestat_get(fileDescriptor: FdLike, flags: number, path: string, result: FilestatLike): Promise<void>;
    path_open(fileDescriptor: FdLike, dirflags: number, path: string, oflags: number, fs_rights_base: bigint, fs_rights_inheriting: bigint, fdflags: number, fdProvider: FdProviderLike): Promise<FdLike>;
    path_create_directory(fileDescriptor: FdLike, path: string): Promise<void>;
    path_unlink_file(fileDescriptor: FdLike, path: string): Promise<void>;
    path_remove_directory(fileDescriptor: FdLike, path: string): Promise<void>;
    path_rename(fileDescriptor: FdLike, oldPath: string, newFileDescriptor: FdLike, newPath: string): Promise<void>;
    fd_create_prestat_fd(fd: number): Promise<FdLike>;
}
interface TreeNode {
    name: string;
    parent?: TreeNode;
    readonly isDirectory: boolean;
    readonly children?: Map<string, TreeNode>;
    size: bigint;
    mtimeNs?: bigint;
    /** The driver that actually owns this node, captured once while walking (directories: the
     * `path_open` crossing into them; files: inherited from their parent). `renameAt` compares
     * this synchronously, before touching the tree, to reject a cross-mount rename the same way
     * a real cross-device rename would be - mounts within one `RootFileSystem` share a session,
     * so session identity alone can't tell them apart. */
    deviceId?: bigint;
    fd?: FdLike;
    opening?: Promise<FdLike>;
    created?: Promise<unknown>;
    /** Set by `renameAt` when this node wasn't open yet: the queued host `path_rename` call,
     * so a later first-time `ensureFd` waits for the rename to actually happen on the host
     * before opening the node under its new (already guest-visible) name - otherwise that
     * open could run first and fail with `no-entry`. */
    renamed?: Promise<unknown>;
    /** Set when `walk()` couldn't inspect this entry itself (permission error, dangling
     * symlink, ...). Accessing the entry rethrows this instead of silently working with
     * incomplete data or having taken down the whole capability load. */
    error?: unknown;
}
export interface DeviceDriverCapability {
    readonly driver: DriverLike;
    readonly fdProvider: FdProviderLike;
    readonly root: TreeNode;
}
/** Walk `driver`'s directory structure once, ready to hand to `DeviceDriverFilesystemAdapter.getRoot`. */
export declare function loadDeviceDriverCapability(driver: DriverLike): Promise<DeviceDriverCapability>;
export declare class DeviceDriverFilesystemAdapter implements BrowserFilesystemAdapter<DeviceDriverCapability> {
    #private;
    getRoot(capability: DeviceDriverCapability): BrowserFilesystemDescriptor;
    /** Waits for every queued mutation and write, closes the fds the adapter opened, and rethrows the first failure. */
    dispose(): Promise<void>;
}
export {};
//# sourceMappingURL=deviceDriverFilesystemAdapter.d.ts.map