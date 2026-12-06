import { ServiceMessage, WorkerMessage } from '../../common/preview1/connection';
export interface TestsDoneMessage {
    method: 'testsDone';
    failures: number;
}
export declare namespace TestsDoneMessage {
    function is(message: WorkerMessage): message is TestsDoneMessage;
}
export interface ConsoleMessage {
    readonly method: 'console';
    readonly severity: 'log' | 'info' | 'warn' | 'error';
    readonly args: any[];
}
export declare namespace ConsoleMessage {
    function is(message: WorkerMessage): message is ConsoleMessage;
}
export interface TestSetupMessage {
    readonly method: 'testSetup';
    readonly shared: boolean;
    readonly stats: {
        mtime: bigint;
        ctime: bigint;
    };
}
export declare namespace TestSetupMessage {
    function is(message: ServiceMessage): message is TestSetupMessage;
}
export type TestSetup = Omit<TestSetupMessage, 'method'>;
//# sourceMappingURL=messages.d.ts.map