/// <reference path="../../typings/webAssemblyCommon.d.ts" preserve="true" />
import { Event, Extension, ExtensionContext, Pseudoterminal, Uri } from 'vscode';
import { WasiProcess as InternalWasiProcess } from './preview1/process';
import type { AsyncDirectoryHandle, CoreModuleLoader, OpaqueImportScope, Preview2ComponentFactory, Preview3ComponentFactory, Preview3RunOptions } from './preview3Types';
export interface Environment {
    [key: string]: string;
}
export interface TerminalOptions {
    /**
     * The encoding to use when converting bytes to characters for the terminal.
     */
    encoding?: 'utf-8';
    /**
     * Enables a history stack for the terminal.
     */
    history?: boolean;
}
export declare enum PseudoterminalState {
    /**
     * The pseudoterminal is not in use.
     */
    free = 1,
    /**
     *  The pseudoterminal is in use however no process is currently running.
     */
    idle = 2,
    /**
     * The pseudoterminal is in use and a process is currently running.
     */
    busy = 3
}
export interface PseudoterminalStateChangeEvent {
    old: PseudoterminalState;
    new: PseudoterminalState;
}
/**
 * A special pseudo terminal that has support for reading and writing.
 *
 * This interface is not intended to be implemented. Instances of this
 * interface are available via `Wasm.createPseudoterminal`.
 */
export interface WasmPseudoterminal extends Pseudoterminal {
    /**
     * Fires if Ctrl+C is pressed in the terminal.
     */
    readonly onDidCtrlC: Event<void>;
    /**
     * Fires when any key is pressed in the terminal and the
     * terminal mode is idle.
     */
    readonly onAnyKey: Event<void>;
    /**
     * Fires when the terminal state changes.
     */
    readonly onDidChangeState: Event<PseudoterminalStateChangeEvent>;
    /**
     * Fires when the terminal got closed by a user actions.
     */
    readonly onDidCloseTerminal: Event<void>;
    /**
     * Stdio descriptors of the terminal.
     */
    readonly stdio: Stdio;
    /**
     * Set the terminal state.
     *
     * @param state The state to set.
     */
    setState(state: PseudoterminalState): void;
    /**
     * Get the terminal state.
     */
    getState(): PseudoterminalState;
    /**
     * Set the terminal name.
     *
     * @param name The name to set.
     */
    setName(name: string): void;
    /**
     * Reads a line from the terminal.
     */
    readline(): Promise<string>;
    /**
     * Reads bytes from the terminal.
     * @param maxBytesToRead The maximum number of bytes to read.
     */
    read(maxBytesToRead: number, encoding?: 'utf-8'): Promise<Uint8Array>;
    /**
     * Write a string to the terminal.
     *
     * @param str The string to write to the terminal.
     */
    write(str: string): Promise<void>;
    /**
     * Writes bytes to the terminal using the given encoding.
     *
     * @param chunk The bytes to write to the terminal.
     */
    write(chunk: Uint8Array, encoding?: 'utf-8'): Promise<number>;
    /**
     * Write a prompt to the terminal.
     *
     * @param prompt The prompt to write to the terminal.
     */
    prompt(prompt: string): Promise<void>;
}
/**
 * A writable stream.
 *
 * This interface is not intended to be implemented. Instances of this
 * interface are available via `Wasm.createWritable`.
 */
export interface Writable {
    /**
     * Write some data to the stream.
     * @param chunk The data to write.
     */
    write(chunk: Uint8Array): Promise<void>;
    /**
     * Write a string to the stream.
     * @param chunk The string to write.
     * @param encoding The encoding to use to convert to a binary format.
     */
    write(chunk: string, encoding?: 'utf-8'): Promise<void>;
}
/**
 * A readable stream.
 *
 * This interface is not intended to be implemented. Instances of this
 * interface are available via `Wasm.createReadable`.
 */
export interface Readable {
    /**
     * Pauses the stream.
     *
     * @param flush If `true` the stream will be flushed before pausing.
     */
    pause(flush?: boolean): void;
    /**
     * Resumes the stream.
     */
    resume(): void;
    /**
     * Fires when data is available.
     */
    onData: Event<Uint8Array>;
}
/**
 * Flags used to open a file.
 */
