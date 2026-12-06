import type { BrowserCliConfig } from '@bytecodealliance/preview2-shim/cli';
import type { OutputStreamHandler } from '@bytecodealliance/preview2-shim/io';
import type { BrowserFilesystemConfig } from '@bytecodealliance/preview2-shim/filesystem';
export type CoreModuleLoader = (path: string) => WebAssembly.Module | Promise<WebAssembly.Module>;
export type Preview2CliConfig = Omit<BrowserCliConfig, 'stdin' | 'stdout' | 'stderr'> & {
    stdin: {
        blockingRead(len: bigint): Uint8Array | Promise<Uint8Array>;
    };
    stdout: OutputStreamHandler;
    stderr: OutputStreamHandler;
};
/**
 * A wasip2 component's `instantiate`, as produced by `jco transpile
 * --instantiation async` - the host builds and injects `imports` itself,
 * rather than the component self-importing a shim's global singletons.
 */
export interface Preview2ComponentFactory<TImports extends object, TExports> {
    instantiate(getCoreModule: CoreModuleLoader, imports: TImports): TExports | Promise<TExports>;
}
export interface Preview2ImportScope<TImports extends object> {
    imports: TImports;
    dispose(): void | Promise<void>;
}
export interface Preview2ImportScopeOptions<TCapability> {
    cli: Preview2CliConfig;
    filesystem: BrowserFilesystemConfig<TCapability>;
}
/**
 * Builds a wasip2 (Preview 2) import scope for one component invocation.
 *
 * Unlike the Preview 3 shim, `@bytecodealliance/preview2-shim`'s `createCli`
 * and `createFilesystem` both return isolated namespaces rather than
 * mutating process-wide singletons, so concurrent wasip2 invocations - and
 * wasip2 running alongside wasip3 - don't need to be serialized against
 * each other.
 */
export declare function createWasiPreview2ImportScope<TCapability>(options: Preview2ImportScopeOptions<TCapability>): {
    imports: {
        'wasi:cli/environment': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-environment");
        'wasi:cli/exit': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-exit");
        'wasi:cli/stderr': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-stderr");
        'wasi:cli/stdin': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-stdin");
        'wasi:cli/stdout': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-stdout");
        'wasi:cli/terminal-input': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-terminal-input");
        'wasi:cli/terminal-output': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-terminal-output");
        'wasi:cli/terminal-stderr': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-terminal-stderr");
        'wasi:cli/terminal-stdin': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-terminal-stdin");
        'wasi:cli/terminal-stdout': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-cli-terminal-stdout");
        'wasi:clocks/monotonic-clock': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-clocks-monotonic-clock");
        'wasi:clocks/wall-clock': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-clocks-wall-clock");
        'wasi:filesystem/preopens': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-filesystem-preopens");
        'wasi:filesystem/types': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-filesystem-types");
        'wasi:http/incoming-handler': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-http-incoming-handler");
        'wasi:http/outgoing-handler': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-http-outgoing-handler");
        'wasi:http/types': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-http-types");
        'wasi:io/error': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-io-error");
        'wasi:io/poll': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-io-poll");
        'wasi:io/streams': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-io-streams");
        'wasi:random/insecure': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-random-insecure");
        'wasi:random/insecure-seed': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-random-insecure-seed");
        'wasi:random/random': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-random-random");
        'wasi:sockets/instance-network': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-instance-network");
        'wasi:sockets/ip-name-lookup': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-ip-name-lookup");
        'wasi:sockets/network': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-network");
        'wasi:sockets/tcp': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-tcp");
        'wasi:sockets/tcp-create-socket': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-tcp-create-socket");
        'wasi:sockets/udp': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-udp");
        'wasi:sockets/udp-create-socket': typeof import("@bytecodealliance/preview2-shim/interfaces/wasi-sockets-udp-create-socket");
    };
    dispose: () => Promise<void>;
};
/**
 * Instantiates a wasip2 component and invokes `use` with its exports; no
 * calling convention (e.g. a `run` export) is assumed, since wasip2
 * components aren't necessarily `wasi:cli/run` worlds.
 *
 * The import scope stays alive for the duration of `use`, since exports
 * (e.g. a CLI subcommand function) are typically called after
 * `instantiate` returns, not during it - disposing right after
 * `instantiate` would tear down the filesystem/stdio the export call
 * still needs.
 */
export declare function runPreview2Component<TImports extends object, TExports, TResult>(factory: Preview2ComponentFactory<TImports, TExports>, getCoreModule: CoreModuleLoader, createImports: () => Preview2ImportScope<TImports> | Promise<Preview2ImportScope<TImports>>, use: (exports: TExports) => TResult | Promise<TResult>): Promise<TResult>;
//# sourceMappingURL=preview2.d.ts.map