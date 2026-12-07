// Scratch playground extension, not a published package - importing
// webshell's compiled output directly by relative path instead of through
// npm/workspace dependency resolution (this repo has no npm workspaces;
// cross-package deps are normally wired via build/bin/symlink.js, which
// intentionally doesn't know about this untracked playground directory).
import { WebShell } from '../../../../../vscode-wasm/webshell/lib/common/client';
import { AwsCdkTool } from './awsCdkTool';
import { AwsCliTool } from './awsCliTool';
import { CdktnTool } from './cdktnTool';
import { EmulatorTool } from './emulatorTool';
import { TofuTool } from './tofuTool';
import { TscTool } from './tscTool';
export async function activate(context) {
    const webshell = await WebShell.load();
    new AwsCliTool(context).contributeHandlers(webshell);
    new AwsCdkTool(context).contributeHandlers(webshell);
    new EmulatorTool(context).contributeHandlers(webshell);
    new TscTool(context).contributeHandlers(webshell);
    const tofu = new TofuTool(context);
    tofu.contributeHandlers(webshell);
    new CdktnTool(context, tofu).contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map