import { InMemoryFilesystemAdapter } from '@bytecodealliance/preview2-shim/filesystem';
/**
 * A 32-bit hash can't tell apart two distinct same-length contents that happen to collide
 * (e.g. the eight-byte strings `68a2f75a72095755` and `fd65e3b0d80c6c61` both hash to
 * 1374134871 under a typical FNV-1a mix), so a "the file looks unchanged" fast path built on
 * one would occasionally discard a real guest write. Comparing the actual bytes has no such
 * failure mode.
 */
function bytesEqual(a, b) {
    if (a.length !== b.length) {
        return false;
    }
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
            return false;
        }
    }
    return true;
}
const MAX_CONCURRENT_READS = 32;
let activeReads = 0;
const readWaiters = [];
async function limitedReadFile(handle, name) {
    while (activeReads >= MAX_CONCURRENT_READS) {
        await new Promise(resolve => readWaiters.push(resolve));
    }
    activeReads++;
    try {
        return await handle.readFile(name);
    }
    finally {
        activeReads--;
        readWaiters.shift()?.();
    }
}
function toBytes(source) {
    if (source === undefined) {
        return new Uint8Array();
    }
    return typeof source === 'string' ? new TextEncoder().encode(source) : source;
}
/**
 * A purely in-memory `AsyncDirectoryHandle`, for mounts that don't need to
 * persist past one component invocation (e.g. a `/tmp` scratch mount).
 */
export class InMemoryDirectoryHandle {
    files = new Map();
    directories = new Map();
    async list() {
        return [
            ...[...this.files.keys()].map(name => ({ name, isDirectory: false })),
            ...[...this.directories.keys()].map(name => ({ name, isDirectory: true }))
        ];
    }
    getDirectory(name) {
        const directory = this.directories.get(name);
        if (directory === undefined) {
            throw new Error(`No such directory: ${name}`);
        }
        return directory;
    }
    async readFile(name) {
        const file = this.files.get(name);
        if (file === undefined) {
            throw new Error(`No such file: ${name}`);
        }
        // Copied: the caller mirrors this into a tree the in-memory filesystem can overwrite
        // in place, which must not reach back into this handle's own storage.
        return file.slice();
    }
    async writeFile(name, content) {
        if (this.directories.has(name)) {
            throw new Error(`Is a directory: ${name}`);
        }
        this.files.set(name, content.slice());
    }
    async getOrCreateDirectory(name) {
        if (this.files.has(name)) {
            throw new Error(`Not a directory: ${name}`);
        }
        let directory = this.directories.get(name);
        if (directory === undefined) {
            directory = new InMemoryDirectoryHandle();
            this.directories.set(name, directory);
        }
        return directory;
    }
    async remove(name, options) {
        const directory = this.directories.get(name);
        if (directory !== undefined && !options.recursive && (directory.files.size > 0 || directory.directories.size > 0)) {
            throw new Error(`Directory not empty: ${name}`);
        }
        this.files.delete(name);
        this.directories.delete(name);
    }
}
/** Load a host directory into an in-memory tree, ready to hand to `AsyncDirectoryFilesystemAdapter.getRoot`. */
export async function loadAsyncDirectoryCapability(handle) {
    const { dir, snapshot } = await readEntries(handle);
    return { handle, data: { dir }, snapshot };
}
async function readEntries(handle) {
    // Null-prototype: a host entry literally named `__proto__` would otherwise reassign this
    // object's own prototype instead of becoming a normal, enumerable property, vanishing from
    // both directory listings and write-back.
    const dir = Object.create(null);
    const snapshot = new Map();
    const entries = await handle.list();
    const loaded = await Promise.all(entries.map(async (entry) => {
        if (entry.isDirectory) {
            const child = await readEntries(handle.getDirectory(entry.name));
            return { name: entry.name, data: { dir: child.dir }, snap: { dir: child.snapshot } };
        }
        let bytes;
        try {
            bytes = await limitedReadFile(handle, entry.name);
        }
        catch {
            // Unreadable files are hidden from the guest and left untouched on the host.
            return undefined;
        }
        // Copied: `InMemoryFilesystemAdapter`'s writeViaStream can overwrite `bytes` in place
        // (reusing its backing buffer when a write fits within the file's current length)
        // rather than always replacing `data.source` with a new array, which would otherwise
        // corrupt this snapshot into matching whatever the guest just wrote.
        return { name: entry.name, data: { source: bytes }, snap: { bytes: bytes.slice() } };
    }));
    for (const item of loaded) {
        if (item === undefined) {
            continue;
        }
        const { name, data, snap } = item;
        dir[name] = data;
        snapshot.set(name, snap);
    }
    return { dir, snapshot };
}
/**
 * Rebuilds a snapshot from an in-memory tree already known to match what's on the host - used
 * to rebaseline a capability after a successful flush (see `AsyncDirectoryFilesystemAdapter`),
 * rather than re-reading the host over again just to recompute the same thing.
 */
