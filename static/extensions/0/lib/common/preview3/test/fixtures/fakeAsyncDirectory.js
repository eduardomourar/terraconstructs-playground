// A minimal in-memory stand-in for a real async directory host (OPFS, VS
// Code's workspace fs, ...), for testing AsyncDirectoryFilesystemAdapter
// without a browser or VS Code.
export class FakeDirectory {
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
        // Copied: a real host (vscode.workspace.fs.readFile, OPFS, ...) never hands back the
        // same array its own storage is backed by, so tests here must not either - otherwise
        // an in-memory adapter mutating its loaded copy in place could corrupt this fake host's
        // "on-disk" content directly, masking bugs a real host would actually surface.
        return file.slice();
    }
    async writeFile(name, content) {
        this.files.set(name, content.slice());
    }
    async getOrCreateDirectory(name) {
        let directory = this.directories.get(name);
        if (directory === undefined) {
            directory = new FakeDirectory();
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
//# sourceMappingURL=fakeAsyncDirectory.js.map