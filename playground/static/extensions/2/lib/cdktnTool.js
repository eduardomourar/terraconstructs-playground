import { Uri, workspace } from 'vscode';
import { Wasm2 } from '../../../../../vscode-wasm/wasm-wasi/lib/api/v2';
import { writeTo } from '../../../../../vscode-wasm/webshell/lib/common/stdio';
const SYNTH_FILE_NAME = 'cdktn.tf.json';
const TMP_MOUNT_POINT = '/tmp';
/** Matches real `cdktf`/`cdktn`'s own output layout (confirmed against a real `cdktn synth` run in `cdktn-workshop`) - `tofu` then runs from inside the one stack's own directory, same as the real CLI's `cdktf deploy` does per-stack. */
const OUT_DIR = 'cdktf.out';
const STACKS_DIR = 'stacks';
/**
 * Ergonomic shorthands, same role as `awsCdkTool.ts`'s own `ALIASES`: only
 * add names on top of automatic discovery below, never gate what's
 * callable. `synth`/`deploy`/`diff`/`destroy` are handled before this
 * table is even consulted - see the class doc for why.
 */
const ALIASES = {
    ls: 'listStacks',
    list: 'listStacks',
    '--version': 'version'
};
/** `help` is handled locally (see `HELP_TEXT`), not via the component's own `help()` export - see the class doc. */
const HELP_ALIASES = new Set(['help', '--help', '-h', '']);
const HELP_TEXT = [
    'cdktn - TerraConstructs playground tool',
    '',
    'Synthesizes a fixed demo stack (one AwsStack with one storage.Bucket)',
    'and, for deploy/diff/destroy, runs it through the real `tofu` component',
    'instead of the TerraConstructs component\'s own built-in SigV4 shortcut.',
    '',
    `  synth         Write the synthesized OpenTofu/Terraform JSON to ${OUT_DIR}/${STACKS_DIR}/<stack>/${SYNTH_FILE_NAME}`,
    '  deploy        synth, then `tofu init` + `tofu apply -auto-approve`',
    '  diff          synth, then `tofu init` + `tofu plan`',
    '  destroy       `tofu init` + `tofu destroy -auto-approve`',
    '  list-stacks   Print the fixed stack\'s id (alias: ls, list)',
    '  version       Print the TerraConstructs component\'s package version',
    '  help          This text'
].join('\n');
/**
 * The fixed demo stack hardcodes an `HttpBackend` pointing at
 * `localhost:3000` (terraconstructs-base's own `src/synth.mjs` - unrelated
 * to this playground's own use of that same port number, just a
 * coincidence). `tofu init` fails outright against it: "no backend type
 * named 'http'" - this wasip3 build only registers `local`/`inmem` (see
 * `opentofu/agents/wasip3-subcommands.md`), and there's no real HTTP
 * backend server listening at that address to talk to either way.
 * Dropping the block makes `tofu` fall back to its default local backend,
 * same as a `.tf` file with no `backend` block at all.
 *
 * Separately, `@cdktn/provider-aws`'s generated `required_providers` entry
 * declares the real `hashicorp/aws` provider, which `tofu init` then tries
 * to download from `registry.opentofu.org` - there's no network path to a
 * real registry here, and no WASI process-spawning to run a downloaded
 * provider plugin even if there were (see `tofuTool.ts`'s class doc). This
 * component's fixed demo stack is only ever meant to run against the
 * `tofu` build's own in-process builtin `aws` provider
 * (`terraform.io/builtin/aws` - see `opentofu/internal/command/
 * aws_provider.go`), so every `required_providers` entry gets its
 * `source` rewritten to that address (version constraints dropped - a
 * builtin provider has no published versions to match against) rather
 * than hardcoding just the one `aws` name, in case a future revision of
 * the demo stack adds another provider.
 */
