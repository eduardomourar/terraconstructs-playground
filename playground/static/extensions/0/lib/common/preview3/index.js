import { cli as cliShim, clocks, filesystem as filesystemShim, http, random, sockets } from '@bytecodealliance/preview3-shim';
import { cli as cliCompatShim, io as ioCompatShim, random as randomCompatShim } from '@bytecodealliance/preview2-shim';
export { AsyncDirectoryFilesystemAdapter, InMemoryDirectoryHandle, loadAsyncDirectoryCapability, writeAsyncDirectoryTree } from './asyncDirectoryFilesystem.js';
export { DeviceDriverFilesystemAdapter, loadDeviceDriverCapability } from './deviceDriverFilesystemAdapter.js';
const WASI_P3_VERSION = '0.3.0';
const WASI_P2_VERSION = '0.2.12';
export function createWasiPreview3ImportScope(options) {
    // `_setArgs`/`_setEnv`/`_setCwd`/`_setStdin`/`_setStdout`/`_setStderr` below, and
    // `filesystemShim.createFilesystem`'s own preopen setup, all mutate
    // `@bytecodealliance/preview2-shim`'s shared, process-wide singletons - the same ones every
    // Preview 3 component instantiated anywhere in this process reads from once it actually
    // runs. Deferred to the first read of `imports` below instead of performed here, at scope
    // *creation* time, so that even a caller who builds this scope ahead of actually running it
    // - instead of from inside `runCommand`'s own queued `createImports` callback, the only
    // place this is safe - cannot have a second, later-created scope's configuration silently
    // overwrite this one's before this one's guest actually starts: `runPreview3CommandQueued`
    // only reads `imports` once it already owns the shared execution queue slot, immediately
    // before instantiating the guest.
    let activated;
    const activate = () => {
        if (activated !== undefined) {
            return activated;
        }
        cliShim._setArgs(options.cli.arguments ?? []);
        cliShim._setEnv(options.cli.environment ?? {});
        cliShim._setCwd(options.cli.initialCwd ?? '/');
        // The shim types `blockingRead` as synchronous, but its caller awaits it, so a Promise works.
        cliShim._setStdin(options.cli.stdin);
        cliShim._setStdout(options.cli.stdout);
        cliShim._setStderr(options.cli.stderr);
        // `preview3-shim` vendors its own `preview2-shim` version, a separate module instance from
        // `cliCompatShim` below - its stderr singleton needs configuring too, or it defaults to console.
        cliCompatShim._setStderr(options.cli.stderr);
        const fs = filesystemShim.createFilesystem(options.filesystem);
        // Some wasip3 toolchains still lower stderr and random to wasi 0.2. Both versions share
        // one unversioned import name, so those two objects expose both shapes.
        const stderr = { ...cliShim.stderr, ...cliCompatShim.stderr };
        const randomRandom = { ...random.random, ...randomCompatShim.random };
        const imports = {
            'wasi:cli/environment': cliShim.environment,
            'wasi:cli/exit': cliShim.exit,
            'wasi:cli/stderr': stderr,
            'wasi:cli/stdin': cliShim.stdin,
            'wasi:cli/stdout': cliShim.stdout,
            'wasi:cli/terminal-input': cliShim.terminalInput,
            'wasi:cli/terminal-output': cliShim.terminalOutput,
            'wasi:cli/terminal-stderr': cliShim.terminalStderr,
            'wasi:cli/terminal-stdin': cliShim.terminalStdin,
            'wasi:cli/terminal-stdout': cliShim.terminalStdout,
            'wasi:cli/types': {},
            'wasi:clocks/monotonic-clock': clocks.monotonicClock,
            'wasi:clocks/system-clock': clocks.systemClock,
            'wasi:clocks/types': clocks.types,
            'wasi:filesystem/preopens': fs.preopens,
            'wasi:filesystem/types': fs.types,
            'wasi:http/client': http.client,
            'wasi:http/handler': http.handler,
            'wasi:http/types': http.types,
            'wasi:io/error': ioCompatShim.error,
            'wasi:io/streams': ioCompatShim.streams,
            'wasi:random/insecure-seed': random.insecureSeed,
            'wasi:random/insecure': random.insecure,
            'wasi:random/random': randomRandom,
            'wasi:sockets/ip-name-lookup': sockets.ipNameLookup,
            'wasi:sockets/types': sockets.types,
        };
        // JCO types retain interface versions, while generated runtime lookups omit them.
        const versionedImports = { ...imports };
        for (const [name, value] of Object.entries(imports)) {
            if (!name.startsWith('wasi:io/')) {
                versionedImports[`${name}@${WASI_P3_VERSION}`] = value;
            }
        }
        // The unversioned entries merge both shims. Versioned names must point at one shim.
        versionedImports[`wasi:cli/stderr@${WASI_P3_VERSION}`] = cliShim.stderr;
        versionedImports[`wasi:random/random@${WASI_P3_VERSION}`] = random.random;
        versionedImports[`wasi:cli/stderr@${WASI_P2_VERSION}`] = cliCompatShim.stderr;
        versionedImports[`wasi:io/error@${WASI_P2_VERSION}`] = ioCompatShim.error;
        versionedImports[`wasi:io/streams@${WASI_P2_VERSION}`] = ioCompatShim.streams;
        versionedImports[`wasi:random/random@${WASI_P2_VERSION}`] = randomCompatShim.random;
        activated = { fs, versionedImports };
        return activated;
    };
    return {
        get imports() {
            return activate().versionedImports;
        },
        // Drains unawaited stdout and stderr writes, which would otherwise be lost at exit.
        dispose: async () => {
            // Never activated (e.g. cancelled - see `runPreview3CommandQueued` - before
            // `imports` was ever read): nothing was configured, so there is nothing to flush
            // or tear down either.
            if (activated === undefined) {
                return;
            }
            try {
                await cliShim._shutdown();
            }
            finally {
                await activated.fs.dispose();
            }
        }
    };
}
const ABORT_GRACE_MS = 2000;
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
export function isPreview3HostSupported() {
    const host = WebAssembly;
    return typeof host.Suspending === 'function' && typeof host.promising === 'function';
}
function assertPreview3HostSupported() {
    if (!isPreview3HostSupported()) {
        throw new Error('WASI Preview 3 components require a host with WebAssembly JSPI support ' +
            '(WebAssembly.Suspending and WebAssembly.promising), which this VS Code host does not provide.');
    }
}
// The Preview 3 shim's CLI imports are shared singletons, so processes must not overlap.
let queuedProcess = Promise.resolve();
export async function runPreview3Command(factory, getCoreModule, createImports, options) {
    // Checked before anything else: queueing a command, walking a filesystem to build its
    // import scope, and so on are all wasted work if the guest could never actually run here.
    assertPreview3HostSupported();
    const signal = options?.signal;
    // `Preview3RunOptions.signal` only guarantees `aborted`/`reason`/event listeners - not
    // `AbortSignal.prototype.throwIfAborted`, which a minimal implementation may not have.
    if (signal?.aborted) {
        throw signal.reason ?? new Error('Aborted');
    }
    const previous = queuedProcess;
    let release;
    const finished = new Promise(resolve => { release = resolve; });
    queuedProcess = finished;
    try {
        await abortable(previous.then(() => 0), signal, 0);
        // `abortable`'s grace-0 rejection runs on a macrotask timer, so if `previous`
        // settles in the same turn the abort fired, the resolution above can win the race
        // and this line is reached despite the cancellation. Recheck explicitly so the
        // catch below releases the slot instead of instantiating a cancelled command.
        if (signal?.aborted) {
            throw signal.reason ?? new Error('Aborted');
        }
    }
    catch (error) {
        // Never started: this command never owned the shared CLI state, but its slot
        // must still stay held until `previous` truly finishes - releasing it early
        // would let the next queued command start alongside `previous`.
        void previous.then(release, release);
        throw error;
    }
    // `run` only settles once the guest has really finished running and its import
    // scope is disposed. The queue slot is released from `run` itself, never from
    // the `abortable` race below - so a guest that outlives the abort grace period
    // still owns the shared CLI/filesystem singletons until it is actually done,
    // and the next queued command cannot start while it might still touch them.
    //
    // This runtime has no way to actually terminate a running guest (that needs
    // terminable execution isolation, e.g. a Worker instantiating the component, which
    // nothing here sets up), so a guest with no cooperative cancellation point of its
    // own (not blocked on the now-closed stdin, say) can keep the queue held past its
    // abort grace period, blocking later commands until it does finish. That is a
    // known, deliberate trade-off: forcing the slot open instead would let the next
    // command replace the shared CLI/filesystem configuration while the old guest is
    // still running, corrupting both - worse than a stuck shell.
    const run = runPreview3CommandQueued(factory, getCoreModule, createImports, signal).finally(release);
    return abortable(run, signal, ABORT_GRACE_MS);
}
function abortable(promise, signal, graceMs) {
    if (signal === undefined) {
        return promise;
    }
    return new Promise((resolve, reject) => {
        let timer;
        const onAbort = () => {
            timer = setTimeout(() => reject(signal.reason ?? new Error('Aborted')), graceMs);
        };
        promise.then(resolve, reject).finally(() => {
            clearTimeout(timer);
            signal.removeEventListener('abort', onAbort);
        });
        if (signal.aborted) {
            onAbort();
        }
        else {
            signal.addEventListener('abort', onAbort, { once: true });
        }
    });
}
async function runPreview3CommandQueued(factory, getCoreModule, createImports, signal) {
    const scope = await createImports();
    let outcome;
    try {
        // `createImports()` above can itself take a while (e.g. Webshell's workspace walk), so
        // cancellation must be rechecked here, after the scope exists but before the guest
        // actually starts - otherwise a cancelled `cp`/`rm` could still run to completion and
        // modify files. The scope built above is still disposed below either way.
        if (signal?.aborted) {
            throw signal.reason ?? new Error('Aborted');
        }
        const component = await factory.instantiate(getCoreModule, scope.imports);
        // `instantiate()` above can itself take a while (loading or compiling the core
        // module), so cancellation must be rechecked here too, after the guest exists but
        // before it actually starts running - otherwise a cancelled `cp`/`rm` could still run
        // to completion and modify files. The scope built above is still disposed below
        // either way.
        if (signal?.aborted) {
            throw signal.reason ?? new Error('Aborted');
        }
        outcome = { ok: true, code: await component.run.run().then(() => 0, (error) => {
                if (isComponentExit(error)) {
                    return error.code;
                }
                throw error;
            }) };
    }
    catch (error) {
        outcome = { ok: false, error };
    }
    try {
        await scope.dispose();
    }
    catch (error) {
        // A failed flush means data may be lost. Report it unless the run already failed.
        if (outcome.ok) {
            outcome = { ok: false, error };
        }
    }
    if (!outcome.ok) {
        throw outcome.error;
    }
    return outcome.code;
}
function isComponentExit(error) {
    return error instanceof Error
        && 'exitError' in error
        && error.exitError === true
        && 'code' in error
        && typeof error.code === 'number';
}
//# sourceMappingURL=index.js.map