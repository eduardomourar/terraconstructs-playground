import vscode from 'vscode';
import { WasiService } from '../preview1/service';
export type WorkspaceContent = {
    readonly root: vscode.Uri;
    readonly fixture: vscode.Uri;
    readonly tmp: vscode.Uri;
    readonly stats: {
        mtime: bigint;
        ctime: bigint;
    };
};
export declare function createWorkspaceContent(): Promise<WorkspaceContent>;
export declare function createTmp(workspaceContent: WorkspaceContent): Promise<void>;
export declare function cleanupTmp(workspaceContent: WorkspaceContent): Promise<void>;
export declare function cleanupWorkspaceContent(workspaceContent: WorkspaceContent): Promise<void>;
export declare function createWasiService(workspaceContent: WorkspaceContent): WasiService;
//# sourceMappingURL=index.d.ts.map