export declare namespace OpenFlags {
    /**
     * No flags.
     */
    const none = 0;
    /**
     * Create file if it does not exist.
     */
    const create: number;
    /**
     * Fail if not a directory.
     */
    const directory: number;
    /**
     * Fail if file already exists.
     */
    const exclusive: number;
    /**
     * Truncate file to size 0.
     */
    const truncate: number;
}
export type OpenFlags = number;
/**
 * A stdio descriptor denoting a file in a WASM
 * file system.
 */
export type StdioFileDescriptor = {
    kind: 'file';
    path: string;
    openFlags?: OpenFlags;
};
/**
 * A stdio descriptor denoting a WASM Pseudo terminal.
 */
export type StdioTerminalDescriptor = {
    kind: 'terminal';
    terminal: WasmPseudoterminal;
};
/**
 * A stdio descriptor denoting a pipe that is used to
 * write to the WASM process.
 */
export type StdioPipeInDescriptor = {
    kind: 'pipeIn';
    pipe?: Writable;
    /**
     * Whether reads from an empty pipe fail with `EAGAIN` instead of waiting
     * for data. Defaults to `false`.
     */
    nonBlocking?: boolean;
};
/**
 * A stdio descriptor denoting a pipe that is used to
 * read from the WASM process.
 */
export type StdioPipeOutDescriptor = {
    kind: 'pipeOut';
    pipe?: Readable;
};
/**
 * A stdio descriptor denoting the console.
 */
export type StdioConsoleDescriptor = {
    kind: 'console';
};
/**
 * Stdio setup for a WASM process.
 */
export type Stdio = {
    in?: StdioFileDescriptor | StdioTerminalDescriptor | StdioPipeInDescriptor;
    out?: StdioFileDescriptor | StdioTerminalDescriptor | StdioConsoleDescriptor | StdioPipeOutDescriptor;
    err?: StdioFileDescriptor | StdioTerminalDescriptor | StdioConsoleDescriptor | StdioPipeOutDescriptor;
};
/**
 * A descriptor signaling that the workspace folder is mapped as `/workspace` or in case of a
 * multi-root workspace each folder is mapped as `/workspaces/folder-name`.
 */
export type WorkspaceFolderDescriptor = {
    kind: 'workspaceFolder';
};
/**
 * A descriptor signaling that the extension location is mapped under the given
 * mount point.
 */
export type ExtensionLocationDescriptor = {
    kind: 'extensionLocation';
    extension: ExtensionContext | Extension<any>;
    path: string;
    mountPoint: string;
};
/**
 * A descriptor signaling that a VS Code file system is mapped under the given
 * mount point.
 */
export type VSCodeFileSystemDescriptor = {
    kind: 'vscodeFileSystem';
    uri: Uri;
    mountPoint: string;
};
/**
 * A descriptor signaling that an in-memory file system is mapped under the given
 * mount point.
 */
export type MemoryFileSystemDescriptor = {
    kind: 'memoryFileSystem';
    fileSystem: MemoryFileSystem;
    mountPoint: string;
};
/**
 * The union of all mount point descriptors.
 */
export type MountPointDescriptor = WorkspaceFolderDescriptor | ExtensionLocationDescriptor | VSCodeFileSystemDescriptor | MemoryFileSystemDescriptor;
/**
 * Options for a WASM process.
 */
export type BaseProcessOptions = {
    /**
     * The encoding to use when decoding strings from and to the WASM layer.
     *
     * Currently we only have support for utf-8 since this is the only encoding
     * that browsers currently support natively.
     */
    encoding?: 'utf-8';
    /**
     * Command line arguments accessible in the WASM.
     */
    args?: (string | Uri)[];
    /**
     * The environment accessible in the WASM.
     */
    env?: Environment;
    /**
     * Stdio setup
     */
    stdio?: Stdio;
    /**
     * Whether the WASM/WASI API should be traced or not.
     */
    trace?: boolean;
};
export type MountPointOptions = {
    /**
     * How VS Code files systems are mapped into the WASM/WASI file system.
     */
    mountPoints?: MountPointDescriptor[];
};
export type RootFileSystemOptions = {
    /**
     * The root file system that is used by the WASM process.
     */
    rootFileSystem?: RootFileSystem;
};
export type ProcessOptions = BaseProcessOptions & (MountPointOptions | RootFileSystemOptions);
/**
 * A WASM process.
 */