function adjustForWasiTofu(json) {
    const parsed = JSON.parse(json);
    if (parsed.terraform?.backend !== undefined) {
        delete parsed.terraform.backend;
    }
    for (const [name, provider] of Object.entries(parsed.terraform?.required_providers ?? {})) {
        provider.source = `terraform.io/builtin/${name}`;
        delete provider.version;
    }
    return JSON.stringify(parsed, undefined, 2);
}
function toKebabCase(exportName) {
    return exportName.replace(/([A-Z])/g, '-$1').toLowerCase();
}
/** Resolves a typed subcommand to one of the component's own exported function names, via automatic discovery plus `ALIASES`. */
function resolveExportName(exports, subcommand) {
    const candidates = exports;
    const alias = ALIASES[subcommand];
    if (alias !== undefined && typeof candidates[alias] === 'function') {
        return alias;
    }
    for (const key of Object.keys(candidates)) {
        if (key === '_util' || typeof candidates[key] !== 'function') {
            continue;
        }
        if (toKebabCase(key) === subcommand) {
            return key;
        }
    }
    return undefined;
}
/**
 * Runs TerraConstructs's fixed demo stack (one `AwsStack` with one
 * `storage.Bucket` - see `terraconstructs-base/tools/wasi/src/synth.mjs`),
 * compiled as a wasip2 component via componentize-js (bin/build-
 * terraconstructs-preview2.sh transpiles the already-built
 * `dist/terraconstructs.wasm`). Same host as the aws-cli/cdk components
 * (plain WASI 0.2.12 throughout, no custom imports) - `runPreview2Component`/
 * `createPreview2ImportScope`.
 *
 * The component also exports its own `deploy`/`diff`/`destroy`, each
 * reimplementing what the real `tofu` lifecycle would do - `deploy`/
 * `destroy` as hand-signed S3 REST calls (see that project's README,
 * "Deploying without `terraform apply`"), `diff` as a check against a
 * one-file local-backend state (`src/state.mjs`) - a stand-in for when
 * there's no real `tofu`/`terraform` to call, which isn't true here
 * anymore. So this tool never calls those three exports: `deploy`/`diff`/
 * `destroy` all call `synthesize()` (or, for `destroy`, just read what's
 * already there) and drive the real `tofu` component (`tofuTool.ts`, from
 * the previous playground step) instead - `tofu init` + `apply`/`plan`/
 * `destroy` - so this actually exercises OpenTofu's own plan/apply graph,
 * not a hand-ported subset of it. Calling the component's own versions
 * here would also leave its local-backend state file out of sync with
 * what `tofu` actually deployed, since the two don't share any state.
 *
 * `tofu.run()` already loads the emulator and sets AWS credentials/
 * endpoint itself for whichever of its own subcommands need it (`apply`/
 * `plan`/`destroy` do, `init` doesn't - see tofuTool.ts's
 * `EMULATOR_COMMANDS`), so nothing here needs to duplicate that. None of
 * `synth`/`list-stacks`/`version`/`help` touch the network at all.
 */
