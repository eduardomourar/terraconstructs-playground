import { LogOutputChannel, Uri } from 'vscode';
import { WasiProcess } from '../common/preview1/process';
import { WasiService, ServiceConnection } from '../common/preview1/service';
import type { ptr, u32 } from '../common/baseTypes';
import type { ServiceMessage } from '../common/preview1/connection';
import type { ProcessOptions } from '../common/api';
export declare class BrowserServiceConnection extends ServiceConnection {
    private readonly port;
    constructor(wasiService: WasiService, port: MessagePort | Worker, logChannel?: LogOutputChannel | undefined);
    postMessage(message: ServiceMessage): void;
}
export declare class BrowserWasiProcess extends WasiProcess {
    private readonly baseUri;
    private readonly module;
    private importsMemory;
    private readonly memoryDescriptor;
    private memory;
    private mainWorker;
    private threadWorkers;
    constructor(baseUri: Uri, programName: string, module: WebAssembly.Module | Promise<WebAssembly.Module>, memory: WebAssembly.Memory | WebAssembly.MemoryDescriptor | undefined, options?: ProcessOptions);
    protected procExit(): Promise<void>;
    terminate(): Promise<number>;
    protected startMain(wasiService: WasiService): Promise<void>;
    protected startThread(wasiService: WasiService, tid: u32, start_arg: ptr): Promise<void>;
    private cleanUpWorkers;
    protected threadEnded(tid: u32): Promise<void>;
    private doesImportMemory;
}
//# sourceMappingURL=process.d.ts.map