import type { BrowserCliConfig } from '@bytecodealliance/preview2-shim/cli';
import type { OutputStreamHandler } from '@bytecodealliance/preview2-shim/io';
import type { BrowserFilesystemConfig } from '@bytecodealliance/preview3-shim/filesystem';
export { AsyncDirectoryFilesystemAdapter, InMemoryDirectoryHandle, loadAsyncDirectoryCapability, writeAsyncDirectoryTree } from './asyncDirectoryFilesystem.js';
export type { AsyncDirectoryCapability, AsyncDirectoryEntry, AsyncDirectoryHandle } from './asyncDirectoryFilesystem.js';
export { DeviceDriverFilesystemAdapter, loadDeviceDriverCapability } from './deviceDriverFilesystemAdapter.js';
export type { DeviceDriverCapability, DriverLike } from './deviceDriverFilesystemAdapter.js';
export type CoreModuleLoader = (path: string) => WebAssembly.Module | Promise<WebAssembly.Module>;
export type Preview3CliConfig = Omit<BrowserCliConfig, 'stdin' | 'stdout' | 'stderr'> & {
    stdin: {
        blockingRead(len: bigint): Uint8Array | Promise<Uint8Array>;
    };
    stdout: OutputStreamHandler;
    stderr: OutputStreamHandler;
};
export interface Preview3CommandExports {
    run: {
        run(): Promise<void>;
    };
}
export interface Preview3ComponentFactory<TImports extends object> {
    instantiate(getCoreModule: CoreModuleLoader, imports: TImports): Preview3CommandExports | Promise<Preview3CommandExports>;
}
export interface Preview3ImportScope<TImports extends object> {
    imports: TImports;
    dispose(): void | Promise<void>;
}
export interface Preview3ImportScopeOptions<TCapability> {
    cli: Preview3CliConfig;
    filesystem: BrowserFilesystemConfig<TCapability>;
}
export declare function createWasiPreview3ImportScope<TCapability>(options: Preview3ImportScopeOptions<TCapability>): {
    readonly imports: Record<string, unknown>;
    dispose: () => Promise<void>;
};
export interface Preview3RunOptions {
    /**
     * Cancels the command. A queued command never starts. A running command is
     * given `ABORT_GRACE_MS` to finish, for example after its stdin ends, before
     * the call rejects and the next queued command starts.
     */
    signal?: AbortSignal;
}
/**
 * Whether this host can run a WASI Preview 3 component.
 *
 * jco's `--instantiation async` glue (used for every Preview 3 component this runtime loads,
 * e.g. Webshell's coreutils) bridges the guest's synchronous calls onto this runtime's async
 * host functions using the WebAssembly JSPI proposal's `Suspending`/`promising` APIs. Nothing
 * else in a host's declared VS Code API version implies support for those - some browsers and
 * older Node/Electron builds that otherwise satisfy `engines.vscode` don't have them - so
 * support has to be checked here, explicitly, rather than assumed.
 */
export declare function isPreview3HostSupported(): boolean;
export declare function runPreview3Command<TImports extends object>(factory: Preview3ComponentFactory<TImports>, getCoreModule: CoreModuleLoader, createImports: () => Preview3ImportScope<TImports> | Promise<Preview3ImportScope<TImports>>, options?: Preview3RunOptions): Promise<number>;
//# sourceMappingURL=index.d.ts.map