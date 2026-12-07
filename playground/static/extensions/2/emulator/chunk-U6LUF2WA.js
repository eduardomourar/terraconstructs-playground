import {
  checkedU64,
  checkedU64AsNumber,
  inputStreamCreate,
  outputStreamCreate,
  pollableCreate,
  preview2StreamErrorCode,
  readableFromPreview2Input,
  writeToPreview2Output
} from "./chunk-4HZX6RMQ.js";

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/config.js
var _cwd = "/";
function _getCwd() {
  return _cwd;
}

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/environment.js
var _env = [];
var _args = [];
var _cwd2 = "/";
var environment = {
  getEnvironment() {
    return _env;
  },
  getArguments() {
    return _args;
  },
  initialCwd() {
    return _cwd2;
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/cli.js
var symbolDispose = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
var ComponentExit = class extends Error {
  exitError = true;
  code;
  constructor(code) {
    super(`Component exited ${code === 0 ? "successfully" : "with error"}`);
    this.code = code;
  }
};
function createExit(onExit) {
  return {
    exit(status) {
      const code = status.tag === "err" ? 1 : 0;
      onExit?.(code);
      throw new ComponentExit(code);
    },
    // @ts-expect-error - Available only wasi-cli v0.2.12
    exitWithCode(code) {
      onExit?.(code);
      throw new ComponentExit(code);
    }
  };
}
var exit = createExit();
function _setStderr(handler) {
  stderrStream.handler = handler;
}
function _setStdout(handler) {
  stdoutStream.handler = handler;
}
var stdinStream = inputStreamCreate({
  blockingRead() {
    throw { tag: "closed" };
  },
  subscribe() {
    return pollableCreate();
  },
  [symbolDispose]() {
  }
});
function consoleStream(writeLine) {
  const decoder = new TextDecoder();
  let pending = "";
  const emitCompleteLines = () => {
    const lines = pending.split("\n");
    pending = lines.pop();
    for (const line of lines) {
      writeLine(line.endsWith("\r") ? line.slice(0, -1) : line);
    }
  };
  const flush = () => {
    pending += decoder.decode();
    if (pending) {
      writeLine(pending);
    }
    pending = "";
  };
  return {
    write(contents) {
      pending += decoder.decode(contents, { stream: true });
      emitCompleteLines();
    },
    flush,
    blockingFlush() {
      this.flush?.();
    },
    // OutputStream marks itself closed before calling the handler's drop.
    drop: flush
  };
}
var stdoutStream = outputStreamCreate(consoleStream((line) => console.log(line)));
var stderrStream = outputStreamCreate(consoleStream((line) => console.error(line)));
var stdin = {
  getStdin() {
    return stdinStream;
  }
};
var stdout = {
  getStdout() {
    return stdoutStream;
  }
};
var stderr = {
  getStderr() {
    return stderrStream;
  }
};
var terminalStderr = {
  getTerminalStderr() {
    return void 0;
  }
};
var terminalStdin = {
  getTerminalStdin() {
    return void 0;
  }
};
var terminalStdout = {
  getTerminalStdout() {
    return void 0;
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/environment.js
var initialCwd = environment.initialCwd();
function getEnvironment() {
  return environment.getEnvironment();
}
function getArguments() {
  return environment.getArguments();
}
function getInitialCwd() {
  return initialCwd;
}
var environment_default = {
  getEnvironment,
  getArguments,
  getInitialCwd
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/exit.js
var exitWithCodeV2 = exit;
function exit2(status) {
  exit.exit(status);
}
function exitWithCode(statusCode) {
  exitWithCodeV2.exitWithCode(statusCode);
}
var exit_default = {
  exit: exit2,
  exitWithCode
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/output.js
var SYMBOL_DISPOSE = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
function outputReader(data) {
  let next;
  let dispose;
  let interrupt = false;
  if (typeof data.read === "function") {
    const reader = data;
    next = (options) => reader.read(options);
    const close = reader[SYMBOL_DISPOSE] ?? reader.close ?? reader.cancel;
    dispose = () => close?.call(reader);
    interrupt = !close;
  } else if (typeof data.getReader === "function") {
    const reader = data.getReader();
    next = async () => {
      try {
        const result = await reader.read();
        if (result.done) {
          reader.releaseLock();
        }
        return result;
      } catch (error) {
        reader.releaseLock();
        throw error;
      }
    };
    dispose = () => {
      const cancelled = reader.cancel();
      reader.releaseLock();
      return cancelled;
    };
  } else {
    const iterator = data[Symbol.asyncIterator]();
    next = () => iterator.next();
    dispose = () => iterator.return?.();
    interrupt = true;
  }
  let ended = false;
  let finishRead;
  return {
    /** Read one chunk, allowing shutdown to interrupt a suspended async iterator. */
    async read(options) {
      if (ended) {
        return null;
      }
      const closed = new Promise((resolve) => {
        finishRead = () => resolve(null);
      });
      try {
        const reading = next(options);
        const result = await (interrupt ? Promise.race([reading, closed]) : reading);
        if (result === null || result && typeof result === "object" && "done" in result && result.done) {
          ended = true;
        }
        return result;
      } finally {
        finishRead = void 0;
      }
    },
    /** Stop further reads while preserving an in-flight generated stream copy. */
    close() {
      if (ended) {
        return;
      }
      ended = true;
      if (interrupt) {
        finishRead?.();
      }
      Promise.resolve(dispose()).catch(() => {
      });
    }
  };
}
function createOutput(getOutput, setOutput) {
  const transfers = /* @__PURE__ */ new Set();
  let drain;
  function setHandler(handler, acknowledge) {
    setOutput(handler);
    drain = acknowledge;
  }
  const output = {
    /** Transfer stream bytes using the existing synchronous output handler contract. */
    async writeViaStream(data) {
      try {
        const reader = outputReader(data);
        const transfer = { close: () => reader.close(), finished: null };
        transfers.add(transfer);
        const finished = writeToPreview2Output(reader, getOutput()).then(() => ({ tag: "ok", val: void 0 })).catch((error) => {
          reader.close();
          return { tag: "err", val: preview2StreamErrorCode(error) };
        }).finally(() => transfers.delete(transfer));
        transfer.finished = finished;
        return await finished;
      } catch (error) {
        return { tag: "err", val: preview2StreamErrorCode(error) };
      }
    },
    /** Flush the destination and await its optional acknowledgement without guest EOF. */
    async _flush() {
      const acknowledge = drain;
      getOutput().blockingFlush();
      await acknowledge?.();
    },
    /** Close active host readers and drain accepted output, leaving the destination open. */
    async _shutdown() {
      const pending = [...transfers];
      for (const transfer of pending) {
        transfer.close();
      }
      await Promise.all(pending.map((transfer) => transfer.finished));
      await output._flush();
    }
  };
  return { output, setHandler };
}

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/stderr.js
var { output: OUTPUT, setHandler: SET_HANDLER } = createOutput(() => stderr.getStderr(), _setStderr);
var stderr_default = OUTPUT;

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/stdin.js
function readViaStream() {
  return readableFromPreview2Input(stdin.getStdin(), () => "io");
}
var stdin_default = {
  readViaStream
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/stdout.js
var { output: OUTPUT2, setHandler: SET_HANDLER2 } = createOutput(() => stdout.getStdout(), _setStdout);
var stdout_default = OUTPUT2;

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/terminal-input.js
var TerminalInput = class {
};
var terminal_input_default = {
  TerminalInput
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/terminal-output.js
var TerminalOutput = class {
};
var terminal_output_default = {
  TerminalOutput
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/terminal-stderr.js
function getTerminalStderr() {
  return terminalStderr.getTerminalStderr();
}
var terminal_stderr_default = {
  getTerminalStderr
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/terminal-stdin.js
function getTerminalStdin() {
  return terminalStdin.getTerminalStdin();
}
var terminal_stdin_default = {
  getTerminalStdin
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/cli/terminal-stdout.js
function getTerminalStdout() {
  return terminalStdout.getTerminalStdout();
}
var terminal_stdout_default = {
  getTerminalStdout
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/clocks.js
var MAX_TIMEOUT_MS = 2147483647;
function timeout(durationNs) {
  let remainingMs = Number((durationNs + 999999n) / 1000000n);
  return new Promise((resolve) => {
    const next = () => {
      if (remainingMs <= 0) {
        resolve();
        return;
      }
      const delay = Math.min(remainingMs, MAX_TIMEOUT_MS);
      remainingMs -= delay;
      setTimeout(next, delay);
    };
    next();
  });
}
var monotonicClock = {
  resolution() {
    return BigInt(1e6);
  },
  now() {
    return BigInt(Math.floor(performance.now() * 1e6));
  },
  subscribeInstant(instant) {
    instant = checkedU64(instant, "instant");
    const now3 = monotonicClock.now();
    if (instant <= now3) {
      return pollableCreate();
    }
    return monotonicClock.subscribeDuration(instant - now3);
  },
  subscribeDuration(duration) {
    duration = checkedU64(duration, "duration");
    if (duration === 0n) {
      return pollableCreate();
    }
    return pollableCreate(timeout(duration));
  }
};
var wallClock = {
  now() {
    let now3 = Date.now();
    const seconds = BigInt(Math.floor(now3 / 1e3));
    const nanoseconds = now3 % 1e3 * 1e6;
    return { seconds, nanoseconds };
  },
  resolution() {
    return { seconds: 0n, nanoseconds: 1e6 };
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/clocks/monotonic-clock.js
function now() {
  return monotonicClock.now();
}
function getResolution() {
  return monotonicClock.resolution();
}
function waitUntil(when) {
  const pollable = monotonicClock.subscribeInstant(when);
  if (!pollable.ready()) {
    return pollable.block();
  }
}
function waitFor(howLong) {
  const pollable = monotonicClock.subscribeDuration(howLong);
  if (!pollable.ready()) {
    return pollable.block();
  }
}
var monotonic_clock_default = {
  now,
  getResolution,
  waitUntil,
  waitFor
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/clocks/system-clock.js
function now2() {
  return wallClock.now();
}
function getResolution2() {
  const resolution = wallClock.resolution();
  return resolution.seconds * 1000000000n + BigInt(resolution.nanoseconds);
}
var system_clock_default = {
  now: now2,
  getResolution: getResolution2
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/filesystem/types.js
var symbolDispose2 = Symbol.dispose ?? /* @__PURE__ */ Symbol.for("dispose");
var TYPE_TAGS = /* @__PURE__ */ new Set([
  "block-device",
  "character-device",
  "directory",
  "fifo",
  "symbolic-link",
  "regular-file",
  "socket"
]);
function descriptorType(type) {
  if (TYPE_TAGS.has(type)) {
    return { tag: type };
  }
  return { tag: "other", val: type === "unknown" ? void 0 : type };
}
function filesystemErrorCode(error) {
  let tag = typeof error === "string" ? error : error?.tag;
  if (!tag && error instanceof Error) {
    tag = error.message;
  }
  if (tag === "would-block") {
    return { tag: "other", val: tag };
  }
  if (tag) {
    return { tag };
  }
  return { tag: "other", val: String(error) };
}
var FilesystemError = class extends Error {
  payload;
  constructor(error) {
    const payload = filesystemErrorCode(error);
    super(payload.tag);
    this.name = "FilesystemError";
    this.payload = payload;
  }
};
function filesystemCall(operation) {
  try {
    return operation();
  } catch (error) {
    throw error instanceof FilesystemError ? error : new FilesystemError(error);
  }
}
function stat(value) {
  return { ...value, type: descriptorType(value.type) };
}
var Descriptor = class _Descriptor {
  #descriptor;
  static _wrap(descriptor) {
    const wrapped = new _Descriptor();
    wrapped.#descriptor = descriptor;
    return wrapped;
  }
  readViaStream(offset) {
    return readableFromPreview2Input(this.#descriptor.readViaStream(offset), filesystemErrorCode);
  }
  async writeViaStream(data, offset) {
    try {
      await writeToPreview2Output(data, this.#descriptor.writeViaStream(offset));
      return { tag: "ok", val: void 0 };
    } catch (error) {
      return { tag: "err", val: filesystemErrorCode(error) };
    }
  }
  async appendViaStream(data) {
    try {
      await writeToPreview2Output(data, this.#descriptor.appendViaStream());
      return { tag: "ok", val: void 0 };
    } catch (error) {
      return { tag: "err", val: filesystemErrorCode(error) };
    }
  }
  async advise(offset, length, advice) {
    filesystemCall(() => this.#descriptor.advise(offset, length, advice));
  }
  async syncData() {
    filesystemCall(() => this.#descriptor.syncData());
  }
  async getFlags() {
    return filesystemCall(() => this.#descriptor.getFlags());
  }
  async getType() {
    return descriptorType(filesystemCall(() => this.#descriptor.getType()));
  }
  async setSize(size) {
    filesystemCall(() => this.#descriptor.setSize(size));
  }
  async setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    filesystemCall(() => this.#descriptor.setTimes(dataAccessTimestamp, dataModificationTimestamp));
  }
  readDirectory() {
    const directory = this.#descriptor.readDirectory();
    const stream = new ReadableStream({
      pull(controller) {
        try {
          const entry = directory.readDirectoryEntry();
          if (!entry) {
            controller.close();
            return;
          }
          controller.enqueue({ ...entry, type: descriptorType(entry.type) });
        } catch (error) {
          controller.error(error);
        }
      }
    });
    return [stream, Promise.resolve({ tag: "ok", val: void 0 })];
  }
  async sync() {
    filesystemCall(() => this.#descriptor.sync());
  }
  async createDirectoryAt(path) {
    filesystemCall(() => this.#descriptor.createDirectoryAt(path));
  }
  async stat() {
    return stat(filesystemCall(() => this.#descriptor.stat()));
  }
  async statAt(pathFlags, path) {
    return stat(filesystemCall(() => this.#descriptor.statAt(pathFlags, path)));
  }
  async setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
    filesystemCall(() => this.#descriptor.setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp));
  }
  async linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    filesystemCall(() => this.#descriptor.linkAt(oldPathFlags, oldPath, newDescriptor.#descriptor, newPath));
  }
  async openAt(pathFlags, path, openFlags, flags) {
    return _Descriptor._wrap(filesystemCall(() => this.#descriptor.openAt(pathFlags, path, openFlags, flags)));
  }
  async readlinkAt(path) {
    return filesystemCall(() => this.#descriptor.readlinkAt(path));
  }
  async removeDirectoryAt(path) {
    filesystemCall(() => this.#descriptor.removeDirectoryAt(path));
  }
  async renameAt(oldPath, newDescriptor, newPath) {
    filesystemCall(() => this.#descriptor.renameAt(oldPath, newDescriptor.#descriptor, newPath));
  }
  async symlinkAt(oldPath, newPath) {
    filesystemCall(() => this.#descriptor.symlinkAt(oldPath, newPath));
  }
  async unlinkFileAt(path) {
    filesystemCall(() => this.#descriptor.unlinkFileAt(path));
  }
  async isSameObject(other) {
    return filesystemCall(() => this.#descriptor.isSameObject(other.#descriptor));
  }
  async metadataHash() {
    return filesystemCall(() => this.#descriptor.metadataHash());
  }
  async metadataHashAt(pathFlags, path) {
    return filesystemCall(() => this.#descriptor.metadataHashAt(pathFlags, path));
  }
  [symbolDispose2]() {
    this.#descriptor[symbolDispose2]?.();
  }
};
function wrapDescriptor(descriptor) {
  return Descriptor._wrap(descriptor);
}
var types_default2 = {
  Descriptor
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/in-memory-filesystem.js
var rootEntries = /* @__PURE__ */ new WeakSet();
var timeZero = {
  seconds: 0n,
  nanoseconds: 0
};
function coerceToSafeIntegerNumber(obj) {
  let n;
  if (typeof obj === "number") {
    n = obj;
  } else if (typeof obj == "bigint") {
    n = Number(obj);
  } else {
    throw new TypeError(`unexpected non-numeric type: ${obj}`);
  }
  if (n > Number.MAX_SAFE_INTEGER) {
    throw new TypeError(`excessively large number: ${n}`);
  }
  return n;
}
var MAX_SYMLINK_DEPTH = 40;
function resolveEntry(root, path, followFinal, allowMissingFinal = false) {
  const directories = [root];
  const pending = path.split("/").reverse();
  let followed = 0;
  while (pending.length) {
    const parent = directories[directories.length - 1];
    if (!parent.dir) {
      throw "not-directory";
    }
    const name = pending.pop();
    if (name === "" || name === ".") {
      continue;
    }
    if (name === "..") {
      if (directories.length === 1) {
        throw "not-permitted";
      }
      directories.pop();
      continue;
    }
    const entry2 = parent.dir[name];
    const isFinal = pending.length === 0;
    if (!entry2) {
      if (isFinal && allowMissingFinal) {
        return { entry: void 0, parent, name };
      }
      throw "no-entry";
    }
    if (entry2.symlink !== void 0 && (!isFinal || followFinal)) {
      if (++followed > MAX_SYMLINK_DEPTH) {
        throw "loop";
      }
      if (entry2.symlink.startsWith("/")) {
        throw "not-permitted";
      }
      for (const segment of entry2.symlink.split("/").reverse()) {
        pending.push(segment);
      }
      continue;
    }
    if (isFinal) {
      return { entry: entry2, parent, name };
    }
    directories.push(entry2);
  }
  const entry = directories[directories.length - 1];
  return { entry, parent: entry, name: "" };
}
function lookupPath(root, path) {
  if (path === "." && rootEntries.has(root)) {
    return _getCwd();
  }
  return path;
}
function getChildEntry(parentEntry, subpath, followFinal) {
  return resolveEntry(parentEntry, lookupPath(parentEntry, subpath), !!followFinal).entry;
}
function getParentEntry(root, path) {
  const segments = path.split("/").filter((segment) => segment !== "" && segment !== ".");
  const name = segments.pop();
  if (!name || name === "..") {
    throw "invalid";
  }
  const parent = resolveEntry(root, segments.join("/"), true).entry;
  if (!parent.dir) {
    throw "not-directory";
  }
  return [parent, name];
}
function getSource(fileEntry) {
  if (typeof fileEntry.source === "string") {
    fileEntry.source = new TextEncoder().encode(fileEntry.source);
  }
  return fileEntry.source;
}
function describeEntry(entry) {
  if (entry.symlink !== void 0) {
    return {
      type: "symbolic-link",
      size: BigInt(new TextEncoder().encode(entry.symlink).byteLength)
    };
  }
  if (entry.dir) {
    return { type: "directory", size: 0n };
  }
  return { type: "regular-file", size: BigInt(getSource(entry).byteLength) };
}
function containsEntry(root, target) {
  if (root === target) {
    return true;
  }
  return root.dir ? Object.values(root.dir).some((entry) => containsEntry(entry, target)) : false;
}
var fileWriteBuffers = /* @__PURE__ */ new WeakMap();
var nextEntryId = 0n;
var entryMetadata = /* @__PURE__ */ new WeakMap();
function metadata(entry) {
  let value = entryMetadata.get(entry);
  if (!value) {
    value = { id: ++nextEntryId, version: 0n, linkCount: 1n };
    entryMetadata.set(entry, value);
  }
  return value;
}
var fileLocks = /* @__PURE__ */ new WeakMap();
function lockState(entry) {
  let state = fileLocks.get(entry);
  if (!state) {
    state = { exclusiveHolder: null, sharedHolders: /* @__PURE__ */ new Set() };
    fileLocks.set(entry, state);
  }
  return state;
}
var touchListeners = /* @__PURE__ */ new Set();
function touch(entry) {
  metadata(entry).version++;
  for (const listener of touchListeners) {
    listener(entry);
  }
}
function getFileWriteBuffer(entry, source, requiredLength) {
  let buffer = fileWriteBuffers.get(entry);
  if (!buffer || buffer.buffer !== source.buffer || buffer.byteOffset !== source.byteOffset) {
    buffer = source;
  }
  if (requiredLength <= buffer.byteLength) {
    return buffer;
  }
  const newBuffer = new Uint8Array(Math.max(requiredLength, source.byteLength * 2));
  newBuffer.set(source);
  fileWriteBuffers.set(entry, newBuffer);
  return newBuffer;
}
var DirectoryEntryStream = class _DirectoryEntryStream {
  idx = 0;
  entries = [];
  static _create(entries) {
    const stream = new _DirectoryEntryStream();
    stream.entries = entries;
    return stream;
  }
  readDirectoryEntry() {
    if (this.idx === this.entries.length) {
      return void 0;
    }
    const [name, entry] = this.entries[this.idx];
    this.idx += 1;
    return {
      name,
      type: describeEntry(entry).type
    };
  }
};
var descriptorEntryStreamCreate = DirectoryEntryStream._create;
delete DirectoryEntryStream._create;
var Descriptor2 = class _Descriptor {
  #stream;
  #entry;
  #flags = {
    read: true,
    write: true,
    mutateDirectory: true
  };
  #advice = "normal";
  _getEntry(descriptor) {
    return descriptor.#entry;
  }
  static _create(entry, isStream) {
    const descriptor = new _Descriptor();
    if (isStream) {
      descriptor.#stream = entry;
    } else {
      descriptor.#entry = entry;
    }
    return descriptor;
  }
  readViaStream(_offset) {
    const source = getSource(this.#entry);
    let offset = Number(_offset);
    return inputStreamCreate({
      blockingRead(len) {
        if (offset === source.byteLength) {
          throw { tag: "closed" };
        }
        const bytes = source.slice(offset, offset + Number(len));
        offset += bytes.byteLength;
        return bytes;
      }
    });
  }
  writeViaStream(_offset) {
    const entry = this.#entry;
    let offset = coerceToSafeIntegerNumber(_offset);
    return outputStreamCreate({
      write(buf) {
        if (buf.byteLength === 0) {
          return;
        }
        const source = getSource(entry);
        const end = offset + buf.byteLength;
        if (!Number.isSafeInteger(end)) {
          throw new TypeError(`excessively large number: ${end}`);
        }
        const buffer = getFileWriteBuffer(entry, source, end);
        if (offset > source.byteLength) {
          buffer.fill(0, source.byteLength, offset);
        }
        buffer.set(buf, offset);
        entry.source = buffer.subarray(0, Math.max(source.byteLength, end));
        offset = end;
        touch(entry);
      }
    });
  }
  appendViaStream() {
    return this.writeViaStream(this.stat().size);
  }
  advise(_offset, _length, advice) {
    if (this.getType() === "directory") {
      throw "bad-descriptor";
    }
    this.#advice = advice;
  }
  syncData() {
  }
  getFlags() {
    return { ...this.#flags };
  }
  getType() {
    if (this.#stream) {
      return "fifo";
    }
    if (this.#entry.symlink !== void 0) {
      return "symbolic-link";
    }
    if (this.#entry.dir) {
      return "directory";
    }
    if (this.#entry.source) {
      return "regular-file";
    }
    return "unknown";
  }
  setSize(size) {
    if (this.getType() === "directory") {
      throw "is-directory";
    }
    const length = coerceToSafeIntegerNumber(size);
    const source = getSource(this.#entry);
    const resized = new Uint8Array(length);
    resized.set(source.subarray(0, length));
    this.#entry.source = resized;
    touch(this.#entry);
  }
  setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    if (dataAccessTimestamp?.tag !== "no-change" || dataModificationTimestamp?.tag !== "no-change") {
      touch(this.#entry);
    }
  }
  read(length, offset) {
    const source = getSource(this.#entry);
    const off = coerceToSafeIntegerNumber(offset);
    const len = coerceToSafeIntegerNumber(length);
    const result = [
      source.slice(off, off + len),
      off + len >= source.byteLength
    ];
    return result;
  }
  write(buffer, offset) {
    if (this.getType() === "directory") {
      throw "is-directory";
    }
    const off = coerceToSafeIntegerNumber(offset);
    const source = getSource(this.#entry);
    const end = off + buffer.byteLength;
    if (!Number.isSafeInteger(end)) {
      throw "file-too-large";
    }
    const target = new Uint8Array(Math.max(source.byteLength, end));
    target.set(source);
    target.set(buffer, off);
    this.#entry.source = target;
    touch(this.#entry);
    return BigInt(buffer.byteLength);
  }
  readDirectory() {
    if (!this.#entry?.dir) {
      throw "bad-descriptor";
    }
    return descriptorEntryStreamCreate(Object.entries(this.#entry.dir).sort(([a], [b]) => a > b ? 1 : -1));
  }
  sync() {
  }
  createDirectoryAt(path) {
    try {
      getChildEntry(this.#entry, path, false);
      throw "exist";
    } catch (error) {
      if (error !== "no-entry") {
        throw error;
      }
    }
    const [parent, name] = getParentEntry(this.#entry, path);
    parent.dir[name] = { dir: {} };
    touch(parent);
  }
  stat() {
    const { type, size } = describeEntry(this.#entry);
    return {
      type,
      linkCount: metadata(this.#entry).linkCount,
      size,
      dataAccessTimestamp: timeZero,
      dataModificationTimestamp: timeZero,
      statusChangeTimestamp: timeZero
    };
  }
  statAt(pathFlags, path) {
    const entry = getChildEntry(this.#entry, path, pathFlags.symlinkFollow);
    const { type, size } = describeEntry(entry);
    return {
      type,
      linkCount: metadata(entry).linkCount,
      size,
      dataAccessTimestamp: timeZero,
      dataModificationTimestamp: timeZero,
      statusChangeTimestamp: timeZero
    };
  }
  setTimesAt(pathFlags, path, _atime, mtime) {
    const entry = getChildEntry(this.#entry, path, pathFlags.symlinkFollow);
    if (mtime?.tag !== "no-change") {
      fileWriteBuffers.delete(entry);
      touch(entry);
    }
  }
  linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    const entry = getChildEntry(this.#entry, oldPath, oldPathFlags.symlinkFollow);
    if (entry.dir) {
      throw "not-permitted";
    }
    const [newParent, newName] = getParentEntry(descriptorGetEntry(unwrapDescriptor(newDescriptor)), newPath);
    if (newParent.dir[newName]) {
      throw "exist";
    }
    newParent.dir[newName] = entry;
    metadata(entry).linkCount++;
    touch(newParent);
  }
  openAt(pathFlags, path, openFlags, _flags) {
    const exclusiveCreate = !!(openFlags.create && openFlags.exclusive);
    const resolved = resolveEntry(this.#entry, lookupPath(this.#entry, path), !!pathFlags.symlinkFollow && !exclusiveCreate, !!openFlags.create);
    let childEntry = resolved.entry;
    if (childEntry && exclusiveCreate) {
      throw "exist";
    }
    if (!childEntry) {
      const { parent, name } = resolved;
      childEntry = parent.dir[name] = openFlags.directory ? { dir: {} } : { source: new Uint8Array() };
      touch(parent);
    }
    if (childEntry.symlink !== void 0) {
      throw "loop";
    }
    if (openFlags.directory && !childEntry.dir) {
      throw "not-directory";
    }
    if (openFlags.truncate) {
      if (childEntry.dir) {
        throw "is-directory";
      }
      childEntry.source = new Uint8Array();
      touch(childEntry);
    }
    return descriptorCreate(childEntry);
  }
  readlinkAt(path) {
    const entry = getChildEntry(this.#entry, path, false);
    if (entry.symlink === void 0) {
      throw "invalid";
    }
    if (entry.symlink.startsWith("/")) {
      throw "not-permitted";
    }
    return entry.symlink;
  }
  removeDirectoryAt(path) {
    const [parent, name] = getParentEntry(this.#entry, path);
    const entry = parent.dir?.[name];
    if (!entry) {
      throw "no-entry";
    }
    if (!entry.dir) {
      throw "not-directory";
    }
    if (Object.keys(entry.dir).length) {
      throw "not-empty";
    }
    delete parent.dir[name];
    metadata(entry).linkCount--;
    touch(parent);
  }
  renameAt(oldPath, newDescriptor, newPath) {
    const [oldParent, oldName] = getParentEntry(this.#entry, oldPath);
    const entry = oldParent.dir?.[oldName];
    if (!entry) {
      throw "no-entry";
    }
    const [newParent, newName] = getParentEntry(descriptorGetEntry(unwrapDescriptor(newDescriptor)), newPath);
    const replaced = newParent.dir[newName];
    if (oldParent === newParent && oldName === newName || replaced === entry) {
      return;
    }
    if (entry.dir && containsEntry(entry, newParent)) {
      throw "invalid";
    }
    if (replaced) {
      if (entry.dir && !replaced.dir) {
        throw "not-directory";
      }
      if (!entry.dir && replaced.dir) {
        throw "is-directory";
      }
      if (replaced.dir && Object.keys(replaced.dir).length > 0) {
        throw "not-empty";
      }
      metadata(replaced).linkCount--;
    }
    newParent.dir[newName] = entry;
    delete oldParent.dir[oldName];
    touch(oldParent);
    if (newParent !== oldParent) {
      touch(newParent);
    }
  }
  symlinkAt(oldPath, newPath) {
    if (oldPath.startsWith("/")) {
      throw "not-permitted";
    }
    const [parent, name] = getParentEntry(this.#entry, newPath);
    if (parent.dir[name]) {
      throw "exist";
    }
    parent.dir[name] = { symlink: oldPath };
    touch(parent);
  }
  unlinkFileAt(path) {
    const [parent, name] = getParentEntry(this.#entry, path);
    const entry = parent.dir?.[name];
    if (!entry) {
      throw "no-entry";
    }
    if (entry.dir) {
      throw "is-directory";
    }
    delete parent.dir[name];
    metadata(entry).linkCount--;
    touch(parent);
  }
  isSameObject(other) {
    return descriptorGetEntry(unwrapDescriptor(other)) === this.#entry;
  }
  metadataHash() {
    const value = metadata(this.#entry);
    return { upper: value.id, lower: value.version };
  }
  metadataHashAt(pathFlags, path) {
    const value = metadata(getChildEntry(this.#entry, path, pathFlags.symlinkFollow));
    return { upper: value.id, lower: value.version };
  }
  /**
   * Default advisory-locking implementation: a same-process reader/writer lock
   * keyed on the underlying entry. There's no real contention to wait out in a
   * single-threaded environment, so `lockShared`/`lockExclusive` don't block -
   * they throw `would-block` immediately when the lock isn't free, same as the
   * `tryLock*` variants report `false`.
   */
  tryLockShared() {
    const state = lockState(this.#entry);
    if (state.exclusiveHolder && state.exclusiveHolder !== this) {
      return false;
    }
    state.sharedHolders.add(this);
    return true;
  }
  tryLockExclusive() {
    const state = lockState(this.#entry);
    if (state.exclusiveHolder && state.exclusiveHolder !== this) {
      return false;
    }
    const otherReaders = state.sharedHolders.size - (state.sharedHolders.has(this) ? 1 : 0);
    if (otherReaders > 0) {
      return false;
    }
    state.sharedHolders.delete(this);
    state.exclusiveHolder = this;
    return true;
  }
  lockShared() {
    if (!this.tryLockShared()) {
      throw "would-block";
    }
  }
  lockExclusive() {
    if (!this.tryLockExclusive()) {
      throw "would-block";
    }
  }
  unlock() {
    const state = fileLocks.get(this.#entry);
    if (!state) {
      return;
    }
    state.sharedHolders.delete(this);
    if (state.exclusiveHolder === this) {
      state.exclusiveHolder = null;
    }
  }
};
var descriptorGetEntry = Descriptor2.prototype._getEntry;
delete Descriptor2.prototype._getEntry;
var descriptorCreate = Descriptor2._create;
delete Descriptor2._create;
var UNWRAP_DESCRIPTOR = /* @__PURE__ */ Symbol("browserFilesystemDescriptor.unwrap");
function unwrapDescriptor(descriptor) {
  let current = descriptor;
  for (; ; ) {
    const inner = current[UNWRAP_DESCRIPTOR];
    if (!inner || inner === current) {
      return current;
    }
    current = inner;
  }
}
var InMemoryFilesystemAdapter = class {
  getRoot(capability) {
    if (!capability.dir) {
      throw new TypeError("an in-memory preopen root must be a directory");
    }
    rootEntries.add(capability);
    return descriptorCreate(capability);
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/filesystem.js
var DirectoryEntryStream2 = class _DirectoryEntryStream {
  #implementation;
  static _create(implementation) {
    const stream = new _DirectoryEntryStream();
    stream.#implementation = implementation;
    return stream;
  }
  readDirectoryEntry() {
    return this.#implementation.readDirectoryEntry();
  }
};
var directoryEntryStreamCreate = DirectoryEntryStream2._create;
delete DirectoryEntryStream2._create;
var Descriptor3 = class _Descriptor {
  #implementation;
  _getImplementation(descriptor) {
    return descriptor.#implementation;
  }
  static _create(implementation) {
    const descriptor = new _Descriptor();
    descriptor.#implementation = implementation;
    return descriptor;
  }
  readViaStream(offset) {
    return this.#implementation.readViaStream(offset);
  }
  writeViaStream(offset) {
    return this.#implementation.writeViaStream(offset);
  }
  appendViaStream() {
    return this.#implementation.appendViaStream();
  }
  advise(offset, length, advice) {
    return this.#implementation.advise(offset, length, advice);
  }
  syncData() {
    return this.#implementation.syncData();
  }
  getFlags() {
    return this.#implementation.getFlags();
  }
  getType() {
    return this.#implementation.getType();
  }
  setSize(size) {
    return this.#implementation.setSize(size);
  }
  setTimes(dataAccessTimestamp, dataModificationTimestamp) {
    return this.#implementation.setTimes(dataAccessTimestamp, dataModificationTimestamp);
  }
  read(length, offset) {
    return this.#implementation.read(length, offset);
  }
  write(buffer, offset) {
    return this.#implementation.write(buffer, offset);
  }
  readDirectory() {
    return directoryEntryStreamCreate(this.#implementation.readDirectory());
  }
  sync() {
    return this.#implementation.sync();
  }
  createDirectoryAt(path) {
    return this.#implementation.createDirectoryAt(path);
  }
  stat() {
    return this.#implementation.stat();
  }
  statAt(pathFlags, path) {
    return this.#implementation.statAt(pathFlags, path);
  }
  setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp) {
    return this.#implementation.setTimesAt(pathFlags, path, dataAccessTimestamp, dataModificationTimestamp);
  }
  linkAt(oldPathFlags, oldPath, newDescriptor, newPath) {
    return this.#implementation.linkAt(oldPathFlags, oldPath, descriptorGetImplementation(newDescriptor), newPath);
  }
  openAt(pathFlags, path, openFlags, flags) {
    return descriptorCreate2(this.#implementation.openAt(pathFlags, path, openFlags, flags));
  }
  readlinkAt(path) {
    return this.#implementation.readlinkAt(path);
  }
  removeDirectoryAt(path) {
    return this.#implementation.removeDirectoryAt(path);
  }
  renameAt(oldPath, newDescriptor, newPath) {
    return this.#implementation.renameAt(oldPath, descriptorGetImplementation(newDescriptor), newPath);
  }
  symlinkAt(oldPath, newPath) {
    return this.#implementation.symlinkAt(oldPath, newPath);
  }
  unlinkFileAt(path) {
    return this.#implementation.unlinkFileAt(path);
  }
  isSameObject(other) {
    return this.#implementation.isSameObject(descriptorGetImplementation(other));
  }
  metadataHash() {
    return this.#implementation.metadataHash();
  }
  metadataHashAt(pathFlags, path) {
    return this.#implementation.metadataHashAt(pathFlags, path);
  }
  lockShared() {
    return this.#implementation.lockShared?.();
  }
  lockExclusive() {
    return this.#implementation.lockExclusive?.();
  }
  tryLockShared() {
    return this.#implementation.tryLockShared?.() ?? false;
  }
  tryLockExclusive() {
    return this.#implementation.tryLockExclusive?.() ?? false;
  }
  unlock() {
    return this.#implementation.unlock?.();
  }
};
var descriptorGetImplementation = Descriptor3.prototype._getImplementation;
delete Descriptor3.prototype._getImplementation;
var descriptorCreate2 = Descriptor3._create;
delete Descriptor3._create;
var defaultAdapter = new InMemoryFilesystemAdapter();
var _preopens = [];
var preopens = {
  getDirectories() {
    return _preopens;
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/filesystem/preopens.js
function getDirectories() {
  return preopens.getDirectories().map(([descriptor, path]) => [wrapDescriptor(descriptor), path]);
}
var preopens_default = {
  getDirectories
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview2-shim/random.js
var MAX_BYTES = 65536;
var insecureRandomValue1;
var insecureRandomValue2;
var insecureSeedValue1;
var insecureSeedValue2;
var insecureSeed = {
  insecureSeed() {
    if (insecureSeedValue1 === void 0 || insecureSeedValue2 === void 0) {
      insecureSeedValue1 = random.getRandomU64();
      insecureSeedValue2 = random.getRandomU64();
    }
    return [insecureSeedValue1, insecureSeedValue2];
  }
};
var random = {
  getRandomBytes(len) {
    const byteLength = checkedU64AsNumber(len, "random byte length");
    const bytes = new Uint8Array(byteLength);
    if (byteLength > MAX_BYTES) {
      for (let generated = 0; generated < byteLength; generated += MAX_BYTES) {
        crypto.getRandomValues(bytes.subarray(generated, generated + MAX_BYTES));
      }
    } else {
      crypto.getRandomValues(bytes);
    }
    return bytes;
  },
  getRandomU64() {
    return crypto.getRandomValues(new BigUint64Array(1))[0];
  },
  // @ts-expect-error Not defined in WIT
  insecureRandom() {
    if (insecureRandomValue1 === void 0 || insecureRandomValue2 === void 0) {
      insecureRandomValue1 = random.getRandomU64();
      insecureRandomValue2 = random.getRandomU64();
    }
    return [insecureRandomValue1, insecureRandomValue2];
  }
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/random/random.js
function getRandomBytes(maxLen) {
  return random.getRandomBytes(maxLen);
}
function getRandomU64() {
  return random.getRandomU64();
}
var random_default = {
  getRandomBytes,
  getRandomU64
};

// ../../../../aws-emulator/core/embedded-console/web/vendor/preview3-shim/random/insecure-seed.js
function getInsecureSeed() {
  return insecureSeed.insecureSeed();
}
var insecure_seed_default = {
  getInsecureSeed
};

export {
  stderr,
  environment_default,
  exit_default,
  stderr_default,
  stdin_default,
  stdout_default,
  terminal_input_default,
  terminal_output_default,
  terminal_stderr_default,
  terminal_stdin_default,
  terminal_stdout_default,
  monotonic_clock_default,
  system_clock_default,
  types_default2 as types_default,
  preopens_default,
  random,
  random_default,
  insecure_seed_default
};
