import { MessagePort, Worker } from 'worker_threads';
import { HostConnection } from '../common/preview1/host';
import type { ServiceMessage, WorkerMessage } from '../common/preview1/connection';
export declare abstract class NodeHostConnection extends HostConnection {
    private readonly port;
    constructor(port: MessagePort | Worker);
    postMessage(message: WorkerMessage): void;
    destroy(): void;
    protected abstract handleMessage(message: ServiceMessage): Promise<void>;
}
//# sourceMappingURL=connection.d.ts.map