export class CdktnTool {
    context;
    tofu;
    component;
    constructor(context, tofu) {
        this.context = context;
        this.tofu = tofu;
    }
    contributeHandlers(target) {
        target.registerCommandHandler('cdktn', async (_command, args, cwd, stdio, rootFileSystem) => {
            return this.execute(args, cwd, stdio, rootFileSystem);
        });
    }
    async getComponent() {
        if (this.component === undefined) {
            const uri = Uri.joinPath(this.context.extensionUri, 'wasm', 'terraconstructs-preview2', 'terraconstructs.js');
            // A template, not a literal. This avoids tsc requiring the
            // generated module (gitignored, vendored on demand - see
            // bin/build-terraconstructs-preview2.sh) to exist just to
            // typecheck this file.
            this.component = import(`${uri.toString()}`);
        }
        return this.component;
    }
    getCoreModuleLoader() {
        const extensionUri = this.context.extensionUri;
        return (name) => WebAssembly.compileStreaming(fetch(Uri.joinPath(extensionUri, 'wasm', 'terraconstructs-preview2', name).toString()));
    }
    /**
     * `/tmp` scratch space, backed by memory and discarded after each call -
     * unlike the README's claim that `synthesize()` needs no real file I/O
     * at runtime, every export actually touches `/tmp` now (confirmed by
     * running `list-stacks` without it: `ENOENT: no WASI preopen contains
     * '/tmp'`), likely cdktn's own asset-staging path. `deploy`/`diff`/
     * `destroy`'s own one-file local-backend state (`src/state.mjs`) would
     * also live here, but this tool never calls those exports - see the
     * class doc.
     */
    async createFilesystem(wasm2) {
        return {
            adapter: await wasm2.preview3.createFilesystemAdapter(),
            preopens: { [TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle()) }
        };
    }
    async execute(args, cwd, stdio, rootFileSystem) {
        const subcommand = args[0] ?? '';
        if (HELP_ALIASES.has(subcommand)) {
            writeTo(stdio, 'out')(new TextEncoder().encode(`${HELP_TEXT}\n`));
            return 0;
        }
        if (subcommand === 'synth' || subcommand === 'deploy' || subcommand === 'diff' || subcommand === 'destroy') {
            const stackId = await this.getStackId(stdio);
            if (stackId === undefined) {
                return 1;
            }
            // cwd.replace(...): webshell cwds are never root ('/'), so this
            // never produces a double slash.
            const stackDir = `${cwd.replace(/\/$/, '')}/${OUT_DIR}/${STACKS_DIR}/${stackId}`;
            const stackDirUri = await rootFileSystem.toVSCode(stackDir);
            if (stackDirUri === undefined) {
                writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: cannot resolve working directory '${stackDir}'\n`));
                return 1;
            }
            await workspace.fs.createDirectory(stackDirUri);
            if (subcommand === 'synth') {
                return this.synthesizeToFile(stackDirUri, stackId, stdio);
            }
            if (subcommand === 'deploy' || subcommand === 'diff') {
                const synthCode = await this.synthesizeToFile(stackDirUri, stackId, stdio);
                if (synthCode !== 0) {
                    return synthCode;
                }
                const initCode = await this.tofu.run(['init'], stackDir, stdio, rootFileSystem);
                if (initCode !== 0) {
                    return initCode;
                }
                return this.tofu.run(subcommand === 'deploy' ? ['apply', '-auto-approve'] : ['plan'], stackDir, stdio, rootFileSystem);
            }
            // destroy
            const initCode = await this.tofu.run(['init'], stackDir, stdio, rootFileSystem);
            if (initCode !== 0) {
                return initCode;
            }
            return this.tofu.run(['destroy', '-auto-approve'], stackDir, stdio, rootFileSystem);
        }
        return this.callExport(subcommand, stdio);
    }
    /** Instantiates the component once for one call into it - shared by every method below. */
    async runComponent(stdio, use) {
        const component = await this.getComponent();
        const wasm2 = await Wasm2.load();
        return wasm2.preview3.runPreview2Component(component, this.getCoreModuleLoader(), async () => wasm2.preview3.createPreview2ImportScope({
            cli: {
                arguments: [],
                environment: {},
                initialCwd: '/',
                stdin: { blockingRead: () => new Uint8Array() },
                stdout: { write: writeTo(stdio, 'out') },
                stderr: { write: writeTo(stdio, 'err') }
            },
            filesystem: await this.createFilesystem(wasm2)
        }), use);
    }
    /** `list-stacks`/`version` (and their aliases) - plain reads from the component, no `tofu` involved. */
    async callExport(subcommand, stdio) {
        return this.runComponent(stdio, async (exports) => {
            const exportName = resolveExportName(exports, subcommand);
            if (exportName === undefined) {
                writeTo(stdio, 'err')(new TextEncoder().encode(`cdktn: unknown command '${subcommand}'. Run "cdktn help" for the list of commands.\n`));
                return 1;
            }
            try {
                const result = await exports[exportName]();
                writeTo(stdio, 'out')(new TextEncoder().encode(`${result}\n`));
                return 0;
            }
            catch (error) {
                const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
                writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
                return 1;
            }
        });
    }
    /** The fixed demo stack's id, used to name its `cdktf.out/stacks/<id>` directory the same way real `cdktf`/`cdktn` would. */
    async getStackId(stdio) {
        return this.runComponent(stdio, async (exports) => {
            try {
                return await exports.listStacks();
            }
            catch (error) {
                const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
                writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
                return undefined;
            }
        });
    }
    async synthesizeToFile(stackDirUri, stackId, stdio) {
        return this.runComponent(stdio, async (exports) => {
            let json;
            try {
                json = await exports.synthesize();
            }
            catch (error) {
                const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
                writeTo(stdio, 'err')(new TextEncoder().encode(`${message}\n`));
                return 1;
            }
            const fileUri = Uri.joinPath(stackDirUri, SYNTH_FILE_NAME);
            await workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
            writeTo(stdio, 'out')(new TextEncoder().encode(`Wrote ${OUT_DIR}/${STACKS_DIR}/${stackId}/${SYNTH_FILE_NAME}\n`));
            return 0;
        });
    }
}
//# sourceMappingURL=cdktnTool.js.map