export interface WasmProcess {
    /**
     * The stdin of the WASM process or undefined if not available.
     */
    readonly stdin: Writable | undefined;
    /**
     * The stdout of the WASM process or undefined if not available.
     */
    readonly stdout: Readable | undefined;
    /**
     * The stderr of the WASM process or undefined if not available.
     */
    readonly stderr: Readable | undefined;
    /**
     * Runs the Wasm process.
     */
    run(): Promise<number>;
    /**
     * Terminate the Wasm process.
     */
    terminate(): Promise<number>;
}
export declare enum Filetype {
    /**
     * The type of the file descriptor or file is unknown or is different from
     * any of the other types specified.
     */
    unknown = 0,
    /**
     * The file descriptor or file refers to a directory inode.
     */
    directory = 1,
    /**
     * The file descriptor or file refers to a regular file inode.
     */
    regular_file = 2,
    /**
     * The file descriptor or file refers to a character device.
     */
    character_device = 3
}
/**
 * The memory file system.
 */
export interface MemoryFileSystem {
    createDirectory(path: string): void;
    createFile(path: string, content: Uint8Array | {
        size: bigint;
        reader: () => Promise<Uint8Array>;
    }): void;
    createReadable(path: string): Readable;
    createWritable(path: string, encoding?: 'utf-8'): Writable;
}
export interface RootFileSystem {
    /**
     * Maps a given absolute path in the WASM filesystem back to a VS Code URI.
     * Returns undefined if the path cannot be mapped.
     *
     * @param path the absolute path (e.g. /workspace/file.txt)
     */
    toVSCode(path: string): Promise<Uri | undefined>;
    /**
     * Maps a given VS Code URI to an absolute path in the WASM filesystem.
     * Returns undefined if the URI cannot be mapped.
     *
     * @param uri the VS Code URI
     */
    toWasm(uri: Uri): Promise<string | undefined>;
    /**
     * Stats the file / folder at the given absolute path.
     *
     * @param path the absolute path
     */
    stat(path: string): Promise<{
        filetype: Filetype;
    }>;
}
export interface Wasm {
    /**
     * The version of the WASM API following semver semantics.
     *
     * @deprecated use versions instead.
     */
    readonly version: string;
    /**
     * The version of the WASM API and the extension version following semver semantics.
     */
    readonly versions: {
        api: number;
        extension: string;
    };
    /**
     * Creates a new pseudoterminal.
     *
     * @param options Additional options for the terminal.
     */
    createPseudoterminal(options?: TerminalOptions): WasmPseudoterminal;
    /**
     * Creates a new in-memory file system.
     */
    createMemoryFileSystem(): Promise<MemoryFileSystem>;
    /**
     * Creates a new WASM file system.
     */
    createRootFileSystem(descriptors: MountPointDescriptor[]): Promise<RootFileSystem>;
    /**
     * Creates a new readable stream.
     */
    createReadable(): Readable;
    /**
     * Creates a new writable stream.
     */
    createWritable(encoding?: 'utf-8'): Writable;
    /**
     * Creates a new writable stream. If EOT is enabled the stream will
     * close if the EOT character is written to the stream.
     */
    createWritable(options: {
        eot?: boolean;
        encoding?: 'utf-8';
    }): Writable;
    /**
     * Creates a new WASM process.
     *
     * @param name The name of the process. Will be available as `argv[0]`.
     * @param module The WASM module to run.
     * @param options Additional options for the process.
     */
    createProcess(name: string, module: WebAssembly.Module | Promise<WebAssembly.Module>, options?: ProcessOptions): Promise<WasmProcess>;
    /**
     * Creates a new WASM process.
     *
     * @param name The name of the process. Will be available as `argv[0]`.
     * @param module The WASM module to run.
     * @param memory The memory descriptor for the WASM module.
     * @param options Additional options for the process.
     */
    createProcess(name: string, module: WebAssembly.Module | Promise<WebAssembly.Module>, memory: WebAssembly.MemoryDescriptor | WebAssembly.Memory, options?: ProcessOptions): Promise<WasmProcess>;
    /**
     * Compiles a Webassembly module from the given source. In the Web the
     * implementation uses streaming, on the desktop the bits are first
     * loaded into memory.
     *
     * @param source The source to compile.
     */
    compile(source: Uri): Promise<WebAssembly.Module>;
}
/**
 * Preview 3 (and Preview 2 compatibility) component execution, additive to
 * the Preview 1 `Wasm` API. Loading the bytecodealliance shims is deferred
 * to first use via dynamic `import()`, since `./preview3` is an ES module
 * and this file compiles to CommonJS.
 */
