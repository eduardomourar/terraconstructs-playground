import { Event, Extension } from 'vscode';
export interface CommandMountPointContribution {
    mountPoint: string;
    command: string;
}
export declare namespace CommandMountPointContribution {
    function is(value: object): value is CommandMountPointContribution;
}
export interface CommandMountPoint extends CommandMountPointContribution {
    extension: Extension<any>;
}
export interface DirectoryMountPointContribution {
    mountPoint: string;
    path: string;
}
export declare namespace DirectoryMountPointContribution {
    function is(value: object): value is DirectoryMountPointContribution;
}
export interface DirectoryMountPoint extends DirectoryMountPointContribution {
    extension: Extension<any>;
}
export interface ChangeEvent {
    commands: {
        added: CommandMountPoint[];
        removed: CommandMountPoint[];
    };
    directories: {
        added: DirectoryMountPoint[];
        removed: DirectoryMountPoint[];
    };
}
export interface WebShellContributions {
    readonly onChanged: Event<ChangeEvent>;
    getCommandMountPoints(): CommandMountPoint[];
    getDirectoryMountPoints(): DirectoryMountPoint[];
}
declare class WebShellContributionsImpl implements WebShellContributions {
    private commandMountPoints;
    private directoryMountPoints;
    private readonly _onChanged;
    constructor();
    get onChanged(): Event<ChangeEvent>;
    initialize(): void;
    getCommandMountPoints(): CommandMountPoint[];
    getDirectoryMountPoints(): DirectoryMountPoint[];
    private parseExtensions;
    private handleExtensionsChanged;
}
export declare const WebShellContributions: WebShellContributionsImpl;
export {};
//# sourceMappingURL=webShellContributions.d.ts.map