import { ExtensionContext } from 'vscode';
import { HandlerTarget } from './types';
/**
 * Runs the Webshell's coreutils as a wasip3 component.
 *
 * Stdin reads are asynchronous, so a pending read never blocks stdout delivery.
 */
export declare class CoreUtils {
    private readonly context;
    private coreUtils;
    private filesystemBridge;
    private filesystemGeneration;
    constructor(context: ExtensionContext);
    private invalidateFilesystemBridge;
    contributeHandlers(target: HandlerTarget): void;
    private getFilesystemBridge;
    private getCoreUtils;
    private readonly coreModules;
    private getCoreModuleLoader;
    private execute;
    private run;
}
//# sourceMappingURL=coreUtils.d.ts.map