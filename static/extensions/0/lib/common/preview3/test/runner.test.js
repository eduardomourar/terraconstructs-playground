import { strict as assert } from 'assert';
import { describe, it } from 'mocha';
import { InMemoryFilesystemAdapter } from '@bytecodealliance/preview2-shim/filesystem';
import { createWasiPreview3ImportScope, isPreview3HostSupported, runPreview3Command } from '../index.js';
describe('WASI Preview 3 runtime', () => {
    class TestComponentExit extends Error {
        exitError = true;
        code = 7;
    }
    it('returns zero when a command completes', async () => {
        const factory = {
            instantiate: async () => ({ run: { run: async () => undefined } })
        };
        const exitCode = await runPreview3Command(factory, async () => new WebAssembly.Module(new Uint8Array()), () => ({
            imports: {},
            dispose: () => undefined
        }));
        assert.equal(exitCode, 0);
    });
    it('returns the component exit code and disposes imports', async () => {
        let disposed = false;
        const factory = {
            instantiate: async () => ({
                run: {
                    run: async () => {
                        throw new TestComponentExit();
                    }
                }
            })
        };
        const exitCode = await runPreview3Command(factory, async () => new WebAssembly.Module(new Uint8Array()), () => ({
            imports: {},
            dispose: () => { disposed = true; }
        }));
        assert.equal(exitCode, 7);
        assert.equal(disposed, true);
    });
    it('propagates component failures and disposes imports', async () => {
        const failure = new Error('component failed');
        let disposed = false;
        const factory = {
            instantiate: async () => ({
                run: {
                    run: async () => {
                        throw failure;
                    }
                }
            })
        };
        await assert.rejects(runPreview3Command(factory, async () => new WebAssembly.Module(new Uint8Array()), () => ({
            imports: {},
            dispose: () => { disposed = true; }
        })), failure);
        assert.equal(disposed, true);
    });
    it('serializes processes that share the shim CLI imports', async () => {
        const events = [];
        let releaseFirst = () => undefined;
        const firstRun = new Promise(resolve => { releaseFirst = resolve; });
        const createFactory = (run) => ({
            instantiate: async () => ({ run: { run } })
        });
        const createScope = (name) => () => {
            events.push(`scope-${name}`);
            return { imports: {}, dispose: () => undefined };
        };
        const first = runPreview3Command(createFactory(async () => {
            events.push('run-first-start');
            await firstRun;
            events.push('run-first-end');
        }), async () => new WebAssembly.Module(new Uint8Array()), createScope('first'));
        const second = runPreview3Command(createFactory(async () => {
            events.push('run-second');
        }), async () => new WebAssembly.Module(new Uint8Array()), createScope('second'));
        await new Promise(resolve => setTimeout(resolve, 0));
        assert.deepEqual(events, ['scope-first', 'run-first-start']);
        releaseFirst();
        await Promise.all([first, second]);
        assert.deepEqual(events, ['scope-first', 'run-first-start', 'run-first-end', 'scope-second', 'run-second']);
    });
    it('rejects commands cancelled while queued without starting them, preserving order', async () => {
        const loader = async () => new WebAssembly.Module(new Uint8Array());
        const order = [];
        let releaseFirst;
        const firstRun = new Promise(resolve => { releaseFirst = resolve; });
        const slowFirst = {
            instantiate: async () => ({ run: { run: async () => { await firstRun; order.push('first'); } } })
        };
        const quick = {
            instantiate: async () => ({ run: { run: async () => { order.push('quick'); } } })
        };
        const scope = () => ({ imports: {}, dispose: () => undefined });
        const a = runPreview3Command(slowFirst, loader, scope);
        const cancelled = new AbortController();
        const b = runPreview3Command(quick, loader, scope, { signal: cancelled.signal });
        cancelled.abort();
        await assert.rejects(b);
        const c = runPreview3Command(quick, loader, scope);
        releaseFirst();
        assert.equal(await a, 0);
        assert.equal(await c, 0);
        // `b` never ran even though it lost its race to reject before `a` finished.
        assert.deepEqual(order, ['first', 'quick']);
    });
    it('cancels before instantiating the guest when the signal aborts while the import scope is still being built, but still disposes the scope', async () => {
        const loader = async () => new WebAssembly.Module(new Uint8Array());
        let instantiated = false;
        let disposed = false;
        const factory = {
            instantiate: async () => { instantiated = true; return { run: { run: async () => undefined } }; }
        };
        const abort = new AbortController();
        // Simulates a slow `createImports()` (e.g. Webshell's workspace walk) that is still
        // running when the signal aborts, so the abort is only observable once it resolves.
        const scope = async () => {
            abort.abort();
            return { imports: {}, dispose: () => { disposed = true; } };
        };
        await assert.rejects(runPreview3Command(factory, loader, scope, { signal: abort.signal }));
        assert.equal(instantiated, false);
        assert.equal(disposed, true);
    });
    it('cancels before running the guest when the signal aborts while instantiate() is still awaiting, but still disposes the scope', async () => {
        const loader = async () => new WebAssembly.Module(new Uint8Array());
        let ran = false;
        let disposed = false;
        const abort = new AbortController();
        const factory = {
            // Simulates a slow core-module load/compile that is still in flight when the
            // signal aborts, so the abort is only observable once instantiate() resolves.
            instantiate: async () => {
                abort.abort();
                return { run: { run: async () => { ran = true; } } };
            }
        };
        const scope = () => ({ imports: {}, dispose: () => { disposed = true; } });
        await assert.rejects(runPreview3Command(factory, loader, scope, { signal: abort.signal }));
        assert.equal(ran, false);
        assert.equal(disposed, true);
    });
    it('rejects the caller when a running command is aborted, without stopping the guest or releasing its queue slot early', async () => {
        const loader = async () => new WebAssembly.Module(new Uint8Array());
        let finishGuest;
        const guestFinished = new Promise(resolve => { finishGuest = resolve; });
        const slow = {
            instantiate: async () => ({ run: { run: async () => { await guestFinished; } } })
        };
        const quick = {
            instantiate: async () => ({ run: { run: async () => undefined } })
        };
        const scope = () => ({ imports: {}, dispose: () => undefined });
        const abort = new AbortController();
        let started = false;
        const first = runPreview3Command({ instantiate: async (...args) => { started = true; return slow.instantiate(...args); } }, loader, scope, { signal: abort.signal });
        // Give `first` a turn to actually start running before aborting it, so this
        // exercises an abort of a *running* command (grace period), not the separate
        // queued-cancellation race covered by the previous test.
        await new Promise(resolve => setTimeout(resolve, 0));
        assert.equal(started, true);
        const second = runPreview3Command(quick, loader, scope);
        abort.abort();
        await assert.rejects(first);
        // The guest is still "running" (unresolved) past the grace period: the slot
        // it owns must still be held, so `second` must not have started yet.
        let secondStarted = false;
        void second.then(() => { secondStarted = true; });
        await new Promise(resolve => setTimeout(resolve, 10));
        assert.equal(secondStarted, false);
        finishGuest();
        assert.equal(await second, 0);
    }).timeout(10000);
    it('reports a failed dispose when the command itself succeeded', async () => {
        const factory = {
            instantiate: async () => ({ run: { run: async () => undefined } })
        };
        await assert.rejects(runPreview3Command(factory, async () => new WebAssembly.Module(new Uint8Array()), () => ({
            imports: {},
            dispose: () => { throw new Error('flush failed'); }
        })), /flush failed/);
    });
    it('does not let a scope eagerly created before its turn in the queue have its configuration overwritten by a later scope', async () => {
        const loader = async () => new WebAssembly.Module(new Uint8Array());
        const observedArgs = [];
        const makeFactory = () => ({
            instantiate: async (_getCoreModule, imports) => {
                const environment = imports['wasi:cli/environment'];
                observedArgs.push(environment.getArguments());
                return { run: { run: async () => undefined } };
            }
        });
        const scopeOptions = (args) => ({
            cli: {
                arguments: args,
                environment: {},
                initialCwd: '/',
                stdin: { blockingRead: () => new Uint8Array() },
                stdout: { write: () => undefined },
                stderr: { write: () => undefined }
            },
            filesystem: { adapter: new InMemoryFilesystemAdapter(), preopens: {} }
        });
        // Both scopes are built here, eagerly, before either command has its turn in the
        // shared execution queue - the misuse `createWasiPreview3ImportScope`'s own comment
        // warns against. A caller that creates scopes ahead of time instead of from inside
        // `runCommand`'s own `createImports` callback must still not have one scope's
        // configuration silently overwrite another still-queued scope's.
        const scope1 = createWasiPreview3ImportScope(scopeOptions(['first']));
        const scope2 = createWasiPreview3ImportScope(scopeOptions(['second']));
        const first = runPreview3Command(makeFactory(), loader, () => scope1);
        const second = runPreview3Command(makeFactory(), loader, () => scope2);
        await Promise.all([first, second]);
        assert.deepEqual(observedArgs, [['first'], ['second']]);
    });
    it('reports that the host is supported when launched with WebAssembly JSPI (--experimental-wasm-jspi)', () => {
        assert.equal(isPreview3HostSupported(), true);
    });
    it('rejects with an actionable error instead of queueing or instantiating a guest on a host without WebAssembly JSPI', async () => {
        const host = WebAssembly;
        const originalSuspending = host.Suspending;
        const originalPromising = host.promising;
        let instantiated = false;
        const factory = {
            instantiate: async () => { instantiated = true; return { run: { run: async () => undefined } }; }
        };
        delete host.Suspending;
        delete host.promising;
        try {
            assert.equal(isPreview3HostSupported(), false);
            await assert.rejects(runPreview3Command(factory, async () => new WebAssembly.Module(new Uint8Array()), () => ({ imports: {}, dispose: () => undefined })), /WebAssembly JSPI/);
        }
        finally {
            host.Suspending = originalSuspending;
            host.promising = originalPromising;
        }
        assert.equal(instantiated, false);
    });
});
//# sourceMappingURL=runner.test.js.map