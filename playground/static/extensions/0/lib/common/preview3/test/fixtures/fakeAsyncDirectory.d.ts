import type { AsyncDirectoryEntry, AsyncDirectoryHandle } from '../../asyncDirectoryFilesystem.js';
export declare class FakeDirectory implements AsyncDirectoryHandle {
    private readonly files;
    private readonly directories;
    list(): Promise<AsyncDirectoryEntry[]>;
    getDirectory(name: string): FakeDirectory;
    readFile(name: string): Promise<Uint8Array>;
    writeFile(name: string, content: Uint8Array): Promise<void>;
    getOrCreateDirectory(name: string): Promise<FakeDirectory>;
    remove(name: string, options: {
        recursive: boolean;
    }): Promise<void>;
}
//# sourceMappingURL=fakeAsyncDirectory.d.ts.map