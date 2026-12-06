import { ptr } from '../baseTypes';
export declare namespace wasi {
    type Uint32 = {
        readonly $ptr: ptr;
        value: number;
    };
    type Uint32Array = {
        readonly $ptr: ptr;
        size: number;
        get(index: number): number;
        set(index: number, value: number): void;
    };
    type Uint64 = {
        readonly $ptr: ptr;
        value: bigint;
    };
    type String = {
        readonly $ptr: ptr;
        byteLength: number;
    };
    type StringBuffer = {
        readonly $ptr: ptr;
        get value(): string;
    };
    type Bytes = {
        readonly $ptr: ptr;
        readonly byteLength: number;
    };
    type StructArray<T> = {
        readonly $ptr: ptr;
        size: number;
        get(index: number): T;
    };
}
export declare class Memory {
    private readonly raw;
    private readonly dataView;
    private index;
    private readonly encoder;
    private readonly decoder;
    constructor(byteLength?: number, shared?: boolean);
    get buffer(): ArrayBufferLike;
    grow(_delta: number): number;
    getRaw(): ArrayBufferLike;
    alloc(bytes: number): wasi.Bytes;
    allocStruct<T>(info: {
        size: number;
        create: (memory: DataView, ptr: ptr) => T;
    }): T;
    allocStructArray<T>(size: number, info: {
        size: number;
        create: (memory: DataView, ptr: ptr) => T;
    }): wasi.StructArray<T>;
    readStruct<T>(ptr: ptr<T>, info: {
        size: number;
        create: (memory: DataView, ptr: ptr) => T;
    }): T;
    allocUint32(value?: number): wasi.Uint32;
    allocUint32Array(size: number): wasi.Uint32Array;
    allocBigUint64(value?: bigint): wasi.Uint64;
    allocString(value: string): wasi.String;
    allocStringBuffer(length: number): wasi.StringBuffer;
    readString(ptr: ptr): string;
    allocBytes(bytes: Uint8Array): wasi.Bytes;
    readBytes(ptr: ptr, length: number): Uint8Array;
    private allocRaw;
    private getStringLength;
}
//# sourceMappingURL=memory.d.ts.map