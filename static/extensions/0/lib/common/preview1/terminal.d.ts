import { Event } from 'vscode';
import { PseudoterminalState, Stdio, WasmPseudoterminal } from '../api';
export interface Options {
    history?: boolean;
}
export declare class WasmPseudoterminalImpl implements WasmPseudoterminal {
    private readonly options;
    private readonly commandHistory;
    private state;
    private readonly _onDidClose;
    readonly onDidClose: Event<void | number>;
    private readonly _onDidWrite;
    readonly onDidWrite: Event<string>;
    private readonly _onDidChangeName;
    readonly onDidChangeName: Event<string>;
    private readonly _onDidCtrlC;
    readonly onDidCtrlC: Event<void>;
    private readonly _onAnyKey;
    readonly onAnyKey: Event<void>;
    private readonly _onDidChangeState;
    readonly onDidChangeState: Event<{
        old: PseudoterminalState;
        new: PseudoterminalState;
    }>;
    private readonly _onDidCloseTerminal;
    readonly onDidCloseTerminal: Event<void>;
    private lines;
    private lineBuffer;
    private readlineCallback;
    private isOpen;
    private nameBuffer;
    private writeBuffer;
    private encoder;
    private decoder;
    private isStdInClosed;
    constructor(options?: Options);
    get stdio(): Stdio;
    setState(state: PseudoterminalState): void;
    getState(): PseudoterminalState;
    setName(name: string): void;
    open(): void;
    close(): void;
    read(_maxBytesToRead: number): Promise<Uint8Array>;
    readline(): Promise<string>;
    write(content: string): Promise<void>;
    write(content: Uint8Array, encoding?: 'utf-8'): Promise<number>;
    private writeString;
    prompt(prompt: string): Promise<void>;
    handleInput(data: string): void;
    private handleInterrupt;
    private handleEnter;
    private handleEOT;
    private adjustCursor;
    private eraseLine;
    private bell;
    private static terminalRegExp;
    private replaceNewlines;
    private getString;
}
//# sourceMappingURL=terminal.d.ts.map