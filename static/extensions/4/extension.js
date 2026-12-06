const WORKSHOP_SEED = [
  [
    "cdktf.json",
    "{\n  \"language\": \"typescript\",\n  \"app\": \"pnpm exec tsx main.ts\",\n  \"sendCrashReports\": \"false\",\n  \"terraformProviders\": [],\n  \"terraformModules\": [],\n  \"context\": {}\n}\n"
  ],
  [
    "lambda/hello.js",
    "exports.handler = async function(event) {\n  console.log(\"request:\", JSON.stringify(event, undefined, 2));\n  return {\n    statusCode: 200,\n    headers: { \"Content-Type\": \"text/plain\" },\n    body: `Hello, CDKTN! You've hit ${event.path}\\n`\n  };\n};\n"
  ],
  [
    "lambda/hitcounter.js",
    "const { DynamoDB } = require(\"@aws-sdk/client-dynamodb\");\nconst { Lambda, InvokeCommand } = require(\"@aws-sdk/client-lambda\");\n\nexports.handler = async function (event) {\n  console.log(\"request:\", JSON.stringify(event, undefined, 2));\n\n  // create AWS SDK clients\n  const dynamo = new DynamoDB();\n  const lambda = new Lambda();\n\n  // update dynamo entry for \"path\" with hits++\n  await dynamo.updateItem({\n    TableName: process.env.HITS_TABLE_NAME,\n    Key: { path: { S: event.path } },\n    UpdateExpression: \"ADD hits :incr\",\n    ExpressionAttributeValues: { \":incr\": { N: \"1\" } },\n  });\n\n  // call downstream function and capture response\n  const command = new InvokeCommand({\n    FunctionName: process.env.DOWNSTREAM_FUNCTION_NAME,\n    Payload: JSON.stringify(event),\n  });\n\n  const { Payload } = await lambda.send(command);\n  const result = Buffer.from(Payload).toString();\n\n  console.log(\"downstream response:\", JSON.stringify(result, undefined, 2));\n\n  // return response back to upstream caller\n  return JSON.parse(result);\n};\n"
  ],
  [
    "lib/hitcounter.ts",
    "import { Construct } from \"constructs\";\nimport {\n  Code,\n  LambdaFunction,\n  IFunction,\n  Runtime,\n} from \"terraconstructs/lib/aws/compute\";\nimport { AttributeType, Table } from \"terraconstructs/lib/aws/storage\";\n\nexport interface HitCounterProps {\n  /** the function for which we want to count url hits **/\n  downstream: IFunction;\n}\n\nexport class HitCounter extends Construct {\n  /** allows accessing the counter function */\n  public readonly handler: LambdaFunction;\n\n  /** the hit counter table */\n  public readonly table: Table;\n\n  constructor(scope: Construct, id: string, props: HitCounterProps) {\n    super(scope, id);\n\n    const table = new Table(this, \"Hits\", {\n      partitionKey: { name: \"path\", type: AttributeType.STRING },\n    });\n    this.table = table;\n\n    this.handler = new LambdaFunction(this, \"HitCounterHandler\", {\n      runtime: Runtime.NODEJS_24_X,\n      handler: \"hitcounter.handler\",\n      code: Code.fromAsset(\"lambda\"),\n      environment: {\n        DOWNSTREAM_FUNCTION_NAME: props.downstream.functionName,\n        HITS_TABLE_NAME: table.tableName,\n      },\n    });\n\n    // grant the lambda role read/write permissions to our table\n    table.grantReadWriteData(this.handler);\n\n    // grant the lambda role invoke permissions to the downstream function\n    props.downstream.grantInvoke(this.handler);\n  }\n}\n"
  ],
  [
    "main.ts",
    "import { TableViewer } from \"@tcons/cdk-dynamo-table-viewer\";\nimport { App } from \"cdktn\";\nimport { Construct } from \"constructs\";\nimport { AwsStack, AwsStackProps } from \"terraconstructs/lib/aws\";\nimport {\n  Code,\n  LambdaFunction,\n  Runtime,\n  LambdaRestApi,\n} from \"terraconstructs/lib/aws/compute\";\nimport { HitCounter } from \"./lib/hitcounter\";\n\nclass MyStack extends AwsStack {\n  constructor(scope: Construct, id: string, props: AwsStackProps) {\n    super(scope, id, props);\n\n    // defines an AWS Lambda resource\n    const hello = new LambdaFunction(this, \"HelloHandler\", {\n      runtime: Runtime.NODEJS_24_X,\n      code: Code.fromAsset(\"lambda\"),\n      handler: \"hello.handler\",\n    });\n\n    const helloWithCounter = new HitCounter(this, \"HelloHitCounter\", {\n      downstream: hello,\n    });\n\n    // defines an API Gateway REST API resource backed by our \"hello\" function.\n    new LambdaRestApi(this, \"Endpoint\", {\n      cloudWatchRole: false,\n      handler: helloWithCounter.handler,\n      registerOutputs: true,\n    });\n\n    new TableViewer(this, \"ViewHitCounter\", {\n      title: \"Hello Hits\",\n      table: helloWithCounter.table,\n    });\n  }\n}\n\nconst app = new App();\nnew MyStack(app, \"cdk-workshop\", {\n  environmentName: \"dev\",\n  gridUUID: \"cdk-workshop-dev\",\n  providerConfig: {\n    region: \"us-east-1\",\n  },\n});\napp.synth();\n"
  ],
  [
    "package.json",
    "{\n  \"name\": \"cdk-workshop\",\n  \"version\": \"0.1.0\",\n  \"dependencies\": {\n    \"cdktn\": \"^0.25.2\",\n    \"terraconstructs\": \"^0.2.24\",\n    \"constructs\": \"^10.8.1\",\n    \"@tcons/cdk-dynamo-table-viewer\": \"^0.0.4\"\n  }\n}\n"
  ],
  [
    "tsconfig.json",
    "{\n  \"compilerOptions\": {\n    \"target\": \"ES2020\",\n    \"module\": \"CommonJS\",\n    \"lib\": [\"ES2020\"],\n    \"declaration\": false,\n    \"strict\": false,\n    \"noImplicitAny\": false,\n    \"skipLibCheck\": true,\n    \"esModuleInterop\": true,\n    \"experimentalDecorators\": true,\n    \"strictPropertyInitialization\": false\n  },\n  \"exclude\": [\"node_modules\", \"cdktf.out\"]\n}\n"
  ],
  [
    "types/shims.d.ts",
    "declare module \"cdktn\" {\n  export class App {\n    constructor(...args: any[]);\n    synth(): void;\n  }\n  export class TerraformStack {\n    constructor(...args: any[]);\n  }\n}\ndeclare module \"constructs\" {\n  export class Construct {\n    constructor(...args: any[]);\n  }\n}\ndeclare module \"terraconstructs/lib/aws\" {\n  export class AwsStack {\n    constructor(...args: any[]);\n  }\n  export type AwsStackProps = any;\n}\ndeclare module \"terraconstructs/lib/aws/compute\" {\n  export class Code {\n    static fromAsset(...args: any[]): any;\n  }\n  export class LambdaFunction {\n    constructor(...args: any[]);\n    functionName: any;\n  }\n  export const Runtime: any;\n  export class LambdaRestApi {\n    constructor(...args: any[]);\n  }\n  export type IFunction = any;\n}\ndeclare module \"terraconstructs/lib/aws/storage\" {\n  export const AttributeType: any;\n  export class Table {\n    constructor(...args: any[]);\n    tableName: any;\n    grantReadWriteData(...args: any[]): any;\n  }\n}\ndeclare module \"@tcons/cdk-dynamo-table-viewer\" {\n  export class TableViewer {\n    constructor(...args: any[]);\n  }\n}\n"
  ]
];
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
	/** Pre-populates the workspace from a (relativePath, textContent) list, creating parent directories as needed. */
	seed(entries) {
		const encoder = new TextEncoder();
		for (const [relPath, content] of entries) {
			const p = normalize('/workspace/' + relPath);
			const par = parent(p);
			let dir = par;
			const toCreate = [];
			while (dir !== null && !this.files.has(dir)) {
				toCreate.unshift(dir);
				dir = parent(dir);
			}
			for (const d of toCreate) {
				this.files.set(d, { type: vscode.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0, children: new Set() });
			}
			for (const d of toCreate) {
				const dPar = parent(d);
				if (dPar !== null) {
					this.files.get(dPar).children.add(d.slice(dPar.length === 1 ? 1 : dPar.length + 1));
				}
			}
			const bytes = encoder.encode(content);
			this.files.set(p, { type: vscode.FileType.File, ctime: Date.now(), mtime: Date.now(), size: bytes.byteLength, content: bytes });
			this.files.get(par).children.add(p.slice(par.length === 1 ? 1 : par.length + 1));
		}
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
	provider.seed(WORKSHOP_SEED);
	context.subscriptions.push(vscode.workspace.registerFileSystemProvider('memfs', provider, { isCaseSensitive: true }));

	// Relays "open this file" requests from the embedding page (see index.html)
	// into the real vscode.window.showTextDocument API. Not the embedder's own
	// commands.executeCommand('vscode.open', ...), which reproducibly fails for
	// memfs: resources in this build - this extension-side path is the same one
	// a real Explorer click uses, and that always works.
	try {
		const channel = new BroadcastChannel('playground');
		channel.onmessage = (event) => {
			if (event.data?.type !== 'open-file' || typeof event.data.path !== 'string') return;
			const uri = vscode.Uri.parse('memfs:/workspace/' + event.data.path);
			vscode.window.showTextDocument(uri).then(undefined, (e) => {
				console.error('playground: could not open', event.data.path, e);
			});
		};
		context.subscriptions.push({ dispose: () => channel.close() });
	} catch (e) {
		console.error('playground: BroadcastChannel setup failed', e);
	}
}

module.exports = { activate };
