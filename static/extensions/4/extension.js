const vscode = require('vscode');

function normalize(p) {
	if (!p.startsWith('/')) p = '/' + p;
	if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
	return p;
}

function parent(p) {
	if (p === '/') return null;
	const i = p.lastIndexOf('/');
	return i === 0 ? '/' : p.slice(0, i);
}

class MemFS {
	constructor() {
		this.files = new Map();
		this.emitter = new vscode.EventEmitter();
		this.onDidChangeFile = this.emitter.event;
		this.files.set('/', { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		this.files.set('/workspace', { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		this.files.get('/').children.add('workspace');
	}
	watch() {
		return new vscode.Disposable(() => {});
	}
	stat(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry) throw vscode.FileSystemError.FileNotFound(uri);
		return { type: entry.type, ctime: entry.ctime, mtime: entry.mtime, size: entry.size };
	}
	readDirectory(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry || entry.type !== vscode.FileType.Directory) throw vscode.FileSystemError.FileNotADirectory(uri);
		return [...entry.children].map((name) => {
			const child = this.files.get(p === '/' ? `/${name}` : `${p}/${name}`);
			return [name, child.type];
		});
	}
	createDirectory(uri) {
		const p = normalize(uri.path);
		if (this.files.has(p)) return;
		this.files.set(p, { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
		const par = parent(p);
		if (par !== null) {
			const parentEntry = this.files.get(par);
			parentEntry.children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Created, uri }]);
	}
	readFile(uri) {
		const p = normalize(uri.path);
		const entry = this.files.get(p);
		if (!entry || entry.type !== vscode.FileType.File) throw vscode.FileSystemError.FileNotFound(uri);
		return entry.content;
	}
	writeFile(uri, content, options) {
		const p = normalize(uri.path);
		let entry = this.files.get(p);
		if (!entry) {
			if (!options.create) throw vscode.FileSystemError.FileNotFound(uri);
			const par = parent(p);
			if (par !== null) {
				if (!this.files.has(par)) this.createDirectory(uri.with({ path: par }));
				this.files.get(par).children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
			}
			entry = { type: vscode.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0, content: new Uint8Array() };
			this.files.set(p, entry);
			this.emitter.fire([{ type: vscode.FileChangeType.Created, uri }]);
		} else if (!options.overwrite) {
			throw vscode.FileSystemError.FileExists(uri);
		}
		entry.content = content;
		entry.size = content.byteLength;
		entry.mtime = Date.now();
		this.emitter.fire([{ type: vscode.FileChangeType.Changed, uri }]);
	}
	delete(uri) {
		const p = normalize(uri.path);
		this.files.delete(p);
		const par = parent(p);
		if (par !== null) {
			this.files.get(par)?.children.delete(p.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Deleted, uri }]);
	}
	rename(oldUri, newUri) {
		const oldPath = normalize(oldUri.path);
		const newPath = normalize(newUri.path);
		const entry = this.files.get(oldPath);
		if (!entry) throw vscode.FileSystemError.FileNotFound(oldUri);
		this.delete(oldUri);
		this.files.set(newPath, entry);
		const par = parent(newPath);
		if (par !== null) {
			if (!this.files.has(par)) this.createDirectory(newUri.with({ path: par }));
			this.files.get(par).children.add(newPath.slice(par.length === 1 ? 1 : par.length + 1));
		}
		this.emitter.fire([{ type: vscode.FileChangeType.Created, uri: newUri }]);
	}
}

function activate(context) {
	const provider = new MemFS();
	context.subscriptions.push(vscode.workspace.registerFileSystemProvider('memfs', provider, { isCaseSensitive: true }));
}

module.exports = { activate };
