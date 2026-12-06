export interface IPath {
    dirname(path: string): string;
    normalize(path: string): string;
    isAbsolute(path: string): boolean;
    join(...paths: string[]): string;
    basename(path: string, ext?: string): string;
    extname(path: string): string;
    sep: '/';
    delimiter: string;
}
export declare const posix: IPath;
export declare const normalize: (path: string) => string;
export declare const isAbsolute: (path: string) => boolean;
export declare const join: (...paths: string[]) => string;
export declare const dirname: (path: string) => string;
export declare const basename: (path: string, ext?: string) => string;
export declare const extname: (path: string) => string;
export declare const sep: "/";
export declare const delimiter: string;
//# sourceMappingURL=path.d.ts.map