function snapshotFromDir(dir) {
    const snapshot = new Map();
    for (const [name, entry] of Object.entries(dir)) {
        if (entry.symlink !== undefined) {
            // Never written to the host (see `writeNewEntries`), so never part of its snapshot.
            continue;
        }
        // Copied, for the same reason `readEntries` copies: the live tree can still be mutated
        // in place (further guest writes through a reused capability, or `writeViaStream`'s own
        // in-place overwrite) after this snapshot is taken, and must not corrupt it.
        snapshot.set(name, entry.dir !== undefined ? { dir: snapshotFromDir(entry.dir) } : { bytes: toBytes(entry.source).slice() });
    }
    return snapshot;
}
/**
 * Writes every new or changed entry of an in-memory tree back to a host directory, deferring
 * every deletion - both orphaned entries and the destructive half of a type-changing
 * replacement - to the returned plan.
 *
 * Only entries that were loaded and have since been removed are deleted, and only
 * new or modified files are written. Host entries the tree never contained
 * (created by another writer, or filtered out on load) are left alone.
 */
export async function writeAsyncDirectoryTreeContent(handle, data, snapshot = new Map()) {
    const dir = data.dir ?? {};
    const replacements = [];
    await writeNewEntries(handle, dir, snapshot, replacements);
    const installReplacements = async () => {
        // Depth-first order: a type-changing replacement nested inside another one's staging
        // subtree (see `writeNewEntries`) was pushed before its enclosing replacement, so its
        // own staged content is already in its final place under that staging name by the time
        // the outer replacement copies the staging subtree into place below.
        for (const replacement of replacements) {
            await replacement.apply();
        }
    };
    const removeOrphans = () => removeOrphanedEntries(handle, dir, snapshot);
    return {
        installReplacements,
        removeOrphans,
        commit: async () => {
            await installReplacements();
            await removeOrphans();
        }
    };
}
/**
 * Persist the changes made to an in-memory tree back to a host directory in one call.
 *
 * Equivalent to `writeAsyncDirectoryTreeContent(...).then(plan => plan.commit())`; use the
 * split form directly when more than one root needs to be written before any of them is safe
 * to commit (see `AsyncDirectoryFilesystemAdapter.flush`).
 */
export async function writeAsyncDirectoryTree(handle, data, snapshot = new Map()) {
    const plan = await writeAsyncDirectoryTreeContent(handle, data, snapshot);
    await plan.commit();
}
/**
 * Removes exactly what the snapshot saw under `name`, never the whole live host subtree:
 * recurses into snapshotted descendants only, then removes `name` itself non-recursively.
 * A host entry added by another writer since the snapshot was taken is therefore never
 * silently deleted along with what the guest actually removed or replaced - `remove` instead
 * fails with a conflict (a directory that still has entries left in it).
 */
async function removeSnapshotted(handle, name, previous) {
    if (previous !== undefined && 'dir' in previous) {
        const child = handle.getDirectory(name);
        for (const [childName, childPrevious] of previous.dir) {
            await removeSnapshotted(child, childName, childPrevious);
        }
    }
    await handle.remove(name, { recursive: false });
}
/** A name unlikely to collide with a real entry, to stage a type-changing replacement's new
 * content under before touching the entry it's replacing - see `writeNewEntries`. */
