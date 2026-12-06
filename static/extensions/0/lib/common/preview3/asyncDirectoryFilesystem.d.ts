import type { BrowserFilesystemDescriptor, FileData } from '@bytecodealliance/preview2-shim/filesystem';
import type { BrowserFilesystemAdapter } from '@bytecodealliance/preview3-shim/filesystem';
export interface AsyncDirectoryEntry {
    name: string;
    isDirectory: boolean;
}
/**
 * A directory a host (OPFS, VS Code's workspace fs, ...) can list, read
 * and write asynchronously.
 *
 * `AsyncDirectoryFilesystemAdapter` mirrors a whole subtree rooted at one
 * of these into memory once, then persists it back on `dispose()`.
 */
export interface AsyncDirectoryHandle {
    list(): Promise<AsyncDirectoryEntry[]>;
    getDirectory(name: string): AsyncDirectoryHandle;
    readFile(name: string): Promise<Uint8Array>;
    writeFile(name: string, content: Uint8Array): Promise<void>;
    /** Idempotent: returns the existing directory if `name` already exists. */
    getOrCreateDirectory(name: string): Promise<AsyncDirectoryHandle>;
    remove(name: string, options: {
        recursive: boolean;
    }): Promise<void>;
}
type SnapshotEntry = {
    readonly dir: SnapshotDir;
} | {
    readonly bytes: Uint8Array;
};
type SnapshotDir = Map<string, SnapshotEntry>;
export interface AsyncDirectoryCapability {
    handle: AsyncDirectoryHandle;
    data: FileData;
    /** What was read from the host, so `flush` writes back only what the guest changed. */
    snapshot: SnapshotDir;
}
/**
 * A purely in-memory `AsyncDirectoryHandle`, for mounts that don't need to
 * persist past one component invocation (e.g. a `/tmp` scratch mount).
 */
export declare class InMemoryDirectoryHandle implements AsyncDirectoryHandle {
    private readonly files;
    private readonly directories;
    list(): Promise<AsyncDirectoryEntry[]>;
    getDirectory(name: string): InMemoryDirectoryHandle;
    readFile(name: string): Promise<Uint8Array>;
    writeFile(name: string, content: Uint8Array): Promise<void>;
    getOrCreateDirectory(name: string): Promise<InMemoryDirectoryHandle>;
    remove(name: string, options: {
        recursive: boolean;
    }): Promise<void>;
}
/** Load a host directory into an in-memory tree, ready to hand to `AsyncDirectoryFilesystemAdapter.getRoot`. */
export declare function loadAsyncDirectoryCapability(handle: AsyncDirectoryHandle): Promise<AsyncDirectoryCapability>;
/**
 * The result of writing every new or changed entry of a tree to its host directory, without
 * having deleted anything yet - see `writeAsyncDirectoryTreeContent`.
 */
export interface AsyncDirectoryWritePlan {
    /**
     * Installs every type-changing replacement staged by the write phase: for each, backs up
     * the original, removes it, and moves the staged content into its final place (see
     * `writeNewEntries`).
     *
     * Only safe to call once every write this plan's own content could possibly depend on has
     * itself already succeeded - for a single root that's automatically true (this plan's own
     * writes already finished), but a guest move between two different preopens spans two
     * plans, one per root, and the source root's installs must not run before the destination
     * root's write has (see `AsyncDirectoryFilesystemAdapter.flush`).
     */
    installReplacements(): Promise<void>;
    /**
     * Deletes orphaned entries the guest removed from this tree.
     *
     * Only safe to call once every replacement installation that could be the *destination*
     * half of a move whose source lives in this tree has itself already succeeded - a move
     * between two different preopens spans two plans, one per root, and this root's removals
     * must not run before every root's `installReplacements()` has, including the destination
     * root's. Otherwise a destination install that fails after staging succeeded can still lose
     * the race against this method unconditionally deleting its now-orphaned source, leaving
     * the moved content recoverable only from the destination's own backup (see
     * `writeNewEntries`), not from this tree at all (see `AsyncDirectoryFilesystemAdapter.flush`).
     */
    removeOrphans(): Promise<void>;
    /**
     * Equivalent to `installReplacements()` followed by `removeOrphans()`, for a single root
     * with no other root's plan to coordinate with - see `writeAsyncDirectoryTree`.
     */
    commit(): Promise<void>;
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
export declare function writeAsyncDirectoryTreeContent(handle: AsyncDirectoryHandle, data: FileData, snapshot?: SnapshotDir): Promise<AsyncDirectoryWritePlan>;
/**
 * Persist the changes made to an in-memory tree back to a host directory in one call.
 *
 * Equivalent to `writeAsyncDirectoryTreeContent(...).then(plan => plan.commit())`; use the
 * split form directly when more than one root needs to be written before any of them is safe
 * to commit (see `AsyncDirectoryFilesystemAdapter.flush`).
 */
export declare function writeAsyncDirectoryTree(handle: AsyncDirectoryHandle, data: FileData, snapshot?: SnapshotDir): Promise<void>;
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
export declare class AsyncDirectoryFilesystemAdapter implements BrowserFilesystemAdapter<AsyncDirectoryCapability> {
    #private;
    getRoot(capability: AsyncDirectoryCapability): BrowserFilesystemDescriptor;
    /** Persist every loaded root back to its host directory. */
    flush(): Promise<void>;
    dispose(): Promise<void>;
}
export {};
//# sourceMappingURL=asyncDirectoryFilesystem.d.ts.map