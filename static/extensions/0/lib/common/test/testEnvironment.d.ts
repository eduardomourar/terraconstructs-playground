import { HostConnection, WasiHost } from '../preview1/host';
import { Memory } from './memory';
import { TestSetup } from './messages';
declare namespace TestEnvironment {
    function setup(connection: HostConnection, setup: TestSetup): void;
    function wasi(): WasiHost;
    function createMemory(byteLength?: number): Memory;
    function qualifier(): string;
    function stats(): TestSetup['stats'];
}
export default TestEnvironment;
//# sourceMappingURL=testEnvironment.d.ts.map