import { size } from '../baseTypes';
import { CharacterDeviceDriver, DeviceId } from '../deviceDriver';
import { fdflags } from './wasi';
interface Stdin {
    readonly ended: boolean;
    readonly size: number;
    read(mode: 'max', maxBytesToRead: size): Promise<Uint8Array>;
}
interface Stdout {
    write(chunk: Uint8Array): Promise<void>;
}
export declare function create(deviceId: DeviceId, stdin: Stdin | undefined, stdout: Stdout | undefined, stderr: Stdout | undefined, stdinFdflags?: fdflags): CharacterDeviceDriver;
export {};
//# sourceMappingURL=pipeDriver.d.ts.map