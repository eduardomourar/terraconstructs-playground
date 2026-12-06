"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WasmPseudoterminalImpl = void 0;
/* --------------------------------------------------------------------------------------------
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 * ------------------------------------------------------------------------------------------ */
const vscode_1 = require("vscode");
const api_1 = require("../api");
const ral_1 = __importDefault(require("../ral"));
class LineBuffer {
    offset;
    cursor;
    content;
    constructor() {
        this.offset = 0;
        this.cursor = 0;
        this.content = [];
    }
    clear() {
        this.offset = 0;
        this.cursor = 0;
        this.content = [];
    }
    setContent(content) {
        this.content = content.split('');
        this.cursor = this.content.length;
    }
    getOffset() {
        return this.offset;
    }
    setOffset(offset) {
        this.offset = offset;
    }
    getLine() {
        return this.content.join('');
    }
    getCursor() {
        return this.cursor;
    }
    isCursorAtEnd() {
        return this.cursor === this.content.length;
    }
    isCursorAtBeginning() {
        return this.cursor === 0;
    }
    insert(value) {
        for (const char of value) {
            this.content.splice(this.cursor, 0, char);
            this.cursor++;
        }
    }
    del() {
        if (this.cursor === this.content.length) {
            return false;
        }
        this.content.splice(this.cursor, 1);
        return true;
    }
    backspace() {
        if (this.cursor === 0) {
            return false;
        }
        this.cursor -= 1;
        this.content.splice(this.cursor, 1);
        return true;
    }
    moveCursorRelative(characters) {
        const newValue = this.cursor + characters;
        if (newValue < 0 || newValue > this.content.length) {
            return false;
        }
        this.cursor = newValue;
        return true;
    }
    moveCursorStartOfLine() {
        if (this.cursor === 0) {
            return false;
        }
        this.cursor = 0;
        return true;
    }
    moveCursorEndOfLine() {
        if (this.cursor === this.content.length) {
            return false;
        }
        this.cursor = this.content.length;
        return true;
    }
    moveCursorWordLeft() {
        if (this.cursor === 0) {
            return false;
        }
        let index;
        // check if we are at the beginning of a word
        if (this.content[this.cursor - 1] === ' ') {
            index = this.cursor - 2;
            while (index > 0) {
                if (this.content[index] === ' ') {
                    index--;
                }
                else {
                    break;
                }
            }
        }
        else {
            index = this.cursor;
        }
        if (index === 0) {
            this.cursor = index;
            return true;
        }
        // On the first character that is not space
        while (index > 0) {
            if (this.content[index] === ' ') {
                index++;
                break;
            }
            else {
                index--;
            }
        }
        this.cursor = index;
        return true;
    }
    moveCursorWordRight() {
        if (this.cursor === this.content.length) {
            return false;
        }
        let index;
        if (this.content[this.cursor] === ' ') {
            index = this.cursor + 1;
            while (index < this.content.length) {
                if (this.content[index] === ' ') {
                    index++;
                }
                else {
                    break;
                }
            }
        }
        else {
            index = this.cursor;
        }
        if (index === this.content.length) {
            this.cursor = index;
            return true;
        }
        while (index < this.content.length) {
            if (this.content[index] === ' ') {
                break;
            }
            else {
                index++;
            }
        }
        this.cursor = index;
        return true;
    }
}
class CommandHistory {
    history;
    current;
    constructor() {
        this.history = [''];
        this.current = 0;
    }
    update(command) {
        this.history[this.history.length - 1] = command;
    }
    markExecuted() {
        // We execute a command from the history so we need to add it to the top.
        if (this.current !== this.history.length - 1) {
            this.history[this.history.length - 1] = this.history[this.current];
        }
        if (this.history[this.history.length - 1] === this.history[this.history.length - 2]) {
            this.history.pop();
        }
        this.history.push('');
        this.current = this.history.length - 1;
    }
    previous() {
        if (this.current === 0) {
            return undefined;
        }
        return this.history[--this.current];
    }
    next() {
        if (this.current === this.history.length - 1) {
            return undefined;
        }
        return this.history[++this.current];
    }
}
class WasmPseudoterminalImpl {
    options;
    commandHistory;
    state;
    _onDidClose;
    onDidClose;
    _onDidWrite;
    onDidWrite;
    _onDidChangeName;
    onDidChangeName;
    _onDidCtrlC;
    onDidCtrlC;
    _onAnyKey;
    onAnyKey;
    _onDidChangeState;
    onDidChangeState;
    _onDidCloseTerminal;
    onDidCloseTerminal;
    lines;
    lineBuffer;
    readlineCallback;
    isOpen;
    nameBuffer;
    writeBuffer;
    encoder;
    decoder;
    isStdInClosed;
    constructor(options = {}) {
        this.options = options;
        this.commandHistory = this.options.history ? new CommandHistory() : undefined;
        this.state = api_1.PseudoterminalState.busy;
        this._onDidClose = new vscode_1.EventEmitter();
        this.onDidClose = this._onDidClose.event;
        this._onDidWrite = new vscode_1.EventEmitter();
        this.onDidWrite = this._onDidWrite.event;
        this._onDidChangeName = new vscode_1.EventEmitter();
        this.onDidChangeName = this._onDidChangeName.event;
        this._onDidCtrlC = new vscode_1.EventEmitter();
        this.onDidCtrlC = this._onDidCtrlC.event;
        this._onAnyKey = new vscode_1.EventEmitter();
        this.onAnyKey = this._onAnyKey.event;
        this._onDidChangeState = new vscode_1.EventEmitter();
        this.onDidChangeState = this._onDidChangeState.event;
        this._onDidCloseTerminal = new vscode_1.EventEmitter();
        this.onDidCloseTerminal = this._onDidCloseTerminal.event;
        this.encoder = (0, ral_1.default)().TextEncoder.create();
        this.decoder = (0, ral_1.default)().TextDecoder.create();
        this.isStdInClosed = false;
        this.lines = [];
        this.lineBuffer = new LineBuffer();
        this.isOpen = false;
    }
    get stdio() {
        return {
            in: { kind: 'terminal', terminal: this },
            out: { kind: 'terminal', terminal: this },
            err: { kind: 'terminal', terminal: this }
        };
    }
    setState(state) {
        const old = this.state;
        this.state = state;
        if (old !== state) {
            if (state === api_1.PseudoterminalState.free || state === api_1.PseudoterminalState.idle) {
                // Only stdin's EOF flag resets here, not queued or partially typed input: a
                // user typing a next command while the current one is still running (e.g.
                // `echo next` during `sleep`) must have it run once that command finishes,
                // not lose it just because the pseudoterminal returned to idle in between.
                this.isStdInClosed = false;
            }
            this._onDidChangeState.fire({ old, new: state });
        }
    }
    getState() {
        return this.state;
    }
    setName(name) {
        if (this.isOpen) {
            this._onDidChangeName.fire(name);
        }
        else {
            this.nameBuffer = name;
        }
    }
    open() {
        this.isOpen = true;
        if (this.nameBuffer !== undefined) {
            this._onDidChangeName.fire(this.nameBuffer);
            this.nameBuffer = undefined;
        }
        if (this.writeBuffer !== undefined) {
            for (const item of this.writeBuffer) {
                this._onDidWrite.fire(item);
            }
            this.writeBuffer = undefined;
        }
    }
    close() {
        this._onDidCloseTerminal.fire();
    }
    async read(_maxBytesToRead) {
        if (this.isStdInClosed && this.lines.length === 0) {
            return new Uint8Array(0);
        }
        const value = await this.readline();
        return this.encoder.encode(value);
    }
    readline() {
        if (this.readlineCallback !== undefined) {
            throw new Error(`Already in readline mode`);
        }
        if (this.lines.length > 0) {
            return Promise.resolve(this.lines.shift());
        }
        if (this.isStdInClosed) {
            return Promise.resolve('');
        }
        else {
            return new Promise((resolve) => {
                this.readlineCallback = resolve;
            });
        }
    }
    write(content, encoding) {
        if (typeof content === 'string') {
            this.writeString(this.replaceNewlines(content));
            return Promise.resolve();
        }
        else {
            this.writeString(this.getString(content, encoding));
            return Promise.resolve(content.byteLength);
        }
    }
    writeString(str) {
        if (this.isOpen) {
            this._onDidWrite.fire(str);
        }
        else {
            if (this.writeBuffer === undefined) {
                this.writeBuffer = [];
            }
            this.writeBuffer.push(str);
        }
    }
    async prompt(prompt) {
        await this.write(prompt);
        this.lineBuffer.setOffset(prompt.length);
    }
    handleInput(data) {
        if (this.state === api_1.PseudoterminalState.free) {
            this._onAnyKey.fire();
            return;
        }
        const previousCursor = this.lineBuffer.getCursor();
        switch (data) {
            case '\x03': // ctrl+C
                this.handleInterrupt();
                break;
            case '\x04': // ctrl+D (end of transmission)
                this.handleEOT(data);
                break;
            case '\x06': // ctrl+f
            case '\x1b[C': // right
                this.adjustCursor(this.lineBuffer.moveCursorRelative(1), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x1bf': // alt+f
            case '\x1b[1;5C': // ctrl+right
                this.adjustCursor(this.lineBuffer.moveCursorWordRight(), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x02': // ctrl+b
            case '\x1b[D': // left
                this.adjustCursor(this.lineBuffer.moveCursorRelative(-1), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x1bb': // alt+b
            case '\x1b[1;5D': // ctrl+left
                this.adjustCursor(this.lineBuffer.moveCursorWordLeft(), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x01': // ctrl+a
            case '\x1b[H': // home
                this.adjustCursor(this.lineBuffer.moveCursorStartOfLine(), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x05': // ctrl+e
            case '\x1b[F': // end
                this.adjustCursor(this.lineBuffer.moveCursorEndOfLine(), previousCursor, this.lineBuffer.getCursor());
                break;
            case '\x1b[A': // up
                if (this.commandHistory === undefined) {
                    this.bell();
                }
                else {
                    const content = this.commandHistory.previous();
                    if (content !== undefined) {
                        this.eraseLine();
                        this.lineBuffer.setContent(content);
                        this.writeString(content);
                    }
                    else {
                        this.bell();
                    }
                }
                break;
            case '\x1b[B': // down
                if (this.commandHistory === undefined) {
                    this.bell();
                }
                else {
                    const content = this.commandHistory.next();
                    if (content !== undefined) {
                        this.eraseLine();
                        this.lineBuffer.setContent(content);
                        this.writeString(content);
                    }
                    else {
                        this.bell();
                    }
                }
                break;
            case '\x08': // shift+backspace
            case '\x7F': // backspace
                this.lineBuffer.backspace() ? this._onDidWrite.fire('\x1b[D\x1b[P') : this.bell();
                break;
            case '\x1b[3~': // delete key
                this.lineBuffer.del() ? this._onDidWrite.fire('\x1b[P') : this.bell();
                break;
            case '\r': // enter
                this.handleEnter();
                break;
            default:
                this.lineBuffer.insert(data);
                if (!this.lineBuffer.isCursorAtEnd()) {
                    this._onDidWrite.fire('\x1b[@');
                }
                this._onDidWrite.fire(data);
                if (this.commandHistory !== undefined) {
                    this.commandHistory.update(this.lineBuffer.getLine());
                }
        }
    }
    handleInterrupt() {
        this._onDidCtrlC.fire();
        this._onDidWrite.fire('\x1b[31m^C\x1b[0m\r\n');
        this.lineBuffer.clear();
        this.lines.length = 0;
        this.readlineCallback?.('\n');
        this.readlineCallback = undefined;
    }
    handleEnter() {
        this._onDidWrite.fire('\r\n');
        const line = this.lineBuffer.getLine();
        this.lineBuffer.clear();
        // Always stored with its terminator: a bare '' in `this.lines`/from `readline()`
        // must mean closed stdin with nothing buffered, never a blank line the user typed,
        // or callers can't tell the two apart (see `handleEOT`).
        this.lines.push(`${line}\n`);
        if (this.commandHistory !== undefined) {
            this.commandHistory.markExecuted();
        }
        if (this.readlineCallback !== undefined) {
            const result = this.lines.shift();
            this.readlineCallback(result);
            this.readlineCallback = undefined;
        }
    }
    handleEOT(_data) {
        this.isStdInClosed = true;
        const line = this.lineBuffer.getLine();
        this.lineBuffer.clear();
        if (line.length > 0) {
            this.lines.push(line);
        }
        if (this.readlineCallback !== undefined) {
            // An empty result signals end of input to a pending reader.
            const result = this.lines.length > 0 ? this.lines.shift() : '';
            this.readlineCallback(result);
            this.readlineCallback = undefined;
        }
    }
    adjustCursor(success, oldCursor, newCursor) {
        if (!success) {
            this.bell();
            return;
        }
        const change = oldCursor - newCursor;
        const code = change > 0 ? 'D' : 'C';
        const sequence = `\x1b[${code}`.repeat(Math.abs(change));
        this._onDidWrite.fire(sequence);
    }
    eraseLine() {
        const cursor = this.lineBuffer.getCursor();
        // Move cursor back to the start of the prompt
        this.adjustCursor(true, cursor, 0);
        // erase until end of line
        this._onDidWrite.fire(`\x1b[0J`);
    }
    bell() {
        this._onDidWrite.fire('\x07');
    }
    static terminalRegExp = /(\r\n)|(\n)/gm;
    replaceNewlines(str) {
        return str.replace(WasmPseudoterminalImpl.terminalRegExp, (match, m1, m2) => {
            if (m1) {
                return m1;
            }
            else if (m2) {
                return '\r\n';
            }
            else {
                return match;
            }
        });
    }
    getString(bytes, _encoding) {
        return this.replaceNewlines(this.decoder.decode(bytes.slice()));
    }
}
exports.WasmPseudoterminalImpl = WasmPseudoterminalImpl;
//# sourceMappingURL=terminal.js.map