function stagingName(name) {
    return `${name}.vscode-wasm-staging-${Math.random().toString(36).slice(2)}`;
}
async function writeNewEntries(handle, dir, snapshot, replacements) {
    for (const [name, entry] of Object.entries(dir)) {
        if (entry.symlink !== undefined) {
            // Not representable through the generic async directory handle.
            continue;
        }
        const previous = snapshot.get(name);
        if (entry.dir) {
            const previousDir = previous !== undefined && 'dir' in previous ? previous.dir : undefined;
            if (previous !== undefined && previousDir === undefined) {
                // Replacing a file with a directory of the same name: most hosts (OPFS, VS
                // Code's workspace fs) refuse to create a directory where a file already
                // exists, so the file has to go first. Writing the new subtree under a staging
                // name first, and deferring the removal of the original (and the move into
                // place) to the caller's `commit()`, keeps the original recoverable (nothing is
                // deleted yet) not just if this subtree itself fails to write, but also if some
                // unrelated entry elsewhere in the tree - written later, possibly in a
                // completely different root - does.
                const staging = stagingName(name);
                await writeNewEntries(await handle.getOrCreateDirectory(staging), entry.dir, new Map(), replacements);
                replacements.push({
                    apply: async () => {
                        // Backed up before anything destructive happens: if copying the staged
                        // subtree into place below fails partway (e.g. disk full on the Nth
                        // file), the original file's content must still be recoverable under
                        // `backup`, not already gone along with a half-written replacement.
                        const backup = stagingName(name);
                        await handle.writeFile(backup, await handle.readFile(name));
                        await handle.remove(name, { recursive: false });
                        await copyDirectoryContents(await handle.getDirectory(staging), await handle.getOrCreateDirectory(name));
                        await handle.remove(backup, { recursive: false });
                        await handle.remove(staging, { recursive: true });
                    }
                });
                continue;
            }
            await writeNewEntries(await handle.getOrCreateDirectory(name), entry.dir, previousDir ?? new Map(), replacements);
            continue;
        }
        const bytes = toBytes(entry.source);
        if (previous !== undefined && 'bytes' in previous) {
            if (bytesEqual(previous.bytes, bytes)) {
                continue;
            }
        }
        else if (previous !== undefined) {
            // Replacing a directory with a file of the same name: the same problem, mirrored -
            // stage the new content first; removing the directory and moving the staged
            // content into place is deferred to `commit()` the same way.
            const staging = stagingName(name);
            await handle.writeFile(staging, bytes);
            replacements.push({
                apply: async () => {
                    // Backed up before anything destructive happens: if writing the new file to
                    // `name` below fails after the original directory has already been removed
                    // to make room for it, the original's content must still be recoverable
                    // under `backup`, not lost outright.
                    const backup = stagingName(name);
                    await copyDirectoryContents(handle.getDirectory(name), await handle.getOrCreateDirectory(backup));
                    await removeSnapshotted(handle, name, previous);
                    await handle.writeFile(name, bytes);
                    await handle.remove(backup, { recursive: true });
                    await handle.remove(staging, { recursive: false });
                }
            });
            continue;
        }
        await handle.writeFile(name, bytes);
    }
}
/** Copies every file and subdirectory from `from` into `to`, used to move a type-changing
 * replacement's staged content into place once it's safe to - see `writeNewEntries`. */