export interface Preview3Namespace {
    createImportScope(options: unknown): Promise<OpaqueImportScope>;
    runCommand(factory: Preview3ComponentFactory<Record<string, unknown>>, getCoreModule: CoreModuleLoader, createImports: () => OpaqueImportScope | Promise<OpaqueImportScope>, options?: Preview3RunOptions): Promise<number>;
    createPreview2ImportScope(options: unknown): Promise<OpaqueImportScope>;
    runPreview2Component<TExports, TResult>(factory: Preview2ComponentFactory<Record<string, unknown>, TExports>, getCoreModule: CoreModuleLoader, createImports: () => OpaqueImportScope | Promise<OpaqueImportScope>, use: (exports: TExports) => TResult | Promise<TResult>): Promise<TResult>;
    /** An `adapter` for a Preview 2/3 import scope's `filesystem` option, backed by `AsyncDirectoryHandle` preopens. */
    createFilesystemAdapter(): Promise<unknown>;
    /** A `preopens` entry for a Preview 2/3 import scope's `filesystem` option. */
    loadDirectoryCapability(handle: AsyncDirectoryHandle): Promise<unknown>;
    /** A purely in-memory `AsyncDirectoryHandle`, for mounts that don't need to persist past one invocation. */
    createInMemoryDirectoryHandle(): Promise<AsyncDirectoryHandle>;
    /**
     * A `{ adapter, preopens }` pair for a Preview 2/3 import scope's
     * `filesystem` option, backed by the *same* `FileSystemDeviceDriver`
     * instance a wasip1 `createRootFileSystem`/`createProcess` mount of
     * `uri` would use (driver instances are cached by URI in `kernel.ts`).
     * Unlike `createFilesystemAdapter`/`loadDirectoryCapability`, file
     * content is read/written live against that shared driver rather than
     * mirrored into memory - directory structure is still a snapshot taken
     * at call time. See `preview3/deviceDriverFilesystemAdapter.ts`.
     */
    createDeviceDriverFilesystemAdapter(uri: Uri): Promise<{
        adapter: unknown;
        capability: unknown;
    }>;
    /**
     * A `{ adapter, capability }` pair like `createDeviceDriverFilesystemAdapter`, but backed by
     * the exact `FileSystemDeviceDriver` behind an already-created `RootFileSystem` (e.g. from
     * `createRootFileSystem`) rather than one looked up by `Uri`. Mount the result at `/` to give
     * a Preview 3 component the same live mounts - workspace folders, `MemoryFileSystem`
     * mounts, extension-contributed directories - that a wasip1 mount of `rootFileSystem`
     * already has.
     */
    createDeviceDriverFilesystemAdapterForRootFileSystem(rootFileSystem: RootFileSystem): Promise<{
        adapter: unknown;
        capability: unknown;
    }>;
}
/**
 * Extends `Wasm` with Preview 3 / Preview 2 component execution. Returned
 * only by `APILoader.load(2)`; existing `load()` / `load(1)` callers keep
 * getting a plain `Wasm` with unchanged behavior.
 */
export interface Wasm2 extends Wasm {
    readonly preview3: Preview3Namespace;
    /**
     * Creates an `AsyncDirectoryHandle` backed by `vscode.workspace.fs`, for
     * preopening a workspace folder into a Preview 2/3 component's filesystem.
     */
    createVSCodeDirectoryHandle(uri: Uri): AsyncDirectoryHandle;
}
interface ProcessConstructor {
    new (baseUri: Uri, programName: string, module: WebAssembly.Module | Promise<WebAssembly.Module>, memory: WebAssembly.Memory | WebAssembly.MemoryDescriptor | undefined, options: ProcessOptions | undefined): InternalWasiProcess;
}
interface Compile {
    (source: Uri): Promise<WebAssembly.Module>;
}
export declare class APILoader {
    private readonly context;
    private readonly processConstructor;
    private readonly compile;
    constructor(context: ExtensionContext, processConstructor: ProcessConstructor, compile: Compile);
    load(): Wasm;
    load(apiVersion: 1): Wasm;
    load(apiVersion: 2): Wasm2;
}
export {};
//# sourceMappingURL=api.d.ts.map