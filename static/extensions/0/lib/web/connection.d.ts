import { HostConnection } from '../common/preview1/host';
import { ServiceMessage, WasiCallMessage, WorkerMessage } from '../common/preview1/connection';
export declare abstract class BrowserHostConnection extends HostConnection {
    private readonly port;
    constructor(port: MessagePort | Worker | DedicatedWorkerGlobalScope);
    postMessage(message: WasiCallMessage | WorkerMessage): void;
    destroy(): void;
    protected abstract handleMessage(_message: ServiceMessage): Promise<void>;
}
//# sourceMappingURL=connection.d.ts.map