async function copyDirectoryContents(from, to) {
    for (const entry of await from.list()) {
        if (entry.isDirectory) {
            await copyDirectoryContents(await from.getDirectory(entry.name), await to.getOrCreateDirectory(entry.name));
        }
        else {
            await to.writeFile(entry.name, await from.readFile(entry.name));
        }
    }
}
async function removeOrphanedEntries(handle, dir, snapshot) {
    for (const [name, previous] of snapshot) {
        // An own-property check, not `name in dir`: `dir` can be a plain object a caller (or
        // the shim itself, for a directory the guest just created) supplied, and `in` also
        // matches an inherited `Object.prototype` property - a loaded file named `toString`,
        // `constructor`, or `__proto__` would otherwise look present even after the guest
        // deleted its own entry, leaving the host's copy untouched.
        if (!Object.prototype.hasOwnProperty.call(dir, name)) {
            await removeSnapshotted(handle, name, previous);
        }
        else if ('dir' in previous && dir[name].dir !== undefined) {
            // Still a directory in both: recurse to remove whatever moved or was deleted out
            // of it specifically (a cross-directory move leaves its source directory itself
            // in place, just missing the moved entry).
            await removeOrphanedEntries(await handle.getDirectory(name), dir[name].dir, previous.dir);
        }
    }
}
/**
 * Browser filesystem adapter backed by an asynchronous host directory (OPFS,
 * VS Code's workspace fs, ...), for hosts `@bytecodealliance/preview2-shim`
 * and `@bytecodealliance/preview3-shim` don't ship an adapter for directly.
 *
 * Guest-facing `Descriptor` operations run synchronously against `InMemoryFilesystemAdapter`.
 * Only the initial load and `dispose()` reach the host, where only changed files are written.
 * This suits one-shot commands, each with its own import scope disposed at exit.
 *
 * Symlinks and advisory locking are not supported, since most async
 * directory hosts (including VS Code's workspace fs) don't expose either.
 */
export class AsyncDirectoryFilesystemAdapter {
    #inMemory = new InMemoryFilesystemAdapter();
    #roots = [];
    getRoot(capability) {
        this.#roots.push(capability);
        return this.#inMemory.getRoot(capability.data);
    }
    /** Persist every loaded root back to its host directory. */
    async flush() {
        const roots = this.#roots.splice(0);
        // Phase 1: write every root's new or changed content. Nothing destructive happens yet -
        // a guest move between two different preopens spans two roots, and the source root's
        // original must not be deleted if the destination root's write below fails.
        //
        // `Promise.allSettled`, not `Promise.all`: with multiple preopens, one root's write
        // failing must not let this resolve (and the caller move on, e.g. to the next queued
        // command) while another root's writes are still in flight - those would otherwise race
        // whatever runs next against the same roots.
        const writes = await Promise.allSettled(roots.map(root => writeAsyncDirectoryTreeContent(root.handle, root.data, root.snapshot)));
        const writeFailure = writes.find((result) => result.status === 'rejected');
        if (writeFailure !== undefined) {
            throw writeFailure.reason;
        }
        // Every root's write above succeeded (the check against `writeFailure` guarantees every
        // entry of `writes` is fulfilled), so it's now safe to install replacements.
        const plans = writes.map(result => result.value);
        // Phase 2: install every root's type-changing replacements, still before deleting
        // anything orphaned anywhere - a guest move between two roots needs the *destination*
        // root's replacement installed before the *source* root is allowed to delete its own
        // now-orphaned original (phase 3 below). Running every root's installs concurrently but
        // gating phase 3 on all of them together means a destination install that fails after
        // staging (still recoverable from its own backup - see `writeNewEntries`) can never lose
        // the race against the source root's unconditional orphan deletion.
        const installs = await Promise.allSettled(plans.map(plan => plan.installReplacements()));
        const installFailure = installs.find((result) => result.status === 'rejected');
        if (installFailure !== undefined) {
            throw installFailure.reason;
        }
        // Phase 3: only once every root's replacements have installed is it safe to delete
        // anything orphaned anywhere.
        const removals = await Promise.allSettled(plans.map(plan => plan.removeOrphans()));
        const removalFailure = removals.find((result) => result.status === 'rejected');
        if (removalFailure !== undefined) {
            throw removalFailure.reason;
        }
        // Every root is now fully persisted to the host. Rebaseline each capability's snapshot
        // to match, so a caller that reuses it (passing it to another `getRoot` later, for a
        // later command) diffs against what's actually on the host now, not against what was
        // on the host when this capability was first loaded - which would otherwise replay
        // already-persisted writes, re-delete already-deleted entries, and let a later,
        // unrelated scope's flush overwrite a host edit made since.
        for (const root of roots) {
            root.snapshot = snapshotFromDir(root.data.dir ?? {});
        }
    }
    async dispose() {
        await this.flush();
    }
}
//# sourceMappingURL=asyncDirectoryFilesystem.js.map