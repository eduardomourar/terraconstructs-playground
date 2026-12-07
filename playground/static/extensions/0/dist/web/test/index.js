"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// <define:process>
var define_process_default;
var init_define_process = __esm({
  "<define:process>"() {
    define_process_default = { env: {} };
  }
});

// src/common/ral.ts
function RAL() {
  if (_ral === void 0) {
    throw new Error(`No runtime abstraction layer installed`);
  }
  return _ral;
}
var _ral, ral_default;
var init_ral = __esm({
  "src/common/ral.ts"() {
    "use strict";
    init_define_process();
    ((RAL2) => {
      function install(ral) {
        if (ral === void 0) {
          throw new Error(`No runtime abstraction layer provided`);
        }
        _ral = ral;
      }
      RAL2.install = install;
      function isInstalled() {
        return _ral !== void 0;
      }
      RAL2.isInstalled = isInstalled;
    })(RAL || (RAL = {}));
    ral_default = RAL;
  }
});

// src/common/preview1/promises.ts
var CapturedPromise;
var init_promises = __esm({
  "src/common/preview1/promises.ts"() {
    "use strict";
    init_define_process();
    ((CapturedPromise2) => {
      function create9() {
        let _resolve;
        let _reject;
        const promise = new Promise((resolve, reject) => {
          _resolve = resolve;
          _reject = reject;
        });
        return {
          promise,
          resolve: _resolve,
          reject: _reject
        };
      }
      CapturedPromise2.create = create9;
    })(CapturedPromise || (CapturedPromise = {}));
  }
});

// src/common/preview1/wasiMeta.ts
var ptr_size, PtrParam, WasiFunctionSignature, ArgumentsTransfer, MemoryTransfer, ReverseTransfer, _WasiFunctions, WasiFunctions, U8, Byte, Bytes, U16, U32, Size, U64, S64, Ptr;
var init_wasiMeta = __esm({
  "src/common/preview1/wasiMeta.ts"() {
    "use strict";
    init_define_process();
    ptr_size = 4;
    PtrParam = { kind: 1 /* ptr */, size: ptr_size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
    ((WasiFunctionSignature3) => {
      function create9(params) {
        return {
          params,
          memorySize: getMemorySize(params)
        };
      }
      WasiFunctionSignature3.create = create9;
      function getMemorySize(params) {
        let result = 0;
        for (const param of params) {
          result += param.size;
        }
        return result;
      }
    })(WasiFunctionSignature || (WasiFunctionSignature = {}));
    ((ArgumentsTransfer2) => {
      ArgumentsTransfer2.Null = {
        items: [],
        size: 0
      };
      function create9(items) {
        return {
          items,
          size: getMemorySize(items)
        };
      }
      ArgumentsTransfer2.create = create9;
      function getMemorySize(transfers) {
        let result = 0;
        for (const transfer of transfers) {
          result += transfer.memorySize;
        }
        return result;
      }
    })(ArgumentsTransfer || (ArgumentsTransfer = {}));
    ((MemoryTransfer2) => {
      function isCustom(transfer) {
        const candidate = transfer;
        return candidate && typeof candidate.copy === "function" && typeof candidate.size === "number";
      }
      MemoryTransfer2.isCustom = isCustom;
      function isArguments(transfer) {
        const candidate = transfer;
        return candidate && Array.isArray(candidate.items) && typeof candidate.size === "number";
      }
      MemoryTransfer2.isArguments = isArguments;
    })(MemoryTransfer || (MemoryTransfer = {}));
    ((ReverseTransfer2) => {
      function isCustom(transfer) {
        const candidate = transfer;
        return candidate && typeof candidate.copy === "function";
      }
      ReverseTransfer2.isCustom = isCustom;
      function isArguments(transfer) {
        const candidate = transfer;
        return candidate && Array.isArray(candidate);
      }
      ReverseTransfer2.isArguments = isArguments;
    })(ReverseTransfer || (ReverseTransfer = {}));
    ((_WasiFunctions2) => {
      const callbacks = [];
      const name2Index = /* @__PURE__ */ new Map();
      const index2Name = /* @__PURE__ */ new Map();
      function functionAt(index) {
        if (index >= callbacks.length) {
          throw new Error("Should never happen");
        }
        return callbacks[index];
      }
      _WasiFunctions2.functionAt = functionAt;
      function get(name) {
        const index = name2Index.get(name);
        if (index === void 0) {
          throw new Error("Should never happen");
        }
        return callbacks[index];
      }
      _WasiFunctions2.get = get;
      function getIndex(name) {
        const result = name2Index.get(name);
        if (result === void 0) {
          throw new Error("Should never happen");
        }
        return result;
      }
      _WasiFunctions2.getIndex = getIndex;
      function getName(index) {
        const result = index2Name.get(index);
        if (result === void 0) {
          throw new Error("Should never happen");
        }
        return result;
      }
      _WasiFunctions2.getName = getName;
      function add(wasiFunction) {
        const index = callbacks.length;
        callbacks.push(wasiFunction);
        name2Index.set(wasiFunction.name, index);
        index2Name.set(index, wasiFunction.name);
      }
      _WasiFunctions2.add = add;
    })(_WasiFunctions || (_WasiFunctions = {}));
    WasiFunctions = _WasiFunctions;
    ((U82) => {
      U82.size = 1;
      U82.$ptr = PtrParam;
      U82.$param = { kind: 2 /* number */, size: U82.size, write: (view, offset, value) => view.setUint8(offset, value), read: (view, offset) => view.getUint8(offset) };
    })(U8 || (U8 = {}));
    Byte = U8;
    ((Bytes2) => {
      Bytes2.$ptr = PtrParam;
      function createTransfer(length, direction) {
        return {
          memorySize: length,
          copy: (wasmMemory, from, transferMemory, to) => {
            if (direction === 1 /* param */ || direction === 3 /* both */) {
              new Uint8Array(transferMemory, to, length).set(new Uint8Array(wasmMemory, from, length));
            }
            return direction === 1 /* param */ ? void 0 : { from: to, to: from, size: length };
          }
        };
      }
      Bytes2.createTransfer = createTransfer;
    })(Bytes || (Bytes = {}));
    ((U162) => {
      U162.size = 2;
      U162.$ptr = PtrParam;
      U162.$param = { kind: 2 /* number */, size: U162.size, write: (view, offset, value) => view.setUint16(offset, value, true), read: (view, offset) => view.getUint16(offset, true) };
    })(U16 || (U16 = {}));
    ((U322) => {
      U322.size = 4;
      U322.$ptr = PtrParam;
      U322.$param = { kind: 2 /* number */, size: U322.size, write: (view, offset, value) => view.setUint32(offset, value, true), read: (view, offset) => view.getUint32(offset, true) };
      U322.$transfer = {
        memorySize: U322.size,
        copy: (_wasmMemory, from, _transferMemory, to) => {
          return { from: to, to: from, size: U322.size };
        }
      };
    })(U32 || (U32 = {}));
    Size = U32;
    ((U642) => {
      U642.size = 8;
      U642.$ptr = PtrParam;
      U642.$param = { kind: 3 /* bigint */, size: U642.size, write: (view, offset, value) => view.setBigUint64(offset, value, true), read: (view, offset) => view.getBigUint64(offset, true) };
      U642.$transfer = {
        memorySize: U642.size,
        copy: (_wasmMemory, from, _transferMemory, to) => {
          return { from: to, to: from, size: U642.size };
        }
      };
    })(U64 || (U64 = {}));
    ((S642) => {
      S642.size = 8;
      S642.$ptr = PtrParam;
      S642.$param = { kind: 3 /* bigint */, size: S642.size, write: (view, offset, value) => view.setBigInt64(offset, value, true), read: (view, offset) => view.getBigInt64(offset, true) };
    })(S64 || (S64 = {}));
    ((Ptr2) => {
      Ptr2.size = 4;
      Ptr2.$param = PtrParam;
      function createTransfer(length, direction) {
        return {
          memorySize: length * Ptr2.size,
          copy: (wasmMemory, from, transferMemory, to) => {
            if (direction === 1 /* param */ || direction === 3 /* both */) {
              new Uint8Array(transferMemory, to, Ptr2.size).set(new Uint8Array(wasmMemory, from, Ptr2.size));
            }
            return direction === 1 /* param */ ? void 0 : { from: to, to: from, size: Ptr2.size };
          }
        };
      }
      Ptr2.createTransfer = createTransfer;
    })(Ptr || (Ptr = {}));
  }
});

// src/common/preview1/wasi.ts
var StructArray, PointerArray, Fd, Exitcode, Errno, WasiError, Rights, Dircookie, Fdflags, Lookupflags, Oflags, Clockid, Preopentype, Filetype, Advise, Filesize, Timestamp, Filestat, Filedelta, Whence, Fdstat, Fstflags, Prestat, Iovec, Ciovec, Dirent, Eventtype, Eventrwflags, Event_fd_readwrite, Event, Subclockflags, Subscription_clock, Subscription_fd_readwrite, Subscription_u, Subscription, Riflags, Roflags, Sdflags, WasiPath, args_sizes_get, args_get, clock_res_get, clock_time_get, environ_sizes_get, environ_get, fd_advise, fd_allocate, fd_close, fd_datasync, fd_fdstat_get, fd_fdstat_set_flags, fd_filestat_get, fd_filestat_set_size, fd_filestat_set_times, fd_pread, fd_prestat_get, fd_prestat_dir_name, fd_pwrite, fd_read, fd_readdir, fd_renumber, fd_seek, fd_sync, fd_tell, fd_write, path_create_directory, path_filestat_get, path_filestat_set_times, path_link, path_open, path_readlink, path_remove_directory, path_rename, path_symlink, path_unlink_file, poll_oneoff, proc_exit, sched_yield, random_get, sock_accept, sock_shutdown, thread_spawn, thread_exit;
var init_wasi = __esm({
  "src/common/preview1/wasi.ts"() {
    "use strict";
    init_define_process();
    init_wasiMeta();
    StructArray = class {
      constructor(memory, ptr, len, struct) {
        __publicField(this, "memory");
        __publicField(this, "ptr");
        __publicField(this, "len");
        __publicField(this, "struct");
        this.memory = memory;
        this.ptr = ptr;
        this.len = len;
        this.struct = struct;
      }
      [Symbol.iterator]() {
        return this.values();
      }
      values() {
        let index = 0;
        const result = {
          [Symbol.iterator]: () => {
            return result;
          },
          next: () => {
            if (index >= this.len) {
              return { done: true, value: void 0 };
            } else {
              return { done: false, value: this.struct.create(this.memory, this.ptr + index++ * this.struct.size) };
            }
          }
        };
        return result;
      }
      get(index) {
        if (index < 0 || index >= this.len) {
          throw new WasiError(Errno.inval);
        }
        return this.struct.create(this.memory, this.ptr + index * this.struct.size);
      }
    };
    PointerArray = class {
      constructor(memory, ptr, len) {
        __publicField(this, "memory");
        __publicField(this, "ptr");
        __publicField(this, "len");
        this.memory = memory;
        this.ptr = ptr;
        this.len = len;
      }
      get(index) {
        if (index < 0 || index >= this.len) {
          throw new WasiError(Errno.inval);
        }
        return this.memory.getUint32(this.ptr + index * 4, true);
      }
      set(index, value) {
        if (index < 0 || index >= this.len) {
          throw new WasiError(Errno.inval);
        }
        this.memory.setUint32(this.ptr + index * 4, value, true);
      }
      [Symbol.iterator]() {
        return this.values();
      }
      values() {
        let index = 0;
        const result = {
          [Symbol.iterator]: () => {
            return result;
          },
          next: () => {
            if (index >= this.len) {
              return { done: true, value: void 0 };
            } else {
              return { done: false, value: this.memory.getUint32(this.ptr + index++ * 4, true) };
            }
          }
        };
        return result;
      }
    };
    ((Fd2) => {
      Fd2.$param = U32.$param;
      Fd2.$ptr = Ptr.$param;
      Fd2.$transfer = U32.$transfer;
    })(Fd || (Fd = {}));
    ((Exitcode2) => {
      Exitcode2.$param = U32.$param;
    })(Exitcode || (Exitcode = {}));
    ((Errno2) => {
      Errno2.success = 0;
      Errno2.toobig = 1;
      Errno2.acces = 2;
      Errno2.addrinuse = 3;
      Errno2.addrnotavail = 4;
      Errno2.afnosupport = 5;
      Errno2.again = 6;
      Errno2.already = 7;
      Errno2.badf = 8;
      Errno2.badmsg = 9;
      Errno2.busy = 10;
      Errno2.canceled = 11;
      Errno2.child = 12;
      Errno2.connaborted = 13;
      Errno2.connrefused = 14;
      Errno2.connreset = 15;
      Errno2.deadlk = 16;
      Errno2.destaddrreq = 17;
      Errno2.dom = 18;
      Errno2.dquot = 19;
      Errno2.exist = 20;
      Errno2.fault = 21;
      Errno2.fbig = 22;
      Errno2.hostunreach = 23;
      Errno2.idrm = 24;
      Errno2.ilseq = 25;
      Errno2.inprogress = 26;
      Errno2.intr = 27;
      Errno2.inval = 28;
      Errno2.io = 29;
      Errno2.isconn = 30;
      Errno2.isdir = 31;
      Errno2.loop = 32;
      Errno2.mfile = 33;
      Errno2.mlink = 34;
      Errno2.msgsize = 35;
      Errno2.multihop = 36;
      Errno2.nametoolong = 37;
      Errno2.netdown = 38;
      Errno2.netreset = 39;
      Errno2.netunreach = 40;
      Errno2.nfile = 41;
      Errno2.nobufs = 42;
      Errno2.nodev = 43;
      Errno2.noent = 44;
      Errno2.noexec = 45;
      Errno2.nolck = 46;
      Errno2.nolink = 47;
      Errno2.nomem = 48;
      Errno2.nomsg = 49;
      Errno2.noprotoopt = 50;
      Errno2.nospc = 51;
      Errno2.nosys = 52;
      Errno2.notconn = 53;
      Errno2.notdir = 54;
      Errno2.notempty = 55;
      Errno2.notrecoverable = 56;
      Errno2.notsock = 57;
      Errno2.notsup = 58;
      Errno2.notty = 59;
      Errno2.nxio = 60;
      Errno2.overflow = 61;
      Errno2.ownerdead = 62;
      Errno2.perm = 63;
      Errno2.pipe = 64;
      Errno2.proto = 65;
      Errno2.protonosupport = 66;
      Errno2.prototype = 67;
      Errno2.range = 68;
      Errno2.rofs = 69;
      Errno2.spipe = 70;
      Errno2.srch = 71;
      Errno2.stale = 72;
      Errno2.timedout = 73;
      Errno2.txtbsy = 74;
      Errno2.xdev = 75;
      Errno2.notcapable = 76;
      function toString(value) {
        switch (value) {
          case Errno2.success:
            return "success";
          case Errno2.toobig:
            return "toobig";
          case Errno2.acces:
            return "acces";
          case Errno2.addrinuse:
            return "addrinuse";
          case Errno2.addrnotavail:
            return "addrnotavail";
          case Errno2.afnosupport:
            return "afnosupport";
          case Errno2.again:
            return "again";
          case Errno2.already:
            return "already";
          case Errno2.badf:
            return "badf";
          case Errno2.badmsg:
            return "badmsg";
          case Errno2.busy:
            return "busy";
          case Errno2.canceled:
            return "canceled";
          case Errno2.child:
            return "child";
          case Errno2.connaborted:
            return "connaborted";
          case Errno2.connrefused:
            return "connrefused";
          case Errno2.connreset:
            return "connreset";
          case Errno2.deadlk:
            return "deadlk";
          case Errno2.destaddrreq:
            return "destaddrreq";
          case Errno2.dom:
            return "dom";
          case Errno2.dquot:
            return "dquot";
          case Errno2.exist:
            return "exist";
          case Errno2.fault:
            return "fault";
          case Errno2.fbig:
            return "fbig";
          case Errno2.hostunreach:
            return "hostunreach";
          case Errno2.idrm:
            return "idrm";
          case Errno2.ilseq:
            return "ilseq";
          case Errno2.inprogress:
            return "inprogress";
          case Errno2.intr:
            return "intr";
          case Errno2.inval:
            return "inval";
          case Errno2.io:
            return "io";
          case Errno2.isconn:
            return "isconn";
          case Errno2.isdir:
            return "isdir";
          case Errno2.loop:
            return "loop";
          case Errno2.mfile:
            return "mfile";
          case Errno2.mlink:
            return "mlink";
          case Errno2.msgsize:
            return "msgsize";
          case Errno2.multihop:
            return "multihop";
          case Errno2.nametoolong:
            return "nametoolong";
          case Errno2.netdown:
            return "netdown";
          case Errno2.netreset:
            return "netreset";
          case Errno2.netunreach:
            return "netunreach";
          case Errno2.nfile:
            return "nfile";
          case Errno2.nobufs:
            return "nobufs";
          case Errno2.nodev:
            return "nodev";
          case Errno2.noent:
            return "noent";
          case Errno2.noexec:
            return "noexec";
          case Errno2.nolck:
            return "nolck";
          case Errno2.nolink:
            return "nolink";
          case Errno2.nomem:
            return "nomem";
          case Errno2.nomsg:
            return "nomsg";
          case Errno2.noprotoopt:
            return "noprotoopt";
          case Errno2.nospc:
            return "nospc";
          case Errno2.nosys:
            return "nosys";
          case Errno2.notconn:
            return "notconn";
          case Errno2.notdir:
            return "notdir";
          case Errno2.notempty:
            return "notempty";
          case Errno2.notrecoverable:
            return "notrecoverable";
          case Errno2.notsock:
            return "notsock";
          case Errno2.notsup:
            return "notsup";
          case Errno2.notty:
            return "notty";
          case Errno2.nxio:
            return "nxio";
          case Errno2.overflow:
            return "overflow";
          case Errno2.ownerdead:
            return "ownerdead";
          case Errno2.perm:
            return "perm";
          case Errno2.pipe:
            return "pipe";
          case Errno2.proto:
            return "proto";
          case Errno2.protonosupport:
            return "protonosupport";
          case Errno2.prototype:
            return "prototype";
          case Errno2.range:
            return "range";
          case Errno2.rofs:
            return "rofs";
          case Errno2.spipe:
            return "spipe";
          case Errno2.srch:
            return "srch";
          case Errno2.stale:
            return "stale";
          case Errno2.timedout:
            return "timedout";
          case Errno2.txtbsy:
            return "txtbsy";
          case Errno2.xdev:
            return "xdev";
          case Errno2.notcapable:
            return "notcapable";
          default:
            return value.toString();
        }
      }
      Errno2.toString = toString;
    })(Errno || (Errno = {}));
    WasiError = class extends Error {
      constructor(errno3) {
        super();
        __publicField(this, "errno");
        this.errno = errno3;
      }
    };
    ((Rights2) => {
      Rights2.fd_datasync = 1n << 0n;
      Rights2.fd_read = 1n << 1n;
      Rights2.fd_seek = 1n << 2n;
      Rights2.fd_fdstat_set_flags = 1n << 3n;
      Rights2.fd_sync = 1n << 4n;
      Rights2.fd_tell = 1n << 5n;
      Rights2.fd_write = 1n << 6n;
      Rights2.fd_advise = 1n << 7n;
      Rights2.fd_allocate = 1n << 8n;
      Rights2.path_create_directory = 1n << 9n;
      Rights2.path_create_file = 1n << 10n;
      Rights2.path_link_source = 1n << 11n;
      Rights2.path_link_target = 1n << 12n;
      Rights2.path_open = 1n << 13n;
      Rights2.fd_readdir = 1n << 14n;
      Rights2.path_readlink = 1n << 15n;
      Rights2.path_rename_source = 1n << 16n;
      Rights2.path_rename_target = 1n << 17n;
      Rights2.path_filestat_get = 1n << 18n;
      Rights2.path_filestat_set_size = 1n << 19n;
      Rights2.path_filestat_set_times = 1n << 20n;
      Rights2.fd_filestat_get = 1n << 21n;
      Rights2.fd_filestat_set_size = 1n << 22n;
      Rights2.fd_filestat_set_times = 1n << 23n;
      Rights2.path_symlink = 1n << 24n;
      Rights2.path_remove_directory = 1n << 25n;
      Rights2.path_unlink_file = 1n << 26n;
      Rights2.poll_fd_readwrite = 1n << 27n;
      Rights2.sock_shutdown = 1n << 28n;
      Rights2.sock_accept = 1n << 29n;
      function contains(rights12, check) {
        return (rights12 & check) === check;
      }
      Rights2.contains = contains;
      function supportFdflags(rights12, fdflags11) {
        if (fdflags11 === Fdflags.none) {
          return true;
        }
        if (Fdflags.dsyncOn(fdflags11)) {
          return contains(rights12, Rights2.fd_datasync | Rights2.fd_sync);
        }
        if (Fdflags.rsyncOn(fdflags11)) {
          return contains(rights12, Rights2.fd_sync);
        }
        return true;
      }
      Rights2.supportFdflags = supportFdflags;
      function supportOflags(rights12, oflags8) {
        if (oflags8 === Oflags.none) {
          return true;
        }
        if (Oflags.creatOn(oflags8)) {
          return contains(rights12, Rights2.path_create_file);
        }
        if (Oflags.truncOn(oflags8)) {
          return contains(rights12, Rights2.path_filestat_set_size);
        }
        return true;
      }
      Rights2.supportOflags = supportOflags;
      Rights2.None = 0n;
      Rights2.All = Rights2.fd_datasync | Rights2.fd_read | Rights2.fd_seek | Rights2.fd_fdstat_set_flags | Rights2.fd_sync | Rights2.fd_tell | Rights2.fd_write | Rights2.fd_advise | Rights2.fd_allocate | Rights2.path_create_directory | Rights2.path_create_file | Rights2.path_link_source | Rights2.path_link_target | Rights2.path_open | Rights2.fd_readdir | Rights2.path_readlink | Rights2.path_rename_source | Rights2.path_rename_target | Rights2.path_filestat_get | Rights2.path_filestat_set_size | Rights2.path_filestat_set_times | Rights2.fd_filestat_get | Rights2.fd_filestat_set_size | Rights2.fd_filestat_set_times | Rights2.path_symlink | Rights2.path_remove_directory | Rights2.path_unlink_file | Rights2.poll_fd_readwrite | Rights2.sock_shutdown | Rights2.sock_accept;
      Rights2.ReadOnly = Rights2.fd_read | Rights2.fd_seek | Rights2.fd_tell | Rights2.path_open | Rights2.fd_readdir | Rights2.path_readlink | Rights2.path_filestat_get | Rights2.fd_filestat_get | Rights2.poll_fd_readwrite;
      function toString(value) {
        const parts = [];
        if (contains(value, Rights2.fd_datasync)) {
          parts.push("fd_datasync");
        }
        if (contains(value, Rights2.fd_read)) {
          parts.push("fd_read");
        }
        if (contains(value, Rights2.fd_seek)) {
          parts.push("fd_seek");
        }
        if (contains(value, Rights2.fd_fdstat_set_flags)) {
          parts.push("fd_fdstat_set_flags");
        }
        if (contains(value, Rights2.fd_sync)) {
          parts.push("fd_sync");
        }
        if (contains(value, Rights2.fd_tell)) {
          parts.push("fd_tell");
        }
        if (contains(value, Rights2.fd_write)) {
          parts.push("fd_write");
        }
        if (contains(value, Rights2.fd_advise)) {
          parts.push("fd_advise");
        }
        if (contains(value, Rights2.fd_allocate)) {
          parts.push("fd_allocate");
        }
        if (contains(value, Rights2.path_create_directory)) {
          parts.push("path_create_directory");
        }
        if (contains(value, Rights2.path_create_file)) {
          parts.push("path_create_file");
        }
        if (contains(value, Rights2.path_link_source)) {
          parts.push("path_link_source");
        }
        if (contains(value, Rights2.path_link_target)) {
          parts.push("path_link_target");
        }
        if (contains(value, Rights2.path_open)) {
          parts.push("path_open");
        }
        if (contains(value, Rights2.fd_readdir)) {
          parts.push("fd_readdir");
        }
        if (contains(value, Rights2.path_readlink)) {
          parts.push("path_readlink");
        }
        if (contains(value, Rights2.path_rename_source)) {
          parts.push("path_rename_source");
        }
        if (contains(value, Rights2.path_rename_target)) {
          parts.push("path_rename_target");
        }
        if (contains(value, Rights2.path_filestat_get)) {
          parts.push("path_filestat_get");
        }
        if (contains(value, Rights2.path_filestat_set_size)) {
          parts.push("path_filestat_set_size");
        }
        if (contains(value, Rights2.path_filestat_set_times)) {
          parts.push("path_filestat_set_times");
        }
        if (contains(value, Rights2.fd_filestat_get)) {
          parts.push("fd_filestat_get");
        }
        if (contains(value, Rights2.fd_filestat_set_size)) {
          parts.push("fd_filestat_set_size");
        }
        if (contains(value, Rights2.fd_filestat_set_times)) {
          parts.push("fd_filestat_set_times");
        }
        if (contains(value, Rights2.path_symlink)) {
          parts.push("path_symlink");
        }
        if (contains(value, Rights2.path_remove_directory)) {
          parts.push("path_remove_directory");
        }
        if (contains(value, Rights2.path_unlink_file)) {
          parts.push("path_unlink_file");
        }
        if (contains(value, Rights2.poll_fd_readwrite)) {
          parts.push("poll_fd_readwrite");
        }
        if (contains(value, Rights2.sock_shutdown)) {
          parts.push("sock_shutdown");
        }
        if (contains(value, Rights2.sock_accept)) {
          parts.push("sock_accept");
        }
        if (parts.length === 0) {
          return "none";
        }
        return parts.join(" | ");
      }
      Rights2.toString = toString;
    })(Rights || (Rights = {}));
    ((Rights2) => {
      Rights2.$param = U64.$param;
    })(Rights || (Rights = {}));
    ((Dircookie2) => {
      Dircookie2.$param = U64.$param;
    })(Dircookie || (Dircookie = {}));
    ((Fdflags2) => {
      Fdflags2.none = 0;
      Fdflags2.append = 1 << 0;
      function appendOn(value) {
        return (value & Fdflags2.append) !== 0;
      }
      Fdflags2.appendOn = appendOn;
      Fdflags2.dsync = 1 << 1;
      function dsyncOn(value) {
        return (value & Fdflags2.dsync) !== 0;
      }
      Fdflags2.dsyncOn = dsyncOn;
      Fdflags2.nonblock = 1 << 2;
      function nonblockOn(value) {
        return (value & Fdflags2.nonblock) !== 0;
      }
      Fdflags2.nonblockOn = nonblockOn;
      Fdflags2.rsync = 1 << 3;
      function rsyncOn(value) {
        return (value & Fdflags2.rsync) !== 0;
      }
      Fdflags2.rsyncOn = rsyncOn;
      Fdflags2.sync = 1 << 4;
      function syncOn(value) {
        return (value & Fdflags2.sync) !== 0;
      }
      Fdflags2.syncOn = syncOn;
      function toString(value) {
        const parts = [];
        if (appendOn(value)) {
          parts.push("append");
        }
        if (dsyncOn(value)) {
          parts.push("dsync");
        }
        if (nonblockOn(value)) {
          parts.push("nonblock");
        }
        if (rsyncOn(value)) {
          parts.push("rsync");
        }
        if (syncOn(value)) {
          parts.push("sync");
        }
        if (parts.length === 0) {
          return "none";
        }
        return parts.join(" | ");
      }
      Fdflags2.toString = toString;
    })(Fdflags || (Fdflags = {}));
    ((Fdflags2) => {
      Fdflags2.$param = U16.$param;
    })(Fdflags || (Fdflags = {}));
    ((Lookupflags2) => {
      Lookupflags2.none = 0;
      Lookupflags2.symlink_follow = 1 << 0;
      function symlink_followOn(value) {
        return (value & Lookupflags2.symlink_follow) !== 0;
      }
      Lookupflags2.symlink_followOn = symlink_followOn;
      function toString(value) {
        const parts = [];
        if (symlink_followOn(value)) {
          parts.push("symlink_follow");
        }
        if (parts.length === 0) {
          return "none";
        }
        return parts.join(" | ");
      }
      Lookupflags2.toString = toString;
    })(Lookupflags || (Lookupflags = {}));
    ((Lookupflags2) => {
      Lookupflags2.$param = U32.$param;
    })(Lookupflags || (Lookupflags = {}));
    ((Oflags2) => {
      Oflags2.none = 0;
      Oflags2.creat = 1 << 0;
      function creatOn(value) {
        return (value & Oflags2.creat) !== 0;
      }
      Oflags2.creatOn = creatOn;
      function creatOff(value) {
        return (value & Oflags2.creat) === 0;
      }
      Oflags2.creatOff = creatOff;
      Oflags2.directory = 1 << 1;
      function directoryOn(value) {
        return (value & Oflags2.directory) !== 0;
      }
      Oflags2.directoryOn = directoryOn;
      Oflags2.excl = 1 << 2;
      function exclOn(value) {
        return (value & Oflags2.excl) !== 0;
      }
      Oflags2.exclOn = exclOn;
      Oflags2.trunc = 1 << 3;
      function truncOn(value) {
        return (value & Oflags2.trunc) !== 0;
      }
      Oflags2.truncOn = truncOn;
      function toString(value) {
        const parts = [];
        if (creatOn(value)) {
          parts.push("creat");
        }
        if (directoryOn(value)) {
          parts.push("directory");
        }
        if (exclOn(value)) {
          parts.push("excl");
        }
        if (truncOn(value)) {
          parts.push("trunc");
        }
        if (parts.length === 0) {
          parts.push("none");
        }
        return parts.join(" | ");
      }
      Oflags2.toString = toString;
    })(Oflags || (Oflags = {}));
    ((Oflags2) => {
      Oflags2.$param = U16.$param;
    })(Oflags || (Oflags = {}));
    ((Clockid2) => {
      Clockid2.realtime = 0;
      Clockid2.monotonic = 1;
      Clockid2.process_cputime_id = 2;
      Clockid2.thread_cputime_id = 3;
      function toString(value) {
        switch (value) {
          case Clockid2.realtime:
            return "realtime";
          case Clockid2.monotonic:
            return "monotonic";
          case Clockid2.process_cputime_id:
            return "process_cputime_id";
          case Clockid2.thread_cputime_id:
            return "thread_cputime_id";
          default:
            return value.toString();
        }
      }
      Clockid2.toString = toString;
    })(Clockid || (Clockid = {}));
    ((Clockid2) => {
      Clockid2.$param = U32.$param;
      Clockid2.$transfer = U32.$transfer;
    })(Clockid || (Clockid = {}));
    ((Preopentype2) => {
      Preopentype2.dir = 0;
    })(Preopentype || (Preopentype = {}));
    ((Filetype3) => {
      Filetype3.unknown = 0;
      Filetype3.block_device = 1;
      Filetype3.character_device = 2;
      Filetype3.directory = 3;
      Filetype3.regular_file = 4;
      Filetype3.socket_dgram = 5;
      Filetype3.socket_stream = 6;
      Filetype3.symbolic_link = 7;
      function toString(value) {
        switch (value) {
          case Filetype3.unknown:
            return "unknown";
          case Filetype3.block_device:
            return "block_device";
          case Filetype3.character_device:
            return "character_device";
          case Filetype3.directory:
            return "directory";
          case Filetype3.regular_file:
            return "regular_file";
          case Filetype3.socket_dgram:
            return "socket_dgram";
          case Filetype3.socket_stream:
            return "socket_stream";
          case Filetype3.symbolic_link:
            return "symbolic_link";
          default:
            return value.toString();
        }
      }
      Filetype3.toString = toString;
    })(Filetype || (Filetype = {}));
    ((Advise2) => {
      Advise2.normal = 0;
      Advise2.sequential = 1;
      Advise2.random = 2;
      Advise2.willneed = 3;
      Advise2.dontneed = 4;
      Advise2.noreuse = 5;
      function toString(value) {
        switch (value) {
          case Advise2.normal:
            return "normal";
          case Advise2.sequential:
            return "sequential";
          case Advise2.random:
            return "random";
          case Advise2.willneed:
            return "willneed";
          case Advise2.dontneed:
            return "dontneed";
          case Advise2.noreuse:
            return "noreuse";
          default:
            return value.toString();
        }
      }
      Advise2.toString = toString;
    })(Advise || (Advise = {}));
    ((Advise2) => {
      Advise2.$ptr = U8.$ptr;
      Advise2.$param = U8.$param;
    })(Advise || (Advise = {}));
    ((Filesize2) => {
      Filesize2.$ptr = Ptr.$param;
      Filesize2.$param = U64.$param;
      Filesize2.$transfer = U64.$transfer;
    })(Filesize || (Filesize = {}));
    ((Timestamp2) => {
      Timestamp2.$ptr = Ptr.$param;
      Timestamp2.$param = U64.$param;
      Timestamp2.$transfer = U64.$transfer;
    })(Timestamp || (Timestamp = {}));
    ((Filestat2) => {
      Filestat2.size = 64;
      const offsets = {
        dev: 0,
        ino: 8,
        filetype: 16,
        nlink: 24,
        size: 32,
        atim: 40,
        mtim: 48,
        ctim: 56
      };
      function create9(memory, ptr) {
        return {
          get $ptr() {
            return ptr;
          },
          get dev() {
            return memory.getBigUint64(ptr + offsets.dev, true);
          },
          set dev(value) {
            memory.setBigUint64(ptr + offsets.dev, value, true);
          },
          get ino() {
            return memory.getBigUint64(ptr + offsets.ino, true);
          },
          set ino(value) {
            memory.setBigUint64(ptr + offsets.ino, value, true);
          },
          get filetype() {
            return memory.getUint8(ptr + offsets.filetype);
          },
          set filetype(value) {
            memory.setUint8(ptr + offsets.filetype, value);
          },
          get nlink() {
            return memory.getBigUint64(ptr + offsets.nlink, true);
          },
          set nlink(value) {
            memory.setBigUint64(ptr + offsets.nlink, value, true);
          },
          get size() {
            return memory.getBigUint64(ptr + offsets.size, true);
          },
          set size(value) {
            memory.setBigUint64(ptr + offsets.size, value, true);
          },
          get atim() {
            return memory.getBigUint64(ptr + offsets.atim, true);
          },
          set atim(value) {
            memory.setBigUint64(ptr + offsets.atim, value, true);
          },
          get mtim() {
            return memory.getBigUint64(ptr + offsets.mtim, true);
          },
          set mtim(value) {
            memory.setBigUint64(ptr + offsets.mtim, value, true);
          },
          get ctim() {
            return memory.getBigUint64(ptr + offsets.ctim, true);
          },
          set ctim(value) {
            memory.setBigUint64(ptr + offsets.ctim, value, true);
          }
        };
      }
      Filestat2.create = create9;
      function createHeap() {
        return {
          get $ptr() {
            throw new WasiError(Errno.inval);
          },
          dev: 0n,
          ino: 0n,
          filetype: Filetype.unknown,
          nlink: 0n,
          size: 0n,
          atim: 0n,
          mtim: 0n,
          ctim: 0n
        };
      }
      Filestat2.createHeap = createHeap;
    })(Filestat || (Filestat = {}));
    ((Filestat2) => {
      Filestat2.$ptr = Ptr.$param;
      Filestat2.$transfer = Bytes.createTransfer(Filestat2.size, 2 /* result */);
    })(Filestat || (Filestat = {}));
    ((Filedelta2) => {
      Filedelta2.$param = S64.$param;
    })(Filedelta || (Filedelta = {}));
    ((Whence2) => {
      Whence2.set = 0;
      Whence2.cur = 1;
      Whence2.end = 2;
      function toString(value) {
        switch (value) {
          case Whence2.set:
            return "set";
          case Whence2.cur:
            return "cur";
          case Whence2.end:
            return "end";
          default:
            return value.toString();
        }
      }
      Whence2.toString = toString;
    })(Whence || (Whence = {}));
    ((Whence2) => {
      Whence2.$param = U8.$param;
    })(Whence || (Whence = {}));
    ((Fdstat2) => {
      Fdstat2.size = 24;
      Fdstat2.alignment = 8;
      const offsets = {
        fs_filetype: 0,
        fs_flags: 2,
        fs_rights_base: 8,
        fs_rights_inheriting: 16
      };
      function create9(memory, ptr) {
        return {
          get $ptr() {
            return ptr;
          },
          get fs_filetype() {
            return memory.getUint8(ptr + offsets.fs_filetype);
          },
          set fs_filetype(value) {
            memory.setUint8(ptr + offsets.fs_filetype, value);
          },
          get fs_flags() {
            return memory.getUint16(ptr + offsets.fs_flags, true);
          },
          set fs_flags(value) {
            memory.setUint16(ptr + offsets.fs_flags, value, true);
          },
          get fs_rights_base() {
            return memory.getBigUint64(ptr + offsets.fs_rights_base, true);
          },
          set fs_rights_base(value) {
            memory.setBigUint64(ptr + offsets.fs_rights_base, value, true);
          },
          get fs_rights_inheriting() {
            return memory.getBigUint64(ptr + offsets.fs_rights_inheriting, true);
          },
          set fs_rights_inheriting(value) {
            memory.setBigUint64(ptr + offsets.fs_rights_inheriting, value, true);
          }
        };
      }
      Fdstat2.create = create9;
    })(Fdstat || (Fdstat = {}));
    ((Fdstat2) => {
      Fdstat2.$ptr = Ptr.$param;
      Fdstat2.$transfer = Bytes.createTransfer(Fdstat2.size, 2 /* result */);
    })(Fdstat || (Fdstat = {}));
    ((Fstflags2) => {
      Fstflags2.atim = 1 << 0;
      function atimOn(flags) {
        return (flags & Fstflags2.atim) !== 0;
      }
      Fstflags2.atimOn = atimOn;
      Fstflags2.atim_now = 1 << 1;
      function atim_nowOn(flags) {
        return (flags & Fstflags2.atim_now) !== 0;
      }
      Fstflags2.atim_nowOn = atim_nowOn;
      Fstflags2.mtim = 1 << 2;
      function mtimOn(flags) {
        return (flags & Fstflags2.mtim) !== 0;
      }
      Fstflags2.mtimOn = mtimOn;
      Fstflags2.mtim_now = 1 << 3;
      function mtim_nowOn(flags) {
        return (flags & Fstflags2.mtim_now) !== 0;
      }
      Fstflags2.mtim_nowOn = mtim_nowOn;
      function toString(value) {
        const parts = [];
        if (atimOn(value)) {
          parts.push("atim");
        }
        if (atim_nowOn(value)) {
          parts.push("atim_now");
        }
        if (mtimOn(value)) {
          parts.push("mtim");
        }
        if (mtim_nowOn(value)) {
          parts.push("mtim_now");
        }
        return parts.join(" | ");
      }
      Fstflags2.toString = toString;
    })(Fstflags || (Fstflags = {}));
    ((Fstflags2) => {
      Fstflags2.$param = U16.$param;
    })(Fstflags || (Fstflags = {}));
    ((Prestat2) => {
      Prestat2.size = 8;
      Prestat2.alignment = 4;
      const offsets = {
        tag: 0,
        len: 4
      };
      function create9(memory, ptr) {
        memory.setUint8(ptr, Preopentype.dir);
        return {
          get $ptr() {
            return ptr;
          },
          get preopentype() {
            return memory.getUint8(ptr + offsets.tag);
          },
          set preopentype(value) {
            memory.setUint8(ptr + offsets.tag, value);
          },
          get len() {
            return memory.getUint32(ptr + offsets.len, true);
          },
          set len(value) {
            memory.setUint32(ptr + offsets.len, value, true);
          }
        };
      }
      Prestat2.create = create9;
    })(Prestat || (Prestat = {}));
    ((Prestat2) => {
      Prestat2.$ptr = Ptr.$param;
      Prestat2.$transfer = Bytes.createTransfer(Prestat2.size, 2 /* result */);
    })(Prestat || (Prestat = {}));
    ((Iovec2) => {
      Iovec2.size = 8;
      const offsets = {
        buf: 0,
        buf_len: 4
      };
      function create9(memory, ptr) {
        return {
          get $ptr() {
            return ptr;
          },
          get buf() {
            return memory.getUint32(ptr + offsets.buf, true);
          },
          set buf(value) {
            memory.setUint32(ptr + offsets.buf, value, true);
          },
          get buf_len() {
            return memory.getUint32(ptr + offsets.buf_len, true);
          },
          set buf_len(value) {
            memory.setUint32(ptr + offsets.buf_len, value, true);
          }
        };
      }
      Iovec2.create = create9;
    })(Iovec || (Iovec = {}));
    ((Iovec2) => {
      Iovec2.$ptr = Ptr.$param;
      function createTransfer(memory, iovec2, iovs_len) {
        let dataSize = Iovec2.size * iovs_len;
        for (const item of new StructArray(memory, iovec2, iovs_len, Iovec2).values()) {
          dataSize += item.buf_len;
        }
        return {
          memorySize: dataSize,
          copy: (wasmMemory, from, transferMemory, to) => {
            if (from !== iovec2) {
              throw new Error(`IovecPtrParam needs to be used as an instance object`);
            }
            const forms = new StructArray(new DataView(wasmMemory), from, iovs_len, Iovec2);
            const tos = new StructArray(new DataView(transferMemory), to, iovs_len, Iovec2);
            let bufferIndex = to + Iovec2.size * iovs_len;
            const result = [];
            for (let i = 0; i < iovs_len; i++) {
              const fromIovec = forms.get(i);
              const toIovec = tos.get(i);
              toIovec.buf = bufferIndex;
              toIovec.buf_len = fromIovec.buf_len;
              bufferIndex += toIovec.buf_len;
              result.push({ from: toIovec.buf, to: fromIovec.buf, size: toIovec.buf_len });
            }
            return result;
          }
        };
      }
      Iovec2.createTransfer = createTransfer;
    })(Iovec || (Iovec = {}));
    ((Ciovec2) => {
      Ciovec2.size = 8;
      const offsets = {
        buf: 0,
        buf_len: 4
      };
      function create9(memory, ptr) {
        return {
          get $ptr() {
            return ptr;
          },
          get buf() {
            return memory.getUint32(ptr + offsets.buf, true);
          },
          set buf(value) {
            memory.setUint32(ptr + offsets.buf, value, true);
          },
          get buf_len() {
            return memory.getUint32(ptr + offsets.buf_len, true);
          },
          set buf_len(value) {
            memory.setUint32(ptr + offsets.buf_len, value, true);
          }
        };
      }
      Ciovec2.create = create9;
    })(Ciovec || (Ciovec = {}));
    ((Ciovec2) => {
      Ciovec2.$ptr = Ptr.$param;
      function createTransfer(memory, ciovec2, ciovs_len) {
        let dataSize = Ciovec2.size * ciovs_len;
        for (const item of new StructArray(memory, ciovec2, ciovs_len, Ciovec2).values()) {
          dataSize += item.buf_len;
        }
        return {
          memorySize: dataSize,
          copy: (wasmMemory, from, transferMemory, to) => {
            if (from !== ciovec2) {
              throw new Error(`CiovecPtrParam needs to be used as an instance object`);
            }
            const forms = new StructArray(new DataView(wasmMemory), from, ciovs_len, Ciovec2);
            const tos = new StructArray(new DataView(transferMemory), to, ciovs_len, Ciovec2);
            const transferBuffer = new Uint8Array(transferMemory);
            let bufferIndex = to + Ciovec2.size * ciovs_len;
            for (let i = 0; i < ciovs_len; i++) {
              const fromIovec = forms.get(i);
              const toIovec = tos.get(i);
              toIovec.buf = bufferIndex;
              toIovec.buf_len = fromIovec.buf_len;
              transferBuffer.set(new Uint8Array(wasmMemory, fromIovec.buf, fromIovec.buf_len), toIovec.buf);
              bufferIndex += toIovec.buf_len;
            }
            return [];
          }
        };
      }
      Ciovec2.createTransfer = createTransfer;
    })(Ciovec || (Ciovec = {}));
    ((Dirent2) => {
      Dirent2.size = 24;
      const offsets = {
        d_next: 0,
        d_ino: 8,
        d_namlen: 16,
        d_type: 20
      };
      function create9(memory, ptr) {
        return {
          get $ptr() {
            return ptr;
          },
          get d_next() {
            return memory.getBigUint64(ptr + offsets.d_next, true);
          },
          set d_next(value) {
            memory.setBigUint64(ptr + offsets.d_next, value, true);
          },
          get d_ino() {
            return memory.getBigUint64(ptr + offsets.d_ino, true);
          },
          set d_ino(value) {
            memory.setBigUint64(ptr + offsets.d_ino, value, true);
          },
          get d_namlen() {
            return memory.getUint32(ptr + offsets.d_namlen, true);
          },
          set d_namlen(value) {
            memory.setUint32(ptr + offsets.d_namlen, value, true);
          },
          get d_type() {
            return memory.getUint8(ptr + offsets.d_type);
          },
          set d_type(value) {
            memory.setUint8(ptr + offsets.d_type, value);
          }
        };
      }
      Dirent2.create = create9;
    })(Dirent || (Dirent = {}));
    ((Dirent2) => {
      Dirent2.$ptr = Ptr.$param;
      function createTransfer(byteLength) {
        return Bytes.createTransfer(byteLength, 2 /* result */);
      }
      Dirent2.createTransfer = createTransfer;
    })(Dirent || (Dirent = {}));
    ((Eventtype2) => {
      Eventtype2.clock = 0;
      Eventtype2.fd_read = 1;
      Eventtype2.fd_write = 2;
    })(Eventtype || (Eventtype = {}));
    ((Eventrwflags2) => {
      Eventrwflags2.fd_readwrite_hangup = 1 << 0;
    })(Eventrwflags || (Eventrwflags = {}));
    ((Event_fd_readwrite2) => {
      Event_fd_readwrite2.size = 16;
      Event_fd_readwrite2.alignment = 8;
      const offsets = {
        nbytes: 0,
        flags: 8
      };
      function create9(memory, ptr) {
        return {
          set nbytes(value) {
            memory.setBigUint64(ptr + offsets.nbytes, value, true);
          },
          set flags(value) {
            memory.setUint16(ptr + offsets.flags, value, true);
          }
        };
      }
      Event_fd_readwrite2.create = create9;
    })(Event_fd_readwrite || (Event_fd_readwrite = {}));
    ((Event4) => {
      Event4.size = 32;
      Event4.alignment = 8;
      const offsets = {
        userdata: 0,
        error: 8,
        type: 10,
        fd_readwrite: 16
      };
      function create9(memory, ptr) {
        return {
          set userdata(value) {
            memory.setBigUint64(ptr + offsets.userdata, value, true);
          },
          set error(value) {
            memory.setUint16(ptr + offsets.error, value, true);
          },
          set type(value) {
            memory.setUint8(ptr + offsets.type, value);
          },
          get fd_readwrite() {
            return Event_fd_readwrite.create(memory, ptr + offsets.fd_readwrite);
          }
        };
      }
      Event4.create = create9;
    })(Event || (Event = {}));
    ((Event4) => {
      Event4.$ptr = Ptr.$param;
      function createTransfer(length) {
        return Bytes.createTransfer(Event4.size * length, 2 /* result */);
      }
      Event4.createTransfer = createTransfer;
    })(Event || (Event = {}));
    ((Subclockflags2) => {
      Subclockflags2.subscription_clock_abstime = 1 << 0;
    })(Subclockflags || (Subclockflags = {}));
    ((Subscription_clock2) => {
      Subscription_clock2.size = 32;
      Subscription_clock2.alignment = 8;
      const offsets = {
        id: 0,
        timeout: 8,
        precision: 16,
        flags: 24
      };
      function create9(memory, ptr) {
        return {
          get id() {
            return memory.getUint32(ptr + offsets.id, true);
          },
          get timeout() {
            return memory.getBigUint64(ptr + offsets.timeout, true);
          },
          get precision() {
            return memory.getBigUint64(ptr + offsets.precision, true);
          },
          get flags() {
            return memory.getUint16(ptr + offsets.flags, true);
          }
        };
      }
      Subscription_clock2.create = create9;
    })(Subscription_clock || (Subscription_clock = {}));
    ((Subscription_fd_readwrite2) => {
      Subscription_fd_readwrite2.size = 4;
      Subscription_fd_readwrite2.alignment = 4;
      const offsets = {
        file_descriptor: 0
      };
      function create9(memory, ptr) {
        return {
          get file_descriptor() {
            return memory.getUint32(ptr + offsets.file_descriptor, true);
          }
        };
      }
      Subscription_fd_readwrite2.create = create9;
    })(Subscription_fd_readwrite || (Subscription_fd_readwrite = {}));
    ((Subscription_u2) => {
      Subscription_u2.size = 40;
      Subscription_u2.alignment = 8;
      Subscription_u2.tag_size = 1;
      const offsets = {
        type: 0,
        clock: 8,
        fd_read: 8,
        fd_write: 8
      };
      function create9(memory, ptr) {
        return {
          get type() {
            return memory.getUint8(ptr + offsets.type);
          },
          get clock() {
            if (memory.getUint8(ptr + offsets.type) !== Eventtype.clock) {
              throw new WasiError(Errno.inval);
            }
            return Subscription_clock.create(memory, ptr + offsets.clock);
          },
          get fd_read() {
            if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_read) {
              throw new WasiError(Errno.inval);
            }
            return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_read);
          },
          get fd_write() {
            if (memory.getUint8(ptr + offsets.type) !== Eventtype.fd_write) {
              throw new WasiError(Errno.inval);
            }
            return Subscription_fd_readwrite.create(memory, ptr + offsets.fd_write);
          }
        };
      }
      Subscription_u2.create = create9;
    })(Subscription_u || (Subscription_u = {}));
    ((Subscription2) => {
      Subscription2.size = 48;
      Subscription2.alignment = 8;
      const offsets = {
        userdata: 0,
        u: 8
      };
      function create9(memory, ptr) {
        return {
          get userdata() {
            return memory.getBigUint64(ptr + offsets.userdata, true);
          },
          get u() {
            return Subscription_u.create(memory, ptr + offsets.u);
          }
        };
      }
      Subscription2.create = create9;
    })(Subscription || (Subscription = {}));
    ((Subscription2) => {
      Subscription2.$ptr = Ptr.$param;
      function createTransfer(length) {
        return Bytes.createTransfer(length * Subscription2.size, 1 /* param */);
      }
      Subscription2.createTransfer = createTransfer;
    })(Subscription || (Subscription = {}));
    ((Riflags2) => {
      Riflags2.recv_peek = 1 << 0;
      Riflags2.recv_waitall = 1 << 1;
    })(Riflags || (Riflags = {}));
    ((Roflags2) => {
      Roflags2.recv_data_truncated = 1 << 0;
    })(Roflags || (Roflags = {}));
    ((Sdflags2) => {
      Sdflags2.rd = 1 << 0;
      Sdflags2.wr = 1 << 1;
      function toString(value) {
        const parts = [];
        if (value & Sdflags2.rd) {
          parts.push("rd");
        }
        if (value & Sdflags2.wr) {
          parts.push("wr");
        }
        return parts.join(" | ");
      }
      Sdflags2.toString = toString;
    })(Sdflags || (Sdflags = {}));
    ((Sdflags2) => {
      Sdflags2.$param = U8.$param;
    })(Sdflags || (Sdflags = {}));
    ((WasiPath2) => {
      WasiPath2.$ptr = Ptr.$param;
      WasiPath2.$len = Size.$param;
      function createTransfer(path_len, direction) {
        return Bytes.createTransfer(path_len, direction);
      }
      WasiPath2.createTransfer = createTransfer;
    })(WasiPath || (WasiPath = {}));
    ((args_sizes_get3) => {
      args_sizes_get3.name = "args_sizes_get";
      args_sizes_get3.signature = WasiFunctionSignature.create([U32.$ptr, U32.$ptr]);
      const _transfers = ArgumentsTransfer.create([U32.$transfer, U32.$transfer]);
      function transfers() {
        return _transfers;
      }
      args_sizes_get3.transfers = transfers;
      WasiFunctions.add(args_sizes_get3);
    })(args_sizes_get || (args_sizes_get = {}));
    ((args_get3) => {
      args_get3.name = "args_get";
      args_get3.signature = WasiFunctionSignature.create([Ptr.$param, Ptr.$param]);
      function transfers(_memory, argvCount, argvBufSize) {
        return {
          size: argvCount * Ptr.size + argvBufSize,
          copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
            const transfer_argv_ptr = 0;
            const transfer_argvBuf_ptr = 0 + argvCount * Ptr.size;
            const paramView = new DataView(paramBuffer);
            paramView.setUint32(paramIndex, transfer_argv_ptr, true);
            paramView.setUint32(paramIndex + Ptr.size, transfer_argvBuf_ptr, true);
            return {
              copy() {
                const wasm_argv_ptr = args[0];
                const wasm_argvBuf_ptr = args[1];
                const diff = wasm_argvBuf_ptr - transfer_argvBuf_ptr;
                const wasm_argv_array = new PointerArray(new DataView(wasmMemory), wasm_argv_ptr, argvCount);
                const transfer_argv_array = new PointerArray(new DataView(transferMemory), transfer_argv_ptr, argvCount);
                for (let i = 0; i < argvCount; i++) {
                  wasm_argv_array.set(i, transfer_argv_array.get(i) + diff);
                }
                new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_argvBuf_ptr, argvBufSize), wasm_argvBuf_ptr);
              }
            };
          }
        };
      }
      args_get3.transfers = transfers;
      WasiFunctions.add(args_get3);
    })(args_get || (args_get = {}));
    ((clock_res_get3) => {
      clock_res_get3.name = "clock_res_get";
      clock_res_get3.signature = WasiFunctionSignature.create([Clockid.$param, Timestamp.$ptr]);
      const _transfers = ArgumentsTransfer.create([Timestamp.$transfer]);
      function transfers() {
        return _transfers;
      }
      clock_res_get3.transfers = transfers;
      WasiFunctions.add(clock_res_get3);
    })(clock_res_get || (clock_res_get = {}));
    ((clock_time_get3) => {
      clock_time_get3.name = "clock_time_get";
      clock_time_get3.signature = WasiFunctionSignature.create([Clockid.$param, Timestamp.$param, Timestamp.$ptr]);
      const _transfers = ArgumentsTransfer.create([Timestamp.$transfer]);
      function transfers() {
        return _transfers;
      }
      clock_time_get3.transfers = transfers;
      WasiFunctions.add(clock_time_get3);
    })(clock_time_get || (clock_time_get = {}));
    ((environ_sizes_get3) => {
      environ_sizes_get3.name = "environ_sizes_get";
      environ_sizes_get3.signature = WasiFunctionSignature.create([U32.$ptr, U32.$ptr]);
      const _transfers = ArgumentsTransfer.create([U32.$transfer, U32.$transfer]);
      function transfers() {
        return _transfers;
      }
      environ_sizes_get3.transfers = transfers;
      WasiFunctions.add(environ_sizes_get3);
    })(environ_sizes_get || (environ_sizes_get = {}));
    ((environ_get3) => {
      environ_get3.name = "environ_get";
      environ_get3.signature = WasiFunctionSignature.create([Ptr.$param, Ptr.$param]);
      function transfers(_memory, argvCount, argvBufSize) {
        return {
          size: argvCount * Ptr.size + argvBufSize,
          copy(wasmMemory, args, paramBuffer, paramIndex, transferMemory) {
            const transfer_environ_ptr = 0;
            const transfer_environBuf_ptr = 0 + argvCount * Ptr.size;
            const paramView = new DataView(paramBuffer);
            paramView.setUint32(paramIndex, transfer_environ_ptr, true);
            paramView.setUint32(paramIndex + Ptr.size, transfer_environBuf_ptr, true);
            return {
              copy() {
                const wasm_environ_ptr = args[0];
                const wasm_environBuf_ptr = args[1];
                const diff = wasm_environBuf_ptr - transfer_environBuf_ptr;
                const wasm_environ_array = new PointerArray(new DataView(wasmMemory), wasm_environ_ptr, argvCount);
                const transfer_environ_array = new PointerArray(new DataView(transferMemory), transfer_environ_ptr, argvCount);
                for (let i = 0; i < argvCount; i++) {
                  wasm_environ_array.set(i, transfer_environ_array.get(i) + diff);
                }
                new Uint8Array(wasmMemory).set(new Uint8Array(transferMemory, transfer_environBuf_ptr, argvBufSize), wasm_environBuf_ptr);
              }
            };
          }
        };
      }
      environ_get3.transfers = transfers;
      WasiFunctions.add(environ_get3);
    })(environ_get || (environ_get = {}));
    ((fd_advise3) => {
      fd_advise3.name = "fd_advise";
      fd_advise3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param, Advise.$param]);
      WasiFunctions.add(fd_advise3);
    })(fd_advise || (fd_advise = {}));
    ((fd_allocate3) => {
      fd_allocate3.name = "fd_allocate";
      fd_allocate3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param, Filesize.$param]);
      WasiFunctions.add(fd_allocate3);
    })(fd_allocate || (fd_allocate = {}));
    ((fd_close3) => {
      fd_close3.name = "fd_close";
      fd_close3.signature = WasiFunctionSignature.create([Fd.$param]);
      WasiFunctions.add(fd_close3);
    })(fd_close || (fd_close = {}));
    ((fd_datasync3) => {
      fd_datasync3.name = "fd_datasync";
      fd_datasync3.signature = WasiFunctionSignature.create([Fd.$param]);
      WasiFunctions.add(fd_datasync3);
    })(fd_datasync || (fd_datasync = {}));
    ((fd_fdstat_get3) => {
      fd_fdstat_get3.name = "fd_fdstat_get";
      fd_fdstat_get3.signature = WasiFunctionSignature.create([Fd.$param, Fdstat.$ptr]);
      const _transfers = ArgumentsTransfer.create([Fdstat.$transfer]);
      function transfers() {
        return _transfers;
      }
      fd_fdstat_get3.transfers = transfers;
      WasiFunctions.add(fd_fdstat_get3);
    })(fd_fdstat_get || (fd_fdstat_get = {}));
    ((fd_fdstat_set_flags3) => {
      fd_fdstat_set_flags3.name = "fd_fdstat_set_flags";
      fd_fdstat_set_flags3.signature = WasiFunctionSignature.create([Fd.$param, Fdflags.$param]);
      WasiFunctions.add(fd_fdstat_set_flags3);
    })(fd_fdstat_set_flags || (fd_fdstat_set_flags = {}));
    ((fd_filestat_get3) => {
      fd_filestat_get3.name = "fd_filestat_get";
      fd_filestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Filestat.$ptr]);
      const _transfers = ArgumentsTransfer.create([Filestat.$transfer]);
      function transfers() {
        return _transfers;
      }
      fd_filestat_get3.transfers = transfers;
      WasiFunctions.add(fd_filestat_get3);
    })(fd_filestat_get || (fd_filestat_get = {}));
    ((fd_filestat_set_size3) => {
      fd_filestat_set_size3.name = "fd_filestat_set_size";
      fd_filestat_set_size3.signature = WasiFunctionSignature.create([Fd.$param, Filesize.$param]);
      WasiFunctions.add(fd_filestat_set_size3);
    })(fd_filestat_set_size || (fd_filestat_set_size = {}));
    ((fd_filestat_set_times3) => {
      fd_filestat_set_times3.name = "fd_filestat_set_times";
      fd_filestat_set_times3.signature = WasiFunctionSignature.create([Fd.$param, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
      WasiFunctions.add(fd_filestat_set_times3);
    })(fd_filestat_set_times || (fd_filestat_set_times = {}));
    ((fd_pread3) => {
      fd_pread3.name = "fd_pread";
      fd_pread3.signature = WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, U32.$param, Filesize.$param, U32.$ptr]);
      function transfers(memory, iovs_ptr, iovs_len) {
        return ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), U32.$transfer]);
      }
      fd_pread3.transfers = transfers;
      WasiFunctions.add(fd_pread3);
    })(fd_pread || (fd_pread = {}));
    ((fd_prestat_get3) => {
      fd_prestat_get3.name = "fd_prestat_get";
      fd_prestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Prestat.$ptr]);
      const _transfers = ArgumentsTransfer.create([Prestat.$transfer]);
      function transfers() {
        return _transfers;
      }
      fd_prestat_get3.transfers = transfers;
      WasiFunctions.add(fd_prestat_get3);
    })(fd_prestat_get || (fd_prestat_get = {}));
    ((fd_prestat_dir_name3) => {
      fd_prestat_dir_name3.name = "fd_prestat_dir_name";
      fd_prestat_dir_name3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _pathPtr, pathLen) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, 2 /* result */)]);
      }
      fd_prestat_dir_name3.transfers = transfers;
      WasiFunctions.add(fd_prestat_dir_name3);
    })(fd_prestat_dir_name || (fd_prestat_dir_name = {}));
    ((fd_pwrite3) => {
      fd_pwrite3.name = "fd_pwrite";
      fd_pwrite3.signature = WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, U32.$param, Filesize.$param, U32.$ptr]);
      function transfers(memory, ciovs_ptr, ciovs_len) {
        return ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), U32.$transfer]);
      }
      fd_pwrite3.transfers = transfers;
      WasiFunctions.add(fd_pwrite3);
    })(fd_pwrite || (fd_pwrite = {}));
    ((fd_read3) => {
      fd_read3.name = "fd_read";
      fd_read3.signature = WasiFunctionSignature.create([Fd.$param, Iovec.$ptr, U32.$param, U32.$ptr]);
      function transfers(memory, iovs_ptr, iovs_len) {
        return ArgumentsTransfer.create([Iovec.createTransfer(memory, iovs_ptr, iovs_len), U32.$transfer]);
      }
      fd_read3.transfers = transfers;
      WasiFunctions.add(fd_read3);
    })(fd_read || (fd_read = {}));
    ((fd_readdir3) => {
      fd_readdir3.name = "fd_readdir";
      fd_readdir3.signature = WasiFunctionSignature.create([Fd.$param, Dirent.$ptr, Size.$param, Dircookie.$param, U32.$ptr]);
      function transfers(_memory, _buf_ptr, buf_len) {
        return ArgumentsTransfer.create([Dirent.createTransfer(buf_len), U32.$transfer]);
      }
      fd_readdir3.transfers = transfers;
      WasiFunctions.add(fd_readdir3);
    })(fd_readdir || (fd_readdir = {}));
    ((fd_renumber3) => {
      fd_renumber3.name = "fd_renumber";
      fd_renumber3.signature = WasiFunctionSignature.create([Fd.$param, Fd.$param]);
      WasiFunctions.add(fd_renumber3);
    })(fd_renumber || (fd_renumber = {}));
    ((fd_seek3) => {
      fd_seek3.name = "fd_seek";
      fd_seek3.signature = WasiFunctionSignature.create([Fd.$param, Filedelta.$param, Whence.$param, U64.$ptr]);
      const _transfers = ArgumentsTransfer.create([U64.$transfer]);
      function transfers() {
        return _transfers;
      }
      fd_seek3.transfers = transfers;
      WasiFunctions.add(fd_seek3);
    })(fd_seek || (fd_seek = {}));
    ((fd_sync3) => {
      fd_sync3.name = "fd_sync";
      fd_sync3.signature = WasiFunctionSignature.create([Fd.$param]);
      WasiFunctions.add(fd_sync3);
    })(fd_sync || (fd_sync = {}));
    ((fd_tell3) => {
      fd_tell3.name = "fd_tell";
      fd_tell3.signature = WasiFunctionSignature.create([Fd.$param, U64.$ptr]);
      const _transfers = ArgumentsTransfer.create([U64.$transfer]);
      function transfers() {
        return _transfers;
      }
      fd_tell3.transfers = transfers;
      WasiFunctions.add(fd_tell3);
    })(fd_tell || (fd_tell = {}));
    ((fd_write3) => {
      fd_write3.name = "fd_write";
      fd_write3.signature = WasiFunctionSignature.create([Fd.$param, Ciovec.$ptr, U32.$param, U32.$ptr]);
      function transfers(memory, ciovs_ptr, ciovs_len) {
        return ArgumentsTransfer.create([Ciovec.createTransfer(memory, ciovs_ptr, ciovs_len), U32.$transfer]);
      }
      fd_write3.transfers = transfers;
      WasiFunctions.add(fd_write3);
    })(fd_write || (fd_write = {}));
    ((path_create_directory3) => {
      path_create_directory3.name = "path_create_directory";
      path_create_directory3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _path_ptr, path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
      }
      path_create_directory3.transfers = transfers;
      WasiFunctions.add(path_create_directory3);
    })(path_create_directory || (path_create_directory = {}));
    ((path_filestat_get3) => {
      path_filestat_get3.name = "path_filestat_get";
      path_filestat_get3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Filestat.$ptr]);
      function transfers(_memory, _path_ptr, path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */), Filestat.$transfer]);
      }
      path_filestat_get3.transfers = transfers;
      WasiFunctions.add(path_filestat_get3);
    })(path_filestat_get || (path_filestat_get = {}));
    ((path_filestat_set_times3) => {
      path_filestat_set_times3.name = "path_filestat_set_times";
      path_filestat_set_times3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Timestamp.$param, Timestamp.$param, Fstflags.$param]);
      function transfers(_memory, _path_ptr, path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
      }
      path_filestat_set_times3.transfers = transfers;
      WasiFunctions.add(path_filestat_set_times3);
    })(path_filestat_set_times || (path_filestat_set_times = {}));
    ((path_link3) => {
      path_link3.name = "path_link";
      path_link3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
      }
      path_link3.transfers = transfers;
      WasiFunctions.add(path_link3);
    })(path_link || (path_link = {}));
    ((path_open3) => {
      path_open3.name = "path_open";
      path_open3.signature = WasiFunctionSignature.create([Fd.$param, Lookupflags.$param, WasiPath.$ptr, WasiPath.$len, Oflags.$param, Rights.$param, Rights.$param, Fdflags.$param, Fd.$ptr]);
      function transfers(_memory, _path, pathLen) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(pathLen, 1 /* param */), Fd.$transfer]);
      }
      path_open3.transfers = transfers;
      WasiFunctions.add(path_open3);
    })(path_open || (path_open = {}));
    ((path_readlink3) => {
      path_readlink3.name = "path_readlink";
      path_readlink3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, Bytes.$ptr, Size.$param, U32.$ptr]);
      function transfers(_memory, _path_ptr, path_len, _buf, buf_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */), Bytes.createTransfer(buf_len, 2 /* result */), U32.$transfer]);
      }
      path_readlink3.transfers = transfers;
      WasiFunctions.add(path_readlink3);
    })(path_readlink || (path_readlink = {}));
    ((path_remove_directory3) => {
      path_remove_directory3.name = "path_remove_directory";
      path_remove_directory3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _path_ptr, path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
      }
      path_remove_directory3.transfers = transfers;
      WasiFunctions.add(path_remove_directory3);
    })(path_remove_directory || (path_remove_directory = {}));
    ((path_rename3) => {
      path_rename3.name = "path_rename";
      path_rename3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
      }
      path_rename3.transfers = transfers;
      WasiFunctions.add(path_rename3);
    })(path_rename || (path_rename = {}));
    ((path_symlink3) => {
      path_symlink3.name = "path_symlink";
      path_symlink3.signature = WasiFunctionSignature.create([WasiPath.$ptr, WasiPath.$len, Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _old_path_ptr, old_path_len, _new_path_ptr, new_path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(old_path_len, 1 /* param */), WasiPath.createTransfer(new_path_len, 1 /* param */)]);
      }
      path_symlink3.transfers = transfers;
      WasiFunctions.add(path_symlink3);
    })(path_symlink || (path_symlink = {}));
    ((path_unlink_file3) => {
      path_unlink_file3.name = "path_unlink_file";
      path_unlink_file3.signature = WasiFunctionSignature.create([Fd.$param, WasiPath.$ptr, WasiPath.$len]);
      function transfers(_memory, _path_ptr, path_len) {
        return ArgumentsTransfer.create([WasiPath.createTransfer(path_len, 1 /* param */)]);
      }
      path_unlink_file3.transfers = transfers;
      WasiFunctions.add(path_unlink_file3);
    })(path_unlink_file || (path_unlink_file = {}));
    ((poll_oneoff3) => {
      poll_oneoff3.name = "poll_oneoff";
      poll_oneoff3.signature = WasiFunctionSignature.create([Subscription.$ptr, Event.$ptr, Size.$param, U32.$ptr]);
      function transfers(_memory, _input, _output, subscriptions) {
        return ArgumentsTransfer.create([Subscription.createTransfer(subscriptions), Event.createTransfer(subscriptions), U32.$transfer]);
      }
      poll_oneoff3.transfers = transfers;
      WasiFunctions.add(poll_oneoff3);
    })(poll_oneoff || (poll_oneoff = {}));
    ((proc_exit3) => {
      proc_exit3.name = "proc_exit";
      proc_exit3.signature = WasiFunctionSignature.create([Exitcode.$param]);
      WasiFunctions.add(proc_exit3);
    })(proc_exit || (proc_exit = {}));
    ((sched_yield3) => {
      sched_yield3.name = "sched_yield";
      sched_yield3.signature = WasiFunctionSignature.create([]);
      WasiFunctions.add(sched_yield3);
    })(sched_yield || (sched_yield = {}));
    ((random_get3) => {
      random_get3.name = "random_get";
      random_get3.signature = WasiFunctionSignature.create([Byte.$ptr, Size.$param]);
      function transfers(_memory, _buf, buf_len) {
        return ArgumentsTransfer.create([Bytes.createTransfer(buf_len, 2 /* result */)]);
      }
      random_get3.transfers = transfers;
      WasiFunctions.add(random_get3);
    })(random_get || (random_get = {}));
    ((sock_accept3) => {
      sock_accept3.name = "sock_accept";
      sock_accept3.signature = WasiFunctionSignature.create([Fd.$param, Fdflags.$param, Fd.$ptr]);
      const _transfers = ArgumentsTransfer.create([Fd.$transfer]);
      function transfers() {
        return _transfers;
      }
      sock_accept3.transfers = transfers;
      WasiFunctions.add(sock_accept3);
    })(sock_accept || (sock_accept = {}));
    ((sock_shutdown3) => {
      sock_shutdown3.name = "sock_shutdown";
      sock_shutdown3.signature = WasiFunctionSignature.create([Fd.$param, Sdflags.$param]);
      WasiFunctions.add(sock_shutdown3);
    })(sock_shutdown || (sock_shutdown = {}));
    ((thread_spawn3) => {
      thread_spawn3.name = "thread-spawn";
      thread_spawn3.signature = WasiFunctionSignature.create([U32.$ptr]);
      const _transfers = ArgumentsTransfer.create([U32.$transfer]);
      function transfers() {
        return _transfers;
      }
      thread_spawn3.transfers = transfers;
      WasiFunctions.add(thread_spawn3);
    })(thread_spawn || (thread_spawn = {}));
    ((thread_exit3) => {
      thread_exit3.name = "thread_exit";
      thread_exit3.signature = WasiFunctionSignature.create([U32.$param]);
      WasiFunctions.add(thread_exit3);
    })(thread_exit || (thread_exit = {}));
  }
});

// src/common/preview1/connection.ts
var Offsets, StartMainMessage, StartThreadMessage, WorkerReadyMessage, WorkerDoneMessage, TraceMessage, TraceSummaryMessage, WasiCallMessage;
var init_connection = __esm({
  "src/common/preview1/connection.ts"() {
    "use strict";
    init_define_process();
    ((Offsets2) => {
      Offsets2.lock_size = 4;
      Offsets2.lock_index = 0;
      Offsets2.method_size = 4;
      Offsets2.method_index = Offsets2.lock_index + Offsets2.lock_size;
      Offsets2.errno_size = 2;
      Offsets2.errno_index = Offsets2.method_index + Offsets2.method_size;
      Offsets2.params_index = Offsets2.errno_index + Offsets2.errno_size + 2;
      Offsets2.header_size = Offsets2.params_index;
    })(Offsets || (Offsets = {}));
    ((StartMainMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "startMain";
      }
      StartMainMessage2.is = is;
    })(StartMainMessage || (StartMainMessage = {}));
    ((StartThreadMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "startThread";
      }
      StartThreadMessage2.is = is;
    })(StartThreadMessage || (StartThreadMessage = {}));
    ((WorkerReadyMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "workerReady";
      }
      WorkerReadyMessage2.is = is;
    })(WorkerReadyMessage || (WorkerReadyMessage = {}));
    ((WorkerDoneMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "workerDone";
      }
      WorkerDoneMessage2.is = is;
    })(WorkerDoneMessage || (WorkerDoneMessage = {}));
    ((TraceMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "trace";
      }
      TraceMessage2.is = is;
    })(TraceMessage || (TraceMessage = {}));
    ((TraceSummaryMessage2) => {
      function is(message) {
        const candidate = message;
        return candidate && candidate.method === "traceSummary";
      }
      TraceSummaryMessage2.is = is;
    })(TraceSummaryMessage || (TraceSummaryMessage = {}));
    ((WasiCallMessage2) => {
      function is(message) {
        return Array.isArray(message) && message.length === 2 && message[0] instanceof SharedArrayBuffer && message[1] instanceof SharedArrayBuffer;
      }
      WasiCallMessage2.is = is;
    })(WasiCallMessage || (WasiCallMessage = {}));
  }
});

// src/common/deviceDriver.ts
var FileSystemDeviceDriver, NoSysDeviceDriver, WritePermDeniedDeviceDriver;
var init_deviceDriver = __esm({
  "src/common/deviceDriver.ts"() {
    "use strict";
    init_define_process();
    init_wasi();
    ((FileSystemDeviceDriver7) => {
      function is(value) {
        const candidate = value;
        return candidate.kind === "fileSystem" /* fileSystem */;
      }
      FileSystemDeviceDriver7.is = is;
    })(FileSystemDeviceDriver || (FileSystemDeviceDriver = {}));
    NoSysDeviceDriver = {
      fd_advise() {
        throw new WasiError(Errno.nosys);
      },
      fd_allocate() {
        throw new WasiError(Errno.nosys);
      },
      fd_close() {
        throw new WasiError(Errno.nosys);
      },
      fd_datasync() {
        throw new WasiError(Errno.nosys);
      },
      fd_fdstat_get() {
        throw new WasiError(Errno.nosys);
      },
      fd_fdstat_set_flags() {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_get() {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_set_size() {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_set_times() {
        throw new WasiError(Errno.nosys);
      },
      fd_pread() {
        throw new WasiError(Errno.nosys);
      },
      fd_pwrite() {
        throw new WasiError(Errno.nosys);
      },
      fd_read() {
        throw new WasiError(Errno.nosys);
      },
      fd_readdir() {
        throw new WasiError(Errno.nosys);
      },
      fd_seek() {
        throw new WasiError(Errno.nosys);
      },
      fd_renumber() {
        throw new WasiError(Errno.nosys);
      },
      fd_sync() {
        throw new WasiError(Errno.nosys);
      },
      fd_tell() {
        throw new WasiError(Errno.nosys);
      },
      fd_write() {
        throw new WasiError(Errno.nosys);
      },
      path_create_directory() {
        throw new WasiError(Errno.nosys);
      },
      path_filestat_get() {
        throw new WasiError(Errno.nosys);
      },
      path_filestat_set_times() {
        throw new WasiError(Errno.nosys);
      },
      path_link() {
        throw new WasiError(Errno.nosys);
      },
      path_open() {
        throw new WasiError(Errno.nosys);
      },
      path_readlink() {
        throw new WasiError(Errno.nosys);
      },
      path_remove_directory() {
        throw new WasiError(Errno.nosys);
      },
      path_rename() {
        throw new WasiError(Errno.nosys);
      },
      path_symlink() {
        throw new WasiError(Errno.nosys);
      },
      path_unlink_file() {
        throw new WasiError(Errno.nosys);
      },
      fd_create_prestat_fd() {
        throw new WasiError(Errno.nosys);
      },
      fd_bytesAvailable() {
        throw new WasiError(Errno.nosys);
      }
    };
    WritePermDeniedDeviceDriver = {
      fd_allocate() {
        throw new WasiError(Errno.perm);
      },
      fd_datasync() {
        throw new WasiError(Errno.perm);
      },
      fd_fdstat_set_flags() {
        throw new WasiError(Errno.perm);
      },
      fd_filestat_set_size() {
        throw new WasiError(Errno.perm);
      },
      fd_filestat_set_times() {
        throw new WasiError(Errno.perm);
      },
      fd_pwrite() {
        throw new WasiError(Errno.perm);
      },
      fd_renumber() {
        throw new WasiError(Errno.perm);
      },
      fd_sync() {
        throw new WasiError(Errno.perm);
      },
      fd_write() {
        throw new WasiError(Errno.perm);
      },
      path_create_directory() {
        throw new WasiError(Errno.perm);
      },
      path_filestat_set_times() {
        throw new WasiError(Errno.perm);
      },
      path_link() {
        throw new WasiError(Errno.perm);
      },
      path_remove_directory() {
        throw new WasiError(Errno.perm);
      },
      path_rename() {
        throw new WasiError(Errno.perm);
      },
      path_symlink() {
        throw new WasiError(Errno.perm);
      },
      path_unlink_file() {
        throw new WasiError(Errno.nosys);
      }
    };
  }
});

// src/common/converter.ts
var code, code2Wasi, BigInts;
var init_converter = __esm({
  "src/common/converter.ts"() {
    "use strict";
    init_define_process();
    code = __toESM(require("vscode"));
    init_wasi();
    ((code2Wasi2) => {
      function asFileType(fileType) {
        switch (fileType) {
          case code.FileType.File:
            return Filetype.regular_file;
          case code.FileType.Directory:
            return Filetype.directory;
          case code.FileType.SymbolicLink:
            return Filetype.symbolic_link;
          default:
            return Filetype.unknown;
        }
      }
      code2Wasi2.asFileType = asFileType;
      function asErrno(code2) {
        switch (code2) {
          case "FileNotFound":
            return Errno.noent;
          case "FileExists":
            return Errno.exist;
          case "FileNotADirectory":
            return Errno.notdir;
          case "FileIsADirectory":
            return Errno.isdir;
          case "NoPermissions":
            return Errno.perm;
          case "Unavailable":
            return Errno.busy;
          default:
            return Errno.inval;
        }
      }
      code2Wasi2.asErrno = asErrno;
    })(code2Wasi || (code2Wasi = {}));
    ((BigInts2) => {
      const MAX_VALUE_AS_BIGINT = BigInt(Number.MAX_VALUE);
      function asNumber(value) {
        if (value > MAX_VALUE_AS_BIGINT) {
          throw new WasiError(Errno.fbig);
        }
        return Number(value);
      }
      BigInts2.asNumber = asNumber;
      function max(...args) {
        return args.reduce((m, e) => e > m ? e : m);
      }
      BigInts2.max = max;
      function min(...args) {
        return args.reduce((m, e) => e < m ? e : m);
      }
      BigInts2.min = min;
    })(BigInts || (BigInts = {}));
  }
});

// src/common/preview1/service.ts
var vscode, ServiceConnection, EnvironmentWasiService, Clock, ClockWasiService, DeviceWasiService, FileSystemService, NoSysWasiService;
var init_service = __esm({
  "src/common/preview1/service.ts"() {
    "use strict";
    init_define_process();
    vscode = __toESM(require("vscode"));
    init_ral();
    init_wasi();
    init_connection();
    init_wasiMeta();
    init_deviceDriver();
    init_converter();
    init_promises();
    ServiceConnection = class {
      constructor(wasiService, logChannel) {
        __publicField(this, "wasiService");
        __publicField(this, "logChannel");
        __publicField(this, "_workerReady");
        __publicField(this, "_workerDone");
        this.wasiService = wasiService;
        this.logChannel = logChannel;
        this._workerReady = CapturedPromise.create();
        this._workerDone = CapturedPromise.create();
      }
      workerReady() {
        return this._workerReady.promise;
      }
      workerDone() {
        return this._workerDone.promise;
      }
      async handleMessage(message) {
        if (WasiCallMessage.is(message)) {
          try {
            await this.handleWasiCallMessage(message);
          } catch (error) {
            ral_default().console.error(error);
          }
        } else if (WorkerReadyMessage.is(message)) {
          this._workerReady.resolve();
        } else if (WorkerDoneMessage.is(message)) {
          this._workerDone.resolve();
        } else if (this.logChannel !== void 0) {
          if (TraceMessage.is(message)) {
            const timeTaken = message.timeTaken;
            const final = `${message.message} (${timeTaken}ms)`;
            if (timeTaken > 10) {
              this.logChannel.error(final);
            } else if (timeTaken > 5) {
              this.logChannel.warn(final);
            } else {
              this.logChannel.info(final);
            }
          } else if (TraceSummaryMessage.is(message)) {
            if (message.summary.length === 0) {
              return;
            }
            this.logChannel.info(`Call summary:
	${message.summary.join("\n	")}`);
          }
        }
      }
      async handleWasiCallMessage(message) {
        const [paramBuffer, wasmMemory] = message;
        const paramView = new DataView(paramBuffer);
        try {
          const method = paramView.getUint32(Offsets.method_index, true);
          const func = WasiFunctions.functionAt(method);
          if (func === void 0) {
            throw new WasiError(Errno.inval);
          }
          const params = this.getParams(func.signature, paramBuffer);
          const result = await this.wasiService[func.name](wasmMemory, ...params);
          paramView.setUint16(Offsets.errno_index, result, true);
        } catch (err) {
          if (err instanceof WasiError) {
            paramView.setUint16(Offsets.errno_index, err.errno, true);
          } else {
            paramView.setUint16(Offsets.errno_index, Errno.inval, true);
          }
        }
        const sync = new Int32Array(paramBuffer, 0, 1);
        Atomics.store(sync, 0, 1);
        Atomics.notify(sync, 0);
      }
      getParams(signature, paramBuffer) {
        const paramView = new DataView(paramBuffer);
        const params = [];
        let offset = Offsets.header_size;
        for (let i = 0; i < signature.params.length; i++) {
          const param = signature.params[i];
          params.push(param.read(paramView, offset));
          offset += param.size;
        }
        return params;
      }
    };
    ((EnvironmentWasiService2) => {
      function create9(fileDescriptors, programName, preStats, options) {
        const $encoder = ral_default().TextEncoder.create(options?.encoding);
        const $preStatDirnames = /* @__PURE__ */ new Map();
        const result = {
          args_sizes_get: (memory, argvCount_ptr, argvBufSize_ptr) => {
            let count = 0;
            let size = 0;
            function processValue(str) {
              const value = `${str}\0`;
              size += $encoder.encode(value).byteLength;
              count++;
            }
            processValue(programName);
            for (const arg of options.args ?? []) {
              processValue(arg);
            }
            const view = new DataView(memory);
            view.setUint32(argvCount_ptr, count, true);
            view.setUint32(argvBufSize_ptr, size, true);
            return Promise.resolve(Errno.success);
          },
          args_get: (memory, argv_ptr, argvBuf_ptr) => {
            const memoryView = new DataView(memory);
            const memoryBytes = new Uint8Array(memory);
            let entryOffset = argv_ptr;
            let valueOffset = argvBuf_ptr;
            function processValue(str) {
              const data = $encoder.encode(`${str}\0`);
              memoryView.setUint32(entryOffset, valueOffset, true);
              entryOffset += 4;
              memoryBytes.set(data, valueOffset);
              valueOffset += data.byteLength;
            }
            processValue(programName);
            for (const arg of options.args ?? []) {
              processValue(arg);
            }
            return Promise.resolve(Errno.success);
          },
          environ_sizes_get: (memory, environCount_ptr, environBufSize_ptr) => {
            let count = 0;
            let size = 0;
            for (const entry of Object.entries(options.env ?? {})) {
              const value = `${entry[0]}=${entry[1]}\0`;
              size += $encoder.encode(value).byteLength;
              count++;
            }
            const view = new DataView(memory);
            view.setUint32(environCount_ptr, count, true);
            view.setUint32(environBufSize_ptr, size, true);
            return Promise.resolve(Errno.success);
          },
          environ_get: (memory, environ_ptr, environBuf_ptr) => {
            const view = new DataView(memory);
            const bytes = new Uint8Array(memory);
            let entryOffset = environ_ptr;
            let valueOffset = environBuf_ptr;
            for (const entry of Object.entries(options.env ?? {})) {
              const data = $encoder.encode(`${entry[0]}=${entry[1]}\0`);
              view.setUint32(entryOffset, valueOffset, true);
              entryOffset += 4;
              bytes.set(data, valueOffset);
              valueOffset += data.byteLength;
            }
            return Promise.resolve(Errno.success);
          },
          fd_prestat_get: async (memory, fd11, bufPtr) => {
            try {
              const next = preStats.next();
              if (next.done === true) {
                fileDescriptors.switchToRunning(fd11);
                return Errno.badf;
              }
              const [mountPoint, driver] = next.value;
              const fileDescriptor = await driver.fd_create_prestat_fd(fd11);
              fileDescriptors.add(fileDescriptor);
              fileDescriptors.setRoot(driver, fileDescriptor);
              $preStatDirnames.set(fileDescriptor.fd, mountPoint);
              const view = new DataView(memory);
              const prestat2 = Prestat.create(view, bufPtr);
              prestat2.preopentype = Preopentype.dir;
              prestat2.len = $encoder.encode(mountPoint).byteLength;
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_prestat_dir_name: (memory, fd11, pathPtr, pathLen) => {
            try {
              const fileDescriptor = fileDescriptors.get(fd11);
              const dirname2 = $preStatDirnames.get(fileDescriptor.fd);
              if (dirname2 === void 0) {
                return Promise.resolve(Errno.badf);
              }
              const bytes = $encoder.encode(dirname2);
              if (bytes.byteLength !== pathLen) {
                Errno.badmsg;
              }
              const raw = new Uint8Array(memory, pathPtr);
              raw.set(bytes);
              return Promise.resolve(Errno.success);
            } catch (error) {
              return Promise.resolve(handleError(error));
            }
          }
        };
        function handleError(error, def = Errno.badf) {
          if (error instanceof WasiError) {
            return error.errno;
          } else if (error instanceof vscode.FileSystemError) {
            return code2Wasi.asErrno(error.code);
          }
          return def;
        }
        return result;
      }
      EnvironmentWasiService2.create = create9;
    })(EnvironmentWasiService || (EnvironmentWasiService = {}));
    ((Clock2) => {
      function create9() {
        const thread_start = ral_default().clock.realtime();
        function now(id, _precision) {
          switch (id) {
            case Clockid.realtime:
              return ral_default().clock.realtime();
            case Clockid.monotonic:
              return ral_default().clock.monotonic();
            case Clockid.process_cputime_id:
            case Clockid.thread_cputime_id:
              return ral_default().clock.monotonic() - thread_start;
            default:
              throw new WasiError(Errno.inval);
          }
        }
        return {
          now
        };
      }
      Clock2.create = create9;
    })(Clock || (Clock = {}));
    ((ClockWasiService2) => {
      function create9(clock) {
        const $clock = clock;
        const result = {
          clock_res_get: (memory, id, timestamp_ptr) => {
            const view = new DataView(memory);
            switch (id) {
              case Clockid.realtime:
              case Clockid.monotonic:
              case Clockid.process_cputime_id:
              case Clockid.thread_cputime_id:
                view.setBigUint64(timestamp_ptr, 1n, true);
                return Promise.resolve(Errno.success);
              default:
                view.setBigUint64(timestamp_ptr, 0n, true);
                return Promise.resolve(Errno.inval);
            }
          },
          clock_time_get: (memory, id, precision, timestamp_ptr) => {
            const time = $clock.now(id, precision);
            const view = new DataView(memory);
            view.setBigUint64(timestamp_ptr, time, true);
            return Promise.resolve(Errno.success);
          }
        };
        return result;
      }
      ClockWasiService2.create = create9;
    })(ClockWasiService || (ClockWasiService = {}));
    ((DeviceWasiService2) => {
      function create9(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options) {
        const $directoryEntries = /* @__PURE__ */ new Map();
        const $clock = clock;
        const $encoder = ral_default().TextEncoder.create(options?.encoding);
        const $decoder = ral_default().TextDecoder.create(options?.encoding);
        const $path = ral_default().path;
        const result = {
          fd_advise: async (_memory, fd11, offset, length, advise3) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_advise);
              await getDeviceDriver(fileDescriptor).fd_advise(fileDescriptor, offset, length, advise3);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_allocate: async (_memory, fd11, offset, len) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_allocate);
              await getDeviceDriver(fileDescriptor).fd_allocate(fileDescriptor, offset, len);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_close: async (_memory, fd11) => {
            const fileDescriptor = getFileDescriptor(fd11);
            try {
              await getDeviceDriver(fileDescriptor).fd_close(fileDescriptor);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            } finally {
              fileDescriptors.delete(fileDescriptor);
              if (fileDescriptor.dispose !== void 0) {
                await fileDescriptor.dispose();
              }
            }
          },
          fd_datasync: async (_memory, fd11) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_datasync);
              await getDeviceDriver(fileDescriptor).fd_datasync(fileDescriptor);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_fdstat_get: async (memory, fd11, fdstat_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              await getDeviceDriver(fileDescriptor).fd_fdstat_get(fileDescriptor, Fdstat.create(new DataView(memory), fdstat_ptr));
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_fdstat_set_flags: async (_memory, fd11, fdflags11) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_fdstat_set_flags);
              await getDeviceDriver(fileDescriptor).fd_fdstat_set_flags(fileDescriptor, fdflags11);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_filestat_get: async (memory, fd11, filestat_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_filestat_get);
              await getDeviceDriver(fileDescriptor).fd_filestat_get(fileDescriptor, Filestat.create(new DataView(memory), filestat_ptr));
              return Errno.success;
            } catch (error) {
              return handleError(error, Errno.perm);
            }
          },
          fd_filestat_set_size: async (_memory, fd11, size) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_filestat_set_size);
              await getDeviceDriver(fileDescriptor).fd_filestat_set_size(fileDescriptor, size);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_filestat_set_times: async (_memory, fd11, atim, mtim, fst_flags) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_filestat_set_times);
              await getDeviceDriver(fileDescriptor).fd_filestat_set_times(fileDescriptor, atim, mtim, fst_flags);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_pread: async (memory, fd11, iovs_ptr, iovs_len, offset, bytesRead_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_read | Rights.fd_seek);
              const view = new DataView(memory);
              const buffers = read_iovs(memory, iovs_ptr, iovs_len);
              const bytesRead = await getDeviceDriver(fileDescriptor).fd_pread(fileDescriptor, offset, buffers);
              view.setUint32(bytesRead_ptr, bytesRead, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_pwrite: async (memory, fd11, ciovs_ptr, ciovs_len, offset, bytesWritten_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_write | Rights.fd_seek);
              const view = new DataView(memory);
              const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
              const bytesWritten = await getDeviceDriver(fileDescriptor).fd_pwrite(fileDescriptor, offset, buffers);
              view.setUint32(bytesWritten_ptr, bytesWritten, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_read: async (memory, fd11, iovs_ptr, iovs_len, bytesRead_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_read);
              const view = new DataView(memory);
              const buffers = read_iovs(memory, iovs_ptr, iovs_len);
              const bytesRead = await getDeviceDriver(fileDescriptor).fd_read(fileDescriptor, buffers);
              view.setUint32(bytesRead_ptr, bytesRead, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_readdir: async (memory, fd11, buf_ptr, buf_len, cookie, buf_used_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_readdir);
              fileDescriptor.assertIsDirectory();
              const driver = getDeviceDriver(fileDescriptor);
              const view = new DataView(memory);
              if (cookie !== 0n && !$directoryEntries.has(fileDescriptor.fd)) {
                view.setUint32(buf_used_ptr, 0, true);
                return Errno.success;
              }
              if (cookie === 0n) {
                $directoryEntries.set(fileDescriptor.fd, await driver.fd_readdir(fileDescriptor));
              }
              const entries = $directoryEntries.get(fileDescriptor.fd);
              if (entries === void 0) {
                throw new WasiError(Errno.badmsg);
              }
              let i = Number(cookie);
              let ptr = buf_ptr;
              let spaceLeft = buf_len;
              for (; i < entries.length && spaceLeft >= Dirent.size; i++) {
                const entry = entries[i];
                const name = entry.d_name;
                const nameBytes = $encoder.encode(name);
                const dirent2 = Dirent.create(view, ptr);
                dirent2.d_next = BigInt(i + 1);
                dirent2.d_ino = entry.d_ino;
                dirent2.d_type = entry.d_type;
                dirent2.d_namlen = nameBytes.byteLength;
                spaceLeft -= Dirent.size;
                const spaceForName = Math.min(spaceLeft, nameBytes.byteLength);
                new Uint8Array(memory, ptr + Dirent.size, spaceForName).set(nameBytes.subarray(0, spaceForName));
                ptr += Dirent.size + spaceForName;
                spaceLeft -= spaceForName;
              }
              if (i === entries.length) {
                view.setUint32(buf_used_ptr, ptr - buf_ptr, true);
                $directoryEntries.delete(fileDescriptor.fd);
              } else {
                view.setUint32(buf_used_ptr, buf_len, true);
              }
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_seek: async (memory, fd11, offset, whence3, new_offset_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              if (whence3 === Whence.cur && offset === 0n && !fileDescriptor.containsBaseRights(Rights.fd_seek) && !fileDescriptor.containsBaseRights(Rights.fd_tell)) {
                throw new WasiError(Errno.perm);
              } else {
                fileDescriptor.assertBaseRights(Rights.fd_seek);
              }
              const view = new DataView(memory);
              const newOffset = await getDeviceDriver(fileDescriptor).fd_seek(fileDescriptor, offset, whence3);
              view.setBigUint64(new_offset_ptr, BigInt(newOffset), true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_renumber: (_memory, fd11, to) => {
            try {
              if (fd11 < fileDescriptors.firstRealFileDescriptor || to < fileDescriptors.firstRealFileDescriptor) {
                return Promise.resolve(Errno.notsup);
              }
              if (fileDescriptors.has(to)) {
                return Promise.resolve(Errno.badf);
              }
              const fileDescriptor = getFileDescriptor(fd11);
              const toFileDescriptor = fileDescriptor.with({ fd: to });
              fileDescriptors.delete(fileDescriptor);
              fileDescriptors.add(toFileDescriptor);
              return Promise.resolve(Errno.success);
            } catch (error) {
              return Promise.resolve(handleError(error));
            }
          },
          fd_sync: async (_memory, fd11) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_sync);
              await getDeviceDriver(fileDescriptor).fd_sync(fileDescriptor);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_tell: async (memory, fd11, offset_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_tell | Rights.fd_seek);
              const view = new DataView(memory);
              const offset = await getDeviceDriver(fileDescriptor).fd_tell(fileDescriptor);
              view.setBigUint64(offset_ptr, BigInt(offset), true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          fd_write: async (memory, fd11, ciovs_ptr, ciovs_len, bytesWritten_ptr) => {
            try {
              const fileDescriptor = getFileDescriptor(fd11);
              fileDescriptor.assertBaseRights(Rights.fd_write);
              const view = new DataView(memory);
              const buffers = read_ciovs(memory, ciovs_ptr, ciovs_len);
              const bytesWritten = await getDeviceDriver(fileDescriptor).fd_write(fileDescriptor, buffers);
              view.setUint32(bytesWritten_ptr, bytesWritten, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_create_directory: async (memory, fd11, path_ptr, path_len) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_create_directory);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_create_directory);
                fileDescriptor.assertIsDirectory();
              }
              await deviceDriver.path_create_directory(fileDescriptor, path);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_filestat_get: async (memory, fd11, flags, path_ptr, path_len, filestat_ptr) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_filestat_get);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_filestat_get);
                fileDescriptor.assertIsDirectory();
              }
              await deviceDriver.path_filestat_get(fileDescriptor, flags, path, Filestat.create(new DataView(memory), filestat_ptr));
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_filestat_set_times: async (memory, fd11, flags, path_ptr, path_len, atim, mtim, fst_flags) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_filestat_set_times);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_filestat_get);
                fileDescriptor.assertIsDirectory();
              }
              await deviceDriver.path_filestat_set_times(fileDescriptor, flags, path, atim, mtim, fst_flags);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_link: async (memory, old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
            try {
              const oldParentFileDescriptor = getFileDescriptor(old_fd);
              oldParentFileDescriptor.assertBaseRights(Rights.path_link_source);
              oldParentFileDescriptor.assertIsDirectory();
              const newParentFileDescriptor = getFileDescriptor(new_fd);
              newParentFileDescriptor.assertBaseRights(Rights.path_link_target);
              newParentFileDescriptor.assertIsDirectory();
              if (oldParentFileDescriptor.deviceId !== newParentFileDescriptor.deviceId) {
                return Errno.nosys;
              }
              const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
              const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
              if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor.deviceId !== newFileDescriptor.deviceId) {
                return Errno.nosys;
              }
              if (oldFileDescriptor !== oldParentFileDescriptor) {
                oldFileDescriptor.assertBaseRights(Rights.path_link_source);
                oldFileDescriptor.assertIsDirectory();
              }
              if (newFileDescriptor !== newParentFileDescriptor) {
                newFileDescriptor.assertBaseRights(Rights.path_link_target);
                newFileDescriptor.assertIsDirectory();
              }
              await oldDeviceDriver.path_link(oldFileDescriptor, old_flags, oldPath, newFileDescriptor, newPath);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_open: async (memory, fd11, dirflags, path_ptr, path_len, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fd_ptr) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_open);
              parentFileDescriptor.assertFdflags(fdflags11);
              parentFileDescriptor.assertOflags(oflags8);
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_open);
                fileDescriptor.assertFdflags(fdflags11);
                fileDescriptor.assertOflags(oflags8);
              }
              const result2 = await deviceDriver.path_open(fileDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fileDescriptors);
              fileDescriptors.add(result2);
              const view = new DataView(memory);
              view.setUint32(fd_ptr, result2.fd, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_readlink: async (memory, fd11, path_ptr, path_len, buf_ptr, buf_len, result_size_ptr) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_readlink);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_readlink);
                fileDescriptor.assertIsDirectory();
              }
              const target = $encoder.encode(await deviceDriver.path_readlink(fileDescriptor, path));
              if (target.byteLength > buf_len) {
                return Errno.inval;
              }
              new Uint8Array(memory, buf_ptr, buf_len).set(target);
              new DataView(memory).setUint32(result_size_ptr, target.byteLength, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_remove_directory: async (memory, fd11, path_ptr, path_len) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_remove_directory);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_remove_directory);
                fileDescriptor.assertIsDirectory();
              }
              await deviceDriver.path_remove_directory(fileDescriptor, path);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_rename: async (memory, old_fd, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) => {
            try {
              const oldParentFileDescriptor = getFileDescriptor(old_fd);
              oldParentFileDescriptor.assertBaseRights(Rights.path_rename_source);
              oldParentFileDescriptor.assertIsDirectory();
              const newParentFileDescriptor = getFileDescriptor(new_fd);
              newParentFileDescriptor.assertBaseRights(Rights.path_rename_target);
              newParentFileDescriptor.assertIsDirectory();
              const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(oldParentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
              const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(newParentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
              if (oldDeviceDriver !== newDeviceDriver) {
                return Errno.nosys;
              }
              if (oldFileDescriptor !== oldParentFileDescriptor) {
                oldFileDescriptor.assertBaseRights(Rights.path_rename_source);
                oldFileDescriptor.assertIsDirectory();
              }
              if (newFileDescriptor !== newParentFileDescriptor) {
                newFileDescriptor.assertBaseRights(Rights.path_rename_target);
                newFileDescriptor.assertIsDirectory();
              }
              await oldDeviceDriver.path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_symlink: async (memory, old_path_ptr, old_path_len, fd11, new_path_ptr, new_path_len) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_symlink);
              parentFileDescriptor.assertIsDirectory();
              const [oldDeviceDriver, oldFileDescriptor, oldPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, old_path_ptr, old_path_len)));
              const [newDeviceDriver, newFileDescriptor, newPath] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, new_path_ptr, new_path_len)));
              if (oldDeviceDriver !== newDeviceDriver || oldFileDescriptor !== newFileDescriptor) {
                return Errno.nosys;
              }
              if (oldFileDescriptor !== parentFileDescriptor) {
                oldFileDescriptor.assertBaseRights(Rights.path_symlink);
                oldFileDescriptor.assertIsDirectory();
              }
              await oldDeviceDriver.path_symlink(oldPath, oldFileDescriptor, newPath);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          path_unlink_file: async (memory, fd11, path_ptr, path_len) => {
            try {
              const parentFileDescriptor = getFileDescriptor(fd11);
              parentFileDescriptor.assertBaseRights(Rights.path_unlink_file);
              parentFileDescriptor.assertIsDirectory();
              const [deviceDriver, fileDescriptor, path] = getDeviceDriverWithPath(parentFileDescriptor, $decoder.decode(new Uint8Array(memory, path_ptr, path_len)));
              if (fileDescriptor !== parentFileDescriptor) {
                fileDescriptor.assertBaseRights(Rights.path_unlink_file);
                fileDescriptor.assertIsDirectory();
              }
              await deviceDriver.path_unlink_file(fileDescriptor, path);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          poll_oneoff: async (memory, input, output, subscriptions, result_size_ptr) => {
            try {
              const view = new DataView(memory);
              let { events, timeout } = await handleSubscriptions(view, input, subscriptions);
              if (timeout !== void 0 && timeout !== 0n) {
                await new Promise((resolve) => {
                  ral_default().timer.setTimeout(resolve, BigInts.asNumber(timeout / 1000000n));
                });
                events = (await handleSubscriptions(view, input, subscriptions)).events;
              }
              let event_offset = output;
              for (const item of events) {
                const event2 = Event.create(view, event_offset);
                event2.userdata = item.userdata;
                event2.type = item.type;
                event2.error = item.error;
                event2.fd_readwrite.nbytes = item.fd_readwrite.nbytes;
                event2.fd_readwrite.flags = item.fd_readwrite.flags;
                event_offset += Event.size;
              }
              view.setUint32(result_size_ptr, events.length, true);
              return Errno.success;
            } catch (error) {
              return handleError(error);
            }
          },
          proc_exit: async (_memory, _rval) => {
            return Promise.resolve(Errno.success);
          },
          sched_yield: () => {
            return Promise.resolve(Errno.success);
          },
          random_get: (memory, buf, buf_len) => {
            const random = ral_default().crypto.randomGet(buf_len);
            new Uint8Array(memory, buf, buf_len).set(random);
            return Promise.resolve(Errno.success);
          },
          sock_accept: (_memory, _fd, _flags, _result_fd_ptr) => {
            return Promise.resolve(Errno.nosys);
          },
          sock_recv: (_memory, _fd, _ri_data_ptr, _ri_data_len, _ri_flags, _ro_datalen_ptr, _roflags_ptr) => {
            return Promise.resolve(Errno.nosys);
          },
          sock_send: (_memory, _fd, _si_data_ptr, _si_data_len, _si_flags, _si_datalen_ptr) => {
            return Promise.resolve(Errno.nosys);
          },
          sock_shutdown: (_memory, _fd, _sdflags) => {
            return Promise.resolve(Errno.nosys);
          },
          thread_exit: async (_memory, _tid) => {
            return Promise.resolve(Errno.success);
          },
          "thread-spawn": async (_memory, _start_args_ptr) => {
            return Promise.resolve(Errno.nosys);
          }
        };
        async function handleSubscriptions(memory, input, subscriptions) {
          let subscription_offset = input;
          const events = [];
          let timeout;
          for (let i = 0; i < subscriptions; i++) {
            const subscription2 = Subscription.create(memory, subscription_offset);
            const u = subscription2.u;
            switch (u.type) {
              case Eventtype.clock:
                const clockResult = handleClockSubscription(subscription2);
                timeout = clockResult.timeout;
                events.push(clockResult.event);
                break;
              case Eventtype.fd_read:
                const readEvent = await handleReadSubscription(subscription2);
                events.push(readEvent);
                break;
              case Eventtype.fd_write:
                const writeEvent = handleWriteSubscription(subscription2);
                events.push(writeEvent);
                break;
            }
            subscription_offset += Subscription.size;
          }
          return { events, timeout };
        }
        function handleClockSubscription(subscription2) {
          const result2 = {
            userdata: subscription2.userdata,
            type: Eventtype.clock,
            error: Errno.success,
            fd_readwrite: {
              nbytes: 0n,
              flags: 0
            }
          };
          const clock2 = subscription2.u.clock;
          let timeout;
          if ((clock2.flags & Subclockflags.subscription_clock_abstime) !== 0) {
            const time = $clock.now(Clockid.realtime, 0n);
            timeout = BigInt(Math.max(0, BigInts.asNumber(time - clock2.timeout)));
          } else {
            timeout = clock2.timeout;
          }
          return { event: result2, timeout };
        }
        async function handleReadSubscription(subscription2) {
          const fd11 = subscription2.u.fd_read.file_descriptor;
          try {
            const fileDescriptor = getFileDescriptor(fd11);
            if (!fileDescriptor.containsBaseRights(Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(Rights.fd_read)) {
              throw new WasiError(Errno.perm);
            }
            const available = await getDeviceDriver(fileDescriptor).fd_bytesAvailable(fileDescriptor);
            return {
              userdata: subscription2.userdata,
              type: Eventtype.fd_read,
              error: Errno.success,
              fd_readwrite: {
                nbytes: available,
                flags: 0
              }
            };
          } catch (error) {
            return {
              userdata: subscription2.userdata,
              type: Eventtype.fd_read,
              error: handleError(error),
              fd_readwrite: {
                nbytes: 0n,
                flags: 0
              }
            };
          }
        }
        function handleWriteSubscription(subscription2) {
          const fd11 = subscription2.u.fd_write.file_descriptor;
          try {
            const fileDescriptor = getFileDescriptor(fd11);
            if (!fileDescriptor.containsBaseRights(Rights.poll_fd_readwrite) && !fileDescriptor.containsBaseRights(Rights.fd_write)) {
              throw new WasiError(Errno.perm);
            }
            return {
              userdata: subscription2.userdata,
              type: Eventtype.fd_write,
              error: Errno.success,
              fd_readwrite: {
                nbytes: 0n,
                flags: 0
              }
            };
          } catch (error) {
            return {
              userdata: subscription2.userdata,
              type: Eventtype.fd_write,
              error: handleError(error),
              fd_readwrite: {
                nbytes: 0n,
                flags: 0
              }
            };
          }
        }
        function handleError(error, def = Errno.badf) {
          if (error instanceof WasiError) {
            return error.errno;
          } else if (error instanceof vscode.FileSystemError) {
            return code2Wasi.asErrno(error.code);
          }
          return def;
        }
        function read_ciovs(memory, iovs, iovsLen) {
          const view = new DataView(memory);
          const buffers = [];
          let ptr = iovs;
          for (let i = 0; i < iovsLen; i++) {
            const vec = Ciovec.create(view, ptr);
            const copy = new Uint8Array(vec.buf_len);
            copy.set(new Uint8Array(memory, vec.buf, vec.buf_len));
            buffers.push(copy);
            ptr += Ciovec.size;
          }
          return buffers;
        }
        function read_iovs(memory, iovs, iovsLen) {
          const view = new DataView(memory);
          const buffers = [];
          let ptr = iovs;
          for (let i = 0; i < iovsLen; i++) {
            const vec = Iovec.create(view, ptr);
            buffers.push(new Uint8Array(memory, vec.buf, vec.buf_len));
            ptr += Iovec.size;
          }
          return buffers;
        }
        function getDeviceDriver(fileDescriptor) {
          return deviceDrivers.get(fileDescriptor.deviceId);
        }
        function getDeviceDriverWithPath(fileDescriptor, path) {
          const result2 = deviceDrivers.get(fileDescriptor.deviceId);
          if (!$path.isAbsolute(path) && virtualRootFileSystem !== void 0 && virtualRootFileSystem !== result2 && FileSystemDeviceDriver.is(result2)) {
            path = $path.normalize(path);
            if (path.startsWith("..")) {
              const virtualPath = virtualRootFileSystem.makeVirtualPath(result2, path);
              if (virtualPath === void 0) {
                throw new WasiError(Errno.noent);
              }
              const rootDescriptor = fileDescriptors.getRoot(virtualRootFileSystem);
              if (rootDescriptor === void 0) {
                throw new WasiError(Errno.noent);
              }
              return [virtualRootFileSystem, rootDescriptor, virtualPath];
            }
          }
          return [result2, fileDescriptor, path];
        }
        function getFileDescriptor(fd11) {
          const result2 = fileDescriptors.get(fd11);
          if (result2 === void 0) {
            throw new WasiError(Errno.badf);
          }
          return result2;
        }
        return result;
      }
      DeviceWasiService2.create = create9;
    })(DeviceWasiService || (DeviceWasiService = {}));
    ((FileSystemService2) => {
      function create9(deviceDrivers, fileDescriptors, virtualRootFileSystem, preOpens, options) {
        const clock = Clock.create();
        return Object.assign(
          {},
          EnvironmentWasiService.create(fileDescriptors, "virtualRootFileSystem", preOpens.entries(), {}),
          DeviceWasiService.create(deviceDrivers, fileDescriptors, clock, virtualRootFileSystem, options)
        );
      }
      FileSystemService2.create = create9;
    })(FileSystemService || (FileSystemService = {}));
    NoSysWasiService = {
      args_sizes_get: () => {
        throw new WasiError(Errno.nosys);
      },
      args_get: () => {
        throw new WasiError(Errno.nosys);
      },
      environ_sizes_get: () => {
        throw new WasiError(Errno.nosys);
      },
      environ_get: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_prestat_get: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_prestat_dir_name: () => {
        throw new WasiError(Errno.nosys);
      },
      clock_res_get: () => {
        throw new WasiError(Errno.nosys);
      },
      clock_time_get: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_advise: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_allocate: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_close: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_datasync: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_fdstat_get: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_fdstat_set_flags: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_get: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_set_size: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_filestat_set_times: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_pread: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_pwrite: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_read: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_readdir: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_seek: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_renumber: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_sync: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_tell: () => {
        throw new WasiError(Errno.nosys);
      },
      fd_write: () => {
        throw new WasiError(Errno.nosys);
      },
      path_create_directory: () => {
        throw new WasiError(Errno.nosys);
      },
      path_filestat_get: () => {
        throw new WasiError(Errno.nosys);
      },
      path_filestat_set_times: () => {
        throw new WasiError(Errno.nosys);
      },
      path_link: () => {
        throw new WasiError(Errno.nosys);
      },
      path_open: () => {
        throw new WasiError(Errno.nosys);
      },
      path_readlink: () => {
        throw new WasiError(Errno.nosys);
      },
      path_remove_directory: () => {
        throw new WasiError(Errno.nosys);
      },
      path_rename: () => {
        throw new WasiError(Errno.nosys);
      },
      path_symlink: () => {
        throw new WasiError(Errno.nosys);
      },
      path_unlink_file: () => {
        throw new WasiError(Errno.nosys);
      },
      poll_oneoff: () => {
        throw new WasiError(Errno.nosys);
      },
      sched_yield: () => {
        throw new WasiError(Errno.nosys);
      },
      random_get: () => {
        throw new WasiError(Errno.nosys);
      },
      sock_accept: () => {
        throw new WasiError(Errno.nosys);
      },
      sock_shutdown: () => {
        throw new WasiError(Errno.nosys);
      },
      proc_exit: () => {
        throw new WasiError(Errno.nosys);
      },
      thread_exit: () => {
        throw new WasiError(Errno.nosys);
      },
      "thread-spawn": () => {
        throw new WasiError(Errno.nosys);
      }
    };
  }
});

// src/common/fileDescriptor.ts
var BaseFileDescriptor, FileDescriptors;
var init_fileDescriptor = __esm({
  "src/common/fileDescriptor.ts"() {
    "use strict";
    init_define_process();
    init_wasi();
    BaseFileDescriptor = class {
      constructor(deviceId, fd11, fileType, rights_base, rights_inheriting, fdflags11, inode6) {
        __publicField(this, "deviceId");
        __publicField(this, "fd");
        __publicField(this, "fileType");
        __publicField(this, "rights_base");
        __publicField(this, "rights_inheriting");
        __publicField(this, "fdflags");
        __publicField(this, "inode");
        this.deviceId = deviceId;
        this.fd = fd11;
        this.fileType = fileType;
        this.rights_base = rights_base;
        this.rights_inheriting = rights_inheriting;
        this.fdflags = fdflags11;
        this.inode = inode6;
      }
      containsBaseRights(rights12) {
        return (this.rights_base & rights12) === rights12;
      }
      assertRights(rights12) {
        if (((this.rights_base | this.rights_inheriting) & rights12) === rights12) {
          return;
        }
        throw new WasiError(Errno.perm);
      }
      assertBaseRights(rights12) {
        if ((this.rights_base & rights12) === rights12) {
          return;
        }
        throw new WasiError(Errno.perm);
      }
      assertInheritingRights(rights12) {
        if ((this.rights_inheriting & rights12) === rights12) {
          return;
        }
        throw new WasiError(Errno.perm);
      }
      assertFdflags(fdflags11) {
        if (!Rights.supportFdflags(this.rights_base, fdflags11)) {
          throw new WasiError(Errno.perm);
        }
      }
      assertOflags(oflags8) {
        if (!Rights.supportOflags(this.rights_base, oflags8)) {
          throw new WasiError(Errno.perm);
        }
      }
      assertIsDirectory() {
        if (this.fileType !== Filetype.directory) {
          throw new WasiError(Errno.notdir);
        }
      }
    };
    FileDescriptors = class {
      constructor() {
        __publicField(this, "descriptors", /* @__PURE__ */ new Map());
        __publicField(this, "rootDescriptors", /* @__PURE__ */ new Map());
        __publicField(this, "mode", "init");
        __publicField(this, "counter", 0);
        __publicField(this, "firstReal", 3);
      }
      get firstRealFileDescriptor() {
        return this.firstReal;
      }
      next() {
        if (this.mode === "init") {
          throw new WasiError(Errno.inval);
        }
        return this.counter++;
      }
      switchToRunning(start) {
        if (this.mode === "running") {
          throw new WasiError(Errno.inval);
        }
        this.mode = "running";
        this.counter = start;
        this.firstReal = start;
      }
      add(descriptor) {
        this.descriptors.set(descriptor.fd, descriptor);
      }
      get(fd11) {
        const descriptor = this.descriptors.get(fd11);
        if (!descriptor) {
          throw new WasiError(Errno.badf);
        }
        return descriptor;
      }
      has(fd11) {
        return this.descriptors.has(fd11);
      }
      delete(descriptor) {
        return this.descriptors.delete(descriptor.fd);
      }
      setRoot(driver, descriptor) {
        this.rootDescriptors.set(driver.id, descriptor);
      }
      getRoot(driver) {
        return this.rootDescriptors.get(driver.id);
      }
      entries() {
        return this.descriptors.entries();
      }
      keys() {
        return this.descriptors.keys();
      }
      values() {
        return this.descriptors.values();
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
  }
});

// src/common/preview1/consoleDriver.ts
function create(deviceId) {
  let inodeCounter = 0n;
  const decoder2 = ral_default().TextDecoder.create();
  function createConsoleFileDescriptor(fd11) {
    return new ConsoleFileDescriptor(deviceId, fd11, ConsoleBaseRights, ConsoleInheritingRights, 0, inodeCounter++);
  }
  const deviceDriver = {
    kind: "character" /* character */,
    id: deviceId,
    uri,
    createStdioFileDescriptor(fd11) {
      return createConsoleFileDescriptor(fd11);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = Filetype.character_device;
      result.nlink = 0n;
      result.size = 101n;
      const now = BigInt(Date.now());
      result.atim = now;
      result.ctim = now;
      result.mtim = now;
      return Promise.resolve();
    },
    fd_write(_fileDescriptor, buffers) {
      let buffer;
      if (buffers.length === 1) {
        buffer = buffers[0];
      } else {
        const byteLength = buffers.reduce((prev, current) => prev + current.length, 0);
        buffer = new Uint8Array(byteLength);
        let offset = 0;
        for (const item of buffers) {
          buffer.set(item, offset);
          offset = item.byteLength;
        }
      }
      ral_default().console.log(decoder2.decode(buffer));
      return Promise.resolve(buffer.byteLength);
    }
  };
  return Object.assign({}, NoSysDeviceDriver, deviceDriver);
}
var import_vscode, ConsoleBaseRights, ConsoleInheritingRights, ConsoleFileDescriptor, uri;
var init_consoleDriver = __esm({
  "src/common/preview1/consoleDriver.ts"() {
    "use strict";
    init_define_process();
    init_wasi();
    init_deviceDriver();
    init_fileDescriptor();
    init_ral();
    import_vscode = require("vscode");
    ConsoleBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
    ConsoleInheritingRights = 0n;
    ConsoleFileDescriptor = class _ConsoleFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
        super(deviceId, fd11, Filetype.character_device, rights_base, rights_inheriting, fdflags11, inode6);
      }
      with(change) {
        return new _ConsoleFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
      }
    };
    uri = import_vscode.Uri.from({ scheme: "wasi-console", authority: "f36f1dd6-913a-417f-a53c-360730fde485" });
  }
});

// src/common/linkedMap.ts
var Touch, _a, LinkedMap, LRUCache;
var init_linkedMap = __esm({
  "src/common/linkedMap.ts"() {
    "use strict";
    init_define_process();
    ((Touch2) => {
      Touch2.None = 0;
      Touch2.First = 1;
      Touch2.AsOld = Touch2.First;
      Touch2.Last = 2;
      Touch2.AsNew = Touch2.Last;
    })(Touch || (Touch = {}));
    LinkedMap = class {
      constructor() {
        __publicField(this, _a, "LinkedMap");
        __publicField(this, "_map");
        __publicField(this, "_head");
        __publicField(this, "_tail");
        __publicField(this, "_size");
        __publicField(this, "_state");
        this._map = /* @__PURE__ */ new Map();
        this._head = void 0;
        this._tail = void 0;
        this._size = 0;
        this._state = 0;
      }
      clear() {
        this._map.clear();
        this._head = void 0;
        this._tail = void 0;
        this._size = 0;
        this._state++;
      }
      isEmpty() {
        return !this._head && !this._tail;
      }
      get size() {
        return this._size;
      }
      get first() {
        return this._head?.value;
      }
      get last() {
        return this._tail?.value;
      }
      has(key) {
        return this._map.has(key);
      }
      get(key, touch = Touch.None) {
        const item = this._map.get(key);
        if (!item) {
          return void 0;
        }
        if (touch !== Touch.None) {
          this.touch(item, touch);
        }
        return item.value;
      }
      set(key, value, touch = Touch.None) {
        let item = this._map.get(key);
        if (item) {
          item.value = value;
          if (touch !== Touch.None) {
            this.touch(item, touch);
          }
        } else {
          item = { key, value, next: void 0, previous: void 0 };
          switch (touch) {
            case Touch.None:
              this.addItemLast(item);
              break;
            case Touch.First:
              this.addItemFirst(item);
              break;
            case Touch.Last:
              this.addItemLast(item);
              break;
            default:
              this.addItemLast(item);
              break;
          }
          this._map.set(key, item);
          this._size++;
        }
        return this;
      }
      delete(key) {
        return !!this.remove(key);
      }
      remove(key) {
        const item = this._map.get(key);
        if (!item) {
          return void 0;
        }
        this._map.delete(key);
        this.removeItem(item);
        this._size--;
        return item.value;
      }
      shift() {
        if (!this._head && !this._tail) {
          return void 0;
        }
        if (!this._head || !this._tail) {
          throw new Error("Invalid list");
        }
        const item = this._head;
        this._map.delete(item.key);
        this.removeItem(item);
        this._size--;
        return item.value;
      }
      forEach(callbackfn, thisArg) {
        const state = this._state;
        let current = this._head;
        while (current) {
          if (thisArg) {
            callbackfn.bind(thisArg)(current.value, current.key, this);
          } else {
            callbackfn(current.value, current.key, this);
          }
          if (this._state !== state) {
            throw new Error(`LinkedMap got modified during iteration.`);
          }
          current = current.next;
        }
      }
      keys() {
        const state = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: current.key, done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      values() {
        const state = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: current.value, done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      entries() {
        const state = this._state;
        let current = this._head;
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (this._state !== state) {
              throw new Error(`LinkedMap got modified during iteration.`);
            }
            if (current) {
              const result = { value: [current.key, current.value], done: false };
              current = current.next;
              return result;
            } else {
              return { value: void 0, done: true };
            }
          }
        };
        return iterator;
      }
      [(_a = Symbol.toStringTag, Symbol.iterator)]() {
        return this.entries();
      }
      trimOld(newSize) {
        if (newSize >= this.size) {
          return;
        }
        if (newSize === 0) {
          this.clear();
          return;
        }
        let current = this._head;
        let currentSize = this.size;
        while (current && currentSize > newSize) {
          this._map.delete(current.key);
          current = current.next;
          currentSize--;
        }
        this._head = current;
        this._size = currentSize;
        if (current) {
          current.previous = void 0;
        }
        this._state++;
      }
      addItemFirst(item) {
        if (!this._head && !this._tail) {
          this._tail = item;
        } else if (!this._head) {
          throw new Error("Invalid list");
        } else {
          item.next = this._head;
          this._head.previous = item;
        }
        this._head = item;
        this._state++;
      }
      addItemLast(item) {
        if (!this._head && !this._tail) {
          this._head = item;
        } else if (!this._tail) {
          throw new Error("Invalid list");
        } else {
          item.previous = this._tail;
          this._tail.next = item;
        }
        this._tail = item;
        this._state++;
      }
      removeItem(item) {
        if (item === this._head && item === this._tail) {
          this._head = void 0;
          this._tail = void 0;
        } else if (item === this._head) {
          if (!item.next) {
            throw new Error("Invalid list");
          }
          item.next.previous = void 0;
          this._head = item.next;
        } else if (item === this._tail) {
          if (!item.previous) {
            throw new Error("Invalid list");
          }
          item.previous.next = void 0;
          this._tail = item.previous;
        } else {
          const next = item.next;
          const previous = item.previous;
          if (!next || !previous) {
            throw new Error("Invalid list");
          }
          next.previous = previous;
          previous.next = next;
        }
        item.next = void 0;
        item.previous = void 0;
        this._state++;
      }
      touch(item, touch) {
        if (!this._head || !this._tail) {
          throw new Error("Invalid list");
        }
        if (touch !== Touch.First && touch !== Touch.Last) {
          return;
        }
        if (touch === Touch.First) {
          if (item === this._head) {
            return;
          }
          const next = item.next;
          const previous = item.previous;
          if (item === this._tail) {
            previous.next = void 0;
            this._tail = previous;
          } else {
            next.previous = previous;
            previous.next = next;
          }
          item.previous = void 0;
          item.next = this._head;
          this._head.previous = item;
          this._head = item;
          this._state++;
        } else if (touch === Touch.Last) {
          if (item === this._tail) {
            return;
          }
          const next = item.next;
          const previous = item.previous;
          if (item === this._head) {
            next.previous = void 0;
            this._head = next;
          } else {
            next.previous = previous;
            previous.next = next;
          }
          item.next = void 0;
          item.previous = this._tail;
          this._tail.next = item;
          this._tail = item;
          this._state++;
        }
      }
      toJSON() {
        const data = [];
        this.forEach((value, key) => {
          data.push([key, value]);
        });
        return data;
      }
      fromJSON(data) {
        this.clear();
        for (const [key, value] of data) {
          this.set(key, value);
        }
      }
    };
    LRUCache = class extends LinkedMap {
      constructor(limit, ratio = 1) {
        super();
        __publicField(this, "_limit");
        __publicField(this, "_ratio");
        this._limit = limit;
        this._ratio = Math.min(Math.max(0, ratio), 1);
      }
      get limit() {
        return this._limit;
      }
      set limit(limit) {
        this._limit = limit;
        this.checkTrim();
      }
      get ratio() {
        return this._ratio;
      }
      set ratio(ratio) {
        this._ratio = Math.min(Math.max(0, ratio), 1);
        this.checkTrim();
      }
      get(key, touch = Touch.AsNew) {
        return super.get(key, touch);
      }
      peek(key) {
        return super.get(key, Touch.None);
      }
      set(key, value) {
        super.set(key, value, Touch.Last);
        this.checkTrim();
        return this;
      }
      checkTrim() {
        if (this.size > this._limit) {
          this.trimOld(Math.round(this._limit * this._ratio));
        }
      }
    };
  }
});

// src/common/vscodeFileSystemDriver.ts
function getDirectoryBaseRights(readOnly = false) {
  return readOnly ? _DirectoryBaseRightsReadonly : _DirectoryBaseRights;
}
function getFileBaseRights(readOnly = false) {
  return readOnly ? _FileBaseRightsReadOnly : _FileBaseRights;
}
function getDirectoryInheritingRights(readOnly = false) {
  return readOnly ? _DirectoryInheritingRightsReadonly : _DirectoryInheritingRights;
}
function getFileInheritingRights(readOnly = false) {
  return readOnly ? _FileInheritingRightsReadonly : _FileInheritingRights;
}
function create2(deviceId, baseUri, readOnly = false) {
  const vscode_fs = import_vscode2.workspace.fs;
  const fs = new FileSystem(baseUri);
  function createFileDescriptor(parentDescriptor, fd11, rights_base, fdflags11, path) {
    const parentNode = fs.getNode(parentDescriptor.inode, 1 /* Directory */);
    return new FileFileDescriptor(deviceId, fd11, rights_base, fdflags11, fs.getOrCreateNode(parentNode, path, 0 /* File */, true).inode);
  }
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function createDirectoryDescriptor(parentDescriptor, fd11, rights_base, rights_inheriting, fdflags11, path) {
    const parentNode = fs.getNode(parentDescriptor.inode, 1 /* Directory */);
    return new DirectoryFileDescriptor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, fs.getOrCreateNode(parentNode, path, 1 /* Directory */, true).inode);
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryFileDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function createRootFileDescriptor(fd11) {
    return new DirectoryFileDescriptor(deviceId, fd11, getDirectoryBaseRights(readOnly), getDirectoryInheritingRights(readOnly), 0, fs.getRoot().inode);
  }
  async function doGetFiletype(fileDescriptor, path) {
    const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
    try {
      const stat = await vscode_fs.stat(fs.getUri(inode6, path));
      return code2Wasi.asFileType(stat.type);
    } catch {
      return void 0;
    }
  }
  function assignStat(result, inode6, vStat) {
    result.dev = deviceId;
    result.ino = inode6;
    result.filetype = code2Wasi.asFileType(vStat.type);
    result.nlink = 1n;
    result.size = BigInt(vStat.size);
    result.atim = timeInNanoseconds2(vStat.mtime);
    result.ctim = timeInNanoseconds2(vStat.ctime);
    result.mtim = timeInNanoseconds2(vStat.mtime);
  }
  function timeInNanoseconds2(timeInMilliseconds) {
    return BigInt(timeInMilliseconds) * 1000000n;
  }
  function read(content, offset, buffers) {
    let totalBytesRead = 0;
    for (const buffer of buffers) {
      const toRead = Math.min(buffer.length, content.byteLength - offset);
      buffer.set(content.subarray(offset, offset + toRead));
      totalBytesRead += toRead;
      if (toRead < buffer.length) {
        break;
      }
      offset += toRead;
    }
    return totalBytesRead;
  }
  function write(content, offset, buffers) {
    let bytesToWrite = 0;
    for (const bytes of buffers) {
      bytesToWrite += bytes.byteLength;
    }
    if (offset + bytesToWrite > content.byteLength) {
      const newContent = new Uint8Array(offset + bytesToWrite);
      newContent.set(content);
      content = newContent;
    }
    for (const bytes of buffers) {
      content.set(bytes, offset);
      offset += bytes.length;
    }
    return [content, bytesToWrite];
  }
  async function createOrTruncate(fileDescriptor) {
    const content = new Uint8Array(0);
    const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
    fileDescriptor.cursor = 0;
    return writeContent(inode6, content);
  }
  async function writeContent(node, content) {
    const toWrite = content ?? await fs.getContent(node, vscode_fs);
    await vscode_fs.writeFile(fs.getUri(node), toWrite);
    if (content !== void 0) {
      fs.setContent(node, content);
    }
  }
  const $this = {
    kind: "fileSystem" /* fileSystem */,
    uri: baseUri,
    id: deviceId,
    joinPath(...pathSegments) {
      return import_vscode2.Uri.joinPath(baseUri, ...pathSegments);
    },
    createStdioFileDescriptor(dirflags = Lookupflags.none, path, _oflags = Oflags.none, _fs_rights_base, fdflags11 = Fdflags.none, fd11) {
      if (path.length === 0) {
        throw new WasiError(Errno.inval);
      }
      const fs_rights_base = _fs_rights_base ?? fd11 === 0 ? StdInFileRights : StdoutFileRights;
      const oflags8 = _oflags ?? fd11 === 0 ? Oflags.none : Oflags.creat | Oflags.trunc;
      const parentDescriptor = createRootFileDescriptor(999999);
      return $this.path_open(parentDescriptor, dirflags, path, oflags8, fs_rights_base, getFileInheritingRights(readOnly), fdflags11, { next: () => fd11 });
    },
    fd_create_prestat_fd(fd11) {
      return Promise.resolve(createRootFileDescriptor(fd11));
    },
    fd_advise(_fileDescriptor, _offset, _length, _advise) {
      return Promise.resolve();
    },
    async fd_allocate(fileDescriptor, _offset, _len) {
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      const len = BigInts.asNumber(_len);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(inode6, vscode_fs);
      if (offset > content.byteLength) {
        throw new WasiError(Errno.inval);
      }
      const newContent = new Uint8Array(content.byteLength + len);
      newContent.set(content.subarray(0, offset), 0);
      newContent.set(content.subarray(offset), offset + len);
      return writeContent(inode6, newContent);
    },
    fd_close(fileDescriptor) {
      fs.closeNode(fileDescriptor.inode);
      return Promise.resolve();
    },
    fd_datasync(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      const node = fs.getNode(fileDescriptor.inode, 0 /* File */);
      return writeContent(node);
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_fdstat_set_flags(fileDescriptor, fdflags11) {
      fileDescriptor.fdflags = fdflags11;
      return Promise.resolve();
    },
    async fd_filestat_get(fileDescriptor, result) {
      if (fs.isNodeDeleted(fileDescriptor.inode)) {
        assignStat(result, fileDescriptor.inode, fs.getStat(fileDescriptor.inode));
        return;
      }
      const inode6 = fs.getNode(fileDescriptor.inode);
      const vStat = await vscode_fs.stat(fs.getUri(inode6));
      assignStat(result, inode6.inode, vStat);
    },
    async fd_filestat_set_size(fileDescriptor, _size) {
      assertFileDescriptor(fileDescriptor);
      const size = BigInts.asNumber(_size);
      const node = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(node, vscode_fs);
      if (content.byteLength === size) {
        return;
      } else if (content.byteLength < size) {
        const newContent = new Uint8Array(size);
        newContent.set(content);
        await writeContent(node, newContent);
      } else if (content.byteLength > size) {
        const newContent = new Uint8Array(size);
        newContent.set(content.subarray(0, size));
        await writeContent(node, newContent);
      }
    },
    fd_filestat_set_times(_fileDescriptor, _atim, _mtim, _fst_flags) {
      throw new WasiError(Errno.nosys);
    },
    async fd_pread(fileDescriptor, _offset, buffers) {
      const offset = BigInts.asNumber(_offset);
      const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
      return read(content, offset, buffers);
    },
    async fd_pwrite(fileDescriptor, _offset, buffers) {
      const offset = BigInts.asNumber(_offset);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const [newContent, bytesWritten] = write(await fs.getContent(inode6, vscode_fs), offset, buffers);
      await writeContent(inode6, newContent);
      return bytesWritten;
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
      const offset = fileDescriptor.cursor;
      const totalBytesRead = read(content, offset, buffers);
      fileDescriptor.cursor = fileDescriptor.cursor + totalBytesRead;
      return totalBytesRead;
    },
    async fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const directoryNode = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const entries = await vscode_fs.readDirectory(fs.getUri(directoryNode));
      const result = [];
      for (const entry of entries) {
        const name = entry[0];
        const filetype5 = code2Wasi.asFileType(entry[1]);
        const nodeKind = filetype5 === Filetype.directory ? 1 /* Directory */ : 0 /* File */;
        result.push({ d_ino: fs.getOrCreateNode(directoryNode, name, nodeKind, false).inode, d_type: filetype5, d_name: name });
      }
      return result;
    },
    async fd_seek(fileDescriptor, _offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const content = await fs.getContent(fs.getNode(fileDescriptor.inode, 0 /* File */), vscode_fs);
          fileDescriptor.cursor = Math.max(0, content.byteLength - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    async fd_sync(fileDescriptor) {
      return writeContent(fs.getNode(fileDescriptor.inode, 0 /* File */));
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInt(fileDescriptor.cursor));
    },
    async fd_write(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const content = await fs.getContent(inode6, vscode_fs);
      if (Fdflags.appendOn(fileDescriptor.fdflags)) {
        fileDescriptor.cursor = content.byteLength;
      }
      const [newContent, bytesWritten] = write(content, fileDescriptor.cursor, buffers);
      await writeContent(inode6, newContent);
      fileDescriptor.cursor = fileDescriptor.cursor + bytesWritten;
      return bytesWritten;
    },
    async path_create_directory(fileDescriptor, path) {
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      await vscode_fs.createDirectory(fs.getUri(inode6, path));
    },
    async path_filestat_get(fileDescriptor, _flags, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const vStat = await vscode_fs.stat(fs.getUri(inode6, path));
      assignStat(result, fs.getOrCreateNode(inode6, path, vStat.type === import_vscode2.FileType.Directory ? 1 /* Directory */ : 0 /* File */, false).inode, vStat);
    },
    path_filestat_set_times(_fileDescriptor, _flags, _path, _atim, _mtim, _fst_flags) {
      throw new WasiError(Errno.nosys);
    },
    path_link(_oldFileDescriptor, _old_flags, _old_path, _newFileDescriptor, _new_path) {
      throw new WasiError(Errno.nosys);
    },
    async path_open(parentDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(parentDescriptor);
      parentDescriptor.assertRights(fs_rights_base);
      parentDescriptor.assertInheritingRights(fs_rights_inheriting);
      let filetype5 = await doGetFiletype(parentDescriptor, path);
      const entryExists = filetype5 !== void 0;
      if (entryExists) {
        if (Oflags.exclOn(oflags8)) {
          throw new WasiError(Errno.exist);
        } else if (Oflags.directoryOn(oflags8) && filetype5 !== Filetype.directory) {
          throw new WasiError(Errno.notdir);
        }
      } else {
        if (Oflags.creatOff(oflags8)) {
          throw new WasiError(Errno.noent);
        }
      }
      let createFile = false;
      if (Oflags.creatOn(oflags8) && !entryExists) {
        parentDescriptor.assertIsDirectory();
        const dirname2 = ral_default().path.dirname(path);
        if (dirname2 !== ".") {
          const dirFiletype = await doGetFiletype(parentDescriptor, dirname2);
          if (dirFiletype === void 0 || dirFiletype !== Filetype.directory) {
            throw new WasiError(Errno.noent);
          }
        }
        filetype5 = Filetype.regular_file;
        createFile = true;
      } else {
        if (filetype5 === void 0) {
          throw new WasiError(Errno.noent);
        }
      }
      if (filetype5 !== Filetype.regular_file && filetype5 !== Filetype.directory) {
        throw new WasiError(Errno.badf);
      }
      const result = filetype5 === Filetype.regular_file ? createFileDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childFileRights(fs_rights_base), fdflags11, path) : createDirectoryDescriptor(parentDescriptor, fdProvider.next(), parentDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | getDirectoryInheritingRights(readOnly), fdflags11, path);
      if (result instanceof FileFileDescriptor && (createFile || Oflags.truncOn(oflags8))) {
        await createOrTruncate(result);
      }
      return result;
    },
    path_readlink(_fileDescriptor, _path) {
      throw new WasiError(Errno.nolink);
    },
    async path_remove_directory(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const targetNode = fs.getNodeByPath(inode6, path, 1 /* Directory */);
      let filestat10;
      if (targetNode !== void 0 && targetNode.refs > 0) {
        try {
          filestat10 = await vscode_fs.stat(fs.getUri(targetNode));
        } catch {
          filestat10 = { type: import_vscode2.FileType.Directory, ctime: Date.now(), mtime: Date.now(), size: 0 };
        }
      }
      await vscode_fs.delete(fs.getUri(inode6, path), { recursive: false, useTrash: ral_default().workbench.hasTrash });
      if (targetNode !== void 0) {
        if (filestat10 !== void 0) {
          fs.deleteNode(targetNode, filestat10);
        } else {
          fs.deleteNode(targetNode);
        }
      }
    },
    async path_rename(oldFileDescriptor, oldPath, newFileDescriptor, newPath) {
      assertDirectoryDescriptor(oldFileDescriptor);
      assertDirectoryDescriptor(newFileDescriptor);
      const newParentNode = fs.getNode(newFileDescriptor.inode, 1 /* Directory */);
      if (fs.existsNode(newParentNode, newPath)) {
        throw new WasiError(Errno.exist);
      }
      const oldParentNode = fs.getNode(oldFileDescriptor.inode, 1 /* Directory */);
      const oldNode = fs.getNodeByPath(oldParentNode, oldPath);
      let filestat10;
      let content;
      if (oldNode !== void 0 && oldNode.refs > 0) {
        try {
          const uri2 = fs.getUri(oldNode);
          filestat10 = await vscode_fs.stat(uri2);
          if (oldNode.kind === 0 /* File */) {
            content = await vscode_fs.readFile(uri2);
          }
        } catch {
          filestat10 = { type: import_vscode2.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
          content = new Uint8Array(0);
        }
      }
      const oldUri = fs.getUri(oldParentNode, oldPath);
      const newUri = fs.getUri(newParentNode, newPath);
      await vscode_fs.rename(oldUri, newUri, { overwrite: false });
      if (oldNode !== void 0) {
        fs.renameNode(oldNode, filestat10, content, newParentNode, newPath);
      }
    },
    path_symlink(_oldPath, _fileDescriptor, _newPath) {
      throw new WasiError(Errno.nosys);
    },
    async path_unlink_file(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 1 /* Directory */);
      const targetNode = fs.getNodeByPath(inode6, path, 0 /* File */);
      let filestat10;
      let content;
      if (targetNode !== void 0 && targetNode.refs > 0) {
        try {
          const uri2 = fs.getUri(targetNode);
          filestat10 = await vscode_fs.stat(uri2);
          content = await vscode_fs.readFile(uri2);
        } catch {
          filestat10 = { type: import_vscode2.FileType.File, ctime: Date.now(), mtime: Date.now(), size: 0 };
          content = new Uint8Array(0);
        }
      }
      await vscode_fs.delete(fs.getUri(inode6, path), { recursive: false, useTrash: ral_default().workbench.hasTrash });
      if (targetNode !== void 0) {
        if (filestat10 !== void 0 && content !== void 0) {
          fs.deleteNode(targetNode, filestat10, content);
        } else {
          fs.deleteNode(targetNode);
        }
      }
    },
    async fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      const inode6 = fs.getNode(fileDescriptor.inode, 0 /* File */);
      const cursor = fileDescriptor.cursor;
      const content = await fs.getContent(inode6, vscode_fs);
      return BigInt(Math.max(0, content.byteLength - cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, $this, readOnly ? WritePermDeniedDeviceDriver : {});
}
var import_vscode2, _DirectoryBaseRights, _DirectoryBaseRightsReadonly, _FileBaseRights, _FileBaseRightsReadOnly, _DirectoryInheritingRights, _DirectoryInheritingRightsReadonly, _FileInheritingRights, _FileInheritingRightsReadonly, DirectoryOnlyBaseRights, FileOnlyBaseRights, StdInFileRights, StdoutFileRights, FileFileDescriptor, DirectoryFileDescriptor, FileNode, DirectoryNode, _FileSystem, FileSystem;
var init_vscodeFileSystemDriver = __esm({
  "src/common/vscodeFileSystemDriver.ts"() {
    "use strict";
    init_define_process();
    import_vscode2 = require("vscode");
    init_ral();
    init_linkedMap();
    init_wasi();
    init_converter();
    init_fileDescriptor();
    init_deviceDriver();
    _DirectoryBaseRights = Rights.fd_fdstat_set_flags | Rights.path_create_directory | Rights.path_create_file | Rights.path_link_source | Rights.path_link_target | Rights.path_open | Rights.fd_readdir | Rights.path_readlink | Rights.path_rename_source | Rights.path_rename_target | Rights.path_filestat_get | Rights.path_filestat_set_size | Rights.path_filestat_set_times | Rights.fd_filestat_get | Rights.fd_filestat_set_times | Rights.path_remove_directory | Rights.path_unlink_file | Rights.path_symlink;
    _DirectoryBaseRightsReadonly = _DirectoryBaseRights & Rights.ReadOnly;
    _FileBaseRights = Rights.fd_datasync | Rights.fd_read | Rights.fd_seek | Rights.fd_fdstat_set_flags | Rights.fd_sync | Rights.fd_tell | Rights.fd_write | Rights.fd_advise | Rights.fd_allocate | Rights.fd_filestat_get | Rights.fd_filestat_set_size | Rights.fd_filestat_set_times | Rights.poll_fd_readwrite;
    _FileBaseRightsReadOnly = _FileBaseRights & Rights.ReadOnly;
    _DirectoryInheritingRights = _DirectoryBaseRights | _FileBaseRights;
    _DirectoryInheritingRightsReadonly = _DirectoryInheritingRights & Rights.ReadOnly;
    _FileInheritingRights = 0n;
    _FileInheritingRightsReadonly = _FileInheritingRights & Rights.ReadOnly;
    DirectoryOnlyBaseRights = getDirectoryBaseRights() & ~getFileBaseRights();
    FileOnlyBaseRights = getFileBaseRights() & ~getDirectoryBaseRights();
    StdInFileRights = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
    StdoutFileRights = getFileBaseRights() & ~Rights.fd_read;
    FileFileDescriptor = class _FileFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, fdflags11, inode6) {
        super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6);
        /**
         * The cursor into the file's content;
         */
        __publicField(this, "_cursor");
        this._cursor = 0;
      }
      with(change) {
        return new _FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode);
      }
      get cursor() {
        return this._cursor;
      }
      set cursor(value) {
        if (value < 0) {
          throw new WasiError(Errno.inval);
        }
        this._cursor = value;
      }
    };
    DirectoryFileDescriptor = class _DirectoryFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
        super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
      }
      with(change) {
        return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
      }
      childDirectoryRights(requested_rights) {
        return this.rights_inheriting & requested_rights & ~FileOnlyBaseRights;
      }
      childFileRights(requested_rights) {
        return this.rights_inheriting & requested_rights & ~DirectoryOnlyBaseRights;
      }
    };
    ((FileNode4) => {
      function create9(id, parent) {
        return {
          kind: 0 /* File */,
          inode: id,
          refs: 0,
          parent,
          name: void 0
        };
      }
      FileNode4.create = create9;
    })(FileNode || (FileNode = {}));
    ((DirectoryNode4) => {
      function create9(id, parent) {
        return {
          kind: 1 /* Directory */,
          inode: id,
          refs: 0,
          parent,
          name: void 0,
          entries: /* @__PURE__ */ new Map()
        };
      }
      DirectoryNode4.create = create9;
    })(DirectoryNode || (DirectoryNode = {}));
    _FileSystem = class _FileSystem {
      constructor(vscfs) {
        __publicField(this, "vscfs");
        __publicField(this, "root");
        __publicField(this, "inodes");
        // Cache contents of files
        __publicField(this, "contents");
        // Cached stats for deleted files and directories if there is still
        // an open file descriptor
        __publicField(this, "stats");
        __publicField(this, "deletedNodes");
        __publicField(this, "pathCache");
        this.vscfs = vscfs;
        this.root = {
          kind: 1 /* Directory */,
          inode: _FileSystem.inodeCounter++,
          parent: void 0,
          refs: 1,
          name: "/",
          entries: /* @__PURE__ */ new Map()
        };
        this.inodes = /* @__PURE__ */ new Map();
        this.inodes.set(this.root.inode, this.root);
        this.contents = /* @__PURE__ */ new Map();
        this.stats = /* @__PURE__ */ new Map();
        this.deletedNodes = /* @__PURE__ */ new Map();
        this.pathCache = new LRUCache(256);
      }
      getRoot() {
        return this.root;
      }
      getUri(node, fsPath) {
        const paths2 = ral_default().path;
        const finalPath = fsPath === void 0 || fsPath === "." ? this.getPath(node) : paths2.join(this.getPath(node), fsPath);
        return this.vscfs.with({ path: paths2.join(this.vscfs.path, finalPath) });
      }
      getNode(id, kind) {
        const node = this.inodes.get(id) ?? this.deletedNodes.get(id);
        if (node === void 0) {
          throw new WasiError(Errno.noent);
        }
        this.assertNodeKind(node, kind);
        return node;
      }
      getOrCreateNode(parent, path, kind, ref) {
        const parts = this.getPathSegments(path);
        if (parts.length === 1) {
          if (parts[0] === ".") {
            return parent;
          } else if (parts[0] === "..") {
            if (parent.parent !== void 0) {
              return parent.parent;
            } else {
              throw new WasiError(Errno.noent);
            }
          }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
          switch (current.kind) {
            case 0 /* File */:
              throw new WasiError(Errno.notdir);
            case 1 /* Directory */:
              let entry = current.entries.get(parts[i]);
              if (entry === void 0) {
                if (i === parts.length - 1) {
                  entry = kind === 0 /* File */ ? FileNode.create(_FileSystem.inodeCounter++, current) : DirectoryNode.create(_FileSystem.inodeCounter++, current);
                  if (ref) {
                    entry.refs++;
                  }
                } else {
                  entry = DirectoryNode.create(_FileSystem.inodeCounter++, current);
                }
                current.entries.set(parts[i], entry);
                entry.name = parts[i];
                this.inodes.set(entry.inode, entry);
              } else {
                if (i === parts.length - 1 && ref) {
                  entry.refs++;
                }
              }
              current = entry;
              break;
          }
        }
        return current;
      }
      getNodeByPath(parent, path, kind) {
        const parts = this.getPathSegments(path);
        if (parts.length === 1) {
          if (parts[0] === ".") {
            return parent;
          } else if (parts[0] === "..") {
            return parent.parent;
          }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
          switch (current.kind) {
            case 0 /* File */:
              return void 0;
            case 1 /* Directory */:
              current = current.entries.get(parts[i]);
              if (current === void 0) {
                return void 0;
              }
              break;
          }
        }
        if (current !== void 0) {
          this.assertNodeKind(current, kind);
        }
        return current;
      }
      existsNode(parent, path) {
        return this.getNodeByPath(parent, path) !== void 0;
      }
      setContent(inode6, content) {
        this.contents.set(inode6.inode, content);
      }
      async getContent(inode6, contentProvider) {
        let content = this.contents.get(inode6.inode);
        if (content === void 0) {
          content = await contentProvider.readFile(this.getUri(inode6));
          this.contents.set(inode6.inode, content);
        }
        return Promise.resolve(content);
      }
      getStat(inode6) {
        const result = this.stats.get(inode6);
        if (result === void 0) {
          throw new WasiError(Errno.noent);
        }
        return result;
      }
      deleteNode(node, stat, content) {
        if (node.parent === void 0) {
          throw new WasiError(Errno.badf);
        }
        if (node.refs > 0 && (stat === void 0 || node.kind === 0 /* File */ && content === void 0)) {
          throw new WasiError(Errno.inval);
        }
        const name = this.getName(node);
        node.parent.entries.delete(name);
        if (content !== void 0) {
          this.contents.set(node.inode, content);
        }
        if (stat !== void 0) {
          this.stats.set(node.inode, stat);
        }
        this.freeNode(node);
      }
      isNodeDeleted(inode6) {
        return this.deletedNodes.has(inode6);
      }
      renameNode(oldNode, stat, content, newParent, newPath) {
        this.deleteNode(oldNode, stat, content);
        this.getOrCreateNode(newParent, newPath, oldNode.kind, false);
      }
      closeNode(id) {
        const node = this.getNode(id);
        if (node.refs <= 0) {
          throw new WasiError(Errno.badf);
        }
        node.refs--;
        if (node.refs === 0) {
          if (node.kind === 0 /* File */) {
            this.contents.delete(node.inode);
            this.stats.delete(node.inode);
          }
          this.deletedNodes.delete(node.inode);
        }
      }
      assertNodeKind(node, kind) {
        if (kind === void 0) {
          return;
        }
        if (kind === 0 /* File */ && node.kind !== 0 /* File */) {
          throw new WasiError(Errno.isdir);
        } else if (kind === 1 /* Directory */ && node.kind !== 1 /* Directory */) {
          throw new WasiError(Errno.notdir);
        }
      }
      freeNode(inode6) {
        this.inodes.delete(inode6.inode);
        this.pathCache.delete(inode6);
        inode6.name = void 0;
        if (inode6.refs > 0) {
          this.deletedNodes.set(inode6.inode, inode6);
        }
        if (inode6.kind === 1 /* Directory */) {
          for (const child of inode6.entries.values()) {
            this.freeNode(child);
          }
        }
      }
      getPathSegments(path) {
        if (path.charAt(0) === "/") {
          path = path.substring(1);
        }
        if (path.charAt(path.length - 1) === "/") {
          path = path.substring(0, path.length - 1);
        }
        return path.normalize().split("/");
      }
      getPath(inode6) {
        let result = this.pathCache.get(inode6);
        if (result === void 0) {
          const parts = [];
          let current = inode6;
          do {
            parts.push(this.getName(current));
            current = current.parent;
          } while (current !== void 0);
          result = parts.reverse().join("/");
          this.pathCache.set(inode6, result);
        }
        return result;
      }
      getName(inode6) {
        if (inode6.name !== void 0) {
          return inode6.name;
        }
        const parent = inode6.parent;
        if (parent === void 0) {
          throw new Error("The root node must always have a name");
        }
        for (const [name, child] of parent.entries) {
          if (child === inode6) {
            inode6.name = name;
            return name;
          }
        }
        throw new WasiError(Errno.noent);
      }
    };
    __publicField(_FileSystem, "inodeCounter", 1n);
    FileSystem = _FileSystem;
  }
});

// src/common/extLocFileSystemDriver.ts
function create3(deviceId, baseUri, dump) {
  const $fs = new FileSystem2(baseUri, dump);
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileFileDescriptor2) && !(fileDescriptor instanceof DirectoryFileDescriptor2)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assignStat(result, node) {
    result.dev = deviceId;
    result.ino = node.inode;
    result.filetype = node.kind === 0 /* File */ ? Filetype.regular_file : Filetype.directory;
    result.nlink = 1n;
    result.size = node.size;
    result.atim = node.time;
    result.ctim = node.time;
    result.mtim = node.time;
  }
  function read(content, offset, buffers) {
    let totalBytesRead = 0;
    for (const buffer of buffers) {
      const toRead = Math.min(buffer.length, content.byteLength - offset);
      buffer.set(content.subarray(offset, offset + toRead));
      totalBytesRead += toRead;
      if (toRead < buffer.length) {
        break;
      }
      offset += toRead;
    }
    return totalBytesRead;
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    uri: baseUri,
    id: deviceId,
    joinPath(...pathSegments) {
      return import_vscode3.Uri.joinPath(baseUri, ...pathSegments);
    },
    createStdioFileDescriptor(_dirflags = Lookupflags.none, _path, _oflags = Oflags.none, _fs_rights_base, _fdflags = Fdflags.none, _fd) {
      throw new WasiError(Errno.nosys);
    },
    fd_create_prestat_fd(fd11) {
      const root = $fs.getRoot();
      $fs.refNode(root);
      return Promise.resolve(new DirectoryFileDescriptor2(deviceId, fd11, DirectoryBaseRights, DirectoryInheritingRights, Fdflags.none, root.inode, root));
    },
    fd_advise(fileDescriptor, _offset, _length, _advise) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_close(fileDescriptor) {
      assertDescriptor(fileDescriptor);
      $fs.unrefNode(fileDescriptor.node);
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertFileDescriptor(fileDescriptor);
      assignStat(result, fileDescriptor.node);
      return Promise.resolve();
    },
    async fd_pread(fileDescriptor, _offset, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const offset = BigInts.asNumber(_offset);
      const content = await $fs.getContent(fileDescriptor.node);
      return read(content, offset, buffers);
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertFileDescriptor(fileDescriptor);
      const content = await $fs.getContent(fileDescriptor.node);
      const offset = fileDescriptor.cursor;
      const totalBytesRead = read(content, BigInts.asNumber(offset), buffers);
      fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
      return totalBytesRead;
    },
    fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      for (const entry of fileDescriptor.node.entries.values()) {
        result.push({ d_ino: entry.inode, d_type: entry.kind === 0 /* File */ ? Filetype.regular_file : Filetype.directory, d_name: entry.name });
      }
      return Promise.resolve(result);
    },
    async fd_seek(fileDescriptor, offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const size = fileDescriptor.node.size;
          fileDescriptor.cursor = BigInts.max(0n, size - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(fileDescriptor.cursor);
    },
    async path_filestat_get(fileDescriptor, _flags, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      assignStat(result, target);
    },
    path_open(fileDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        if (Oflags.creatOn(oflags8)) {
          throw new WasiError(Errno.perm);
        }
        throw new WasiError(Errno.noent);
      }
      if (target.kind !== 1 /* Directory */ && Oflags.directoryOn(oflags8)) {
        throw new WasiError(Errno.notdir);
      }
      if (Oflags.exclOn(oflags8)) {
        throw new WasiError(Errno.exist);
      }
      if (Oflags.truncOn(oflags8) || Fdflags.appendOn(fdflags11) || Fdflags.syncOn(fdflags11)) {
        throw new WasiError(Errno.perm);
      }
      const write = (fs_rights_base & (Rights.fd_write | Rights.fd_datasync | Rights.fd_allocate | Rights.fd_filestat_set_size)) !== 0n;
      if (write) {
        throw new WasiError(Errno.perm);
      }
      const result = target.kind === 1 /* Directory */ ? new DirectoryFileDescriptor2(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base), fs_rights_inheriting | DirectoryInheritingRights, fdflags11, target.inode, target) : new FileFileDescriptor2(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base), fdflags11, target.inode, target);
      $fs.refNode(target);
      return Promise.resolve(result);
    },
    path_readlink(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      throw new WasiError(Errno.nolink);
    },
    fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInts.max(0n, fileDescriptor.node.size - fileDescriptor.cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, $driver, WritePermDeniedDeviceDriver);
}
var import_vscode3, DirectoryBaseRights, FileBaseRights, DirectoryInheritingRights, DirectoryOnlyBaseRights2, FileOnlyBaseRights2, FileNode2, DirectoryNode2, FileSystem2, FileFileDescriptor2, DirectoryFileDescriptor2;
var init_extLocFileSystemDriver = __esm({
  "src/common/extLocFileSystemDriver.ts"() {
    "use strict";
    init_define_process();
    import_vscode3 = require("vscode");
    init_deviceDriver();
    init_fileDescriptor();
    init_wasi();
    init_wasi();
    init_wasi();
    init_wasi();
    init_converter();
    DirectoryBaseRights = Rights.path_open | Rights.fd_readdir | Rights.path_filestat_get | Rights.fd_filestat_get;
    FileBaseRights = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
    DirectoryInheritingRights = DirectoryBaseRights | FileBaseRights;
    DirectoryOnlyBaseRights2 = DirectoryBaseRights & ~FileBaseRights;
    FileOnlyBaseRights2 = FileBaseRights & DirectoryBaseRights;
    ((FileNode4) => {
      function create9(parent, inode6, name, time, size) {
        return {
          kind: 0 /* File */,
          parent,
          inode: inode6,
          name,
          time,
          size,
          refs: 0,
          content: void 0
        };
      }
      FileNode4.create = create9;
    })(FileNode2 || (FileNode2 = {}));
    ((DirectoryNode4) => {
      function create9(parent, id, name, time, size) {
        return {
          kind: 1 /* Directory */,
          inode: id,
          name,
          time,
          size,
          refs: 0,
          parent,
          entries: /* @__PURE__ */ new Map()
        };
      }
      DirectoryNode4.create = create9;
    })(DirectoryNode2 || (DirectoryNode2 = {}));
    FileSystem2 = class {
      constructor(baseUri, dump) {
        __publicField(this, "baseUri");
        __publicField(this, "root");
        this.baseUri = baseUri;
        this.root = this.parseDump(dump);
      }
      getRoot() {
        return this.root;
      }
      refNode(node) {
        node.refs++;
      }
      unrefNode(node) {
        node.refs--;
        if (node.refs === 0 && node.kind === 0 /* File */) {
          node.content = void 0;
        }
      }
      async getContent(node) {
        if (node.content !== void 0) {
          return node.content;
        }
        try {
          const segments = this.getSegmentsFromNode(node);
          const vscode_fs = import_vscode3.Uri.joinPath(this.baseUri, ...segments);
          const content = await import_vscode3.workspace.fs.readFile(vscode_fs);
          node.content = content;
          return node.content;
        } catch (error) {
          throw new WasiError(Errno.noent);
        }
      }
      findNode(parent, path) {
        const parts = this.getSegmentsFromPath(path);
        if (parts.length === 1) {
          if (parts[0] === ".") {
            return parent;
          } else if (parts[0] === "..") {
            return parent.parent;
          }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
          switch (current.kind) {
            case 0 /* File */:
              return void 0;
            case 1 /* Directory */:
              current = current.entries.get(parts[i]);
              if (current === void 0) {
                return void 0;
              }
              break;
          }
        }
        return current;
      }
      getSegmentsFromNode(node) {
        const parts = [];
        let current = node;
        do {
          parts.push(current.name);
          current = current.parent;
        } while (current !== void 0);
        return parts.reverse();
      }
      getSegmentsFromPath(path) {
        if (path.charAt(0) === "/") {
          path = path.substring(1);
        }
        if (path.charAt(path.length - 1) === "/") {
          path = path.substring(0, path.length - 1);
        }
        return path.normalize().split("/");
      }
      parseDump(dump) {
        let inodeCounter = 1n;
        const root = DirectoryNode2.create(void 0, inodeCounter++, dump.name, BigInt(dump.ctime), BigInt(dump.size));
        this.processDirectoryNode(dump, root, inodeCounter);
        return root;
      }
      processDirectoryNode(dump, fs, inodeCounter) {
        for (const entry of Object.values(dump.children)) {
          if (entry.kind === "directory") {
            const child = DirectoryNode2.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
            fs.entries.set(entry.name, child);
            this.processDirectoryNode(entry, child, inodeCounter);
          } else {
            const child = FileNode2.create(fs, inodeCounter++, entry.name, BigInt(entry.ctime), BigInt(entry.size));
            fs.entries.set(entry.name, child);
          }
        }
      }
    };
    FileFileDescriptor2 = class _FileFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
        super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6);
        __publicField(this, "_cursor");
        __publicField(this, "node");
        this.node = node;
        this._cursor = 0n;
      }
      with(change) {
        return new _FileFileDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
      }
      get cursor() {
        return this._cursor;
      }
      set cursor(value) {
        if (value < 0) {
          throw new WasiError(Errno.inval);
        }
        this._cursor = value;
      }
    };
    DirectoryFileDescriptor2 = class _DirectoryFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6, node) {
        super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
        __publicField(this, "node");
        this.node = node;
      }
      with(change) {
        return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
      }
      childDirectoryRights(requested_rights) {
        return this.rights_inheriting & requested_rights & ~FileOnlyBaseRights2;
      }
      childFileRights(requested_rights) {
        return this.rights_inheriting & requested_rights & ~DirectoryOnlyBaseRights2;
      }
    };
  }
});

// src/common/preview1/streams.ts
var import_vscode4, DestroyError, _Stream, Stream, WritableStream, WritableStreamEOT, ReadableStream;
var init_streams = __esm({
  "src/common/preview1/streams.ts"() {
    "use strict";
    init_define_process();
    import_vscode4 = require("vscode");
    init_promises();
    init_ral();
    DestroyError = class extends Error {
      constructor() {
        super("Pipe got destroyed");
      }
    };
    _Stream = class _Stream {
      constructor() {
        __publicField(this, "chunks");
        __publicField(this, "fillLevel");
        __publicField(this, "awaitForFillLevel");
        __publicField(this, "awaitForData");
        this.chunks = [];
        this.fillLevel = 0;
        this.awaitForFillLevel = [];
        this.awaitForData = [];
      }
      get size() {
        return this.fillLevel;
      }
      async write(chunk) {
        if (chunk.byteLength === 0) {
          return;
        }
        if (this.fillLevel + chunk.byteLength <= _Stream.BufferSize) {
          this.chunks.push(chunk);
          this.fillLevel += chunk.byteLength;
          this.signalData();
          return;
        }
        const targetFillLevel = Math.max(0, _Stream.BufferSize - chunk.byteLength);
        try {
          await this.awaitFillLevel(targetFillLevel);
          if (this.fillLevel > targetFillLevel) {
            throw new Error(`Invalid state: fillLevel should be <= ${targetFillLevel}`);
          }
          this.chunks.push(chunk);
          this.fillLevel += chunk.byteLength;
          this.signalData();
          return;
        } catch (error) {
          if (error instanceof DestroyError) {
            return;
          }
          throw error;
        }
      }
      async read(mode, size) {
        const maxBytes = mode === "max" ? size : void 0;
        if (this.chunks.length === 0) {
          try {
            await this.awaitData();
          } catch (error) {
            if (error instanceof DestroyError) {
              return new Uint8Array(0);
            }
            throw error;
          }
        }
        if (this.chunks.length === 0) {
          throw new Error("Invalid state: no bytes available after awaiting data");
        }
        if (maxBytes === void 0 || maxBytes > this.fillLevel) {
          const result = new Uint8Array(this.fillLevel);
          let offset = 0;
          for (const chunk2 of this.chunks) {
            result.set(chunk2, offset);
            offset += chunk2.byteLength;
          }
          this.chunks = [];
          this.fillLevel = 0;
          this.signalSpace();
          return result;
        }
        const chunk = this.chunks[0];
        if (chunk.byteLength > maxBytes) {
          const result = chunk.subarray(0, maxBytes);
          this.chunks[0] = chunk.subarray(maxBytes);
          this.fillLevel -= maxBytes;
          this.signalSpace();
          return result;
        } else {
          let resultSize = chunk.byteLength;
          for (let i = 1; i < this.chunks.length; i++) {
            if (resultSize + this.chunks[i].byteLength > maxBytes) {
              break;
            }
            resultSize += this.chunks[i].byteLength;
          }
          const result = new Uint8Array(resultSize);
          let offset = 0;
          while (offset < resultSize) {
            const chunk2 = this.chunks.shift();
            result.set(chunk2, offset);
            offset += chunk2.byteLength;
            this.fillLevel -= chunk2.byteLength;
          }
          this.signalSpace();
          return result;
        }
      }
      end() {
      }
      destroy() {
        this.chunks = [];
        this.fillLevel = 0;
        const error = new DestroyError();
        for (const { promise } of this.awaitForFillLevel) {
          promise.reject(error);
        }
        this.awaitForFillLevel = [];
        for (const promise of this.awaitForData) {
          promise.reject(error);
        }
        this.awaitForData = [];
      }
      awaitFillLevel(targetFillLevel) {
        if (this.awaitForFillLevel.length === 0 && this.fillLevel <= targetFillLevel) {
          return Promise.resolve();
        }
        const result = CapturedPromise.create();
        this.awaitForFillLevel.push({ fillLevel: targetFillLevel, promise: result });
        return result.promise;
      }
      awaitData() {
        const result = CapturedPromise.create();
        this.awaitForData.push(result);
        return result.promise;
      }
      signalSpace() {
        if (this.awaitForFillLevel.length === 0) {
          return;
        }
        const { fillLevel, promise } = this.awaitForFillLevel[0];
        if (this.fillLevel > fillLevel) {
          return;
        }
        this.awaitForFillLevel.shift();
        promise.resolve();
      }
      signalData() {
        if (this.awaitForData.length === 0) {
          return;
        }
        const promise = this.awaitForData.shift();
        promise.resolve();
      }
    };
    __publicField(_Stream, "BufferSize", 16384);
    Stream = _Stream;
    WritableStream = class extends Stream {
      constructor(encoding) {
        super();
        __publicField(this, "encoding");
        __publicField(this, "encoder");
        __publicField(this, "streamState");
        this.encoding = encoding ?? "utf-8";
        this.encoder = ral_default().TextEncoder.create(this.encoding);
        this.streamState = "open" /* open */;
      }
      get ended() {
        return this.streamState === "closed" /* closed */;
      }
      write(chunk, _encoding) {
        if (this.streamState !== "open" /* open */) {
          return Promise.reject(new Error("Stream is closed"));
        }
        return super.write(typeof chunk === "string" ? this.encoder.encode(chunk) : chunk);
      }
      read(mode, size) {
        if (this.streamState === "closed" /* closed */ && this.chunks.length === 0) {
          return Promise.resolve(new Uint8Array(0));
        }
        return mode !== void 0 ? super.read(mode, size) : super.read();
      }
      end() {
        this.streamState = "closed" /* closed */;
      }
      destroy() {
        this.streamState = "closed" /* closed */;
        super.destroy();
      }
    };
    WritableStreamEOT = class extends WritableStream {
      constructor(encoding) {
        super(encoding);
      }
      async write(chunk, encoding) {
        if (this.streamState !== "open" /* open */) {
          throw new Error("Stream is closed");
        }
        let eot = false;
        try {
          if (typeof chunk === "string") {
            if (chunk.length > 0 && chunk.charCodeAt(chunk.length - 1) === 4) {
              eot = true;
              if (chunk.length >= 1) {
                chunk = chunk.substring(0, chunk.length - 1);
                await super.write(chunk, encoding);
              }
            } else {
              await super.write(chunk, encoding);
            }
          } else {
            if (chunk.length > 0 && chunk[chunk.length - 1] === 4) {
              eot = true;
              if (chunk.length >= 1) {
                chunk = chunk.subarray(0, chunk.length - 1);
                await super.write(chunk);
              }
            } else {
              await super.write(chunk);
            }
          }
        } finally {
          if (eot) {
            this.streamState = "closed" /* closed */;
          }
        }
      }
    };
    ReadableStream = class extends Stream {
      constructor() {
        super();
        __publicField(this, "mode");
        __publicField(this, "_onData");
        __publicField(this, "_onDataEvent");
        __publicField(this, "timer");
        this.mode = 0 /* initial */;
        this._onData = new import_vscode4.EventEmitter();
        this._onDataEvent = (listener, thisArgs, disposables) => {
          if (this.mode === 0 /* initial */) {
            this.mode = 1 /* flowing */;
          }
          return this._onData.event(listener, thisArgs, disposables);
        };
      }
      get onData() {
        return this._onDataEvent;
      }
      pause(flush = false) {
        if (this.mode === 1 /* flowing */) {
          if (this.timer !== void 0) {
            this.timer.dispose();
            this.timer = void 0;
          }
          if (flush) {
            this.emitAll();
          }
        }
        this.mode = 2 /* paused */;
      }
      resume() {
        this.mode = 1 /* flowing */;
        if (this.chunks.length > 0) {
          this.signalData();
        }
      }
      async read(mode, size) {
        if (this.mode === 1 /* flowing */) {
          throw new Error("Cannot read from stream in flowing mode");
        }
        return mode === void 0 ? super.read() : super.read(mode, size);
      }
      end() {
        if (this.mode === 1 /* flowing */) {
          if (this.timer !== void 0) {
            this.timer.dispose();
            this.timer = void 0;
          }
          this.emitAll();
        }
        return super.destroy();
      }
      signalData() {
        if (this.mode === 1 /* flowing */) {
          if (this.timer !== void 0) {
            return;
          }
          this.timer = ral_default().timer.setImmediate(() => this.triggerData());
        } else {
          super.signalData();
        }
      }
      emitAll() {
        if (this.chunks.length > 0) {
          for (const chunk of this.chunks) {
            try {
              this._onData.fire(chunk);
            } catch (error) {
              ral_default().console.error(`[ReadableStream]: Error while emitting data event: ${error}`);
            }
          }
          this.chunks = [];
          this.fillLevel = 0;
        }
      }
      triggerData() {
        this.timer = void 0;
        if (this.chunks.length === 0) {
          return;
        }
        const chunk = this.chunks.shift();
        this.fillLevel -= chunk.byteLength;
        this._onData.fire(chunk);
        this.signalSpace();
        if (this.chunks.length > 0 && this.mode === 1 /* flowing */) {
          this.timer = ral_default().timer.setImmediate(() => this.triggerData());
        }
      }
    };
  }
});

// src/common/preview1/terminal.ts
var import_vscode5, LineBuffer, CommandHistory, _WasmPseudoterminalImpl, WasmPseudoterminalImpl;
var init_terminal = __esm({
  "src/common/preview1/terminal.ts"() {
    "use strict";
    init_define_process();
    import_vscode5 = require("vscode");
    init_api();
    init_ral();
    LineBuffer = class {
      constructor() {
        __publicField(this, "offset");
        __publicField(this, "cursor");
        __publicField(this, "content");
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
        this.content = content.split("");
        this.cursor = this.content.length;
      }
      getOffset() {
        return this.offset;
      }
      setOffset(offset) {
        this.offset = offset;
      }
      getLine() {
        return this.content.join("");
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
        if (this.content[this.cursor - 1] === " ") {
          index = this.cursor - 2;
          while (index > 0) {
            if (this.content[index] === " ") {
              index--;
            } else {
              break;
            }
          }
        } else {
          index = this.cursor;
        }
        if (index === 0) {
          this.cursor = index;
          return true;
        }
        while (index > 0) {
          if (this.content[index] === " ") {
            index++;
            break;
          } else {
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
        if (this.content[this.cursor] === " ") {
          index = this.cursor + 1;
          while (index < this.content.length) {
            if (this.content[index] === " ") {
              index++;
            } else {
              break;
            }
          }
        } else {
          index = this.cursor;
        }
        if (index === this.content.length) {
          this.cursor = index;
          return true;
        }
        while (index < this.content.length) {
          if (this.content[index] === " ") {
            break;
          } else {
            index++;
          }
        }
        this.cursor = index;
        return true;
      }
    };
    CommandHistory = class {
      constructor() {
        __publicField(this, "history");
        __publicField(this, "current");
        this.history = [""];
        this.current = 0;
      }
      update(command) {
        this.history[this.history.length - 1] = command;
      }
      markExecuted() {
        if (this.current !== this.history.length - 1) {
          this.history[this.history.length - 1] = this.history[this.current];
        }
        if (this.history[this.history.length - 1] === this.history[this.history.length - 2]) {
          this.history.pop();
        }
        this.history.push("");
        this.current = this.history.length - 1;
      }
      previous() {
        if (this.current === 0) {
          return void 0;
        }
        return this.history[--this.current];
      }
      next() {
        if (this.current === this.history.length - 1) {
          return void 0;
        }
        return this.history[++this.current];
      }
    };
    _WasmPseudoterminalImpl = class _WasmPseudoterminalImpl {
      constructor(options = {}) {
        __publicField(this, "options");
        __publicField(this, "commandHistory");
        __publicField(this, "state");
        __publicField(this, "_onDidClose");
        __publicField(this, "onDidClose");
        __publicField(this, "_onDidWrite");
        __publicField(this, "onDidWrite");
        __publicField(this, "_onDidChangeName");
        __publicField(this, "onDidChangeName");
        __publicField(this, "_onDidCtrlC");
        __publicField(this, "onDidCtrlC");
        __publicField(this, "_onAnyKey");
        __publicField(this, "onAnyKey");
        __publicField(this, "_onDidChangeState");
        __publicField(this, "onDidChangeState");
        __publicField(this, "_onDidCloseTerminal");
        __publicField(this, "onDidCloseTerminal");
        __publicField(this, "lines");
        __publicField(this, "lineBuffer");
        __publicField(this, "readlineCallback");
        __publicField(this, "isOpen");
        __publicField(this, "nameBuffer");
        __publicField(this, "writeBuffer");
        __publicField(this, "encoder");
        __publicField(this, "decoder");
        __publicField(this, "isStdInClosed");
        this.options = options;
        this.commandHistory = this.options.history ? new CommandHistory() : void 0;
        this.state = 3 /* busy */;
        this._onDidClose = new import_vscode5.EventEmitter();
        this.onDidClose = this._onDidClose.event;
        this._onDidWrite = new import_vscode5.EventEmitter();
        this.onDidWrite = this._onDidWrite.event;
        this._onDidChangeName = new import_vscode5.EventEmitter();
        this.onDidChangeName = this._onDidChangeName.event;
        this._onDidCtrlC = new import_vscode5.EventEmitter();
        this.onDidCtrlC = this._onDidCtrlC.event;
        this._onAnyKey = new import_vscode5.EventEmitter();
        this.onAnyKey = this._onAnyKey.event;
        this._onDidChangeState = new import_vscode5.EventEmitter();
        this.onDidChangeState = this._onDidChangeState.event;
        this._onDidCloseTerminal = new import_vscode5.EventEmitter();
        this.onDidCloseTerminal = this._onDidCloseTerminal.event;
        this.encoder = ral_default().TextEncoder.create();
        this.decoder = ral_default().TextDecoder.create();
        this.isStdInClosed = false;
        this.lines = [];
        this.lineBuffer = new LineBuffer();
        this.isOpen = false;
      }
      get stdio() {
        return {
          in: { kind: "terminal", terminal: this },
          out: { kind: "terminal", terminal: this },
          err: { kind: "terminal", terminal: this }
        };
      }
      setState(state) {
        const old = this.state;
        this.state = state;
        if (old !== state) {
          if (state === 1 /* free */ || state === 2 /* idle */) {
            this.lineBuffer.clear();
            this.lines = [];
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
        } else {
          this.nameBuffer = name;
        }
      }
      open() {
        this.isOpen = true;
        if (this.nameBuffer !== void 0) {
          this._onDidChangeName.fire(this.nameBuffer);
          this.nameBuffer = void 0;
        }
        if (this.writeBuffer !== void 0) {
          for (const item of this.writeBuffer) {
            this._onDidWrite.fire(item);
          }
          this.writeBuffer = void 0;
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
        if (this.readlineCallback !== void 0) {
          throw new Error(`Already in readline mode`);
        }
        if (this.lines.length > 0) {
          return Promise.resolve(this.lines.shift());
        }
        if (this.isStdInClosed) {
          return Promise.resolve("");
        } else {
          return new Promise((resolve) => {
            this.readlineCallback = resolve;
          });
        }
      }
      write(content, encoding) {
        if (typeof content === "string") {
          this.writeString(this.replaceNewlines(content));
          return Promise.resolve();
        } else {
          this.writeString(this.getString(content, encoding));
          return Promise.resolve(content.byteLength);
        }
      }
      writeString(str) {
        if (this.isOpen) {
          this._onDidWrite.fire(str);
        } else {
          if (this.writeBuffer === void 0) {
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
        if (this.state === 1 /* free */) {
          this._onAnyKey.fire();
          return;
        }
        const previousCursor = this.lineBuffer.getCursor();
        switch (data) {
          case "":
            this.handleInterrupt();
            break;
          case "":
            this.handleEOT(data);
            break;
          case "":
          // ctrl+f
          case "\x1B[C":
            this.adjustCursor(this.lineBuffer.moveCursorRelative(1), previousCursor, this.lineBuffer.getCursor());
            break;
          case "\x1Bf":
          // alt+f
          case "\x1B[1;5C":
            this.adjustCursor(this.lineBuffer.moveCursorWordRight(), previousCursor, this.lineBuffer.getCursor());
            break;
          case "":
          // ctrl+b
          case "\x1B[D":
            this.adjustCursor(this.lineBuffer.moveCursorRelative(-1), previousCursor, this.lineBuffer.getCursor());
            break;
          case "\x1Bb":
          // alt+b
          case "\x1B[1;5D":
            this.adjustCursor(this.lineBuffer.moveCursorWordLeft(), previousCursor, this.lineBuffer.getCursor());
            break;
          case "":
          // ctrl+a
          case "\x1B[H":
            this.adjustCursor(this.lineBuffer.moveCursorStartOfLine(), previousCursor, this.lineBuffer.getCursor());
            break;
          case "":
          // ctrl+e
          case "\x1B[F":
            this.adjustCursor(this.lineBuffer.moveCursorEndOfLine(), previousCursor, this.lineBuffer.getCursor());
            break;
          case "\x1B[A":
            if (this.commandHistory === void 0) {
              this.bell();
            } else {
              const content = this.commandHistory.previous();
              if (content !== void 0) {
                this.eraseLine();
                this.lineBuffer.setContent(content);
                this.writeString(content);
              } else {
                this.bell();
              }
            }
            break;
          case "\x1B[B":
            if (this.commandHistory === void 0) {
              this.bell();
            } else {
              const content = this.commandHistory.next();
              if (content !== void 0) {
                this.eraseLine();
                this.lineBuffer.setContent(content);
                this.writeString(content);
              } else {
                this.bell();
              }
            }
            break;
          case "\b":
          // shift+backspace
          case "\x7F":
            this.lineBuffer.backspace() ? this._onDidWrite.fire("\x1B[D\x1B[P") : this.bell();
            break;
          case "\x1B[3~":
            this.lineBuffer.del() ? this._onDidWrite.fire("\x1B[P") : this.bell();
            break;
          case "\r":
            this.handleEnter();
            break;
          default:
            this.lineBuffer.insert(data);
            if (!this.lineBuffer.isCursorAtEnd()) {
              this._onDidWrite.fire("\x1B[@");
            }
            this._onDidWrite.fire(data);
            if (this.commandHistory !== void 0) {
              this.commandHistory.update(this.lineBuffer.getLine());
            }
        }
      }
      handleInterrupt() {
        this._onDidCtrlC.fire();
        this._onDidWrite.fire("\x1B[31m^C\x1B[0m\r\n");
        this.lineBuffer.clear();
        this.lines.length = 0;
        this.readlineCallback?.("\n");
        this.readlineCallback = void 0;
      }
      handleEnter() {
        this._onDidWrite.fire("\r\n");
        const line = this.lineBuffer.getLine();
        this.lineBuffer.clear();
        this.lines.push(line);
        if (this.commandHistory !== void 0) {
          this.commandHistory.markExecuted();
        }
        if (this.readlineCallback !== void 0) {
          const result = this.lines.shift() + "\n";
          this.readlineCallback(result);
          this.readlineCallback = void 0;
        }
      }
      handleEOT(_data) {
        this.isStdInClosed = true;
        const line = this.lineBuffer.getLine();
        this.lineBuffer.clear();
        if (line.length > 0) {
          this.lines.push(line);
        }
        if (this.readlineCallback !== void 0 && this.lines.length > 0) {
          const result = this.lines.shift();
          this.readlineCallback(result);
          this.readlineCallback = void 0;
        }
      }
      adjustCursor(success, oldCursor, newCursor) {
        if (!success) {
          this.bell();
          return;
        }
        const change = oldCursor - newCursor;
        const code2 = change > 0 ? "D" : "C";
        const sequence = `\x1B[${code2}`.repeat(Math.abs(change));
        this._onDidWrite.fire(sequence);
      }
      eraseLine() {
        const cursor = this.lineBuffer.getCursor();
        this.adjustCursor(true, cursor, 0);
        this._onDidWrite.fire(`\x1B[0J`);
      }
      bell() {
        this._onDidWrite.fire("\x07");
      }
      replaceNewlines(str) {
        return str.replace(_WasmPseudoterminalImpl.terminalRegExp, (match, m1, m2) => {
          if (m1) {
            return m1;
          } else if (m2) {
            return "\r\n";
          } else {
            return match;
          }
        });
      }
      getString(bytes, _encoding) {
        return this.replaceNewlines(this.decoder.decode(bytes.slice()));
      }
    };
    __publicField(_WasmPseudoterminalImpl, "terminalRegExp", /(\r\n)|(\n)/gm);
    WasmPseudoterminalImpl = _WasmPseudoterminalImpl;
  }
});

// src/common/vscodeDirectoryHandle.ts
var import_vscode6;
var init_vscodeDirectoryHandle = __esm({
  "src/common/vscodeDirectoryHandle.ts"() {
    "use strict";
    init_define_process();
    import_vscode6 = require("vscode");
  }
});

// src/common/api.ts
var OpenFlags, MemoryDescriptor, WasiCoreImpl;
var init_api = __esm({
  "src/common/api.ts"() {
    "use strict";
    init_define_process();
    init_fileDescriptor();
    init_fileSystem();
    init_kernel();
    init_memoryFileSystemDriver();
    init_streams();
    init_terminal();
    init_vscodeDirectoryHandle();
    ((OpenFlags2) => {
      OpenFlags2.none = 0;
      OpenFlags2.create = 1 << 0;
      OpenFlags2.directory = 1 << 1;
      OpenFlags2.exclusive = 1 << 2;
      OpenFlags2.truncate = 1 << 3;
    })(OpenFlags || (OpenFlags = {}));
    ((MemoryDescriptor2) => {
      function is(value) {
        const candidate = value;
        return candidate && typeof candidate === "object" && typeof candidate.initial === "number" && (typeof candidate.maximum === "number" || candidate.maximum === void 0) && (typeof candidate.shared === "boolean" || candidate.shared === void 0);
      }
      MemoryDescriptor2.is = is;
    })(MemoryDescriptor || (MemoryDescriptor = {}));
    ((WasiCoreImpl2) => {
      function create9(context, processConstructor, compile) {
        const version = context.extension.packageJSON?.version;
        if (typeof version !== "string") {
          throw new Error(`Failed to determine extension version. Found ${version}`);
        }
        return {
          version,
          versions: { api: 1, extension: version },
          createPseudoterminal(options) {
            return new WasmPseudoterminalImpl(options);
          },
          createMemoryFileSystem() {
            return Promise.resolve(new MemoryFileSystem());
          },
          async createRootFileSystem(mountDescriptors) {
            const fileDescriptors = new FileDescriptors();
            const info = await kernel_default.createRootFileSystem(fileDescriptors, mountDescriptors);
            const result = new WasmRootFileSystemImpl(info, fileDescriptors);
            await result.initialize();
            return result;
          },
          createReadable() {
            return new ReadableStream();
          },
          createWritable(optionsOrEncoding) {
            if (optionsOrEncoding === void 0) {
              return new WritableStream();
            }
            let ctor = WritableStream;
            let encoding = void 0;
            if (typeof optionsOrEncoding === "string") {
              if (optionsOrEncoding !== "utf-8") {
                throw new Error(`Unsupported encoding: ${optionsOrEncoding}`);
              }
              encoding = optionsOrEncoding;
            } else {
              if (optionsOrEncoding.encoding !== void 0 && optionsOrEncoding.encoding !== "utf-8") {
                throw new Error(`Unsupported encoding: ${optionsOrEncoding.encoding}`);
              }
              encoding = optionsOrEncoding.encoding;
              if (optionsOrEncoding.eot) {
                ctor = WritableStreamEOT;
              }
            }
            return new ctor(encoding);
          },
          async createProcess(name, module2, memoryOrOptions, optionsOrMapWorkspaceFolders) {
            let memory;
            let options;
            if (memoryOrOptions instanceof WebAssembly.Memory || MemoryDescriptor.is(memoryOrOptions)) {
              memory = memoryOrOptions;
              options = optionsOrMapWorkspaceFolders;
            } else {
              options = memoryOrOptions;
            }
            const result = new processConstructor(context.extensionUri, name, module2, memory, options);
            await result.initialize();
            return result;
          },
          compile
        };
      }
      WasiCoreImpl2.create = create9;
    })(WasiCoreImpl || (WasiCoreImpl = {}));
  }
});

// src/common/fileSystem.ts
var Filetypes, BaseFileSystem, NodeDescriptor, FileNodeDescriptor, CharacterDeviceNodeDescriptor, DirectoryNodeDescriptor, WasmRootFileSystemImpl;
var init_fileSystem = __esm({
  "src/common/fileSystem.ts"() {
    "use strict";
    init_define_process();
    init_ral();
    init_api();
    init_wasi();
    init_fileDescriptor();
    init_service();
    ((Filetypes2) => {
      function from(filetype5) {
        switch (filetype5) {
          case Filetype.directory:
            return 1 /* directory */;
          case Filetype.regular_file:
            return 2 /* regular_file */;
          case Filetype.character_device:
            return 3 /* character_device */;
          default:
            return 0 /* unknown */;
        }
      }
      Filetypes2.from = from;
      function to(filetype5) {
        switch (filetype5) {
          case 2 /* regular_file */:
            return Filetype.regular_file;
          case 1 /* directory */:
            return Filetype.directory;
          case 3 /* character_device */:
            return Filetype.character_device;
          default:
            return Filetype.unknown;
        }
      }
      Filetypes2.to = to;
    })(Filetypes || (Filetypes = {}));
    BaseFileSystem = class {
      constructor(root) {
        __publicField(this, "inodeCounter");
        __publicField(this, "root");
        this.inodeCounter = 2n;
        this.root = root;
      }
      nextInode() {
        return this.inodeCounter++;
      }
      getRoot() {
        return this.root;
      }
      findNode(parentOrPath, p) {
        let parent;
        let path;
        if (typeof parentOrPath === "string") {
          parent = this.root;
          path = parentOrPath;
        } else {
          parent = parentOrPath;
          path = p;
        }
        const parts = this.getSegmentsFromPath(path);
        if (parts.length === 1) {
          if (parts[0] === ".") {
            return parent;
          } else if (parts[0] === "..") {
            return parent.parent;
          }
        }
        let current = parent;
        for (let i = 0; i < parts.length; i++) {
          switch (current.filetype) {
            case Filetype.regular_file:
              return void 0;
            case Filetype.directory:
              current = current.entries.get(parts[i]);
              if (current === void 0) {
                return void 0;
              }
              break;
          }
        }
        return current;
      }
      getSegmentsFromPath(path) {
        if (path.charAt(0) === "/") {
          path = path.substring(1);
        }
        if (path.charAt(path.length - 1) === "/") {
          path = path.substring(0, path.length - 1);
        }
        return path.normalize().split("/");
      }
    };
    NodeDescriptor = class extends BaseFileDescriptor {
      constructor(deviceId, fd11, filetype5, rights_base, rights_inheriting, fdflags11, inode6, node) {
        super(deviceId, fd11, filetype5, rights_base, rights_inheriting, fdflags11, inode6);
        __publicField(this, "node");
        this.node = node;
        this.node.refs++;
      }
      dispose() {
        this.node.refs--;
        return Promise.resolve();
      }
    };
    FileNodeDescriptor = class _FileNodeDescriptor extends NodeDescriptor {
      constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
        super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6, node);
        __publicField(this, "_cursor");
        this._cursor = 0n;
      }
      with(change) {
        return new _FileNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
      }
      get cursor() {
        return this._cursor;
      }
      set cursor(value) {
        if (value < 0) {
          throw new WasiError(Errno.inval);
        }
        this._cursor = value;
      }
    };
    CharacterDeviceNodeDescriptor = class _CharacterDeviceNodeDescriptor extends NodeDescriptor {
      constructor(deviceId, fd11, rights_base, fdflags11, inode6, node) {
        super(deviceId, fd11, Filetype.regular_file, rights_base, 0n, fdflags11, inode6, node);
      }
      with(change) {
        return new _CharacterDeviceNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.fdflags, this.inode, this.node);
      }
    };
    DirectoryNodeDescriptor = class _DirectoryNodeDescriptor extends NodeDescriptor {
      constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6, node) {
        super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6, node);
      }
      with(change) {
        return new _DirectoryNodeDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode, this.node);
      }
      childDirectoryRights(requested_rights, fileOnlyBaseRights) {
        return this.rights_inheriting & requested_rights & ~fileOnlyBaseRights;
      }
      childFileRights(requested_rights, directoryOnlyBaseRights) {
        return this.rights_inheriting & requested_rights & ~directoryOnlyBaseRights;
      }
    };
    WasmRootFileSystemImpl = class {
      constructor(info, fileDescriptors) {
        __publicField(this, "deviceDrivers");
        __publicField(this, "preOpens");
        __publicField(this, "fileDescriptors");
        __publicField(this, "service");
        __publicField(this, "virtualFileSystem");
        __publicField(this, "singleFileSystem");
        this.deviceDrivers = info.deviceDrivers;
        this.preOpens = info.preOpens;
        this.fileDescriptors = fileDescriptors;
        if (info.kind === "virtual") {
          this.service = FileSystemService.create(info.deviceDrivers, fileDescriptors, info.fileSystem, info.preOpens, {});
          this.virtualFileSystem = info.fileSystem;
        } else {
          this.service = FileSystemService.create(info.deviceDrivers, fileDescriptors, void 0, info.preOpens, {});
          this.singleFileSystem = info.fileSystem;
        }
      }
      async initialize() {
        let fd11 = 3;
        let errno3;
        const memory = new ArrayBuffer(1024);
        do {
          errno3 = await this.service.fd_prestat_get(memory, fd11++, 0);
        } while (errno3 === Errno.success);
      }
      getDeviceDrivers() {
        return Array.from(this.deviceDrivers.values());
      }
      getPreOpenDirectories() {
        return this.preOpens;
      }
      getVirtualRootFileSystem() {
        return this.virtualFileSystem;
      }
      async toVSCode(path) {
        try {
          const [deviceDriver, relativePath] = this.getDeviceDriver(path);
          if (deviceDriver === void 0) {
            return void 0;
          }
          return deviceDriver.joinPath(...relativePath.split("/"));
        } catch (error) {
          if (error instanceof WasiError && error.errno === Errno.noent) {
            return void 0;
          }
          throw error;
        }
      }
      async toWasm(uri2) {
        try {
          const [mountPoint, root] = this.getMountPoint(uri2);
          if (mountPoint === void 0) {
            return void 0;
          }
          const relative = uri2.toString().substring(root.toString().length + 1);
          return ral_default().path.join(mountPoint, relative);
        } catch (error) {
          if (error instanceof WasiError && error.errno === Errno.noent) {
            return void 0;
          }
          throw error;
        }
      }
      async stat(path) {
        const [fileDescriptor, relativePath] = this.getFileDescriptor(path);
        if (fileDescriptor !== void 0) {
          const deviceDriver = this.deviceDrivers.get(fileDescriptor.deviceId);
          if (deviceDriver !== void 0 && deviceDriver.kind === "fileSystem") {
            const result = Filestat.createHeap();
            await deviceDriver.path_filestat_get(fileDescriptor, Lookupflags.none, relativePath, result);
            return { filetype: Filetypes.from(result.filetype) };
          }
        }
        throw new WasiError(Errno.noent);
      }
      getFileDescriptor(path) {
        if (this.virtualFileSystem !== void 0) {
          const [deviceDriver, rest] = this.virtualFileSystem.getDeviceDriver(path);
          if (deviceDriver !== void 0) {
            return [this.fileDescriptors.getRoot(deviceDriver), rest];
          } else {
            return [this.fileDescriptors.getRoot(this.virtualFileSystem), path];
          }
        } else if (this.singleFileSystem !== void 0) {
          return [this.fileDescriptors.getRoot(this.singleFileSystem), path];
        } else {
          return [void 0, path];
        }
      }
      getDeviceDriver(path) {
        if (this.virtualFileSystem !== void 0) {
          return this.virtualFileSystem.getDeviceDriver(path);
        } else if (this.singleFileSystem !== void 0) {
          return [this.singleFileSystem, path];
        } else {
          return [void 0, path];
        }
      }
      getMountPoint(uri2) {
        if (this.virtualFileSystem !== void 0) {
          return this.virtualFileSystem.getMountPoint(uri2);
        } else if (this.singleFileSystem !== void 0) {
          const uriStr = uri2.toString();
          const rootStr = this.singleFileSystem.uri.toString();
          if (uriStr === rootStr || uriStr.startsWith(rootStr) && uriStr.charAt(rootStr.length) === "/") {
            return ["/", this.singleFileSystem.uri];
          }
        }
        return [void 0, uri2];
      }
    };
  }
});

// src/common/memoryFileSystemDriver.ts
function timeInNanoseconds(timeInMilliseconds) {
  return BigInt(timeInMilliseconds) * 1000000n;
}
function create4(deviceId, memfs) {
  const $fs = memfs;
  function assertFileDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertReadDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
    if (fileDescriptor instanceof CharacterDeviceNodeDescriptor && fileDescriptor.node.writable === void 0) {
      throw new WasiError(Errno.perm);
    }
  }
  function assertWriteDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
    if (fileDescriptor instanceof CharacterDeviceNodeDescriptor && fileDescriptor.node.readable === void 0) {
      throw new WasiError(Errno.perm);
    }
  }
  function assertDirectoryDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof DirectoryNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function assertDescriptor(fileDescriptor) {
    if (!(fileDescriptor instanceof FileNodeDescriptor) && !(fileDescriptor instanceof DirectoryNodeDescriptor) && !(fileDescriptor instanceof CharacterDeviceNodeDescriptor)) {
      throw new WasiError(Errno.badf);
    }
  }
  function getSize(node) {
    switch (node.filetype) {
      case Filetype.regular_file:
        return FileNode3.size(node);
      case Filetype.directory:
        return DirectoryNode3.size(node);
      case Filetype.character_device:
        return 1n;
    }
  }
  function assignStat(result, node) {
    result.dev = deviceId;
    result.ino = node.inode;
    result.filetype = node.filetype;
    result.nlink = 1n;
    result.size = getSize(node);
    result.atim = node.atime;
    result.ctim = node.ctime;
    result.mtim = node.mtime;
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    uri: $fs.uri,
    id: deviceId,
    joinPath() {
      return void 0;
    },
    createStdioFileDescriptor(_dirflags = Lookupflags.none, _path, _oflags = Oflags.none, _fs_rights_base, _fdflags = Fdflags.none, _fd) {
      throw new WasiError(Errno.nosys);
    },
    fd_create_prestat_fd(fd11) {
      const root = $fs.getRoot();
      return Promise.resolve(new DirectoryNodeDescriptor(deviceId, fd11, DirectoryBaseRights2, DirectoryInheritingRights2, Fdflags.none, root.inode, root));
    },
    fd_advise(fileDescriptor, _offset, _length, _advise) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_close(fileDescriptor) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertFileDescriptor(fileDescriptor);
      assignStat(result, fileDescriptor.node);
      return Promise.resolve();
    },
    async fd_pread(fileDescriptor, offset, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertReadDescriptor(fileDescriptor);
      if (fileDescriptor instanceof FileNodeDescriptor) {
        return $fs.readFile(fileDescriptor.node, offset, buffers);
      } else {
        return $fs.readCharacterDevice(fileDescriptor.node, buffers);
      }
    },
    async fd_read(fileDescriptor, buffers) {
      if (buffers.length === 0) {
        return 0;
      }
      assertReadDescriptor(fileDescriptor);
      let totalBytesRead = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        totalBytesRead = await $fs.readFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
        fileDescriptor.cursor = fileDescriptor.cursor + BigInt(totalBytesRead);
      } else {
        totalBytesRead = await $fs.readCharacterDevice(fileDescriptor.node, buffers);
      }
      return totalBytesRead;
    },
    fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      for (const entry of fileDescriptor.node.entries.values()) {
        result.push({ d_ino: entry.inode, d_type: entry.filetype, d_name: entry.name });
      }
      return Promise.resolve(result);
    },
    async fd_seek(fileDescriptor, offset, whence3) {
      assertFileDescriptor(fileDescriptor);
      switch (whence3) {
        case Whence.set:
          fileDescriptor.cursor = offset;
          break;
        case Whence.cur:
          fileDescriptor.cursor = fileDescriptor.cursor + offset;
          break;
        case Whence.end:
          const size = FileNode3.size(fileDescriptor.node);
          fileDescriptor.cursor = BigInts.max(0n, size - offset);
          break;
      }
      return BigInt(fileDescriptor.cursor);
    },
    fd_renumber(fileDescriptor, _to) {
      assertDescriptor(fileDescriptor);
      return Promise.resolve();
    },
    fd_tell(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(fileDescriptor.cursor);
    },
    async fd_pwrite(fileDescriptor, offset, buffers) {
      assertWriteDescriptor(fileDescriptor);
      let bytesWritten = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        bytesWritten = await $fs.writeFile(fileDescriptor.node, offset, buffers);
      } else {
        bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
      }
      return bytesWritten;
    },
    async fd_write(fileDescriptor, buffers) {
      assertWriteDescriptor(fileDescriptor);
      let bytesWritten = 0;
      if (fileDescriptor instanceof FileNodeDescriptor) {
        if (Fdflags.appendOn(fileDescriptor.fdflags)) {
          fileDescriptor.cursor = BigInt((await $fs.getContent(fileDescriptor.node)).byteLength);
        }
        bytesWritten = await $fs.writeFile(fileDescriptor.node, fileDescriptor.cursor, buffers);
        fileDescriptor.cursor = fileDescriptor.cursor + BigInt(bytesWritten);
      } else {
        bytesWritten = await $fs.writeCharacterDevice(fileDescriptor.node, buffers);
      }
      return bytesWritten;
    },
    async path_filestat_get(fileDescriptor, _flags, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      assignStat(result, target);
    },
    path_open(fileDescriptor, _dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        if (Oflags.creatOn(oflags8)) {
          throw new WasiError(Errno.perm);
        }
        throw new WasiError(Errno.noent);
      }
      if (target.filetype !== Filetype.directory && Oflags.directoryOn(oflags8)) {
        throw new WasiError(Errno.notdir);
      }
      if (Oflags.exclOn(oflags8)) {
        throw new WasiError(Errno.exist);
      }
      if (target.filetype === Filetype.regular_file && (Oflags.truncOn(oflags8) || Fdflags.appendOn(fdflags11) || Fdflags.syncOn(fdflags11))) {
        throw new WasiError(Errno.perm);
      }
      const write = (fs_rights_base & (Rights.fd_write | Rights.fd_datasync | Rights.fd_allocate | Rights.fd_filestat_set_size)) !== 0n;
      if (target.filetype === Filetype.regular_file && write) {
        throw new WasiError(Errno.perm);
      }
      let descriptor;
      switch (target.filetype) {
        case Filetype.regular_file:
          descriptor = new FileNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childFileRights(fs_rights_base, DirectoryOnlyBaseRights3), fdflags11, target.inode, target);
          break;
        case Filetype.directory:
          descriptor = new DirectoryNodeDescriptor(deviceId, fdProvider.next(), fileDescriptor.childDirectoryRights(fs_rights_base, FileOnlyBaseRights3), fs_rights_inheriting | DirectoryInheritingRights2, fdflags11, target.inode, target);
          break;
        case Filetype.character_device:
          let rights12 = fileDescriptor.childFileRights(fs_rights_base, FileOnlyBaseRights3) | Rights.fd_write;
          descriptor = new CharacterDeviceNodeDescriptor(deviceId, fdProvider.next(), rights12, fdflags11, target.inode, target);
          break;
      }
      if (descriptor === void 0) {
        throw new WasiError(Errno.noent);
      }
      return Promise.resolve(descriptor);
    },
    path_readlink(fileDescriptor, path) {
      assertDirectoryDescriptor(fileDescriptor);
      const target = $fs.findNode(fileDescriptor.node, path);
      if (target === void 0) {
        throw new WasiError(Errno.noent);
      }
      throw new WasiError(Errno.nolink);
    },
    fd_bytesAvailable(fileDescriptor) {
      assertFileDescriptor(fileDescriptor);
      return Promise.resolve(BigInts.max(0n, FileNode3.size(fileDescriptor.node) - fileDescriptor.cursor));
    }
  };
  return Object.assign({}, NoSysDeviceDriver, WritePermDeniedDeviceDriver, $driver);
}
var import_vscode7, paths, FileNode3, DirectoryNode3, CharacterDeviceNode, MemoryFileSystem, DirectoryBaseRights2, FileBaseRights2, DirectoryInheritingRights2, DirectoryOnlyBaseRights3, FileOnlyBaseRights3;
var init_memoryFileSystemDriver = __esm({
  "src/common/memoryFileSystemDriver.ts"() {
    "use strict";
    init_define_process();
    import_vscode7 = require("vscode");
    init_ral();
    init_deviceDriver();
    init_wasi();
    init_converter();
    init_fileSystem();
    init_streams();
    paths = ral_default().path;
    ((FileNode4) => {
      function create9(parent, inode6, name, time, content) {
        return {
          filetype: Filetype.regular_file,
          inode: inode6,
          name,
          ctime: time,
          mtime: time,
          atime: time,
          refs: 0,
          parent,
          content
        };
      }
      FileNode4.create = create9;
      function size(node) {
        if (node.content instanceof Uint8Array) {
          return BigInt(node.content.length);
        } else {
          return node.content.size;
        }
      }
      FileNode4.size = size;
    })(FileNode3 || (FileNode3 = {}));
    ((DirectoryNode4) => {
      function create9(parent, id, name, time) {
        return {
          filetype: Filetype.directory,
          inode: id,
          name,
          ctime: time,
          mtime: time,
          atime: time,
          refs: 0,
          parent,
          entries: /* @__PURE__ */ new Map()
        };
      }
      DirectoryNode4.create = create9;
      function size(node) {
        return BigInt((Math.trunc(node.entries.size * 24 / 4096) + 1) * 4096);
      }
      DirectoryNode4.size = size;
    })(DirectoryNode3 || (DirectoryNode3 = {}));
    ((CharacterDeviceNode2) => {
      function create9(parent, inode6, name, time, readable, writable) {
        return {
          filetype: Filetype.character_device,
          inode: inode6,
          name,
          ctime: time,
          mtime: time,
          atime: time,
          refs: 0,
          parent,
          readable,
          writable
        };
      }
      CharacterDeviceNode2.create = create9;
    })(CharacterDeviceNode || (CharacterDeviceNode = {}));
    MemoryFileSystem = class extends BaseFileSystem {
      constructor() {
        super(DirectoryNode3.create(void 0, 1n, "/", timeInNanoseconds(Date.now())));
        __publicField(this, "uri", import_vscode7.Uri.from({ scheme: "wasi-memfs", authority: ral_default().crypto.randomUUID() }));
      }
      createDirectory(path) {
        const dirname2 = paths.dirname(path);
        const basename2 = paths.basename(path);
        const parent = this.getDirectoryNode(dirname2);
        const node = DirectoryNode3.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()));
        parent.entries.set(basename2, node);
      }
      createFile(path, content) {
        const dirname2 = paths.dirname(path);
        const basename2 = paths.basename(path);
        const parent = this.getDirectoryNode(dirname2);
        const node = FileNode3.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), content);
        parent.entries.set(basename2, node);
      }
      createReadable(path) {
        const dirname2 = paths.dirname(path);
        const basename2 = paths.basename(path);
        const parent = this.getDirectoryNode(dirname2);
        const node = CharacterDeviceNode.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), new ReadableStream(), void 0);
        parent.entries.set(basename2, node);
        return node.readable;
      }
      createWritable(path, encoding) {
        const dirname2 = paths.dirname(path);
        const basename2 = paths.basename(path);
        const parent = this.getDirectoryNode(dirname2);
        const node = CharacterDeviceNode.create(parent, this.nextInode(), basename2, timeInNanoseconds(Date.now()), void 0, new WritableStream(encoding));
        parent.entries.set(basename2, node);
        return node.writable;
      }
      getDirectoryNode(path) {
        const result = this.findNode(path);
        if (result === void 0) {
          throw new Error(`ENOENT: no such directory ${path}`);
        }
        if (result.filetype !== Filetype.directory) {
          throw new Error(`ENOTDIR: not a directory ${path}`);
        }
        return result;
      }
      async readFile(node, offset, buffers) {
        const content = await this.getContent(node);
        return this.read(content, offset, buffers);
      }
      async readCharacterDevice(node, buffers) {
        const maxBytes = buffers.reduce((previousValue, current) => {
          return previousValue + current.byteLength;
        }, 0);
        const content = await node.writable.read("max", maxBytes);
        return this.read(content, 0n, buffers);
      }
      async writeFile(node, offset, buffers) {
        const content = await this.getContent(node);
        const [newContent, bytesWritten] = this.write(content, offset, buffers);
        node.content = newContent;
        return bytesWritten;
      }
      async writeCharacterDevice(node, buffers) {
        const allBytes = buffers.reduce((previousValue, current) => {
          return previousValue + current.byteLength;
        }, 0);
        const buffer = new Uint8Array(allBytes);
        let offset = 0;
        for (const b of buffers) {
          buffer.set(b, offset);
          offset += b.byteLength;
        }
        await node.readable.write(buffer);
        return allBytes;
      }
      async getContent(node) {
        if (node.content instanceof Uint8Array) {
          return Promise.resolve(node.content);
        } else {
          const result = await node.content.reader();
          node.content = result;
          return result;
        }
      }
      read(content, _offset, buffers) {
        let offset = BigInts.asNumber(_offset);
        let totalBytesRead = 0;
        for (const buffer of buffers) {
          const toRead = Math.min(buffer.length, content.byteLength - offset);
          buffer.set(content.subarray(offset, offset + toRead));
          totalBytesRead += toRead;
          if (toRead < buffer.length) {
            break;
          }
          offset += toRead;
        }
        return totalBytesRead;
      }
      write(content, _offset, buffers) {
        let offset = BigInts.asNumber(_offset);
        let bytesToWrite = 0;
        for (const bytes of buffers) {
          bytesToWrite += bytes.byteLength;
        }
        if (offset + bytesToWrite > content.byteLength) {
          const newContent = new Uint8Array(offset + bytesToWrite);
          newContent.set(content);
          content = newContent;
        }
        for (const bytes of buffers) {
          content.set(bytes, offset);
          offset += bytes.length;
        }
        return [content, bytesToWrite];
      }
    };
    DirectoryBaseRights2 = Rights.fd_readdir | Rights.path_filestat_get | Rights.fd_filestat_get | Rights.path_open | Rights.path_create_file | Rights.path_create_directory;
    FileBaseRights2 = Rights.fd_read | Rights.fd_seek | Rights.fd_tell | Rights.fd_advise | Rights.fd_filestat_get | Rights.poll_fd_readwrite;
    DirectoryInheritingRights2 = DirectoryBaseRights2 | FileBaseRights2;
    DirectoryOnlyBaseRights3 = DirectoryBaseRights2 & ~FileBaseRights2;
    FileOnlyBaseRights3 = FileBaseRights2 & DirectoryBaseRights2;
  }
});

// src/common/rootFileSystemDriver.ts
function create5(deviceId, rootFileDescriptors, mountPoints) {
  let $atim = BigInt(Date.now()) * 1000000n;
  let $mtim = $atim;
  let $ctim = $atim;
  function assertDirectoryDescriptor(fileDescriptor) {
    if (fileDescriptor.fileType !== Filetype.directory) {
      throw new WasiError(Errno.badf);
    }
  }
  function createFileDescriptor(fd11, inode6) {
    return new DirectoryFileDescriptor3(deviceId, fd11, DirectoryBaseRights3, DirectoryInheritingRights3, 0, inode6);
  }
  function createRootFileDescriptor(fd11) {
    return createFileDescriptor(fd11, $fs.root.inode);
  }
  const $fs = new VirtualRootFileSystem(deviceId);
  for (const [filepath, driver] of mountPoints) {
    $fs.addMountPoint(filepath, driver);
  }
  const $driver = {
    kind: "fileSystem" /* fileSystem */,
    id: deviceId,
    uri: import_vscode8.Uri.from({ scheme: "wasi-root", path: "/" }),
    makeVirtualPath(deviceDriver, filepath) {
      return $fs.makeVirtualPath(deviceDriver, filepath);
    },
    getDeviceDriver(path) {
      return $fs.getDeviceDriver(path);
    },
    getMountPoint(uri2) {
      return $fs.getMountPoint(uri2);
    },
    joinPath() {
      return void 0;
    },
    createStdioFileDescriptor() {
      throw new Error(`Virtual root FS can't provide stdio file descriptors`);
    },
    fd_create_prestat_fd(fd11) {
      return Promise.resolve(createRootFileDescriptor(fd11));
    },
    fd_close(_fileDescriptor) {
      return Promise.resolve();
    },
    fd_fdstat_get(fileDescriptor, result) {
      result.fs_filetype = fileDescriptor.fileType;
      result.fs_flags = fileDescriptor.fdflags;
      result.fs_rights_base = fileDescriptor.rights_base;
      result.fs_rights_inheriting = fileDescriptor.rights_inheriting;
      return Promise.resolve();
    },
    fd_fdstat_set_flags(fileDescriptor, fdflags11) {
      fileDescriptor.fdflags = fdflags11;
      return Promise.resolve();
    },
    fd_filestat_get(fileDescriptor, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const node = $fs.getNode(fileDescriptor.inode);
      if (node.kind === 1 /* MountPoint */) {
        throw new WasiError(Errno.badf);
      }
      result.dev = fileDescriptor.deviceId;
      result.ino = fileDescriptor.inode;
      result.filetype = fileDescriptor.fileType;
      result.nlink = 1n;
      result.size = BigInt(node.entries.size);
      result.atim = $atim;
      result.mtim = $mtim;
      result.ctim = $ctim;
      return Promise.resolve();
    },
    fd_filestat_set_times(_fileDescriptor, atim, mtim, _fst_flags) {
      $atim = atim;
      $mtim = mtim;
      return Promise.resolve();
    },
    async fd_readdir(fileDescriptor) {
      assertDirectoryDescriptor(fileDescriptor);
      const result = [];
      const node = $fs.getNode(fileDescriptor.inode);
      if (node.kind === 1 /* MountPoint */) {
        throw new WasiError(Errno.badf);
      }
      for (const child of node.entries.values()) {
        result.push({ d_name: child.name, d_type: Filetype.directory, d_ino: child.inode });
      }
      return result;
    },
    async path_filestat_get(fileDescriptor, flags, path, result) {
      assertDirectoryDescriptor(fileDescriptor);
      const parentNode = $fs.getNode(fileDescriptor.inode);
      if ($fs.isRoot(parentNode) && (path === "." || path === ".." || path === "/")) {
        return this.fd_filestat_get(rootFileDescriptors.getRoot($this), result);
      }
      const [node, pathRemainder] = $fs.findNode(parentNode, path);
      if (node.kind === 1 /* MountPoint */) {
        const driver = node.deviceDriver;
        const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
        if (rootFileDescriptor === void 0) {
          throw new WasiError(Errno.badf);
        }
        return driver.path_filestat_get(rootFileDescriptor, flags, pathRemainder, result);
      }
      result.dev = fileDescriptor.deviceId;
      result.ino = node.inode;
      result.filetype = Filetype.directory;
      result.nlink = 1n;
      result.size = BigInt(node.entries.size);
      result.atim = $atim;
      result.mtim = $mtim;
      result.ctim = $ctim;
      return Promise.resolve();
    },
    async path_open(parentDescriptor, dirflags, path, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider) {
      assertDirectoryDescriptor(parentDescriptor);
      const parentNode = $fs.getNode(parentDescriptor.inode);
      const [node, pathRemainder] = $fs.findNode(parentNode, path);
      if (node.kind === 1 /* MountPoint */) {
        const driver = node.deviceDriver;
        const rootFileDescriptor = rootFileDescriptors.getRoot(driver);
        if (rootFileDescriptor === void 0) {
          throw new WasiError(Errno.noent);
        }
        return driver.path_open(rootFileDescriptor, dirflags, pathRemainder, oflags8, fs_rights_base, fs_rights_inheriting, fdflags11, fdProvider);
      }
      return createFileDescriptor(fdProvider.next(), node.inode);
    }
  };
  const $this = Object.assign({}, NoSysDeviceDriver, $driver, WritePermDeniedDeviceDriver);
  return $this;
}
var import_vscode8, DirectoryBaseRights3, FileBaseRights3, DirectoryInheritingRights3, DirectoryFileDescriptor3, VirtualDirectoryNode, MountPointNode, _VirtualRootFileSystem, VirtualRootFileSystem;
var init_rootFileSystemDriver = __esm({
  "src/common/rootFileSystemDriver.ts"() {
    "use strict";
    init_define_process();
    import_vscode8 = require("vscode");
    init_deviceDriver();
    init_fileDescriptor();
    init_wasi();
    init_wasi();
    init_ral();
    DirectoryBaseRights3 = Rights.fd_fdstat_set_flags | Rights.path_create_directory | Rights.path_create_file | Rights.path_link_source | Rights.path_link_target | Rights.path_open | Rights.fd_readdir | Rights.path_readlink | Rights.path_rename_source | Rights.path_rename_target | Rights.path_filestat_get | Rights.path_filestat_set_size | Rights.path_filestat_set_times | Rights.fd_filestat_get | Rights.fd_filestat_set_times | Rights.path_remove_directory | Rights.path_unlink_file | Rights.path_symlink;
    FileBaseRights3 = Rights.fd_datasync | Rights.fd_read | Rights.fd_seek | Rights.fd_fdstat_set_flags | Rights.fd_sync | Rights.fd_tell | Rights.fd_write | Rights.fd_advise | Rights.fd_allocate | Rights.fd_filestat_get | Rights.fd_filestat_set_size | Rights.fd_filestat_set_times | Rights.poll_fd_readwrite;
    DirectoryInheritingRights3 = DirectoryBaseRights3 | FileBaseRights3;
    DirectoryFileDescriptor3 = class _DirectoryFileDescriptor extends BaseFileDescriptor {
      constructor(deviceId, fd11, rights_base, rights_inheriting, fdflags11, inode6) {
        super(deviceId, fd11, Filetype.directory, rights_base, rights_inheriting, fdflags11, inode6);
      }
      with(change) {
        return new _DirectoryFileDescriptor(this.deviceId, change.fd, this.rights_base, this.rights_inheriting, this.fdflags, this.inode);
      }
    };
    ((VirtualDirectoryNode2) => {
      function create9(id, parent, name) {
        return {
          kind: 0 /* VirtualDirectory */,
          inode: id,
          parent,
          name,
          entries: /* @__PURE__ */ new Map()
        };
      }
      VirtualDirectoryNode2.create = create9;
    })(VirtualDirectoryNode || (VirtualDirectoryNode = {}));
    ((MountPointNode2) => {
      function create9(id, parent, name, deviceDriver) {
        return {
          kind: 1 /* MountPoint */,
          inode: id,
          parent,
          name,
          deviceDriver
        };
      }
      MountPointNode2.create = create9;
    })(MountPointNode || (MountPointNode = {}));
    _VirtualRootFileSystem = class _VirtualRootFileSystem {
      constructor(deviceId) {
        __publicField(this, "deviceId");
        __publicField(this, "inodes");
        __publicField(this, "root");
        __publicField(this, "deviceDrivers");
        __publicField(this, "mountPoints");
        this.deviceId = deviceId;
        this.inodes = /* @__PURE__ */ new Map();
        this.root = VirtualDirectoryNode.create(_VirtualRootFileSystem.inodeCounter++, void 0, "/");
        this.inodes.set(this.root.inode, this.root);
        this.deviceDrivers = /* @__PURE__ */ new Map();
        this.mountPoints = /* @__PURE__ */ new Map();
      }
      isRoot(node) {
        return node.inode === this.root.inode;
      }
      addMountPoint(filepath, deviceDriver) {
        if (filepath.length === 0) {
          throw new Error("Cannot mount root");
        }
        const path = ral_default().path;
        if (filepath.charAt(0) !== path.sep) {
          throw new Error(`Cannot mount relative path: ${filepath}`);
        }
        const segments = filepath.split(path.sep);
        segments.shift();
        let current = this.root;
        for (let i = 0; i < segments.length; i++) {
          if (current.kind === 1 /* MountPoint */) {
            throw new Error(`Cannot create virtual folder over mount point: ${path.sep}${segments.slice(0, i + 1).join(path.sep)}`);
          }
          const segment = segments[i];
          if (i === segments.length - 1) {
            const child = MountPointNode.create(_VirtualRootFileSystem.inodeCounter++, current, segment, deviceDriver);
            this.inodes.set(child.inode, child);
            current.entries.set(segment, child);
            this.deviceDrivers.set(deviceDriver, child);
            this.mountPoints.set(filepath, child);
          } else {
            let child = current.entries.get(segment);
            if (child === void 0) {
              child = VirtualDirectoryNode.create(_VirtualRootFileSystem.inodeCounter++, current, segment);
              current.entries.set(segment, child);
              this.inodes.set(child.inode, child);
            }
            current = child;
          }
        }
      }
      getNode(inode6) {
        const node = this.inodes.get(inode6);
        if (node === void 0) {
          throw new WasiError(Errno.badf);
        }
        return node;
      }
      findNode(parentNode, filePath) {
        const path = ral_default().path;
        filePath = path.normalize(filePath);
        if (filePath === "/") {
          return [this.root, filePath];
        } else if (filePath === ".") {
          return parentNode.kind === 0 /* VirtualDirectory */ ? [parentNode, void 0] : [parentNode, filePath];
        } else if (filePath === "..") {
          if (parentNode.parent === void 0) {
            return [this.root, void 0];
          } else {
            return [parentNode.parent, void 0];
          }
        }
        const segments = filePath.split(path.sep);
        if (segments[0] === "") {
          if (parentNode !== this.root) {
            throw new WasiError(Errno.noent);
          }
          segments.shift();
        }
        let current = parentNode;
        for (let i = 0; i < segments.length; i++) {
          if (current.kind === 1 /* MountPoint */) {
            return [current, path.join(...segments.slice(i))];
          }
          const segment = segments[i];
          const child = current.entries.get(segment);
          if (child === void 0) {
            throw new WasiError(Errno.noent);
          } else if (i === segments.length - 1) {
            return child.kind === 0 /* VirtualDirectory */ ? [child, void 0] : [child, "."];
          }
          current = child;
        }
        throw new WasiError(Errno.noent);
      }
      makeVirtualPath(deviceDriver, filepath) {
        const node = this.deviceDrivers.get(deviceDriver);
        if (node === void 0) {
          return void 0;
        }
        const nodePath = this.getPath(node);
        return ral_default().path.join(nodePath, filepath);
      }
      getDeviceDriver(path) {
        const [node, relativePath] = this.findNode(this.root, path);
        if (node.kind === 1 /* MountPoint */) {
          return [node.deviceDriver, relativePath];
        } else {
          return [void 0, path];
        }
      }
      getMountPoint(uri2) {
        const uriStr = uri2.toString();
        for (const [mountPoint, node] of this.mountPoints) {
          const root = node.deviceDriver.uri;
          const rootStr = root.toString();
          if (uriStr === rootStr || uriStr.startsWith(rootStr) && (rootStr.charAt(rootStr.length - 1) === "/" || uriStr.charAt(rootStr.length) === "/")) {
            return [mountPoint, root];
          }
        }
        return [void 0, uri2];
      }
      getPath(inode6) {
        const parts = [];
        let current = inode6;
        do {
          parts.push(current.name);
          current = current.parent;
        } while (current !== void 0);
        return ral_default().path.join(...parts.reverse());
      }
    };
    __publicField(_VirtualRootFileSystem, "inodeCounter", 1n);
    VirtualRootFileSystem = _VirtualRootFileSystem;
  }
});

// src/common/kernel.ts
function getSegments(path) {
  if (path.charAt(0) === "/") {
    path = path.substring(1);
  }
  if (path.charAt(path.length - 1) === "/") {
    path = path.substring(0, path.length - 1);
  }
  return path.normalize().split("/");
}
var import_vscode9, DeviceDriversImpl, LocalDeviceDrivers, ExtensionDataFileSystem, FileSystem3, MapDirDescriptors, FileSystems, WasiKernel, kernel_default;
var init_kernel = __esm({
  "src/common/kernel.ts"() {
    "use strict";
    init_define_process();
    import_vscode9 = require("vscode");
    init_ral();
    init_wasi();
    init_consoleDriver();
    init_vscodeFileSystemDriver();
    init_extLocFileSystemDriver();
    init_memoryFileSystemDriver();
    init_rootFileSystemDriver();
    DeviceDriversImpl = class {
      constructor() {
        __publicField(this, "devices");
        __publicField(this, "devicesByUri");
        this.devices = /* @__PURE__ */ new Map();
        this.devicesByUri = /* @__PURE__ */ new Map();
      }
      add(driver) {
        this.devices.set(driver.id, driver);
        this.devicesByUri.set(driver.uri.toString(true), driver);
      }
      has(id) {
        return this.devices.has(id);
      }
      hasByUri(uri2) {
        return this.devicesByUri.has(uri2.toString(true));
      }
      get(id) {
        const driver = this.devices.get(id);
        if (driver === void 0) {
          throw new WasiError(Errno.nxio);
        }
        return driver;
      }
      getByUri(uri2) {
        const driver = this.devicesByUri.get(uri2.toString(true));
        if (driver === void 0) {
          throw new WasiError(Errno.nxio);
        }
        return driver;
      }
      remove(id) {
        const driver = this.devices.get(id);
        if (driver === void 0) {
          throw new WasiError(Errno.nxio);
        }
        this.devices.delete(id);
        this.devicesByUri.delete(driver.uri.toString(true));
      }
      removeByUri(uri2) {
        const key = uri2.toString(true);
        const driver = this.devicesByUri.get(key);
        if (driver === void 0) {
          throw new WasiError(Errno.nxio);
        }
        this.devices.delete(driver.id);
        this.devicesByUri.delete(key);
      }
      get size() {
        return this.devices.size;
      }
      values() {
        return this.devices.values();
      }
      entries() {
        return this.devices.entries();
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
    LocalDeviceDrivers = class {
      constructor(next) {
        __publicField(this, "nextDrivers");
        __publicField(this, "devices");
        __publicField(this, "devicesByUri");
        this.nextDrivers = next;
        this.devices = /* @__PURE__ */ new Map();
        this.devicesByUri = /* @__PURE__ */ new Map();
      }
      add(driver) {
        this.devices.set(driver.id, driver);
        this.devicesByUri.set(driver.uri.toString(true), driver);
      }
      has(id) {
        if (this.nextDrivers.has(id)) {
          return true;
        }
        return this.devices.has(id);
      }
      hasByUri(uri2) {
        if (this.nextDrivers.hasByUri(uri2)) {
          return true;
        }
        return this.devicesByUri.has(uri2.toString(true));
      }
      get(id) {
        const result = this.devices.get(id);
        if (result !== void 0) {
          return result;
        }
        return this.nextDrivers.get(id);
      }
      getByUri(uri2) {
        const result = this.devicesByUri.get(uri2.toString(true));
        if (result !== void 0) {
          return result;
        }
        return this.nextDrivers.getByUri(uri2);
      }
      remove(id) {
        const driver = this.devices.get(id);
        if (driver !== void 0) {
          this.devices.delete(id);
          this.devicesByUri.delete(driver.uri.toString(true));
          return;
        }
        this.nextDrivers.remove(id);
      }
      removeByUri(uri2) {
        const key = uri2.toString(true);
        const driver = this.devicesByUri.get(key);
        if (driver !== void 0) {
          this.devices.delete(driver.id);
          this.devicesByUri.delete(key);
          return;
        }
        this.nextDrivers.removeByUri(uri2);
      }
      get size() {
        return this.devices.size + this.nextDrivers.size;
      }
      entries() {
        let local = this.devices.entries();
        const next = this.nextDrivers.entries();
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (local !== void 0) {
              const result = local.next();
              if (!result.done) {
                return result;
              }
              local = void 0;
            }
            return next.next();
          }
        };
        return iterator;
      }
      values() {
        let local = this.devices.values();
        const next = this.nextDrivers.values();
        const iterator = {
          [Symbol.iterator]: () => {
            return iterator;
          },
          next: () => {
            if (local !== void 0) {
              const result = local.next();
              if (!result.done) {
                return result;
              }
              local = void 0;
            }
            return next.next();
          }
        };
        return iterator;
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
    ((ExtensionDataFileSystem2) => {
      function is(value) {
        const candidate = value;
        return candidate && candidate.kind === "extensionData" && typeof candidate.id === "string" && typeof candidate.path === "string" && typeof candidate.mountPoint === "string";
      }
      ExtensionDataFileSystem2.is = is;
    })(ExtensionDataFileSystem || (ExtensionDataFileSystem = {}));
    ((FileSystem4) => {
      function is(value) {
        return ExtensionDataFileSystem.is(value);
      }
      FileSystem4.is = is;
    })(FileSystem3 || (FileSystem3 = {}));
    ((MapDirDescriptors2) => {
      function isExtensionLocation(descriptor) {
        return descriptor.kind === "extensionLocation";
      }
      MapDirDescriptors2.isExtensionLocation = isExtensionLocation;
      function isMemoryDescriptor(descriptor) {
        return descriptor.kind === "memoryFileSystem";
      }
      MapDirDescriptors2.isMemoryDescriptor = isMemoryDescriptor;
      function isVSCodeFileSystemDescriptor(descriptor) {
        return descriptor.kind === "vscodeFileSystem";
      }
      MapDirDescriptors2.isVSCodeFileSystemDescriptor = isVSCodeFileSystemDescriptor;
      function getExtensionLocationKey(descriptor) {
        return import_vscode9.Uri.joinPath(descriptor.extension.extensionUri, ...getSegments(descriptor.path));
      }
      MapDirDescriptors2.getExtensionLocationKey = getExtensionLocationKey;
      function getMemoryKey(descriptor) {
        return descriptor.fileSystem.uri;
      }
      MapDirDescriptors2.getMemoryKey = getMemoryKey;
      function getVScodeFileSystemKey(descriptor) {
        return descriptor.uri;
      }
      MapDirDescriptors2.getVScodeFileSystemKey = getVScodeFileSystemKey;
      function key(descriptor) {
        switch (descriptor.kind) {
          case "extensionLocation":
            return getExtensionLocationKey(descriptor);
          case "memoryFileSystem":
            return getMemoryKey(descriptor);
          case "vscodeFileSystem":
            return getVScodeFileSystemKey(descriptor);
          default:
            throw new Error(`Unknown MapDirDescriptor kind ${JSON.stringify(descriptor, void 0, 0)}`);
        }
      }
      MapDirDescriptors2.key = key;
      function getDescriptors(descriptors) {
        const extensions2 = [];
        const vscodeFileSystems = [];
        const memoryFileSystems = [];
        if (descriptors === void 0) {
          return { extensions: extensions2, vscodeFileSystems, memoryFileSystems };
        }
        for (const descriptor of descriptors) {
          if (descriptor.kind === "workspaceFolder") {
            const folders = import_vscode9.workspace.workspaceFolders;
            if (folders !== void 0) {
              if (folders.length === 1) {
                vscodeFileSystems.push(mapWorkspaceFolder(folders[0], true));
              } else {
                for (const folder of folders) {
                  vscodeFileSystems.push(mapWorkspaceFolder(folder, false));
                }
              }
            }
          } else if (descriptor.kind === "extensionLocation") {
            extensions2.push(descriptor);
          } else if (descriptor.kind === "vscodeFileSystem") {
            vscodeFileSystems.push(descriptor);
          } else if (descriptor.kind === "memoryFileSystem") {
            memoryFileSystems.push(descriptor);
          }
        }
        return { extensions: extensions2, vscodeFileSystems, memoryFileSystems };
      }
      MapDirDescriptors2.getDescriptors = getDescriptors;
      function mapWorkspaceFolder(folder, single) {
        const path = ral_default().path;
        const mountPoint = single ? path.join(path.sep, "workspace") : path.join(path.sep, "workspaces", folder.name);
        return { kind: "vscodeFileSystem", uri: folder.uri, mountPoint };
      }
    })(MapDirDescriptors || (MapDirDescriptors = {}));
    FileSystems = class {
      constructor() {
        __publicField(this, "contributionIdToUri");
        __publicField(this, "contributedFileSystems");
        __publicField(this, "fileSystemDeviceDrivers");
        this.contributionIdToUri = /* @__PURE__ */ new Map();
        this.contributedFileSystems = /* @__PURE__ */ new Map();
        this.fileSystemDeviceDrivers = /* @__PURE__ */ new Map();
        this.parseWorkspaceFolders();
        import_vscode9.workspace.onDidChangeWorkspaceFolders((event2) => this.handleWorkspaceFoldersChanged(event2));
        const fileSystems = this.parseFileSystems();
        for (const fileSystem of fileSystems) {
          this.contributedFileSystems.set(fileSystem.id.toString(), fileSystem.mapDir);
          this.contributionIdToUri.set(fileSystem.contributionId, fileSystem.id);
        }
        import_vscode9.extensions.onDidChange(() => this.handleExtensionsChanged());
      }
      async getFileSystem(uri2) {
        const key = uri2.toString();
        let result = this.fileSystemDeviceDrivers.get(key);
        if (result !== void 0) {
          return result;
        }
        const mapDir = this.contributedFileSystems.get(key);
        if (mapDir !== void 0) {
          if (mapDir.kind === "extensionLocation") {
            try {
              const result2 = await this.createExtensionLocationFileSystem(mapDir);
              this.fileSystemDeviceDrivers.set(key, result2);
            } catch (error) {
              return void 0;
            }
          }
        }
        return void 0;
      }
      async createRootFileSystem(fileDescriptors, descriptors) {
        const fileSystems = [];
        const preOpens = /* @__PURE__ */ new Map();
        const { extensions: extensions2, vscodeFileSystems, memoryFileSystems } = MapDirDescriptors.getDescriptors(descriptors);
        if (extensions2.length > 0) {
          for (const descriptor of extensions2) {
            const key = MapDirDescriptors.getExtensionLocationKey(descriptor);
            let fs = this.fileSystemDeviceDrivers.get(key.toString());
            if (fs === void 0) {
              fs = await this.createExtensionLocationFileSystem(descriptor);
              this.fileSystemDeviceDrivers.set(key.toString(), fs);
            }
            fileSystems.push(fs);
            preOpens.set(descriptor.mountPoint, fs);
          }
        }
        if (vscodeFileSystems.length > 0) {
          for (const descriptor of vscodeFileSystems) {
            const key = MapDirDescriptors.getVScodeFileSystemKey(descriptor);
            let fs = this.fileSystemDeviceDrivers.get(key.toString());
            if (fs === void 0) {
              fs = create2(WasiKernel.nextDeviceId(), descriptor.uri, !(import_vscode9.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
              this.fileSystemDeviceDrivers.set(key.toString(), fs);
            }
            fileSystems.push(fs);
            preOpens.set(descriptor.mountPoint, fs);
          }
        }
        if (memoryFileSystems.length > 0) {
          for (const descriptor of memoryFileSystems) {
            const fs = create4(WasiKernel.nextDeviceId(), descriptor.fileSystem);
            fileSystems.push(fs);
            preOpens.set(descriptor.mountPoint, fs);
          }
        }
        let needsRootFs = false;
        for (const mountPoint of preOpens.keys()) {
          if (mountPoint === "/") {
            if (preOpens.size > 1) {
              throw new Error(`Cannot mount root directory when other directories are mounted as well.`);
            }
          } else {
            needsRootFs = true;
          }
        }
        const deviceDrivers = new DeviceDriversImpl();
        let result;
        if (needsRootFs) {
          const mountPoints = new Map(Array.from(preOpens.entries()));
          const fs = create5(WasiKernel.nextDeviceId(), fileDescriptors, mountPoints);
          preOpens.set("/", fs);
          fileSystems.push(fs);
          result = { kind: "virtual", fileSystem: fs, deviceDrivers, preOpens };
        } else {
          result = { kind: "single", fileSystem: fileSystems[0], deviceDrivers, preOpens };
        }
        for (const fs of fileSystems) {
          deviceDrivers.add(fs);
        }
        return result;
      }
      async getOrCreateFileSystemByDescriptor(deviceDrivers, descriptor, manage = 3 /* default */) {
        const key = MapDirDescriptors.key(descriptor);
        if (deviceDrivers.hasByUri(key)) {
          return deviceDrivers.getByUri(key);
        }
        let result = this.fileSystemDeviceDrivers.get(key.toString());
        if (result !== void 0) {
          deviceDrivers.add(result);
          return result;
        }
        if (MapDirDescriptors.isExtensionLocation(descriptor)) {
          result = await this.createExtensionLocationFileSystem(descriptor);
          if (manage === 3 /* default */) {
            manage = 2 /* yes */;
          }
        } else if (MapDirDescriptors.isMemoryDescriptor(descriptor)) {
          result = create4(WasiKernel.nextDeviceId(), descriptor.fileSystem);
          if (manage === 3 /* default */) {
            manage = 1 /* no */;
          }
        } else if (MapDirDescriptors.isVSCodeFileSystemDescriptor(descriptor)) {
          result = create2(WasiKernel.nextDeviceId(), descriptor.uri, !(import_vscode9.workspace.fs.isWritableFileSystem(descriptor.uri.scheme) ?? true));
          if (manage === 3 /* default */) {
            manage = 2 /* yes */;
          }
        }
        if (result !== void 0 && manage === 2 /* yes */) {
          this.fileSystemDeviceDrivers.set(key.toString(), result);
        }
        if (result === void 0) {
          throw new Error(`Unable to create file system for ${JSON.stringify(descriptor, void 0, 0)}`);
        }
        deviceDrivers.add(result);
        return result;
      }
      parseFileSystems() {
        const result = [];
        for (const extension of import_vscode9.extensions.all) {
          const packageJSON = extension.packageJSON;
          const fileSystems = packageJSON?.contributes?.wasm?.fileSystems;
          if (fileSystems !== void 0) {
            for (const contribution of fileSystems) {
              if (ExtensionDataFileSystem.is(contribution)) {
                const mapDir = {
                  kind: "extensionLocation",
                  extension,
                  path: contribution.path,
                  mountPoint: contribution.mountPoint
                };
                const id = import_vscode9.Uri.joinPath(extension.extensionUri, ...getSegments(contribution.path));
                result.push({ id, contributionId: contribution.id, mapDir });
              }
            }
          }
        }
        return result;
      }
      handleExtensionsChanged() {
        const oldFileSystems = new Map(this.contributedFileSystems.entries());
        const newFileSystems = new Map(this.parseFileSystems().map((fileSystem) => [fileSystem.id.toString(), fileSystem.mapDir]));
        const added = /* @__PURE__ */ new Map();
        for (const [id, newFileSystem] of newFileSystems) {
          if (oldFileSystems.has(id)) {
            oldFileSystems.delete(id);
          } else {
            added.set(id, newFileSystem);
          }
        }
        for (const [id, add] of added) {
          this.contributedFileSystems.set(id, add);
        }
        for (const id of oldFileSystems.keys()) {
          this.contributedFileSystems.delete(id);
          this.fileSystemDeviceDrivers.delete(id);
        }
      }
      parseWorkspaceFolders() {
        const folders = import_vscode9.workspace.workspaceFolders;
        if (folders !== void 0) {
          for (const folder of folders) {
            const key = folder.uri.toString();
            if (!this.fileSystemDeviceDrivers.has(key)) {
              const driver = create2(WasiKernel.nextDeviceId(), folder.uri, !(import_vscode9.workspace.fs.isWritableFileSystem(folder.uri.scheme) ?? true));
              this.fileSystemDeviceDrivers.set(key, driver);
            }
          }
        }
      }
      handleWorkspaceFoldersChanged(event2) {
        for (const added of event2.added) {
          const key = added.uri.toString();
          if (!this.fileSystemDeviceDrivers.has(key)) {
            const driver = create2(WasiKernel.nextDeviceId(), added.uri, !(import_vscode9.workspace.fs.isWritableFileSystem(added.uri.scheme) ?? true));
            this.fileSystemDeviceDrivers.set(key, driver);
          }
        }
        for (const removed of event2.removed) {
          const key = removed.uri.toString();
          this.fileSystemDeviceDrivers.delete(key);
        }
      }
      async createExtensionLocationFileSystem(descriptor) {
        let extensionUri = descriptor.extension.extensionUri;
        extensionUri = extensionUri.with({ path: ral_default().path.join(extensionUri.path, descriptor.path) });
        const paths2 = ral_default().path;
        const basename2 = paths2.basename(descriptor.path);
        const dirname2 = paths2.dirname(descriptor.path);
        const dirDumpFileUri = import_vscode9.Uri.joinPath(descriptor.extension.extensionUri, dirname2, `${basename2}.dir.json`);
        try {
          const content = await import_vscode9.workspace.fs.readFile(dirDumpFileUri);
          const dirDump = JSON.parse(ral_default().TextDecoder.create().decode(content));
          const extensionFS = create3(WasiKernel.nextDeviceId(), extensionUri, dirDump);
          return extensionFS;
        } catch (error) {
          ral_default().console.error(`Failed to read directory dump file ${dirDumpFileUri.toString()}: ${error}`);
          throw error;
        }
      }
    };
    ((WasiKernel2) => {
      let deviceCounter = 1n;
      function nextDeviceId() {
        return deviceCounter++;
      }
      WasiKernel2.nextDeviceId = nextDeviceId;
      const fileSystems = new FileSystems();
      function getOrCreateFileSystemByDescriptor(deviceDrivers2, descriptor) {
        return fileSystems.getOrCreateFileSystemByDescriptor(deviceDrivers2, descriptor);
      }
      WasiKernel2.getOrCreateFileSystemByDescriptor = getOrCreateFileSystemByDescriptor;
      function createRootFileSystem(fileDescriptors, descriptors) {
        return fileSystems.createRootFileSystem(fileDescriptors, descriptors);
      }
      WasiKernel2.createRootFileSystem = createRootFileSystem;
      WasiKernel2.deviceDrivers = new DeviceDriversImpl();
      WasiKernel2.console = create(nextDeviceId());
      WasiKernel2.deviceDrivers.add(WasiKernel2.console);
      function createLocalDeviceDrivers() {
        return new LocalDeviceDrivers(WasiKernel2.deviceDrivers);
      }
      WasiKernel2.createLocalDeviceDrivers = createLocalDeviceDrivers;
    })(WasiKernel || (WasiKernel = {}));
    kernel_default = WasiKernel;
  }
});

// ../node_modules/mocha/mocha.js
var mocha_exports = {};
var init_mocha = __esm({
  "../node_modules/mocha/mocha.js"() {
    init_define_process();
    (function(global2, factory) {
      typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, global2.mocha = factory());
    })(void 0, (function() {
      "use strict";
      var global$1 = typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {};
      function defaultSetTimout() {
        throw new Error("setTimeout has not been defined");
      }
      function defaultClearTimeout() {
        throw new Error("clearTimeout has not been defined");
      }
      var cachedSetTimeout = defaultSetTimout;
      var cachedClearTimeout = defaultClearTimeout;
      if (typeof global$1.setTimeout === "function") {
        cachedSetTimeout = setTimeout;
      }
      if (typeof global$1.clearTimeout === "function") {
        cachedClearTimeout = clearTimeout;
      }
      function runTimeout(fun) {
        if (cachedSetTimeout === setTimeout) {
          return setTimeout(fun, 0);
        }
        if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
          cachedSetTimeout = setTimeout;
          return setTimeout(fun, 0);
        }
        try {
          return cachedSetTimeout(fun, 0);
        } catch (e) {
          try {
            return cachedSetTimeout.call(null, fun, 0);
          } catch (e2) {
            return cachedSetTimeout.call(this, fun, 0);
          }
        }
      }
      function runClearTimeout(marker) {
        if (cachedClearTimeout === clearTimeout) {
          return clearTimeout(marker);
        }
        if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
          cachedClearTimeout = clearTimeout;
          return clearTimeout(marker);
        }
        try {
          return cachedClearTimeout(marker);
        } catch (e) {
          try {
            return cachedClearTimeout.call(null, marker);
          } catch (e2) {
            return cachedClearTimeout.call(this, marker);
          }
        }
      }
      var queue = [];
      var draining = false;
      var currentQueue;
      var queueIndex = -1;
      function cleanUpNextTick() {
        if (!draining || !currentQueue) {
          return;
        }
        draining = false;
        if (currentQueue.length) {
          queue = currentQueue.concat(queue);
        } else {
          queueIndex = -1;
        }
        if (queue.length) {
          drainQueue();
        }
      }
      function drainQueue() {
        if (draining) {
          return;
        }
        var timeout2 = runTimeout(cleanUpNextTick);
        draining = true;
        var len = queue.length;
        while (len) {
          currentQueue = queue;
          queue = [];
          while (++queueIndex < len) {
            if (currentQueue) {
              currentQueue[queueIndex].run();
            }
          }
          queueIndex = -1;
          len = queue.length;
        }
        currentQueue = null;
        draining = false;
        runClearTimeout(timeout2);
      }
      function nextTick(fun) {
        var args = new Array(arguments.length - 1);
        if (arguments.length > 1) {
          for (var i = 1; i < arguments.length; i++) {
            args[i - 1] = arguments[i];
          }
        }
        queue.push(new Item(fun, args));
        if (queue.length === 1 && !draining) {
          runTimeout(drainQueue);
        }
      }
      function Item(fun, array) {
        this.fun = fun;
        this.array = array;
      }
      Item.prototype.run = function() {
        this.fun.apply(null, this.array);
      };
      var title$1 = "browser";
      var platform = "browser";
      var browser$1 = true;
      var env = {};
      var argv = [];
      var version = "";
      var versions = {};
      var release = {};
      var config = {};
      function noop() {
      }
      var on$1 = noop;
      var addListener = noop;
      var once = noop;
      var off = noop;
      var removeListener = noop;
      var removeAllListeners = noop;
      var emit = noop;
      function binding(name) {
        throw new Error("process.binding is not supported");
      }
      function cwd() {
        return "/";
      }
      function chdir(dir) {
        throw new Error("process.chdir is not supported");
      }
      function umask() {
        return 0;
      }
      var performance = global$1.performance || {};
      var performanceNow = performance.now || performance.mozNow || performance.msNow || performance.oNow || performance.webkitNow || function() {
        return (/* @__PURE__ */ new Date()).getTime();
      };
      function hrtime(previousTimestamp) {
        var clocktime = performanceNow.call(performance) * 1e-3;
        var seconds = Math.floor(clocktime);
        var nanoseconds = Math.floor(clocktime % 1 * 1e9);
        if (previousTimestamp) {
          seconds = seconds - previousTimestamp[0];
          nanoseconds = nanoseconds - previousTimestamp[1];
          if (nanoseconds < 0) {
            seconds--;
            nanoseconds += 1e9;
          }
        }
        return [seconds, nanoseconds];
      }
      var startTime = /* @__PURE__ */ new Date();
      function uptime() {
        var currentTime = /* @__PURE__ */ new Date();
        var dif = currentTime - startTime;
        return dif / 1e3;
      }
      var browser$1$1 = {
        nextTick,
        title: title$1,
        browser: browser$1,
        env,
        argv,
        version,
        versions,
        on: on$1,
        addListener,
        once,
        off,
        removeListener,
        removeAllListeners,
        emit,
        binding,
        cwd,
        chdir,
        umask,
        hrtime,
        platform,
        release,
        config,
        uptime
      };
      var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
      function getDefaultExportFromCjs(x) {
        return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
      }
      function getAugmentedNamespace(n) {
        if (Object.prototype.hasOwnProperty.call(n, "__esModule")) return n;
        var f = n.default;
        if (typeof f == "function") {
          var a = function a2() {
            var isInstance = false;
            try {
              isInstance = this instanceof a2;
            } catch {
            }
            if (isInstance) {
              return Reflect.construct(f, arguments, this.constructor);
            }
            return f.apply(this, arguments);
          };
          a.prototype = f.prototype;
        } else a = {};
        Object.defineProperty(a, "__esModule", { value: true });
        Object.keys(n).forEach(function(k) {
          var d = Object.getOwnPropertyDescriptor(n, k);
          Object.defineProperty(a, k, d.get ? d : {
            enumerable: true,
            get: function() {
              return n[k];
            }
          });
        });
        return a;
      }
      var domain;
      function EventHandlers() {
      }
      EventHandlers.prototype = /* @__PURE__ */ Object.create(null);
      function EventEmitter3() {
        EventEmitter3.init.call(this);
      }
      EventEmitter3.EventEmitter = EventEmitter3;
      EventEmitter3.usingDomains = false;
      EventEmitter3.prototype.domain = void 0;
      EventEmitter3.prototype._events = void 0;
      EventEmitter3.prototype._maxListeners = void 0;
      EventEmitter3.defaultMaxListeners = 10;
      EventEmitter3.init = function() {
        this.domain = null;
        if (EventEmitter3.usingDomains) {
          if (domain.active && !(this instanceof domain.Domain)) {
            this.domain = domain.active;
          }
        }
        if (!this._events || this._events === Object.getPrototypeOf(this)._events) {
          this._events = new EventHandlers();
          this._eventsCount = 0;
        }
        this._maxListeners = this._maxListeners || void 0;
      };
      EventEmitter3.prototype.setMaxListeners = function setMaxListeners(n) {
        if (typeof n !== "number" || n < 0 || isNaN(n))
          throw new TypeError('"n" argument must be a positive number');
        this._maxListeners = n;
        return this;
      };
      function $getMaxListeners(that) {
        if (that._maxListeners === void 0)
          return EventEmitter3.defaultMaxListeners;
        return that._maxListeners;
      }
      EventEmitter3.prototype.getMaxListeners = function getMaxListeners() {
        return $getMaxListeners(this);
      };
      function emitNone(handler, isFn, self2) {
        if (isFn)
          handler.call(self2);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            listeners[i].call(self2);
        }
      }
      function emitOne(handler, isFn, self2, arg1) {
        if (isFn)
          handler.call(self2, arg1);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            listeners[i].call(self2, arg1);
        }
      }
      function emitTwo(handler, isFn, self2, arg1, arg2) {
        if (isFn)
          handler.call(self2, arg1, arg2);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            listeners[i].call(self2, arg1, arg2);
        }
      }
      function emitThree(handler, isFn, self2, arg1, arg2, arg3) {
        if (isFn)
          handler.call(self2, arg1, arg2, arg3);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            listeners[i].call(self2, arg1, arg2, arg3);
        }
      }
      function emitMany(handler, isFn, self2, args) {
        if (isFn)
          handler.apply(self2, args);
        else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            listeners[i].apply(self2, args);
        }
      }
      EventEmitter3.prototype.emit = function emit2(type) {
        var er, handler, len, args, i, events, domain2;
        var doError = type === "error";
        events = this._events;
        if (events)
          doError = doError && events.error == null;
        else if (!doError)
          return false;
        domain2 = this.domain;
        if (doError) {
          er = arguments[1];
          if (domain2) {
            if (!er)
              er = new Error('Uncaught, unspecified "error" event');
            er.domainEmitter = this;
            er.domain = domain2;
            er.domainThrown = false;
            domain2.emit("error", er);
          } else if (er instanceof Error) {
            throw er;
          } else {
            var err = new Error('Uncaught, unspecified "error" event. (' + er + ")");
            err.context = er;
            throw err;
          }
          return false;
        }
        handler = events[type];
        if (!handler)
          return false;
        var isFn = typeof handler === "function";
        len = arguments.length;
        switch (len) {
          // fast cases
          case 1:
            emitNone(handler, isFn, this);
            break;
          case 2:
            emitOne(handler, isFn, this, arguments[1]);
            break;
          case 3:
            emitTwo(handler, isFn, this, arguments[1], arguments[2]);
            break;
          case 4:
            emitThree(handler, isFn, this, arguments[1], arguments[2], arguments[3]);
            break;
          // slower
          default:
            args = new Array(len - 1);
            for (i = 1; i < len; i++)
              args[i - 1] = arguments[i];
            emitMany(handler, isFn, this, args);
        }
        return true;
      };
      function _addListener(target, type, listener, prepend) {
        var m;
        var events;
        var existing;
        if (typeof listener !== "function")
          throw new TypeError('"listener" argument must be a function');
        events = target._events;
        if (!events) {
          events = target._events = new EventHandlers();
          target._eventsCount = 0;
        } else {
          if (events.newListener) {
            target.emit(
              "newListener",
              type,
              listener.listener ? listener.listener : listener
            );
            events = target._events;
          }
          existing = events[type];
        }
        if (!existing) {
          existing = events[type] = listener;
          ++target._eventsCount;
        } else {
          if (typeof existing === "function") {
            existing = events[type] = prepend ? [listener, existing] : [existing, listener];
          } else {
            if (prepend) {
              existing.unshift(listener);
            } else {
              existing.push(listener);
            }
          }
          if (!existing.warned) {
            m = $getMaxListeners(target);
            if (m && m > 0 && existing.length > m) {
              existing.warned = true;
              var w = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + type + " listeners added. Use emitter.setMaxListeners() to increase limit");
              w.name = "MaxListenersExceededWarning";
              w.emitter = target;
              w.type = type;
              w.count = existing.length;
              emitWarning(w);
            }
          }
        }
        return target;
      }
      function emitWarning(e) {
        typeof console.warn === "function" ? console.warn(e) : console.log(e);
      }
      EventEmitter3.prototype.addListener = function addListener2(type, listener) {
        return _addListener(this, type, listener, false);
      };
      EventEmitter3.prototype.on = EventEmitter3.prototype.addListener;
      EventEmitter3.prototype.prependListener = function prependListener2(type, listener) {
        return _addListener(this, type, listener, true);
      };
      function _onceWrap(target, type, listener) {
        var fired = false;
        function g() {
          target.removeListener(type, g);
          if (!fired) {
            fired = true;
            listener.apply(target, arguments);
          }
        }
        g.listener = listener;
        return g;
      }
      EventEmitter3.prototype.once = function once2(type, listener) {
        if (typeof listener !== "function")
          throw new TypeError('"listener" argument must be a function');
        this.on(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter3.prototype.prependOnceListener = function prependOnceListener(type, listener) {
        if (typeof listener !== "function")
          throw new TypeError('"listener" argument must be a function');
        this.prependListener(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter3.prototype.removeListener = function removeListener2(type, listener) {
        var list2, events, position, i, originalListener;
        if (typeof listener !== "function")
          throw new TypeError('"listener" argument must be a function');
        events = this._events;
        if (!events)
          return this;
        list2 = events[type];
        if (!list2)
          return this;
        if (list2 === listener || list2.listener && list2.listener === listener) {
          if (--this._eventsCount === 0)
            this._events = new EventHandlers();
          else {
            delete events[type];
            if (events.removeListener)
              this.emit("removeListener", type, list2.listener || listener);
          }
        } else if (typeof list2 !== "function") {
          position = -1;
          for (i = list2.length; i-- > 0; ) {
            if (list2[i] === listener || list2[i].listener && list2[i].listener === listener) {
              originalListener = list2[i].listener;
              position = i;
              break;
            }
          }
          if (position < 0)
            return this;
          if (list2.length === 1) {
            list2[0] = void 0;
            if (--this._eventsCount === 0) {
              this._events = new EventHandlers();
              return this;
            } else {
              delete events[type];
            }
          } else {
            spliceOne(list2, position);
          }
          if (events.removeListener)
            this.emit("removeListener", type, originalListener || listener);
        }
        return this;
      };
      EventEmitter3.prototype.off = function(type, listener) {
        return this.removeListener(type, listener);
      };
      EventEmitter3.prototype.removeAllListeners = function removeAllListeners2(type) {
        var listeners, events;
        events = this._events;
        if (!events)
          return this;
        if (!events.removeListener) {
          if (arguments.length === 0) {
            this._events = new EventHandlers();
            this._eventsCount = 0;
          } else if (events[type]) {
            if (--this._eventsCount === 0)
              this._events = new EventHandlers();
            else
              delete events[type];
          }
          return this;
        }
        if (arguments.length === 0) {
          var keys2 = Object.keys(events);
          for (var i = 0, key; i < keys2.length; ++i) {
            key = keys2[i];
            if (key === "removeListener") continue;
            this.removeAllListeners(key);
          }
          this.removeAllListeners("removeListener");
          this._events = new EventHandlers();
          this._eventsCount = 0;
          return this;
        }
        listeners = events[type];
        if (typeof listeners === "function") {
          this.removeListener(type, listeners);
        } else if (listeners) {
          do {
            this.removeListener(type, listeners[listeners.length - 1]);
          } while (listeners[0]);
        }
        return this;
      };
      EventEmitter3.prototype.listeners = function listeners(type) {
        var evlistener;
        var ret;
        var events = this._events;
        if (!events)
          ret = [];
        else {
          evlistener = events[type];
          if (!evlistener)
            ret = [];
          else if (typeof evlistener === "function")
            ret = [evlistener.listener || evlistener];
          else
            ret = unwrapListeners(evlistener);
        }
        return ret;
      };
      EventEmitter3.listenerCount = function(emitter, type) {
        if (typeof emitter.listenerCount === "function") {
          return emitter.listenerCount(type);
        } else {
          return listenerCount$1.call(emitter, type);
        }
      };
      EventEmitter3.prototype.listenerCount = listenerCount$1;
      function listenerCount$1(type) {
        var events = this._events;
        if (events) {
          var evlistener = events[type];
          if (typeof evlistener === "function") {
            return 1;
          } else if (evlistener) {
            return evlistener.length;
          }
        }
        return 0;
      }
      EventEmitter3.prototype.eventNames = function eventNames() {
        return this._eventsCount > 0 ? Reflect.ownKeys(this._events) : [];
      };
      function spliceOne(list2, index) {
        for (var i = index, k = i + 1, n = list2.length; k < n; i += 1, k += 1)
          list2[i] = list2[k];
        list2.pop();
      }
      function arrayClone(arr, i) {
        var copy = new Array(i);
        while (i--)
          copy[i] = arr[i];
        return copy;
      }
      function unwrapListeners(arr) {
        var ret = new Array(arr.length);
        for (var i = 0; i < ret.length; ++i) {
          ret[i] = arr[i].listener || arr[i];
        }
        return ret;
      }
      var lookup = [];
      var revLookup = [];
      var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
      var inited = false;
      function init() {
        inited = true;
        var code2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        for (var i = 0, len = code2.length; i < len; ++i) {
          lookup[i] = code2[i];
          revLookup[code2.charCodeAt(i)] = i;
        }
        revLookup["-".charCodeAt(0)] = 62;
        revLookup["_".charCodeAt(0)] = 63;
      }
      function toByteArray(b64) {
        if (!inited) {
          init();
        }
        var i, j, l, tmp, placeHolders, arr;
        var len = b64.length;
        if (len % 4 > 0) {
          throw new Error("Invalid string. Length must be a multiple of 4");
        }
        placeHolders = b64[len - 2] === "=" ? 2 : b64[len - 1] === "=" ? 1 : 0;
        arr = new Arr(len * 3 / 4 - placeHolders);
        l = placeHolders > 0 ? len - 4 : len;
        var L = 0;
        for (i = 0, j = 0; i < l; i += 4, j += 3) {
          tmp = revLookup[b64.charCodeAt(i)] << 18 | revLookup[b64.charCodeAt(i + 1)] << 12 | revLookup[b64.charCodeAt(i + 2)] << 6 | revLookup[b64.charCodeAt(i + 3)];
          arr[L++] = tmp >> 16 & 255;
          arr[L++] = tmp >> 8 & 255;
          arr[L++] = tmp & 255;
        }
        if (placeHolders === 2) {
          tmp = revLookup[b64.charCodeAt(i)] << 2 | revLookup[b64.charCodeAt(i + 1)] >> 4;
          arr[L++] = tmp & 255;
        } else if (placeHolders === 1) {
          tmp = revLookup[b64.charCodeAt(i)] << 10 | revLookup[b64.charCodeAt(i + 1)] << 4 | revLookup[b64.charCodeAt(i + 2)] >> 2;
          arr[L++] = tmp >> 8 & 255;
          arr[L++] = tmp & 255;
        }
        return arr;
      }
      function tripletToBase64(num) {
        return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
      }
      function encodeChunk(uint8, start, end) {
        var tmp;
        var output = [];
        for (var i = start; i < end; i += 3) {
          tmp = (uint8[i] << 16) + (uint8[i + 1] << 8) + uint8[i + 2];
          output.push(tripletToBase64(tmp));
        }
        return output.join("");
      }
      function fromByteArray(uint8) {
        if (!inited) {
          init();
        }
        var tmp;
        var len = uint8.length;
        var extraBytes = len % 3;
        var output = "";
        var parts = [];
        var maxChunkLength = 16383;
        for (var i = 0, len2 = len - extraBytes; i < len2; i += maxChunkLength) {
          parts.push(encodeChunk(uint8, i, i + maxChunkLength > len2 ? len2 : i + maxChunkLength));
        }
        if (extraBytes === 1) {
          tmp = uint8[len - 1];
          output += lookup[tmp >> 2];
          output += lookup[tmp << 4 & 63];
          output += "==";
        } else if (extraBytes === 2) {
          tmp = (uint8[len - 2] << 8) + uint8[len - 1];
          output += lookup[tmp >> 10];
          output += lookup[tmp >> 4 & 63];
          output += lookup[tmp << 2 & 63];
          output += "=";
        }
        parts.push(output);
        return parts.join("");
      }
      function read(buffer, offset, isLE, mLen, nBytes) {
        var e, m;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var nBits = -7;
        var i = isLE ? nBytes - 1 : 0;
        var d = isLE ? -1 : 1;
        var s = buffer[offset + i];
        i += d;
        e = s & (1 << -nBits) - 1;
        s >>= -nBits;
        nBits += eLen;
        for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        m = e & (1 << -nBits) - 1;
        e >>= -nBits;
        nBits += mLen;
        for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        if (e === 0) {
          e = 1 - eBias;
        } else if (e === eMax) {
          return m ? NaN : (s ? -1 : 1) * Infinity;
        } else {
          m = m + Math.pow(2, mLen);
          e = e - eBias;
        }
        return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
      }
      function write(buffer, value, offset, isLE, mLen, nBytes) {
        var e, m, c;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
        var i = isLE ? 0 : nBytes - 1;
        var d = isLE ? 1 : -1;
        var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
        value = Math.abs(value);
        if (isNaN(value) || value === Infinity) {
          m = isNaN(value) ? 1 : 0;
          e = eMax;
        } else {
          e = Math.floor(Math.log(value) / Math.LN2);
          if (value * (c = Math.pow(2, -e)) < 1) {
            e--;
            c *= 2;
          }
          if (e + eBias >= 1) {
            value += rt / c;
          } else {
            value += rt * Math.pow(2, 1 - eBias);
          }
          if (value * c >= 2) {
            e++;
            c /= 2;
          }
          if (e + eBias >= eMax) {
            m = 0;
            e = eMax;
          } else if (e + eBias >= 1) {
            m = (value * c - 1) * Math.pow(2, mLen);
            e = e + eBias;
          } else {
            m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
            e = 0;
          }
        }
        for (; mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8) {
        }
        e = e << mLen | m;
        eLen += mLen;
        for (; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8) {
        }
        buffer[offset + i - d] |= s * 128;
      }
      var toString$1 = {}.toString;
      var isArray$1 = Array.isArray || function(arr) {
        return toString$1.call(arr) == "[object Array]";
      };
      var INSPECT_MAX_BYTES = 50;
      Buffer2.TYPED_ARRAY_SUPPORT = global$1.TYPED_ARRAY_SUPPORT !== void 0 ? global$1.TYPED_ARRAY_SUPPORT : true;
      kMaxLength();
      function kMaxLength() {
        return Buffer2.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
      }
      function createBuffer(that, length) {
        if (kMaxLength() < length) {
          throw new RangeError("Invalid typed array length");
        }
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          that = new Uint8Array(length);
          that.__proto__ = Buffer2.prototype;
        } else {
          if (that === null) {
            that = new Buffer2(length);
          }
          that.length = length;
        }
        return that;
      }
      function Buffer2(arg, encodingOrOffset, length) {
        if (!Buffer2.TYPED_ARRAY_SUPPORT && !(this instanceof Buffer2)) {
          return new Buffer2(arg, encodingOrOffset, length);
        }
        if (typeof arg === "number") {
          if (typeof encodingOrOffset === "string") {
            throw new Error(
              "If encoding is specified then the first argument must be a string"
            );
          }
          return allocUnsafe(this, arg);
        }
        return from(this, arg, encodingOrOffset, length);
      }
      Buffer2.poolSize = 8192;
      Buffer2._augment = function(arr) {
        arr.__proto__ = Buffer2.prototype;
        return arr;
      };
      function from(that, value, encodingOrOffset, length) {
        if (typeof value === "number") {
          throw new TypeError('"value" argument must not be a number');
        }
        if (typeof ArrayBuffer !== "undefined" && value instanceof ArrayBuffer) {
          return fromArrayBuffer(that, value, encodingOrOffset, length);
        }
        if (typeof value === "string") {
          return fromString(that, value, encodingOrOffset);
        }
        return fromObject(that, value);
      }
      Buffer2.from = function(value, encodingOrOffset, length) {
        return from(null, value, encodingOrOffset, length);
      };
      if (Buffer2.TYPED_ARRAY_SUPPORT) {
        Buffer2.prototype.__proto__ = Uint8Array.prototype;
        Buffer2.__proto__ = Uint8Array;
        if (typeof Symbol !== "undefined" && Symbol.species && Buffer2[Symbol.species] === Buffer2) ;
      }
      function assertSize(size) {
        if (typeof size !== "number") {
          throw new TypeError('"size" argument must be a number');
        } else if (size < 0) {
          throw new RangeError('"size" argument must not be negative');
        }
      }
      function alloc(that, size, fill, encoding) {
        assertSize(size);
        if (size <= 0) {
          return createBuffer(that, size);
        }
        if (fill !== void 0) {
          return typeof encoding === "string" ? createBuffer(that, size).fill(fill, encoding) : createBuffer(that, size).fill(fill);
        }
        return createBuffer(that, size);
      }
      Buffer2.alloc = function(size, fill, encoding) {
        return alloc(null, size, fill, encoding);
      };
      function allocUnsafe(that, size) {
        assertSize(size);
        that = createBuffer(that, size < 0 ? 0 : checked(size) | 0);
        if (!Buffer2.TYPED_ARRAY_SUPPORT) {
          for (var i = 0; i < size; ++i) {
            that[i] = 0;
          }
        }
        return that;
      }
      Buffer2.allocUnsafe = function(size) {
        return allocUnsafe(null, size);
      };
      Buffer2.allocUnsafeSlow = function(size) {
        return allocUnsafe(null, size);
      };
      function fromString(that, string, encoding) {
        if (typeof encoding !== "string" || encoding === "") {
          encoding = "utf8";
        }
        if (!Buffer2.isEncoding(encoding)) {
          throw new TypeError('"encoding" must be a valid string encoding');
        }
        var length = byteLength(string, encoding) | 0;
        that = createBuffer(that, length);
        var actual = that.write(string, encoding);
        if (actual !== length) {
          that = that.slice(0, actual);
        }
        return that;
      }
      function fromArrayLike(that, array) {
        var length = array.length < 0 ? 0 : checked(array.length) | 0;
        that = createBuffer(that, length);
        for (var i = 0; i < length; i += 1) {
          that[i] = array[i] & 255;
        }
        return that;
      }
      function fromArrayBuffer(that, array, byteOffset, length) {
        array.byteLength;
        if (byteOffset < 0 || array.byteLength < byteOffset) {
          throw new RangeError("'offset' is out of bounds");
        }
        if (array.byteLength < byteOffset + (length || 0)) {
          throw new RangeError("'length' is out of bounds");
        }
        if (byteOffset === void 0 && length === void 0) {
          array = new Uint8Array(array);
        } else if (length === void 0) {
          array = new Uint8Array(array, byteOffset);
        } else {
          array = new Uint8Array(array, byteOffset, length);
        }
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          that = array;
          that.__proto__ = Buffer2.prototype;
        } else {
          that = fromArrayLike(that, array);
        }
        return that;
      }
      function fromObject(that, obj) {
        if (internalIsBuffer(obj)) {
          var len = checked(obj.length) | 0;
          that = createBuffer(that, len);
          if (that.length === 0) {
            return that;
          }
          obj.copy(that, 0, 0, len);
          return that;
        }
        if (obj) {
          if (typeof ArrayBuffer !== "undefined" && obj.buffer instanceof ArrayBuffer || "length" in obj) {
            if (typeof obj.length !== "number" || isnan(obj.length)) {
              return createBuffer(that, 0);
            }
            return fromArrayLike(that, obj);
          }
          if (obj.type === "Buffer" && isArray$1(obj.data)) {
            return fromArrayLike(that, obj.data);
          }
        }
        throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
      }
      function checked(length) {
        if (length >= kMaxLength()) {
          throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + kMaxLength().toString(16) + " bytes");
        }
        return length | 0;
      }
      Buffer2.isBuffer = isBuffer$1;
      function internalIsBuffer(b) {
        return !!(b != null && b._isBuffer);
      }
      Buffer2.compare = function compare(a, b) {
        if (!internalIsBuffer(a) || !internalIsBuffer(b)) {
          throw new TypeError("Arguments must be Buffers");
        }
        if (a === b) return 0;
        var x = a.length;
        var y = b.length;
        for (var i = 0, len = Math.min(x, y); i < len; ++i) {
          if (a[i] !== b[i]) {
            x = a[i];
            y = b[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      Buffer2.isEncoding = function isEncoding(encoding) {
        switch (String(encoding).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return true;
          default:
            return false;
        }
      };
      Buffer2.concat = function concat(list2, length) {
        if (!isArray$1(list2)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        }
        if (list2.length === 0) {
          return Buffer2.alloc(0);
        }
        var i;
        if (length === void 0) {
          length = 0;
          for (i = 0; i < list2.length; ++i) {
            length += list2[i].length;
          }
        }
        var buffer = Buffer2.allocUnsafe(length);
        var pos = 0;
        for (i = 0; i < list2.length; ++i) {
          var buf = list2[i];
          if (!internalIsBuffer(buf)) {
            throw new TypeError('"list" argument must be an Array of Buffers');
          }
          buf.copy(buffer, pos);
          pos += buf.length;
        }
        return buffer;
      };
      function byteLength(string, encoding) {
        if (internalIsBuffer(string)) {
          return string.length;
        }
        if (typeof ArrayBuffer !== "undefined" && typeof ArrayBuffer.isView === "function" && (ArrayBuffer.isView(string) || string instanceof ArrayBuffer)) {
          return string.byteLength;
        }
        if (typeof string !== "string") {
          string = "" + string;
        }
        var len = string.length;
        if (len === 0) return 0;
        var loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "ascii":
            case "latin1":
            case "binary":
              return len;
            case "utf8":
            case "utf-8":
            case void 0:
              return utf8ToBytes(string).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return len * 2;
            case "hex":
              return len >>> 1;
            case "base64":
              return base64ToBytes(string).length;
            default:
              if (loweredCase) return utf8ToBytes(string).length;
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer2.byteLength = byteLength;
      function slowToString(encoding, start, end) {
        var loweredCase = false;
        if (start === void 0 || start < 0) {
          start = 0;
        }
        if (start > this.length) {
          return "";
        }
        if (end === void 0 || end > this.length) {
          end = this.length;
        }
        if (end <= 0) {
          return "";
        }
        end >>>= 0;
        start >>>= 0;
        if (end <= start) {
          return "";
        }
        if (!encoding) encoding = "utf8";
        while (true) {
          switch (encoding) {
            case "hex":
              return hexSlice(this, start, end);
            case "utf8":
            case "utf-8":
              return utf8Slice(this, start, end);
            case "ascii":
              return asciiSlice(this, start, end);
            case "latin1":
            case "binary":
              return latin1Slice(this, start, end);
            case "base64":
              return base64Slice(this, start, end);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return utf16leSlice(this, start, end);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = (encoding + "").toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer2.prototype._isBuffer = true;
      function swap(b, n, m) {
        var i = b[n];
        b[n] = b[m];
        b[m] = i;
      }
      Buffer2.prototype.swap16 = function swap16() {
        var len = this.length;
        if (len % 2 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        }
        for (var i = 0; i < len; i += 2) {
          swap(this, i, i + 1);
        }
        return this;
      };
      Buffer2.prototype.swap32 = function swap32() {
        var len = this.length;
        if (len % 4 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        }
        for (var i = 0; i < len; i += 4) {
          swap(this, i, i + 3);
          swap(this, i + 1, i + 2);
        }
        return this;
      };
      Buffer2.prototype.swap64 = function swap64() {
        var len = this.length;
        if (len % 8 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        }
        for (var i = 0; i < len; i += 8) {
          swap(this, i, i + 7);
          swap(this, i + 1, i + 6);
          swap(this, i + 2, i + 5);
          swap(this, i + 3, i + 4);
        }
        return this;
      };
      Buffer2.prototype.toString = function toString2() {
        var length = this.length | 0;
        if (length === 0) return "";
        if (arguments.length === 0) return utf8Slice(this, 0, length);
        return slowToString.apply(this, arguments);
      };
      Buffer2.prototype.equals = function equals(b) {
        if (!internalIsBuffer(b)) throw new TypeError("Argument must be a Buffer");
        if (this === b) return true;
        return Buffer2.compare(this, b) === 0;
      };
      Buffer2.prototype.inspect = function inspect2() {
        var str = "";
        var max = INSPECT_MAX_BYTES;
        if (this.length > 0) {
          str = this.toString("hex", 0, max).match(/.{2}/g).join(" ");
          if (this.length > max) str += " ... ";
        }
        return "<Buffer " + str + ">";
      };
      Buffer2.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
        if (!internalIsBuffer(target)) {
          throw new TypeError("Argument must be a Buffer");
        }
        if (start === void 0) {
          start = 0;
        }
        if (end === void 0) {
          end = target ? target.length : 0;
        }
        if (thisStart === void 0) {
          thisStart = 0;
        }
        if (thisEnd === void 0) {
          thisEnd = this.length;
        }
        if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
          throw new RangeError("out of range index");
        }
        if (thisStart >= thisEnd && start >= end) {
          return 0;
        }
        if (thisStart >= thisEnd) {
          return -1;
        }
        if (start >= end) {
          return 1;
        }
        start >>>= 0;
        end >>>= 0;
        thisStart >>>= 0;
        thisEnd >>>= 0;
        if (this === target) return 0;
        var x = thisEnd - thisStart;
        var y = end - start;
        var len = Math.min(x, y);
        var thisCopy = this.slice(thisStart, thisEnd);
        var targetCopy = target.slice(start, end);
        for (var i = 0; i < len; ++i) {
          if (thisCopy[i] !== targetCopy[i]) {
            x = thisCopy[i];
            y = targetCopy[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
        if (buffer.length === 0) return -1;
        if (typeof byteOffset === "string") {
          encoding = byteOffset;
          byteOffset = 0;
        } else if (byteOffset > 2147483647) {
          byteOffset = 2147483647;
        } else if (byteOffset < -2147483648) {
          byteOffset = -2147483648;
        }
        byteOffset = +byteOffset;
        if (isNaN(byteOffset)) {
          byteOffset = dir ? 0 : buffer.length - 1;
        }
        if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
        if (byteOffset >= buffer.length) {
          if (dir) return -1;
          else byteOffset = buffer.length - 1;
        } else if (byteOffset < 0) {
          if (dir) byteOffset = 0;
          else return -1;
        }
        if (typeof val === "string") {
          val = Buffer2.from(val, encoding);
        }
        if (internalIsBuffer(val)) {
          if (val.length === 0) {
            return -1;
          }
          return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
        } else if (typeof val === "number") {
          val = val & 255;
          if (Buffer2.TYPED_ARRAY_SUPPORT && typeof Uint8Array.prototype.indexOf === "function") {
            if (dir) {
              return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
            } else {
              return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
            }
          }
          return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
        }
        throw new TypeError("val must be string, number or Buffer");
      }
      function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
        var indexSize = 1;
        var arrLength = arr.length;
        var valLength = val.length;
        if (encoding !== void 0) {
          encoding = String(encoding).toLowerCase();
          if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
            if (arr.length < 2 || val.length < 2) {
              return -1;
            }
            indexSize = 2;
            arrLength /= 2;
            valLength /= 2;
            byteOffset /= 2;
          }
        }
        function read2(buf, i2) {
          if (indexSize === 1) {
            return buf[i2];
          } else {
            return buf.readUInt16BE(i2 * indexSize);
          }
        }
        var i;
        if (dir) {
          var foundIndex = -1;
          for (i = byteOffset; i < arrLength; i++) {
            if (read2(arr, i) === read2(val, foundIndex === -1 ? 0 : i - foundIndex)) {
              if (foundIndex === -1) foundIndex = i;
              if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
            } else {
              if (foundIndex !== -1) i -= i - foundIndex;
              foundIndex = -1;
            }
          }
        } else {
          if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
          for (i = byteOffset; i >= 0; i--) {
            var found = true;
            for (var j = 0; j < valLength; j++) {
              if (read2(arr, i + j) !== read2(val, j)) {
                found = false;
                break;
              }
            }
            if (found) return i;
          }
        }
        return -1;
      }
      Buffer2.prototype.includes = function includes(val, byteOffset, encoding) {
        return this.indexOf(val, byteOffset, encoding) !== -1;
      };
      Buffer2.prototype.indexOf = function indexOf2(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
      };
      Buffer2.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
      };
      function hexWrite(buf, string, offset, length) {
        offset = Number(offset) || 0;
        var remaining = buf.length - offset;
        if (!length) {
          length = remaining;
        } else {
          length = Number(length);
          if (length > remaining) {
            length = remaining;
          }
        }
        var strLen = string.length;
        if (strLen % 2 !== 0) throw new TypeError("Invalid hex string");
        if (length > strLen / 2) {
          length = strLen / 2;
        }
        for (var i = 0; i < length; ++i) {
          var parsed = parseInt(string.substr(i * 2, 2), 16);
          if (isNaN(parsed)) return i;
          buf[offset + i] = parsed;
        }
        return i;
      }
      function utf8Write(buf, string, offset, length) {
        return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
      }
      function asciiWrite(buf, string, offset, length) {
        return blitBuffer(asciiToBytes(string), buf, offset, length);
      }
      function latin1Write(buf, string, offset, length) {
        return asciiWrite(buf, string, offset, length);
      }
      function base64Write(buf, string, offset, length) {
        return blitBuffer(base64ToBytes(string), buf, offset, length);
      }
      function ucs2Write(buf, string, offset, length) {
        return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
      }
      Buffer2.prototype.write = function write2(string, offset, length, encoding) {
        if (offset === void 0) {
          encoding = "utf8";
          length = this.length;
          offset = 0;
        } else if (length === void 0 && typeof offset === "string") {
          encoding = offset;
          length = this.length;
          offset = 0;
        } else if (isFinite(offset)) {
          offset = offset | 0;
          if (isFinite(length)) {
            length = length | 0;
            if (encoding === void 0) encoding = "utf8";
          } else {
            encoding = length;
            length = void 0;
          }
        } else {
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported"
          );
        }
        var remaining = this.length - offset;
        if (length === void 0 || length > remaining) length = remaining;
        if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
          throw new RangeError("Attempt to write outside buffer bounds");
        }
        if (!encoding) encoding = "utf8";
        var loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "hex":
              return hexWrite(this, string, offset, length);
            case "utf8":
            case "utf-8":
              return utf8Write(this, string, offset, length);
            case "ascii":
              return asciiWrite(this, string, offset, length);
            case "latin1":
            case "binary":
              return latin1Write(this, string, offset, length);
            case "base64":
              return base64Write(this, string, offset, length);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return ucs2Write(this, string, offset, length);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      };
      Buffer2.prototype.toJSON = function toJSON() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function base64Slice(buf, start, end) {
        if (start === 0 && end === buf.length) {
          return fromByteArray(buf);
        } else {
          return fromByteArray(buf.slice(start, end));
        }
      }
      function utf8Slice(buf, start, end) {
        end = Math.min(buf.length, end);
        var res = [];
        var i = start;
        while (i < end) {
          var firstByte = buf[i];
          var codePoint = null;
          var bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
          if (i + bytesPerSequence <= end) {
            var secondByte, thirdByte, fourthByte, tempCodePoint;
            switch (bytesPerSequence) {
              case 1:
                if (firstByte < 128) {
                  codePoint = firstByte;
                }
                break;
              case 2:
                secondByte = buf[i + 1];
                if ((secondByte & 192) === 128) {
                  tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                  if (tempCodePoint > 127) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 3:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                  if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 4:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                fourthByte = buf[i + 3];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                  if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                    codePoint = tempCodePoint;
                  }
                }
            }
          }
          if (codePoint === null) {
            codePoint = 65533;
            bytesPerSequence = 1;
          } else if (codePoint > 65535) {
            codePoint -= 65536;
            res.push(codePoint >>> 10 & 1023 | 55296);
            codePoint = 56320 | codePoint & 1023;
          }
          res.push(codePoint);
          i += bytesPerSequence;
        }
        return decodeCodePointsArray(res);
      }
      var MAX_ARGUMENTS_LENGTH = 4096;
      function decodeCodePointsArray(codePoints) {
        var len = codePoints.length;
        if (len <= MAX_ARGUMENTS_LENGTH) {
          return String.fromCharCode.apply(String, codePoints);
        }
        var res = "";
        var i = 0;
        while (i < len) {
          res += String.fromCharCode.apply(
            String,
            codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
          );
        }
        return res;
      }
      function asciiSlice(buf, start, end) {
        var ret = "";
        end = Math.min(buf.length, end);
        for (var i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i] & 127);
        }
        return ret;
      }
      function latin1Slice(buf, start, end) {
        var ret = "";
        end = Math.min(buf.length, end);
        for (var i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i]);
        }
        return ret;
      }
      function hexSlice(buf, start, end) {
        var len = buf.length;
        if (!start || start < 0) start = 0;
        if (!end || end < 0 || end > len) end = len;
        var out = "";
        for (var i = start; i < end; ++i) {
          out += toHex(buf[i]);
        }
        return out;
      }
      function utf16leSlice(buf, start, end) {
        var bytes = buf.slice(start, end);
        var res = "";
        for (var i = 0; i < bytes.length; i += 2) {
          res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
        }
        return res;
      }
      Buffer2.prototype.slice = function slice(start, end) {
        var len = this.length;
        start = ~~start;
        end = end === void 0 ? len : ~~end;
        if (start < 0) {
          start += len;
          if (start < 0) start = 0;
        } else if (start > len) {
          start = len;
        }
        if (end < 0) {
          end += len;
          if (end < 0) end = 0;
        } else if (end > len) {
          end = len;
        }
        if (end < start) end = start;
        var newBuf;
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          newBuf = this.subarray(start, end);
          newBuf.__proto__ = Buffer2.prototype;
        } else {
          var sliceLen = end - start;
          newBuf = new Buffer2(sliceLen, void 0);
          for (var i = 0; i < sliceLen; ++i) {
            newBuf[i] = this[i + start];
          }
        }
        return newBuf;
      };
      function checkOffset(offset, ext, length) {
        if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
        if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
      }
      Buffer2.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        var val = this[offset];
        var mul = 1;
        var i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        return val;
      };
      Buffer2.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) {
          checkOffset(offset, byteLength2, this.length);
        }
        var val = this[offset + --byteLength2];
        var mul = 1;
        while (byteLength2 > 0 && (mul *= 256)) {
          val += this[offset + --byteLength2] * mul;
        }
        return val;
      };
      Buffer2.prototype.readUInt8 = function readUInt8(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 1, this.length);
        return this[offset];
      };
      Buffer2.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] | this[offset + 1] << 8;
      };
      Buffer2.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] << 8 | this[offset + 1];
      };
      Buffer2.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
      };
      Buffer2.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
      };
      Buffer2.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        var val = this[offset];
        var mul = 1;
        var i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer2.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        var i = byteLength2;
        var mul = 1;
        var val = this[offset + --i];
        while (i > 0 && (mul *= 256)) {
          val += this[offset + --i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer2.prototype.readInt8 = function readInt8(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 1, this.length);
        if (!(this[offset] & 128)) return this[offset];
        return (255 - this[offset] + 1) * -1;
      };
      Buffer2.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 2, this.length);
        var val = this[offset] | this[offset + 1] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer2.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 2, this.length);
        var val = this[offset + 1] | this[offset] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer2.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
      };
      Buffer2.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
      };
      Buffer2.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return read(this, offset, true, 23, 4);
      };
      Buffer2.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 4, this.length);
        return read(this, offset, false, 23, 4);
      };
      Buffer2.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 8, this.length);
        return read(this, offset, true, 52, 8);
      };
      Buffer2.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
        if (!noAssert) checkOffset(offset, 8, this.length);
        return read(this, offset, false, 52, 8);
      };
      function checkInt(buf, value, offset, ext, max, min2) {
        if (!internalIsBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (value > max || value < min2) throw new RangeError('"value" argument is out of bounds');
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
      }
      Buffer2.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) {
          var maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        var mul = 1;
        var i = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset | 0;
        byteLength2 = byteLength2 | 0;
        if (!noAssert) {
          var maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        var i = byteLength2 - 1;
        var mul = 1;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
        if (!Buffer2.TYPED_ARRAY_SUPPORT) value = Math.floor(value);
        this[offset] = value & 255;
        return offset + 1;
      };
      function objectWriteUInt16(buf, value, offset, littleEndian) {
        if (value < 0) value = 65535 + value + 1;
        for (var i = 0, j = Math.min(buf.length - offset, 2); i < j; ++i) {
          buf[offset + i] = (value & 255 << 8 * (littleEndian ? i : 1 - i)) >>> (littleEndian ? i : 1 - i) * 8;
        }
      }
      Buffer2.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value & 255;
          this[offset + 1] = value >>> 8;
        } else {
          objectWriteUInt16(this, value, offset, true);
        }
        return offset + 2;
      };
      Buffer2.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value >>> 8;
          this[offset + 1] = value & 255;
        } else {
          objectWriteUInt16(this, value, offset, false);
        }
        return offset + 2;
      };
      function objectWriteUInt32(buf, value, offset, littleEndian) {
        if (value < 0) value = 4294967295 + value + 1;
        for (var i = 0, j = Math.min(buf.length - offset, 4); i < j; ++i) {
          buf[offset + i] = value >>> (littleEndian ? i : 3 - i) * 8 & 255;
        }
      }
      Buffer2.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset + 3] = value >>> 24;
          this[offset + 2] = value >>> 16;
          this[offset + 1] = value >>> 8;
          this[offset] = value & 255;
        } else {
          objectWriteUInt32(this, value, offset, true);
        }
        return offset + 4;
      };
      Buffer2.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value >>> 24;
          this[offset + 1] = value >>> 16;
          this[offset + 2] = value >>> 8;
          this[offset + 3] = value & 255;
        } else {
          objectWriteUInt32(this, value, offset, false);
        }
        return offset + 4;
      };
      Buffer2.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) {
          var limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        var i = 0;
        var mul = 1;
        var sub = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) {
          var limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        var i = byteLength2 - 1;
        var mul = 1;
        var sub = 0;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
        if (!Buffer2.TYPED_ARRAY_SUPPORT) value = Math.floor(value);
        if (value < 0) value = 255 + value + 1;
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer2.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value & 255;
          this[offset + 1] = value >>> 8;
        } else {
          objectWriteUInt16(this, value, offset, true);
        }
        return offset + 2;
      };
      Buffer2.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value >>> 8;
          this[offset + 1] = value & 255;
        } else {
          objectWriteUInt16(this, value, offset, false);
        }
        return offset + 2;
      };
      Buffer2.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value & 255;
          this[offset + 1] = value >>> 8;
          this[offset + 2] = value >>> 16;
          this[offset + 3] = value >>> 24;
        } else {
          objectWriteUInt32(this, value, offset, true);
        }
        return offset + 4;
      };
      Buffer2.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset | 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        if (value < 0) value = 4294967295 + value + 1;
        if (Buffer2.TYPED_ARRAY_SUPPORT) {
          this[offset] = value >>> 24;
          this[offset + 1] = value >>> 16;
          this[offset + 2] = value >>> 8;
          this[offset + 3] = value & 255;
        } else {
          objectWriteUInt32(this, value, offset, false);
        }
        return offset + 4;
      };
      function checkIEEE754(buf, value, offset, ext, max, min2) {
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
        if (offset < 0) throw new RangeError("Index out of range");
      }
      function writeFloat(buf, value, offset, littleEndian, noAssert) {
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 4);
        }
        write(buf, value, offset, littleEndian, 23, 4);
        return offset + 4;
      }
      Buffer2.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
        return writeFloat(this, value, offset, true, noAssert);
      };
      Buffer2.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
        return writeFloat(this, value, offset, false, noAssert);
      };
      function writeDouble(buf, value, offset, littleEndian, noAssert) {
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 8);
        }
        write(buf, value, offset, littleEndian, 52, 8);
        return offset + 8;
      }
      Buffer2.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
        return writeDouble(this, value, offset, true, noAssert);
      };
      Buffer2.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
        return writeDouble(this, value, offset, false, noAssert);
      };
      Buffer2.prototype.copy = function copy(target, targetStart, start, end) {
        if (!start) start = 0;
        if (!end && end !== 0) end = this.length;
        if (targetStart >= target.length) targetStart = target.length;
        if (!targetStart) targetStart = 0;
        if (end > 0 && end < start) end = start;
        if (end === start) return 0;
        if (target.length === 0 || this.length === 0) return 0;
        if (targetStart < 0) {
          throw new RangeError("targetStart out of bounds");
        }
        if (start < 0 || start >= this.length) throw new RangeError("sourceStart out of bounds");
        if (end < 0) throw new RangeError("sourceEnd out of bounds");
        if (end > this.length) end = this.length;
        if (target.length - targetStart < end - start) {
          end = target.length - targetStart + start;
        }
        var len = end - start;
        var i;
        if (this === target && start < targetStart && targetStart < end) {
          for (i = len - 1; i >= 0; --i) {
            target[i + targetStart] = this[i + start];
          }
        } else if (len < 1e3 || !Buffer2.TYPED_ARRAY_SUPPORT) {
          for (i = 0; i < len; ++i) {
            target[i + targetStart] = this[i + start];
          }
        } else {
          Uint8Array.prototype.set.call(
            target,
            this.subarray(start, start + len),
            targetStart
          );
        }
        return len;
      };
      Buffer2.prototype.fill = function fill(val, start, end, encoding) {
        if (typeof val === "string") {
          if (typeof start === "string") {
            encoding = start;
            start = 0;
            end = this.length;
          } else if (typeof end === "string") {
            encoding = end;
            end = this.length;
          }
          if (val.length === 1) {
            var code2 = val.charCodeAt(0);
            if (code2 < 256) {
              val = code2;
            }
          }
          if (encoding !== void 0 && typeof encoding !== "string") {
            throw new TypeError("encoding must be a string");
          }
          if (typeof encoding === "string" && !Buffer2.isEncoding(encoding)) {
            throw new TypeError("Unknown encoding: " + encoding);
          }
        } else if (typeof val === "number") {
          val = val & 255;
        }
        if (start < 0 || this.length < start || this.length < end) {
          throw new RangeError("Out of range index");
        }
        if (end <= start) {
          return this;
        }
        start = start >>> 0;
        end = end === void 0 ? this.length : end >>> 0;
        if (!val) val = 0;
        var i;
        if (typeof val === "number") {
          for (i = start; i < end; ++i) {
            this[i] = val;
          }
        } else {
          var bytes = internalIsBuffer(val) ? val : utf8ToBytes(new Buffer2(val, encoding).toString());
          var len = bytes.length;
          for (i = 0; i < end - start; ++i) {
            this[i + start] = bytes[i % len];
          }
        }
        return this;
      };
      var INVALID_BASE64_RE = /[^+\/0-9A-Za-z-_]/g;
      function base64clean(str) {
        str = stringtrim(str).replace(INVALID_BASE64_RE, "");
        if (str.length < 2) return "";
        while (str.length % 4 !== 0) {
          str = str + "=";
        }
        return str;
      }
      function stringtrim(str) {
        if (str.trim) return str.trim();
        return str.replace(/^\s+|\s+$/g, "");
      }
      function toHex(n) {
        if (n < 16) return "0" + n.toString(16);
        return n.toString(16);
      }
      function utf8ToBytes(string, units) {
        units = units || Infinity;
        var codePoint;
        var length = string.length;
        var leadSurrogate = null;
        var bytes = [];
        for (var i = 0; i < length; ++i) {
          codePoint = string.charCodeAt(i);
          if (codePoint > 55295 && codePoint < 57344) {
            if (!leadSurrogate) {
              if (codePoint > 56319) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              } else if (i + 1 === length) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              }
              leadSurrogate = codePoint;
              continue;
            }
            if (codePoint < 56320) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              leadSurrogate = codePoint;
              continue;
            }
            codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
          } else if (leadSurrogate) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
          }
          leadSurrogate = null;
          if (codePoint < 128) {
            if ((units -= 1) < 0) break;
            bytes.push(codePoint);
          } else if (codePoint < 2048) {
            if ((units -= 2) < 0) break;
            bytes.push(
              codePoint >> 6 | 192,
              codePoint & 63 | 128
            );
          } else if (codePoint < 65536) {
            if ((units -= 3) < 0) break;
            bytes.push(
              codePoint >> 12 | 224,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else if (codePoint < 1114112) {
            if ((units -= 4) < 0) break;
            bytes.push(
              codePoint >> 18 | 240,
              codePoint >> 12 & 63 | 128,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else {
            throw new Error("Invalid code point");
          }
        }
        return bytes;
      }
      function asciiToBytes(str) {
        var byteArray = [];
        for (var i = 0; i < str.length; ++i) {
          byteArray.push(str.charCodeAt(i) & 255);
        }
        return byteArray;
      }
      function utf16leToBytes(str, units) {
        var c, hi, lo;
        var byteArray = [];
        for (var i = 0; i < str.length; ++i) {
          if ((units -= 2) < 0) break;
          c = str.charCodeAt(i);
          hi = c >> 8;
          lo = c % 256;
          byteArray.push(lo);
          byteArray.push(hi);
        }
        return byteArray;
      }
      function base64ToBytes(str) {
        return toByteArray(base64clean(str));
      }
      function blitBuffer(src, dst, offset, length) {
        for (var i = 0; i < length; ++i) {
          if (i + offset >= dst.length || i >= src.length) break;
          dst[i + offset] = src[i];
        }
        return i;
      }
      function isnan(val) {
        return val !== val;
      }
      function isBuffer$1(obj) {
        return obj != null && (!!obj._isBuffer || isFastBuffer(obj) || isSlowBuffer(obj));
      }
      function isFastBuffer(obj) {
        return !!obj.constructor && typeof obj.constructor.isBuffer === "function" && obj.constructor.isBuffer(obj);
      }
      function isSlowBuffer(obj) {
        return typeof obj.readFloatLE === "function" && typeof obj.slice === "function" && isFastBuffer(obj.slice(0, 0));
      }
      var inherits;
      if (typeof Object.create === "function") {
        inherits = function inherits2(ctor, superCtor) {
          ctor.super_ = superCtor;
          ctor.prototype = Object.create(superCtor.prototype, {
            constructor: {
              value: ctor,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
        };
      } else {
        inherits = function inherits2(ctor, superCtor) {
          ctor.super_ = superCtor;
          var TempCtor = function() {
          };
          TempCtor.prototype = superCtor.prototype;
          ctor.prototype = new TempCtor();
          ctor.prototype.constructor = ctor;
        };
      }
      var getOwnPropertyDescriptors = Object.getOwnPropertyDescriptors || function getOwnPropertyDescriptors2(obj) {
        var keys2 = Object.keys(obj);
        var descriptors = {};
        for (var i = 0; i < keys2.length; i++) {
          descriptors[keys2[i]] = Object.getOwnPropertyDescriptor(obj, keys2[i]);
        }
        return descriptors;
      };
      var formatRegExp = /%[sdj%]/g;
      function format(f) {
        if (!isString$2(f)) {
          var objects = [];
          for (var i = 0; i < arguments.length; i++) {
            objects.push(inspect(arguments[i]));
          }
          return objects.join(" ");
        }
        var i = 1;
        var args = arguments;
        var len = args.length;
        var str = String(f).replace(formatRegExp, function(x2) {
          if (x2 === "%%") return "%";
          if (i >= len) return x2;
          switch (x2) {
            case "%s":
              return String(args[i++]);
            case "%d":
              return Number(args[i++]);
            case "%j":
              try {
                return JSON.stringify(args[i++]);
              } catch (_) {
                return "[Circular]";
              }
            default:
              return x2;
          }
        });
        for (var x = args[i]; i < len; x = args[++i]) {
          if (isNull(x) || !isObject(x)) {
            str += " " + x;
          } else {
            str += " " + inspect(x);
          }
        }
        return str;
      }
      function deprecate(fn, msg) {
        if (isUndefined(global$1.process)) {
          return function() {
            return deprecate(fn, msg).apply(this, arguments);
          };
        }
        if (browser$1$1.noDeprecation === true) {
          return fn;
        }
        var warned = false;
        function deprecated() {
          if (!warned) {
            if (browser$1$1.throwDeprecation) {
              throw new Error(msg);
            } else if (browser$1$1.traceDeprecation) {
              console.trace(msg);
            } else {
              console.error(msg);
            }
            warned = true;
          }
          return fn.apply(this, arguments);
        }
        return deprecated;
      }
      var debugs = {};
      var debugEnviron;
      function debuglog(set) {
        if (isUndefined(debugEnviron))
          debugEnviron = browser$1$1.env.NODE_DEBUG || "";
        set = set.toUpperCase();
        if (!debugs[set]) {
          if (new RegExp("\\b" + set + "\\b", "i").test(debugEnviron)) {
            var pid = 0;
            debugs[set] = function() {
              var msg = format.apply(null, arguments);
              console.error("%s %d: %s", set, pid, msg);
            };
          } else {
            debugs[set] = function() {
            };
          }
        }
        return debugs[set];
      }
      function inspect(obj, opts) {
        var ctx = {
          seen: [],
          stylize: stylizeNoColor
        };
        if (arguments.length >= 3) ctx.depth = arguments[2];
        if (arguments.length >= 4) ctx.colors = arguments[3];
        if (isBoolean(opts)) {
          ctx.showHidden = opts;
        } else if (opts) {
          _extend(ctx, opts);
        }
        if (isUndefined(ctx.showHidden)) ctx.showHidden = false;
        if (isUndefined(ctx.depth)) ctx.depth = 2;
        if (isUndefined(ctx.colors)) ctx.colors = false;
        if (isUndefined(ctx.customInspect)) ctx.customInspect = true;
        if (ctx.colors) ctx.stylize = stylizeWithColor;
        return formatValue(ctx, obj, ctx.depth);
      }
      inspect.colors = {
        "bold": [1, 22],
        "italic": [3, 23],
        "underline": [4, 24],
        "inverse": [7, 27],
        "white": [37, 39],
        "grey": [90, 39],
        "black": [30, 39],
        "blue": [34, 39],
        "cyan": [36, 39],
        "green": [32, 39],
        "magenta": [35, 39],
        "red": [31, 39],
        "yellow": [33, 39]
      };
      inspect.styles = {
        "special": "cyan",
        "number": "yellow",
        "boolean": "yellow",
        "undefined": "grey",
        "null": "bold",
        "string": "green",
        "date": "magenta",
        // "name": intentionally not styling
        "regexp": "red"
      };
      function stylizeWithColor(str, styleType) {
        var style = inspect.styles[styleType];
        if (style) {
          return "\x1B[" + inspect.colors[style][0] + "m" + str + "\x1B[" + inspect.colors[style][1] + "m";
        } else {
          return str;
        }
      }
      function stylizeNoColor(str, styleType) {
        return str;
      }
      function arrayToHash(array) {
        var hash = {};
        array.forEach(function(val, idx) {
          hash[val] = true;
        });
        return hash;
      }
      function formatValue(ctx, value, recurseTimes) {
        if (ctx.customInspect && value && isFunction(value.inspect) && // Filter out the util module, it's inspect function is special
        value.inspect !== inspect && // Also filter out any prototype objects using the circular check.
        !(value.constructor && value.constructor.prototype === value)) {
          var ret = value.inspect(recurseTimes, ctx);
          if (!isString$2(ret)) {
            ret = formatValue(ctx, ret, recurseTimes);
          }
          return ret;
        }
        var primitive = formatPrimitive(ctx, value);
        if (primitive) {
          return primitive;
        }
        var keys2 = Object.keys(value);
        var visibleKeys = arrayToHash(keys2);
        if (ctx.showHidden) {
          keys2 = Object.getOwnPropertyNames(value);
        }
        if (isError$1(value) && (keys2.indexOf("message") >= 0 || keys2.indexOf("description") >= 0)) {
          return formatError(value);
        }
        if (keys2.length === 0) {
          if (isFunction(value)) {
            var name = value.name ? ": " + value.name : "";
            return ctx.stylize("[Function" + name + "]", "special");
          }
          if (isRegExp(value)) {
            return ctx.stylize(RegExp.prototype.toString.call(value), "regexp");
          }
          if (isDate(value)) {
            return ctx.stylize(Date.prototype.toString.call(value), "date");
          }
          if (isError$1(value)) {
            return formatError(value);
          }
        }
        var base2 = "", array = false, braces = ["{", "}"];
        if (isArray(value)) {
          array = true;
          braces = ["[", "]"];
        }
        if (isFunction(value)) {
          var n = value.name ? ": " + value.name : "";
          base2 = " [Function" + n + "]";
        }
        if (isRegExp(value)) {
          base2 = " " + RegExp.prototype.toString.call(value);
        }
        if (isDate(value)) {
          base2 = " " + Date.prototype.toUTCString.call(value);
        }
        if (isError$1(value)) {
          base2 = " " + formatError(value);
        }
        if (keys2.length === 0 && (!array || value.length == 0)) {
          return braces[0] + base2 + braces[1];
        }
        if (recurseTimes < 0) {
          if (isRegExp(value)) {
            return ctx.stylize(RegExp.prototype.toString.call(value), "regexp");
          } else {
            return ctx.stylize("[Object]", "special");
          }
        }
        ctx.seen.push(value);
        var output;
        if (array) {
          output = formatArray(ctx, value, recurseTimes, visibleKeys, keys2);
        } else {
          output = keys2.map(function(key) {
            return formatProperty(ctx, value, recurseTimes, visibleKeys, key, array);
          });
        }
        ctx.seen.pop();
        return reduceToSingleString(output, base2, braces);
      }
      function formatPrimitive(ctx, value) {
        if (isUndefined(value))
          return ctx.stylize("undefined", "undefined");
        if (isString$2(value)) {
          var simple = "'" + JSON.stringify(value).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
          return ctx.stylize(simple, "string");
        }
        if (isNumber(value))
          return ctx.stylize("" + value, "number");
        if (isBoolean(value))
          return ctx.stylize("" + value, "boolean");
        if (isNull(value))
          return ctx.stylize("null", "null");
      }
      function formatError(value) {
        return "[" + Error.prototype.toString.call(value) + "]";
      }
      function formatArray(ctx, value, recurseTimes, visibleKeys, keys2) {
        var output = [];
        for (var i = 0, l = value.length; i < l; ++i) {
          if (hasOwnProperty(value, String(i))) {
            output.push(formatProperty(
              ctx,
              value,
              recurseTimes,
              visibleKeys,
              String(i),
              true
            ));
          } else {
            output.push("");
          }
        }
        keys2.forEach(function(key) {
          if (!key.match(/^\d+$/)) {
            output.push(formatProperty(
              ctx,
              value,
              recurseTimes,
              visibleKeys,
              key,
              true
            ));
          }
        });
        return output;
      }
      function formatProperty(ctx, value, recurseTimes, visibleKeys, key, array) {
        var name, str, desc;
        desc = Object.getOwnPropertyDescriptor(value, key) || { value: value[key] };
        if (desc.get) {
          if (desc.set) {
            str = ctx.stylize("[Getter/Setter]", "special");
          } else {
            str = ctx.stylize("[Getter]", "special");
          }
        } else {
          if (desc.set) {
            str = ctx.stylize("[Setter]", "special");
          }
        }
        if (!hasOwnProperty(visibleKeys, key)) {
          name = "[" + key + "]";
        }
        if (!str) {
          if (ctx.seen.indexOf(desc.value) < 0) {
            if (isNull(recurseTimes)) {
              str = formatValue(ctx, desc.value, null);
            } else {
              str = formatValue(ctx, desc.value, recurseTimes - 1);
            }
            if (str.indexOf("\n") > -1) {
              if (array) {
                str = str.split("\n").map(function(line) {
                  return "  " + line;
                }).join("\n").substr(2);
              } else {
                str = "\n" + str.split("\n").map(function(line) {
                  return "   " + line;
                }).join("\n");
              }
            }
          } else {
            str = ctx.stylize("[Circular]", "special");
          }
        }
        if (isUndefined(name)) {
          if (array && key.match(/^\d+$/)) {
            return str;
          }
          name = JSON.stringify("" + key);
          if (name.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)) {
            name = name.substr(1, name.length - 2);
            name = ctx.stylize(name, "name");
          } else {
            name = name.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'");
            name = ctx.stylize(name, "string");
          }
        }
        return name + ": " + str;
      }
      function reduceToSingleString(output, base2, braces) {
        var length = output.reduce(function(prev, cur) {
          if (cur.indexOf("\n") >= 0) ;
          return prev + cur.replace(/\u001b\[\d\d?m/g, "").length + 1;
        }, 0);
        if (length > 60) {
          return braces[0] + (base2 === "" ? "" : base2 + "\n ") + " " + output.join(",\n  ") + " " + braces[1];
        }
        return braces[0] + base2 + " " + output.join(", ") + " " + braces[1];
      }
      function isArray(ar) {
        return Array.isArray(ar);
      }
      function isBoolean(arg) {
        return typeof arg === "boolean";
      }
      function isNull(arg) {
        return arg === null;
      }
      function isNullOrUndefined(arg) {
        return arg == null;
      }
      function isNumber(arg) {
        return typeof arg === "number";
      }
      function isString$2(arg) {
        return typeof arg === "string";
      }
      function isSymbol(arg) {
        return typeof arg === "symbol";
      }
      function isUndefined(arg) {
        return arg === void 0;
      }
      function isRegExp(re) {
        return isObject(re) && objectToString(re) === "[object RegExp]";
      }
      function isObject(arg) {
        return typeof arg === "object" && arg !== null;
      }
      function isDate(d) {
        return isObject(d) && objectToString(d) === "[object Date]";
      }
      function isError$1(e) {
        return isObject(e) && (objectToString(e) === "[object Error]" || e instanceof Error);
      }
      function isFunction(arg) {
        return typeof arg === "function";
      }
      function isPrimitive(arg) {
        return arg === null || typeof arg === "boolean" || typeof arg === "number" || typeof arg === "string" || typeof arg === "symbol" || // ES6 symbol
        typeof arg === "undefined";
      }
      function isBuffer(maybeBuf) {
        return Buffer2.isBuffer(maybeBuf);
      }
      function objectToString(o) {
        return Object.prototype.toString.call(o);
      }
      function pad$1(n) {
        return n < 10 ? "0" + n.toString(10) : n.toString(10);
      }
      var months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
      ];
      function timestamp4() {
        var d = /* @__PURE__ */ new Date();
        var time = [
          pad$1(d.getHours()),
          pad$1(d.getMinutes()),
          pad$1(d.getSeconds())
        ].join(":");
        return [d.getDate(), months[d.getMonth()], time].join(" ");
      }
      function log() {
        console.log("%s - %s", timestamp4(), format.apply(null, arguments));
      }
      function _extend(origin, add) {
        if (!add || !isObject(add)) return origin;
        var keys2 = Object.keys(add);
        var i = keys2.length;
        while (i--) {
          origin[keys2[i]] = add[keys2[i]];
        }
        return origin;
      }
      function hasOwnProperty(obj, prop) {
        return Object.prototype.hasOwnProperty.call(obj, prop);
      }
      var kCustomPromisifiedSymbol = typeof Symbol !== "undefined" ? /* @__PURE__ */ Symbol("util.promisify.custom") : void 0;
      function promisify(original) {
        if (typeof original !== "function")
          throw new TypeError('The "original" argument must be of type Function');
        if (kCustomPromisifiedSymbol && original[kCustomPromisifiedSymbol]) {
          var fn = original[kCustomPromisifiedSymbol];
          if (typeof fn !== "function") {
            throw new TypeError('The "util.promisify.custom" argument must be of type Function');
          }
          Object.defineProperty(fn, kCustomPromisifiedSymbol, {
            value: fn,
            enumerable: false,
            writable: false,
            configurable: true
          });
          return fn;
        }
        function fn() {
          var promiseResolve, promiseReject;
          var promise = new Promise(function(resolve2, reject) {
            promiseResolve = resolve2;
            promiseReject = reject;
          });
          var args = [];
          for (var i = 0; i < arguments.length; i++) {
            args.push(arguments[i]);
          }
          args.push(function(err, value) {
            if (err) {
              promiseReject(err);
            } else {
              promiseResolve(value);
            }
          });
          try {
            original.apply(this, args);
          } catch (err) {
            promiseReject(err);
          }
          return promise;
        }
        Object.setPrototypeOf(fn, Object.getPrototypeOf(original));
        if (kCustomPromisifiedSymbol) Object.defineProperty(fn, kCustomPromisifiedSymbol, {
          value: fn,
          enumerable: false,
          writable: false,
          configurable: true
        });
        return Object.defineProperties(
          fn,
          getOwnPropertyDescriptors(original)
        );
      }
      promisify.custom = kCustomPromisifiedSymbol;
      function callbackifyOnRejected(reason, cb) {
        if (!reason) {
          var newReason = new Error("Promise was rejected with a falsy value");
          newReason.reason = reason;
          reason = newReason;
        }
        return cb(reason);
      }
      function callbackify(original) {
        if (typeof original !== "function") {
          throw new TypeError('The "original" argument must be of type Function');
        }
        function callbackified() {
          var args = [];
          for (var i = 0; i < arguments.length; i++) {
            args.push(arguments[i]);
          }
          var maybeCb = args.pop();
          if (typeof maybeCb !== "function") {
            throw new TypeError("The last argument must be of type Function");
          }
          var self2 = this;
          var cb = function() {
            return maybeCb.apply(self2, arguments);
          };
          original.apply(this, args).then(
            function(ret) {
              browser$1$1.nextTick(cb.bind(null, null, ret));
            },
            function(rej) {
              browser$1$1.nextTick(callbackifyOnRejected.bind(null, rej, cb));
            }
          );
        }
        Object.setPrototypeOf(callbackified, Object.getPrototypeOf(original));
        Object.defineProperties(callbackified, getOwnPropertyDescriptors(original));
        return callbackified;
      }
      var util = {
        inherits,
        _extend,
        log,
        isBuffer,
        isPrimitive,
        isFunction,
        isError: isError$1,
        isDate,
        isObject,
        isRegExp,
        isUndefined,
        isSymbol,
        isString: isString$2,
        isNumber,
        isNullOrUndefined,
        isNull,
        isBoolean,
        isArray,
        inspect,
        deprecate,
        format,
        debuglog,
        promisify,
        callbackify
      };
      var _polyfillNode_util = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        _extend,
        callbackify,
        debuglog,
        default: util,
        deprecate,
        format,
        inherits,
        inspect,
        isArray,
        isBoolean,
        isBuffer,
        isDate,
        isError: isError$1,
        isFunction,
        isNull,
        isNullOrUndefined,
        isNumber,
        isObject,
        isPrimitive,
        isRegExp,
        isString: isString$2,
        isSymbol,
        isUndefined,
        log,
        promisify
      });
      function BufferList() {
        this.head = null;
        this.tail = null;
        this.length = 0;
      }
      BufferList.prototype.push = function(v2) {
        var entry = { data: v2, next: null };
        if (this.length > 0) this.tail.next = entry;
        else this.head = entry;
        this.tail = entry;
        ++this.length;
      };
      BufferList.prototype.unshift = function(v2) {
        var entry = { data: v2, next: this.head };
        if (this.length === 0) this.tail = entry;
        this.head = entry;
        ++this.length;
      };
      BufferList.prototype.shift = function() {
        if (this.length === 0) return;
        var ret = this.head.data;
        if (this.length === 1) this.head = this.tail = null;
        else this.head = this.head.next;
        --this.length;
        return ret;
      };
      BufferList.prototype.clear = function() {
        this.head = this.tail = null;
        this.length = 0;
      };
      BufferList.prototype.join = function(s) {
        if (this.length === 0) return "";
        var p = this.head;
        var ret = "" + p.data;
        while (p = p.next) {
          ret += s + p.data;
        }
        return ret;
      };
      BufferList.prototype.concat = function(n) {
        if (this.length === 0) return Buffer2.alloc(0);
        if (this.length === 1) return this.head.data;
        var ret = Buffer2.allocUnsafe(n >>> 0);
        var p = this.head;
        var i = 0;
        while (p) {
          p.data.copy(ret, i);
          i += p.data.length;
          p = p.next;
        }
        return ret;
      };
      var isBufferEncoding = Buffer2.isEncoding || function(encoding) {
        switch (encoding && encoding.toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
          case "raw":
            return true;
          default:
            return false;
        }
      };
      function assertEncoding(encoding) {
        if (encoding && !isBufferEncoding(encoding)) {
          throw new Error("Unknown encoding: " + encoding);
        }
      }
      function StringDecoder(encoding) {
        this.encoding = (encoding || "utf8").toLowerCase().replace(/[-_]/, "");
        assertEncoding(encoding);
        switch (this.encoding) {
          case "utf8":
            this.surrogateSize = 3;
            break;
          case "ucs2":
          case "utf16le":
            this.surrogateSize = 2;
            this.detectIncompleteChar = utf16DetectIncompleteChar;
            break;
          case "base64":
            this.surrogateSize = 3;
            this.detectIncompleteChar = base64DetectIncompleteChar;
            break;
          default:
            this.write = passThroughWrite;
            return;
        }
        this.charBuffer = new Buffer2(6);
        this.charReceived = 0;
        this.charLength = 0;
      }
      StringDecoder.prototype.write = function(buffer) {
        var charStr = "";
        while (this.charLength) {
          var available = buffer.length >= this.charLength - this.charReceived ? this.charLength - this.charReceived : buffer.length;
          buffer.copy(this.charBuffer, this.charReceived, 0, available);
          this.charReceived += available;
          if (this.charReceived < this.charLength) {
            return "";
          }
          buffer = buffer.slice(available, buffer.length);
          charStr = this.charBuffer.slice(0, this.charLength).toString(this.encoding);
          var charCode = charStr.charCodeAt(charStr.length - 1);
          if (charCode >= 55296 && charCode <= 56319) {
            this.charLength += this.surrogateSize;
            charStr = "";
            continue;
          }
          this.charReceived = this.charLength = 0;
          if (buffer.length === 0) {
            return charStr;
          }
          break;
        }
        this.detectIncompleteChar(buffer);
        var end = buffer.length;
        if (this.charLength) {
          buffer.copy(this.charBuffer, 0, buffer.length - this.charReceived, end);
          end -= this.charReceived;
        }
        charStr += buffer.toString(this.encoding, 0, end);
        var end = charStr.length - 1;
        var charCode = charStr.charCodeAt(end);
        if (charCode >= 55296 && charCode <= 56319) {
          var size = this.surrogateSize;
          this.charLength += size;
          this.charReceived += size;
          this.charBuffer.copy(this.charBuffer, size, 0, size);
          buffer.copy(this.charBuffer, 0, 0, size);
          return charStr.substring(0, end);
        }
        return charStr;
      };
      StringDecoder.prototype.detectIncompleteChar = function(buffer) {
        var i = buffer.length >= 3 ? 3 : buffer.length;
        for (; i > 0; i--) {
          var c = buffer[buffer.length - i];
          if (i == 1 && c >> 5 == 6) {
            this.charLength = 2;
            break;
          }
          if (i <= 2 && c >> 4 == 14) {
            this.charLength = 3;
            break;
          }
          if (i <= 3 && c >> 3 == 30) {
            this.charLength = 4;
            break;
          }
        }
        this.charReceived = i;
      };
      StringDecoder.prototype.end = function(buffer) {
        var res = "";
        if (buffer && buffer.length)
          res = this.write(buffer);
        if (this.charReceived) {
          var cr = this.charReceived;
          var buf = this.charBuffer;
          var enc = this.encoding;
          res += buf.slice(0, cr).toString(enc);
        }
        return res;
      };
      function passThroughWrite(buffer) {
        return buffer.toString(this.encoding);
      }
      function utf16DetectIncompleteChar(buffer) {
        this.charReceived = buffer.length % 2;
        this.charLength = this.charReceived ? 2 : 0;
      }
      function base64DetectIncompleteChar(buffer) {
        this.charReceived = buffer.length % 3;
        this.charLength = this.charReceived ? 3 : 0;
      }
      Readable.ReadableState = ReadableState;
      var debug$3 = debuglog("stream");
      inherits(Readable, EventEmitter3);
      function prependListener(emitter, event2, fn) {
        if (typeof emitter.prependListener === "function") {
          return emitter.prependListener(event2, fn);
        } else {
          if (!emitter._events || !emitter._events[event2])
            emitter.on(event2, fn);
          else if (Array.isArray(emitter._events[event2]))
            emitter._events[event2].unshift(fn);
          else
            emitter._events[event2] = [fn, emitter._events[event2]];
        }
      }
      function listenerCount(emitter, type) {
        return emitter.listeners(type).length;
      }
      function ReadableState(options, stream) {
        options = options || {};
        this.objectMode = !!options.objectMode;
        if (stream instanceof Duplex) this.objectMode = this.objectMode || !!options.readableObjectMode;
        var hwm = options.highWaterMark;
        var defaultHwm = this.objectMode ? 16 : 16 * 1024;
        this.highWaterMark = hwm || hwm === 0 ? hwm : defaultHwm;
        this.highWaterMark = ~~this.highWaterMark;
        this.buffer = new BufferList();
        this.length = 0;
        this.pipes = null;
        this.pipesCount = 0;
        this.flowing = null;
        this.ended = false;
        this.endEmitted = false;
        this.reading = false;
        this.sync = true;
        this.needReadable = false;
        this.emittedReadable = false;
        this.readableListening = false;
        this.resumeScheduled = false;
        this.defaultEncoding = options.defaultEncoding || "utf8";
        this.ranOut = false;
        this.awaitDrain = 0;
        this.readingMore = false;
        this.decoder = null;
        this.encoding = null;
        if (options.encoding) {
          this.decoder = new StringDecoder(options.encoding);
          this.encoding = options.encoding;
        }
      }
      function Readable(options) {
        if (!(this instanceof Readable)) return new Readable(options);
        this._readableState = new ReadableState(options, this);
        this.readable = true;
        if (options && typeof options.read === "function") this._read = options.read;
        EventEmitter3.call(this);
      }
      Readable.prototype.push = function(chunk, encoding) {
        var state = this._readableState;
        if (!state.objectMode && typeof chunk === "string") {
          encoding = encoding || state.defaultEncoding;
          if (encoding !== state.encoding) {
            chunk = Buffer2.from(chunk, encoding);
            encoding = "";
          }
        }
        return readableAddChunk(this, state, chunk, encoding, false);
      };
      Readable.prototype.unshift = function(chunk) {
        var state = this._readableState;
        return readableAddChunk(this, state, chunk, "", true);
      };
      Readable.prototype.isPaused = function() {
        return this._readableState.flowing === false;
      };
      function readableAddChunk(stream, state, chunk, encoding, addToFront) {
        var er = chunkInvalid(state, chunk);
        if (er) {
          stream.emit("error", er);
        } else if (chunk === null) {
          state.reading = false;
          onEofChunk(stream, state);
        } else if (state.objectMode || chunk && chunk.length > 0) {
          if (state.ended && !addToFront) {
            var e = new Error("stream.push() after EOF");
            stream.emit("error", e);
          } else if (state.endEmitted && addToFront) {
            var _e = new Error("stream.unshift() after end event");
            stream.emit("error", _e);
          } else {
            var skipAdd;
            if (state.decoder && !addToFront && !encoding) {
              chunk = state.decoder.write(chunk);
              skipAdd = !state.objectMode && chunk.length === 0;
            }
            if (!addToFront) state.reading = false;
            if (!skipAdd) {
              if (state.flowing && state.length === 0 && !state.sync) {
                stream.emit("data", chunk);
                stream.read(0);
              } else {
                state.length += state.objectMode ? 1 : chunk.length;
                if (addToFront) state.buffer.unshift(chunk);
                else state.buffer.push(chunk);
                if (state.needReadable) emitReadable(stream);
              }
            }
            maybeReadMore(stream, state);
          }
        } else if (!addToFront) {
          state.reading = false;
        }
        return needMoreData(state);
      }
      function needMoreData(state) {
        return !state.ended && (state.needReadable || state.length < state.highWaterMark || state.length === 0);
      }
      Readable.prototype.setEncoding = function(enc) {
        this._readableState.decoder = new StringDecoder(enc);
        this._readableState.encoding = enc;
        return this;
      };
      var MAX_HWM = 8388608;
      function computeNewHighWaterMark(n) {
        if (n >= MAX_HWM) {
          n = MAX_HWM;
        } else {
          n--;
          n |= n >>> 1;
          n |= n >>> 2;
          n |= n >>> 4;
          n |= n >>> 8;
          n |= n >>> 16;
          n++;
        }
        return n;
      }
      function howMuchToRead(n, state) {
        if (n <= 0 || state.length === 0 && state.ended) return 0;
        if (state.objectMode) return 1;
        if (n !== n) {
          if (state.flowing && state.length) return state.buffer.head.data.length;
          else return state.length;
        }
        if (n > state.highWaterMark) state.highWaterMark = computeNewHighWaterMark(n);
        if (n <= state.length) return n;
        if (!state.ended) {
          state.needReadable = true;
          return 0;
        }
        return state.length;
      }
      Readable.prototype.read = function(n) {
        debug$3("read", n);
        n = parseInt(n, 10);
        var state = this._readableState;
        var nOrig = n;
        if (n !== 0) state.emittedReadable = false;
        if (n === 0 && state.needReadable && (state.length >= state.highWaterMark || state.ended)) {
          debug$3("read: emitReadable", state.length, state.ended);
          if (state.length === 0 && state.ended) endReadable(this);
          else emitReadable(this);
          return null;
        }
        n = howMuchToRead(n, state);
        if (n === 0 && state.ended) {
          if (state.length === 0) endReadable(this);
          return null;
        }
        var doRead = state.needReadable;
        debug$3("need readable", doRead);
        if (state.length === 0 || state.length - n < state.highWaterMark) {
          doRead = true;
          debug$3("length less than watermark", doRead);
        }
        if (state.ended || state.reading) {
          doRead = false;
          debug$3("reading or ended", doRead);
        } else if (doRead) {
          debug$3("do read");
          state.reading = true;
          state.sync = true;
          if (state.length === 0) state.needReadable = true;
          this._read(state.highWaterMark);
          state.sync = false;
          if (!state.reading) n = howMuchToRead(nOrig, state);
        }
        var ret;
        if (n > 0) ret = fromList(n, state);
        else ret = null;
        if (ret === null) {
          state.needReadable = true;
          n = 0;
        } else {
          state.length -= n;
        }
        if (state.length === 0) {
          if (!state.ended) state.needReadable = true;
          if (nOrig !== n && state.ended) endReadable(this);
        }
        if (ret !== null) this.emit("data", ret);
        return ret;
      };
      function chunkInvalid(state, chunk) {
        var er = null;
        if (!Buffer2.isBuffer(chunk) && typeof chunk !== "string" && chunk !== null && chunk !== void 0 && !state.objectMode) {
          er = new TypeError("Invalid non-string/buffer chunk");
        }
        return er;
      }
      function onEofChunk(stream, state) {
        if (state.ended) return;
        if (state.decoder) {
          var chunk = state.decoder.end();
          if (chunk && chunk.length) {
            state.buffer.push(chunk);
            state.length += state.objectMode ? 1 : chunk.length;
          }
        }
        state.ended = true;
        emitReadable(stream);
      }
      function emitReadable(stream) {
        var state = stream._readableState;
        state.needReadable = false;
        if (!state.emittedReadable) {
          debug$3("emitReadable", state.flowing);
          state.emittedReadable = true;
          if (state.sync) nextTick(emitReadable_, stream);
          else emitReadable_(stream);
        }
      }
      function emitReadable_(stream) {
        debug$3("emit readable");
        stream.emit("readable");
        flow(stream);
      }
      function maybeReadMore(stream, state) {
        if (!state.readingMore) {
          state.readingMore = true;
          nextTick(maybeReadMore_, stream, state);
        }
      }
      function maybeReadMore_(stream, state) {
        var len = state.length;
        while (!state.reading && !state.flowing && !state.ended && state.length < state.highWaterMark) {
          debug$3("maybeReadMore read 0");
          stream.read(0);
          if (len === state.length)
            break;
          else len = state.length;
        }
        state.readingMore = false;
      }
      Readable.prototype._read = function(n) {
        this.emit("error", new Error("not implemented"));
      };
      Readable.prototype.pipe = function(dest, pipeOpts) {
        var src = this;
        var state = this._readableState;
        switch (state.pipesCount) {
          case 0:
            state.pipes = dest;
            break;
          case 1:
            state.pipes = [state.pipes, dest];
            break;
          default:
            state.pipes.push(dest);
            break;
        }
        state.pipesCount += 1;
        debug$3("pipe count=%d opts=%j", state.pipesCount, pipeOpts);
        var doEnd = !pipeOpts || pipeOpts.end !== false;
        var endFn = doEnd ? onend2 : cleanup;
        if (state.endEmitted) nextTick(endFn);
        else src.once("end", endFn);
        dest.on("unpipe", onunpipe);
        function onunpipe(readable) {
          debug$3("onunpipe");
          if (readable === src) {
            cleanup();
          }
        }
        function onend2() {
          debug$3("onend");
          dest.end();
        }
        var ondrain = pipeOnDrain(src);
        dest.on("drain", ondrain);
        var cleanedUp = false;
        function cleanup() {
          debug$3("cleanup");
          dest.removeListener("close", onclose);
          dest.removeListener("finish", onfinish);
          dest.removeListener("drain", ondrain);
          dest.removeListener("error", onerror);
          dest.removeListener("unpipe", onunpipe);
          src.removeListener("end", onend2);
          src.removeListener("end", cleanup);
          src.removeListener("data", ondata);
          cleanedUp = true;
          if (state.awaitDrain && (!dest._writableState || dest._writableState.needDrain)) ondrain();
        }
        var increasedAwaitDrain = false;
        src.on("data", ondata);
        function ondata(chunk) {
          debug$3("ondata");
          increasedAwaitDrain = false;
          var ret = dest.write(chunk);
          if (false === ret && !increasedAwaitDrain) {
            if ((state.pipesCount === 1 && state.pipes === dest || state.pipesCount > 1 && indexOf(state.pipes, dest) !== -1) && !cleanedUp) {
              debug$3("false write response, pause", src._readableState.awaitDrain);
              src._readableState.awaitDrain++;
              increasedAwaitDrain = true;
            }
            src.pause();
          }
        }
        function onerror(er) {
          debug$3("onerror", er);
          unpipe();
          dest.removeListener("error", onerror);
          if (listenerCount(dest, "error") === 0) dest.emit("error", er);
        }
        prependListener(dest, "error", onerror);
        function onclose() {
          dest.removeListener("finish", onfinish);
          unpipe();
        }
        dest.once("close", onclose);
        function onfinish() {
          debug$3("onfinish");
          dest.removeListener("close", onclose);
          unpipe();
        }
        dest.once("finish", onfinish);
        function unpipe() {
          debug$3("unpipe");
          src.unpipe(dest);
        }
        dest.emit("pipe", src);
        if (!state.flowing) {
          debug$3("pipe resume");
          src.resume();
        }
        return dest;
      };
      function pipeOnDrain(src) {
        return function() {
          var state = src._readableState;
          debug$3("pipeOnDrain", state.awaitDrain);
          if (state.awaitDrain) state.awaitDrain--;
          if (state.awaitDrain === 0 && src.listeners("data").length) {
            state.flowing = true;
            flow(src);
          }
        };
      }
      Readable.prototype.unpipe = function(dest) {
        var state = this._readableState;
        if (state.pipesCount === 0) return this;
        if (state.pipesCount === 1) {
          if (dest && dest !== state.pipes) return this;
          if (!dest) dest = state.pipes;
          state.pipes = null;
          state.pipesCount = 0;
          state.flowing = false;
          if (dest) dest.emit("unpipe", this);
          return this;
        }
        if (!dest) {
          var dests = state.pipes;
          var len = state.pipesCount;
          state.pipes = null;
          state.pipesCount = 0;
          state.flowing = false;
          for (var _i = 0; _i < len; _i++) {
            dests[_i].emit("unpipe", this);
          }
          return this;
        }
        var i = indexOf(state.pipes, dest);
        if (i === -1) return this;
        state.pipes.splice(i, 1);
        state.pipesCount -= 1;
        if (state.pipesCount === 1) state.pipes = state.pipes[0];
        dest.emit("unpipe", this);
        return this;
      };
      Readable.prototype.on = function(ev, fn) {
        var res = EventEmitter3.prototype.on.call(this, ev, fn);
        if (ev === "data") {
          if (this._readableState.flowing !== false) this.resume();
        } else if (ev === "readable") {
          var state = this._readableState;
          if (!state.endEmitted && !state.readableListening) {
            state.readableListening = state.needReadable = true;
            state.emittedReadable = false;
            if (!state.reading) {
              nextTick(nReadingNextTick, this);
            } else if (state.length) {
              emitReadable(this);
            }
          }
        }
        return res;
      };
      Readable.prototype.addListener = Readable.prototype.on;
      function nReadingNextTick(self2) {
        debug$3("readable nexttick read 0");
        self2.read(0);
      }
      Readable.prototype.resume = function() {
        var state = this._readableState;
        if (!state.flowing) {
          debug$3("resume");
          state.flowing = true;
          resume(this, state);
        }
        return this;
      };
      function resume(stream, state) {
        if (!state.resumeScheduled) {
          state.resumeScheduled = true;
          nextTick(resume_, stream, state);
        }
      }
      function resume_(stream, state) {
        if (!state.reading) {
          debug$3("resume read 0");
          stream.read(0);
        }
        state.resumeScheduled = false;
        state.awaitDrain = 0;
        stream.emit("resume");
        flow(stream);
        if (state.flowing && !state.reading) stream.read(0);
      }
      Readable.prototype.pause = function() {
        debug$3("call pause flowing=%j", this._readableState.flowing);
        if (false !== this._readableState.flowing) {
          debug$3("pause");
          this._readableState.flowing = false;
          this.emit("pause");
        }
        return this;
      };
      function flow(stream) {
        var state = stream._readableState;
        debug$3("flow", state.flowing);
        while (state.flowing && stream.read() !== null) {
        }
      }
      Readable.prototype.wrap = function(stream) {
        var state = this._readableState;
        var paused = false;
        var self2 = this;
        stream.on("end", function() {
          debug$3("wrapped end");
          if (state.decoder && !state.ended) {
            var chunk = state.decoder.end();
            if (chunk && chunk.length) self2.push(chunk);
          }
          self2.push(null);
        });
        stream.on("data", function(chunk) {
          debug$3("wrapped data");
          if (state.decoder) chunk = state.decoder.write(chunk);
          if (state.objectMode && (chunk === null || chunk === void 0)) return;
          else if (!state.objectMode && (!chunk || !chunk.length)) return;
          var ret = self2.push(chunk);
          if (!ret) {
            paused = true;
            stream.pause();
          }
        });
        for (var i in stream) {
          if (this[i] === void 0 && typeof stream[i] === "function") {
            this[i] = /* @__PURE__ */ (function(method2) {
              return function() {
                return stream[method2].apply(stream, arguments);
              };
            })(i);
          }
        }
        var events = ["error", "close", "destroy", "pause", "resume"];
        forEach(events, function(ev) {
          stream.on(ev, self2.emit.bind(self2, ev));
        });
        self2._read = function(n) {
          debug$3("wrapped _read", n);
          if (paused) {
            paused = false;
            stream.resume();
          }
        };
        return self2;
      };
      Readable._fromList = fromList;
      function fromList(n, state) {
        if (state.length === 0) return null;
        var ret;
        if (state.objectMode) ret = state.buffer.shift();
        else if (!n || n >= state.length) {
          if (state.decoder) ret = state.buffer.join("");
          else if (state.buffer.length === 1) ret = state.buffer.head.data;
          else ret = state.buffer.concat(state.length);
          state.buffer.clear();
        } else {
          ret = fromListPartial(n, state.buffer, state.decoder);
        }
        return ret;
      }
      function fromListPartial(n, list2, hasStrings) {
        var ret;
        if (n < list2.head.data.length) {
          ret = list2.head.data.slice(0, n);
          list2.head.data = list2.head.data.slice(n);
        } else if (n === list2.head.data.length) {
          ret = list2.shift();
        } else {
          ret = hasStrings ? copyFromBufferString(n, list2) : copyFromBuffer(n, list2);
        }
        return ret;
      }
      function copyFromBufferString(n, list2) {
        var p = list2.head;
        var c = 1;
        var ret = p.data;
        n -= ret.length;
        while (p = p.next) {
          var str = p.data;
          var nb = n > str.length ? str.length : n;
          if (nb === str.length) ret += str;
          else ret += str.slice(0, n);
          n -= nb;
          if (n === 0) {
            if (nb === str.length) {
              ++c;
              if (p.next) list2.head = p.next;
              else list2.head = list2.tail = null;
            } else {
              list2.head = p;
              p.data = str.slice(nb);
            }
            break;
          }
          ++c;
        }
        list2.length -= c;
        return ret;
      }
      function copyFromBuffer(n, list2) {
        var ret = Buffer2.allocUnsafe(n);
        var p = list2.head;
        var c = 1;
        p.data.copy(ret);
        n -= p.data.length;
        while (p = p.next) {
          var buf = p.data;
          var nb = n > buf.length ? buf.length : n;
          buf.copy(ret, ret.length - n, 0, nb);
          n -= nb;
          if (n === 0) {
            if (nb === buf.length) {
              ++c;
              if (p.next) list2.head = p.next;
              else list2.head = list2.tail = null;
            } else {
              list2.head = p;
              p.data = buf.slice(nb);
            }
            break;
          }
          ++c;
        }
        list2.length -= c;
        return ret;
      }
      function endReadable(stream) {
        var state = stream._readableState;
        if (state.length > 0) throw new Error('"endReadable()" called on non-empty stream');
        if (!state.endEmitted) {
          state.ended = true;
          nextTick(endReadableNT, state, stream);
        }
      }
      function endReadableNT(state, stream) {
        if (!state.endEmitted && state.length === 0) {
          state.endEmitted = true;
          stream.readable = false;
          stream.emit("end");
        }
      }
      function forEach(xs, f) {
        for (var i = 0, l = xs.length; i < l; i++) {
          f(xs[i], i);
        }
      }
      function indexOf(xs, x) {
        for (var i = 0, l = xs.length; i < l; i++) {
          if (xs[i] === x) return i;
        }
        return -1;
      }
      Writable.WritableState = WritableState;
      inherits(Writable, EventEmitter3);
      function nop() {
      }
      function WriteReq(chunk, encoding, cb) {
        this.chunk = chunk;
        this.encoding = encoding;
        this.callback = cb;
        this.next = null;
      }
      function WritableState(options, stream) {
        Object.defineProperty(this, "buffer", {
          get: deprecate(function() {
            return this.getBuffer();
          }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.")
        });
        options = options || {};
        this.objectMode = !!options.objectMode;
        if (stream instanceof Duplex) this.objectMode = this.objectMode || !!options.writableObjectMode;
        var hwm = options.highWaterMark;
        var defaultHwm = this.objectMode ? 16 : 16 * 1024;
        this.highWaterMark = hwm || hwm === 0 ? hwm : defaultHwm;
        this.highWaterMark = ~~this.highWaterMark;
        this.needDrain = false;
        this.ending = false;
        this.ended = false;
        this.finished = false;
        var noDecode = options.decodeStrings === false;
        this.decodeStrings = !noDecode;
        this.defaultEncoding = options.defaultEncoding || "utf8";
        this.length = 0;
        this.writing = false;
        this.corked = 0;
        this.sync = true;
        this.bufferProcessing = false;
        this.onwrite = function(er) {
          onwrite(stream, er);
        };
        this.writecb = null;
        this.writelen = 0;
        this.bufferedRequest = null;
        this.lastBufferedRequest = null;
        this.pendingcb = 0;
        this.prefinished = false;
        this.errorEmitted = false;
        this.bufferedRequestCount = 0;
        this.corkedRequestsFree = new CorkedRequest(this);
      }
      WritableState.prototype.getBuffer = function writableStateGetBuffer() {
        var current = this.bufferedRequest;
        var out = [];
        while (current) {
          out.push(current);
          current = current.next;
        }
        return out;
      };
      function Writable(options) {
        if (!(this instanceof Writable) && !(this instanceof Duplex)) return new Writable(options);
        this._writableState = new WritableState(options, this);
        this.writable = true;
        if (options) {
          if (typeof options.write === "function") this._write = options.write;
          if (typeof options.writev === "function") this._writev = options.writev;
        }
        EventEmitter3.call(this);
      }
      Writable.prototype.pipe = function() {
        this.emit("error", new Error("Cannot pipe, not readable"));
      };
      function writeAfterEnd(stream, cb) {
        var er = new Error("write after end");
        stream.emit("error", er);
        nextTick(cb, er);
      }
      function validChunk(stream, state, chunk, cb) {
        var valid = true;
        var er = false;
        if (chunk === null) {
          er = new TypeError("May not write null values to stream");
        } else if (!Buffer2.isBuffer(chunk) && typeof chunk !== "string" && chunk !== void 0 && !state.objectMode) {
          er = new TypeError("Invalid non-string/buffer chunk");
        }
        if (er) {
          stream.emit("error", er);
          nextTick(cb, er);
          valid = false;
        }
        return valid;
      }
      Writable.prototype.write = function(chunk, encoding, cb) {
        var state = this._writableState;
        var ret = false;
        if (typeof encoding === "function") {
          cb = encoding;
          encoding = null;
        }
        if (Buffer2.isBuffer(chunk)) encoding = "buffer";
        else if (!encoding) encoding = state.defaultEncoding;
        if (typeof cb !== "function") cb = nop;
        if (state.ended) writeAfterEnd(this, cb);
        else if (validChunk(this, state, chunk, cb)) {
          state.pendingcb++;
          ret = writeOrBuffer(this, state, chunk, encoding, cb);
        }
        return ret;
      };
      Writable.prototype.cork = function() {
        var state = this._writableState;
        state.corked++;
      };
      Writable.prototype.uncork = function() {
        var state = this._writableState;
        if (state.corked) {
          state.corked--;
          if (!state.writing && !state.corked && !state.finished && !state.bufferProcessing && state.bufferedRequest) clearBuffer(this, state);
        }
      };
      Writable.prototype.setDefaultEncoding = function setDefaultEncoding(encoding) {
        if (typeof encoding === "string") encoding = encoding.toLowerCase();
        if (!(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((encoding + "").toLowerCase()) > -1)) throw new TypeError("Unknown encoding: " + encoding);
        this._writableState.defaultEncoding = encoding;
        return this;
      };
      function decodeChunk(state, chunk, encoding) {
        if (!state.objectMode && state.decodeStrings !== false && typeof chunk === "string") {
          chunk = Buffer2.from(chunk, encoding);
        }
        return chunk;
      }
      function writeOrBuffer(stream, state, chunk, encoding, cb) {
        chunk = decodeChunk(state, chunk, encoding);
        if (Buffer2.isBuffer(chunk)) encoding = "buffer";
        var len = state.objectMode ? 1 : chunk.length;
        state.length += len;
        var ret = state.length < state.highWaterMark;
        if (!ret) state.needDrain = true;
        if (state.writing || state.corked) {
          var last = state.lastBufferedRequest;
          state.lastBufferedRequest = new WriteReq(chunk, encoding, cb);
          if (last) {
            last.next = state.lastBufferedRequest;
          } else {
            state.bufferedRequest = state.lastBufferedRequest;
          }
          state.bufferedRequestCount += 1;
        } else {
          doWrite(stream, state, false, len, chunk, encoding, cb);
        }
        return ret;
      }
      function doWrite(stream, state, writev, len, chunk, encoding, cb) {
        state.writelen = len;
        state.writecb = cb;
        state.writing = true;
        state.sync = true;
        if (writev) stream._writev(chunk, state.onwrite);
        else stream._write(chunk, encoding, state.onwrite);
        state.sync = false;
      }
      function onwriteError(stream, state, sync, er, cb) {
        --state.pendingcb;
        if (sync) nextTick(cb, er);
        else cb(er);
        stream._writableState.errorEmitted = true;
        stream.emit("error", er);
      }
      function onwriteStateUpdate(state) {
        state.writing = false;
        state.writecb = null;
        state.length -= state.writelen;
        state.writelen = 0;
      }
      function onwrite(stream, er) {
        var state = stream._writableState;
        var sync = state.sync;
        var cb = state.writecb;
        onwriteStateUpdate(state);
        if (er) onwriteError(stream, state, sync, er, cb);
        else {
          var finished = needFinish(state);
          if (!finished && !state.corked && !state.bufferProcessing && state.bufferedRequest) {
            clearBuffer(stream, state);
          }
          if (sync) {
            nextTick(afterWrite, stream, state, finished, cb);
          } else {
            afterWrite(stream, state, finished, cb);
          }
        }
      }
      function afterWrite(stream, state, finished, cb) {
        if (!finished) onwriteDrain(stream, state);
        state.pendingcb--;
        cb();
        finishMaybe(stream, state);
      }
      function onwriteDrain(stream, state) {
        if (state.length === 0 && state.needDrain) {
          state.needDrain = false;
          stream.emit("drain");
        }
      }
      function clearBuffer(stream, state) {
        state.bufferProcessing = true;
        var entry = state.bufferedRequest;
        if (stream._writev && entry && entry.next) {
          var l = state.bufferedRequestCount;
          var buffer = new Array(l);
          var holder = state.corkedRequestsFree;
          holder.entry = entry;
          var count = 0;
          while (entry) {
            buffer[count] = entry;
            entry = entry.next;
            count += 1;
          }
          doWrite(stream, state, true, state.length, buffer, "", holder.finish);
          state.pendingcb++;
          state.lastBufferedRequest = null;
          if (holder.next) {
            state.corkedRequestsFree = holder.next;
            holder.next = null;
          } else {
            state.corkedRequestsFree = new CorkedRequest(state);
          }
        } else {
          while (entry) {
            var chunk = entry.chunk;
            var encoding = entry.encoding;
            var cb = entry.callback;
            var len = state.objectMode ? 1 : chunk.length;
            doWrite(stream, state, false, len, chunk, encoding, cb);
            entry = entry.next;
            if (state.writing) {
              break;
            }
          }
          if (entry === null) state.lastBufferedRequest = null;
        }
        state.bufferedRequestCount = 0;
        state.bufferedRequest = entry;
        state.bufferProcessing = false;
      }
      Writable.prototype._write = function(chunk, encoding, cb) {
        cb(new Error("not implemented"));
      };
      Writable.prototype._writev = null;
      Writable.prototype.end = function(chunk, encoding, cb) {
        var state = this._writableState;
        if (typeof chunk === "function") {
          cb = chunk;
          chunk = null;
          encoding = null;
        } else if (typeof encoding === "function") {
          cb = encoding;
          encoding = null;
        }
        if (chunk !== null && chunk !== void 0) this.write(chunk, encoding);
        if (state.corked) {
          state.corked = 1;
          this.uncork();
        }
        if (!state.ending && !state.finished) endWritable(this, state, cb);
      };
      function needFinish(state) {
        return state.ending && state.length === 0 && state.bufferedRequest === null && !state.finished && !state.writing;
      }
      function prefinish(stream, state) {
        if (!state.prefinished) {
          state.prefinished = true;
          stream.emit("prefinish");
        }
      }
      function finishMaybe(stream, state) {
        var need = needFinish(state);
        if (need) {
          if (state.pendingcb === 0) {
            prefinish(stream, state);
            state.finished = true;
            stream.emit("finish");
          } else {
            prefinish(stream, state);
          }
        }
        return need;
      }
      function endWritable(stream, state, cb) {
        state.ending = true;
        finishMaybe(stream, state);
        if (cb) {
          if (state.finished) nextTick(cb);
          else stream.once("finish", cb);
        }
        state.ended = true;
        stream.writable = false;
      }
      function CorkedRequest(state) {
        var _this = this;
        this.next = null;
        this.entry = null;
        this.finish = function(err) {
          var entry = _this.entry;
          _this.entry = null;
          while (entry) {
            var cb = entry.callback;
            state.pendingcb--;
            cb(err);
            entry = entry.next;
          }
          if (state.corkedRequestsFree) {
            state.corkedRequestsFree.next = _this;
          } else {
            state.corkedRequestsFree = _this;
          }
        };
      }
      inherits(Duplex, Readable);
      var keys = Object.keys(Writable.prototype);
      for (var v = 0; v < keys.length; v++) {
        var method = keys[v];
        if (!Duplex.prototype[method]) Duplex.prototype[method] = Writable.prototype[method];
      }
      function Duplex(options) {
        if (!(this instanceof Duplex)) return new Duplex(options);
        Readable.call(this, options);
        Writable.call(this, options);
        if (options && options.readable === false) this.readable = false;
        if (options && options.writable === false) this.writable = false;
        this.allowHalfOpen = true;
        if (options && options.allowHalfOpen === false) this.allowHalfOpen = false;
        this.once("end", onend);
      }
      function onend() {
        if (this.allowHalfOpen || this._writableState.ended) return;
        nextTick(onEndNT, this);
      }
      function onEndNT(self2) {
        self2.end();
      }
      inherits(Transform, Duplex);
      function TransformState(stream) {
        this.afterTransform = function(er, data) {
          return afterTransform(stream, er, data);
        };
        this.needTransform = false;
        this.transforming = false;
        this.writecb = null;
        this.writechunk = null;
        this.writeencoding = null;
      }
      function afterTransform(stream, er, data) {
        var ts = stream._transformState;
        ts.transforming = false;
        var cb = ts.writecb;
        if (!cb) return stream.emit("error", new Error("no writecb in Transform class"));
        ts.writechunk = null;
        ts.writecb = null;
        if (data !== null && data !== void 0) stream.push(data);
        cb(er);
        var rs = stream._readableState;
        rs.reading = false;
        if (rs.needReadable || rs.length < rs.highWaterMark) {
          stream._read(rs.highWaterMark);
        }
      }
      function Transform(options) {
        if (!(this instanceof Transform)) return new Transform(options);
        Duplex.call(this, options);
        this._transformState = new TransformState(this);
        var stream = this;
        this._readableState.needReadable = true;
        this._readableState.sync = false;
        if (options) {
          if (typeof options.transform === "function") this._transform = options.transform;
          if (typeof options.flush === "function") this._flush = options.flush;
        }
        this.once("prefinish", function() {
          if (typeof this._flush === "function") this._flush(function(er) {
            done(stream, er);
          });
          else done(stream);
        });
      }
      Transform.prototype.push = function(chunk, encoding) {
        this._transformState.needTransform = false;
        return Duplex.prototype.push.call(this, chunk, encoding);
      };
      Transform.prototype._transform = function(chunk, encoding, cb) {
        throw new Error("Not implemented");
      };
      Transform.prototype._write = function(chunk, encoding, cb) {
        var ts = this._transformState;
        ts.writecb = cb;
        ts.writechunk = chunk;
        ts.writeencoding = encoding;
        if (!ts.transforming) {
          var rs = this._readableState;
          if (ts.needTransform || rs.needReadable || rs.length < rs.highWaterMark) this._read(rs.highWaterMark);
        }
      };
      Transform.prototype._read = function(n) {
        var ts = this._transformState;
        if (ts.writechunk !== null && ts.writecb && !ts.transforming) {
          ts.transforming = true;
          this._transform(ts.writechunk, ts.writeencoding, ts.afterTransform);
        } else {
          ts.needTransform = true;
        }
      };
      function done(stream, er) {
        if (er) return stream.emit("error", er);
        var ws = stream._writableState;
        var ts = stream._transformState;
        if (ws.length) throw new Error("Calling transform done when ws.length != 0");
        if (ts.transforming) throw new Error("Calling transform done when still transforming");
        return stream.push(null);
      }
      inherits(PassThrough, Transform);
      function PassThrough(options) {
        if (!(this instanceof PassThrough)) return new PassThrough(options);
        Transform.call(this, options);
      }
      PassThrough.prototype._transform = function(chunk, encoding, cb) {
        cb(null, chunk);
      };
      inherits(Stream2, EventEmitter3);
      Stream2.Readable = Readable;
      Stream2.Writable = Writable;
      Stream2.Duplex = Duplex;
      Stream2.Transform = Transform;
      Stream2.PassThrough = PassThrough;
      Stream2.Stream = Stream2;
      function Stream2() {
        EventEmitter3.call(this);
      }
      Stream2.prototype.pipe = function(dest, options) {
        var source = this;
        function ondata(chunk) {
          if (dest.writable) {
            if (false === dest.write(chunk) && source.pause) {
              source.pause();
            }
          }
        }
        source.on("data", ondata);
        function ondrain() {
          if (source.readable && source.resume) {
            source.resume();
          }
        }
        dest.on("drain", ondrain);
        if (!dest._isStdio && (!options || options.end !== false)) {
          source.on("end", onend2);
          source.on("close", onclose);
        }
        var didOnEnd = false;
        function onend2() {
          if (didOnEnd) return;
          didOnEnd = true;
          dest.end();
        }
        function onclose() {
          if (didOnEnd) return;
          didOnEnd = true;
          if (typeof dest.destroy === "function") dest.destroy();
        }
        function onerror(er) {
          cleanup();
          if (EventEmitter3.listenerCount(this, "error") === 0) {
            throw er;
          }
        }
        source.on("error", onerror);
        dest.on("error", onerror);
        function cleanup() {
          source.removeListener("data", ondata);
          dest.removeListener("drain", ondrain);
          source.removeListener("end", onend2);
          source.removeListener("close", onclose);
          source.removeListener("error", onerror);
          dest.removeListener("error", onerror);
          source.removeListener("end", cleanup);
          source.removeListener("close", cleanup);
          dest.removeListener("close", cleanup);
        }
        source.on("end", cleanup);
        source.on("close", cleanup);
        dest.on("close", cleanup);
        dest.emit("pipe", source);
        return dest;
      };
      var _polyfillNode_stream = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Duplex,
        PassThrough,
        Readable,
        Stream: Stream2,
        Transform,
        Writable,
        default: Stream2
      });
      var require$$0$2 = /* @__PURE__ */ getAugmentedNamespace(_polyfillNode_stream);
      var require$$1$2 = /* @__PURE__ */ getAugmentedNamespace(_polyfillNode_util);
      var browserStdout;
      var hasRequiredBrowserStdout;
      function requireBrowserStdout() {
        if (hasRequiredBrowserStdout) return browserStdout;
        hasRequiredBrowserStdout = 1;
        var WritableStream2 = require$$0$2.Writable;
        var inherits2 = require$$1$2.inherits;
        browserStdout = BrowserStdout2;
        inherits2(BrowserStdout2, WritableStream2);
        function BrowserStdout2(opts) {
          if (!(this instanceof BrowserStdout2)) return new BrowserStdout2(opts);
          opts = opts || {};
          WritableStream2.call(this, opts);
          this.label = opts.label !== void 0 ? opts.label : "stdout";
        }
        BrowserStdout2.prototype._write = function(chunks, encoding, cb) {
          var output = chunks.toString ? chunks.toString() : chunks;
          if (this.label === false) {
            console.log(output);
          } else {
            console.log(this.label + ":", output);
          }
          browser$1$1.nextTick(cb);
        };
        return browserStdout;
      }
      var browserStdoutExports = requireBrowserStdout();
      var BrowserStdout = /* @__PURE__ */ getDefaultExportFromCjs(browserStdoutExports);
      function parseQuery(qs) {
        return qs.replace("?", "").split("&").reduce(function(obj, pair) {
          var i = pair.indexOf("=");
          var key = pair.slice(0, i);
          var val = pair.slice(i + 1);
          obj[key] = decodeURIComponent(val.replace(/\+/g, "%20"));
          return obj;
        }, {});
      }
      function highlight(js) {
        return js.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\/\/(.*)/gm, '<span class="comment">//$1</span>').replace(/('.*?')/gm, '<span class="string">$1</span>').replace(/(\d+\.\d+)/gm, '<span class="number">$1</span>').replace(/(\d+)/gm, '<span class="number">$1</span>').replace(
          /\bnew[ \t]+(\w+)/gm,
          '<span class="keyword">new</span> <span class="init">$1</span>'
        ).replace(
          /\b(function|new|throw|return|var|if|else)\b/gm,
          '<span class="keyword">$1</span>'
        );
      }
      function highlightTags(name) {
        var code2 = document.getElementById("mocha").getElementsByTagName(name);
        for (var i = 0, len = code2.length; i < len; ++i) {
          code2[i].innerHTML = highlight(code2[i].innerHTML);
        }
      }
      function commonjsRequire(path2) {
        throw new Error('Could not dynamically require "' + path2 + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
      }
      var mocha$1 = { exports: {} };
      function escapeRegExp(value) {
        return value.replaceAll(/[|\\{}()[\]^$+*?.]/g, "\\$&").replaceAll("-", "\\x2d");
      }
      var regexp = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        escapeRegExp
      });
      var require$$0$1 = /* @__PURE__ */ getAugmentedNamespace(regexp);
      function normalizeArray(parts, allowAboveRoot) {
        var up = 0;
        for (var i = parts.length - 1; i >= 0; i--) {
          var last = parts[i];
          if (last === ".") {
            parts.splice(i, 1);
          } else if (last === "..") {
            parts.splice(i, 1);
            up++;
          } else if (up) {
            parts.splice(i, 1);
            up--;
          }
        }
        if (allowAboveRoot) {
          for (; up--; up) {
            parts.unshift("..");
          }
        }
        return parts;
      }
      var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
      var splitPath = function(filename) {
        return splitPathRe.exec(filename).slice(1);
      };
      function resolve() {
        var resolvedPath = "", resolvedAbsolute = false;
        for (var i = arguments.length - 1; i >= -1 && !resolvedAbsolute; i--) {
          var path2 = i >= 0 ? arguments[i] : "/";
          if (typeof path2 !== "string") {
            throw new TypeError("Arguments to path.resolve must be strings");
          } else if (!path2) {
            continue;
          }
          resolvedPath = path2 + "/" + resolvedPath;
          resolvedAbsolute = path2.charAt(0) === "/";
        }
        resolvedPath = normalizeArray(filter(resolvedPath.split("/"), function(p) {
          return !!p;
        }), !resolvedAbsolute).join("/");
        return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
      }
      function normalize2(path2) {
        var isPathAbsolute = isAbsolute2(path2), trailingSlash = substr(path2, -1) === "/";
        path2 = normalizeArray(filter(path2.split("/"), function(p) {
          return !!p;
        }), !isPathAbsolute).join("/");
        if (!path2 && !isPathAbsolute) {
          path2 = ".";
        }
        if (path2 && trailingSlash) {
          path2 += "/";
        }
        return (isPathAbsolute ? "/" : "") + path2;
      }
      function isAbsolute2(path2) {
        return path2.charAt(0) === "/";
      }
      function join2() {
        var paths2 = Array.prototype.slice.call(arguments, 0);
        return normalize2(filter(paths2, function(p, index) {
          if (typeof p !== "string") {
            throw new TypeError("Arguments to path.join must be strings");
          }
          return p;
        }).join("/"));
      }
      function relative(from2, to) {
        from2 = resolve(from2).substr(1);
        to = resolve(to).substr(1);
        function trim(arr) {
          var start = 0;
          for (; start < arr.length; start++) {
            if (arr[start] !== "") break;
          }
          var end = arr.length - 1;
          for (; end >= 0; end--) {
            if (arr[end] !== "") break;
          }
          if (start > end) return [];
          return arr.slice(start, end - start + 1);
        }
        var fromParts = trim(from2.split("/"));
        var toParts = trim(to.split("/"));
        var length = Math.min(fromParts.length, toParts.length);
        var samePartsLength = length;
        for (var i = 0; i < length; i++) {
          if (fromParts[i] !== toParts[i]) {
            samePartsLength = i;
            break;
          }
        }
        var outputParts = [];
        for (var i = samePartsLength; i < fromParts.length; i++) {
          outputParts.push("..");
        }
        outputParts = outputParts.concat(toParts.slice(samePartsLength));
        return outputParts.join("/");
      }
      var sep2 = "/";
      var delimiter2 = ":";
      function dirname2(path2) {
        var result = splitPath(path2), root = result[0], dir = result[1];
        if (!root && !dir) {
          return ".";
        }
        if (dir) {
          dir = dir.substr(0, dir.length - 1);
        }
        return root + dir;
      }
      function basename2(path2, ext) {
        var f = splitPath(path2)[2];
        if (ext && f.substr(-1 * ext.length) === ext) {
          f = f.substr(0, f.length - ext.length);
        }
        return f;
      }
      function extname2(path2) {
        return splitPath(path2)[3];
      }
      var path = {
        extname: extname2,
        basename: basename2,
        dirname: dirname2,
        sep: sep2,
        delimiter: delimiter2,
        relative,
        join: join2,
        isAbsolute: isAbsolute2,
        normalize: normalize2,
        resolve
      };
      function filter(xs, f) {
        if (xs.filter) return xs.filter(f);
        var res = [];
        for (var i = 0; i < xs.length; i++) {
          if (f(xs[i], i, xs)) res.push(xs[i]);
        }
        return res;
      }
      var substr = "ab".substr(-1) === "b" ? function(str, start, len) {
        return str.substr(start, len);
      } : function(str, start, len) {
        if (start < 0) start = str.length + start;
        return str.substr(start, len);
      };
      var _polyfillNode_path = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        basename: basename2,
        default: path,
        delimiter: delimiter2,
        dirname: dirname2,
        extname: extname2,
        isAbsolute: isAbsolute2,
        join: join2,
        normalize: normalize2,
        relative,
        resolve,
        sep: sep2
      });
      var require$$1$1 = /* @__PURE__ */ getAugmentedNamespace(_polyfillNode_path);
      var reporters = {};
      class Diff {
        diff(oldStr, newStr, options = {}) {
          let callback;
          if (typeof options === "function") {
            callback = options;
            options = {};
          } else if ("callback" in options) {
            callback = options.callback;
          }
          const oldString = this.castInput(oldStr, options);
          const newString = this.castInput(newStr, options);
          const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
          const newTokens = this.removeEmpty(this.tokenize(newString, options));
          return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
        }
        diffWithOptionsObj(oldTokens, newTokens, options, callback) {
          var _a2;
          const done2 = (value) => {
            value = this.postProcess(value, options);
            if (callback) {
              setTimeout(function() {
                callback(value);
              }, 0);
              return void 0;
            } else {
              return value;
            }
          };
          const newLen = newTokens.length, oldLen = oldTokens.length;
          let editLength = 1;
          let maxEditLength = newLen + oldLen;
          if (options.maxEditLength != null) {
            maxEditLength = Math.min(maxEditLength, options.maxEditLength);
          }
          const maxExecutionTime = (_a2 = options.timeout) !== null && _a2 !== void 0 ? _a2 : Infinity;
          const abortAfterTimestamp = Date.now() + maxExecutionTime;
          const bestPath = [{ oldPos: -1, lastComponent: void 0 }];
          let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
          if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
            return done2(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
          }
          let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
          const execEditLength = () => {
            for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
              let basePath;
              const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
              if (removePath) {
                bestPath[diagonalPath - 1] = void 0;
              }
              let canAdd = false;
              if (addPath) {
                const addPathNewPos = addPath.oldPos - diagonalPath;
                canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
              }
              const canRemove = removePath && removePath.oldPos + 1 < oldLen;
              if (!canAdd && !canRemove) {
                bestPath[diagonalPath] = void 0;
                continue;
              }
              if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
                basePath = this.addToPath(addPath, true, false, 0, options);
              } else {
                basePath = this.addToPath(removePath, false, true, 1, options);
              }
              newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
              if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
                return done2(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
              } else {
                bestPath[diagonalPath] = basePath;
                if (basePath.oldPos + 1 >= oldLen) {
                  maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
                }
                if (newPos + 1 >= newLen) {
                  minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
                }
              }
            }
            editLength++;
          };
          if (callback) {
            (function exec() {
              setTimeout(function() {
                if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
                  return callback(void 0);
                }
                if (!execEditLength()) {
                  exec();
                }
              }, 0);
            })();
          } else {
            while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
              const ret = execEditLength();
              if (ret) {
                return ret;
              }
            }
          }
        }
        addToPath(path2, added, removed, oldPosInc, options) {
          const last = path2.lastComponent;
          if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) {
            return {
              oldPos: path2.oldPos + oldPosInc,
              lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
            };
          } else {
            return {
              oldPos: path2.oldPos + oldPosInc,
              lastComponent: { count: 1, added, removed, previousComponent: last }
            };
          }
        }
        extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
          const newLen = newTokens.length, oldLen = oldTokens.length;
          let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
          while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
            newPos++;
            oldPos++;
            commonCount++;
            if (options.oneChangePerToken) {
              basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
            }
          }
          if (commonCount && !options.oneChangePerToken) {
            basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
          }
          basePath.oldPos = oldPos;
          return newPos;
        }
        equals(left, right, options) {
          if (options.comparator) {
            return options.comparator(left, right);
          } else {
            return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
          }
        }
        removeEmpty(array) {
          const ret = [];
          for (let i = 0; i < array.length; i++) {
            if (array[i]) {
              ret.push(array[i]);
            }
          }
          return ret;
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        castInput(value, options) {
          return value;
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        tokenize(value, options) {
          return Array.from(value);
        }
        join(chars) {
          return chars.join("");
        }
        postProcess(changeObjects, options) {
          return changeObjects;
        }
        get useLongestToken() {
          return false;
        }
        buildValues(lastComponent, newTokens, oldTokens) {
          const components = [];
          let nextComponent;
          while (lastComponent) {
            components.push(lastComponent);
            nextComponent = lastComponent.previousComponent;
            delete lastComponent.previousComponent;
            lastComponent = nextComponent;
          }
          components.reverse();
          const componentLen = components.length;
          let componentPos = 0, newPos = 0, oldPos = 0;
          for (; componentPos < componentLen; componentPos++) {
            const component = components[componentPos];
            if (!component.removed) {
              if (!component.added && this.useLongestToken) {
                let value = newTokens.slice(newPos, newPos + component.count);
                value = value.map(function(value2, i) {
                  const oldValue = oldTokens[oldPos + i];
                  return oldValue.length > value2.length ? oldValue : value2;
                });
                component.value = this.join(value);
              } else {
                component.value = this.join(newTokens.slice(newPos, newPos + component.count));
              }
              newPos += component.count;
              if (!component.added) {
                oldPos += component.count;
              }
            } else {
              component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
              oldPos += component.count;
            }
          }
          return components;
        }
      }
      const extendedWordChars = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
      class WordsWithSpaceDiff extends Diff {
        tokenize(value) {
          const regex = new RegExp(`(\\r?\\n)|[${extendedWordChars}]+|[^\\S\\n\\r]+|[^${extendedWordChars}]`, "ug");
          return value.match(regex) || [];
        }
      }
      const wordsWithSpaceDiff = new WordsWithSpaceDiff();
      function diffWordsWithSpace(oldStr, newStr, options) {
        return wordsWithSpaceDiff.diff(oldStr, newStr, options);
      }
      class LineDiff extends Diff {
        constructor() {
          super(...arguments);
          this.tokenize = tokenize;
        }
        equals(left, right, options) {
          if (options.ignoreWhitespace) {
            if (!options.newlineIsToken || !left.includes("\n")) {
              left = left.trim();
            }
            if (!options.newlineIsToken || !right.includes("\n")) {
              right = right.trim();
            }
          } else if (options.ignoreNewlineAtEof && !options.newlineIsToken) {
            if (left.endsWith("\n")) {
              left = left.slice(0, -1);
            }
            if (right.endsWith("\n")) {
              right = right.slice(0, -1);
            }
          }
          return super.equals(left, right, options);
        }
      }
      const lineDiff = new LineDiff();
      function diffLines(oldStr, newStr, options) {
        return lineDiff.diff(oldStr, newStr, options);
      }
      function tokenize(value, options) {
        if (options.stripTrailingCr) {
          value = value.replace(/\r\n/g, "\n");
        }
        const retLines = [], linesAndNewlines = value.split(/(\n|\r\n)/);
        if (!linesAndNewlines[linesAndNewlines.length - 1]) {
          linesAndNewlines.pop();
        }
        for (let i = 0; i < linesAndNewlines.length; i++) {
          const line = linesAndNewlines[i];
          if (i % 2 && !options.newlineIsToken) {
            retLines[retLines.length - 1] += line;
          } else {
            retLines.push(line);
          }
        }
        return retLines;
      }
      function needsQuoting(s) {
        for (let i = 0; i < s.length; i++) {
          if (s[i] < " " || s[i] > "~" || s[i] === '"' || s[i] === "\\") {
            return true;
          }
        }
        return false;
      }
      function quoteFileNameIfNeeded(s) {
        if (!needsQuoting(s)) {
          return s;
        }
        let result = '"';
        const bytes = new TextEncoder().encode(s);
        let i = 0;
        while (i < bytes.length) {
          const b = bytes[i];
          if (b === 7) {
            result += "\\a";
          } else if (b === 8) {
            result += "\\b";
          } else if (b === 9) {
            result += "\\t";
          } else if (b === 10) {
            result += "\\n";
          } else if (b === 11) {
            result += "\\v";
          } else if (b === 12) {
            result += "\\f";
          } else if (b === 13) {
            result += "\\r";
          } else if (b === 34) {
            result += '\\"';
          } else if (b === 92) {
            result += "\\\\";
          } else if (b >= 32 && b <= 126) {
            result += String.fromCharCode(b);
          } else {
            result += "\\" + b.toString(8).padStart(3, "0");
          }
          i++;
        }
        result += '"';
        return result;
      }
      const INCLUDE_HEADERS = {
        includeIndex: true,
        includeUnderline: true,
        includeFileHeaders: true
      };
      function structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
        let optionsObj;
        {
          optionsObj = {};
        }
        if (typeof optionsObj.context === "undefined") {
          optionsObj.context = 4;
        }
        const context2 = optionsObj.context;
        if (optionsObj.newlineIsToken) {
          throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
        }
        if (!optionsObj.callback) {
          return diffLinesResultToPatch(diffLines(oldStr, newStr, optionsObj));
        } else {
          const { callback } = optionsObj;
          diffLines(oldStr, newStr, Object.assign(Object.assign({}, optionsObj), { callback: (diff2) => {
            const patch = diffLinesResultToPatch(diff2);
            callback(patch);
          } }));
        }
        function diffLinesResultToPatch(diff2) {
          if (!diff2) {
            return;
          }
          diff2.push({ value: "", lines: [] });
          function contextLines(lines) {
            return lines.map(function(entry) {
              return " " + entry;
            });
          }
          const hunks = [];
          let oldRangeStart = 0, newRangeStart = 0, curRange = [], oldLine = 1, newLine = 1;
          for (let i = 0; i < diff2.length; i++) {
            const current = diff2[i], lines = current.lines || splitLines(current.value);
            current.lines = lines;
            if (current.added || current.removed) {
              if (!oldRangeStart) {
                const prev = diff2[i - 1];
                oldRangeStart = oldLine;
                newRangeStart = newLine;
                if (prev) {
                  curRange = context2 > 0 ? contextLines(prev.lines.slice(-context2)) : [];
                  oldRangeStart -= curRange.length;
                  newRangeStart -= curRange.length;
                }
              }
              for (const line of lines) {
                curRange.push((current.added ? "+" : "-") + line);
              }
              if (current.added) {
                newLine += lines.length;
              } else {
                oldLine += lines.length;
              }
            } else {
              if (oldRangeStart) {
                if (lines.length <= context2 * 2 && i < diff2.length - 2) {
                  for (const line of contextLines(lines)) {
                    curRange.push(line);
                  }
                } else {
                  const contextSize = Math.min(lines.length, context2);
                  for (const line of contextLines(lines.slice(0, contextSize))) {
                    curRange.push(line);
                  }
                  const hunk = {
                    oldStart: oldRangeStart,
                    oldLines: oldLine - oldRangeStart + contextSize,
                    newStart: newRangeStart,
                    newLines: newLine - newRangeStart + contextSize,
                    lines: curRange
                  };
                  hunks.push(hunk);
                  oldRangeStart = 0;
                  newRangeStart = 0;
                  curRange = [];
                }
              }
              oldLine += lines.length;
              newLine += lines.length;
            }
          }
          for (const hunk of hunks) {
            for (let i = 0; i < hunk.lines.length; i++) {
              if (hunk.lines[i].endsWith("\n")) {
                hunk.lines[i] = hunk.lines[i].slice(0, -1);
              } else {
                hunk.lines.splice(i + 1, 0, "\\ No newline at end of file");
                i++;
              }
            }
          }
          return {
            oldFileName,
            newFileName,
            oldHeader,
            newHeader,
            hunks
          };
        }
      }
      function formatPatch(patch, headerOptions) {
        var _a2, _b, _c, _d, _e, _f;
        if (!headerOptions) {
          headerOptions = INCLUDE_HEADERS;
        }
        if (Array.isArray(patch)) {
          if (patch.length > 1 && !headerOptions.includeFileHeaders && !patch.every((p) => p.isGit)) {
            throw new Error("Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)");
          }
          return patch.map((p) => formatPatch(p, headerOptions)).join("\n");
        }
        const ret = [];
        if (patch.isGit) {
          headerOptions = INCLUDE_HEADERS;
          if (!patch.oldFileName) {
            throw new Error("oldFileName must be specified for Git patches");
          }
          if (!patch.newFileName) {
            throw new Error("newFileName must be specified for Git patches");
          }
          let gitOldName = patch.oldFileName;
          let gitNewName = patch.newFileName;
          if (patch.isCreate && gitOldName === "/dev/null") {
            gitOldName = gitNewName.replace(/^b\//, "a/");
          } else if (patch.isDelete && gitNewName === "/dev/null") {
            gitNewName = gitOldName.replace(/^a\//, "b/");
          }
          ret.push("diff --git " + quoteFileNameIfNeeded(gitOldName) + " " + quoteFileNameIfNeeded(gitNewName));
          if (patch.isDelete) {
            ret.push("deleted file mode " + ((_a2 = patch.oldMode) !== null && _a2 !== void 0 ? _a2 : "100644"));
          }
          if (patch.isCreate) {
            ret.push("new file mode " + ((_b = patch.newMode) !== null && _b !== void 0 ? _b : "100644"));
          }
          if (patch.oldMode && patch.newMode && !patch.isDelete && !patch.isCreate) {
            ret.push("old mode " + patch.oldMode);
            ret.push("new mode " + patch.newMode);
          }
          if (patch.isRename) {
            ret.push("rename from " + quoteFileNameIfNeeded(((_c = patch.oldFileName) !== null && _c !== void 0 ? _c : "").replace(/^a\//, "")));
            ret.push("rename to " + quoteFileNameIfNeeded(((_d = patch.newFileName) !== null && _d !== void 0 ? _d : "").replace(/^b\//, "")));
          }
          if (patch.isCopy) {
            ret.push("copy from " + quoteFileNameIfNeeded(((_e = patch.oldFileName) !== null && _e !== void 0 ? _e : "").replace(/^a\//, "")));
            ret.push("copy to " + quoteFileNameIfNeeded(((_f = patch.newFileName) !== null && _f !== void 0 ? _f : "").replace(/^b\//, "")));
          }
        } else {
          if (headerOptions.includeIndex && patch.oldFileName == patch.newFileName && patch.oldFileName !== void 0) {
            ret.push("Index: " + patch.oldFileName);
          }
          if (headerOptions.includeUnderline) {
            ret.push("===================================================================");
          }
        }
        const hasHunks = patch.hunks.length > 0;
        if (headerOptions.includeFileHeaders && patch.oldFileName !== void 0 && patch.newFileName !== void 0 && (!patch.isGit || hasHunks)) {
          ret.push("--- " + quoteFileNameIfNeeded(patch.oldFileName) + (patch.oldHeader ? "	" + patch.oldHeader : ""));
          ret.push("+++ " + quoteFileNameIfNeeded(patch.newFileName) + (patch.newHeader ? "	" + patch.newHeader : ""));
        }
        for (let i = 0; i < patch.hunks.length; i++) {
          const hunk = patch.hunks[i];
          const oldStart = hunk.oldLines === 0 ? hunk.oldStart - 1 : hunk.oldStart;
          const newStart = hunk.newLines === 0 ? hunk.newStart - 1 : hunk.newStart;
          ret.push("@@ -" + oldStart + "," + hunk.oldLines + " +" + newStart + "," + hunk.newLines + " @@");
          for (const line of hunk.lines) {
            ret.push(line);
          }
        }
        return ret.join("\n") + "\n";
      }
      function createTwoFilesPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
        {
          const patchObj = structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader);
          if (!patchObj) {
            return;
          }
          return formatPatch(patchObj, void 0);
        }
      }
      function createPatch(fileName, oldStr, newStr, oldHeader, newHeader, options) {
        return createTwoFilesPatch(fileName, fileName, oldStr, newStr, oldHeader, newHeader);
      }
      function splitLines(text2) {
        const hasTrailingNl = text2.endsWith("\n");
        const result = text2.split("\n").map((line) => line + "\n");
        if (hasTrailingNl) {
          result.pop();
        } else {
          result.push(result.pop().slice(0, -1));
        }
        return result;
      }
      var ms$1;
      var hasRequiredMs;
      function requireMs() {
        if (hasRequiredMs) return ms$1;
        hasRequiredMs = 1;
        var s = 1e3;
        var m = s * 60;
        var h = m * 60;
        var d = h * 24;
        var w = d * 7;
        var y = d * 365.25;
        ms$1 = function(val, options) {
          options = options || {};
          var type = typeof val;
          if (type === "string" && val.length > 0) {
            return parse(val);
          } else if (type === "number" && isFinite(val)) {
            return options.long ? fmtLong(val) : fmtShort(val);
          }
          throw new Error(
            "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
          );
        };
        function parse(str) {
          str = String(str);
          if (str.length > 100) {
            return;
          }
          var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
            str
          );
          if (!match) {
            return;
          }
          var n = parseFloat(match[1]);
          var type = (match[2] || "ms").toLowerCase();
          switch (type) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
              return n * y;
            case "weeks":
            case "week":
            case "w":
              return n * w;
            case "days":
            case "day":
            case "d":
              return n * d;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
              return n * h;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
              return n * m;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
              return n * s;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
              return n;
            default:
              return void 0;
          }
        }
        function fmtShort(ms2) {
          var msAbs = Math.abs(ms2);
          if (msAbs >= d) {
            return Math.round(ms2 / d) + "d";
          }
          if (msAbs >= h) {
            return Math.round(ms2 / h) + "h";
          }
          if (msAbs >= m) {
            return Math.round(ms2 / m) + "m";
          }
          if (msAbs >= s) {
            return Math.round(ms2 / s) + "s";
          }
          return ms2 + "ms";
        }
        function fmtLong(ms2) {
          var msAbs = Math.abs(ms2);
          if (msAbs >= d) {
            return plural(ms2, msAbs, d, "day");
          }
          if (msAbs >= h) {
            return plural(ms2, msAbs, h, "hour");
          }
          if (msAbs >= m) {
            return plural(ms2, msAbs, m, "minute");
          }
          if (msAbs >= s) {
            return plural(ms2, msAbs, s, "second");
          }
          return ms2 + " ms";
        }
        function plural(ms2, msAbs, n, name) {
          var isPlural = msAbs >= n * 1.5;
          return Math.round(ms2 / n) + " " + name + (isPlural ? "s" : "");
        }
        return ms$1;
      }
      var msExports = requireMs();
      var ms = /* @__PURE__ */ getDefaultExportFromCjs(msExports);
      var utils$1 = {};
      var picocolors_browser = { exports: {} };
      var hasRequiredPicocolors_browser;
      function requirePicocolors_browser() {
        if (hasRequiredPicocolors_browser) return picocolors_browser.exports;
        hasRequiredPicocolors_browser = 1;
        var x = String;
        var create9 = function() {
          return { isColorSupported: false, reset: x, bold: x, dim: x, italic: x, underline: x, inverse: x, hidden: x, strikethrough: x, black: x, red: x, green: x, yellow: x, blue: x, magenta: x, cyan: x, white: x, gray: x, bgBlack: x, bgRed: x, bgGreen: x, bgYellow: x, bgBlue: x, bgMagenta: x, bgCyan: x, bgWhite: x, blackBright: x, redBright: x, greenBright: x, yellowBright: x, blueBright: x, magentaBright: x, cyanBright: x, whiteBright: x, bgBlackBright: x, bgRedBright: x, bgGreenBright: x, bgYellowBright: x, bgBlueBright: x, bgMagentaBright: x, bgCyanBright: x, bgWhiteBright: x };
        };
        picocolors_browser.exports = create9();
        picocolors_browser.exports.createColors = create9;
        return picocolors_browser.exports;
      }
      var isUnicodeSupported;
      var hasRequiredIsUnicodeSupported;
      function requireIsUnicodeSupported() {
        if (hasRequiredIsUnicodeSupported) return isUnicodeSupported;
        hasRequiredIsUnicodeSupported = 1;
        isUnicodeSupported = () => {
          if (browser$1$1.platform !== "win32") {
            return true;
          }
          return Boolean(browser$1$1.env.CI) || Boolean(browser$1$1.env.WT_SESSION) || // Windows Terminal
          browser$1$1.env.TERM_PROGRAM === "vscode" || browser$1$1.env.TERM === "xterm-256color" || browser$1$1.env.TERM === "alacritty";
        };
        return isUnicodeSupported;
      }
      var hasRequiredUtils;
      function requireUtils() {
        if (hasRequiredUtils) return utils$1;
        hasRequiredUtils = 1;
        (function(exports2) {
          var path2 = require$$1$1;
          var pc = /* @__PURE__ */ requirePicocolors_browser();
          var isUnicodeSupported2 = requireIsUnicodeSupported()();
          const MOCHA_ID_PROP_NAME2 = "__mocha_id__";
          function htmlCodePointEscape(codePoint) {
            return "&#x" + codePoint.toString(16).toUpperCase() + ";";
          }
          function shouldEscapeHtmlChar(codePoint) {
            return codePoint >= 1 && codePoint <= 9 || codePoint === 11 || codePoint === 12 || codePoint >= 14 && codePoint <= 31 || codePoint === 34 || codePoint === 38 || codePoint === 39 || codePoint === 60 || codePoint === 62 || codePoint === 96 || codePoint === 127 || codePoint === 129 || codePoint === 141 || codePoint === 143 || codePoint === 144 || codePoint === 157 || codePoint >= 160;
          }
          exports2.escape = function(html2) {
            var string = String(html2);
            var escaped = "";
            for (var index = 0; index < string.length; index++) {
              var codePoint = string.charCodeAt(index);
              if (codePoint >= 55296 && codePoint <= 56319 && index + 1 < string.length) {
                var low = string.charCodeAt(index + 1);
                if (low >= 56320 && low <= 57343) {
                  codePoint = (codePoint - 55296) * 1024 + low - 56320 + 65536;
                  escaped += htmlCodePointEscape(codePoint);
                  index++;
                  continue;
                }
              }
              escaped += shouldEscapeHtmlChar(codePoint) ? htmlCodePointEscape(codePoint) : string.charAt(index);
            }
            return escaped;
          };
          exports2.isString = function(obj) {
            return typeof obj === "string";
          };
          exports2.slug = function(str) {
            return str.toLowerCase().replace(/\s+/g, "-").replace(/[^-\w]/g, "").replace(/-{2,}/g, "-");
          };
          exports2.clean = function(str) {
            str = str.replace(/\r\n?|[\n\u2028\u2029]/g, "\n").replace(/^\uFEFF/, "").replace(
              /^function(?:\s*|\s[^(]*)\([^)]*\)\s*\{((?:.|\n)*?)\}$|^\([^)]*\)\s*=>\s*(?:\{((?:.|\n)*?)\}|((?:.|\n)*))$/,
              "$1$2$3"
            );
            var spaces = str.match(/^\n?( *)/)[1].length;
            var tabs = str.match(/^\n?(\t*)/)[1].length;
            var re = new RegExp(
              "^\n?" + (tabs ? "	" : " ") + "{" + (tabs || spaces) + "}",
              "gm"
            );
            str = str.replace(re, "");
            return str.trim();
          };
          function emptyRepresentation(value, typeHint) {
            switch (typeHint) {
              case "function":
                return "[Function]";
              case "null-prototype":
              case "object":
                return "{}";
              case "array":
                return "[]";
              default:
                return value.toString();
            }
          }
          var canonicalType = exports2.canonicalType = function canonicalType2(value) {
            if (value === void 0) {
              return "undefined";
            } else if (value === null) {
              return "null";
            } else if (Buffer2.isBuffer(value)) {
              return "buffer";
            } else if (Object.getPrototypeOf(value) === null) {
              return "null-prototype";
            }
            return Object.prototype.toString.call(value).replace(/^\[.+\s(.+?)]$/, "$1").toLowerCase();
          };
          exports2.type = function type(value) {
            if (value === null) return "null";
            const primitives = /* @__PURE__ */ new Set([
              "undefined",
              "boolean",
              "number",
              "string",
              "bigint",
              "symbol"
            ]);
            const _type = typeof value;
            if (_type === "function") return _type;
            if (primitives.has(_type)) return _type;
            if (value instanceof String) return "string";
            if (value instanceof Error) return "error";
            if (Array.isArray(value)) return "array";
            return _type;
          };
          exports2.stringify = function(value) {
            var typeHint = canonicalType(value);
            if (!~["object", "array", "function", "null-prototype"].indexOf(typeHint)) {
              if (typeHint === "buffer") {
                var json2 = Buffer2.prototype.toJSON.call(value);
                return jsonStringify(
                  json2.data && json2.type ? json2.data : json2,
                  2
                ).replace(/,(\n|$)/g, "$1");
              }
              if (typeHint === "string" && typeof value === "object") {
                value = value.split("").reduce(function(acc, char, idx) {
                  acc[idx] = char;
                  return acc;
                }, {});
                typeHint = "object";
              } else {
                return jsonStringify(value);
              }
            }
            for (var prop in value) {
              if (Object.prototype.hasOwnProperty.call(value, prop)) {
                return jsonStringify(
                  exports2.canonicalize(value, null, typeHint),
                  2
                ).replace(/,(\n|$)/g, "$1");
              }
            }
            return emptyRepresentation(value, typeHint);
          };
          function jsonStringify(object, spaces, depth) {
            if (typeof spaces === "undefined") {
              return _stringify(object);
            }
            depth = depth || 1;
            var space = spaces * depth;
            var str = Array.isArray(object) ? "[" : "{";
            var end = Array.isArray(object) ? "]" : "}";
            var length = typeof object.length === "number" ? object.length : Object.keys(object).length;
            function _stringify(val) {
              switch (canonicalType(val)) {
                case "null":
                case "undefined":
                  val = "[" + val + "]";
                  break;
                case "array":
                case "object":
                  val = jsonStringify(val, spaces, depth + 1);
                  break;
                case "boolean":
                case "regexp":
                case "symbol":
                case "number":
                  val = val === 0 && 1 / val === -Infinity ? "-0" : val.toString();
                  break;
                case "bigint":
                  val = val.toString() + "n";
                  break;
                case "date":
                  var sDate = isNaN(val.getTime()) ? val.toString() : val.toISOString();
                  val = "[Date: " + sDate + "]";
                  break;
                case "buffer":
                  var json2 = val.toJSON();
                  json2 = json2.data && json2.type ? json2.data : json2;
                  val = "[Buffer: " + jsonStringify(json2, 2, depth + 1) + "]";
                  break;
                default:
                  val = val === "[Function]" || val === "[Circular]" ? val : JSON.stringify(val);
              }
              return val;
            }
            for (var i in object) {
              if (!Object.prototype.hasOwnProperty.call(object, i)) {
                continue;
              }
              --length;
              str += "\n " + " ".repeat(space - 1) + (Array.isArray(object) ? "" : '"' + i + '": ') + // key
              _stringify(object[i]) + // value
              (length ? "," : "");
            }
            return str + // [], {}
            (str.length !== 1 ? "\n" + " ".repeat(Math.max(0, space - 2)) + end : end);
          }
          exports2.canonicalize = function canonicalize(value, stack, typeHint) {
            var canonicalizedObj;
            var prop;
            typeHint = typeHint || canonicalType(value);
            function withStack(value2, fn) {
              stack.push(value2);
              fn();
              stack.pop();
            }
            stack = stack || [];
            if (stack.indexOf(value) !== -1) {
              return "[Circular]";
            }
            switch (typeHint) {
              case "undefined":
              case "buffer":
              case "null":
                canonicalizedObj = value;
                break;
              case "array":
                withStack(value, function() {
                  canonicalizedObj = value.map(function(item) {
                    return exports2.canonicalize(item, stack);
                  });
                });
                break;
              case "function":
                for (prop in value) {
                  canonicalizedObj = {};
                  break;
                }
                if (!canonicalizedObj) {
                  canonicalizedObj = emptyRepresentation(value, typeHint);
                  break;
                }
              /* falls through */
              case "null-prototype":
              case "object":
                canonicalizedObj = canonicalizedObj || {};
                if (typeHint === "null-prototype" && Symbol.toStringTag in value) {
                  canonicalizedObj["[Symbol.toStringTag]"] = value[Symbol.toStringTag];
                }
                withStack(value, function() {
                  Object.keys(value).sort().forEach(function(key) {
                    canonicalizedObj[key] = exports2.canonicalize(value[key], stack);
                  });
                });
                break;
              case "date":
              case "number":
              case "regexp":
              case "boolean":
              case "symbol":
                canonicalizedObj = value;
                break;
              default:
                canonicalizedObj = value + "";
            }
            return canonicalizedObj;
          };
          exports2.stackTraceFilter = function() {
            var is = typeof document === "undefined" ? { node: true } : {};
            var slash = path2.sep;
            var cwd2;
            if (is.node) {
              cwd2 = exports2.cwd() + slash;
            } else {
              cwd2 = (typeof location === "undefined" ? window.location : location).href.replace(/\/[^/]*$/, "/");
              slash = "/";
            }
            function isMochaInternal(line) {
              return ~line.indexOf("node_modules" + slash + "mocha" + slash) || ~line.indexOf(slash + "mocha.js") || ~line.indexOf(slash + "mocha.min.js");
            }
            function isNodeInternal(line) {
              return ~line.indexOf("(timers.js:") || ~line.indexOf("(events.js:") || ~line.indexOf("(node.js:") || ~line.indexOf("(module.js:") || ~line.indexOf("GeneratorFunctionPrototype.next (native)") || false;
            }
            return function(stack) {
              stack = stack.split("\n");
              stack = stack.reduce(function(list2, line) {
                if (isMochaInternal(line)) {
                  return list2;
                }
                if (is.node && isNodeInternal(line)) {
                  return list2;
                }
                if (/:\d+:\d+\)?$/.test(line)) {
                  line = line.replace("(" + cwd2, "(");
                }
                list2.push(line);
                return list2;
              }, []);
              return stack.join("\n");
            };
          };
          exports2.isPromise = function isPromise(value) {
            return typeof value === "object" && value !== null && typeof value.then === "function";
          };
          exports2.clamp = function clamp2(value, range) {
            return Math.min(Math.max(value, range[0]), range[1]);
          };
          exports2.noop = function() {
          };
          exports2.createMap = function() {
            return Object.assign.apply(
              null,
              [/* @__PURE__ */ Object.create(null)].concat(Array.prototype.slice.call(arguments))
            );
          };
          exports2.defineConstants = function(obj) {
            if (canonicalType(obj) !== "object" || !Object.keys(obj).length) {
              throw new TypeError("Invalid argument; expected a non-empty object");
            }
            return Object.freeze(exports2.createMap(obj));
          };
          exports2.cwd = function cwd2() {
            return browser$1$1.cwd();
          };
          exports2.isBrowser = function isBrowser2() {
            return Boolean(browser$1$1.browser);
          };
          exports2.castArray = function castArray(value) {
            if (value === void 0) {
              return [];
            }
            if (value === null) {
              return [null];
            }
            if (typeof value === "object" && (typeof value[Symbol.iterator] === "function" || value.length !== void 0)) {
              return Array.from(value);
            }
            return [value];
          };
          exports2.constants = exports2.defineConstants({
            MOCHA_ID_PROP_NAME: MOCHA_ID_PROP_NAME2
          });
          const uniqueIDBase = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_";
          exports2.uniqueID = () => {
            let id = "";
            for (let i = 0; i < 21; i++) {
              id += uniqueIDBase[Math.random() * 64 | 0];
            }
            return id;
          };
          exports2.assignNewMochaID = (obj) => {
            const id = exports2.uniqueID();
            Object.defineProperty(obj, MOCHA_ID_PROP_NAME2, {
              get() {
                return id;
              }
            });
            return obj;
          };
          exports2.getMochaID = (obj) => obj && typeof obj === "object" ? obj[MOCHA_ID_PROP_NAME2] : void 0;
          exports2.breakCircularDeps = (inputObj) => {
            const seen = /* @__PURE__ */ new Set();
            function _breakCircularDeps(obj) {
              if (obj && typeof obj !== "object") {
                return obj;
              }
              if (seen.has(obj)) {
                return "[Circular]";
              }
              seen.add(obj);
              for (const k in obj) {
                const descriptor = Object.getOwnPropertyDescriptor(obj, k);
                if (descriptor && descriptor.writable) {
                  obj[k] = _breakCircularDeps(obj[k]);
                }
              }
              seen.delete(obj);
              return obj;
            }
            return _breakCircularDeps(inputObj);
          };
          exports2.isNumeric = (input) => {
            return String(input).trim() !== "" && !isNaN(Number(input));
          };
          exports2.isCI = () => {
            return !!browser$1$1.env.CI;
          };
          exports2.logSymbols = {
            info: pc.blue(isUnicodeSupported2 ? "\u2139" : "i"),
            success: pc.green(isUnicodeSupported2 ? "\u2714" : "\u221A"),
            warning: pc.yellow(isUnicodeSupported2 ? "\u26A0" : "\u203C"),
            error: pc.red(isUnicodeSupported2 ? "\u2716" : "\xD7")
          };
        })(utils$1);
        return utils$1;
      }
      var utilsExports = requireUtils();
      var utils = /* @__PURE__ */ getDefaultExportFromCjs(utilsExports);
      var supportsColor = {};
      var _nodeResolve_empty = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        default: supportsColor
      });
      var browser = { exports: {} };
      var common;
      var hasRequiredCommon;
      function requireCommon() {
        if (hasRequiredCommon) return common;
        hasRequiredCommon = 1;
        function setup(env2) {
          createDebug.debug = createDebug;
          createDebug.default = createDebug;
          createDebug.coerce = coerce;
          createDebug.disable = disable;
          createDebug.enable = enable;
          createDebug.enabled = enabled;
          createDebug.humanize = requireMs();
          createDebug.destroy = destroy;
          Object.keys(env2).forEach((key) => {
            createDebug[key] = env2[key];
          });
          createDebug.names = [];
          createDebug.skips = [];
          createDebug.formatters = {};
          function selectColor(namespace) {
            let hash = 0;
            for (let i = 0; i < namespace.length; i++) {
              hash = (hash << 5) - hash + namespace.charCodeAt(i);
              hash |= 0;
            }
            return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
          }
          createDebug.selectColor = selectColor;
          function createDebug(namespace) {
            let prevTime;
            let enableOverride = null;
            let namespacesCache;
            let enabledCache;
            function debug2(...args) {
              if (!debug2.enabled) {
                return;
              }
              const self2 = debug2;
              const curr = Number(/* @__PURE__ */ new Date());
              const ms2 = curr - (prevTime || curr);
              self2.diff = ms2;
              self2.prev = prevTime;
              self2.curr = curr;
              prevTime = curr;
              args[0] = createDebug.coerce(args[0]);
              if (typeof args[0] !== "string") {
                args.unshift("%O");
              }
              let index = 0;
              args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format2) => {
                if (match === "%%") {
                  return "%";
                }
                index++;
                const formatter = createDebug.formatters[format2];
                if (typeof formatter === "function") {
                  const val = args[index];
                  match = formatter.call(self2, val);
                  args.splice(index, 1);
                  index--;
                }
                return match;
              });
              createDebug.formatArgs.call(self2, args);
              const logFn = self2.log || createDebug.log;
              logFn.apply(self2, args);
            }
            debug2.namespace = namespace;
            debug2.useColors = createDebug.useColors();
            debug2.color = createDebug.selectColor(namespace);
            debug2.extend = extend;
            debug2.destroy = createDebug.destroy;
            Object.defineProperty(debug2, "enabled", {
              enumerable: true,
              configurable: false,
              get: () => {
                if (enableOverride !== null) {
                  return enableOverride;
                }
                if (namespacesCache !== createDebug.namespaces) {
                  namespacesCache = createDebug.namespaces;
                  enabledCache = createDebug.enabled(namespace);
                }
                return enabledCache;
              },
              set: (v2) => {
                enableOverride = v2;
              }
            });
            if (typeof createDebug.init === "function") {
              createDebug.init(debug2);
            }
            return debug2;
          }
          function extend(namespace, delimiter3) {
            const newDebug = createDebug(this.namespace + (typeof delimiter3 === "undefined" ? ":" : delimiter3) + namespace);
            newDebug.log = this.log;
            return newDebug;
          }
          function enable(namespaces) {
            createDebug.save(namespaces);
            createDebug.namespaces = namespaces;
            createDebug.names = [];
            createDebug.skips = [];
            const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
            for (const ns of split) {
              if (ns[0] === "-") {
                createDebug.skips.push(ns.slice(1));
              } else {
                createDebug.names.push(ns);
              }
            }
          }
          function matchesTemplate(search, template) {
            let searchIndex = 0;
            let templateIndex = 0;
            let starIndex = -1;
            let matchIndex = 0;
            while (searchIndex < search.length) {
              if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
                if (template[templateIndex] === "*") {
                  starIndex = templateIndex;
                  matchIndex = searchIndex;
                  templateIndex++;
                } else {
                  searchIndex++;
                  templateIndex++;
                }
              } else if (starIndex !== -1) {
                templateIndex = starIndex + 1;
                matchIndex++;
                searchIndex = matchIndex;
              } else {
                return false;
              }
            }
            while (templateIndex < template.length && template[templateIndex] === "*") {
              templateIndex++;
            }
            return templateIndex === template.length;
          }
          function disable() {
            const namespaces = [
              ...createDebug.names,
              ...createDebug.skips.map((namespace) => "-" + namespace)
            ].join(",");
            createDebug.enable("");
            return namespaces;
          }
          function enabled(name) {
            for (const skip of createDebug.skips) {
              if (matchesTemplate(name, skip)) {
                return false;
              }
            }
            for (const ns of createDebug.names) {
              if (matchesTemplate(name, ns)) {
                return true;
              }
            }
            return false;
          }
          function coerce(val) {
            if (val instanceof Error) {
              return val.stack || val.message;
            }
            return val;
          }
          function destroy() {
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
          }
          createDebug.enable(createDebug.load());
          return createDebug;
        }
        common = setup;
        return common;
      }
      var hasRequiredBrowser;
      function requireBrowser() {
        if (hasRequiredBrowser) return browser.exports;
        hasRequiredBrowser = 1;
        (function(module2, exports2) {
          exports2.formatArgs = formatArgs;
          exports2.save = save;
          exports2.load = load;
          exports2.useColors = useColors;
          exports2.storage = localstorage();
          exports2.destroy = /* @__PURE__ */ (() => {
            let warned = false;
            return () => {
              if (!warned) {
                warned = true;
                console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
              }
            };
          })();
          exports2.colors = [
            "#0000CC",
            "#0000FF",
            "#0033CC",
            "#0033FF",
            "#0066CC",
            "#0066FF",
            "#0099CC",
            "#0099FF",
            "#00CC00",
            "#00CC33",
            "#00CC66",
            "#00CC99",
            "#00CCCC",
            "#00CCFF",
            "#3300CC",
            "#3300FF",
            "#3333CC",
            "#3333FF",
            "#3366CC",
            "#3366FF",
            "#3399CC",
            "#3399FF",
            "#33CC00",
            "#33CC33",
            "#33CC66",
            "#33CC99",
            "#33CCCC",
            "#33CCFF",
            "#6600CC",
            "#6600FF",
            "#6633CC",
            "#6633FF",
            "#66CC00",
            "#66CC33",
            "#9900CC",
            "#9900FF",
            "#9933CC",
            "#9933FF",
            "#99CC00",
            "#99CC33",
            "#CC0000",
            "#CC0033",
            "#CC0066",
            "#CC0099",
            "#CC00CC",
            "#CC00FF",
            "#CC3300",
            "#CC3333",
            "#CC3366",
            "#CC3399",
            "#CC33CC",
            "#CC33FF",
            "#CC6600",
            "#CC6633",
            "#CC9900",
            "#CC9933",
            "#CCCC00",
            "#CCCC33",
            "#FF0000",
            "#FF0033",
            "#FF0066",
            "#FF0099",
            "#FF00CC",
            "#FF00FF",
            "#FF3300",
            "#FF3333",
            "#FF3366",
            "#FF3399",
            "#FF33CC",
            "#FF33FF",
            "#FF6600",
            "#FF6633",
            "#FF9900",
            "#FF9933",
            "#FFCC00",
            "#FFCC33"
          ];
          function useColors() {
            if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
              return true;
            }
            if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
              return false;
            }
            let m;
            return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
            typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
            // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
            typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
            typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
          }
          function formatArgs(args) {
            args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module2.exports.humanize(this.diff);
            if (!this.useColors) {
              return;
            }
            const c = "color: " + this.color;
            args.splice(1, 0, c, "color: inherit");
            let index = 0;
            let lastC = 0;
            args[0].replace(/%[a-zA-Z%]/g, (match) => {
              if (match === "%%") {
                return;
              }
              index++;
              if (match === "%c") {
                lastC = index;
              }
            });
            args.splice(lastC, 0, c);
          }
          exports2.log = console.debug || console.log || (() => {
          });
          function save(namespaces) {
            try {
              if (namespaces) {
                exports2.storage.setItem("debug", namespaces);
              } else {
                exports2.storage.removeItem("debug");
              }
            } catch (error2) {
            }
          }
          function load() {
            let r;
            try {
              r = exports2.storage.getItem("debug") || exports2.storage.getItem("DEBUG");
            } catch (error2) {
            }
            if (!r && typeof browser$1$1 !== "undefined" && "env" in browser$1$1) {
              r = browser$1$1.env.DEBUG;
            }
            return r;
          }
          function localstorage() {
            try {
              return localStorage;
            } catch (error2) {
            }
          }
          module2.exports = requireCommon()(exports2);
          const { formatters } = module2.exports;
          formatters.j = function(v2) {
            try {
              return JSON.stringify(v2);
            } catch (error2) {
              return "[UnexpectedJSONParseError]: " + error2.message;
            }
          };
        })(browser, browser.exports);
        return browser.exports;
      }
      var browserExports = requireBrowser();
      var debugModule = /* @__PURE__ */ getDefaultExportFromCjs(browserExports);
      class PendingError extends Error {
        constructor(message) {
          super(message);
          this.name = "PendingError";
        }
      }
      const constants$h = {
        /**
         * An unrecoverable error.
         * @constant
         * @default
         */
        FATAL: "ERR_MOCHA_FATAL",
        /**
         * The type of an argument to a function call is invalid
         * @constant
         * @default
         */
        INVALID_ARG_TYPE: "ERR_MOCHA_INVALID_ARG_TYPE",
        /**
         * The value of an argument to a function call is invalid
         * @constant
         * @default
         */
        INVALID_ARG_VALUE: "ERR_MOCHA_INVALID_ARG_VALUE",
        /**
         * Something was thrown, but it wasn't an `Error`
         * @constant
         * @default
         */
        INVALID_EXCEPTION: "ERR_MOCHA_INVALID_EXCEPTION",
        /**
         * An interface (e.g., `Mocha.interfaces`) is unknown or invalid
         * @constant
         * @default
         */
        INVALID_INTERFACE: "ERR_MOCHA_INVALID_INTERFACE",
        /**
         * A reporter (.e.g, `Mocha.reporters`) is unknown or invalid
         * @constant
         * @default
         */
        INVALID_REPORTER: "ERR_MOCHA_INVALID_REPORTER",
        /**
         * `done()` was called twice in a `Test` or `Hook` callback
         * @constant
         * @default
         */
        MULTIPLE_DONE: "ERR_MOCHA_MULTIPLE_DONE",
        /**
         * No files matched the pattern provided by the user
         * @constant
         * @default
         */
        NO_FILES_MATCH_PATTERN: "ERR_MOCHA_NO_FILES_MATCH_PATTERN",
        /**
         * Known, but unsupported behavior of some kind
         * @constant
         * @default
         */
        UNSUPPORTED: "ERR_MOCHA_UNSUPPORTED",
        /**
         * Invalid state transition occurring in `Mocha` instance
         * @constant
         * @default
         */
        INSTANCE_ALREADY_RUNNING: "ERR_MOCHA_INSTANCE_ALREADY_RUNNING",
        /**
         * Invalid state transition occurring in `Mocha` instance
         * @constant
         * @default
         */
        INSTANCE_ALREADY_DISPOSED: "ERR_MOCHA_INSTANCE_ALREADY_DISPOSED",
        /**
         * Use of `only()` w/ `--forbid-only` results in this error.
         * @constant
         * @default
         */
        FORBIDDEN_EXCLUSIVITY: "ERR_MOCHA_FORBIDDEN_EXCLUSIVITY",
        /**
         * To be thrown when a user-defined plugin implementation (e.g., `mochaHooks`) is invalid
         * @constant
         * @default
         */
        INVALID_PLUGIN_IMPLEMENTATION: "ERR_MOCHA_INVALID_PLUGIN_IMPLEMENTATION",
        /**
         * To be thrown when a builtin or third-party plugin definition (the _definition_ of `mochaHooks`) is invalid
         * @constant
         * @default
         */
        INVALID_PLUGIN_DEFINITION: "ERR_MOCHA_INVALID_PLUGIN_DEFINITION",
        /**
         * When a runnable exceeds its allowed run time.
         * @constant
         * @default
         */
        TIMEOUT: "ERR_MOCHA_TIMEOUT",
        /**
         * Input file is not able to be parsed
         * @constant
         * @default
         */
        UNPARSABLE_FILE: "ERR_MOCHA_UNPARSABLE_FILE"
      };
      const MOCHA_ERRORS = new Set(Object.values(constants$h));
      function createNoFilesMatchPatternError(message, pattern) {
        var err = new Error(message);
        err.code = constants$h.NO_FILES_MATCH_PATTERN;
        err.pattern = pattern;
        return err;
      }
      function createInvalidReporterError(message, reporter2) {
        var err = new TypeError(message);
        err.code = constants$h.INVALID_REPORTER;
        err.reporter = reporter2;
        return err;
      }
      function createInvalidInterfaceError(message, ui2) {
        var err = new Error(message);
        err.code = constants$h.INVALID_INTERFACE;
        err.interface = ui2;
        return err;
      }
      function createUnsupportedError$2(message) {
        var err = new Error(message);
        err.code = constants$h.UNSUPPORTED;
        return err;
      }
      function createMissingArgumentError(message, argument, expected) {
        return createInvalidArgumentTypeError(message, argument, expected);
      }
      function createInvalidArgumentTypeError(message, argument, expected) {
        var err = new TypeError(message);
        err.code = constants$h.INVALID_ARG_TYPE;
        err.argument = argument;
        err.expected = expected;
        err.actual = typeof argument;
        return err;
      }
      function createInvalidArgumentValueError(message, argument, value, reason) {
        var err = new TypeError(message);
        err.code = constants$h.INVALID_ARG_VALUE;
        err.argument = argument;
        err.value = value;
        err.reason = typeof reason !== "undefined" ? reason : "is invalid";
        return err;
      }
      function createInvalidExceptionError(message, value) {
        var err = new Error(message);
        err.code = constants$h.INVALID_EXCEPTION;
        err.valueType = typeof value;
        err.value = value;
        return err;
      }
      function createFatalError(message, value) {
        var err = new Error(message);
        err.code = constants$h.FATAL;
        err.valueType = typeof value;
        err.value = value;
        return err;
      }
      function createInvalidLegacyPluginError(message, pluginType, pluginId) {
        switch (pluginType) {
          case "reporter":
            return createInvalidReporterError(message, pluginId);
          case "ui":
            return createInvalidInterfaceError(message, pluginId);
          default:
            throw new Error('unknown pluginType "' + pluginType + '"');
        }
      }
      function createMochaInstanceAlreadyDisposedError(message, cleanReferencesAfterRun, instance) {
        var err = new Error(message);
        err.code = constants$h.INSTANCE_ALREADY_DISPOSED;
        err.cleanReferencesAfterRun = cleanReferencesAfterRun;
        err.instance = instance;
        return err;
      }
      function createMochaInstanceAlreadyRunningError(message, instance) {
        var err = new Error(message);
        err.code = constants$h.INSTANCE_ALREADY_RUNNING;
        err.instance = instance;
        return err;
      }
      function createMultipleDoneError(runnable2, originalErr) {
        var title2;
        try {
          title2 = format("<%s>", runnable2.fullTitle());
          if (runnable2.parent.root) {
            title2 += " (of root suite)";
          }
        } catch {
          title2 = format("<%s> (of unknown suite)", runnable2.title);
        }
        var message = format(
          "done() called multiple times in %s %s",
          runnable2.type ? runnable2.type : "unknown runnable",
          title2
        );
        if (runnable2.file) {
          message += format(" of file %s", runnable2.file);
        }
        if (originalErr) {
          message += format("; in addition, done() received error: %s", originalErr);
        }
        var err = new Error(message);
        err.code = constants$h.MULTIPLE_DONE;
        err.valueType = typeof originalErr;
        err.value = originalErr;
        return err;
      }
      function createForbiddenExclusivityError(mocha3) {
        var message;
        if (mocha3.isWorker) {
          message = "`.only` is not supported in parallel mode";
        } else {
          message = "`.only` forbidden by --forbid-only";
          if (utilsExports.isCI()) {
            message += " (default in CI, add `--no-forbid-only` to allow `.only`)";
          }
        }
        var err = new Error(message);
        err.code = constants$h.FORBIDDEN_EXCLUSIVITY;
        return err;
      }
      function createInvalidPluginDefinitionError(msg, pluginDef) {
        const err = new Error(msg);
        err.code = constants$h.INVALID_PLUGIN_DEFINITION;
        err.pluginDef = pluginDef;
        return err;
      }
      function createInvalidPluginImplementationError(msg, { pluginDef, pluginImpl } = {}) {
        const err = new Error(msg);
        err.code = constants$h.INVALID_PLUGIN_IMPLEMENTATION;
        err.pluginDef = pluginDef;
        err.pluginImpl = pluginImpl;
        return err;
      }
      function createTimeoutError(msg, timeout2, file) {
        const err = new Error(msg);
        err.code = constants$h.TIMEOUT;
        err.timeout = timeout2;
        err.file = file;
        return err;
      }
      function createUnparsableFileError(message) {
        var err = new Error(message);
        err.code = constants$h.UNPARSABLE_FILE;
        return err;
      }
      const isMochaError = (err) => Boolean(err && typeof err === "object" && MOCHA_ERRORS.has(err.code));
      var errors = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        createFatalError,
        createForbiddenExclusivityError,
        createInvalidArgumentTypeError,
        createInvalidArgumentValueError,
        createInvalidExceptionError,
        createInvalidInterfaceError,
        createInvalidLegacyPluginError,
        createInvalidPluginDefinitionError,
        createInvalidPluginImplementationError,
        createInvalidReporterError,
        createMissingArgumentError,
        createMochaInstanceAlreadyDisposedError,
        createMochaInstanceAlreadyRunningError,
        createMultipleDoneError,
        createNoFilesMatchPatternError,
        createTimeoutError,
        createUnparsableFileError,
        createUnsupportedError: createUnsupportedError$2,
        isMochaError
      });
      const debug$2 = debugModule("mocha:runnable");
      var Date$4 = global$1.Date;
      var setTimeout$2 = global$1.setTimeout;
      var clearTimeout$1 = global$1.clearTimeout;
      var toString = Object.prototype.toString;
      var MAX_TIMEOUT = Math.pow(2, 31) - 1;
      const _Runnable = class _Runnable extends EventEmitter3 {
        // "Additional properties" doc comment added for hosted docs (mochajs.org/api)
        /**
         * Initialize a new `Runnable` with the given `title` and callback `fn`.
         * Additional properties, like `getFullTitle()` and `slow()`, can be viewed in the `Runnable` source.
         *
         * @extends external:EventEmitter
         * @public
         * @param {String} title
         * @param {Function} fn
         */
        constructor(title2, fn) {
          super(title2, fn);
          this.title = title2;
          this.fn = fn;
          this.body = (fn || "").toString();
          this.async = fn && fn.length;
          this.sync = !this.async;
          this._timeout = 2e3;
          this._slow = 75;
          this._retries = -1;
          utils.assignNewMochaID(this);
          Object.defineProperty(this, "id", {
            get() {
              return utils.getMochaID(this);
            }
          });
          this.reset();
        }
        /**
         * Resets the state initially or for a next run.
         */
        reset() {
          this.timedOut = false;
          this._currentRetry = 0;
          this.pending = false;
          delete this.state;
          delete this.err;
        }
        /**
         * Get current timeout value in msecs.
         *
         * @private
         * @returns {number} current timeout threshold value
         */
        /**
         * @summary
         * Set timeout threshold value (msecs).
         *
         * @description
         * A string argument can use shorthand (e.g., "2s") and will be converted.
         * The value will be clamped to range [<code>0</code>, <code>2^<sup>31</sup>-1</code>].
         * If clamped value matches either range endpoint, timeouts will be disabled.
         *
         * @private
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout#Maximum_delay_value}
         * @param {number|string} ms - Timeout threshold value.
         * @returns {Runnable} this
         * @chainable
         */
        timeout(ms$12) {
          if (!arguments.length) {
            return this._timeout;
          }
          if (typeof ms$12 === "string") {
            ms$12 = ms(ms$12);
          }
          var range = [0, MAX_TIMEOUT];
          ms$12 = utils.clamp(ms$12, range);
          if (ms$12 === range[0] || ms$12 === range[1]) {
            this._timeout = 0;
          } else {
            this._timeout = ms$12;
          }
          debug$2("timeout %d", this._timeout);
          if (this.timer) {
            this.resetTimeout();
          }
          return this;
        }
        /**
         * Set or get slow `ms`.
         *
         * @private
         * @param {number|string} ms
         * @return {Runnable|number} ms or Runnable instance.
         */
        slow(ms$12) {
          if (!arguments.length || typeof ms$12 === "undefined") {
            return this._slow;
          }
          if (typeof ms$12 === "string") {
            ms$12 = ms(ms$12);
          }
          debug$2("slow %d", ms$12);
          this._slow = ms$12;
          return this;
        }
        /**
         * Halt and mark as pending.
         *
         * @memberof Mocha.Runnable
         * @public
         */
        skip() {
          this.pending = true;
          throw new PendingError("sync skip; aborting execution");
        }
        /**
         * Check if this runnable or its parent suite is marked as pending.
         *
         * @private
         */
        isPending() {
          return this.pending || this.parent && this.parent.isPending();
        }
        /**
         * Return `true` if this Runnable has failed.
         * @return {boolean}
         * @private
         */
        isFailed() {
          return !this.isPending() && this.state === _Runnable.constants.STATE_FAILED;
        }
        /**
         * Return `true` if this Runnable has passed.
         * @return {boolean}
         * @private
         */
        isPassed() {
          return !this.isPending() && this.state === _Runnable.constants.STATE_PASSED;
        }
        /**
         * Set or get number of retries.
         *
         * @private
         */
        retries(n) {
          if (!arguments.length) {
            return this._retries;
          }
          this._retries = n;
        }
        /**
         * Set or get current retry
         *
         * @private
         */
        currentRetry(n) {
          if (!arguments.length) {
            return this._currentRetry;
          }
          this._currentRetry = n;
        }
        /**
         * Return the full title generated by recursively concatenating the parent's
         * full title.
         *
         * @memberof Mocha.Runnable
         * @public
         * @return {string}
         */
        fullTitle() {
          return this.titlePath().join(" ");
        }
        /**
         * Return the title path generated by concatenating the parent's title path with the title.
         *
         * @memberof Mocha.Runnable
         * @public
         * @return {string[]}
         */
        titlePath() {
          return this.parent.titlePath().concat([this.title]);
        }
        /**
         * Clear the timeout.
         *
         * @private
         */
        clearTimeout() {
          clearTimeout$1(this.timer);
        }
        /**
         * Reset the timeout.
         *
         * @private
         */
        resetTimeout() {
          var self2 = this;
          var ms2 = this.timeout() || MAX_TIMEOUT;
          this.clearTimeout();
          this.timer = setTimeout$2(function() {
            if (self2.timeout() === 0) {
              return;
            }
            self2.callback(self2._timeoutError(ms2));
            self2.timedOut = true;
          }, ms2);
        }
        /**
         * Set or get a list of whitelisted globals for this test run.
         *
         * @private
         * @param {string[]} globals
         */
        globals(globals2) {
          if (!arguments.length) {
            return this._allowedGlobals;
          }
          this._allowedGlobals = globals2;
        }
        /**
         * Run the test and invoke `fn(err)`.
         *
         * @param {Function} fn
         * @private
         */
        run(fn) {
          var self2 = this;
          var start = new Date$4();
          var ctx = this.ctx;
          var finished;
          var errorWasHandled = false;
          if (this.isPending()) return fn();
          if (ctx && ctx.runnable) {
            ctx.runnable(this);
          }
          function multiple(err) {
            if (errorWasHandled) {
              return;
            }
            errorWasHandled = true;
            self2.emit("error", createMultipleDoneError(self2, err));
          }
          function done2(err) {
            var ms2 = self2.timeout();
            if (self2.timedOut) {
              return;
            }
            if (finished) {
              return multiple(err);
            }
            self2.clearTimeout();
            self2.duration = new Date$4() - start;
            finished = true;
            if (!err && self2.duration > ms2 && ms2 > 0) {
              err = self2._timeoutError(ms2);
            }
            fn(err);
          }
          this.callback = done2;
          if (this.fn && typeof this.fn.call !== "function") {
            done2(
              new TypeError(
                "A runnable must be passed a function as its second argument."
              )
            );
            return;
          }
          if (this.async) {
            this.resetTimeout();
            this.skip = function asyncSkip() {
              this.pending = true;
              done2();
              throw new PendingError("async skip; aborting execution");
            };
            try {
              callFnAsync(this.fn);
            } catch (err) {
              errorWasHandled = true;
              if (err instanceof PendingError) {
                return;
              } else if (this.allowUncaught) {
                throw err;
              }
              done2(_Runnable.toValueOrError(err));
            }
            return;
          }
          try {
            callFn(this.fn);
          } catch (err) {
            errorWasHandled = true;
            if (err instanceof PendingError) {
              return done2();
            } else if (this.allowUncaught) {
              throw err;
            }
            done2(_Runnable.toValueOrError(err));
          }
          function callFn(fn2) {
            var result = fn2.call(ctx);
            if (result && typeof result.then === "function") {
              self2.resetTimeout();
              result.then(
                function() {
                  done2();
                  return null;
                },
                function(reason) {
                  done2(
                    reason || new Error("Promise rejected with no or falsy reason")
                  );
                }
              );
            } else {
              if (self2.asyncOnly) {
                return done2(
                  new Error(
                    "--async-only option in use without declaring `done()` or returning a promise"
                  )
                );
              }
              done2();
            }
          }
          function callFnAsync(fn2) {
            var result = fn2.call(ctx, function(err) {
              if (err instanceof Error || toString.call(err) === "[object Error]") {
                return done2(err);
              }
              if (err) {
                if (Object.prototype.toString.call(err) === "[object Object]") {
                  return done2(
                    new Error(
                      "done() invoked with non-Error: " + JSON.stringify(err)
                    )
                  );
                }
                return done2(new Error("done() invoked with non-Error: " + err));
              }
              if (result && utils.isPromise(result)) {
                return done2(
                  new Error(
                    "Resolution method is overspecified. Specify a callback *or* return a Promise; not both."
                  )
                );
              }
              done2();
            });
          }
        }
        /**
         * Instantiates a "timeout" error
         *
         * @param {number} ms - Timeout (in milliseconds)
         * @returns {Error} a "timeout" error
         * @private
         */
        _timeoutError(ms2) {
          let msg = `Timeout of ${ms2}ms exceeded. For async tests and hooks, ensure "done()" is called; if returning a Promise, ensure it resolves.`;
          if (this.file) {
            msg += " (" + this.file + ")";
          }
          return createTimeoutError(msg, ms2, this.file);
        }
        /**
         * Given `value`, return identity if truthy, otherwise create an "invalid exception" error and return that.
         * @param {*} [value] - Value to return, if present
         * @returns {*|Error} `value`, otherwise an `Error`
         * @private
         */
        static toValueOrError(value) {
          return value || createInvalidExceptionError(
            "Runnable failed with falsy or undefined exception. Please throw an Error instead.",
            value
          );
        }
      };
      __publicField(_Runnable, "constants", utils.defineConstants(
        /**
         * {@link Runnable}-related Runnable.constants.
         * @public
         * @memberof Runnable
         * @readonly
         * @static
         * @alias constants
         * @enum {string}
         */
        {
          /**
           * Value of `state` prop when a `Runnable` has failed
           */
          STATE_FAILED: "failed",
          /**
           * Value of `state` prop when a `Runnable` has passed
           */
          STATE_PASSED: "passed",
          /**
           * Value of `state` prop when a `Runnable` has been skipped by user
           */
          STATE_PENDING: "pending"
        }
      ));
      let Runnable = _Runnable;
      var runnable = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Runnable
      });
      const { MOCHA_ID_PROP_NAME: MOCHA_ID_PROP_NAME$2 } = utils.constants;
      class Hook extends Runnable {
        /**
         * Initialize a new `Hook` with the given `title` and callback `fn`
         *
         * @extends Runnable
         * @param {String} title
         * @param {Function} fn
         */
        constructor(title2, fn) {
          super(title2, fn);
          this.type = "hook";
        }
        /**
         * Resets the state for a next run.
         */
        reset() {
          super.reset(this);
          delete this._error;
        }
        /**
         * Get or set the test `err`.
         *
         * @memberof Hook
         * @public
         * @param {Error} err
         * @return {Error}
         */
        error(err) {
          if (!arguments.length) {
            err = this._error;
            this._error = null;
            return err;
          }
          this._error = err;
        }
        /**
         * Returns an object suitable for IPC.
         * Functions are represented by keys beginning with `$$`.
         * @private
         * @returns {Object}
         */
        serialize() {
          return {
            $$currentRetry: this.currentRetry(),
            $$fullTitle: this.fullTitle(),
            $$isPending: Boolean(this.isPending()),
            $$titlePath: this.titlePath(),
            ctx: this.ctx && this.ctx.currentTest ? {
              currentTest: {
                title: this.ctx.currentTest.title,
                [MOCHA_ID_PROP_NAME$2]: this.ctx.currentTest.id
              }
            } : {},
            duration: this.duration,
            file: this.file,
            parent: {
              $$fullTitle: this.parent.fullTitle(),
              [MOCHA_ID_PROP_NAME$2]: this.parent.id
            },
            state: this.state,
            title: this.title,
            type: this.type,
            [MOCHA_ID_PROP_NAME$2]: this.id
          };
        }
      }
      var hook = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Hook
      });
      const {
        assignNewMochaID,
        clamp,
        constants: utilsConstants,
        defineConstants,
        getMochaID,
        isString: isString$1
      } = utils;
      const debug$1 = debugModule("mocha:suite");
      const { MOCHA_ID_PROP_NAME: MOCHA_ID_PROP_NAME$1 } = utilsConstants;
      const _Suite = class _Suite extends EventEmitter3 {
        /**
         * Create a new `Suite` with the given `title` and parent `Suite`.
         *
         * @public
         * @param {Suite} parent - Parent suite (required!)
         * @param {string} title - Title
         * @return {Suite}
         */
        static create(parent, title2) {
          var suite3 = new _Suite(title2, parent.ctx);
          suite3.parent = parent;
          parent.addSuite(suite3);
          return suite3;
        }
        /**
         * Constructs a new `Suite` instance with the given `title`, `ctx`, and `isRoot`.
         *
         * @public
         * @extends EventEmitter
         * @see {@link https://nodejs.org/api/events.html#events_class_eventemitter|EventEmitter}
         * @param {string} title - Suite title.
         * @param {Context} parentContext - Parent context instance.
         * @param {boolean} [isRoot=false] - Whether this is the root suite.
         */
        constructor(title2, parentContext, isRoot) {
          if (!isString$1(title2)) {
            throw createInvalidArgumentTypeError(
              'Suite argument "title" must be a string. Received type "' + typeof title2 + '"',
              "title",
              "string"
            );
          }
          super();
          this.title = title2;
          function Context2() {
          }
          Context2.prototype = parentContext;
          this.ctx = new Context2();
          this.suites = [];
          this.tests = [];
          this.root = isRoot === true;
          this.pending = false;
          this._retries = -1;
          this._beforeEach = [];
          this._beforeAll = [];
          this._afterEach = [];
          this._afterAll = [];
          this._timeout = 2e3;
          this._slow = 75;
          this._bail = false;
          this._onlyTests = [];
          this._onlySuites = [];
          assignNewMochaID(this);
          Object.defineProperty(this, "id", {
            get() {
              return getMochaID(this);
            }
          });
          this.reset();
        }
        /**
         * Resets the state initially or for a next run.
         */
        reset() {
          this.delayed = false;
          function doReset(thingToReset) {
            thingToReset.reset();
          }
          this.suites.forEach(doReset);
          this.tests.forEach(doReset);
          this._beforeEach.forEach(doReset);
          this._afterEach.forEach(doReset);
          this._beforeAll.forEach(doReset);
          this._afterAll.forEach(doReset);
        }
        /**
         * Return a clone of this `Suite`.
         *
         * @private
         * @return {Suite}
         */
        clone() {
          var suite3 = new _Suite(this.title);
          debug$1("clone");
          suite3.ctx = this.ctx;
          suite3.root = this.root;
          suite3.timeout(this.timeout());
          suite3.retries(this.retries());
          suite3.slow(this.slow());
          suite3.bail(this.bail());
          return suite3;
        }
        /**
         * Set or get timeout `ms` or short-hand such as "2s".
         *
         * @private
         * @todo Do not attempt to set value if `ms` is undefined
         * @param {number|string} ms
         * @return {Suite|number} for chaining
         */
        timeout(ms$12) {
          if (!arguments.length) {
            return this._timeout;
          }
          if (typeof ms$12 === "string") {
            ms$12 = ms(ms$12);
          }
          var INT_MAX = Math.pow(2, 31) - 1;
          var range = [0, INT_MAX];
          ms$12 = clamp(ms$12, range);
          debug$1("timeout %d", ms$12);
          this._timeout = parseInt(ms$12, 10);
          for (const t of this.tests) {
            t.timeout(this._timeout);
          }
          for (const s of this.suites) {
            s.timeout(this._timeout);
          }
          return this;
        }
        /**
         * Set or get number of times to retry a failed test.
         *
         * @private
         * @param {number|string} n
         * @return {Suite|number} for chaining
         */
        retries(n) {
          if (!arguments.length) {
            return this._retries;
          }
          debug$1("retries %d", n);
          this._retries = parseInt(n, 10) || 0;
          return this;
        }
        /**
         * Set or get slow `ms` or short-hand such as "2s".
         *
         * @private
         * @param {number|string} ms
         * @return {Suite|number} for chaining
         */
        slow(ms$12) {
          if (!arguments.length) {
            return this._slow;
          }
          if (typeof ms$12 === "string") {
            ms$12 = ms(ms$12);
          }
          debug$1("slow %d", ms$12);
          this._slow = ms$12;
          return this;
        }
        /**
         * Set or get whether to bail after first error.
         *
         * @private
         * @param {boolean} bail
         * @return {Suite|number} for chaining
         */
        bail(bail) {
          if (!arguments.length) {
            return this._bail;
          }
          debug$1("bail %s", bail);
          this._bail = bail;
          return this;
        }
        /**
         * Check if this suite or its parent suite is marked as pending.
         *
         * @private
         */
        isPending() {
          return this.pending || this.parent && this.parent.isPending();
        }
        /**
         * Generic hook-creator.
         * @private
         * @param {string} title - Title of hook
         * @param {Function} fn - Hook callback
         * @returns {Hook} A new hook
         */
        _createHook(title2, fn) {
          var hook2 = new Hook(title2, fn);
          hook2.parent = this;
          hook2.timeout(this.timeout());
          hook2.retries(this.retries());
          hook2.slow(this.slow());
          hook2.ctx = this.ctx;
          hook2.file = this.file;
          return hook2;
        }
        /**
         * Run `fn(test[, done])` before running tests.
         *
         * @private
         * @param {string} title
         * @param {Function} fn
         * @return {Suite} for chaining
         */
        beforeAll(title2, fn) {
          if (this.isPending()) {
            return this;
          }
          if (typeof title2 === "function") {
            fn = title2;
            title2 = fn.name;
          }
          title2 = '"before all" hook' + (title2 ? ": " + title2 : "");
          var hook2 = this._createHook(title2, fn);
          this._beforeAll.push(hook2);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_HOOK_BEFORE_ALL, hook2);
          return hook2;
        }
        /**
         * Run `fn(test[, done])` after running tests.
         *
         * @private
         * @param {string} title
         * @param {Function} fn
         * @return {Suite} for chaining
         */
        afterAll(title2, fn) {
          if (this.isPending()) {
            return this;
          }
          if (typeof title2 === "function") {
            fn = title2;
            title2 = fn.name;
          }
          title2 = '"after all" hook' + (title2 ? ": " + title2 : "");
          var hook2 = this._createHook(title2, fn);
          this._afterAll.push(hook2);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_HOOK_AFTER_ALL, hook2);
          return hook2;
        }
        /**
         * Run `fn(test[, done])` before each test case.
         *
         * @private
         * @param {string} title
         * @param {Function} fn
         * @return {Suite} for chaining
         */
        beforeEach(title2, fn) {
          if (this.isPending()) {
            return this;
          }
          if (typeof title2 === "function") {
            fn = title2;
            title2 = fn.name;
          }
          title2 = '"before each" hook' + (title2 ? ": " + title2 : "");
          var hook2 = this._createHook(title2, fn);
          this._beforeEach.push(hook2);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_HOOK_BEFORE_EACH, hook2);
          return hook2;
        }
        /**
         * Run `fn(test[, done])` after each test case.
         *
         * @private
         * @param {string} title
         * @param {Function} fn
         * @return {Suite} for chaining
         */
        afterEach(title2, fn) {
          if (this.isPending()) {
            return this;
          }
          if (typeof title2 === "function") {
            fn = title2;
            title2 = fn.name;
          }
          title2 = '"after each" hook' + (title2 ? ": " + title2 : "");
          var hook2 = this._createHook(title2, fn);
          this._afterEach.push(hook2);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_HOOK_AFTER_EACH, hook2);
          return hook2;
        }
        /**
         * Add a test `suite`.
         *
         * @private
         * @param {Suite} suite
         * @return {Suite} for chaining
         */
        addSuite(suite3) {
          suite3.parent = this;
          suite3.root = false;
          suite3.timeout(this.timeout());
          suite3.retries(this.retries());
          suite3.slow(this.slow());
          suite3.bail(this.bail());
          this.suites.push(suite3);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_SUITE, suite3);
          return this;
        }
        /**
         * Add a `test` to this suite.
         *
         * @private
         * @param {Test} test
         * @return {Suite} for chaining
         */
        addTest(test3) {
          test3.parent = this;
          test3.timeout(this.timeout());
          test3.retries(this.retries());
          test3.slow(this.slow());
          test3.ctx = this.ctx;
          this.tests.push(test3);
          this.emit(_Suite.constants.EVENT_SUITE_ADD_TEST, test3);
          return this;
        }
        /**
         * Return the full title generated by recursively concatenating the parent's
         * full title.
         *
         * @memberof Suite
         * @public
         * @return {string}
         */
        fullTitle() {
          return this.titlePath().join(" ");
        }
        /**
         * Return the title path generated by recursively concatenating the parent's
         * title path.
         *
         * @memberof Suite
         * @public
         * @return {string[]}
         */
        titlePath() {
          var result = [];
          if (this.parent) {
            result = result.concat(this.parent.titlePath());
          }
          if (!this.root) {
            result.push(this.title);
          }
          return result;
        }
        /**
         * Return the total number of tests.
         *
         * @memberof Suite
         * @public
         * @return {number}
         */
        total() {
          return this.suites.reduce(function(sum, suite3) {
            return sum + suite3.total();
          }, 0) + this.tests.length;
        }
        /**
         * Iterates through each suite recursively to find all tests. Applies a
         * function in the format `fn(test)`.
         *
         * @private
         * @param {Function} fn
         * @return {Suite}
         */
        eachTest(fn) {
          this.tests.forEach(fn);
          this.suites.forEach(function(suite3) {
            suite3.eachTest(fn);
          });
          return this;
        }
        /**
         * This will run the root suite if we happen to be running in delayed mode.
         * @private
         */
        run() {
          if (this.root) {
            this.emit(_Suite.constants.EVENT_ROOT_SUITE_RUN);
          }
        }
        /**
         * Determines whether a suite has an `only` test or suite as a descendant.
         *
         * @private
         * @returns {Boolean}
         */
        hasOnly() {
          return this._onlyTests.length > 0 || this._onlySuites.length > 0 || this.suites.some(function(suite3) {
            return suite3.hasOnly();
          });
        }
        /**
         * Filter suites based on `isOnly` logic.
         *
         * @private
         * @returns {Boolean}
         */
        filterOnly() {
          if (this._onlyTests.length) {
            this.tests = this._onlyTests;
            this.suites = [];
          } else {
            this.tests = [];
            this._onlySuites.forEach(function(onlySuite) {
              if (onlySuite.hasOnly()) {
                onlySuite.filterOnly();
              }
            });
            var onlySuites = this._onlySuites;
            this.suites = this.suites.filter(function(childSuite) {
              return onlySuites.indexOf(childSuite) !== -1 || childSuite.filterOnly();
            });
          }
          return this.tests.length > 0 || this.suites.length > 0;
        }
        /**
         * Adds a suite to the list of subsuites marked `only`.
         *
         * @private
         * @param {Suite} suite
         */
        appendOnlySuite(suite3) {
          this._onlySuites.push(suite3);
        }
        /**
         * Marks a suite to be `only`.
         *
         * @private
         */
        markOnly() {
          this.parent && this.parent.appendOnlySuite(this);
        }
        /**
         * Adds a test to the list of tests marked `only`.
         *
         * @private
         * @param {Test} test
         */
        appendOnlyTest(test3) {
          this._onlyTests.push(test3);
        }
        /**
         * Returns the array of hooks by hook name; see `HOOK_TYPE_*` constants.
         * @private
         */
        getHooks(name) {
          return this["_" + name];
        }
        /**
         * cleans all references from this suite and all child suites.
         */
        dispose() {
          this.suites.forEach(function(suite3) {
            suite3.dispose();
          });
          this.cleanReferences();
        }
        /**
         * Cleans up the references to all the deferred functions
         * (before/after/beforeEach/afterEach) and tests of a Suite.
         * These must be deleted otherwise a memory leak can happen,
         * as those functions may reference variables from closures,
         * thus those variables can never be garbage collected as long
         * as the deferred functions exist.
         *
         * @private
         */
        cleanReferences() {
          function cleanArrReferences(arr) {
            for (var i2 = 0; i2 < arr.length; i2++) {
              delete arr[i2].fn;
            }
          }
          if (Array.isArray(this._beforeAll)) {
            cleanArrReferences(this._beforeAll);
          }
          if (Array.isArray(this._beforeEach)) {
            cleanArrReferences(this._beforeEach);
          }
          if (Array.isArray(this._afterAll)) {
            cleanArrReferences(this._afterAll);
          }
          if (Array.isArray(this._afterEach)) {
            cleanArrReferences(this._afterEach);
          }
          for (var i = 0; i < this.tests.length; i++) {
            delete this.tests[i].fn;
          }
        }
        /**
         * Returns an object suitable for IPC.
         * Functions are represented by keys beginning with `$$`.
         * @private
         * @returns {Object}
         */
        serialize() {
          return {
            _bail: this._bail,
            $$fullTitle: this.fullTitle(),
            $$isPending: Boolean(this.isPending()),
            root: this.root,
            title: this.title,
            [MOCHA_ID_PROP_NAME$1]: this.id,
            parent: this.parent ? { [MOCHA_ID_PROP_NAME$1]: this.parent.id } : null
          };
        }
      };
      __publicField(_Suite, "constants", defineConstants(
        /**
         * {@link Suite}-related constants.
         * @public
         * @memberof Suite
         * @alias constants
         * @readonly
         * @static
         * @enum {string}
         */
        {
          /**
           * Event emitted after a test file has been loaded. Not emitted in browser.
           */
          EVENT_FILE_POST_REQUIRE: "post-require",
          /**
           * Event emitted before a test file has been loaded. In browser, this is emitted once an interface has been selected.
           */
          EVENT_FILE_PRE_REQUIRE: "pre-require",
          /**
           * Event emitted immediately after a test file has been loaded. Not emitted in browser.
           */
          EVENT_FILE_REQUIRE: "require",
          /**
           * Event emitted when `global.run()` is called (use with `delay` option).
           */
          EVENT_ROOT_SUITE_RUN: "run",
          /**
           * Namespace for collection of a `Suite`'s "after all" hooks.
           */
          HOOK_TYPE_AFTER_ALL: "afterAll",
          /**
           * Namespace for collection of a `Suite`'s "after each" hooks.
           */
          HOOK_TYPE_AFTER_EACH: "afterEach",
          /**
           * Namespace for collection of a `Suite`'s "before all" hooks.
           */
          HOOK_TYPE_BEFORE_ALL: "beforeAll",
          /**
           * Namespace for collection of a `Suite`'s "before each" hooks.
           */
          HOOK_TYPE_BEFORE_EACH: "beforeEach",
          /**
           * Emitted after a child `Suite` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_SUITE: "suite",
          /**
           * Emitted after an "after all" `Hook` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_HOOK_AFTER_ALL: "afterAll",
          /**
           * Emitted after an "after each" `Hook` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_HOOK_AFTER_EACH: "afterEach",
          /**
           * Emitted after an "before all" `Hook` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_HOOK_BEFORE_ALL: "beforeAll",
          /**
           * Emitted after an "before each" `Hook` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_HOOK_BEFORE_EACH: "beforeEach",
          /**
           * Emitted after a `Test` has been added to a `Suite`.
           */
          EVENT_SUITE_ADD_TEST: "test"
        }
      ));
      let Suite = _Suite;
      var suite2 = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Suite
      });
      const debug = debugModule("mocha:runner");
      var HOOK_TYPE_BEFORE_EACH = Suite.constants.HOOK_TYPE_BEFORE_EACH;
      var HOOK_TYPE_AFTER_EACH = Suite.constants.HOOK_TYPE_AFTER_EACH;
      var HOOK_TYPE_AFTER_ALL = Suite.constants.HOOK_TYPE_AFTER_ALL;
      var HOOK_TYPE_BEFORE_ALL = Suite.constants.HOOK_TYPE_BEFORE_ALL;
      var EVENT_ROOT_SUITE_RUN = Suite.constants.EVENT_ROOT_SUITE_RUN;
      var STATE_FAILED$2 = Runnable.constants.STATE_FAILED;
      var STATE_PASSED = Runnable.constants.STATE_PASSED;
      var STATE_PENDING = Runnable.constants.STATE_PENDING;
      var stackFilter = utils.stackTraceFilter();
      var stringify = utils.stringify;
      var globals = [
        "setTimeout",
        "clearTimeout",
        "setInterval",
        "clearInterval",
        "XMLHttpRequest",
        "Date",
        "setImmediate",
        "clearImmediate"
      ];
      var constants$g = utils.defineConstants(
        /**
         * {@link Runner}-related constants. Used by reporters. Each event emits the corresponding object, unless otherwise indicated.
         * @example
         * const Mocha = require('mocha');
         * const Base = Mocha.reporters.Base;
         * const {
         *   EVENT_HOOK_BEGIN,
         *   EVENT_TEST_PASS,
         *   EVENT_TEST_FAIL,
         *   EVENT_TEST_END
         * } = Mocha.Runner.constants
         *
         * function MyReporter(runner, options) {
         *   Base.call(this, runner, options);
         *
         *   runner.on(EVENT_HOOK_BEGIN, function(hook) {
         *     console.log('hook called: ', hook.title);
         *   });
         *
         *   runner.on(EVENT_TEST_PASS, function(test) {
         *     console.log('pass: %s', test.fullTitle());
         *   });
         *
         *   runner.on(EVENT_TEST_FAIL, function(test, err) {
         *     console.log('fail: %s -- error: %s', test.fullTitle(), err.message);
         *   });
         *
         *   runner.on(EVENT_TEST_END, function() {
         *     console.log('end: %d/%d', runner.stats.passes, runner.stats.tests);
         *   });
         * }
         *
         * module.exports = MyReporter;
         *
         * @public
         * @memberof Runner
         * @readonly
         * @alias constants
         * @static
         * @enum {string}
         */
        {
          /**
           * Emitted when {@link Hook} execution begins
           */
          EVENT_HOOK_BEGIN: "hook",
          /**
           * Emitted when {@link Hook} execution ends
           */
          EVENT_HOOK_END: "hook end",
          /**
           * Emitted when Root {@link Suite} execution begins (all files have been parsed and hooks/tests are ready for execution)
           */
          EVENT_RUN_BEGIN: "start",
          /**
           * Emitted when Root {@link Suite} execution has been delayed via `delay` option
           */
          EVENT_DELAY_BEGIN: "waiting",
          /**
           * Emitted when delayed Root {@link Suite} execution is triggered by user via `global.run()`
           */
          EVENT_DELAY_END: "ready",
          /**
           * Emitted when Root {@link Suite} execution ends
           */
          EVENT_RUN_END: "end",
          /**
           * Emitted when {@link Suite} execution begins
           */
          EVENT_SUITE_BEGIN: "suite",
          /**
           * Emitted when {@link Suite} execution ends
           */
          EVENT_SUITE_END: "suite end",
          /**
           * Emitted when {@link Test} execution begins
           */
          EVENT_TEST_BEGIN: "test",
          /**
           * Emitted when {@link Test} execution ends
           */
          EVENT_TEST_END: "test end",
          /**
           * Emitted when {@link Test} execution fails. Includes an `err` object of type `Error`.
           * @example
           * runner.on(EVENT_TEST_FAIL, function(test, err) {
           *   console.log('fail: %s -- error: %s', test.fullTitle(), err.message);
           * });
           *
           *
           */
          EVENT_TEST_FAIL: "fail",
          /**
           * Emitted when {@link Test} execution succeeds
           */
          EVENT_TEST_PASS: "pass",
          /**
           * Emitted when {@link Test} becomes pending
           */
          EVENT_TEST_PENDING: "pending",
          /**
           * Emitted when {@link Test} execution has failed, but will retry
           */
          EVENT_TEST_RETRY: "retry",
          /**
           * Initial state of Runner
           */
          STATE_IDLE: "idle",
          /**
           * State set to this value when the Runner has started running
           */
          STATE_RUNNING: "running",
          /**
           * State set to this value when the Runner has stopped
           */
          STATE_STOPPED: "stopped"
        }
      );
      class Runner extends EventEmitter3 {
        /**
         * Initialize a `Runner` at the Root {@link Suite}, which represents a hierarchy of {@link Suite|Suites} and {@link Test|Tests}.
         *
         * @extends external:EventEmitter
         * @public
         * @class
         * @param {Suite} suite - Root suite
         * @param {Object} [opts] - Settings object
         * @param {boolean} [opts.cleanReferencesAfterRun] - Whether to clean references to test fns and hooks when a suite is done.
         * @param {boolean} [opts.delay] - Whether to delay execution of root suite until ready.
         * @param {boolean} [opts.dryRun] - Whether to report tests without running them.
         * @param {boolean} [opts.failZero] - Whether to fail test run if zero tests encountered.
         * @param {boolean} [opts.failHookAffectedTests] - Whether to fail all tests affected by hook failures.
         */
        constructor(suite3, opts = {}) {
          super();
          var self2 = this;
          this._globals = [];
          this._abort = false;
          this.suite = suite3;
          this._opts = opts;
          this.state = constants$g.STATE_IDLE;
          this.total = suite3.total();
          this.failures = 0;
          this._eventListeners = /* @__PURE__ */ new Map();
          this.on(constants$g.EVENT_TEST_END, function(test3) {
            if (test3.type === "test" && test3.retriedTest() && test3.parent) {
              var idx = test3.parent.tests && test3.parent.tests.indexOf(test3.retriedTest());
              if (idx > -1) test3.parent.tests[idx] = test3;
            }
            self2.checkGlobals(test3);
          });
          this.on(constants$g.EVENT_HOOK_END, function(hook2) {
            self2.checkGlobals(hook2);
          });
          this._defaultGrep = /.*/;
          this.grep(this._defaultGrep);
          this.globals(this.globalProps());
          this.uncaught = this._uncaught.bind(this);
          this.unhandled = (reason, promise) => {
            if (isMochaError(reason)) {
              debug(
                "trapped unhandled rejection coming out of Mocha; forwarding to uncaught handler:",
                reason
              );
              this.uncaught(reason);
            } else {
              debug(
                "trapped unhandled rejection from (probably) user code; re-emitting on process"
              );
              this._removeEventListener(
                browser$1$1,
                "unhandledRejection",
                this.unhandled
              );
              try {
                browser$1$1.emit("unhandledRejection", reason, promise);
              } finally {
                this._addEventListener(browser$1$1, "unhandledRejection", this.unhandled);
              }
            }
          };
        }
      }
      Runner.immediately = global$1.setImmediate;
      Runner.prototype._addEventListener = function(target, eventName, listener) {
        debug(
          "_addEventListener(): adding for event %s; %d current listeners",
          eventName,
          target.listenerCount(eventName)
        );
        if (this._eventListeners.has(target) && this._eventListeners.get(target).has(eventName) && this._eventListeners.get(target).get(eventName).has(listener)) {
          debug(
            "warning: tried to attach duplicate event listener for %s",
            eventName
          );
          return;
        }
        target.on(eventName, listener);
        const targetListeners = this._eventListeners.has(target) ? this._eventListeners.get(target) : /* @__PURE__ */ new Map();
        const targetEventListeners = targetListeners.has(eventName) ? targetListeners.get(eventName) : /* @__PURE__ */ new Set();
        targetEventListeners.add(listener);
        targetListeners.set(eventName, targetEventListeners);
        this._eventListeners.set(target, targetListeners);
      };
      Runner.prototype._removeEventListener = function(target, eventName, listener) {
        target.removeListener(eventName, listener);
        if (this._eventListeners.has(target)) {
          const targetListeners = this._eventListeners.get(target);
          if (targetListeners.has(eventName)) {
            const targetEventListeners = targetListeners.get(eventName);
            targetEventListeners.delete(listener);
            if (!targetEventListeners.size) {
              targetListeners.delete(eventName);
            }
          }
          if (!targetListeners.size) {
            this._eventListeners.delete(target);
          }
        } else {
          debug("trying to remove listener for untracked object %s", target);
        }
      };
      Runner.prototype.dispose = function() {
        this.removeAllListeners();
        this._eventListeners.forEach((targetListeners, target) => {
          targetListeners.forEach((targetEventListeners, eventName) => {
            targetEventListeners.forEach((listener) => {
              target.removeListener(eventName, listener);
            });
          });
        });
        this._eventListeners.clear();
      };
      Runner.prototype.grep = function(re, invert) {
        debug("grep(): setting to %s", re);
        this._grep = re;
        this._invert = invert;
        this.total = this.grepTotal(this.suite);
        return this;
      };
      Runner.prototype.grepTotal = function(suite3) {
        var self2 = this;
        var total = 0;
        suite3.eachTest(function(test3) {
          var match = self2._grep.test(test3.fullTitle());
          if (self2._invert) {
            match = !match;
          }
          if (match) {
            total++;
          }
        });
        return total;
      };
      Runner.prototype.globalProps = function() {
        var props = Object.keys(global$1);
        for (var i = 0; i < globals.length; ++i) {
          if (~props.indexOf(globals[i])) {
            continue;
          }
          props.push(globals[i]);
        }
        return props;
      };
      Runner.prototype.globals = function(arr) {
        if (!arguments.length) {
          return this._globals;
        }
        debug("globals(): setting to %O", arr);
        this._globals = this._globals.concat(arr);
        return this;
      };
      Runner.prototype.checkGlobals = function(test3) {
        if (!this.checkLeaks) {
          return;
        }
        var ok = this._globals;
        var globals2 = this.globalProps();
        var leaks;
        if (test3) {
          ok = ok.concat(test3._allowedGlobals || []);
        }
        if (this.prevGlobalsLength === globals2.length) {
          return;
        }
        this.prevGlobalsLength = globals2.length;
        leaks = filterLeaks(ok, globals2);
        this._globals = this._globals.concat(leaks);
        if (leaks.length) {
          var msg = `global leak(s) detected: ${leaks.map((e) => `'${e}'`).join(", ")}`;
          this.fail(test3, new Error(msg));
        }
      };
      function createHookSkipError(hookTitle, hookError) {
        if (!hookError) {
          hookError = createInvalidExceptionError(
            'Hook "' + hookTitle + '" failed with exception: ' + hookError,
            hookError
          );
        } else if (!isError(hookError)) {
          hookError = thrown2Error(hookError);
        }
        var errorMessage = 'Test skipped due to failure in hook "' + hookTitle + '": ' + hookError.message;
        var testError = new Error(errorMessage);
        testError.stack = hookError.stack;
        return testError;
      }
      Runner.prototype.failAffectedTests = function(suite3, hookError, hookTitle) {
        if (!this._opts.failHookAffectedTests) {
          return;
        }
        var self2 = this;
        var testError = createHookSkipError(hookTitle, hookError);
        function failTestsInSuite(s) {
          s.tests.forEach(function(test3) {
            if (!test3.state) {
              test3.state = STATE_FAILED$2;
              self2.failures++;
              self2.emit(constants$g.EVENT_TEST_BEGIN, test3);
              self2.emit(constants$g.EVENT_TEST_FAIL, test3, testError);
              self2.emit(constants$g.EVENT_TEST_END, test3);
            }
          });
          s.suites.forEach(failTestsInSuite);
        }
        failTestsInSuite(suite3);
      };
      Runner.prototype.fail = function(test3, err, force) {
        force = force === true;
        if (test3.isPending() && !force) {
          return;
        }
        if (this.state === constants$g.STATE_STOPPED) {
          if (err.code === constants$h.MULTIPLE_DONE) {
            throw err;
          }
          throw createFatalError(
            "Test failed after root suite execution completed!",
            err
          );
        }
        ++this.failures;
        debug("total number of failures: %d", this.failures);
        test3.state = STATE_FAILED$2;
        if (!isError(err)) {
          err = thrown2Error(err);
        }
        if (!this.fullStackTrace) {
          const alreadyFiltered = /* @__PURE__ */ new Set();
          let currentErr = err;
          while (currentErr && currentErr.stack && !alreadyFiltered.has(currentErr)) {
            alreadyFiltered.add(currentErr);
            try {
              currentErr.stack = stackFilter(currentErr.stack);
            } catch {
            }
            currentErr = currentErr.cause;
          }
        }
        this.emit(constants$g.EVENT_TEST_FAIL, test3, err);
      };
      Runner.prototype.hook = function(name, fn) {
        if (this._opts.dryRun) return fn();
        var suite3 = this.suite;
        var hooks = suite3.getHooks(name);
        var self2 = this;
        function next(i) {
          var hook2 = hooks[i];
          if (!hook2) {
            return fn();
          }
          self2.currentRunnable = hook2;
          if (name === HOOK_TYPE_BEFORE_ALL) {
            hook2.ctx.currentTest = hook2.parent.tests[0];
          } else if (name === HOOK_TYPE_AFTER_ALL) {
            hook2.ctx.currentTest = hook2.parent.tests[hook2.parent.tests.length - 1];
          } else {
            hook2.ctx.currentTest = self2.test;
          }
          setHookTitle(hook2);
          hook2.allowUncaught = self2.allowUncaught;
          self2.emit(constants$g.EVENT_HOOK_BEGIN, hook2);
          if (!hook2.listeners("error").length) {
            self2._addEventListener(hook2, "error", function(err) {
              self2.fail(hook2, err);
            });
          }
          hook2.run(function cbHookRun(err) {
            var testError = hook2.error();
            if (testError) {
              self2.fail(self2.test, testError);
            }
            if (hook2.pending) {
              if (name === HOOK_TYPE_AFTER_EACH) {
                if (self2.test) {
                  self2.test.pending = true;
                }
              } else if (name === HOOK_TYPE_BEFORE_EACH) {
                if (self2.test) {
                  self2.test.pending = true;
                }
                self2.emit(constants$g.EVENT_HOOK_END, hook2);
                hook2.pending = false;
                return fn(new Error("abort hookDown"));
              } else if (name === HOOK_TYPE_BEFORE_ALL) {
                suite3.tests.forEach(function(test3) {
                  test3.pending = true;
                });
                suite3.suites.forEach(function(suite4) {
                  suite4.pending = true;
                });
                hooks = [];
              } else {
                hook2.pending = false;
                var errForbid = createUnsupportedError$2("`this.skip` forbidden");
                self2.fail(hook2, errForbid);
                return fn(errForbid);
              }
            } else if (err) {
              self2.fail(hook2, err);
              if (self2._opts.failHookAffectedTests) {
                if (name === HOOK_TYPE_BEFORE_ALL) {
                  self2.failAffectedTests(self2.suite, err, hook2.title);
                } else if (name === HOOK_TYPE_BEFORE_EACH) {
                  if (self2.test && !self2.test.state) {
                    var testError = createHookSkipError(hook2.title, err);
                    self2.test.state = STATE_FAILED$2;
                    self2.failures++;
                    self2.emit(constants$g.EVENT_TEST_BEGIN, self2.test);
                    self2.emit(constants$g.EVENT_TEST_FAIL, self2.test, testError);
                    self2.emit(constants$g.EVENT_TEST_END, self2.test);
                  }
                  self2._failedBeforeEachHook = {
                    error: err,
                    title: hook2.title
                  };
                }
              }
              return fn(err);
            }
            self2.emit(constants$g.EVENT_HOOK_END, hook2);
            delete hook2.ctx.currentTest;
            setHookTitle(hook2);
            next(++i);
          });
          function setHookTitle(hook3) {
            hook3.originalTitle = hook3.originalTitle || hook3.title;
            if (hook3.ctx && hook3.ctx.currentTest) {
              hook3.title = `${hook3.originalTitle} for "${hook3.ctx.currentTest.title}"`;
            } else {
              var parentTitle;
              if (hook3.parent.title) {
                parentTitle = hook3.parent.title;
              } else {
                parentTitle = hook3.parent.root ? "{root}" : "";
              }
              hook3.title = `${hook3.originalTitle} in "${parentTitle}"`;
            }
          }
        }
        Runner.immediately(function() {
          next(0);
        });
      };
      Runner.prototype.hooks = function(name, suites, fn) {
        var self2 = this;
        var orig = this.suite;
        function next(suite3) {
          self2.suite = suite3;
          if (!suite3) {
            self2.suite = orig;
            return fn();
          }
          self2.hook(name, function(err) {
            if (err) {
              var errSuite = self2.suite;
              self2.suite = orig;
              return fn(err, errSuite);
            }
            next(suites.pop());
          });
        }
        next(suites.pop());
      };
      Runner.prototype.hookUp = function(name, fn) {
        var suites = [this.suite].concat(this.parents()).reverse();
        this.hooks(name, suites, fn);
      };
      Runner.prototype.hookDown = function(name, fn) {
        var suites = [this.suite].concat(this.parents());
        this.hooks(name, suites, fn);
      };
      Runner.prototype.parents = function() {
        var suite3 = this.suite;
        var suites = [];
        while (suite3.parent) {
          suite3 = suite3.parent;
          suites.push(suite3);
        }
        return suites;
      };
      Runner.prototype.runTest = function(fn) {
        if (this._opts.dryRun) return Runner.immediately(fn);
        var self2 = this;
        var test3 = this.test;
        if (!test3) {
          return;
        }
        if (this.asyncOnly) {
          test3.asyncOnly = true;
        }
        this._addEventListener(test3, "error", function(err) {
          self2.fail(test3, err);
        });
        if (this.allowUncaught) {
          test3.allowUncaught = true;
          return test3.run(fn);
        }
        try {
          test3.run(fn);
        } catch (err) {
          fn(err);
        }
      };
      Runner.prototype.runTests = function(suite3, fn) {
        var self2 = this;
        var tests = suite3.tests.slice();
        var test3;
        function hookErr(err, errSuite, after) {
          var orig = self2.suite;
          if (self2._opts.failHookAffectedTests && !after && self2._failedBeforeEachHook) {
            self2.failAffectedTests(
              suite3,
              self2._failedBeforeEachHook.error,
              self2._failedBeforeEachHook.title
            );
            delete self2._failedBeforeEachHook;
          }
          self2.suite = after ? errSuite.parent : errSuite;
          if (self2.suite) {
            self2.hookUp(HOOK_TYPE_AFTER_EACH, function(err2, errSuite2) {
              self2.suite = orig;
              if (err2) {
                return hookErr(err2, errSuite2, true);
              }
              fn(errSuite);
            });
          } else {
            self2.suite = orig;
            fn(errSuite);
          }
        }
        function next(err, errSuite) {
          if (self2.failures && suite3._bail) {
            tests = [];
          }
          if (self2._abort) {
            return fn();
          }
          if (err) {
            return hookErr(err, errSuite, true);
          }
          test3 = tests.shift();
          if (!test3) {
            return fn();
          }
          var match = self2._grep.test(test3.fullTitle());
          if (self2._invert) {
            match = !match;
          }
          if (!match) {
            if (self2._grep !== self2._defaultGrep) {
              Runner.immediately(next);
            } else {
              next();
            }
            return;
          }
          if (test3.isPending()) {
            if (self2.forbidPending) {
              self2.fail(test3, new Error("Pending test forbidden"), true);
            } else {
              test3.state = STATE_PENDING;
              self2.emit(constants$g.EVENT_TEST_PENDING, test3);
            }
            self2.emit(constants$g.EVENT_TEST_END, test3);
            return next();
          }
          self2.emit(constants$g.EVENT_TEST_BEGIN, self2.test = test3);
          self2.hookDown(HOOK_TYPE_BEFORE_EACH, function(err2, errSuite2) {
            if (test3.isPending()) {
              if (self2.forbidPending) {
                self2.fail(test3, new Error("Pending test forbidden"), true);
              } else {
                test3.state = STATE_PENDING;
                self2.emit(constants$g.EVENT_TEST_PENDING, test3);
              }
              self2.emit(constants$g.EVENT_TEST_END, test3);
              var origSuite = self2.suite;
              self2.suite = errSuite2 || self2.suite;
              return self2.hookUp(HOOK_TYPE_AFTER_EACH, function(e, eSuite) {
                self2.suite = origSuite;
                next(e, eSuite);
              });
            }
            if (err2) {
              return hookErr(err2, errSuite2, false);
            }
            self2.currentRunnable = self2.test;
            self2.runTest(function(err3) {
              test3 = self2.test;
              if (test3.pending) {
                if (self2.forbidPending) {
                  self2.fail(test3, new Error("Pending test forbidden"), true);
                } else {
                  test3.state = STATE_PENDING;
                  self2.emit(constants$g.EVENT_TEST_PENDING, test3);
                }
                self2.emit(constants$g.EVENT_TEST_END, test3);
                return self2.hookUp(HOOK_TYPE_AFTER_EACH, next);
              } else if (err3) {
                var retry = test3.currentRetry();
                if (retry < test3.retries()) {
                  var clonedTest = test3.clone();
                  clonedTest.currentRetry(retry + 1);
                  tests.unshift(clonedTest);
                  self2.emit(constants$g.EVENT_TEST_RETRY, test3, err3);
                  return self2.hookUp(HOOK_TYPE_AFTER_EACH, next);
                } else {
                  self2.fail(test3, err3);
                }
                self2.emit(constants$g.EVENT_TEST_END, test3);
                return self2.hookUp(HOOK_TYPE_AFTER_EACH, next);
              }
              test3.state = STATE_PASSED;
              self2.emit(constants$g.EVENT_TEST_PASS, test3);
              self2.emit(constants$g.EVENT_TEST_END, test3);
              self2.hookUp(HOOK_TYPE_AFTER_EACH, next);
            });
          });
        }
        this.next = next;
        this.hookErr = hookErr;
        next();
      };
      Runner.prototype.runSuite = function(suite3, fn) {
        var i = 0;
        var self2 = this;
        var total = this.grepTotal(suite3);
        debug("runSuite(): running %s", suite3.fullTitle());
        if (!total || self2.failures && suite3._bail) {
          debug("runSuite(): bailing");
          return fn();
        }
        this.emit(constants$g.EVENT_SUITE_BEGIN, this.suite = suite3);
        function next(errSuite) {
          if (errSuite) {
            if (errSuite === suite3) {
              return done2();
            }
            return done2(errSuite);
          }
          if (self2._abort) {
            return done2();
          }
          var curr = suite3.suites[i++];
          if (!curr) {
            return done2();
          }
          if (self2._grep !== self2._defaultGrep) {
            Runner.immediately(function() {
              self2.runSuite(curr, next);
            });
          } else {
            self2.runSuite(curr, next);
          }
        }
        function done2(errSuite) {
          self2.suite = suite3;
          self2.nextSuite = next;
          delete self2.test;
          self2.hook(HOOK_TYPE_AFTER_ALL, function() {
            self2.emit(constants$g.EVENT_SUITE_END, suite3);
            fn(errSuite);
          });
        }
        this.nextSuite = next;
        this.hook(HOOK_TYPE_BEFORE_ALL, function(err) {
          if (err) {
            return done2();
          }
          self2.runTests(suite3, next);
        });
      };
      Runner.prototype._uncaught = function(err) {
        if (!(this instanceof Runner)) {
          throw createFatalError(
            "Runner#uncaught() called with invalid context",
            this
          );
        }
        if (err instanceof PendingError) {
          debug("uncaught(): caught a PendingError");
          return;
        }
        if (this.allowUncaught && !utils.isBrowser()) {
          debug("uncaught(): bubbling exception due to --allow-uncaught");
          throw err;
        }
        if (this.state === constants$g.STATE_STOPPED) {
          debug("uncaught(): throwing after run has completed!");
          throw err;
        }
        if (err) {
          debug("uncaught(): got truthy exception %O", err);
        } else {
          debug("uncaught(): undefined/falsy exception");
          err = createInvalidExceptionError(
            "Caught falsy/undefined exception which would otherwise be uncaught. No stack trace found; try a debugger",
            err
          );
        }
        if (!isError(err)) {
          err = thrown2Error(err);
          debug('uncaught(): converted "error" %o to Error', err);
        }
        err.uncaught = true;
        var runnable2 = this.currentRunnable;
        if (!runnable2) {
          runnable2 = new Runnable("Uncaught error outside test suite");
          debug("uncaught(): no current Runnable; created a phony one");
          runnable2.parent = this.suite;
          if (err.file) {
            runnable2.file = err.file;
          }
          if (this.state === constants$g.STATE_RUNNING) {
            debug("uncaught(): failing gracefully");
            this.fail(runnable2, err);
          } else {
            debug("uncaught(): test run has not yet started; unrecoverable");
            this.emit(constants$g.EVENT_RUN_BEGIN);
            this.fail(runnable2, err);
            this.emit(constants$g.EVENT_RUN_END);
          }
          return;
        }
        runnable2.clearTimeout();
        if (runnable2.isFailed()) {
          debug("uncaught(): Runnable has already failed");
          return;
        } else if (runnable2.isPending()) {
          debug("uncaught(): pending Runnable wound up failing!");
          this.fail(runnable2, err, true);
          return;
        }
        if (runnable2.isPassed()) {
          debug("uncaught(): Runnable has already passed; bailing gracefully");
          this.fail(runnable2, err);
          this.abort();
        } else {
          debug("uncaught(): forcing Runnable to complete with Error");
          return runnable2.callback(err);
        }
      };
      Runner.prototype.run = function(fn, opts = {}) {
        var rootSuite = this.suite;
        var options = opts.options || {};
        debug("run(): got options: %O", options);
        fn = fn || function() {
        };
        const end = () => {
          if (!this.total && this._opts.failZero) this.failures = 1;
          debug("run(): root suite completed; emitting %s", constants$g.EVENT_RUN_END);
          this.emit(constants$g.EVENT_RUN_END);
        };
        const begin = () => {
          debug("run(): emitting %s", constants$g.EVENT_RUN_BEGIN);
          this.emit(constants$g.EVENT_RUN_BEGIN);
          debug("run(): emitted %s", constants$g.EVENT_RUN_BEGIN);
          this.runSuite(rootSuite, end);
        };
        const prepare = () => {
          debug("run(): starting");
          if (rootSuite.hasOnly()) {
            rootSuite.filterOnly();
            debug("run(): filtered exclusive Runnables");
          }
          this.state = constants$g.STATE_RUNNING;
          if (this._opts.delay) {
            this.emit(constants$g.EVENT_DELAY_END);
            debug('run(): "delay" ended');
          }
          return begin();
        };
        if (this._opts.cleanReferencesAfterRun) {
          this.on(constants$g.EVENT_SUITE_END, (suite3) => {
            suite3.cleanReferences();
          });
        }
        this.on(constants$g.EVENT_RUN_END, function() {
          this.state = constants$g.STATE_STOPPED;
          debug("run(): emitted %s", constants$g.EVENT_RUN_END);
          fn(this.failures);
        });
        this._removeEventListener(browser$1$1, "uncaughtException", this.uncaught);
        this._removeEventListener(browser$1$1, "unhandledRejection", this.unhandled);
        this._addEventListener(browser$1$1, "uncaughtException", this.uncaught);
        this._addEventListener(browser$1$1, "unhandledRejection", this.unhandled);
        if (this._opts.delay) {
          this.emit(constants$g.EVENT_DELAY_BEGIN, rootSuite);
          rootSuite.once(EVENT_ROOT_SUITE_RUN, prepare);
          debug("run(): waiting for green light due to --delay");
        } else {
          Runner.immediately(prepare);
        }
        return this;
      };
      Runner.prototype.linkPartialObjects = function() {
        return this;
      };
      Runner.prototype.runAsync = async function runAsync(opts = {}) {
        return new Promise((resolve2) => {
          this.run(resolve2, opts);
        });
      };
      Runner.prototype.abort = function() {
        debug("abort(): aborting");
        this._abort = true;
        return this;
      };
      Runner.prototype.isParallelMode = function isParallelMode() {
        return false;
      };
      Runner.prototype.workerReporter = function() {
        throw createUnsupportedError$2("workerReporter() not supported in serial mode");
      };
      function filterLeaks(ok, globals2) {
        return globals2.filter(function(key) {
          if (/^\d+/.test(key)) {
            return false;
          }
          if (global$1.navigator && /^getInterface/.test(key)) {
            return false;
          }
          if (global$1.navigator && /^\d+/.test(key)) {
            return false;
          }
          if (/^mocha-/.test(key)) {
            return false;
          }
          var matched = ok.filter(function(ok2) {
            if (~ok2.indexOf("*")) {
              return key.indexOf(ok2.split("*")[0]) === 0;
            }
            return key === ok2;
          });
          return !matched.length && (!global$1.navigator || key !== "onerror");
        });
      }
      function isError(err) {
        return err instanceof Error || err && typeof err.message === "string";
      }
      function thrown2Error(err) {
        return new Error(
          `the ${utils.canonicalType(err)} ${stringify(
            err
          )} was thrown, throw an Error :)`
        );
      }
      Runner.constants = constants$g;
      var runner = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Runner
      });
      const { constants: constants$f } = Runner;
      var EVENT_TEST_PASS$c = constants$f.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$c = constants$f.EVENT_TEST_FAIL;
      const isBrowser = utils.isBrowser();
      function getBrowserWindowSize() {
        if ("innerHeight" in global$1) {
          return [global$1.innerHeight, global$1.innerWidth];
        }
        return [640, 480];
      }
      var isatty = isBrowser || browser$1$1.stdout.isTTY && browser$1$1.stderr.isTTY;
      var consoleLog = console.log;
      class Base {
        /**
         * Constructs a new `Base` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          var failures = this.failures = [];
          if (!runner2) {
            throw new TypeError("Missing runner argument");
          }
          this.options = options || {};
          this.runner = runner2;
          this.stats = runner2.stats;
          var maxDiffSizeOpt = this.options.reporterOption && this.options.reporterOption.maxDiffSize;
          if (maxDiffSizeOpt !== void 0 && !isNaN(Number(maxDiffSizeOpt))) {
            Base.maxDiffSize = Number(maxDiffSizeOpt);
          }
          runner2.on(EVENT_TEST_PASS$c, function(test3) {
            if (test3.duration > test3.slow()) {
              test3.speed = "slow";
            } else if (test3.duration > test3.slow() / 2) {
              test3.speed = "medium";
            } else {
              test3.speed = "fast";
            }
          });
          runner2.on(EVENT_TEST_FAIL$c, function(test3, err) {
            if (Base.showDiff(err)) {
              stringifyDiffObjs(err);
            }
            if (test3.err && err instanceof Error) {
              test3.err.multiple = (test3.err.multiple || []).concat(err);
            } else {
              test3.err = err;
            }
            failures.push(test3);
          });
        }
        /**
         * Outputs common epilogue used by many of the bundled reporters.
         *
         * @public
         * @memberof Mocha.reporters
         */
        epilogue() {
          var stats = this.stats;
          var fmt;
          Base.consoleLog();
          fmt = Base.color("bright pass", " ") + Base.color("green", " %d passing") + Base.color("light", " (%s)");
          Base.consoleLog(fmt, stats.passes || 0, ms(stats.duration));
          if (stats.pending) {
            fmt = Base.color("pending", " ") + Base.color("pending", " %d pending");
            Base.consoleLog(fmt, stats.pending);
          }
          if (stats.failures) {
            fmt = Base.color("fail", "  %d failing");
            Base.consoleLog(fmt, stats.failures);
            Base.list(this.failures);
            Base.consoleLog();
          }
          Base.consoleLog();
        }
      }
      Base.consoleLog = consoleLog;
      Base.abstract = true;
      Base.useColors = !isBrowser && (supportsColor.stdout || browser$1$1.env.MOCHA_COLORS !== void 0);
      Base.inlineDiffs = false;
      Base.maxDiffSize = 8192;
      Base.colors = {
        pass: 90,
        fail: 31,
        "bright pass": 92,
        "bright fail": 91,
        "bright yellow": 93,
        pending: 36,
        suite: 0,
        "error title": 0,
        "error message": 31,
        "error stack": 90,
        checkmark: 32,
        fast: 90,
        medium: 33,
        slow: 31,
        green: 32,
        light: 90,
        "diff gutter": 90,
        "diff added": 32,
        "diff removed": 31,
        "diff added inline": "30;42",
        "diff removed inline": "30;41"
      };
      Base.symbols = {
        ok: utils.logSymbols.success,
        err: utils.logSymbols.error,
        dot: ".",
        comma: ",",
        bang: "!"
      };
      Base.color = function(type, str) {
        if (!Base.useColors) {
          return String(str);
        }
        return "\x1B[" + Base.colors[type] + "m" + str + "\x1B[0m";
      };
      Base.window = {
        width: 75
      };
      if (isatty) {
        if (isBrowser) {
          Base.window.width = getBrowserWindowSize()[1];
        } else {
          Base.window.width = browser$1$1.stdout.getWindowSize(1)[0];
        }
      }
      Base.cursor = {
        hide: function() {
          isatty && browser$1$1.stdout.write("\x1B[?25l");
        },
        show: function() {
          isatty && browser$1$1.stdout.write("\x1B[?25h");
        },
        deleteLine: function() {
          isatty && browser$1$1.stdout.write("\x1B[2K");
        },
        beginningOfLine: function() {
          isatty && browser$1$1.stdout.write("\x1B[0G");
        },
        CR: function() {
          if (isatty) {
            Base.cursor.deleteLine();
            Base.cursor.beginningOfLine();
          } else {
            browser$1$1.stdout.write("\r");
          }
        }
      };
      Base.showDiff = function(err) {
        return err && err.showDiff !== false && sameType(err.actual, err.expected) && err.expected !== void 0;
      };
      function estimateSize(val, maxDepth, seen) {
        if (maxDepth <= 0) return -1;
        seen = seen || /* @__PURE__ */ new Set();
        const type = typeof val;
        if (type === "string") return val.length;
        if (type === "number" || type === "boolean") return 8;
        if (val === null || val === void 0) return 4;
        if (type === "object") {
          if (seen.has(val)) return -1;
          seen.add(val);
          if (typeof Buffer2 !== "undefined" && Buffer2.isBuffer(val)) {
            return val.length > 1e4 ? -1 : val.length * 2;
          }
          let size = 2;
          try {
            const keys2 = Object.keys(val);
            if (keys2.length > 1e3) return -1;
            for (const key of keys2) {
              const childSize = estimateSize(val[key], maxDepth - 1, seen);
              if (childSize === -1) return -1;
              size += key.length + childSize + 4;
              if (size > 1e5) return -1;
            }
          } catch {
            return -1;
          }
          seen.delete(val);
          return size;
        }
        return 50;
      }
      function stringifyDiffObjs(err) {
        if (!utils.isString(err.actual) || !utils.isString(err.expected)) {
          const maxSafeSize = Base.maxDiffSize || 8192;
          const actualSize = estimateSize(err.actual, 10);
          const expectedSize = estimateSize(err.expected, 10);
          if (actualSize === -1 || expectedSize === -1 || actualSize > maxSafeSize || expectedSize > maxSafeSize) {
            err.actual = "[object too large to diff]";
            err.expected = "[object too large to diff]";
            return;
          }
          err.actual = utils.stringify(err.actual);
          err.expected = utils.stringify(err.expected);
        }
      }
      Base.generateDiff = function(actual, expected) {
        try {
          var maxLen = Base.maxDiffSize;
          var skipped = 0;
          if (maxLen > 0) {
            skipped = Math.max(actual.length - maxLen, expected.length - maxLen);
            actual = actual.slice(0, maxLen);
            expected = expected.slice(0, maxLen);
          }
          let result = Base.inlineDiffs ? inlineDiff(actual, expected) : unifiedDiff(actual, expected);
          if (skipped > 0) {
            result = `${result}
      [mocha] output truncated to ${maxLen} characters, see "maxDiffSize" reporter-option
`;
          }
          return result;
        } catch {
          var msg = "\n      " + Base.color("diff added", "+ expected") + " " + Base.color("diff removed", "- actual:  failed to generate Mocha diff") + "\n";
          return msg;
        }
      };
      var getFullErrorStack = function(err, seen) {
        if (seen && seen.has(err)) {
          return { message: "", msg: "<circular>", stack: "" };
        }
        var message;
        var usedInspect = false;
        if (typeof err.inspect === "function") {
          message = err.inspect() + "";
          usedInspect = true;
        } else if (err.message && typeof err.message.toString === "function") {
          message = err.message + "";
        } else {
          message = "";
        }
        var rawStack = err.stack || message;
        var lines = rawStack.split("\n");
        var lastLine = lines.length - 1;
        while (lastLine >= 0 && lines[lastLine] === "") {
          lastLine--;
        }
        var frameStart = lastLine + 1;
        for (var i = lastLine; i >= 0; i--) {
          if (/^\s+at\s/.test(lines[i])) {
            frameStart = i;
          } else {
            break;
          }
        }
        var msg;
        var stack;
        var splitSucceeded = false;
        if (frameStart <= lastLine) {
          stack = lines.slice(frameStart, lastLine + 1).join("\n");
          msg = usedInspect || frameStart === 0 ? message : lines.slice(0, frameStart).join("\n");
          splitSucceeded = true;
        } else {
          var index = message ? rawStack.indexOf(message) : -1;
          if (index === -1) {
            msg = message;
            stack = rawStack;
          } else {
            index += message.length;
            msg = rawStack.slice(0, index);
            stack = rawStack.slice(index + 1);
            splitSucceeded = true;
          }
        }
        if (splitSucceeded && err.cause) {
          seen = seen || /* @__PURE__ */ new Set();
          seen.add(err);
          const causeStack = getFullErrorStack(err.cause, seen);
          stack += "\n   Caused by: " + causeStack.msg + (causeStack.stack ? "\n" + causeStack.stack : "");
        }
        return {
          message,
          msg,
          stack
        };
      };
      Base.list = function(failures) {
        var multipleErr, multipleTest;
        Base.consoleLog();
        failures.forEach(function(test3, i) {
          var fmt = Base.color("error title", "  %s) %s:\n") + Base.color("error message", "     %s") + Base.color("error stack", "\n%s\n");
          var err;
          if (test3.err && test3.err.multiple) {
            if (multipleTest !== test3) {
              multipleTest = test3;
              multipleErr = [test3.err].concat(test3.err.multiple);
            }
            err = multipleErr.shift();
          } else {
            err = test3.err;
          }
          var { message, msg, stack } = getFullErrorStack(err);
          if (err.uncaught) {
            msg = "Uncaught " + msg;
          }
          if (!Base.hideDiff && Base.showDiff(err)) {
            stringifyDiffObjs(err);
            fmt = Base.color("error title", "  %s) %s:\n%s") + Base.color("error stack", "\n%s\n");
            var match = message.match(/^([^:]+): expected/);
            msg = "\n      " + Base.color("error message", match ? match[1] : msg);
            msg += Base.generateDiff(err.actual, err.expected);
          }
          stack = stack.replace(/^/gm, "  ");
          var testTitle = "";
          test3.titlePath().forEach(function(str, index) {
            if (index !== 0) {
              testTitle += "\n     ";
            }
            for (var i2 = 0; i2 < index; i2++) {
              testTitle += "  ";
            }
            testTitle += str;
          });
          Base.consoleLog(fmt, i + 1, testTitle, msg, stack);
        });
      };
      function pad(str, len) {
        str = String(str);
        return Array(len - str.length + 1).join(" ") + str;
      }
      function inlineDiff(actual, expected) {
        var msg = errorDiff(actual, expected);
        var lines = msg.split("\n");
        if (lines.length > 4) {
          var width = String(lines.length).length;
          msg = lines.map(function(str, i) {
            return pad(i + 1, width) + " | " + str;
          }).join("\n");
        }
        msg = "\n" + Base.color("diff removed inline", "actual") + " " + Base.color("diff added inline", "expected") + "\n\n" + msg + "\n";
        msg = msg.replace(/^/gm, "      ");
        return msg;
      }
      function unifiedDiff(actual, expected) {
        var indent2 = "      ";
        function cleanUp(line) {
          if (line[0] === "+") {
            return indent2 + colorLines("diff added", line);
          }
          if (line[0] === "-") {
            return indent2 + colorLines("diff removed", line);
          }
          if (line.match(/@@/)) {
            return "--";
          }
          if (line.match(/\\ No newline/)) {
            return null;
          }
          return indent2 + line;
        }
        function notBlank(line) {
          return typeof line !== "undefined" && line !== null;
        }
        var msg = createPatch("string", actual, expected);
        var lines = msg.split("\n").splice(5);
        return "\n      " + colorLines("diff added", "+ expected") + " " + colorLines("diff removed", "- actual") + "\n\n" + lines.map(cleanUp).filter(notBlank).join("\n");
      }
      function errorDiff(actual, expected) {
        return diffWordsWithSpace(actual, expected).map(function(str) {
          if (str.added) {
            return colorLines("diff added inline", str.value);
          }
          if (str.removed) {
            return colorLines("diff removed inline", str.value);
          }
          return str.value;
        }).join("");
      }
      function colorLines(name, str) {
        return str.split("\n").map(function(str2) {
          return Base.color(name, str2);
        }).join("\n");
      }
      var objToString = Object.prototype.toString;
      function sameType(a, b) {
        return objToString.call(a) === objToString.call(b);
      }
      var base = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Base
      });
      var require$$0 = /* @__PURE__ */ getAugmentedNamespace(base);
      var { constants: constants$e } = Runner;
      var EVENT_TEST_PASS$b = constants$e.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$b = constants$e.EVENT_TEST_FAIL;
      var EVENT_RUN_BEGIN$9 = constants$e.EVENT_RUN_BEGIN;
      var EVENT_TEST_PENDING$8 = constants$e.EVENT_TEST_PENDING;
      var EVENT_RUN_END$d = constants$e.EVENT_RUN_END;
      class Dot extends Base {
        /**
         * Constructs a new `Dot` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var width = Base.window.width * 0.75 | 0;
          var n = -1;
          runner2.on(EVENT_RUN_BEGIN$9, function() {
            browser$1$1.stdout.write("\n");
          });
          runner2.on(EVENT_TEST_PENDING$8, function() {
            if (++n % width === 0) {
              browser$1$1.stdout.write("\n  ");
            }
            browser$1$1.stdout.write(Base.color("pending", Base.symbols.comma));
          });
          runner2.on(EVENT_TEST_PASS$b, function(test3) {
            if (++n % width === 0) {
              browser$1$1.stdout.write("\n  ");
            }
            if (test3.speed === "slow") {
              browser$1$1.stdout.write(Base.color("bright yellow", Base.symbols.dot));
            } else {
              browser$1$1.stdout.write(Base.color(test3.speed, Base.symbols.dot));
            }
          });
          runner2.on(EVENT_TEST_FAIL$b, function() {
            if (++n % width === 0) {
              browser$1$1.stdout.write("\n  ");
            }
            browser$1$1.stdout.write(Base.color("fail", Base.symbols.bang));
          });
          runner2.once(EVENT_RUN_END$d, function() {
            browser$1$1.stdout.write("\n");
            self2.epilogue();
          });
        }
      }
      __publicField(Dot, "description", "dot matrix representation");
      var dot = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Dot
      });
      var require$$1 = /* @__PURE__ */ getAugmentedNamespace(dot);
      var constants$d = Runner.constants;
      var EVENT_TEST_PASS$a = constants$d.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$a = constants$d.EVENT_TEST_FAIL;
      var EVENT_SUITE_BEGIN$4 = constants$d.EVENT_SUITE_BEGIN;
      var EVENT_SUITE_END$3 = constants$d.EVENT_SUITE_END;
      class Doc extends Base {
        /**
         * Constructs a new `Doc` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var indents = 2;
          function indent2() {
            return Array(indents).join("  ");
          }
          runner2.on(EVENT_SUITE_BEGIN$4, function(suite3) {
            if (suite3.root) {
              return;
            }
            ++indents;
            Base.consoleLog('%s<section class="suite">', indent2());
            ++indents;
            Base.consoleLog("%s<h1>%s</h1>", indent2(), utils.escape(suite3.title));
            Base.consoleLog("%s<dl>", indent2());
          });
          runner2.on(EVENT_SUITE_END$3, function(suite3) {
            if (suite3.root) {
              return;
            }
            Base.consoleLog("%s</dl>", indent2());
            --indents;
            Base.consoleLog("%s</section>", indent2());
            --indents;
          });
          runner2.on(EVENT_TEST_PASS$a, function(test3) {
            Base.consoleLog("%s  <dt>%s</dt>", indent2(), utils.escape(test3.title));
            Base.consoleLog("%s  <dt>%s</dt>", indent2(), utils.escape(test3.file));
            var code2 = utils.escape(utils.clean(test3.body));
            Base.consoleLog(
              "%s  <dd><pre><code>%s</code></pre></dd>",
              indent2(),
              code2
            );
          });
          runner2.on(EVENT_TEST_FAIL$a, function(test3, err) {
            Base.consoleLog(
              '%s  <dt class="error">%s</dt>',
              indent2(),
              utils.escape(test3.title)
            );
            Base.consoleLog(
              '%s  <dt class="error">%s</dt>',
              indent2(),
              utils.escape(test3.file)
            );
            var code2 = utils.escape(utils.clean(test3.body));
            Base.consoleLog(
              '%s  <dd class="error"><pre><code>%s</code></pre></dd>',
              indent2(),
              code2
            );
            Base.consoleLog(
              '%s  <dd class="error">%s</dd>',
              indent2(),
              utils.escape(err)
            );
          });
        }
      }
      __publicField(Doc, "description", "HTML documentation");
      var doc = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Doc
      });
      var require$$2 = /* @__PURE__ */ getAugmentedNamespace(doc);
      var constants$c = Runner.constants;
      var EVENT_TEST_PASS$9 = constants$c.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$9 = constants$c.EVENT_TEST_FAIL;
      var EVENT_RUN_BEGIN$8 = constants$c.EVENT_RUN_BEGIN;
      var EVENT_RUN_END$c = constants$c.EVENT_RUN_END;
      var EVENT_TEST_PENDING$7 = constants$c.EVENT_TEST_PENDING;
      var EVENT_TEST_END$4 = constants$c.EVENT_TEST_END;
      var sprintf = util.format;
      class TAP extends Base {
        /**
         * Constructs a new `TAP` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var n = 1;
          var tapVersion = "12";
          if (options && options.reporterOptions) {
            if (options.reporterOptions.tapVersion) {
              tapVersion = options.reporterOptions.tapVersion.toString();
            }
          }
          this._producer = createProducer(tapVersion);
          runner2.once(EVENT_RUN_BEGIN$8, function() {
            self2._producer.writeVersion();
          });
          runner2.on(EVENT_TEST_END$4, function() {
            ++n;
          });
          runner2.on(EVENT_TEST_PENDING$7, function(test3) {
            self2._producer.writePending(n, test3);
          });
          runner2.on(EVENT_TEST_PASS$9, function(test3) {
            self2._producer.writePass(n, test3);
          });
          runner2.on(EVENT_TEST_FAIL$9, function(test3, err) {
            self2._producer.writeFail(n, test3, err);
          });
          runner2.once(EVENT_RUN_END$c, function() {
            self2._producer.writeEpilogue(runner2.stats);
          });
        }
      }
      __publicField(TAP, "description", "TAP-compatible output");
      function title(test3) {
        return test3.fullTitle().replace(/#/g, "");
      }
      function println() {
        var vargs = Array.from(arguments);
        vargs[0] += "\n";
        browser$1$1.stdout.write(sprintf.apply(null, vargs));
      }
      function createProducer(tapVersion) {
        var producers = {
          12: new TAP12Producer(),
          13: new TAP13Producer()
        };
        var producer = producers[tapVersion];
        if (!producer) {
          throw new Error(
            "invalid or unsupported TAP version: " + JSON.stringify(tapVersion)
          );
        }
        return producer;
      }
      class TAPProducer {
        /**
         * Writes the TAP version to reporter output stream.
         *
         * @abstract
         */
        writeVersion() {
        }
        /**
         * Writes the plan to reporter output stream.
         *
         * @abstract
         * @param {number} ntests - Number of tests that are planned to run.
         */
        writePlan(ntests) {
          println("%d..%d", 1, ntests);
        }
        /**
         * Writes that test passed to reporter output stream.
         *
         * @abstract
         * @param {number} n - Index of test that passed.
         * @param {Test} test - Instance containing test information.
         */
        writePass(n, test3) {
          println("ok %d %s", n, title(test3));
        }
        /**
         * Writes that test was skipped to reporter output stream.
         *
         * @abstract
         * @param {number} n - Index of test that was skipped.
         * @param {Test} test - Instance containing test information.
         */
        writePending(n, test3) {
          println("ok %d %s # SKIP -", n, title(test3));
        }
        /**
         * Writes that test failed to reporter output stream.
         *
         * @abstract
         * @param {number} n - Index of test that failed.
         * @param {Test} test - Instance containing test information.
         */
        writeFail(n, test3) {
          println("not ok %d %s", n, title(test3));
        }
        /**
         * Writes the summary epilogue to reporter output stream.
         *
         * @abstract
         * @param {Object} stats - Object containing run statistics.
         */
        writeEpilogue(stats) {
          println("# tests " + (stats.passes + stats.failures));
          println("# pass " + stats.passes);
          println("# fail " + stats.failures);
          this.writePlan(stats.passes + stats.failures + stats.pending);
        }
      }
      class TAP12Producer extends TAPProducer {
        /**
         * Writes that test failed to reporter output stream, with error formatting.
         * @override
         */
        writeFail(n, test3, err) {
          super.writeFail(n, test3, err);
          if (err.message) {
            println(err.message.replace(/^/gm, "  "));
          }
          if (err.stack) {
            println(err.stack.replace(/^/gm, "  "));
          }
        }
      }
      class TAP13Producer extends TAPProducer {
        /**
         * Writes the TAP version to reporter output stream.
         * @override
         */
        writeVersion() {
          println("TAP version 13");
        }
        /**
         * Writes that test failed to reporter output stream, with error formatting.
         * @override
         */
        writeFail(n, test3, err) {
          super.writeFail(n, test3, err);
          var emitYamlBlock = err.message != null || err.stack != null;
          if (emitYamlBlock) {
            println(indent(1) + "---");
            if (err.message) {
              println(indent(2) + "message: |-");
              println(err.message.replace(/^/gm, indent(3)));
            }
            if (err.stack) {
              println(indent(2) + "stack: |-");
              println(err.stack.replace(/^/gm, indent(3)));
            }
            println(indent(1) + "...");
          }
        }
      }
      function indent(level) {
        return Array(level + 1).join("  ");
      }
      var tap = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        TAP
      });
      var require$$3 = /* @__PURE__ */ getAugmentedNamespace(tap);
      var fs = {};
      const createUnsupportedError$1 = createUnsupportedError$2;
      var constants$b = Runner.constants;
      var EVENT_TEST_PASS$8 = constants$b.EVENT_TEST_PASS;
      var EVENT_TEST_PENDING$6 = constants$b.EVENT_TEST_PENDING;
      var EVENT_TEST_FAIL$8 = constants$b.EVENT_TEST_FAIL;
      var EVENT_TEST_END$3 = constants$b.EVENT_TEST_END;
      var EVENT_RUN_END$b = constants$b.EVENT_RUN_END;
      class JSONReporter extends Base {
        /**
         * Constructs a new `JSON` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options = {}) {
          super(runner2, options);
          var self2 = this;
          var tests = [];
          var pending = [];
          var failures = [];
          var passes = [];
          var output;
          if (options.reporterOption && options.reporterOption.output) {
            if (utils.isBrowser()) {
              throw createUnsupportedError$1("file output not supported in browser");
            }
            output = options.reporterOption.output;
          }
          runner2.on(EVENT_TEST_END$3, function(test3) {
            tests.push(test3);
          });
          runner2.on(EVENT_TEST_PASS$8, function(test3) {
            passes.push(test3);
          });
          runner2.on(EVENT_TEST_FAIL$8, function(test3) {
            failures.push(test3);
          });
          runner2.on(EVENT_TEST_PENDING$6, function(test3) {
            pending.push(test3);
          });
          runner2.once(EVENT_RUN_END$b, function() {
            var obj = {
              stats: self2.stats,
              tests: tests.map(clean$1),
              pending: pending.map(clean$1),
              failures: failures.map(clean$1),
              passes: passes.map(clean$1)
            };
            runner2.testResults = obj;
            var json2 = JSON.stringify(obj, null, 2);
            if (output) {
              try {
                fs.mkdirSync(path.dirname(output), { recursive: true });
                fs.writeFileSync(output, json2);
              } catch (err) {
                console.error(
                  `${Base.symbols.err} [mocha] writing output to "${output}" failed: ${err.message}
`
                );
                browser$1$1.stdout.write(json2);
              }
            } else {
              browser$1$1.stdout.write(json2);
            }
          });
        }
      }
      __publicField(JSONReporter, "description", "single JSON object");
      function clean$1(test3) {
        var err = test3.err || {};
        if (err instanceof Error) {
          err = errorJSON(err);
        }
        return {
          title: test3.title,
          fullTitle: test3.fullTitle(),
          file: test3.file,
          duration: test3.duration,
          currentRetry: test3.currentRetry(),
          speed: test3.speed,
          err: cleanCycles(err)
        };
      }
      function cleanCycles(obj) {
        var cache = [];
        return JSON.parse(
          JSON.stringify(obj, function(key, value) {
            if (typeof value === "object" && value !== null) {
              if (cache.indexOf(value) !== -1) {
                return "" + value;
              }
              cache.push(value);
            }
            return value;
          })
        );
      }
      function errorJSON(err) {
        var res = {};
        Object.getOwnPropertyNames(err).forEach(function(key) {
          res[key] = err[key];
        }, err);
        return res;
      }
      var json = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        JSONReporter
      });
      var require$$4$1 = /* @__PURE__ */ getAugmentedNamespace(json);
      var constants$a = Runner.constants;
      var EVENT_TEST_PASS$7 = constants$a.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$7 = constants$a.EVENT_TEST_FAIL;
      var EVENT_SUITE_BEGIN$3 = constants$a.EVENT_SUITE_BEGIN;
      var EVENT_SUITE_END$2 = constants$a.EVENT_SUITE_END;
      var EVENT_TEST_PENDING$5 = constants$a.EVENT_TEST_PENDING;
      var escape$1 = utils.escape;
      var Date$3 = global$1.Date;
      var statsTemplate = '<ul id="mocha-stats"><li class="result"></li><li class="progress-contain"><progress class="progress-element" max="100" value="0"></progress><svg class="progress-ring"><circle class="ring-flatlight" stroke-dasharray="100%,0%"/><circle class="ring-highlight" stroke-dasharray="0%,100%"/></svg><div class="progress-text">0%</div></li><li class="passes"><a href="javascript:void(0);">passes:</a> <em>0</em></li><li class="failures"><a href="javascript:void(0);">failures:</a> <em>0</em></li><li class="duration">duration: <em>0</em>s</li></ul>';
      var playIcon = "&#x2023;";
      class HTML extends Base {
        /**
         * Constructs a new `HTML` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var stats = this.stats;
          var stat = fragment(statsTemplate);
          var items = stat.getElementsByTagName("li");
          const resultIndex = 0;
          const progressIndex = 1;
          const passesIndex = 2;
          const failuresIndex = 3;
          const durationIndex = 4;
          var resultIndicator = items[resultIndex];
          const passesStat = items[passesIndex];
          const passesCount = passesStat.getElementsByTagName("em")[0];
          const passesLink = passesStat.getElementsByTagName("a")[0];
          const failuresStat = items[failuresIndex];
          const failuresCount = failuresStat.getElementsByTagName("em")[0];
          const failuresLink = failuresStat.getElementsByTagName("a")[0];
          var duration = items[durationIndex].getElementsByTagName("em")[0];
          var report = fragment('<ul id="mocha-report"></ul>');
          var stack = [report];
          var progressText = items[progressIndex].getElementsByTagName("div")[0];
          var progressBar = items[progressIndex].getElementsByTagName("progress")[0];
          var progressRing = [
            items[progressIndex].getElementsByClassName("ring-flatlight")[0],
            items[progressIndex].getElementsByClassName("ring-highlight")[0]
          ];
          var root = document.getElementById("mocha");
          if (!root) {
            return error("#mocha div missing, add it to your document");
          }
          on(passesLink, "click", function(evt) {
            evt.preventDefault();
            unhide();
            var name = /pass/.test(report.className) ? "" : " pass";
            report.className = report.className.replace(/fail|pass/g, "") + name;
            if (report.className.trim()) {
              hideSuitesWithout("test pass");
            }
          });
          on(failuresLink, "click", function(evt) {
            evt.preventDefault();
            unhide();
            var name = /fail/.test(report.className) ? "" : " fail";
            report.className = report.className.replace(/fail|pass/g, "") + name;
            if (report.className.trim()) {
              hideSuitesWithout("test fail");
            }
          });
          root.appendChild(stat);
          root.appendChild(report);
          runner2.on(EVENT_SUITE_BEGIN$3, function(suite3) {
            if (suite3.root) {
              return;
            }
            var url = self2.suiteURL(suite3);
            var el = fragment(
              '<li class="suite"><h1><a href="%s">%s</a></h1></li>',
              url,
              escape$1(suite3.title)
            );
            stack[0].appendChild(el);
            stack.unshift(document.createElement("ul"));
            el.appendChild(stack[0]);
          });
          runner2.on(EVENT_SUITE_END$2, function(suite3) {
            if (suite3.root) {
              if (stats.failures === 0) {
                text(resultIndicator, "\u2713");
                stat.className += " pass";
              }
              updateStats();
              return;
            }
            stack.shift();
          });
          runner2.on(EVENT_TEST_PASS$7, function(test3) {
            var url = self2.testURL(test3);
            var markup = '<li class="test pass %e"><h2>%e<span class="duration">%ems</span> <a href="%s" class="replay">' + playIcon + "</a></h2></li>";
            var el = fragment(markup, test3.speed, test3.title, test3.duration, url);
            self2.addCodeToggle(el, test3.body);
            appendToStack(el);
            updateStats();
          });
          runner2.on(EVENT_TEST_FAIL$7, function(test3) {
            text(resultIndicator, "\u2716");
            stat.className += " fail";
            var el = fragment(
              '<li class="test fail"><h2>%e <a href="%e" class="replay">' + playIcon + "</a></h2></li>",
              test3.title,
              self2.testURL(test3)
            );
            var stackString;
            var message = test3.err.toString();
            if (message === "[object Error]") {
              message = test3.err.message;
            }
            if (test3.err.stack) {
              var indexOfMessage = test3.err.stack.indexOf(test3.err.message);
              if (indexOfMessage === -1) {
                stackString = test3.err.stack;
              } else {
                stackString = test3.err.stack.slice(
                  test3.err.message.length + indexOfMessage
                );
              }
            } else if (test3.err.sourceURL && test3.err.line !== void 0) {
              stackString = "\n(" + test3.err.sourceURL + ":" + test3.err.line + ")";
            }
            stackString = stackString || "";
            if (test3.err.htmlMessage && stackString) {
              el.appendChild(
                fragment(
                  '<div class="html-error">%s\n<pre class="error">%e</pre></div>',
                  test3.err.htmlMessage,
                  stackString
                )
              );
            } else if (test3.err.htmlMessage) {
              el.appendChild(
                fragment('<div class="html-error">%s</div>', test3.err.htmlMessage)
              );
            } else {
              el.appendChild(
                fragment('<pre class="error">%e%e</pre>', message, stackString)
              );
            }
            self2.addCodeToggle(el, test3.body);
            appendToStack(el);
            updateStats();
          });
          runner2.on(EVENT_TEST_PENDING$5, function(test3) {
            var el = fragment(
              '<li class="test pass pending"><h2>%e</h2></li>',
              test3.title
            );
            appendToStack(el);
            updateStats();
          });
          function appendToStack(el) {
            if (stack[0]) {
              stack[0].appendChild(el);
            }
          }
          function updateStats() {
            var percent = stats.tests / runner2.total * 100 | 0;
            progressBar.value = percent;
            if (progressText) {
              var decimalPlaces = Math.ceil(Math.log10(runner2.total / 100));
              text(
                progressText,
                percent.toFixed(Math.min(Math.max(decimalPlaces, 0), 100)) + "%"
              );
            }
            if (progressRing) {
              var radius = parseFloat(
                getComputedStyle(progressRing[0]).getPropertyValue("r")
              );
              var wholeArc = Math.PI * 2 * radius;
              var highlightArc = percent * (wholeArc / 100);
              progressRing[0].style["stroke-dasharray"] = `0,${highlightArc}px,${wholeArc}px`;
              progressRing[1].style["stroke-dasharray"] = `${highlightArc}px,${wholeArc}px`;
            }
            var ms2 = new Date$3() - stats.start;
            text(passesCount, stats.passes);
            text(failuresCount, stats.failures);
            text(duration, (ms2 / 1e3).toFixed(2));
          }
        }
        /**
         * Provide suite URL.
         *
         * @param {Object} [suite]
         */
        suiteURL(suite3) {
          return makeUrl("^" + escapeRegExp(suite3.fullTitle()) + " ");
        }
        /**
         * Provide test URL.
         *
         * @param {Object} [test]
         */
        testURL(test3) {
          return makeUrl("^" + escapeRegExp(test3.fullTitle()) + "$");
        }
        /**
         * Adds code toggle functionality for the provided test's list element.
         *
         * @param {HTMLLIElement} el
         * @param {string} contents
         */
        addCodeToggle(el, contents) {
          var h2 = el.getElementsByTagName("h2")[0];
          on(h2, "click", function() {
            pre.style.display = pre.style.display === "none" ? "block" : "none";
          });
          var pre = fragment("<pre><code>%e</code></pre>", utils.clean(contents));
          el.appendChild(pre);
          pre.style.display = "none";
        }
      }
      __publicField(HTML, "browserOnly", true);
      function makeUrl(s) {
        var search = window.location.search;
        if (search) {
          search = search.replace(/[?&](?:f?grep|invert)=[^&\s]*/g, "").replace(/^&/, "?");
        }
        return window.location.pathname + (search ? search + "&" : "?") + "grep=" + encodeURIComponent(s);
      }
      function error(msg) {
        document.body.appendChild(fragment('<div id="mocha-error">%s</div>', msg));
      }
      function fragment(html2) {
        var args = arguments;
        var div = document.createElement("div");
        var i = 1;
        div.innerHTML = html2.replace(/%([se])/g, function(_, type) {
          switch (type) {
            case "s":
              return String(args[i++]);
            case "e":
              return escape$1(args[i++]);
          }
        });
        return div.firstChild;
      }
      function hideSuitesWithout(classname) {
        var suites = document.getElementsByClassName("suite");
        for (var i = 0; i < suites.length; i++) {
          var els = suites[i].getElementsByClassName(classname);
          if (!els.length) {
            suites[i].className += " hidden";
          }
        }
      }
      function unhide() {
        var els = document.getElementsByClassName("suite hidden");
        while (els.length > 0) {
          els[0].className = els[0].className.replace("suite hidden", "suite");
        }
      }
      function text(el, contents) {
        if (el.textContent) {
          el.textContent = contents;
        } else {
          el.innerText = contents;
        }
      }
      function on(el, event2, fn) {
        if (el.addEventListener) {
          el.addEventListener(event2, fn, false);
        } else {
          el.attachEvent("on" + event2, fn);
        }
      }
      var html = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        HTML
      });
      var require$$5$1 = /* @__PURE__ */ getAugmentedNamespace(html);
      var { constants: constants$9 } = Runner;
      var EVENT_RUN_BEGIN$7 = constants$9.EVENT_RUN_BEGIN;
      var EVENT_RUN_END$a = constants$9.EVENT_RUN_END;
      var EVENT_TEST_BEGIN = constants$9.EVENT_TEST_BEGIN;
      var EVENT_TEST_FAIL$6 = constants$9.EVENT_TEST_FAIL;
      var EVENT_TEST_PASS$6 = constants$9.EVENT_TEST_PASS;
      var EVENT_TEST_PENDING$4 = constants$9.EVENT_TEST_PENDING;
      var color$3 = Base.color;
      var cursor$2 = Base.cursor;
      class List extends Base {
        /**
         * Constructs a new `List` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var n = 0;
          runner2.on(EVENT_RUN_BEGIN$7, function() {
            Base.consoleLog();
          });
          runner2.on(EVENT_TEST_BEGIN, function(test3) {
            browser$1$1.stdout.write(color$3("pass", "    " + test3.fullTitle() + ": "));
          });
          runner2.on(EVENT_TEST_PENDING$4, function(test3) {
            var fmt = color$3("checkmark", "  -") + color$3("pending", " %s");
            Base.consoleLog(fmt, test3.fullTitle());
          });
          runner2.on(EVENT_TEST_PASS$6, function(test3) {
            var fmt = color$3("checkmark", "  " + Base.symbols.ok) + color$3("pass", " %s: ") + color$3(test3.speed, "%dms");
            cursor$2.CR();
            Base.consoleLog(fmt, test3.fullTitle(), test3.duration);
          });
          runner2.on(EVENT_TEST_FAIL$6, function(test3) {
            cursor$2.CR();
            Base.consoleLog(color$3("fail", "  %d) %s"), ++n, test3.fullTitle());
          });
          runner2.once(EVENT_RUN_END$a, (...args) => this.epilogue(...args));
        }
      }
      __publicField(List, "description", 'like "spec" reporter but flat');
      var list = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        List
      });
      var require$$6 = /* @__PURE__ */ getAugmentedNamespace(list);
      var { constants: constants$8 } = Runner;
      var EVENT_RUN_END$9 = constants$8.EVENT_RUN_END;
      var EVENT_RUN_BEGIN$6 = constants$8.EVENT_RUN_BEGIN;
      class Min extends Base {
        /**
         * Constructs a new `Min` reporter instance.
         *
         * @description
         * This minimal test reporter is best used with '--watch'.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          runner2.on(EVENT_RUN_BEGIN$6, function() {
            browser$1$1.stdout.write("\x1B[2J");
            browser$1$1.stdout.write("\x1B[1;3H");
          });
          runner2.once(EVENT_RUN_END$9, (...args) => this.epilogue(...args));
        }
      }
      __publicField(Min, "description", "essentially just a summary");
      var min = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Min
      });
      var require$$7$1 = /* @__PURE__ */ getAugmentedNamespace(min);
      var constants$7 = Runner.constants;
      var EVENT_RUN_BEGIN$5 = constants$7.EVENT_RUN_BEGIN;
      var EVENT_RUN_END$8 = constants$7.EVENT_RUN_END;
      var EVENT_SUITE_BEGIN$2 = constants$7.EVENT_SUITE_BEGIN;
      var EVENT_SUITE_END$1 = constants$7.EVENT_SUITE_END;
      var EVENT_TEST_FAIL$5 = constants$7.EVENT_TEST_FAIL;
      var EVENT_TEST_PASS$5 = constants$7.EVENT_TEST_PASS;
      var EVENT_TEST_PENDING$3 = constants$7.EVENT_TEST_PENDING;
      var color$2 = Base.color;
      class Spec extends Base {
        /**
         * Constructs a new `Spec` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var indents = 0;
          var n = 0;
          function indent2() {
            return Array(indents).join("  ");
          }
          runner2.on(EVENT_RUN_BEGIN$5, function() {
            Base.consoleLog();
          });
          runner2.on(EVENT_SUITE_BEGIN$2, function(suite3) {
            ++indents;
            Base.consoleLog(color$2("suite", "%s%s"), indent2(), suite3.title);
          });
          runner2.on(EVENT_SUITE_END$1, function() {
            --indents;
            if (indents === 1) {
              Base.consoleLog();
            }
          });
          runner2.on(EVENT_TEST_PENDING$3, function(test3) {
            var fmt = indent2() + color$2("pending", "  - %s");
            Base.consoleLog(fmt, test3.title);
          });
          runner2.on(EVENT_TEST_PASS$5, function(test3) {
            var fmt;
            if (test3.speed === "fast") {
              fmt = indent2() + color$2("checkmark", "  " + Base.symbols.ok) + color$2("pass", " %s");
              Base.consoleLog(fmt, test3.title);
            } else {
              fmt = indent2() + color$2("checkmark", "  " + Base.symbols.ok) + color$2("pass", " %s") + color$2(test3.speed, " (%dms)");
              Base.consoleLog(fmt, test3.title, test3.duration);
            }
          });
          runner2.on(EVENT_TEST_FAIL$5, function(test3) {
            Base.consoleLog(indent2() + color$2("fail", "  %d) %s"), ++n, test3.title);
          });
          runner2.once(EVENT_RUN_END$8, (...args) => this.epilogue(...args));
        }
      }
      __publicField(Spec, "description", "hierarchical & verbose [default]");
      var spec = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Spec
      });
      var require$$8$1 = /* @__PURE__ */ getAugmentedNamespace(spec);
      var constants$6 = Runner.constants;
      var EVENT_RUN_BEGIN$4 = constants$6.EVENT_RUN_BEGIN;
      var EVENT_TEST_PENDING$2 = constants$6.EVENT_TEST_PENDING;
      var EVENT_TEST_PASS$4 = constants$6.EVENT_TEST_PASS;
      var EVENT_RUN_END$7 = constants$6.EVENT_RUN_END;
      var EVENT_TEST_FAIL$4 = constants$6.EVENT_TEST_FAIL;
      class NyanCat extends Base {
        /**
         * Constructs a new `Nyan` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var width = Base.window.width * 0.75 | 0;
          var nyanCatWidth = this.nyanCatWidth = 11;
          this.colorIndex = 0;
          this.numberOfLines = 4;
          this.rainbowColors = self2.generateColors();
          this.scoreboardWidth = 5;
          this.tick = 0;
          this.trajectories = [[], [], [], []];
          this.trajectoryWidthMax = width - nyanCatWidth;
          runner2.on(EVENT_RUN_BEGIN$4, function() {
            Base.cursor.hide();
            self2.draw();
          });
          runner2.on(EVENT_TEST_PENDING$2, function() {
            self2.draw();
          });
          runner2.on(EVENT_TEST_PASS$4, function() {
            self2.draw();
          });
          runner2.on(EVENT_TEST_FAIL$4, function() {
            self2.draw();
          });
          runner2.once(EVENT_RUN_END$7, function() {
            Base.cursor.show();
            for (var i = 0; i < self2.numberOfLines; i++) {
              browser$1$1.stdout.write("\n");
            }
            self2.epilogue();
          });
        }
        /**
         * Draw the nyan cat
         *
         * @private
         */
        draw() {
          this.appendRainbow();
          this.drawScoreboard();
          this.drawRainbow();
          this.drawNyanCat();
          this.tick = !this.tick;
        }
        /**
         * Draw the "scoreboard" showing the number
         * of passes, failures and pending tests.
         *
         * @private
         */
        drawScoreboard() {
          var stats = this.stats;
          function draw(type, n) {
            browser$1$1.stdout.write(" ");
            browser$1$1.stdout.write(Base.color(type, n));
            browser$1$1.stdout.write("\n");
          }
          draw("green", stats.passes);
          draw("fail", stats.failures);
          draw("pending", stats.pending);
          browser$1$1.stdout.write("\n");
          this.cursorUp(this.numberOfLines);
        }
        /**
         * Append the rainbow.
         *
         * @private
         */
        appendRainbow() {
          var segment = this.tick ? "_" : "-";
          var rainbowified = this.rainbowify(segment);
          for (var index = 0; index < this.numberOfLines; index++) {
            var trajectory = this.trajectories[index];
            if (trajectory.length >= this.trajectoryWidthMax) {
              trajectory.shift();
            }
            trajectory.push(rainbowified);
          }
        }
        /**
         * Draw the rainbow.
         *
         * @private
         */
        drawRainbow() {
          var self2 = this;
          this.trajectories.forEach(function(line) {
            browser$1$1.stdout.write("\x1B[" + self2.scoreboardWidth + "C");
            browser$1$1.stdout.write(line.join(""));
            browser$1$1.stdout.write("\n");
          });
          this.cursorUp(this.numberOfLines);
        }
        /**
         * Draw the nyan cat
         *
         * @private
         */
        drawNyanCat() {
          var self2 = this;
          var startWidth = this.scoreboardWidth + this.trajectories[0].length;
          var dist = "\x1B[" + startWidth + "C";
          var padding;
          browser$1$1.stdout.write(dist);
          browser$1$1.stdout.write("_,------,");
          browser$1$1.stdout.write("\n");
          browser$1$1.stdout.write(dist);
          padding = self2.tick ? "  " : "   ";
          browser$1$1.stdout.write("_|" + padding + "/\\_/\\ ");
          browser$1$1.stdout.write("\n");
          browser$1$1.stdout.write(dist);
          padding = self2.tick ? "_" : "__";
          var tail = self2.tick ? "~" : "^";
          browser$1$1.stdout.write(tail + "|" + padding + this.face() + " ");
          browser$1$1.stdout.write("\n");
          browser$1$1.stdout.write(dist);
          padding = self2.tick ? " " : "  ";
          browser$1$1.stdout.write(padding + '""  "" ');
          browser$1$1.stdout.write("\n");
          this.cursorUp(this.numberOfLines);
        }
        /**
         * Draw nyan cat face.
         *
         * @private
         * @return {string}
         */
        face() {
          var stats = this.stats;
          if (stats.failures) {
            return "( x .x)";
          } else if (stats.pending) {
            return "( o .o)";
          } else if (stats.passes) {
            return "( ^ .^)";
          }
          return "( - .-)";
        }
        /**
         * Move cursor up `n`.
         *
         * @private
         * @param {number} n
         */
        cursorUp(n) {
          browser$1$1.stdout.write("\x1B[" + n + "A");
        }
        /**
         * Move cursor down `n`.
         *
         * @private
         * @param {number} n
         */
        cursorDown(n) {
          browser$1$1.stdout.write("\x1B[" + n + "B");
        }
        /**
         * Generate rainbow colors.
         *
         * @private
         * @return {Array}
         */
        generateColors() {
          var colors = [];
          for (var i = 0; i < 6 * 7; i++) {
            var pi3 = Math.floor(Math.PI / 3);
            var n = i * (1 / 6);
            var r = Math.floor(3 * Math.sin(n) + 3);
            var g = Math.floor(3 * Math.sin(n + 2 * pi3) + 3);
            var b = Math.floor(3 * Math.sin(n + 4 * pi3) + 3);
            colors.push(36 * r + 6 * g + b + 16);
          }
          return colors;
        }
        /**
         * Apply rainbow to the given `str`.
         *
         * @private
         * @param {string} str
         * @return {string}
         */
        rainbowify(str) {
          if (!Base.useColors) {
            return str;
          }
          var color2 = this.rainbowColors[this.colorIndex % this.rainbowColors.length];
          this.colorIndex += 1;
          return "\x1B[38;5;" + color2 + "m" + str + "\x1B[0m";
        }
      }
      __publicField(NyanCat, "description", '"nyan cat"');
      var nyan = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        NyanCat
      });
      var require$$9 = /* @__PURE__ */ getAugmentedNamespace(nyan);
      var createUnsupportedError = createUnsupportedError$2;
      var constants$5 = Runner.constants;
      var EVENT_TEST_PASS$3 = constants$5.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$3 = constants$5.EVENT_TEST_FAIL;
      var EVENT_RUN_END$6 = constants$5.EVENT_RUN_END;
      var EVENT_TEST_PENDING$1 = constants$5.EVENT_TEST_PENDING;
      var STATE_FAILED$1 = Runnable.constants.STATE_FAILED;
      var escape = utils.escape;
      var ANSI_ESCAPE_SEQUENCE = new RegExp(
        String.fromCharCode(27) + "\\[[0-?]*[ -/]*[@-~]",
        "g"
      );
      var Date$2 = global$1.Date;
      class XUnit extends Base {
        /**
         * Constructs a new `XUnit` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var stats = this.stats;
          var tests = [];
          var self2 = this;
          var suiteName;
          var DEFAULT_SUITE_NAME = "Mocha Tests";
          if (options && options.reporterOptions) {
            if (options.reporterOptions.output) {
              if (!fs.createWriteStream) {
                throw createUnsupportedError("file output not supported in browser");
              }
              fs.mkdirSync(path.dirname(options.reporterOptions.output), {
                recursive: true
              });
              self2.fileStream = fs.createWriteStream(options.reporterOptions.output);
            }
            suiteName = options.reporterOptions.suiteName;
          }
          suiteName = suiteName || DEFAULT_SUITE_NAME;
          runner2.on(EVENT_TEST_PENDING$1, function(test3) {
            tests.push(test3);
          });
          runner2.on(EVENT_TEST_PASS$3, function(test3) {
            tests.push(test3);
          });
          runner2.on(EVENT_TEST_FAIL$3, function(test3) {
            tests.push(test3);
          });
          runner2.once(EVENT_RUN_END$6, function() {
            self2.write(
              tag(
                "testsuite",
                {
                  name: suiteName,
                  tests: stats.tests,
                  failures: 0,
                  errors: stats.failures,
                  skipped: stats.tests - stats.failures - stats.passes,
                  timestamp: new Date$2().toUTCString(),
                  time: stats.duration / 1e3 || 0
                },
                false
              )
            );
            tests.forEach(function(t) {
              self2.test(t, options);
            });
            self2.write("</testsuite>");
          });
        }
        /**
         * Override done to close the stream (if it's a file).
         *
         * @param failures
         * @param {Function} fn
         */
        done(failures, fn) {
          if (this.fileStream) {
            this.fileStream.end(function() {
              fn(failures);
            });
          } else {
            fn(failures);
          }
        }
        /**
         * Write out the given line.
         *
         * @param {string} line
         */
        write(line) {
          if (this.fileStream) {
            this.fileStream.write(line + "\n");
          } else if (typeof browser$1$1 === "object" && browser$1$1.stdout) {
            browser$1$1.stdout.write(line + "\n");
          } else {
            Base.consoleLog(line);
          }
        }
        /**
         * Output tag for the given `test.`
         *
         * @param {Test} test
         */
        test(test3, options) {
          Base.useColors = false;
          var attrs = {
            classname: test3.parent.fullTitle(),
            name: test3.title,
            file: testFilePath(test3.file, options),
            time: test3.duration / 1e3 || 0
          };
          if (test3.state === STATE_FAILED$1) {
            var err = test3.err;
            var diff2 = !Base.hideDiff && Base.showDiff(err) ? "\n" + Base.generateDiff(err.actual, err.expected) : "";
            this.write(
              tag(
                "testcase",
                attrs,
                false,
                tag(
                  "failure",
                  {},
                  false,
                  escapeXml(err.message) + escapeXml(diff2) + "\n" + escapeXml(err.stack)
                )
              )
            );
          } else if (test3.isPending()) {
            this.write(tag("testcase", attrs, false, tag("skipped", {}, true)));
          } else {
            this.write(tag("testcase", attrs, true));
          }
        }
      }
      __publicField(XUnit, "description", "XUnit-compatible XML output");
      function tag(name, attrs, close, content) {
        var end = close ? "/>" : ">";
        var pairs = [];
        var tag2;
        for (var key in attrs) {
          if (Object.prototype.hasOwnProperty.call(attrs, key)) {
            pairs.push(key + '="' + escapeXml(attrs[key]) + '"');
          }
        }
        tag2 = "<" + name + (pairs.length ? " " + pairs.join(" ") : "") + end;
        if (content) {
          tag2 += content + "</" + name + end;
        }
        return tag2;
      }
      function escapeXml(value) {
        return escape(
          stripInvalidXmlCharacters(String(value).replace(ANSI_ESCAPE_SEQUENCE, ""))
        );
      }
      function stripInvalidXmlCharacters(value) {
        var result = "";
        for (var i = 0; i < value.length; i += 1) {
          var charCode = value.charCodeAt(i);
          if (charCode === 9 || charCode === 10 || charCode === 13 || charCode >= 32) {
            result += value[i];
          }
        }
        return result;
      }
      function testFilePath(filepath, options) {
        if (options && options.reporterOptions && options.reporterOptions.showRelativePaths) {
          return path.relative(browser$1$1.cwd(), filepath);
        }
        return filepath;
      }
      var xunit = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        XUnit
      });
      var require$$10$1 = /* @__PURE__ */ getAugmentedNamespace(xunit);
      var constants$4 = Runner.constants;
      var EVENT_RUN_END$5 = constants$4.EVENT_RUN_END;
      var EVENT_SUITE_BEGIN$1 = constants$4.EVENT_SUITE_BEGIN;
      var EVENT_SUITE_END = constants$4.EVENT_SUITE_END;
      var EVENT_TEST_PASS$2 = constants$4.EVENT_TEST_PASS;
      var SUITE_PREFIX = "$";
      class Markdown extends Base {
        /**
         * Constructs a new `Markdown` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var level = 0;
          var buf = "";
          function title2(str) {
            return Array(level).join("#") + " " + str;
          }
          function mapTOC(suite3, obj) {
            var ret = obj;
            var key = SUITE_PREFIX + suite3.title;
            obj = obj[key] = obj[key] || { suite: suite3 };
            suite3.suites.forEach(function(suite4) {
              mapTOC(suite4, obj);
            });
            return ret;
          }
          function stringifyTOC(obj, level2) {
            ++level2;
            var buf2 = "";
            var link;
            for (var key in obj) {
              if (key === "suite") {
                continue;
              }
              if (key !== SUITE_PREFIX) {
                link = " - [" + key.substring(1) + "]";
                link += "(#" + utils.slug(obj[key].suite.fullTitle()) + ")\n";
                buf2 += Array(level2).join("  ") + link;
              }
              buf2 += stringifyTOC(obj[key], level2);
            }
            return buf2;
          }
          function generateTOC(suite3) {
            var obj = mapTOC(suite3, {});
            return stringifyTOC(obj, 0);
          }
          generateTOC(runner2.suite);
          runner2.on(EVENT_SUITE_BEGIN$1, function(suite3) {
            ++level;
            var slug = utils.slug(suite3.fullTitle());
            buf += '<a name="' + slug + '"></a>\n';
            buf += title2(suite3.title) + "\n";
          });
          runner2.on(EVENT_SUITE_END, function() {
            --level;
          });
          runner2.on(EVENT_TEST_PASS$2, function(test3) {
            var code2 = utils.clean(test3.body);
            buf += test3.title + ".\n";
            buf += "\n```js\n";
            buf += code2 + "\n";
            buf += "```\n\n";
          });
          runner2.once(EVENT_RUN_END$5, function() {
            browser$1$1.stdout.write("# TOC\n");
            browser$1$1.stdout.write(generateTOC(runner2.suite));
            browser$1$1.stdout.write(buf);
          });
        }
      }
      __publicField(Markdown, "description", "GitHub Flavored Markdown");
      var markdown = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Markdown
      });
      var require$$11$1 = /* @__PURE__ */ getAugmentedNamespace(markdown);
      var constants$3 = Runner.constants;
      var EVENT_RUN_BEGIN$3 = constants$3.EVENT_RUN_BEGIN;
      var EVENT_TEST_END$2 = constants$3.EVENT_TEST_END;
      var EVENT_RUN_END$4 = constants$3.EVENT_RUN_END;
      var color$1 = Base.color;
      var cursor$1 = Base.cursor;
      Base.colors.progress = 90;
      class Progress extends Base {
        /**
         * Constructs a new `Progress` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var width = Base.window.width * 0.5 | 0;
          var total = runner2.total;
          var complete = 0;
          var lastN = -1;
          options = options || {};
          var reporterOptions = options.reporterOptions || {};
          options.open = reporterOptions.open || "[";
          options.complete = reporterOptions.complete || "\u25AC";
          options.incomplete = reporterOptions.incomplete || Base.symbols.dot;
          options.close = reporterOptions.close || "]";
          options.verbose = reporterOptions.verbose || false;
          runner2.on(EVENT_RUN_BEGIN$3, function() {
            browser$1$1.stdout.write("\n");
            cursor$1.hide();
          });
          runner2.on(EVENT_TEST_END$2, function() {
            complete++;
            var percent = complete / total;
            var n = width * percent | 0;
            var i = width - n;
            if (n === lastN && !options.verbose) {
              return;
            }
            lastN = n;
            cursor$1.CR();
            browser$1$1.stdout.write("\x1B[J");
            browser$1$1.stdout.write(color$1("progress", "  " + options.open));
            browser$1$1.stdout.write(Array(n).join(options.complete));
            browser$1$1.stdout.write(Array(i).join(options.incomplete));
            browser$1$1.stdout.write(color$1("progress", options.close));
            if (options.verbose) {
              browser$1$1.stdout.write(
                color$1("progress", " " + complete + " of " + total)
              );
            }
          });
          runner2.once(EVENT_RUN_END$4, function() {
            cursor$1.show();
            browser$1$1.stdout.write("\n");
            self2.epilogue();
          });
        }
      }
      __publicField(Progress, "description", "a progress bar");
      var progress = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Progress
      });
      var require$$12$1 = /* @__PURE__ */ getAugmentedNamespace(progress);
      var constants$2 = Runner.constants;
      var EVENT_RUN_BEGIN$2 = constants$2.EVENT_RUN_BEGIN;
      var EVENT_RUN_END$3 = constants$2.EVENT_RUN_END;
      var EVENT_TEST_END$1 = constants$2.EVENT_TEST_END;
      var STATE_FAILED = Runnable.constants.STATE_FAILED;
      var cursor = Base.cursor;
      var color = Base.color;
      Base.colors.plane = 0;
      Base.colors["plane crash"] = 31;
      Base.colors.runway = 90;
      class Landing extends Base {
        /**
         * Constructs a new `Landing` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var width = Base.window.width * 0.75 | 0;
          var stream = browser$1$1.stdout;
          var plane = color("plane", "\u2708");
          var crashed = -1;
          var n = 0;
          var total = 0;
          function runway() {
            var buf = Array(width).join("-");
            return "  " + color("runway", buf);
          }
          runner2.on(EVENT_RUN_BEGIN$2, function() {
            stream.write("\n\n\n  ");
            cursor.hide();
          });
          runner2.on(EVENT_TEST_END$1, function(test3) {
            var col = crashed === -1 ? width * ++n / ++total | 0 : crashed;
            if (test3.state === STATE_FAILED) {
              plane = color("plane crash", "\u2708");
              crashed = col;
            }
            stream.write("\x1B[" + (width + 1) + "D\x1B[2A");
            stream.write(runway());
            stream.write("\n  ");
            stream.write(color("runway", Array(col).join("\u22C5")));
            stream.write(plane);
            stream.write(color("runway", Array(width - col).join("\u22C5") + "\n"));
            stream.write(runway());
            stream.write("\x1B[0m");
          });
          runner2.once(EVENT_RUN_END$3, function() {
            cursor.show();
            browser$1$1.stdout.write("\n");
            self2.epilogue();
          });
          browser$1$1.once("SIGINT", function() {
            cursor.show();
            browser$1$1.nextTick(function() {
              browser$1$1.kill(browser$1$1.pid, "SIGINT");
            });
          });
        }
      }
      __publicField(Landing, "description", "Unicode landing strip");
      var landing = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Landing
      });
      var require$$13$1 = /* @__PURE__ */ getAugmentedNamespace(landing);
      var constants$1 = Runner.constants;
      var EVENT_TEST_PASS$1 = constants$1.EVENT_TEST_PASS;
      var EVENT_TEST_FAIL$2 = constants$1.EVENT_TEST_FAIL;
      var EVENT_RUN_BEGIN$1 = constants$1.EVENT_RUN_BEGIN;
      var EVENT_RUN_END$2 = constants$1.EVENT_RUN_END;
      class JSONStream extends Base {
        /**
         * Constructs a new `JSONStream` reporter instance.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Base
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var self2 = this;
          var total = runner2.total;
          runner2.once(EVENT_RUN_BEGIN$1, function() {
            writeEvent(["start", { total }]);
          });
          runner2.on(EVENT_TEST_PASS$1, function(test3) {
            writeEvent(["pass", clean(test3)]);
          });
          runner2.on(EVENT_TEST_FAIL$2, function(test3, err) {
            test3 = clean(test3);
            test3.err = err.message;
            test3.stack = err.stack || null;
            writeEvent(["fail", test3]);
          });
          runner2.once(EVENT_RUN_END$2, function() {
            writeEvent(["end", self2.stats]);
          });
        }
      }
      __publicField(JSONStream, "description", "newline delimited JSON events");
      function writeEvent(event2) {
        browser$1$1.stdout.write(JSON.stringify(event2) + "\n");
      }
      function clean(test3) {
        return {
          title: test3.title,
          fullTitle: test3.fullTitle(),
          file: test3.file,
          duration: test3.duration,
          currentRetry: test3.currentRetry(),
          speed: test3.speed
        };
      }
      var jsonStream = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        JSONStream
      });
      var require$$14$1 = /* @__PURE__ */ getAugmentedNamespace(jsonStream);
      const { constants } = Runner;
      var EVENT_TEST_FAIL$1 = constants.EVENT_TEST_FAIL;
      var EVENT_RUN_END$1 = constants.EVENT_RUN_END;
      function extractLocation(stackTrace) {
        if (!stackTrace) {
          return {};
        }
        var matches = /^\s*at Context.*\(([^()]+):([0-9]+):([0-9]+)\)/gm.exec(stackTrace) || /^\s*at.*\(([^()]+):([0-9]+):([0-9]+)\)/gm.exec(stackTrace);
        if (matches === null) {
          return {};
        }
        return {
          file: matches[1],
          line: matches[2],
          col: matches[3]
        };
      }
      function escapeWorkflowValue(value) {
        return String(value).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
      }
      function escapeWorkflowProperty(value) {
        return String(value).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A").replace(/:/g, "%3A").replace(/,/g, "%2C");
      }
      class GithubActions extends Spec {
        /**
         * Construct a new GithubActions reporter instance.
         *
         * @description
         * Extend the Spec reporter to add GitHub Actions error annotations and
         * Job Summary output when running in GitHub Actions CI.
         *
         * @public
         * @memberof Mocha.reporters
         * @extends Mocha.reporters.Spec
         * @param {Runner} runner - Instance triggers reporter actions.
         * @param {Object} [options] - runner options
         */
        constructor(runner2, options) {
          super(runner2, options);
          var ciFailures = [];
          runner2.on(EVENT_TEST_FAIL$1, function(test3) {
            ciFailures.push(test3);
          });
          runner2.once(EVENT_RUN_END$1, () => {
            if (ciFailures.length > 0) {
              browser$1$1.stdout.write("::group::Mocha Annotations\n");
              for (var test3 of ciFailures) {
                var location2 = extractLocation(test3.err && test3.err.stack);
                var props = [];
                if (location2.file) {
                  props.push("file=" + escapeWorkflowProperty(location2.file));
                }
                if (location2.line) {
                  props.push("line=" + escapeWorkflowProperty(location2.line));
                }
                if (location2.col) {
                  props.push("col=" + escapeWorkflowProperty(location2.col));
                }
                var message = test3.err ? escapeWorkflowValue(test3.err.message) : "";
                browser$1$1.stdout.write(
                  "::error " + props.join(",") + "::" + message + "\n"
                );
              }
              browser$1$1.stdout.write("::endgroup::\n");
            }
            var summaryFile = browser$1$1.env.GITHUB_STEP_SUMMARY;
            if (summaryFile) {
              var lines = [];
              lines.push(
                ":white_check_mark: " + (this.stats.passes || 0) + " passing (" + ms(this.stats.duration) + ")"
              );
              if (this.stats.pending) {
                lines.push(":pause_button: " + this.stats.pending + " pending");
              }
              if (this.stats.failures) {
                lines.push(":x: " + this.stats.failures + " failing");
              }
              fs.appendFileSync(summaryFile, lines.join("\n") + "\n");
            }
          });
        }
      }
      __publicField(GithubActions, "description", "like spec, with GitHub Actions error annotations and job summary");
      var githubActions = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        GithubActions
      });
      var require$$15$1 = /* @__PURE__ */ getAugmentedNamespace(githubActions);
      var hasRequiredReporters;
      function requireReporters() {
        if (hasRequiredReporters) return reporters;
        hasRequiredReporters = 1;
        (function(exports2) {
          const { Base: Base2 } = require$$0;
          exports2.Base = exports2.base = Base2;
          const { Dot: Dot2 } = require$$1;
          exports2.Dot = exports2.dot = Dot2;
          const { Doc: Doc2 } = require$$2;
          exports2.Doc = exports2.doc = Doc2;
          const { TAP: TAP2 } = require$$3;
          exports2.TAP = exports2.tap = TAP2;
          const { JSONReporter: JSONReporter2 } = require$$4$1;
          exports2.JSON = exports2.json = JSONReporter2;
          const { HTML: HTML2 } = require$$5$1;
          exports2.HTML = exports2.html = HTML2;
          const { List: List2 } = require$$6;
          exports2.List = exports2.list = List2;
          const { Min: Min2 } = require$$7$1;
          exports2.Min = exports2.min = Min2;
          const { Spec: Spec2 } = require$$8$1;
          exports2.Spec = exports2.spec = Spec2;
          const { NyanCat: NyanCat2 } = require$$9;
          exports2.Nyan = exports2.nyan = NyanCat2;
          const { XUnit: XUnit2 } = require$$10$1;
          exports2.XUnit = exports2.xunit = XUnit2;
          const { Markdown: Markdown2 } = require$$11$1;
          exports2.Markdown = exports2.markdown = Markdown2;
          const { Progress: Progress2 } = require$$12$1;
          exports2.Progress = exports2.progress = Progress2;
          const { Landing: Landing2 } = require$$13$1;
          exports2.Landing = exports2.landing = Landing2;
          const { JSONStream: JSONStream2 } = require$$14$1;
          exports2.JSONStream = exports2["json-stream"] = JSONStream2;
          const { GithubActions: GithubActions2 } = require$$15$1;
          exports2.GithubActions = exports2["github-actions"] = GithubActions2;
        })(reporters);
        return reporters;
      }
      var diff = true;
      var extension = [
        "js",
        "cjs",
        "mjs"
      ];
      var reporter = "spec";
      var slow = 75;
      var timeout = 2e3;
      var ui = "bdd";
      var require$$4 = {
        diff,
        extension,
        "package": "./package.json",
        reporter,
        slow,
        timeout,
        ui,
        "watch-ignore": [
          "node_modules",
          ".git"
        ]
      };
      var require$$5 = /* @__PURE__ */ getAugmentedNamespace(suite2);
      var require$$18 = /* @__PURE__ */ getAugmentedNamespace(_nodeResolve_empty);
      const {
        EVENT_TEST_PASS,
        EVENT_TEST_FAIL,
        EVENT_SUITE_BEGIN,
        EVENT_RUN_BEGIN,
        EVENT_TEST_PENDING,
        EVENT_RUN_END,
        EVENT_TEST_END
      } = Runner.constants;
      function createStatsCollector(runner2) {
        var stats = {
          suites: 0,
          tests: 0,
          passes: 0,
          pending: 0,
          failures: 0
        };
        if (!runner2) {
          throw new TypeError("Missing runner argument");
        }
        runner2.stats = stats;
        runner2.once(EVENT_RUN_BEGIN, function() {
          stats.start = /* @__PURE__ */ new Date();
        });
        runner2.on(EVENT_SUITE_BEGIN, function(suite3) {
          suite3.root || stats.suites++;
        });
        runner2.on(EVENT_TEST_PASS, function() {
          stats.passes++;
        });
        runner2.on(EVENT_TEST_FAIL, function() {
          stats.failures++;
        });
        runner2.on(EVENT_TEST_PENDING, function() {
          stats.pending++;
        });
        runner2.on(EVENT_TEST_END, function() {
          stats.tests++;
        });
        runner2.once(EVENT_RUN_END, function() {
          stats.end = /* @__PURE__ */ new Date();
          stats.duration = stats.end - stats.start;
        });
      }
      var statsCollector = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        createStatsCollector
      });
      var require$$7 = /* @__PURE__ */ getAugmentedNamespace(statsCollector);
      var require$$8 = /* @__PURE__ */ getAugmentedNamespace(errors);
      const { isString } = utils;
      const { MOCHA_ID_PROP_NAME } = utils.constants;
      class Test extends Runnable {
        /**
         * Initialize a new `Test` with the given `title` and callback `fn`.
         *
         * @public
         * @extends Runnable
         * @param {String} title - Test title (required)
         * @param {Function} [fn] - Test callback.  If omitted, the Test is considered "pending"
         */
        constructor(title2, fn) {
          if (!isString(title2)) {
            throw createInvalidArgumentTypeError(
              'Test argument "title" should be a string. Received type "' + typeof title2 + '"',
              "title",
              "string"
            );
          }
          super(title2, fn);
          this.type = "test";
          this.reset();
        }
        /**
         * Resets the state initially or for a next run.
         */
        reset() {
          super.reset();
          this.pending = !this.fn;
          delete this.state;
        }
        /**
         * Set or get retried test
         *
         * @private
         */
        retriedTest(n) {
          if (!arguments.length) {
            return this._retriedTest;
          }
          this._retriedTest = n;
        }
        /**
         * Add test to the list of tests marked `only`.
         *
         * @private
         */
        markOnly() {
          this.parent.appendOnlyTest(this);
        }
        clone() {
          var test3 = new Test(this.title, this.fn);
          test3.timeout(this.timeout());
          test3.slow(this.slow());
          test3.retries(this.retries());
          test3.currentRetry(this.currentRetry());
          test3.retriedTest(this.retriedTest() || this);
          test3.globals(this.globals());
          test3.parent = this.parent;
          test3.file = this.file;
          test3.ctx = this.ctx;
          return test3;
        }
        /**
         * Returns an minimal object suitable for transmission over IPC.
         * Functions are represented by keys beginning with `$$`.
         * @private
         * @returns {Object}
         */
        serialize() {
          return {
            $$currentRetry: this._currentRetry,
            $$fullTitle: this.fullTitle(),
            $$isPending: Boolean(this.pending),
            $$retriedTest: this._retriedTest || null,
            $$slow: this._slow,
            $$titlePath: this.titlePath(),
            body: this.body,
            duration: this.duration,
            err: this.err,
            parent: {
              $$fullTitle: this.parent.fullTitle(),
              [MOCHA_ID_PROP_NAME]: this.parent.id
            },
            speed: this.speed,
            state: this.state,
            title: this.title,
            type: this.type,
            file: this.file,
            [MOCHA_ID_PROP_NAME]: this.id
          };
        }
      }
      var test2 = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Test
      });
      function createCommon(suites, context2, mocha3) {
        function shouldBeTested(suite3) {
          return !mocha3.options.grep || mocha3.options.grep && mocha3.options.grep.test(suite3.fullTitle()) && !mocha3.options.invert;
        }
        return {
          /**
           * This is only present if flag --delay is passed into Mocha. It triggers
           * root suite execution.
           *
           * @param {Suite} suite The root suite.
           * @return {Function} A function which runs the root suite
           */
          runWithSuite: function runWithSuite(suite3) {
            return function run2() {
              suite3.run();
            };
          },
          /**
           * Execute before running tests.
           *
           * @param {string} name
           * @param {Function} fn
           */
          before: function(name, fn) {
            return suites[0].beforeAll(name, fn);
          },
          /**
           * Execute after running tests.
           *
           * @param {string} name
           * @param {Function} fn
           */
          after: function(name, fn) {
            return suites[0].afterAll(name, fn);
          },
          /**
           * Execute before each test case.
           *
           * @param {string} name
           * @param {Function} fn
           */
          beforeEach: function(name, fn) {
            return suites[0].beforeEach(name, fn);
          },
          /**
           * Execute after each test case.
           *
           * @param {string} name
           * @param {Function} fn
           */
          afterEach: function(name, fn) {
            return suites[0].afterEach(name, fn);
          },
          suite: {
            /**
             * Create an exclusive Suite; convenience function
             * See docstring for create() below.
             *
             * @param {Object} opts
             * @returns {Suite}
             */
            only: function only(opts) {
              if (mocha3.options.forbidOnly) {
                throw createForbiddenExclusivityError(mocha3);
              }
              opts.isOnly = true;
              return this.create(opts);
            },
            /**
             * Create a Suite, but skip it; convenience function
             * See docstring for create() below.
             *
             * @param {Object} opts
             * @returns {Suite}
             */
            skip: function skip(opts) {
              opts.pending = true;
              return this.create(opts);
            },
            /**
             * Creates a suite.
             *
             * @param {Object} opts Options
             * @param {string} opts.title Title of Suite
             * @param {Function} [opts.fn] Suite Function (not always applicable)
             * @param {boolean} [opts.pending] Is Suite pending?
             * @param {string} [opts.file] Filepath where this Suite resides
             * @param {boolean} [opts.isOnly] Is Suite exclusive?
             * @returns {Suite}
             */
            create: function create9(opts) {
              var suite3 = Suite.create(suites[0], opts.title);
              suite3.pending = Boolean(opts.pending);
              suite3.file = opts.file;
              suites.unshift(suite3);
              if (opts.isOnly) {
                suite3.markOnly();
              }
              if (suite3.pending && mocha3.options.forbidPending && shouldBeTested(suite3)) {
                throw createUnsupportedError$2("Pending test forbidden");
              }
              if (typeof opts.fn === "function") {
                opts.fn.call(suite3);
                suites.shift();
              } else if (typeof opts.fn === "undefined" && !suite3.pending) {
                throw createMissingArgumentError(
                  'Suite "' + suite3.fullTitle() + '" was defined but no callback was supplied. Supply a callback or explicitly skip the suite.',
                  "callback",
                  "function"
                );
              } else if (!opts.fn && suite3.pending) {
                suites.shift();
              }
              return suite3;
            }
          },
          test: {
            /**
             * Exclusive test-case.
             *
             * @param {Object} mocha
             * @param {Function} test
             * @returns {*}
             */
            only: function(mocha4, test3) {
              if (mocha4.options.forbidOnly) {
                throw createForbiddenExclusivityError(mocha4);
              }
              test3.markOnly();
              return test3;
            },
            /**
             * Pending test case.
             *
             * @param {string} title
             */
            skip: function(title2) {
              context2.test(title2);
            }
          }
        };
      }
      const EVENT_FILE_PRE_REQUIRE$2 = Suite.constants.EVENT_FILE_PRE_REQUIRE;
      function bddInterface(suite3) {
        var suites = [suite3];
        suite3.on(EVENT_FILE_PRE_REQUIRE$2, function(context2, file, mocha3) {
          var common2 = createCommon(suites, context2, mocha3);
          context2.before = common2.before;
          context2.after = common2.after;
          context2.beforeEach = common2.beforeEach;
          context2.afterEach = common2.afterEach;
          context2.run = mocha3.options.delay && common2.runWithSuite(suite3);
          context2.describe = context2.context = function(title2, fn) {
            return common2.suite.create({
              title: title2,
              file,
              fn
            });
          };
          context2.xdescribe = context2.xcontext = context2.describe.skip = function(title2, fn) {
            return common2.suite.skip({
              title: title2,
              file,
              fn
            });
          };
          context2.describe.only = function(title2, fn) {
            return common2.suite.only({
              title: title2,
              file,
              fn
            });
          };
          context2.it = context2.specify = function(title2, fn) {
            var suite4 = suites[0];
            if (suite4.isPending()) {
              fn = null;
            }
            var test3 = new Test(title2, fn);
            test3.file = file;
            suite4.addTest(test3);
            return test3;
          };
          context2.it.only = function(title2, fn) {
            return common2.test.only(mocha3, context2.it(title2, fn));
          };
          context2.xit = context2.xspecify = context2.it.skip = function(title2) {
            return context2.it(title2);
          };
        });
      }
      bddInterface.description = "BDD or RSpec style [default]";
      const EVENT_FILE_PRE_REQUIRE$1 = Suite.constants.EVENT_FILE_PRE_REQUIRE;
      function tddInterface(suite3) {
        var suites = [suite3];
        suite3.on(EVENT_FILE_PRE_REQUIRE$1, function(context2, file, mocha3) {
          var common2 = createCommon(suites, context2, mocha3);
          context2.setup = common2.beforeEach;
          context2.teardown = common2.afterEach;
          context2.suiteSetup = common2.before;
          context2.suiteTeardown = common2.after;
          context2.run = mocha3.options.delay && common2.runWithSuite(suite3);
          context2.suite = function(title2, fn) {
            return common2.suite.create({
              title: title2,
              file,
              fn
            });
          };
          context2.suite.skip = function(title2, fn) {
            return common2.suite.skip({
              title: title2,
              file,
              fn
            });
          };
          context2.suite.only = function(title2, fn) {
            return common2.suite.only({
              title: title2,
              file,
              fn
            });
          };
          context2.test = function(title2, fn) {
            var suite4 = suites[0];
            if (suite4.isPending()) {
              fn = null;
            }
            var test3 = new Test(title2, fn);
            test3.file = file;
            suite4.addTest(test3);
            return test3;
          };
          context2.test.only = function(title2, fn) {
            return common2.test.only(mocha3, context2.test(title2, fn));
          };
          context2.test.skip = common2.test.skip;
        });
      }
      tddInterface.description = `traditional "suite"/"test" instead of BDD's "describe"/"it"`;
      const EVENT_FILE_PRE_REQUIRE = Suite.constants.EVENT_FILE_PRE_REQUIRE;
      function qUnitInterface(suite3) {
        var suites = [suite3];
        suite3.on(EVENT_FILE_PRE_REQUIRE, function(context2, file, mocha3) {
          var common2 = createCommon(suites, context2, mocha3);
          context2.before = common2.before;
          context2.after = common2.after;
          context2.beforeEach = common2.beforeEach;
          context2.afterEach = common2.afterEach;
          context2.run = mocha3.options.delay && common2.runWithSuite(suite3);
          context2.suite = function(title2) {
            if (suites.length > 1) {
              suites.shift();
            }
            return common2.suite.create({
              title: title2,
              file,
              fn: false
            });
          };
          context2.suite.only = function(title2) {
            if (suites.length > 1) {
              suites.shift();
            }
            return common2.suite.only({
              title: title2,
              file,
              fn: false
            });
          };
          context2.test = function(title2, fn) {
            var test3 = new Test(title2, fn);
            test3.file = file;
            suites[0].addTest(test3);
            return test3;
          };
          context2.test.only = function(title2, fn) {
            return common2.test.only(mocha3, context2.test(title2, fn));
          };
          context2.test.skip = common2.test.skip;
        });
      }
      qUnitInterface.description = "QUnit style";
      function exportsInterface(suite3) {
        var suites = [suite3];
        suite3.on(Suite.constants.EVENT_FILE_REQUIRE, visit);
        function visit(obj, file) {
          var suite4;
          for (var key in obj) {
            if (typeof obj[key] === "function") {
              var fn = obj[key];
              switch (key) {
                case "before":
                  suites[0].beforeAll(fn);
                  break;
                case "after":
                  suites[0].afterAll(fn);
                  break;
                case "beforeEach":
                  suites[0].beforeEach(fn);
                  break;
                case "afterEach":
                  suites[0].afterEach(fn);
                  break;
                default:
                  var test3 = new Test(key, fn);
                  test3.file = file;
                  suites[0].addTest(test3);
              }
            } else {
              suite4 = Suite.create(suites[0], key);
              suites.unshift(suite4);
              visit(obj[key], file);
              suites.shift();
            }
          }
        }
      }
      exportsInterface.description = 'Node.js module ("exports") style';
      var interfaces = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        bdd: bddInterface,
        exports: exportsInterface,
        qunit: qUnitInterface,
        tdd: tddInterface
      });
      var require$$10 = /* @__PURE__ */ getAugmentedNamespace(interfaces);
      var require$$11 = /* @__PURE__ */ getAugmentedNamespace(runnable);
      class Context {
        constructor() {
        }
        /**
         * Set or get the context `Runnable` to `runnable`.
         *
         * @private
         * @param {Runnable} runnable
         * @return {Context} context
         */
        runnable(runnable2) {
          if (!arguments.length) {
            return this._runnable;
          }
          this.test = this._runnable = runnable2;
          return this;
        }
        /**
         * Set or get test timeout `ms`.
         *
         * @private
         * @param {number} ms
         * @return {Context} self
         */
        timeout(ms2) {
          if (!arguments.length) {
            return this.runnable().timeout();
          }
          this.runnable().timeout(ms2);
          return this;
        }
        /**
         * Set or get test slowness threshold `ms`.
         *
         * @private
         * @param {number} ms
         * @return {Context} self
         */
        slow(ms2) {
          if (!arguments.length) {
            return this.runnable().slow();
          }
          this.runnable().slow(ms2);
          return this;
        }
        /**
         * Mark a test as skipped.
         *
         * @private
         * @throws PendingError
         */
        skip() {
          this.runnable().skip();
        }
        /**
         * Set or get a number of allowed retries on failed tests
         *
         * @private
         * @param {number} n
         * @return {Context} self
         */
        retries(n) {
          if (!arguments.length) {
            return this.runnable().retries();
          }
          this.runnable().retries(n);
          return this;
        }
      }
      var context = /* @__PURE__ */ Object.freeze({
        __proto__: null,
        Context
      });
      var require$$12 = /* @__PURE__ */ getAugmentedNamespace(context);
      var require$$13 = /* @__PURE__ */ getAugmentedNamespace(runner);
      var require$$14 = /* @__PURE__ */ getAugmentedNamespace(hook);
      var require$$15 = /* @__PURE__ */ getAugmentedNamespace(test2);
      var require$$17 = {};
      var hasRequiredMocha;
      function requireMocha() {
        if (hasRequiredMocha) return mocha$1.exports;
        hasRequiredMocha = 1;
        (function(module2, exports2) {
          var { escapeRegExp: escapeRegExp2 } = require$$0$1;
          var path2 = require$$1$1;
          var builtinReporters = requireReporters();
          var utils2 = requireUtils();
          var mocharc = require$$4;
          var { Suite: Suite2 } = require$$5;
          var esmUtils = require$$18;
          var createStatsCollector2 = require$$7.createStatsCollector;
          const {
            createInvalidReporterError: createInvalidReporterError2,
            createInvalidInterfaceError: createInvalidInterfaceError2,
            createMochaInstanceAlreadyDisposedError: createMochaInstanceAlreadyDisposedError2,
            createMochaInstanceAlreadyRunningError: createMochaInstanceAlreadyRunningError2,
            createUnsupportedError: createUnsupportedError2
          } = require$$8;
          const { EVENT_FILE_PRE_REQUIRE: EVENT_FILE_PRE_REQUIRE2, EVENT_FILE_POST_REQUIRE, EVENT_FILE_REQUIRE } = Suite2.constants;
          var debug2 = requireBrowser()("mocha:mocha");
          exports2 = module2.exports = Mocha2;
          module2.exports.Mocha = Mocha2;
          var mochaStates = utils2.defineConstants({
            /**
             * Initial state of the mocha instance
             * @private
             */
            INIT: "init",
            /**
             * Mocha instance is running tests
             * @private
             */
            RUNNING: "running",
            /**
             * Mocha instance is done running tests and references to test functions and hooks are cleaned.
             * You can reset this state by unloading the test files.
             * @private
             */
            REFERENCES_CLEANED: "referencesCleaned",
            /**
             * Mocha instance is disposed and can no longer be used.
             * @private
             */
            DISPOSED: "disposed"
          });
          if (!utils2.isBrowser() && typeof module2.paths !== "undefined") {
            var cwd2 = utils2.cwd();
            module2.paths.push(cwd2, path2.join(cwd2, "node_modules"));
          }
          exports2.utils = utils2;
          exports2.interfaces = { ...require$$10 };
          exports2.reporters = builtinReporters;
          exports2.Runnable = require$$11.Runnable;
          exports2.Context = require$$12.Context;
          exports2.Runner = require$$13.Runner;
          exports2.Suite = Suite2;
          exports2.Hook = require$$14.Hook;
          exports2.Test = require$$15.Test;
          let currentContext;
          exports2.afterEach = function(...args) {
            return (currentContext.afterEach || currentContext.teardown).apply(
              this,
              args
            );
          };
          exports2.after = function(...args) {
            return (currentContext.after || currentContext.suiteTeardown).apply(
              this,
              args
            );
          };
          exports2.beforeEach = function(...args) {
            return (currentContext.beforeEach || currentContext.setup).apply(this, args);
          };
          exports2.before = function(...args) {
            return (currentContext.before || currentContext.suiteSetup).apply(this, args);
          };
          exports2.describe = function(...args) {
            return (currentContext.describe || currentContext.suite).apply(this, args);
          };
          exports2.describe.only = function(...args) {
            return (currentContext.describe || currentContext.suite).only.apply(
              this,
              args
            );
          };
          exports2.describe.skip = function(...args) {
            return (currentContext.describe || currentContext.suite).skip.apply(
              this,
              args
            );
          };
          exports2.it = function(...args) {
            return (currentContext.it || currentContext.test).apply(this, args);
          };
          exports2.it.only = function(...args) {
            return (currentContext.it || currentContext.test).only.apply(this, args);
          };
          exports2.it.skip = function(...args) {
            return (currentContext.it || currentContext.test).skip.apply(this, args);
          };
          exports2.xdescribe = exports2.describe.skip;
          exports2.xit = exports2.it.skip;
          exports2.setup = exports2.beforeEach;
          exports2.suiteSetup = exports2.before;
          exports2.suiteTeardown = exports2.after;
          exports2.suite = exports2.describe;
          exports2.teardown = exports2.afterEach;
          exports2.test = exports2.it;
          exports2.run = function(...args) {
            return currentContext.run.apply(this, args);
          };
          function Mocha2(options = {}) {
            options = { ...mocharc, ...options };
            this.files = [];
            this.options = options;
            this.suite = new exports2.Suite("", new exports2.Context(), true);
            this._cleanReferencesAfterRun = true;
            this._state = mochaStates.INIT;
            this.grep(options.grep).fgrep(options.fgrep).ui(options.ui).reporter(
              options.reporter,
              options["reporter-option"] || options.reporterOption || options.reporterOptions
              // for backwards compatibility
            ).slow(options.slow).global(options.global);
            if (typeof options.timeout !== "undefined") {
              this.timeout(options.timeout === false ? 0 : options.timeout);
            }
            if ("retries" in options) {
              this.retries(options.retries);
            }
            [
              "allowUncaught",
              "asyncOnly",
              "bail",
              "checkLeaks",
              "color",
              "delay",
              "diff",
              "dryRun",
              "passOnFailingTestSuite",
              "failZero",
              "forbidOnly",
              "forbidPending",
              "fullTrace",
              "inlineDiffs",
              "invert"
            ].forEach(function(opt) {
              if (options[opt]) {
                this[opt]();
              }
            }, this);
            if (options.rootHooks) {
              this.rootHooks(options.rootHooks);
            }
            this._runnerClass = exports2.Runner;
            this._lazyLoadFiles = false;
            this.isWorker = Boolean(options.isWorker);
            this.globalSetup(options.globalSetup).globalTeardown(options.globalTeardown).enableGlobalSetup(options.enableGlobalSetup).enableGlobalTeardown(options.enableGlobalTeardown);
            if (options.parallel && (typeof options.jobs === "undefined" || options.jobs > 1)) {
              debug2("attempting to enable parallel mode");
              this.parallelMode(true);
            }
          }
          Mocha2.prototype.bail = function(bail) {
            this.suite.bail(bail !== false);
            return this;
          };
          Mocha2.prototype.addFile = function(file) {
            this.files.push(file);
            return this;
          };
          Mocha2.prototype.reporter = function(reporterName, reporterOptions) {
            if (typeof reporterName === "function") {
              this._reporter = reporterName;
            } else {
              reporterName = reporterName || "spec";
              var reporter2;
              if (builtinReporters[reporterName]) {
                reporter2 = builtinReporters[reporterName];
              }
              if (!reporter2) {
                let foundReporter;
                try {
                  foundReporter = require.resolve(reporterName);
                  reporter2 = commonjsRequire(foundReporter);
                } catch (err) {
                  if (foundReporter) {
                    throw createInvalidReporterError2(err.message, foundReporter);
                  }
                  try {
                    reporter2 = commonjsRequire(path2.resolve(reporterName));
                  } catch (err2) {
                    throw createInvalidReporterError2(err2.message, reporterName);
                  }
                }
              }
              if (reporter2.default) {
                reporter2 = reporter2.default;
              }
              this._reporter = reporter2;
            }
            this.options.reporterOption = reporterOptions;
            this.options.reporterOptions = reporterOptions;
            return this;
          };
          Mocha2.prototype.ui = function(ui2) {
            var bindInterface;
            if (typeof ui2 === "function") {
              bindInterface = ui2;
            } else {
              ui2 = ui2 || "bdd";
              bindInterface = exports2.interfaces[ui2];
              if (!bindInterface) {
                try {
                  bindInterface = commonjsRequire(ui2);
                } catch {
                  throw createInvalidInterfaceError2(`invalid interface '${ui2}'`, ui2);
                }
              }
            }
            if (bindInterface.default) {
              bindInterface = bindInterface.default;
            }
            bindInterface(this.suite);
            this.suite.on(EVENT_FILE_PRE_REQUIRE2, function(context2) {
              currentContext = context2;
            });
            return this;
          };
          Mocha2.prototype.loadFiles = function(fn) {
            var self2 = this;
            var suite3 = this.suite;
            this.files.forEach(function(file) {
              file = path2.resolve(file);
              suite3.emit(EVENT_FILE_PRE_REQUIRE2, commonjsGlobal, file, self2);
              suite3.emit(EVENT_FILE_REQUIRE, commonjsRequire(file), file, self2);
              suite3.emit(EVENT_FILE_POST_REQUIRE, commonjsGlobal, file, self2);
            });
            fn && fn();
          };
          Mocha2.prototype.loadFilesAsync = function({ esmDecorator } = {}) {
            var self2 = this;
            var suite3 = this.suite;
            this.lazyLoadFiles(true);
            return esmUtils.loadFilesAsync(
              this.files,
              function(file) {
                suite3.emit(EVENT_FILE_PRE_REQUIRE2, commonjsGlobal, file, self2);
              },
              function(file, resultModule) {
                suite3.emit(EVENT_FILE_REQUIRE, resultModule, file, self2);
                suite3.emit(EVENT_FILE_POST_REQUIRE, commonjsGlobal, file, self2);
              },
              esmDecorator
            );
          };
          Mocha2.unloadFile = function(file) {
            if (utils2.isBrowser()) {
              throw createUnsupportedError2(
                "unloadFile() is only supported in a Node.js environment"
              );
            }
            const { unloadFile } = require$$18;
            return unloadFile(file);
          };
          Mocha2.prototype.unloadFiles = function() {
            if (this._state === mochaStates.DISPOSED) {
              throw createMochaInstanceAlreadyDisposedError2(
                "Mocha instance is already disposed, it cannot be used again.",
                this._cleanReferencesAfterRun,
                this
              );
            }
            this.files.forEach(function(file) {
              Mocha2.unloadFile(file);
            });
            this._state = mochaStates.INIT;
            return this;
          };
          Mocha2.prototype.fgrep = function(str) {
            if (!str) {
              return this;
            }
            return this.grep(new RegExp(escapeRegExp2(str)));
          };
          Mocha2.prototype.grep = function(re) {
            if (utils2.isString(re)) {
              var arg = re.match(/^\/(.*)\/([a-z]*)$|.*/);
              this.options.grep = new RegExp(arg[1] || arg[0], arg[2]);
            } else {
              this.options.grep = re;
            }
            return this;
          };
          Mocha2.prototype.invert = function() {
            this.options.invert = true;
            return this;
          };
          Mocha2.prototype.checkLeaks = function(checkLeaks) {
            this.options.checkLeaks = checkLeaks !== false;
            return this;
          };
          Mocha2.prototype.cleanReferencesAfterRun = function(cleanReferencesAfterRun) {
            this._cleanReferencesAfterRun = cleanReferencesAfterRun !== false;
            return this;
          };
          Mocha2.prototype.dispose = function() {
            if (this._state === mochaStates.RUNNING) {
              throw createMochaInstanceAlreadyRunningError2(
                "Cannot dispose while the mocha instance is still running tests."
              );
            }
            this.unloadFiles();
            this._previousRunner && this._previousRunner.dispose();
            this.suite.dispose();
            this._state = mochaStates.DISPOSED;
          };
          Mocha2.prototype.fullTrace = function(fullTrace) {
            this.options.fullTrace = fullTrace !== false;
            return this;
          };
          Mocha2.prototype.global = function(global2) {
            this.options.global = (this.options.global || []).concat(global2).filter(Boolean).filter(function(elt, idx, arr) {
              return arr.indexOf(elt) === idx;
            });
            return this;
          };
          Mocha2.prototype.globals = Mocha2.prototype.global;
          Mocha2.prototype.color = function(color2) {
            this.options.color = color2 !== false;
            return this;
          };
          Mocha2.prototype.inlineDiffs = function(inlineDiffs) {
            this.options.inlineDiffs = inlineDiffs !== false;
            return this;
          };
          Mocha2.prototype.diff = function(diff2) {
            this.options.diff = diff2 !== false;
            return this;
          };
          Mocha2.prototype.timeout = function(msecs) {
            this.suite.timeout(msecs);
            return this;
          };
          Mocha2.prototype.retries = function(retry) {
            this.suite.retries(retry);
            return this;
          };
          Mocha2.prototype.slow = function(msecs) {
            this.suite.slow(msecs);
            return this;
          };
          Mocha2.prototype.asyncOnly = function(asyncOnly) {
            this.options.asyncOnly = asyncOnly !== false;
            return this;
          };
          Mocha2.prototype.noHighlighting = function() {
            this.options.noHighlighting = true;
            return this;
          };
          Mocha2.prototype.allowUncaught = function(allowUncaught) {
            this.options.allowUncaught = allowUncaught !== false;
            return this;
          };
          Mocha2.prototype.delay = function delay() {
            this.options.delay = true;
            return this;
          };
          Mocha2.prototype.dryRun = function(dryRun) {
            this.options.dryRun = dryRun !== false;
            return this;
          };
          Mocha2.prototype.failHookAffectedTests = function(failHookAffectedTests) {
            this.options.failHookAffectedTests = failHookAffectedTests !== false;
            return this;
          };
          Mocha2.prototype.failZero = function(failZero) {
            this.options.failZero = failZero !== false;
            return this;
          };
          Mocha2.prototype.passOnFailingTestSuite = function(passOnFailingTestSuite) {
            this.options.passOnFailingTestSuite = passOnFailingTestSuite === true;
            return this;
          };
          Mocha2.prototype.forbidOnly = function(forbidOnly) {
            this.options.forbidOnly = forbidOnly !== false;
            return this;
          };
          Mocha2.prototype.forbidPending = function(forbidPending) {
            this.options.forbidPending = forbidPending !== false;
            return this;
          };
          Mocha2.prototype._guardRunningStateTransition = function() {
            if (this._state === mochaStates.RUNNING) {
              throw createMochaInstanceAlreadyRunningError2(
                "Mocha instance is currently running tests, cannot start a next test run until this one is done",
                this
              );
            }
            if (this._state === mochaStates.DISPOSED || this._state === mochaStates.REFERENCES_CLEANED) {
              throw createMochaInstanceAlreadyDisposedError2(
                "Mocha instance is already disposed, cannot start a new test run. Please create a new mocha instance. Be sure to set disable `cleanReferencesAfterRun` when you want to reuse the same mocha instance for multiple test runs.",
                this._cleanReferencesAfterRun,
                this
              );
            }
          };
          Object.defineProperty(Mocha2.prototype, "version", {
            value: require$$17.version,
            configurable: false,
            enumerable: true,
            writable: false
          });
          Mocha2.prototype.run = function(fn) {
            this._guardRunningStateTransition();
            this._state = mochaStates.RUNNING;
            if (this._previousRunner) {
              this._previousRunner.dispose();
              this.suite.reset();
            }
            if (this.files.length && !this._lazyLoadFiles) {
              this.loadFiles();
            }
            var suite3 = this.suite;
            var options = this.options;
            options.files = this.files;
            const runner2 = new this._runnerClass(suite3, {
              cleanReferencesAfterRun: this._cleanReferencesAfterRun,
              delay: options.delay,
              dryRun: options.dryRun,
              failHookAffectedTests: options.failHookAffectedTests,
              failZero: options.failZero
            });
            createStatsCollector2(runner2);
            var reporter2 = new this._reporter(runner2, options);
            runner2.checkLeaks = options.checkLeaks === true;
            runner2.fullStackTrace = options.fullTrace;
            runner2.asyncOnly = options.asyncOnly;
            runner2.allowUncaught = options.allowUncaught;
            runner2.forbidOnly = options.forbidOnly;
            runner2.forbidPending = options.forbidPending;
            if (options.grep) {
              runner2.grep(options.grep, options.invert);
            }
            if (options.global) {
              runner2.globals(options.global);
            }
            if (options.color !== void 0) {
              exports2.reporters.Base.useColors = options.color;
            }
            exports2.reporters.Base.inlineDiffs = options.inlineDiffs;
            exports2.reporters.Base.hideDiff = !options.diff;
            const done2 = (failures) => {
              this._previousRunner = runner2;
              this._state = this._cleanReferencesAfterRun ? mochaStates.REFERENCES_CLEANED : mochaStates.INIT;
              fn = fn || utils2.noop;
              if (typeof reporter2.done === "function") {
                reporter2.done(failures, fn);
              } else {
                fn(failures);
              }
            };
            const reportFixtureError = (phase, err) => {
              browser$1$1.stderr.write(
                `
[mocha] global ${phase} failed:
${err && err.stack ? err.stack : err}
`
              );
            };
            const runAsync = async (runner3) => {
              let context2 = {};
              if (this.options.enableGlobalSetup && this.hasGlobalSetupFixtures()) {
                try {
                  context2 = await this.runGlobalSetup(runner3);
                } catch (err) {
                  reportFixtureError("setup", err);
                  return 1;
                }
              }
              const failureCount = await runner3.runAsync({
                files: this.files,
                options
              });
              if (this.options.enableGlobalTeardown && this.hasGlobalTeardownFixtures()) {
                try {
                  await this.runGlobalTeardown(runner3, { context: context2 });
                } catch (err) {
                  reportFixtureError("teardown", err);
                  return failureCount + 1;
                }
              }
              return failureCount;
            };
            runAsync(runner2).then(done2);
            return runner2;
          };
          Mocha2.prototype.rootHooks = function rootHooks({
            beforeAll = [],
            beforeEach = [],
            afterAll = [],
            afterEach = []
          } = {}) {
            beforeAll = utils2.castArray(beforeAll);
            beforeEach = utils2.castArray(beforeEach);
            afterAll = utils2.castArray(afterAll);
            afterEach = utils2.castArray(afterEach);
            beforeAll.forEach((hook2) => {
              this.suite.beforeAll(hook2);
            });
            beforeEach.forEach((hook2) => {
              this.suite.beforeEach(hook2);
            });
            afterAll.forEach((hook2) => {
              this.suite.afterAll(hook2);
            });
            afterEach.forEach((hook2) => {
              this.suite.afterEach(hook2);
            });
            return this;
          };
          Mocha2.prototype.parallelMode = function parallelMode(enable = true) {
            if (utils2.isBrowser()) {
              throw createUnsupportedError2("parallel mode is only supported in Node.js");
            }
            const parallel = Boolean(enable);
            if (parallel === this.options.parallel && this._lazyLoadFiles && this._runnerClass !== exports2.Runner) {
              return this;
            }
            if (this._state !== mochaStates.INIT) {
              throw createUnsupportedError2(
                "cannot change parallel mode after having called run()"
              );
            }
            this.options.parallel = parallel;
            this._runnerClass = parallel ? require$$18 : exports2.Runner;
            return this.lazyLoadFiles(this._lazyLoadFiles || parallel);
          };
          Mocha2.prototype.lazyLoadFiles = function lazyLoadFiles(enable) {
            this._lazyLoadFiles = enable === true;
            debug2("set lazy load to %s", enable);
            return this;
          };
          Mocha2.prototype.globalSetup = function globalSetup(setupFns = []) {
            setupFns = utils2.castArray(setupFns);
            this.options.globalSetup = setupFns;
            debug2("configured %d global setup functions", setupFns.length);
            return this;
          };
          Mocha2.prototype.globalTeardown = function globalTeardown(teardownFns = []) {
            teardownFns = utils2.castArray(teardownFns);
            this.options.globalTeardown = teardownFns;
            debug2("configured %d global teardown functions", teardownFns.length);
            return this;
          };
          Mocha2.prototype.runGlobalSetup = async function runGlobalSetup(context2 = {}) {
            const { globalSetup } = this.options;
            if (globalSetup && globalSetup.length) {
              debug2("run(): global setup starting");
              await this._runGlobalFixtures(globalSetup, context2);
              debug2("run(): global setup complete");
            }
            return context2;
          };
          Mocha2.prototype.runGlobalTeardown = async function runGlobalTeardown(context2 = {}) {
            const { globalTeardown } = this.options;
            if (globalTeardown && globalTeardown.length) {
              debug2("run(): global teardown starting");
              await this._runGlobalFixtures(globalTeardown, context2);
            }
            debug2("run(): global teardown complete");
            return context2;
          };
          Mocha2.prototype._runGlobalFixtures = async function _runGlobalFixtures(fixtureFns = [], context2 = {}) {
            for await (const fixtureFn of fixtureFns) {
              await fixtureFn.call(context2);
            }
            return context2;
          };
          Mocha2.prototype.enableGlobalSetup = function enableGlobalSetup(enabled = true) {
            this.options.enableGlobalSetup = Boolean(enabled);
            return this;
          };
          Mocha2.prototype.enableGlobalTeardown = function enableGlobalTeardown(enabled = true) {
            this.options.enableGlobalTeardown = Boolean(enabled);
            return this;
          };
          Mocha2.prototype.hasGlobalSetupFixtures = function hasGlobalSetupFixtures() {
            return Boolean(this.options.globalSetup.length);
          };
          Mocha2.prototype.hasGlobalTeardownFixtures = function hasGlobalTeardownFixtures() {
            return Boolean(this.options.globalTeardown.length);
          };
        })(mocha$1, mocha$1.exports);
        return mocha$1.exports;
      }
      var mochaExports = requireMocha();
      var Mocha = /* @__PURE__ */ getDefaultExportFromCjs(mochaExports);
      browser$1$1.stdout = BrowserStdout({ label: false });
      var mocha2 = new Mocha({ reporter: "html" });
      var Date$1 = global$1.Date;
      var setTimeout$1 = global$1.setTimeout;
      var uncaughtExceptionHandlers = [];
      var originalOnerrorHandler = global$1.onerror;
      browser$1$1.removeListener = function(e, fn) {
        if (e === "uncaughtException") {
          if (originalOnerrorHandler) {
            global$1.onerror = originalOnerrorHandler;
          } else {
            global$1.onerror = function() {
            };
          }
          var i = uncaughtExceptionHandlers.indexOf(fn);
          if (i !== -1) {
            uncaughtExceptionHandlers.splice(i, 1);
          }
        }
      };
      browser$1$1.listenerCount = function(name) {
        if (name === "uncaughtException") {
          return uncaughtExceptionHandlers.length;
        }
        return 0;
      };
      browser$1$1.on = function(e, fn) {
        if (e === "uncaughtException") {
          global$1.onerror = function(msg, url, line, col, err) {
            fn(err || new Error(msg + " (" + url + ":" + line + ":" + col + ")"));
            return !mocha2.options.allowUncaught;
          };
          uncaughtExceptionHandlers.push(fn);
        }
      };
      browser$1$1.listeners = function(err) {
        if (err === "uncaughtException") {
          return uncaughtExceptionHandlers;
        }
        return [];
      };
      mocha2.suite.removeAllListeners("pre-require");
      var immediateQueue = [];
      var immediateTimeout;
      function timeslice() {
        var immediateStart = new Date$1().getTime();
        while (immediateQueue.length && new Date$1().getTime() - immediateStart < 100) {
          immediateQueue.shift()();
        }
        if (immediateQueue.length) {
          immediateTimeout = setTimeout$1(timeslice, 0);
        } else {
          immediateTimeout = null;
        }
      }
      Mocha.Runner.immediately = function(callback) {
        immediateQueue.push(callback);
        if (!immediateTimeout) {
          immediateTimeout = setTimeout$1(timeslice, 0);
        }
      };
      mocha2.throwError = function(err) {
        uncaughtExceptionHandlers.forEach(function(fn) {
          fn(err);
        });
        throw err;
      };
      mocha2.ui = function(ui2) {
        Mocha.prototype.ui.call(this, ui2);
        this.suite.emit("pre-require", global$1, null, this);
        return this;
      };
      mocha2.setup = function(opts) {
        if (typeof opts === "string") {
          opts = { ui: opts };
        }
        if (opts.delay === true) {
          this.delay();
        }
        var self2 = this;
        Object.keys(opts).filter(function(opt) {
          return opt !== "delay";
        }).forEach(function(opt) {
          if (Object.prototype.hasOwnProperty.call(opts, opt)) {
            self2[opt](opts[opt]);
          }
        });
        return this;
      };
      mocha2.run = function(fn) {
        var options = mocha2.options;
        mocha2.globals("location");
        var query = parseQuery(global$1.location.search || "");
        if (query.grep) {
          mocha2.grep(query.grep);
        }
        if (query.fgrep) {
          mocha2.fgrep(query.fgrep);
        }
        if (query.invert) {
          mocha2.invert();
        }
        return Mocha.prototype.run.call(mocha2, function(err) {
          var document2 = global$1.document;
          if (document2 && document2.getElementById("mocha") && options.noHighlighting !== true) {
            highlightTags("code");
          }
          if (fn) {
            fn(err);
          }
        });
      };
      Mocha.process = browser$1$1;
      global$1.Mocha = Mocha;
      global$1.mocha = mocha2;
      [
        "describe",
        "context",
        "it",
        "specify",
        "xdescribe",
        "xcontext",
        "xit",
        "xspecify",
        "before",
        "beforeEach",
        "afterEach",
        "after"
      ].forEach(function(key) {
        mocha2[key] = global$1[key];
      });
      return mocha2;
    }));
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports2, module2) {
    "use strict";
    init_define_process();
    module2.exports = function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = /* @__PURE__ */ Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (sym in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = Object.getOwnPropertyDescriptor(obj, sym);
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    };
  }
});

// node_modules/has-tostringtag/shams.js
var require_shams2 = __commonJS({
  "node_modules/has-tostringtag/shams.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var hasSymbols = require_shams();
    module2.exports = function hasToStringTagShams() {
      return hasSymbols() && !!Symbol.toStringTag;
    };
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module2.exports = function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof /* @__PURE__ */ Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    };
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var slice = Array.prototype.slice;
    var toStr = Object.prototype.toString;
    var funcType = "[object Function]";
    module2.exports = function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.call(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slice.call(arguments, 1);
      var bound;
      var binder = function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            args.concat(slice.call(arguments))
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        } else {
          return target.apply(
            that,
            args.concat(slice.call(arguments))
          );
        }
      };
      var boundLength = Math.max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs.push("$" + i);
      }
      bound = Function("binder", "return function (" + boundArgs.join(",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = function Empty2() {
        };
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    };
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/has/src/index.js
var require_src = __commonJS({
  "node_modules/has/src/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var bind = require_function_bind();
    module2.exports = bind.call(Function.call, Object.prototype.hasOwnProperty);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var undefined2;
    var $SyntaxError = SyntaxError;
    var $Function = Function;
    var $TypeError = TypeError;
    var getEvalledConstructor = function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    };
    var $gOPD = Object.getOwnPropertyDescriptor;
    if ($gOPD) {
      try {
        $gOPD({}, "");
      } catch (e) {
        $gOPD = null;
      }
    }
    var throwTypeError = function() {
      throw new $TypeError();
    };
    var ThrowTypeError = $gOPD ? (function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    })() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var getProto = Object.getPrototypeOf || function(x) {
      return x.__proto__;
    };
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": EvalError,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": Object,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": RangeError,
      "%ReferenceError%": ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet
    };
    try {
      null.error;
    } catch (e) {
      errorProto = getProto(getProto(e));
      INTRINSICS["%Error.prototype%"] = errorProto;
    }
    var errorProto;
    var doEval = function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    };
    var LEGACY_ALIASES = {
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_src();
    var $concat = bind.call(Function.call, Array.prototype.concat);
    var $spliceApply = bind.call(Function.apply, Array.prototype.splice);
    var $replace = bind.call(Function.call, String.prototype.replace);
    var $strSlice = bind.call(Function.call, String.prototype.slice);
    var $exec = bind.call(Function.call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    };
    var getBaseIntrinsic = function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    };
    module2.exports = function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void undefined2;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    };
  }
});

// node_modules/call-bind/index.js
var require_call_bind = __commonJS({
  "node_modules/call-bind/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var bind = require_function_bind();
    var GetIntrinsic = require_get_intrinsic();
    var $apply = GetIntrinsic("%Function.prototype.apply%");
    var $call = GetIntrinsic("%Function.prototype.call%");
    var $reflectApply = GetIntrinsic("%Reflect.apply%", true) || bind.call($call, $apply);
    var $gOPD = GetIntrinsic("%Object.getOwnPropertyDescriptor%", true);
    var $defineProperty = GetIntrinsic("%Object.defineProperty%", true);
    var $max = GetIntrinsic("%Math.max%");
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = null;
      }
    }
    module2.exports = function callBind(originalFunction) {
      var func = $reflectApply(bind, $call, arguments);
      if ($gOPD && $defineProperty) {
        var desc = $gOPD(func, "length");
        if (desc.configurable) {
          $defineProperty(
            func,
            "length",
            { value: 1 + $max(0, originalFunction.length - (arguments.length - 1)) }
          );
        }
      }
      return func;
    };
    var applyBind = function applyBind2() {
      return $reflectApply(bind, $apply, arguments);
    };
    if ($defineProperty) {
      $defineProperty(module2.exports, "apply", { value: applyBind });
    } else {
      module2.exports.apply = applyBind;
    }
  }
});

// node_modules/call-bind/callBound.js
var require_callBound = __commonJS({
  "node_modules/call-bind/callBound.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var GetIntrinsic = require_get_intrinsic();
    var callBind = require_call_bind();
    var $indexOf = callBind(GetIntrinsic("String.prototype.indexOf"));
    module2.exports = function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = GetIntrinsic(name, !!allowMissing);
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBind(intrinsic);
      }
      return intrinsic;
    };
  }
});

// node_modules/is-arguments/index.js
var require_is_arguments = __commonJS({
  "node_modules/is-arguments/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var hasToStringTag = require_shams2()();
    var callBound = require_callBound();
    var $toString = callBound("Object.prototype.toString");
    var isStandardArguments = function isArguments(value) {
      if (hasToStringTag && value && typeof value === "object" && Symbol.toStringTag in value) {
        return false;
      }
      return $toString(value) === "[object Arguments]";
    };
    var isLegacyArguments = function isArguments(value) {
      if (isStandardArguments(value)) {
        return true;
      }
      return value !== null && typeof value === "object" && typeof value.length === "number" && value.length >= 0 && $toString(value) !== "[object Array]" && $toString(value.callee) === "[object Function]";
    };
    var supportsStandardArguments = (function() {
      return isStandardArguments(arguments);
    })();
    isStandardArguments.isLegacyArguments = isLegacyArguments;
    module2.exports = supportsStandardArguments ? isStandardArguments : isLegacyArguments;
  }
});

// node_modules/is-generator-function/index.js
var require_is_generator_function = __commonJS({
  "node_modules/is-generator-function/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var toStr = Object.prototype.toString;
    var fnToStr = Function.prototype.toString;
    var isFnRegex = /^\s*(?:function)?\*/;
    var hasToStringTag = require_shams2()();
    var getProto = Object.getPrototypeOf;
    var getGeneratorFunc = function() {
      if (!hasToStringTag) {
        return false;
      }
      try {
        return Function("return function*() {}")();
      } catch (e) {
      }
    };
    var GeneratorFunction;
    module2.exports = function isGeneratorFunction(fn) {
      if (typeof fn !== "function") {
        return false;
      }
      if (isFnRegex.test(fnToStr.call(fn))) {
        return true;
      }
      if (!hasToStringTag) {
        var str = toStr.call(fn);
        return str === "[object GeneratorFunction]";
      }
      if (!getProto) {
        return false;
      }
      if (typeof GeneratorFunction === "undefined") {
        var generatorFunc = getGeneratorFunc();
        GeneratorFunction = generatorFunc ? getProto(generatorFunc) : false;
      }
      return getProto(fn) === GeneratorFunction;
    };
  }
});

// node_modules/is-callable/index.js
var require_is_callable = __commonJS({
  "node_modules/is-callable/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var fnToStr = Function.prototype.toString;
    var reflectApply = typeof Reflect === "object" && Reflect !== null && Reflect.apply;
    var badArrayLike;
    var isCallableMarker;
    if (typeof reflectApply === "function" && typeof Object.defineProperty === "function") {
      try {
        badArrayLike = Object.defineProperty({}, "length", {
          get: function() {
            throw isCallableMarker;
          }
        });
        isCallableMarker = {};
        reflectApply(function() {
          throw 42;
        }, null, badArrayLike);
      } catch (_) {
        if (_ !== isCallableMarker) {
          reflectApply = null;
        }
      }
    } else {
      reflectApply = null;
    }
    var constructorRegex = /^\s*class\b/;
    var isES6ClassFn = function isES6ClassFunction(value) {
      try {
        var fnStr = fnToStr.call(value);
        return constructorRegex.test(fnStr);
      } catch (e) {
        return false;
      }
    };
    var tryFunctionObject = function tryFunctionToStr(value) {
      try {
        if (isES6ClassFn(value)) {
          return false;
        }
        fnToStr.call(value);
        return true;
      } catch (e) {
        return false;
      }
    };
    var toStr = Object.prototype.toString;
    var objectClass = "[object Object]";
    var fnClass = "[object Function]";
    var genClass = "[object GeneratorFunction]";
    var ddaClass = "[object HTMLAllCollection]";
    var ddaClass2 = "[object HTML document.all class]";
    var ddaClass3 = "[object HTMLCollection]";
    var hasToStringTag = typeof Symbol === "function" && !!Symbol.toStringTag;
    var isIE68 = !(0 in [,]);
    var isDDA = function isDocumentDotAll() {
      return false;
    };
    if (typeof document === "object") {
      all = document.all;
      if (toStr.call(all) === toStr.call(document.all)) {
        isDDA = function isDocumentDotAll(value) {
          if ((isIE68 || !value) && (typeof value === "undefined" || typeof value === "object")) {
            try {
              var str = toStr.call(value);
              return (str === ddaClass || str === ddaClass2 || str === ddaClass3 || str === objectClass) && value("") == null;
            } catch (e) {
            }
          }
          return false;
        };
      }
    }
    var all;
    module2.exports = reflectApply ? function isCallable(value) {
      if (isDDA(value)) {
        return true;
      }
      if (!value) {
        return false;
      }
      if (typeof value !== "function" && typeof value !== "object") {
        return false;
      }
      try {
        reflectApply(value, null, badArrayLike);
      } catch (e) {
        if (e !== isCallableMarker) {
          return false;
        }
      }
      return !isES6ClassFn(value) && tryFunctionObject(value);
    } : function isCallable(value) {
      if (isDDA(value)) {
        return true;
      }
      if (!value) {
        return false;
      }
      if (typeof value !== "function" && typeof value !== "object") {
        return false;
      }
      if (hasToStringTag) {
        return tryFunctionObject(value);
      }
      if (isES6ClassFn(value)) {
        return false;
      }
      var strClass = toStr.call(value);
      if (strClass !== fnClass && strClass !== genClass && !/^\[object HTML/.test(strClass)) {
        return false;
      }
      return tryFunctionObject(value);
    };
  }
});

// node_modules/for-each/index.js
var require_for_each = __commonJS({
  "node_modules/for-each/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var isCallable = require_is_callable();
    var toStr = Object.prototype.toString;
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    var forEachArray = function forEachArray2(array, iterator, receiver) {
      for (var i = 0, len = array.length; i < len; i++) {
        if (hasOwnProperty.call(array, i)) {
          if (receiver == null) {
            iterator(array[i], i, array);
          } else {
            iterator.call(receiver, array[i], i, array);
          }
        }
      }
    };
    var forEachString = function forEachString2(string, iterator, receiver) {
      for (var i = 0, len = string.length; i < len; i++) {
        if (receiver == null) {
          iterator(string.charAt(i), i, string);
        } else {
          iterator.call(receiver, string.charAt(i), i, string);
        }
      }
    };
    var forEachObject = function forEachObject2(object, iterator, receiver) {
      for (var k in object) {
        if (hasOwnProperty.call(object, k)) {
          if (receiver == null) {
            iterator(object[k], k, object);
          } else {
            iterator.call(receiver, object[k], k, object);
          }
        }
      }
    };
    var forEach = function forEach2(list, iterator, thisArg) {
      if (!isCallable(iterator)) {
        throw new TypeError("iterator must be a function");
      }
      var receiver;
      if (arguments.length >= 3) {
        receiver = thisArg;
      }
      if (toStr.call(list) === "[object Array]") {
        forEachArray(list, iterator, receiver);
      } else if (typeof list === "string") {
        forEachString(list, iterator, receiver);
      } else {
        forEachObject(list, iterator, receiver);
      }
    };
    module2.exports = forEach;
  }
});

// node_modules/available-typed-arrays/index.js
var require_available_typed_arrays = __commonJS({
  "node_modules/available-typed-arrays/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var possibleNames = [
      "BigInt64Array",
      "BigUint64Array",
      "Float32Array",
      "Float64Array",
      "Int16Array",
      "Int32Array",
      "Int8Array",
      "Uint16Array",
      "Uint32Array",
      "Uint8Array",
      "Uint8ClampedArray"
    ];
    var g = typeof globalThis === "undefined" ? global : globalThis;
    module2.exports = function availableTypedArrays() {
      var out = [];
      for (var i = 0; i < possibleNames.length; i++) {
        if (typeof g[possibleNames[i]] === "function") {
          out[out.length] = possibleNames[i];
        }
      }
      return out;
    };
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var GetIntrinsic = require_get_intrinsic();
    var $gOPD = GetIntrinsic("%Object.getOwnPropertyDescriptor%", true);
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module2.exports = $gOPD;
  }
});

// node_modules/is-typed-array/index.js
var require_is_typed_array = __commonJS({
  "node_modules/is-typed-array/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var forEach = require_for_each();
    var availableTypedArrays = require_available_typed_arrays();
    var callBound = require_callBound();
    var $toString = callBound("Object.prototype.toString");
    var hasToStringTag = require_shams2()();
    var gOPD = require_gopd();
    var g = typeof globalThis === "undefined" ? global : globalThis;
    var typedArrays = availableTypedArrays();
    var $indexOf = callBound("Array.prototype.indexOf", true) || function indexOf(array, value) {
      for (var i = 0; i < array.length; i += 1) {
        if (array[i] === value) {
          return i;
        }
      }
      return -1;
    };
    var $slice = callBound("String.prototype.slice");
    var toStrTags = {};
    var getPrototypeOf = Object.getPrototypeOf;
    if (hasToStringTag && gOPD && getPrototypeOf) {
      forEach(typedArrays, function(typedArray) {
        var arr = new g[typedArray]();
        if (Symbol.toStringTag in arr) {
          var proto = getPrototypeOf(arr);
          var descriptor = gOPD(proto, Symbol.toStringTag);
          if (!descriptor) {
            var superProto = getPrototypeOf(proto);
            descriptor = gOPD(superProto, Symbol.toStringTag);
          }
          toStrTags[typedArray] = descriptor.get;
        }
      });
    }
    var tryTypedArrays = function tryAllTypedArrays(value) {
      var anyTrue = false;
      forEach(toStrTags, function(getter, typedArray) {
        if (!anyTrue) {
          try {
            anyTrue = getter.call(value) === typedArray;
          } catch (e) {
          }
        }
      });
      return anyTrue;
    };
    module2.exports = function isTypedArray(value) {
      if (!value || typeof value !== "object") {
        return false;
      }
      if (!hasToStringTag || !(Symbol.toStringTag in value)) {
        var tag = $slice($toString(value), 8, -1);
        return $indexOf(typedArrays, tag) > -1;
      }
      if (!gOPD) {
        return false;
      }
      return tryTypedArrays(value);
    };
  }
});

// node_modules/which-typed-array/index.js
var require_which_typed_array = __commonJS({
  "node_modules/which-typed-array/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var forEach = require_for_each();
    var availableTypedArrays = require_available_typed_arrays();
    var callBound = require_callBound();
    var gOPD = require_gopd();
    var $toString = callBound("Object.prototype.toString");
    var hasToStringTag = require_shams2()();
    var g = typeof globalThis === "undefined" ? global : globalThis;
    var typedArrays = availableTypedArrays();
    var $slice = callBound("String.prototype.slice");
    var toStrTags = {};
    var getPrototypeOf = Object.getPrototypeOf;
    if (hasToStringTag && gOPD && getPrototypeOf) {
      forEach(typedArrays, function(typedArray) {
        if (typeof g[typedArray] === "function") {
          var arr = new g[typedArray]();
          if (Symbol.toStringTag in arr) {
            var proto = getPrototypeOf(arr);
            var descriptor = gOPD(proto, Symbol.toStringTag);
            if (!descriptor) {
              var superProto = getPrototypeOf(proto);
              descriptor = gOPD(superProto, Symbol.toStringTag);
            }
            toStrTags[typedArray] = descriptor.get;
          }
        }
      });
    }
    var tryTypedArrays = function tryAllTypedArrays(value) {
      var foundName = false;
      forEach(toStrTags, function(getter, typedArray) {
        if (!foundName) {
          try {
            var name = getter.call(value);
            if (name === typedArray) {
              foundName = name;
            }
          } catch (e) {
          }
        }
      });
      return foundName;
    };
    var isTypedArray = require_is_typed_array();
    module2.exports = function whichTypedArray(value) {
      if (!isTypedArray(value)) {
        return false;
      }
      if (!hasToStringTag || !(Symbol.toStringTag in value)) {
        return $slice($toString(value), 8, -1);
      }
      return tryTypedArrays(value);
    };
  }
});

// node_modules/util/support/types.js
var require_types = __commonJS({
  "node_modules/util/support/types.js"(exports2) {
    "use strict";
    init_define_process();
    var isArgumentsObject = require_is_arguments();
    var isGeneratorFunction = require_is_generator_function();
    var whichTypedArray = require_which_typed_array();
    var isTypedArray = require_is_typed_array();
    function uncurryThis(f) {
      return f.call.bind(f);
    }
    var BigIntSupported = typeof BigInt !== "undefined";
    var SymbolSupported = typeof Symbol !== "undefined";
    var ObjectToString = uncurryThis(Object.prototype.toString);
    var numberValue = uncurryThis(Number.prototype.valueOf);
    var stringValue = uncurryThis(String.prototype.valueOf);
    var booleanValue = uncurryThis(Boolean.prototype.valueOf);
    if (BigIntSupported) {
      bigIntValue = uncurryThis(BigInt.prototype.valueOf);
    }
    var bigIntValue;
    if (SymbolSupported) {
      symbolValue = uncurryThis(Symbol.prototype.valueOf);
    }
    var symbolValue;
    function checkBoxedPrimitive(value, prototypeValueOf) {
      if (typeof value !== "object") {
        return false;
      }
      try {
        prototypeValueOf(value);
        return true;
      } catch (e) {
        return false;
      }
    }
    exports2.isArgumentsObject = isArgumentsObject;
    exports2.isGeneratorFunction = isGeneratorFunction;
    exports2.isTypedArray = isTypedArray;
    function isPromise(input) {
      return typeof Promise !== "undefined" && input instanceof Promise || input !== null && typeof input === "object" && typeof input.then === "function" && typeof input.catch === "function";
    }
    exports2.isPromise = isPromise;
    function isArrayBufferView(value) {
      if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
        return ArrayBuffer.isView(value);
      }
      return isTypedArray(value) || isDataView(value);
    }
    exports2.isArrayBufferView = isArrayBufferView;
    function isUint8Array(value) {
      return whichTypedArray(value) === "Uint8Array";
    }
    exports2.isUint8Array = isUint8Array;
    function isUint8ClampedArray(value) {
      return whichTypedArray(value) === "Uint8ClampedArray";
    }
    exports2.isUint8ClampedArray = isUint8ClampedArray;
    function isUint16Array(value) {
      return whichTypedArray(value) === "Uint16Array";
    }
    exports2.isUint16Array = isUint16Array;
    function isUint32Array(value) {
      return whichTypedArray(value) === "Uint32Array";
    }
    exports2.isUint32Array = isUint32Array;
    function isInt8Array(value) {
      return whichTypedArray(value) === "Int8Array";
    }
    exports2.isInt8Array = isInt8Array;
    function isInt16Array(value) {
      return whichTypedArray(value) === "Int16Array";
    }
    exports2.isInt16Array = isInt16Array;
    function isInt32Array(value) {
      return whichTypedArray(value) === "Int32Array";
    }
    exports2.isInt32Array = isInt32Array;
    function isFloat32Array(value) {
      return whichTypedArray(value) === "Float32Array";
    }
    exports2.isFloat32Array = isFloat32Array;
    function isFloat64Array(value) {
      return whichTypedArray(value) === "Float64Array";
    }
    exports2.isFloat64Array = isFloat64Array;
    function isBigInt64Array(value) {
      return whichTypedArray(value) === "BigInt64Array";
    }
    exports2.isBigInt64Array = isBigInt64Array;
    function isBigUint64Array(value) {
      return whichTypedArray(value) === "BigUint64Array";
    }
    exports2.isBigUint64Array = isBigUint64Array;
    function isMapToString(value) {
      return ObjectToString(value) === "[object Map]";
    }
    isMapToString.working = typeof Map !== "undefined" && isMapToString(/* @__PURE__ */ new Map());
    function isMap(value) {
      if (typeof Map === "undefined") {
        return false;
      }
      return isMapToString.working ? isMapToString(value) : value instanceof Map;
    }
    exports2.isMap = isMap;
    function isSetToString(value) {
      return ObjectToString(value) === "[object Set]";
    }
    isSetToString.working = typeof Set !== "undefined" && isSetToString(/* @__PURE__ */ new Set());
    function isSet(value) {
      if (typeof Set === "undefined") {
        return false;
      }
      return isSetToString.working ? isSetToString(value) : value instanceof Set;
    }
    exports2.isSet = isSet;
    function isWeakMapToString(value) {
      return ObjectToString(value) === "[object WeakMap]";
    }
    isWeakMapToString.working = typeof WeakMap !== "undefined" && isWeakMapToString(/* @__PURE__ */ new WeakMap());
    function isWeakMap(value) {
      if (typeof WeakMap === "undefined") {
        return false;
      }
      return isWeakMapToString.working ? isWeakMapToString(value) : value instanceof WeakMap;
    }
    exports2.isWeakMap = isWeakMap;
    function isWeakSetToString(value) {
      return ObjectToString(value) === "[object WeakSet]";
    }
    isWeakSetToString.working = typeof WeakSet !== "undefined" && isWeakSetToString(/* @__PURE__ */ new WeakSet());
    function isWeakSet(value) {
      return isWeakSetToString(value);
    }
    exports2.isWeakSet = isWeakSet;
    function isArrayBufferToString(value) {
      return ObjectToString(value) === "[object ArrayBuffer]";
    }
    isArrayBufferToString.working = typeof ArrayBuffer !== "undefined" && isArrayBufferToString(new ArrayBuffer());
    function isArrayBuffer(value) {
      if (typeof ArrayBuffer === "undefined") {
        return false;
      }
      return isArrayBufferToString.working ? isArrayBufferToString(value) : value instanceof ArrayBuffer;
    }
    exports2.isArrayBuffer = isArrayBuffer;
    function isDataViewToString(value) {
      return ObjectToString(value) === "[object DataView]";
    }
    isDataViewToString.working = typeof ArrayBuffer !== "undefined" && typeof DataView !== "undefined" && isDataViewToString(new DataView(new ArrayBuffer(1), 0, 1));
    function isDataView(value) {
      if (typeof DataView === "undefined") {
        return false;
      }
      return isDataViewToString.working ? isDataViewToString(value) : value instanceof DataView;
    }
    exports2.isDataView = isDataView;
    var SharedArrayBufferCopy = typeof SharedArrayBuffer !== "undefined" ? SharedArrayBuffer : void 0;
    function isSharedArrayBufferToString(value) {
      return ObjectToString(value) === "[object SharedArrayBuffer]";
    }
    function isSharedArrayBuffer(value) {
      if (typeof SharedArrayBufferCopy === "undefined") {
        return false;
      }
      if (typeof isSharedArrayBufferToString.working === "undefined") {
        isSharedArrayBufferToString.working = isSharedArrayBufferToString(new SharedArrayBufferCopy());
      }
      return isSharedArrayBufferToString.working ? isSharedArrayBufferToString(value) : value instanceof SharedArrayBufferCopy;
    }
    exports2.isSharedArrayBuffer = isSharedArrayBuffer;
    function isAsyncFunction(value) {
      return ObjectToString(value) === "[object AsyncFunction]";
    }
    exports2.isAsyncFunction = isAsyncFunction;
    function isMapIterator(value) {
      return ObjectToString(value) === "[object Map Iterator]";
    }
    exports2.isMapIterator = isMapIterator;
    function isSetIterator(value) {
      return ObjectToString(value) === "[object Set Iterator]";
    }
    exports2.isSetIterator = isSetIterator;
    function isGeneratorObject(value) {
      return ObjectToString(value) === "[object Generator]";
    }
    exports2.isGeneratorObject = isGeneratorObject;
    function isWebAssemblyCompiledModule(value) {
      return ObjectToString(value) === "[object WebAssembly.Module]";
    }
    exports2.isWebAssemblyCompiledModule = isWebAssemblyCompiledModule;
    function isNumberObject(value) {
      return checkBoxedPrimitive(value, numberValue);
    }
    exports2.isNumberObject = isNumberObject;
    function isStringObject(value) {
      return checkBoxedPrimitive(value, stringValue);
    }
    exports2.isStringObject = isStringObject;
    function isBooleanObject(value) {
      return checkBoxedPrimitive(value, booleanValue);
    }
    exports2.isBooleanObject = isBooleanObject;
    function isBigIntObject(value) {
      return BigIntSupported && checkBoxedPrimitive(value, bigIntValue);
    }
    exports2.isBigIntObject = isBigIntObject;
    function isSymbolObject(value) {
      return SymbolSupported && checkBoxedPrimitive(value, symbolValue);
    }
    exports2.isSymbolObject = isSymbolObject;
    function isBoxedPrimitive(value) {
      return isNumberObject(value) || isStringObject(value) || isBooleanObject(value) || isBigIntObject(value) || isSymbolObject(value);
    }
    exports2.isBoxedPrimitive = isBoxedPrimitive;
    function isAnyArrayBuffer(value) {
      return typeof Uint8Array !== "undefined" && (isArrayBuffer(value) || isSharedArrayBuffer(value));
    }
    exports2.isAnyArrayBuffer = isAnyArrayBuffer;
    ["isProxy", "isExternal", "isModuleNamespaceObject"].forEach(function(method) {
      Object.defineProperty(exports2, method, {
        enumerable: false,
        value: function() {
          throw new Error(method + " is not supported in userland");
        }
      });
    });
  }
});

// node_modules/util/support/isBufferBrowser.js
var require_isBufferBrowser = __commonJS({
  "node_modules/util/support/isBufferBrowser.js"(exports2, module2) {
    init_define_process();
    module2.exports = function isBuffer(arg) {
      return arg && typeof arg === "object" && typeof arg.copy === "function" && typeof arg.fill === "function" && typeof arg.readUInt8 === "function";
    };
  }
});

// node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS({
  "node_modules/inherits/inherits_browser.js"(exports2, module2) {
    init_define_process();
    if (typeof Object.create === "function") {
      module2.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          ctor.prototype = Object.create(superCtor.prototype, {
            constructor: {
              value: ctor,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
        }
      };
    } else {
      module2.exports = function inherits(ctor, superCtor) {
        if (superCtor) {
          ctor.super_ = superCtor;
          var TempCtor = function() {
          };
          TempCtor.prototype = superCtor.prototype;
          ctor.prototype = new TempCtor();
          ctor.prototype.constructor = ctor;
        }
      };
    }
  }
});

// node_modules/util/util.js
var require_util = __commonJS({
  "node_modules/util/util.js"(exports2) {
    init_define_process();
    var getOwnPropertyDescriptors = Object.getOwnPropertyDescriptors || function getOwnPropertyDescriptors2(obj) {
      var keys = Object.keys(obj);
      var descriptors = {};
      for (var i = 0; i < keys.length; i++) {
        descriptors[keys[i]] = Object.getOwnPropertyDescriptor(obj, keys[i]);
      }
      return descriptors;
    };
    var formatRegExp = /%[sdj%]/g;
    exports2.format = function(f) {
      if (!isString(f)) {
        var objects = [];
        for (var i = 0; i < arguments.length; i++) {
          objects.push(inspect(arguments[i]));
        }
        return objects.join(" ");
      }
      var i = 1;
      var args = arguments;
      var len = args.length;
      var str = String(f).replace(formatRegExp, function(x2) {
        if (x2 === "%%") return "%";
        if (i >= len) return x2;
        switch (x2) {
          case "%s":
            return String(args[i++]);
          case "%d":
            return Number(args[i++]);
          case "%j":
            try {
              return JSON.stringify(args[i++]);
            } catch (_) {
              return "[Circular]";
            }
          default:
            return x2;
        }
      });
      for (var x = args[i]; i < len; x = args[++i]) {
        if (isNull(x) || !isObject(x)) {
          str += " " + x;
        } else {
          str += " " + inspect(x);
        }
      }
      return str;
    };
    exports2.deprecate = function(fn, msg) {
      if (typeof define_process_default !== "undefined" && define_process_default.noDeprecation === true) {
        return fn;
      }
      if (typeof define_process_default === "undefined") {
        return function() {
          return exports2.deprecate(fn, msg).apply(this, arguments);
        };
      }
      var warned = false;
      function deprecated() {
        if (!warned) {
          if (define_process_default.throwDeprecation) {
            throw new Error(msg);
          } else if (define_process_default.traceDeprecation) {
            console.trace(msg);
          } else {
            console.error(msg);
          }
          warned = true;
        }
        return fn.apply(this, arguments);
      }
      return deprecated;
    };
    var debugs = {};
    var debugEnvRegex = /^$/;
    if (define_process_default.env.NODE_DEBUG) {
      debugEnv = define_process_default.env.NODE_DEBUG;
      debugEnv = debugEnv.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase();
      debugEnvRegex = new RegExp("^" + debugEnv + "$", "i");
    }
    var debugEnv;
    exports2.debuglog = function(set) {
      set = set.toUpperCase();
      if (!debugs[set]) {
        if (debugEnvRegex.test(set)) {
          var pid = define_process_default.pid;
          debugs[set] = function() {
            var msg = exports2.format.apply(exports2, arguments);
            console.error("%s %d: %s", set, pid, msg);
          };
        } else {
          debugs[set] = function() {
          };
        }
      }
      return debugs[set];
    };
    function inspect(obj, opts) {
      var ctx = {
        seen: [],
        stylize: stylizeNoColor
      };
      if (arguments.length >= 3) ctx.depth = arguments[2];
      if (arguments.length >= 4) ctx.colors = arguments[3];
      if (isBoolean(opts)) {
        ctx.showHidden = opts;
      } else if (opts) {
        exports2._extend(ctx, opts);
      }
      if (isUndefined(ctx.showHidden)) ctx.showHidden = false;
      if (isUndefined(ctx.depth)) ctx.depth = 2;
      if (isUndefined(ctx.colors)) ctx.colors = false;
      if (isUndefined(ctx.customInspect)) ctx.customInspect = true;
      if (ctx.colors) ctx.stylize = stylizeWithColor;
      return formatValue(ctx, obj, ctx.depth);
    }
    exports2.inspect = inspect;
    inspect.colors = {
      "bold": [1, 22],
      "italic": [3, 23],
      "underline": [4, 24],
      "inverse": [7, 27],
      "white": [37, 39],
      "grey": [90, 39],
      "black": [30, 39],
      "blue": [34, 39],
      "cyan": [36, 39],
      "green": [32, 39],
      "magenta": [35, 39],
      "red": [31, 39],
      "yellow": [33, 39]
    };
    inspect.styles = {
      "special": "cyan",
      "number": "yellow",
      "boolean": "yellow",
      "undefined": "grey",
      "null": "bold",
      "string": "green",
      "date": "magenta",
      // "name": intentionally not styling
      "regexp": "red"
    };
    function stylizeWithColor(str, styleType) {
      var style = inspect.styles[styleType];
      if (style) {
        return "\x1B[" + inspect.colors[style][0] + "m" + str + "\x1B[" + inspect.colors[style][1] + "m";
      } else {
        return str;
      }
    }
    function stylizeNoColor(str, styleType) {
      return str;
    }
    function arrayToHash(array) {
      var hash = {};
      array.forEach(function(val, idx) {
        hash[val] = true;
      });
      return hash;
    }
    function formatValue(ctx, value, recurseTimes) {
      if (ctx.customInspect && value && isFunction(value.inspect) && // Filter out the util module, it's inspect function is special
      value.inspect !== exports2.inspect && // Also filter out any prototype objects using the circular check.
      !(value.constructor && value.constructor.prototype === value)) {
        var ret = value.inspect(recurseTimes, ctx);
        if (!isString(ret)) {
          ret = formatValue(ctx, ret, recurseTimes);
        }
        return ret;
      }
      var primitive = formatPrimitive(ctx, value);
      if (primitive) {
        return primitive;
      }
      var keys = Object.keys(value);
      var visibleKeys = arrayToHash(keys);
      if (ctx.showHidden) {
        keys = Object.getOwnPropertyNames(value);
      }
      if (isError(value) && (keys.indexOf("message") >= 0 || keys.indexOf("description") >= 0)) {
        return formatError(value);
      }
      if (keys.length === 0) {
        if (isFunction(value)) {
          var name = value.name ? ": " + value.name : "";
          return ctx.stylize("[Function" + name + "]", "special");
        }
        if (isRegExp(value)) {
          return ctx.stylize(RegExp.prototype.toString.call(value), "regexp");
        }
        if (isDate(value)) {
          return ctx.stylize(Date.prototype.toString.call(value), "date");
        }
        if (isError(value)) {
          return formatError(value);
        }
      }
      var base = "", array = false, braces = ["{", "}"];
      if (isArray(value)) {
        array = true;
        braces = ["[", "]"];
      }
      if (isFunction(value)) {
        var n = value.name ? ": " + value.name : "";
        base = " [Function" + n + "]";
      }
      if (isRegExp(value)) {
        base = " " + RegExp.prototype.toString.call(value);
      }
      if (isDate(value)) {
        base = " " + Date.prototype.toUTCString.call(value);
      }
      if (isError(value)) {
        base = " " + formatError(value);
      }
      if (keys.length === 0 && (!array || value.length == 0)) {
        return braces[0] + base + braces[1];
      }
      if (recurseTimes < 0) {
        if (isRegExp(value)) {
          return ctx.stylize(RegExp.prototype.toString.call(value), "regexp");
        } else {
          return ctx.stylize("[Object]", "special");
        }
      }
      ctx.seen.push(value);
      var output;
      if (array) {
        output = formatArray(ctx, value, recurseTimes, visibleKeys, keys);
      } else {
        output = keys.map(function(key) {
          return formatProperty(ctx, value, recurseTimes, visibleKeys, key, array);
        });
      }
      ctx.seen.pop();
      return reduceToSingleString(output, base, braces);
    }
    function formatPrimitive(ctx, value) {
      if (isUndefined(value))
        return ctx.stylize("undefined", "undefined");
      if (isString(value)) {
        var simple = "'" + JSON.stringify(value).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
        return ctx.stylize(simple, "string");
      }
      if (isNumber(value))
        return ctx.stylize("" + value, "number");
      if (isBoolean(value))
        return ctx.stylize("" + value, "boolean");
      if (isNull(value))
        return ctx.stylize("null", "null");
    }
    function formatError(value) {
      return "[" + Error.prototype.toString.call(value) + "]";
    }
    function formatArray(ctx, value, recurseTimes, visibleKeys, keys) {
      var output = [];
      for (var i = 0, l = value.length; i < l; ++i) {
        if (hasOwnProperty(value, String(i))) {
          output.push(formatProperty(
            ctx,
            value,
            recurseTimes,
            visibleKeys,
            String(i),
            true
          ));
        } else {
          output.push("");
        }
      }
      keys.forEach(function(key) {
        if (!key.match(/^\d+$/)) {
          output.push(formatProperty(
            ctx,
            value,
            recurseTimes,
            visibleKeys,
            key,
            true
          ));
        }
      });
      return output;
    }
    function formatProperty(ctx, value, recurseTimes, visibleKeys, key, array) {
      var name, str, desc;
      desc = Object.getOwnPropertyDescriptor(value, key) || { value: value[key] };
      if (desc.get) {
        if (desc.set) {
          str = ctx.stylize("[Getter/Setter]", "special");
        } else {
          str = ctx.stylize("[Getter]", "special");
        }
      } else {
        if (desc.set) {
          str = ctx.stylize("[Setter]", "special");
        }
      }
      if (!hasOwnProperty(visibleKeys, key)) {
        name = "[" + key + "]";
      }
      if (!str) {
        if (ctx.seen.indexOf(desc.value) < 0) {
          if (isNull(recurseTimes)) {
            str = formatValue(ctx, desc.value, null);
          } else {
            str = formatValue(ctx, desc.value, recurseTimes - 1);
          }
          if (str.indexOf("\n") > -1) {
            if (array) {
              str = str.split("\n").map(function(line) {
                return "  " + line;
              }).join("\n").slice(2);
            } else {
              str = "\n" + str.split("\n").map(function(line) {
                return "   " + line;
              }).join("\n");
            }
          }
        } else {
          str = ctx.stylize("[Circular]", "special");
        }
      }
      if (isUndefined(name)) {
        if (array && key.match(/^\d+$/)) {
          return str;
        }
        name = JSON.stringify("" + key);
        if (name.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)) {
          name = name.slice(1, -1);
          name = ctx.stylize(name, "name");
        } else {
          name = name.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'");
          name = ctx.stylize(name, "string");
        }
      }
      return name + ": " + str;
    }
    function reduceToSingleString(output, base, braces) {
      var numLinesEst = 0;
      var length = output.reduce(function(prev, cur) {
        numLinesEst++;
        if (cur.indexOf("\n") >= 0) numLinesEst++;
        return prev + cur.replace(/\u001b\[\d\d?m/g, "").length + 1;
      }, 0);
      if (length > 60) {
        return braces[0] + (base === "" ? "" : base + "\n ") + " " + output.join(",\n  ") + " " + braces[1];
      }
      return braces[0] + base + " " + output.join(", ") + " " + braces[1];
    }
    exports2.types = require_types();
    function isArray(ar) {
      return Array.isArray(ar);
    }
    exports2.isArray = isArray;
    function isBoolean(arg) {
      return typeof arg === "boolean";
    }
    exports2.isBoolean = isBoolean;
    function isNull(arg) {
      return arg === null;
    }
    exports2.isNull = isNull;
    function isNullOrUndefined(arg) {
      return arg == null;
    }
    exports2.isNullOrUndefined = isNullOrUndefined;
    function isNumber(arg) {
      return typeof arg === "number";
    }
    exports2.isNumber = isNumber;
    function isString(arg) {
      return typeof arg === "string";
    }
    exports2.isString = isString;
    function isSymbol(arg) {
      return typeof arg === "symbol";
    }
    exports2.isSymbol = isSymbol;
    function isUndefined(arg) {
      return arg === void 0;
    }
    exports2.isUndefined = isUndefined;
    function isRegExp(re) {
      return isObject(re) && objectToString(re) === "[object RegExp]";
    }
    exports2.isRegExp = isRegExp;
    exports2.types.isRegExp = isRegExp;
    function isObject(arg) {
      return typeof arg === "object" && arg !== null;
    }
    exports2.isObject = isObject;
    function isDate(d) {
      return isObject(d) && objectToString(d) === "[object Date]";
    }
    exports2.isDate = isDate;
    exports2.types.isDate = isDate;
    function isError(e) {
      return isObject(e) && (objectToString(e) === "[object Error]" || e instanceof Error);
    }
    exports2.isError = isError;
    exports2.types.isNativeError = isError;
    function isFunction(arg) {
      return typeof arg === "function";
    }
    exports2.isFunction = isFunction;
    function isPrimitive(arg) {
      return arg === null || typeof arg === "boolean" || typeof arg === "number" || typeof arg === "string" || typeof arg === "symbol" || // ES6 symbol
      typeof arg === "undefined";
    }
    exports2.isPrimitive = isPrimitive;
    exports2.isBuffer = require_isBufferBrowser();
    function objectToString(o) {
      return Object.prototype.toString.call(o);
    }
    function pad(n) {
      return n < 10 ? "0" + n.toString(10) : n.toString(10);
    }
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];
    function timestamp4() {
      var d = /* @__PURE__ */ new Date();
      var time = [
        pad(d.getHours()),
        pad(d.getMinutes()),
        pad(d.getSeconds())
      ].join(":");
      return [d.getDate(), months[d.getMonth()], time].join(" ");
    }
    exports2.log = function() {
      console.log("%s - %s", timestamp4(), exports2.format.apply(exports2, arguments));
    };
    exports2.inherits = require_inherits_browser();
    exports2._extend = function(origin, add) {
      if (!add || !isObject(add)) return origin;
      var keys = Object.keys(add);
      var i = keys.length;
      while (i--) {
        origin[keys[i]] = add[keys[i]];
      }
      return origin;
    };
    function hasOwnProperty(obj, prop) {
      return Object.prototype.hasOwnProperty.call(obj, prop);
    }
    var kCustomPromisifiedSymbol = typeof Symbol !== "undefined" ? /* @__PURE__ */ Symbol("util.promisify.custom") : void 0;
    exports2.promisify = function promisify(original) {
      if (typeof original !== "function")
        throw new TypeError('The "original" argument must be of type Function');
      if (kCustomPromisifiedSymbol && original[kCustomPromisifiedSymbol]) {
        var fn = original[kCustomPromisifiedSymbol];
        if (typeof fn !== "function") {
          throw new TypeError('The "util.promisify.custom" argument must be of type Function');
        }
        Object.defineProperty(fn, kCustomPromisifiedSymbol, {
          value: fn,
          enumerable: false,
          writable: false,
          configurable: true
        });
        return fn;
      }
      function fn() {
        var promiseResolve, promiseReject;
        var promise = new Promise(function(resolve, reject) {
          promiseResolve = resolve;
          promiseReject = reject;
        });
        var args = [];
        for (var i = 0; i < arguments.length; i++) {
          args.push(arguments[i]);
        }
        args.push(function(err, value) {
          if (err) {
            promiseReject(err);
          } else {
            promiseResolve(value);
          }
        });
        try {
          original.apply(this, args);
        } catch (err) {
          promiseReject(err);
        }
        return promise;
      }
      Object.setPrototypeOf(fn, Object.getPrototypeOf(original));
      if (kCustomPromisifiedSymbol) Object.defineProperty(fn, kCustomPromisifiedSymbol, {
        value: fn,
        enumerable: false,
        writable: false,
        configurable: true
      });
      return Object.defineProperties(
        fn,
        getOwnPropertyDescriptors(original)
      );
    };
    exports2.promisify.custom = kCustomPromisifiedSymbol;
    function callbackifyOnRejected(reason, cb) {
      if (!reason) {
        var newReason = new Error("Promise was rejected with a falsy value");
        newReason.reason = reason;
        reason = newReason;
      }
      return cb(reason);
    }
    function callbackify(original) {
      if (typeof original !== "function") {
        throw new TypeError('The "original" argument must be of type Function');
      }
      function callbackified() {
        var args = [];
        for (var i = 0; i < arguments.length; i++) {
          args.push(arguments[i]);
        }
        var maybeCb = args.pop();
        if (typeof maybeCb !== "function") {
          throw new TypeError("The last argument must be of type Function");
        }
        var self2 = this;
        var cb = function() {
          return maybeCb.apply(self2, arguments);
        };
        original.apply(this, args).then(
          function(ret) {
            define_process_default.nextTick(cb.bind(null, null, ret));
          },
          function(rej) {
            define_process_default.nextTick(callbackifyOnRejected.bind(null, rej, cb));
          }
        );
      }
      Object.setPrototypeOf(callbackified, Object.getPrototypeOf(original));
      Object.defineProperties(
        callbackified,
        getOwnPropertyDescriptors(original)
      );
      return callbackified;
    }
    exports2.callbackify = callbackify;
  }
});

// node_modules/assert/build/internal/errors.js
var require_errors = __commonJS({
  "node_modules/assert/build/internal/errors.js"(exports2, module2) {
    "use strict";
    init_define_process();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    function _defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
      }
    }
    function _createClass(Constructor, protoProps, staticProps) {
      if (protoProps) _defineProperties(Constructor.prototype, protoProps);
      if (staticProps) _defineProperties(Constructor, staticProps);
      Object.defineProperty(Constructor, "prototype", { writable: false });
      return Constructor;
    }
    function _toPropertyKey(arg) {
      var key = _toPrimitive(arg, "string");
      return _typeof(key) === "symbol" ? key : String(key);
    }
    function _toPrimitive(input, hint) {
      if (_typeof(input) !== "object" || input === null) return input;
      var prim = input[Symbol.toPrimitive];
      if (prim !== void 0) {
        var res = prim.call(input, hint || "default");
        if (_typeof(res) !== "object") return res;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (hint === "string" ? String : Number)(input);
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function _inherits(subClass, superClass) {
      if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
      }
      subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } });
      Object.defineProperty(subClass, "prototype", { writable: false });
      if (superClass) _setPrototypeOf(subClass, superClass);
    }
    function _setPrototypeOf(o, p) {
      _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf2(o2, p2) {
        o2.__proto__ = p2;
        return o2;
      };
      return _setPrototypeOf(o, p);
    }
    function _createSuper(Derived) {
      var hasNativeReflectConstruct = _isNativeReflectConstruct();
      return function _createSuperInternal() {
        var Super = _getPrototypeOf(Derived), result;
        if (hasNativeReflectConstruct) {
          var NewTarget = _getPrototypeOf(this).constructor;
          result = Reflect.construct(Super, arguments, NewTarget);
        } else {
          result = Super.apply(this, arguments);
        }
        return _possibleConstructorReturn(this, result);
      };
    }
    function _possibleConstructorReturn(self2, call) {
      if (call && (_typeof(call) === "object" || typeof call === "function")) {
        return call;
      } else if (call !== void 0) {
        throw new TypeError("Derived constructors may only return object or undefined");
      }
      return _assertThisInitialized(self2);
    }
    function _assertThisInitialized(self2) {
      if (self2 === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return self2;
    }
    function _isNativeReflectConstruct() {
      if (typeof Reflect === "undefined" || !Reflect.construct) return false;
      if (Reflect.construct.sham) return false;
      if (typeof Proxy === "function") return true;
      try {
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
        return true;
      } catch (e) {
        return false;
      }
    }
    function _getPrototypeOf(o) {
      _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf2(o2) {
        return o2.__proto__ || Object.getPrototypeOf(o2);
      };
      return _getPrototypeOf(o);
    }
    var codes = {};
    var assert2;
    var util;
    function createErrorType(code2, message, Base) {
      if (!Base) {
        Base = Error;
      }
      function getMessage(arg1, arg2, arg3) {
        if (typeof message === "string") {
          return message;
        } else {
          return message(arg1, arg2, arg3);
        }
      }
      var NodeError = /* @__PURE__ */ (function(_Base) {
        _inherits(NodeError2, _Base);
        var _super = _createSuper(NodeError2);
        function NodeError2(arg1, arg2, arg3) {
          var _this;
          _classCallCheck(this, NodeError2);
          _this = _super.call(this, getMessage(arg1, arg2, arg3));
          _this.code = code2;
          return _this;
        }
        return _createClass(NodeError2);
      })(Base);
      codes[code2] = NodeError;
    }
    function oneOf(expected, thing) {
      if (Array.isArray(expected)) {
        var len = expected.length;
        expected = expected.map(function(i) {
          return String(i);
        });
        if (len > 2) {
          return "one of ".concat(thing, " ").concat(expected.slice(0, len - 1).join(", "), ", or ") + expected[len - 1];
        } else if (len === 2) {
          return "one of ".concat(thing, " ").concat(expected[0], " or ").concat(expected[1]);
        } else {
          return "of ".concat(thing, " ").concat(expected[0]);
        }
      } else {
        return "of ".concat(thing, " ").concat(String(expected));
      }
    }
    function startsWith(str, search, pos) {
      return str.substr(!pos || pos < 0 ? 0 : +pos, search.length) === search;
    }
    function endsWith(str, search, this_len) {
      if (this_len === void 0 || this_len > str.length) {
        this_len = str.length;
      }
      return str.substring(this_len - search.length, this_len) === search;
    }
    function includes(str, search, start) {
      if (typeof start !== "number") {
        start = 0;
      }
      if (start + search.length > str.length) {
        return false;
      } else {
        return str.indexOf(search, start) !== -1;
      }
    }
    createErrorType("ERR_AMBIGUOUS_ARGUMENT", 'The "%s" argument is ambiguous. %s', TypeError);
    createErrorType("ERR_INVALID_ARG_TYPE", function(name, expected, actual) {
      if (assert2 === void 0) assert2 = require_assert();
      assert2(typeof name === "string", "'name' must be a string");
      var determiner;
      if (typeof expected === "string" && startsWith(expected, "not ")) {
        determiner = "must not be";
        expected = expected.replace(/^not /, "");
      } else {
        determiner = "must be";
      }
      var msg;
      if (endsWith(name, " argument")) {
        msg = "The ".concat(name, " ").concat(determiner, " ").concat(oneOf(expected, "type"));
      } else {
        var type = includes(name, ".") ? "property" : "argument";
        msg = 'The "'.concat(name, '" ').concat(type, " ").concat(determiner, " ").concat(oneOf(expected, "type"));
      }
      msg += ". Received type ".concat(_typeof(actual));
      return msg;
    }, TypeError);
    createErrorType("ERR_INVALID_ARG_VALUE", function(name, value) {
      var reason = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "is invalid";
      if (util === void 0) util = require_util();
      var inspected = util.inspect(value);
      if (inspected.length > 128) {
        inspected = "".concat(inspected.slice(0, 128), "...");
      }
      return "The argument '".concat(name, "' ").concat(reason, ". Received ").concat(inspected);
    }, TypeError, RangeError);
    createErrorType("ERR_INVALID_RETURN_VALUE", function(input, name, value) {
      var type;
      if (value && value.constructor && value.constructor.name) {
        type = "instance of ".concat(value.constructor.name);
      } else {
        type = "type ".concat(_typeof(value));
      }
      return "Expected ".concat(input, ' to be returned from the "').concat(name, '"') + " function but got ".concat(type, ".");
    }, TypeError);
    createErrorType("ERR_MISSING_ARGS", function() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      if (assert2 === void 0) assert2 = require_assert();
      assert2(args.length > 0, "At least one arg needs to be specified");
      var msg = "The ";
      var len = args.length;
      args = args.map(function(a) {
        return '"'.concat(a, '"');
      });
      switch (len) {
        case 1:
          msg += "".concat(args[0], " argument");
          break;
        case 2:
          msg += "".concat(args[0], " and ").concat(args[1], " arguments");
          break;
        default:
          msg += args.slice(0, len - 1).join(", ");
          msg += ", and ".concat(args[len - 1], " arguments");
          break;
      }
      return "".concat(msg, " must be specified");
    }, TypeError);
    module2.exports.codes = codes;
  }
});

// node_modules/assert/build/internal/assert/assertion_error.js
var require_assertion_error = __commonJS({
  "node_modules/assert/build/internal/assert/assertion_error.js"(exports2, module2) {
    "use strict";
    init_define_process();
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    function _defineProperty(obj, key, value) {
      key = _toPropertyKey(key);
      if (key in obj) {
        Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
      } else {
        obj[key] = value;
      }
      return obj;
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function _defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
      }
    }
    function _createClass(Constructor, protoProps, staticProps) {
      if (protoProps) _defineProperties(Constructor.prototype, protoProps);
      if (staticProps) _defineProperties(Constructor, staticProps);
      Object.defineProperty(Constructor, "prototype", { writable: false });
      return Constructor;
    }
    function _toPropertyKey(arg) {
      var key = _toPrimitive(arg, "string");
      return _typeof(key) === "symbol" ? key : String(key);
    }
    function _toPrimitive(input, hint) {
      if (_typeof(input) !== "object" || input === null) return input;
      var prim = input[Symbol.toPrimitive];
      if (prim !== void 0) {
        var res = prim.call(input, hint || "default");
        if (_typeof(res) !== "object") return res;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (hint === "string" ? String : Number)(input);
    }
    function _inherits(subClass, superClass) {
      if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
      }
      subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } });
      Object.defineProperty(subClass, "prototype", { writable: false });
      if (superClass) _setPrototypeOf(subClass, superClass);
    }
    function _createSuper(Derived) {
      var hasNativeReflectConstruct = _isNativeReflectConstruct();
      return function _createSuperInternal() {
        var Super = _getPrototypeOf(Derived), result;
        if (hasNativeReflectConstruct) {
          var NewTarget = _getPrototypeOf(this).constructor;
          result = Reflect.construct(Super, arguments, NewTarget);
        } else {
          result = Super.apply(this, arguments);
        }
        return _possibleConstructorReturn(this, result);
      };
    }
    function _possibleConstructorReturn(self2, call) {
      if (call && (_typeof(call) === "object" || typeof call === "function")) {
        return call;
      } else if (call !== void 0) {
        throw new TypeError("Derived constructors may only return object or undefined");
      }
      return _assertThisInitialized(self2);
    }
    function _assertThisInitialized(self2) {
      if (self2 === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return self2;
    }
    function _wrapNativeSuper(Class) {
      var _cache = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
      _wrapNativeSuper = function _wrapNativeSuper2(Class2) {
        if (Class2 === null || !_isNativeFunction(Class2)) return Class2;
        if (typeof Class2 !== "function") {
          throw new TypeError("Super expression must either be null or a function");
        }
        if (typeof _cache !== "undefined") {
          if (_cache.has(Class2)) return _cache.get(Class2);
          _cache.set(Class2, Wrapper);
        }
        function Wrapper() {
          return _construct(Class2, arguments, _getPrototypeOf(this).constructor);
        }
        Wrapper.prototype = Object.create(Class2.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } });
        return _setPrototypeOf(Wrapper, Class2);
      };
      return _wrapNativeSuper(Class);
    }
    function _construct(Parent, args, Class) {
      if (_isNativeReflectConstruct()) {
        _construct = Reflect.construct.bind();
      } else {
        _construct = function _construct2(Parent2, args2, Class2) {
          var a = [null];
          a.push.apply(a, args2);
          var Constructor = Function.bind.apply(Parent2, a);
          var instance = new Constructor();
          if (Class2) _setPrototypeOf(instance, Class2.prototype);
          return instance;
        };
      }
      return _construct.apply(null, arguments);
    }
    function _isNativeReflectConstruct() {
      if (typeof Reflect === "undefined" || !Reflect.construct) return false;
      if (Reflect.construct.sham) return false;
      if (typeof Proxy === "function") return true;
      try {
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
        return true;
      } catch (e) {
        return false;
      }
    }
    function _isNativeFunction(fn) {
      return Function.toString.call(fn).indexOf("[native code]") !== -1;
    }
    function _setPrototypeOf(o, p) {
      _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf2(o2, p2) {
        o2.__proto__ = p2;
        return o2;
      };
      return _setPrototypeOf(o, p);
    }
    function _getPrototypeOf(o) {
      _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf2(o2) {
        return o2.__proto__ || Object.getPrototypeOf(o2);
      };
      return _getPrototypeOf(o);
    }
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    var _require = require_util();
    var inspect = _require.inspect;
    var _require2 = require_errors();
    var ERR_INVALID_ARG_TYPE = _require2.codes.ERR_INVALID_ARG_TYPE;
    function endsWith(str, search, this_len) {
      if (this_len === void 0 || this_len > str.length) {
        this_len = str.length;
      }
      return str.substring(this_len - search.length, this_len) === search;
    }
    function repeat(str, count) {
      count = Math.floor(count);
      if (str.length == 0 || count == 0) return "";
      var maxCount = str.length * count;
      count = Math.floor(Math.log(count) / Math.log(2));
      while (count) {
        str += str;
        count--;
      }
      str += str.substring(0, maxCount - str.length);
      return str;
    }
    var blue = "";
    var green = "";
    var red = "";
    var white = "";
    var kReadableOperator = {
      deepStrictEqual: "Expected values to be strictly deep-equal:",
      strictEqual: "Expected values to be strictly equal:",
      strictEqualObject: 'Expected "actual" to be reference-equal to "expected":',
      deepEqual: "Expected values to be loosely deep-equal:",
      equal: "Expected values to be loosely equal:",
      notDeepStrictEqual: 'Expected "actual" not to be strictly deep-equal to:',
      notStrictEqual: 'Expected "actual" to be strictly unequal to:',
      notStrictEqualObject: 'Expected "actual" not to be reference-equal to "expected":',
      notDeepEqual: 'Expected "actual" not to be loosely deep-equal to:',
      notEqual: 'Expected "actual" to be loosely unequal to:',
      notIdentical: "Values identical but not reference-equal:"
    };
    var kMaxShortLength = 10;
    function copyError(source) {
      var keys = Object.keys(source);
      var target = Object.create(Object.getPrototypeOf(source));
      keys.forEach(function(key) {
        target[key] = source[key];
      });
      Object.defineProperty(target, "message", {
        value: source.message
      });
      return target;
    }
    function inspectValue(val) {
      return inspect(val, {
        compact: false,
        customInspect: false,
        depth: 1e3,
        maxArrayLength: Infinity,
        // Assert compares only enumerable properties (with a few exceptions).
        showHidden: false,
        // Having a long line as error is better than wrapping the line for
        // comparison for now.
        // TODO(BridgeAR): `breakLength` should be limited as soon as soon as we
        // have meta information about the inspected properties (i.e., know where
        // in what line the property starts and ends).
        breakLength: Infinity,
        // Assert does not detect proxies currently.
        showProxy: false,
        sorted: true,
        // Inspect getters as we also check them when comparing entries.
        getters: true
      });
    }
    function createErrDiff(actual, expected, operator) {
      var other = "";
      var res = "";
      var lastPos = 0;
      var end = "";
      var skipped = false;
      var actualInspected = inspectValue(actual);
      var actualLines = actualInspected.split("\n");
      var expectedLines = inspectValue(expected).split("\n");
      var i = 0;
      var indicator = "";
      if (operator === "strictEqual" && _typeof(actual) === "object" && _typeof(expected) === "object" && actual !== null && expected !== null) {
        operator = "strictEqualObject";
      }
      if (actualLines.length === 1 && expectedLines.length === 1 && actualLines[0] !== expectedLines[0]) {
        var inputLength = actualLines[0].length + expectedLines[0].length;
        if (inputLength <= kMaxShortLength) {
          if ((_typeof(actual) !== "object" || actual === null) && (_typeof(expected) !== "object" || expected === null) && (actual !== 0 || expected !== 0)) {
            return "".concat(kReadableOperator[operator], "\n\n") + "".concat(actualLines[0], " !== ").concat(expectedLines[0], "\n");
          }
        } else if (operator !== "strictEqualObject") {
          var maxLength = define_process_default.stderr && define_process_default.stderr.isTTY ? define_process_default.stderr.columns : 80;
          if (inputLength < maxLength) {
            while (actualLines[0][i] === expectedLines[0][i]) {
              i++;
            }
            if (i > 2) {
              indicator = "\n  ".concat(repeat(" ", i), "^");
              i = 0;
            }
          }
        }
      }
      var a = actualLines[actualLines.length - 1];
      var b = expectedLines[expectedLines.length - 1];
      while (a === b) {
        if (i++ < 2) {
          end = "\n  ".concat(a).concat(end);
        } else {
          other = a;
        }
        actualLines.pop();
        expectedLines.pop();
        if (actualLines.length === 0 || expectedLines.length === 0) break;
        a = actualLines[actualLines.length - 1];
        b = expectedLines[expectedLines.length - 1];
      }
      var maxLines = Math.max(actualLines.length, expectedLines.length);
      if (maxLines === 0) {
        var _actualLines = actualInspected.split("\n");
        if (_actualLines.length > 30) {
          _actualLines[26] = "".concat(blue, "...").concat(white);
          while (_actualLines.length > 27) {
            _actualLines.pop();
          }
        }
        return "".concat(kReadableOperator.notIdentical, "\n\n").concat(_actualLines.join("\n"), "\n");
      }
      if (i > 3) {
        end = "\n".concat(blue, "...").concat(white).concat(end);
        skipped = true;
      }
      if (other !== "") {
        end = "\n  ".concat(other).concat(end);
        other = "";
      }
      var printedLines = 0;
      var msg = kReadableOperator[operator] + "\n".concat(green, "+ actual").concat(white, " ").concat(red, "- expected").concat(white);
      var skippedMsg = " ".concat(blue, "...").concat(white, " Lines skipped");
      for (i = 0; i < maxLines; i++) {
        var cur = i - lastPos;
        if (actualLines.length < i + 1) {
          if (cur > 1 && i > 2) {
            if (cur > 4) {
              res += "\n".concat(blue, "...").concat(white);
              skipped = true;
            } else if (cur > 3) {
              res += "\n  ".concat(expectedLines[i - 2]);
              printedLines++;
            }
            res += "\n  ".concat(expectedLines[i - 1]);
            printedLines++;
          }
          lastPos = i;
          other += "\n".concat(red, "-").concat(white, " ").concat(expectedLines[i]);
          printedLines++;
        } else if (expectedLines.length < i + 1) {
          if (cur > 1 && i > 2) {
            if (cur > 4) {
              res += "\n".concat(blue, "...").concat(white);
              skipped = true;
            } else if (cur > 3) {
              res += "\n  ".concat(actualLines[i - 2]);
              printedLines++;
            }
            res += "\n  ".concat(actualLines[i - 1]);
            printedLines++;
          }
          lastPos = i;
          res += "\n".concat(green, "+").concat(white, " ").concat(actualLines[i]);
          printedLines++;
        } else {
          var expectedLine = expectedLines[i];
          var actualLine = actualLines[i];
          var divergingLines = actualLine !== expectedLine && (!endsWith(actualLine, ",") || actualLine.slice(0, -1) !== expectedLine);
          if (divergingLines && endsWith(expectedLine, ",") && expectedLine.slice(0, -1) === actualLine) {
            divergingLines = false;
            actualLine += ",";
          }
          if (divergingLines) {
            if (cur > 1 && i > 2) {
              if (cur > 4) {
                res += "\n".concat(blue, "...").concat(white);
                skipped = true;
              } else if (cur > 3) {
                res += "\n  ".concat(actualLines[i - 2]);
                printedLines++;
              }
              res += "\n  ".concat(actualLines[i - 1]);
              printedLines++;
            }
            lastPos = i;
            res += "\n".concat(green, "+").concat(white, " ").concat(actualLine);
            other += "\n".concat(red, "-").concat(white, " ").concat(expectedLine);
            printedLines += 2;
          } else {
            res += other;
            other = "";
            if (cur === 1 || i === 0) {
              res += "\n  ".concat(actualLine);
              printedLines++;
            }
          }
        }
        if (printedLines > 20 && i < maxLines - 2) {
          return "".concat(msg).concat(skippedMsg, "\n").concat(res, "\n").concat(blue, "...").concat(white).concat(other, "\n") + "".concat(blue, "...").concat(white);
        }
      }
      return "".concat(msg).concat(skipped ? skippedMsg : "", "\n").concat(res).concat(other).concat(end).concat(indicator);
    }
    var AssertionError = /* @__PURE__ */ (function(_Error, _inspect$custom) {
      _inherits(AssertionError2, _Error);
      var _super = _createSuper(AssertionError2);
      function AssertionError2(options) {
        var _this;
        _classCallCheck(this, AssertionError2);
        if (_typeof(options) !== "object" || options === null) {
          throw new ERR_INVALID_ARG_TYPE("options", "Object", options);
        }
        var message = options.message, operator = options.operator, stackStartFn = options.stackStartFn;
        var actual = options.actual, expected = options.expected;
        var limit = Error.stackTraceLimit;
        Error.stackTraceLimit = 0;
        if (message != null) {
          _this = _super.call(this, String(message));
        } else {
          if (define_process_default.stderr && define_process_default.stderr.isTTY) {
            if (define_process_default.stderr && define_process_default.stderr.getColorDepth && define_process_default.stderr.getColorDepth() !== 1) {
              blue = "\x1B[34m";
              green = "\x1B[32m";
              white = "\x1B[39m";
              red = "\x1B[31m";
            } else {
              blue = "";
              green = "";
              white = "";
              red = "";
            }
          }
          if (_typeof(actual) === "object" && actual !== null && _typeof(expected) === "object" && expected !== null && "stack" in actual && actual instanceof Error && "stack" in expected && expected instanceof Error) {
            actual = copyError(actual);
            expected = copyError(expected);
          }
          if (operator === "deepStrictEqual" || operator === "strictEqual") {
            _this = _super.call(this, createErrDiff(actual, expected, operator));
          } else if (operator === "notDeepStrictEqual" || operator === "notStrictEqual") {
            var base = kReadableOperator[operator];
            var res = inspectValue(actual).split("\n");
            if (operator === "notStrictEqual" && _typeof(actual) === "object" && actual !== null) {
              base = kReadableOperator.notStrictEqualObject;
            }
            if (res.length > 30) {
              res[26] = "".concat(blue, "...").concat(white);
              while (res.length > 27) {
                res.pop();
              }
            }
            if (res.length === 1) {
              _this = _super.call(this, "".concat(base, " ").concat(res[0]));
            } else {
              _this = _super.call(this, "".concat(base, "\n\n").concat(res.join("\n"), "\n"));
            }
          } else {
            var _res = inspectValue(actual);
            var other = "";
            var knownOperators = kReadableOperator[operator];
            if (operator === "notDeepEqual" || operator === "notEqual") {
              _res = "".concat(kReadableOperator[operator], "\n\n").concat(_res);
              if (_res.length > 1024) {
                _res = "".concat(_res.slice(0, 1021), "...");
              }
            } else {
              other = "".concat(inspectValue(expected));
              if (_res.length > 512) {
                _res = "".concat(_res.slice(0, 509), "...");
              }
              if (other.length > 512) {
                other = "".concat(other.slice(0, 509), "...");
              }
              if (operator === "deepEqual" || operator === "equal") {
                _res = "".concat(knownOperators, "\n\n").concat(_res, "\n\nshould equal\n\n");
              } else {
                other = " ".concat(operator, " ").concat(other);
              }
            }
            _this = _super.call(this, "".concat(_res).concat(other));
          }
        }
        Error.stackTraceLimit = limit;
        _this.generatedMessage = !message;
        Object.defineProperty(_assertThisInitialized(_this), "name", {
          value: "AssertionError [ERR_ASSERTION]",
          enumerable: false,
          writable: true,
          configurable: true
        });
        _this.code = "ERR_ASSERTION";
        _this.actual = actual;
        _this.expected = expected;
        _this.operator = operator;
        if (Error.captureStackTrace) {
          Error.captureStackTrace(_assertThisInitialized(_this), stackStartFn);
        }
        _this.stack;
        _this.name = "AssertionError";
        return _possibleConstructorReturn(_this);
      }
      _createClass(AssertionError2, [{
        key: "toString",
        value: function toString() {
          return "".concat(this.name, " [").concat(this.code, "]: ").concat(this.message);
        }
      }, {
        key: _inspect$custom,
        value: function value(recurseTimes, ctx) {
          return inspect(this, _objectSpread(_objectSpread({}, ctx), {}, {
            customInspect: false,
            depth: 0
          }));
        }
      }]);
      return AssertionError2;
    })(/* @__PURE__ */ _wrapNativeSuper(Error), inspect.custom);
    module2.exports = AssertionError;
  }
});

// node_modules/object-keys/isArguments.js
var require_isArguments = __commonJS({
  "node_modules/object-keys/isArguments.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var toStr = Object.prototype.toString;
    module2.exports = function isArguments(value) {
      var str = toStr.call(value);
      var isArgs = str === "[object Arguments]";
      if (!isArgs) {
        isArgs = str !== "[object Array]" && value !== null && typeof value === "object" && typeof value.length === "number" && value.length >= 0 && toStr.call(value.callee) === "[object Function]";
      }
      return isArgs;
    };
  }
});

// node_modules/object-keys/implementation.js
var require_implementation2 = __commonJS({
  "node_modules/object-keys/implementation.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var keysShim;
    if (!Object.keys) {
      has = Object.prototype.hasOwnProperty;
      toStr = Object.prototype.toString;
      isArgs = require_isArguments();
      isEnumerable = Object.prototype.propertyIsEnumerable;
      hasDontEnumBug = !isEnumerable.call({ toString: null }, "toString");
      hasProtoEnumBug = isEnumerable.call(function() {
      }, "prototype");
      dontEnums = [
        "toString",
        "toLocaleString",
        "valueOf",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "constructor"
      ];
      equalsConstructorPrototype = function(o) {
        var ctor = o.constructor;
        return ctor && ctor.prototype === o;
      };
      excludedKeys = {
        $applicationCache: true,
        $console: true,
        $external: true,
        $frame: true,
        $frameElement: true,
        $frames: true,
        $innerHeight: true,
        $innerWidth: true,
        $onmozfullscreenchange: true,
        $onmozfullscreenerror: true,
        $outerHeight: true,
        $outerWidth: true,
        $pageXOffset: true,
        $pageYOffset: true,
        $parent: true,
        $scrollLeft: true,
        $scrollTop: true,
        $scrollX: true,
        $scrollY: true,
        $self: true,
        $webkitIndexedDB: true,
        $webkitStorageInfo: true,
        $window: true
      };
      hasAutomationEqualityBug = (function() {
        if (typeof window === "undefined") {
          return false;
        }
        for (var k in window) {
          try {
            if (!excludedKeys["$" + k] && has.call(window, k) && window[k] !== null && typeof window[k] === "object") {
              try {
                equalsConstructorPrototype(window[k]);
              } catch (e) {
                return true;
              }
            }
          } catch (e) {
            return true;
          }
        }
        return false;
      })();
      equalsConstructorPrototypeIfNotBuggy = function(o) {
        if (typeof window === "undefined" || !hasAutomationEqualityBug) {
          return equalsConstructorPrototype(o);
        }
        try {
          return equalsConstructorPrototype(o);
        } catch (e) {
          return false;
        }
      };
      keysShim = function keys(object) {
        var isObject = object !== null && typeof object === "object";
        var isFunction = toStr.call(object) === "[object Function]";
        var isArguments = isArgs(object);
        var isString = isObject && toStr.call(object) === "[object String]";
        var theKeys = [];
        if (!isObject && !isFunction && !isArguments) {
          throw new TypeError("Object.keys called on a non-object");
        }
        var skipProto = hasProtoEnumBug && isFunction;
        if (isString && object.length > 0 && !has.call(object, 0)) {
          for (var i = 0; i < object.length; ++i) {
            theKeys.push(String(i));
          }
        }
        if (isArguments && object.length > 0) {
          for (var j = 0; j < object.length; ++j) {
            theKeys.push(String(j));
          }
        } else {
          for (var name in object) {
            if (!(skipProto && name === "prototype") && has.call(object, name)) {
              theKeys.push(String(name));
            }
          }
        }
        if (hasDontEnumBug) {
          var skipConstructor = equalsConstructorPrototypeIfNotBuggy(object);
          for (var k = 0; k < dontEnums.length; ++k) {
            if (!(skipConstructor && dontEnums[k] === "constructor") && has.call(object, dontEnums[k])) {
              theKeys.push(dontEnums[k]);
            }
          }
        }
        return theKeys;
      };
    }
    var has;
    var toStr;
    var isArgs;
    var isEnumerable;
    var hasDontEnumBug;
    var hasProtoEnumBug;
    var dontEnums;
    var equalsConstructorPrototype;
    var excludedKeys;
    var hasAutomationEqualityBug;
    var equalsConstructorPrototypeIfNotBuggy;
    module2.exports = keysShim;
  }
});

// node_modules/object-keys/index.js
var require_object_keys = __commonJS({
  "node_modules/object-keys/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var slice = Array.prototype.slice;
    var isArgs = require_isArguments();
    var origKeys = Object.keys;
    var keysShim = origKeys ? function keys(o) {
      return origKeys(o);
    } : require_implementation2();
    var originalKeys = Object.keys;
    keysShim.shim = function shimObjectKeys() {
      if (Object.keys) {
        var keysWorksWithArguments = (function() {
          var args = Object.keys(arguments);
          return args && args.length === arguments.length;
        })(1, 2);
        if (!keysWorksWithArguments) {
          Object.keys = function keys(object) {
            if (isArgs(object)) {
              return originalKeys(slice.call(object));
            }
            return originalKeys(object);
          };
        }
      } else {
        Object.keys = keysShim;
      }
      return Object.keys || keysShim;
    };
    module2.exports = keysShim;
  }
});

// node_modules/object.assign/implementation.js
var require_implementation3 = __commonJS({
  "node_modules/object.assign/implementation.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var objectKeys = require_object_keys();
    var hasSymbols = require_shams()();
    var callBound = require_callBound();
    var toObject = Object;
    var $push = callBound("Array.prototype.push");
    var $propIsEnumerable = callBound("Object.prototype.propertyIsEnumerable");
    var originalGetSymbols = hasSymbols ? Object.getOwnPropertySymbols : null;
    module2.exports = function assign(target, source1) {
      if (target == null) {
        throw new TypeError("target must be an object");
      }
      var to = toObject(target);
      if (arguments.length === 1) {
        return to;
      }
      for (var s = 1; s < arguments.length; ++s) {
        var from = toObject(arguments[s]);
        var keys = objectKeys(from);
        var getSymbols = hasSymbols && (Object.getOwnPropertySymbols || originalGetSymbols);
        if (getSymbols) {
          var syms = getSymbols(from);
          for (var j = 0; j < syms.length; ++j) {
            var key = syms[j];
            if ($propIsEnumerable(from, key)) {
              $push(keys, key);
            }
          }
        }
        for (var i = 0; i < keys.length; ++i) {
          var nextKey = keys[i];
          if ($propIsEnumerable(from, nextKey)) {
            var propValue = from[nextKey];
            to[nextKey] = propValue;
          }
        }
      }
      return to;
    };
  }
});

// node_modules/object.assign/polyfill.js
var require_polyfill = __commonJS({
  "node_modules/object.assign/polyfill.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var implementation = require_implementation3();
    var lacksProperEnumerationOrder = function() {
      if (!Object.assign) {
        return false;
      }
      var str = "abcdefghijklmnopqrst";
      var letters = str.split("");
      var map = {};
      for (var i = 0; i < letters.length; ++i) {
        map[letters[i]] = letters[i];
      }
      var obj = Object.assign({}, map);
      var actual = "";
      for (var k in obj) {
        actual += k;
      }
      return str !== actual;
    };
    var assignHasPendingExceptions = function() {
      if (!Object.assign || !Object.preventExtensions) {
        return false;
      }
      var thrower = Object.preventExtensions({ 1: 2 });
      try {
        Object.assign(thrower, "xy");
      } catch (e) {
        return thrower[1] === "y";
      }
      return false;
    };
    module2.exports = function getPolyfill() {
      if (!Object.assign) {
        return implementation;
      }
      if (lacksProperEnumerationOrder()) {
        return implementation;
      }
      if (assignHasPendingExceptions()) {
        return implementation;
      }
      return Object.assign;
    };
  }
});

// node_modules/object-is/implementation.js
var require_implementation4 = __commonJS({
  "node_modules/object-is/implementation.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var numberIsNaN = function(value) {
      return value !== value;
    };
    module2.exports = function is(a, b) {
      if (a === 0 && b === 0) {
        return 1 / a === 1 / b;
      }
      if (a === b) {
        return true;
      }
      if (numberIsNaN(a) && numberIsNaN(b)) {
        return true;
      }
      return false;
    };
  }
});

// node_modules/object-is/polyfill.js
var require_polyfill2 = __commonJS({
  "node_modules/object-is/polyfill.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var implementation = require_implementation4();
    module2.exports = function getPolyfill() {
      return typeof Object.is === "function" ? Object.is : implementation;
    };
  }
});

// node_modules/has-property-descriptors/index.js
var require_has_property_descriptors = __commonJS({
  "node_modules/has-property-descriptors/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var GetIntrinsic = require_get_intrinsic();
    var $defineProperty = GetIntrinsic("%Object.defineProperty%", true);
    var hasPropertyDescriptors = function hasPropertyDescriptors2() {
      if ($defineProperty) {
        try {
          $defineProperty({}, "a", { value: 1 });
          return true;
        } catch (e) {
          return false;
        }
      }
      return false;
    };
    hasPropertyDescriptors.hasArrayLengthDefineBug = function hasArrayLengthDefineBug() {
      if (!hasPropertyDescriptors()) {
        return null;
      }
      try {
        return $defineProperty([], "length", { value: 1 }).length !== 1;
      } catch (e) {
        return true;
      }
    };
    module2.exports = hasPropertyDescriptors;
  }
});

// node_modules/define-properties/index.js
var require_define_properties = __commonJS({
  "node_modules/define-properties/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var keys = require_object_keys();
    var hasSymbols = typeof Symbol === "function" && typeof /* @__PURE__ */ Symbol("foo") === "symbol";
    var toStr = Object.prototype.toString;
    var concat = Array.prototype.concat;
    var origDefineProperty = Object.defineProperty;
    var isFunction = function(fn) {
      return typeof fn === "function" && toStr.call(fn) === "[object Function]";
    };
    var hasPropertyDescriptors = require_has_property_descriptors()();
    var supportsDescriptors = origDefineProperty && hasPropertyDescriptors;
    var defineProperty = function(object, name, value, predicate) {
      if (name in object) {
        if (predicate === true) {
          if (object[name] === value) {
            return;
          }
        } else if (!isFunction(predicate) || !predicate()) {
          return;
        }
      }
      if (supportsDescriptors) {
        origDefineProperty(object, name, {
          configurable: true,
          enumerable: false,
          value,
          writable: true
        });
      } else {
        object[name] = value;
      }
    };
    var defineProperties = function(object, map) {
      var predicates = arguments.length > 2 ? arguments[2] : {};
      var props = keys(map);
      if (hasSymbols) {
        props = concat.call(props, Object.getOwnPropertySymbols(map));
      }
      for (var i = 0; i < props.length; i += 1) {
        defineProperty(object, props[i], map[props[i]], predicates[props[i]]);
      }
    };
    defineProperties.supportsDescriptors = !!supportsDescriptors;
    module2.exports = defineProperties;
  }
});

// node_modules/object-is/shim.js
var require_shim = __commonJS({
  "node_modules/object-is/shim.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var getPolyfill = require_polyfill2();
    var define2 = require_define_properties();
    module2.exports = function shimObjectIs() {
      var polyfill = getPolyfill();
      define2(Object, { is: polyfill }, {
        is: function testObjectIs() {
          return Object.is !== polyfill;
        }
      });
      return polyfill;
    };
  }
});

// node_modules/object-is/index.js
var require_object_is = __commonJS({
  "node_modules/object-is/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var define2 = require_define_properties();
    var callBind = require_call_bind();
    var implementation = require_implementation4();
    var getPolyfill = require_polyfill2();
    var shim = require_shim();
    var polyfill = callBind(getPolyfill(), Object);
    define2(polyfill, {
      getPolyfill,
      implementation,
      shim
    });
    module2.exports = polyfill;
  }
});

// node_modules/is-nan/implementation.js
var require_implementation5 = __commonJS({
  "node_modules/is-nan/implementation.js"(exports2, module2) {
    "use strict";
    init_define_process();
    module2.exports = function isNaN2(value) {
      return value !== value;
    };
  }
});

// node_modules/is-nan/polyfill.js
var require_polyfill3 = __commonJS({
  "node_modules/is-nan/polyfill.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var implementation = require_implementation5();
    module2.exports = function getPolyfill() {
      if (Number.isNaN && Number.isNaN(NaN) && !Number.isNaN("a")) {
        return Number.isNaN;
      }
      return implementation;
    };
  }
});

// node_modules/is-nan/shim.js
var require_shim2 = __commonJS({
  "node_modules/is-nan/shim.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var define2 = require_define_properties();
    var getPolyfill = require_polyfill3();
    module2.exports = function shimNumberIsNaN() {
      var polyfill = getPolyfill();
      define2(Number, { isNaN: polyfill }, {
        isNaN: function testIsNaN() {
          return Number.isNaN !== polyfill;
        }
      });
      return polyfill;
    };
  }
});

// node_modules/is-nan/index.js
var require_is_nan = __commonJS({
  "node_modules/is-nan/index.js"(exports2, module2) {
    "use strict";
    init_define_process();
    var callBind = require_call_bind();
    var define2 = require_define_properties();
    var implementation = require_implementation5();
    var getPolyfill = require_polyfill3();
    var shim = require_shim2();
    var polyfill = callBind(getPolyfill(), Number);
    define2(polyfill, {
      getPolyfill,
      implementation,
      shim
    });
    module2.exports = polyfill;
  }
});

// node_modules/assert/build/internal/util/comparisons.js
var require_comparisons = __commonJS({
  "node_modules/assert/build/internal/util/comparisons.js"(exports2, module2) {
    "use strict";
    init_define_process();
    function _slicedToArray(arr, i) {
      return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
    }
    function _nonIterableRest() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function _unsupportedIterableToArray(o, minLen) {
      if (!o) return;
      if (typeof o === "string") return _arrayLikeToArray(o, minLen);
      var n = Object.prototype.toString.call(o).slice(8, -1);
      if (n === "Object" && o.constructor) n = o.constructor.name;
      if (n === "Map" || n === "Set") return Array.from(o);
      if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
    }
    function _arrayLikeToArray(arr, len) {
      if (len == null || len > arr.length) len = arr.length;
      for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
      return arr2;
    }
    function _iterableToArrayLimit(r, l) {
      var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (null != t) {
        var e, n, i, u, a = [], f = true, o = false;
        try {
          if (i = (t = t.call(r)).next, 0 === l) {
            if (Object(t) !== t) return;
            f = false;
          } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true) ;
        } catch (r2) {
          o = true, n = r2;
        } finally {
          try {
            if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
          } finally {
            if (o) throw n;
          }
        }
        return a;
      }
    }
    function _arrayWithHoles(arr) {
      if (Array.isArray(arr)) return arr;
    }
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    var regexFlagsSupported = /a/g.flags !== void 0;
    var arrayFromSet = function arrayFromSet2(set) {
      var array = [];
      set.forEach(function(value) {
        return array.push(value);
      });
      return array;
    };
    var arrayFromMap = function arrayFromMap2(map) {
      var array = [];
      map.forEach(function(value, key) {
        return array.push([key, value]);
      });
      return array;
    };
    var objectIs = Object.is ? Object.is : require_object_is();
    var objectGetOwnPropertySymbols = Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols : function() {
      return [];
    };
    var numberIsNaN = Number.isNaN ? Number.isNaN : require_is_nan();
    function uncurryThis(f) {
      return f.call.bind(f);
    }
    var hasOwnProperty = uncurryThis(Object.prototype.hasOwnProperty);
    var propertyIsEnumerable = uncurryThis(Object.prototype.propertyIsEnumerable);
    var objectToString = uncurryThis(Object.prototype.toString);
    var _require$types = require_util().types;
    var isAnyArrayBuffer = _require$types.isAnyArrayBuffer;
    var isArrayBufferView = _require$types.isArrayBufferView;
    var isDate = _require$types.isDate;
    var isMap = _require$types.isMap;
    var isRegExp = _require$types.isRegExp;
    var isSet = _require$types.isSet;
    var isNativeError = _require$types.isNativeError;
    var isBoxedPrimitive = _require$types.isBoxedPrimitive;
    var isNumberObject = _require$types.isNumberObject;
    var isStringObject = _require$types.isStringObject;
    var isBooleanObject = _require$types.isBooleanObject;
    var isBigIntObject = _require$types.isBigIntObject;
    var isSymbolObject = _require$types.isSymbolObject;
    var isFloat32Array = _require$types.isFloat32Array;
    var isFloat64Array = _require$types.isFloat64Array;
    function isNonIndex(key) {
      if (key.length === 0 || key.length > 10) return true;
      for (var i = 0; i < key.length; i++) {
        var code2 = key.charCodeAt(i);
        if (code2 < 48 || code2 > 57) return true;
      }
      return key.length === 10 && key >= Math.pow(2, 32);
    }
    function getOwnNonIndexProperties(value) {
      return Object.keys(value).filter(isNonIndex).concat(objectGetOwnPropertySymbols(value).filter(Object.prototype.propertyIsEnumerable.bind(value)));
    }
    function compare(a, b) {
      if (a === b) {
        return 0;
      }
      var x = a.length;
      var y = b.length;
      for (var i = 0, len = Math.min(x, y); i < len; ++i) {
        if (a[i] !== b[i]) {
          x = a[i];
          y = b[i];
          break;
        }
      }
      if (x < y) {
        return -1;
      }
      if (y < x) {
        return 1;
      }
      return 0;
    }
    var ONLY_ENUMERABLE = void 0;
    var kStrict = true;
    var kLoose = false;
    var kNoIterator = 0;
    var kIsArray = 1;
    var kIsSet = 2;
    var kIsMap = 3;
    function areSimilarRegExps(a, b) {
      return regexFlagsSupported ? a.source === b.source && a.flags === b.flags : RegExp.prototype.toString.call(a) === RegExp.prototype.toString.call(b);
    }
    function areSimilarFloatArrays(a, b) {
      if (a.byteLength !== b.byteLength) {
        return false;
      }
      for (var offset = 0; offset < a.byteLength; offset++) {
        if (a[offset] !== b[offset]) {
          return false;
        }
      }
      return true;
    }
    function areSimilarTypedArrays(a, b) {
      if (a.byteLength !== b.byteLength) {
        return false;
      }
      return compare(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), new Uint8Array(b.buffer, b.byteOffset, b.byteLength)) === 0;
    }
    function areEqualArrayBuffers(buf1, buf2) {
      return buf1.byteLength === buf2.byteLength && compare(new Uint8Array(buf1), new Uint8Array(buf2)) === 0;
    }
    function isEqualBoxedPrimitive(val1, val2) {
      if (isNumberObject(val1)) {
        return isNumberObject(val2) && objectIs(Number.prototype.valueOf.call(val1), Number.prototype.valueOf.call(val2));
      }
      if (isStringObject(val1)) {
        return isStringObject(val2) && String.prototype.valueOf.call(val1) === String.prototype.valueOf.call(val2);
      }
      if (isBooleanObject(val1)) {
        return isBooleanObject(val2) && Boolean.prototype.valueOf.call(val1) === Boolean.prototype.valueOf.call(val2);
      }
      if (isBigIntObject(val1)) {
        return isBigIntObject(val2) && BigInt.prototype.valueOf.call(val1) === BigInt.prototype.valueOf.call(val2);
      }
      return isSymbolObject(val2) && Symbol.prototype.valueOf.call(val1) === Symbol.prototype.valueOf.call(val2);
    }
    function innerDeepEqual(val1, val2, strict, memos) {
      if (val1 === val2) {
        if (val1 !== 0) return true;
        return strict ? objectIs(val1, val2) : true;
      }
      if (strict) {
        if (_typeof(val1) !== "object") {
          return typeof val1 === "number" && numberIsNaN(val1) && numberIsNaN(val2);
        }
        if (_typeof(val2) !== "object" || val1 === null || val2 === null) {
          return false;
        }
        if (Object.getPrototypeOf(val1) !== Object.getPrototypeOf(val2)) {
          return false;
        }
      } else {
        if (val1 === null || _typeof(val1) !== "object") {
          if (val2 === null || _typeof(val2) !== "object") {
            return val1 == val2;
          }
          return false;
        }
        if (val2 === null || _typeof(val2) !== "object") {
          return false;
        }
      }
      var val1Tag = objectToString(val1);
      var val2Tag = objectToString(val2);
      if (val1Tag !== val2Tag) {
        return false;
      }
      if (Array.isArray(val1)) {
        if (val1.length !== val2.length) {
          return false;
        }
        var keys1 = getOwnNonIndexProperties(val1, ONLY_ENUMERABLE);
        var keys2 = getOwnNonIndexProperties(val2, ONLY_ENUMERABLE);
        if (keys1.length !== keys2.length) {
          return false;
        }
        return keyCheck(val1, val2, strict, memos, kIsArray, keys1);
      }
      if (val1Tag === "[object Object]") {
        if (!isMap(val1) && isMap(val2) || !isSet(val1) && isSet(val2)) {
          return false;
        }
      }
      if (isDate(val1)) {
        if (!isDate(val2) || Date.prototype.getTime.call(val1) !== Date.prototype.getTime.call(val2)) {
          return false;
        }
      } else if (isRegExp(val1)) {
        if (!isRegExp(val2) || !areSimilarRegExps(val1, val2)) {
          return false;
        }
      } else if (isNativeError(val1) || val1 instanceof Error) {
        if (val1.message !== val2.message || val1.name !== val2.name) {
          return false;
        }
      } else if (isArrayBufferView(val1)) {
        if (!strict && (isFloat32Array(val1) || isFloat64Array(val1))) {
          if (!areSimilarFloatArrays(val1, val2)) {
            return false;
          }
        } else if (!areSimilarTypedArrays(val1, val2)) {
          return false;
        }
        var _keys = getOwnNonIndexProperties(val1, ONLY_ENUMERABLE);
        var _keys2 = getOwnNonIndexProperties(val2, ONLY_ENUMERABLE);
        if (_keys.length !== _keys2.length) {
          return false;
        }
        return keyCheck(val1, val2, strict, memos, kNoIterator, _keys);
      } else if (isSet(val1)) {
        if (!isSet(val2) || val1.size !== val2.size) {
          return false;
        }
        return keyCheck(val1, val2, strict, memos, kIsSet);
      } else if (isMap(val1)) {
        if (!isMap(val2) || val1.size !== val2.size) {
          return false;
        }
        return keyCheck(val1, val2, strict, memos, kIsMap);
      } else if (isAnyArrayBuffer(val1)) {
        if (!areEqualArrayBuffers(val1, val2)) {
          return false;
        }
      } else if (isBoxedPrimitive(val1) && !isEqualBoxedPrimitive(val1, val2)) {
        return false;
      }
      return keyCheck(val1, val2, strict, memos, kNoIterator);
    }
    function getEnumerables(val, keys) {
      return keys.filter(function(k) {
        return propertyIsEnumerable(val, k);
      });
    }
    function keyCheck(val1, val2, strict, memos, iterationType, aKeys) {
      if (arguments.length === 5) {
        aKeys = Object.keys(val1);
        var bKeys = Object.keys(val2);
        if (aKeys.length !== bKeys.length) {
          return false;
        }
      }
      var i = 0;
      for (; i < aKeys.length; i++) {
        if (!hasOwnProperty(val2, aKeys[i])) {
          return false;
        }
      }
      if (strict && arguments.length === 5) {
        var symbolKeysA = objectGetOwnPropertySymbols(val1);
        if (symbolKeysA.length !== 0) {
          var count = 0;
          for (i = 0; i < symbolKeysA.length; i++) {
            var key = symbolKeysA[i];
            if (propertyIsEnumerable(val1, key)) {
              if (!propertyIsEnumerable(val2, key)) {
                return false;
              }
              aKeys.push(key);
              count++;
            } else if (propertyIsEnumerable(val2, key)) {
              return false;
            }
          }
          var symbolKeysB = objectGetOwnPropertySymbols(val2);
          if (symbolKeysA.length !== symbolKeysB.length && getEnumerables(val2, symbolKeysB).length !== count) {
            return false;
          }
        } else {
          var _symbolKeysB = objectGetOwnPropertySymbols(val2);
          if (_symbolKeysB.length !== 0 && getEnumerables(val2, _symbolKeysB).length !== 0) {
            return false;
          }
        }
      }
      if (aKeys.length === 0 && (iterationType === kNoIterator || iterationType === kIsArray && val1.length === 0 || val1.size === 0)) {
        return true;
      }
      if (memos === void 0) {
        memos = {
          val1: /* @__PURE__ */ new Map(),
          val2: /* @__PURE__ */ new Map(),
          position: 0
        };
      } else {
        var val2MemoA = memos.val1.get(val1);
        if (val2MemoA !== void 0) {
          var val2MemoB = memos.val2.get(val2);
          if (val2MemoB !== void 0) {
            return val2MemoA === val2MemoB;
          }
        }
        memos.position++;
      }
      memos.val1.set(val1, memos.position);
      memos.val2.set(val2, memos.position);
      var areEq = objEquiv(val1, val2, strict, aKeys, memos, iterationType);
      memos.val1.delete(val1);
      memos.val2.delete(val2);
      return areEq;
    }
    function setHasEqualElement(set, val1, strict, memo) {
      var setValues = arrayFromSet(set);
      for (var i = 0; i < setValues.length; i++) {
        var val2 = setValues[i];
        if (innerDeepEqual(val1, val2, strict, memo)) {
          set.delete(val2);
          return true;
        }
      }
      return false;
    }
    function findLooseMatchingPrimitives(prim) {
      switch (_typeof(prim)) {
        case "undefined":
          return null;
        case "object":
          return void 0;
        case "symbol":
          return false;
        case "string":
          prim = +prim;
        // Loose equal entries exist only if the string is possible to convert to
        // a regular number and not NaN.
        // Fall through
        case "number":
          if (numberIsNaN(prim)) {
            return false;
          }
      }
      return true;
    }
    function setMightHaveLoosePrim(a, b, prim) {
      var altValue = findLooseMatchingPrimitives(prim);
      if (altValue != null) return altValue;
      return b.has(altValue) && !a.has(altValue);
    }
    function mapMightHaveLoosePrim(a, b, prim, item, memo) {
      var altValue = findLooseMatchingPrimitives(prim);
      if (altValue != null) {
        return altValue;
      }
      var curB = b.get(altValue);
      if (curB === void 0 && !b.has(altValue) || !innerDeepEqual(item, curB, false, memo)) {
        return false;
      }
      return !a.has(altValue) && innerDeepEqual(item, curB, false, memo);
    }
    function setEquiv(a, b, strict, memo) {
      var set = null;
      var aValues = arrayFromSet(a);
      for (var i = 0; i < aValues.length; i++) {
        var val = aValues[i];
        if (_typeof(val) === "object" && val !== null) {
          if (set === null) {
            set = /* @__PURE__ */ new Set();
          }
          set.add(val);
        } else if (!b.has(val)) {
          if (strict) return false;
          if (!setMightHaveLoosePrim(a, b, val)) {
            return false;
          }
          if (set === null) {
            set = /* @__PURE__ */ new Set();
          }
          set.add(val);
        }
      }
      if (set !== null) {
        var bValues = arrayFromSet(b);
        for (var _i = 0; _i < bValues.length; _i++) {
          var _val = bValues[_i];
          if (_typeof(_val) === "object" && _val !== null) {
            if (!setHasEqualElement(set, _val, strict, memo)) return false;
          } else if (!strict && !a.has(_val) && !setHasEqualElement(set, _val, strict, memo)) {
            return false;
          }
        }
        return set.size === 0;
      }
      return true;
    }
    function mapHasEqualEntry(set, map, key1, item1, strict, memo) {
      var setValues = arrayFromSet(set);
      for (var i = 0; i < setValues.length; i++) {
        var key2 = setValues[i];
        if (innerDeepEqual(key1, key2, strict, memo) && innerDeepEqual(item1, map.get(key2), strict, memo)) {
          set.delete(key2);
          return true;
        }
      }
      return false;
    }
    function mapEquiv(a, b, strict, memo) {
      var set = null;
      var aEntries = arrayFromMap(a);
      for (var i = 0; i < aEntries.length; i++) {
        var _aEntries$i = _slicedToArray(aEntries[i], 2), key = _aEntries$i[0], item1 = _aEntries$i[1];
        if (_typeof(key) === "object" && key !== null) {
          if (set === null) {
            set = /* @__PURE__ */ new Set();
          }
          set.add(key);
        } else {
          var item2 = b.get(key);
          if (item2 === void 0 && !b.has(key) || !innerDeepEqual(item1, item2, strict, memo)) {
            if (strict) return false;
            if (!mapMightHaveLoosePrim(a, b, key, item1, memo)) return false;
            if (set === null) {
              set = /* @__PURE__ */ new Set();
            }
            set.add(key);
          }
        }
      }
      if (set !== null) {
        var bEntries = arrayFromMap(b);
        for (var _i2 = 0; _i2 < bEntries.length; _i2++) {
          var _bEntries$_i = _slicedToArray(bEntries[_i2], 2), _key = _bEntries$_i[0], item = _bEntries$_i[1];
          if (_typeof(_key) === "object" && _key !== null) {
            if (!mapHasEqualEntry(set, a, _key, item, strict, memo)) return false;
          } else if (!strict && (!a.has(_key) || !innerDeepEqual(a.get(_key), item, false, memo)) && !mapHasEqualEntry(set, a, _key, item, false, memo)) {
            return false;
          }
        }
        return set.size === 0;
      }
      return true;
    }
    function objEquiv(a, b, strict, keys, memos, iterationType) {
      var i = 0;
      if (iterationType === kIsSet) {
        if (!setEquiv(a, b, strict, memos)) {
          return false;
        }
      } else if (iterationType === kIsMap) {
        if (!mapEquiv(a, b, strict, memos)) {
          return false;
        }
      } else if (iterationType === kIsArray) {
        for (; i < a.length; i++) {
          if (hasOwnProperty(a, i)) {
            if (!hasOwnProperty(b, i) || !innerDeepEqual(a[i], b[i], strict, memos)) {
              return false;
            }
          } else if (hasOwnProperty(b, i)) {
            return false;
          } else {
            var keysA = Object.keys(a);
            for (; i < keysA.length; i++) {
              var key = keysA[i];
              if (!hasOwnProperty(b, key) || !innerDeepEqual(a[key], b[key], strict, memos)) {
                return false;
              }
            }
            if (keysA.length !== Object.keys(b).length) {
              return false;
            }
            return true;
          }
        }
      }
      for (i = 0; i < keys.length; i++) {
        var _key2 = keys[i];
        if (!innerDeepEqual(a[_key2], b[_key2], strict, memos)) {
          return false;
        }
      }
      return true;
    }
    function isDeepEqual(val1, val2) {
      return innerDeepEqual(val1, val2, kLoose);
    }
    function isDeepStrictEqual(val1, val2) {
      return innerDeepEqual(val1, val2, kStrict);
    }
    module2.exports = {
      isDeepEqual,
      isDeepStrictEqual
    };
  }
});

// node_modules/assert/build/assert.js
var require_assert = __commonJS({
  "node_modules/assert/build/assert.js"(exports2, module2) {
    "use strict";
    init_define_process();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    function _defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
      }
    }
    function _createClass(Constructor, protoProps, staticProps) {
      if (protoProps) _defineProperties(Constructor.prototype, protoProps);
      if (staticProps) _defineProperties(Constructor, staticProps);
      Object.defineProperty(Constructor, "prototype", { writable: false });
      return Constructor;
    }
    function _toPropertyKey(arg) {
      var key = _toPrimitive(arg, "string");
      return _typeof(key) === "symbol" ? key : String(key);
    }
    function _toPrimitive(input, hint) {
      if (_typeof(input) !== "object" || input === null) return input;
      var prim = input[Symbol.toPrimitive];
      if (prim !== void 0) {
        var res = prim.call(input, hint || "default");
        if (_typeof(res) !== "object") return res;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (hint === "string" ? String : Number)(input);
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    var _require = require_errors();
    var _require$codes = _require.codes;
    var ERR_AMBIGUOUS_ARGUMENT = _require$codes.ERR_AMBIGUOUS_ARGUMENT;
    var ERR_INVALID_ARG_TYPE = _require$codes.ERR_INVALID_ARG_TYPE;
    var ERR_INVALID_ARG_VALUE = _require$codes.ERR_INVALID_ARG_VALUE;
    var ERR_INVALID_RETURN_VALUE = _require$codes.ERR_INVALID_RETURN_VALUE;
    var ERR_MISSING_ARGS = _require$codes.ERR_MISSING_ARGS;
    var AssertionError = require_assertion_error();
    var _require2 = require_util();
    var inspect = _require2.inspect;
    var _require$types = require_util().types;
    var isPromise = _require$types.isPromise;
    var isRegExp = _require$types.isRegExp;
    var objectAssign = require_polyfill()();
    var objectIs = require_polyfill2()();
    var RegExpPrototypeTest = require_callBound()("RegExp.prototype.test");
    var isDeepEqual;
    var isDeepStrictEqual;
    function lazyLoadComparison() {
      var comparison = require_comparisons();
      isDeepEqual = comparison.isDeepEqual;
      isDeepStrictEqual = comparison.isDeepStrictEqual;
    }
    var warned = false;
    var assert2 = module2.exports = ok;
    var NO_EXCEPTION_SENTINEL = {};
    function innerFail(obj) {
      if (obj.message instanceof Error) throw obj.message;
      throw new AssertionError(obj);
    }
    function fail(actual, expected, message, operator, stackStartFn) {
      var argsLen = arguments.length;
      var internalMessage;
      if (argsLen === 0) {
        internalMessage = "Failed";
      } else if (argsLen === 1) {
        message = actual;
        actual = void 0;
      } else {
        if (warned === false) {
          warned = true;
          var warn = define_process_default.emitWarning ? define_process_default.emitWarning : console.warn.bind(console);
          warn("assert.fail() with more than one argument is deprecated. Please use assert.strictEqual() instead or only pass a message.", "DeprecationWarning", "DEP0094");
        }
        if (argsLen === 2) operator = "!=";
      }
      if (message instanceof Error) throw message;
      var errArgs = {
        actual,
        expected,
        operator: operator === void 0 ? "fail" : operator,
        stackStartFn: stackStartFn || fail
      };
      if (message !== void 0) {
        errArgs.message = message;
      }
      var err = new AssertionError(errArgs);
      if (internalMessage) {
        err.message = internalMessage;
        err.generatedMessage = true;
      }
      throw err;
    }
    assert2.fail = fail;
    assert2.AssertionError = AssertionError;
    function innerOk(fn, argLen, value, message) {
      if (!value) {
        var generatedMessage = false;
        if (argLen === 0) {
          generatedMessage = true;
          message = "No value argument passed to `assert.ok()`";
        } else if (message instanceof Error) {
          throw message;
        }
        var err = new AssertionError({
          actual: value,
          expected: true,
          message,
          operator: "==",
          stackStartFn: fn
        });
        err.generatedMessage = generatedMessage;
        throw err;
      }
    }
    function ok() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      innerOk.apply(void 0, [ok, args.length].concat(args));
    }
    assert2.ok = ok;
    assert2.equal = function equal(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (actual != expected) {
        innerFail({
          actual,
          expected,
          message,
          operator: "==",
          stackStartFn: equal
        });
      }
    };
    assert2.notEqual = function notEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (actual == expected) {
        innerFail({
          actual,
          expected,
          message,
          operator: "!=",
          stackStartFn: notEqual
        });
      }
    };
    assert2.deepEqual = function deepEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (isDeepEqual === void 0) lazyLoadComparison();
      if (!isDeepEqual(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "deepEqual",
          stackStartFn: deepEqual
        });
      }
    };
    assert2.notDeepEqual = function notDeepEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (isDeepEqual === void 0) lazyLoadComparison();
      if (isDeepEqual(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "notDeepEqual",
          stackStartFn: notDeepEqual
        });
      }
    };
    assert2.deepStrictEqual = function deepStrictEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (isDeepEqual === void 0) lazyLoadComparison();
      if (!isDeepStrictEqual(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "deepStrictEqual",
          stackStartFn: deepStrictEqual
        });
      }
    };
    assert2.notDeepStrictEqual = notDeepStrictEqual;
    function notDeepStrictEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (isDeepEqual === void 0) lazyLoadComparison();
      if (isDeepStrictEqual(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "notDeepStrictEqual",
          stackStartFn: notDeepStrictEqual
        });
      }
    }
    assert2.strictEqual = function strictEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (!objectIs(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "strictEqual",
          stackStartFn: strictEqual
        });
      }
    };
    assert2.notStrictEqual = function notStrictEqual(actual, expected, message) {
      if (arguments.length < 2) {
        throw new ERR_MISSING_ARGS("actual", "expected");
      }
      if (objectIs(actual, expected)) {
        innerFail({
          actual,
          expected,
          message,
          operator: "notStrictEqual",
          stackStartFn: notStrictEqual
        });
      }
    };
    var Comparison = /* @__PURE__ */ _createClass(function Comparison2(obj, keys, actual) {
      var _this = this;
      _classCallCheck(this, Comparison2);
      keys.forEach(function(key) {
        if (key in obj) {
          if (actual !== void 0 && typeof actual[key] === "string" && isRegExp(obj[key]) && RegExpPrototypeTest(obj[key], actual[key])) {
            _this[key] = actual[key];
          } else {
            _this[key] = obj[key];
          }
        }
      });
    });
    function compareExceptionKey(actual, expected, key, message, keys, fn) {
      if (!(key in actual) || !isDeepStrictEqual(actual[key], expected[key])) {
        if (!message) {
          var a = new Comparison(actual, keys);
          var b = new Comparison(expected, keys, actual);
          var err = new AssertionError({
            actual: a,
            expected: b,
            operator: "deepStrictEqual",
            stackStartFn: fn
          });
          err.actual = actual;
          err.expected = expected;
          err.operator = fn.name;
          throw err;
        }
        innerFail({
          actual,
          expected,
          message,
          operator: fn.name,
          stackStartFn: fn
        });
      }
    }
    function expectedException(actual, expected, msg, fn) {
      if (typeof expected !== "function") {
        if (isRegExp(expected)) return RegExpPrototypeTest(expected, actual);
        if (arguments.length === 2) {
          throw new ERR_INVALID_ARG_TYPE("expected", ["Function", "RegExp"], expected);
        }
        if (_typeof(actual) !== "object" || actual === null) {
          var err = new AssertionError({
            actual,
            expected,
            message: msg,
            operator: "deepStrictEqual",
            stackStartFn: fn
          });
          err.operator = fn.name;
          throw err;
        }
        var keys = Object.keys(expected);
        if (expected instanceof Error) {
          keys.push("name", "message");
        } else if (keys.length === 0) {
          throw new ERR_INVALID_ARG_VALUE("error", expected, "may not be an empty object");
        }
        if (isDeepEqual === void 0) lazyLoadComparison();
        keys.forEach(function(key) {
          if (typeof actual[key] === "string" && isRegExp(expected[key]) && RegExpPrototypeTest(expected[key], actual[key])) {
            return;
          }
          compareExceptionKey(actual, expected, key, msg, keys, fn);
        });
        return true;
      }
      if (expected.prototype !== void 0 && actual instanceof expected) {
        return true;
      }
      if (Error.isPrototypeOf(expected)) {
        return false;
      }
      return expected.call({}, actual) === true;
    }
    function getActual(fn) {
      if (typeof fn !== "function") {
        throw new ERR_INVALID_ARG_TYPE("fn", "Function", fn);
      }
      try {
        fn();
      } catch (e) {
        return e;
      }
      return NO_EXCEPTION_SENTINEL;
    }
    function checkIsPromise(obj) {
      return isPromise(obj) || obj !== null && _typeof(obj) === "object" && typeof obj.then === "function" && typeof obj.catch === "function";
    }
    function waitForActual(promiseFn) {
      return Promise.resolve().then(function() {
        var resultPromise;
        if (typeof promiseFn === "function") {
          resultPromise = promiseFn();
          if (!checkIsPromise(resultPromise)) {
            throw new ERR_INVALID_RETURN_VALUE("instance of Promise", "promiseFn", resultPromise);
          }
        } else if (checkIsPromise(promiseFn)) {
          resultPromise = promiseFn;
        } else {
          throw new ERR_INVALID_ARG_TYPE("promiseFn", ["Function", "Promise"], promiseFn);
        }
        return Promise.resolve().then(function() {
          return resultPromise;
        }).then(function() {
          return NO_EXCEPTION_SENTINEL;
        }).catch(function(e) {
          return e;
        });
      });
    }
    function expectsError(stackStartFn, actual, error, message) {
      if (typeof error === "string") {
        if (arguments.length === 4) {
          throw new ERR_INVALID_ARG_TYPE("error", ["Object", "Error", "Function", "RegExp"], error);
        }
        if (_typeof(actual) === "object" && actual !== null) {
          if (actual.message === error) {
            throw new ERR_AMBIGUOUS_ARGUMENT("error/message", 'The error message "'.concat(actual.message, '" is identical to the message.'));
          }
        } else if (actual === error) {
          throw new ERR_AMBIGUOUS_ARGUMENT("error/message", 'The error "'.concat(actual, '" is identical to the message.'));
        }
        message = error;
        error = void 0;
      } else if (error != null && _typeof(error) !== "object" && typeof error !== "function") {
        throw new ERR_INVALID_ARG_TYPE("error", ["Object", "Error", "Function", "RegExp"], error);
      }
      if (actual === NO_EXCEPTION_SENTINEL) {
        var details = "";
        if (error && error.name) {
          details += " (".concat(error.name, ")");
        }
        details += message ? ": ".concat(message) : ".";
        var fnType = stackStartFn.name === "rejects" ? "rejection" : "exception";
        innerFail({
          actual: void 0,
          expected: error,
          operator: stackStartFn.name,
          message: "Missing expected ".concat(fnType).concat(details),
          stackStartFn
        });
      }
      if (error && !expectedException(actual, error, message, stackStartFn)) {
        throw actual;
      }
    }
    function expectsNoError(stackStartFn, actual, error, message) {
      if (actual === NO_EXCEPTION_SENTINEL) return;
      if (typeof error === "string") {
        message = error;
        error = void 0;
      }
      if (!error || expectedException(actual, error)) {
        var details = message ? ": ".concat(message) : ".";
        var fnType = stackStartFn.name === "doesNotReject" ? "rejection" : "exception";
        innerFail({
          actual,
          expected: error,
          operator: stackStartFn.name,
          message: "Got unwanted ".concat(fnType).concat(details, "\n") + 'Actual message: "'.concat(actual && actual.message, '"'),
          stackStartFn
        });
      }
      throw actual;
    }
    assert2.throws = function throws(promiseFn) {
      for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        args[_key2 - 1] = arguments[_key2];
      }
      expectsError.apply(void 0, [throws, getActual(promiseFn)].concat(args));
    };
    assert2.rejects = function rejects(promiseFn) {
      for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
        args[_key3 - 1] = arguments[_key3];
      }
      return waitForActual(promiseFn).then(function(result) {
        return expectsError.apply(void 0, [rejects, result].concat(args));
      });
    };
    assert2.doesNotThrow = function doesNotThrow(fn) {
      for (var _len4 = arguments.length, args = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
        args[_key4 - 1] = arguments[_key4];
      }
      expectsNoError.apply(void 0, [doesNotThrow, getActual(fn)].concat(args));
    };
    assert2.doesNotReject = function doesNotReject(fn) {
      for (var _len5 = arguments.length, args = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
        args[_key5 - 1] = arguments[_key5];
      }
      return waitForActual(fn).then(function(result) {
        return expectsNoError.apply(void 0, [doesNotReject, result].concat(args));
      });
    };
    assert2.ifError = function ifError(err) {
      if (err !== null && err !== void 0) {
        var message = "ifError got unwanted exception: ";
        if (_typeof(err) === "object" && typeof err.message === "string") {
          if (err.message.length === 0 && err.constructor) {
            message += err.constructor.name;
          } else {
            message += err.message;
          }
        } else {
          message += inspect(err);
        }
        var newErr = new AssertionError({
          actual: err,
          expected: null,
          operator: "ifError",
          message,
          stackStartFn: ifError
        });
        var origStack = err.stack;
        if (typeof origStack === "string") {
          var tmp2 = origStack.split("\n");
          tmp2.shift();
          var tmp1 = newErr.stack.split("\n");
          for (var i = 0; i < tmp2.length; i++) {
            var pos = tmp1.indexOf(tmp2[i]);
            if (pos !== -1) {
              tmp1 = tmp1.slice(0, pos);
              break;
            }
          }
          newErr.stack = "".concat(tmp1.join("\n"), "\n").concat(tmp2.join("\n"));
        }
        throw newErr;
      }
    };
    function internalMatch(string, regexp, message, fn, fnName) {
      if (!isRegExp(regexp)) {
        throw new ERR_INVALID_ARG_TYPE("regexp", "RegExp", regexp);
      }
      var match = fnName === "match";
      if (typeof string !== "string" || RegExpPrototypeTest(regexp, string) !== match) {
        if (message instanceof Error) {
          throw message;
        }
        var generatedMessage = !message;
        message = message || (typeof string !== "string" ? 'The "string" argument must be of type string. Received type ' + "".concat(_typeof(string), " (").concat(inspect(string), ")") : (match ? "The input did not match the regular expression " : "The input was expected to not match the regular expression ") + "".concat(inspect(regexp), ". Input:\n\n").concat(inspect(string), "\n"));
        var err = new AssertionError({
          actual: string,
          expected: regexp,
          message,
          operator: fnName,
          stackStartFn: fn
        });
        err.generatedMessage = generatedMessage;
        throw err;
      }
    }
    assert2.match = function match(string, regexp, message) {
      internalMatch(string, regexp, message, match, "match");
    };
    assert2.doesNotMatch = function doesNotMatch(string, regexp, message) {
      internalMatch(string, regexp, message, doesNotMatch, "doesNotMatch");
    };
    function strict() {
      for (var _len6 = arguments.length, args = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
        args[_key6] = arguments[_key6];
      }
      innerOk.apply(void 0, [strict, args.length].concat(args));
    }
    assert2.strict = objectAssign(strict, assert2, {
      equal: assert2.strictEqual,
      deepEqual: assert2.deepStrictEqual,
      notEqual: assert2.notStrictEqual,
      notDeepEqual: assert2.notDeepStrictEqual
    });
    assert2.strict.strict = assert2.strict;
  }
});

// src/common/test/testFileSystemDeviceDriver.ts
function create8(deviceId, uri2) {
  const result = /* @__PURE__ */ Object.create(null);
  return Object.assign(result, NoSysDeviceDriver, {
    id: deviceId,
    uri: uri2,
    kind: "fileSystem" /* fileSystem */,
    joinPath() {
      throw new WasiError(Errno.nosys);
    },
    createStdioFileDescriptor() {
      throw new WasiError(Errno.nosys);
    }
  });
}
var init_testFileSystemDeviceDriver = __esm({
  "src/common/test/testFileSystemDeviceDriver.ts"() {
    "use strict";
    init_define_process();
    init_wasi();
    init_deviceDriver();
  }
});

// src/common/test/deviceDriver.main.test.ts
var deviceDriver_main_test_exports = {};
var import_assert, import_vscode15;
var init_deviceDriver_main_test = __esm({
  "src/common/test/deviceDriver.main.test.ts"() {
    "use strict";
    init_define_process();
    import_assert = __toESM(require_assert());
    init_kernel();
    init_fileDescriptor();
    init_rootFileSystemDriver();
    init_testFileSystemDeviceDriver();
    import_vscode15 = require("vscode");
    suite("RootFileSystem", () => {
      test("getMountPoint - root", () => {
        const fileDescriptors = new FileDescriptors();
        const mountPoints = /* @__PURE__ */ new Map();
        const rootUri = import_vscode15.Uri.from({ scheme: "fs-scheme", path: "/" });
        mountPoints.set("/usr/files", create8(kernel_default.nextDeviceId(), rootUri));
        const fs = create5(kernel_default.nextDeviceId(), fileDescriptors, mountPoints);
        const mountPoint = fs.getMountPoint(import_vscode15.Uri.from({ scheme: "fs-scheme", path: "/abc.txt" }));
        import_assert.default.strictEqual(mountPoint[0], "/usr/files");
        import_assert.default.strictEqual(mountPoint[1].toString(), rootUri.toString());
      });
      test("getMountPoint - no root", () => {
        const fileDescriptors = new FileDescriptors();
        const mountPoints = /* @__PURE__ */ new Map();
        const rootUri = import_vscode15.Uri.from({ scheme: "fs-scheme", path: "/folder" });
        mountPoints.set("/usr/files", create8(kernel_default.nextDeviceId(), rootUri));
        const fs = create5(kernel_default.nextDeviceId(), fileDescriptors, mountPoints);
        const mountPoint = fs.getMountPoint(import_vscode15.Uri.from({ scheme: "fs-scheme", path: "/folder/abc.txt" }));
        import_assert.default.strictEqual(mountPoint[0], "/usr/files");
        import_assert.default.strictEqual(mountPoint[1].toString(), rootUri.toString());
      });
    });
  }
});

// src/web/test/index.ts
var index_exports = {};
__export(index_exports, {
  run: () => run
});
module.exports = __toCommonJS(index_exports);
init_define_process();

// src/web/ril.ts
init_define_process();
init_ral();

// src/web/path.ts
var path_exports = {};
__export(path_exports, {
  basename: () => basename,
  delimiter: () => delimiter,
  dirname: () => dirname,
  extname: () => extname,
  isAbsolute: () => isAbsolute,
  join: () => join,
  normalize: () => normalize,
  posix: () => posix,
  sep: () => sep
});
init_define_process();
var CHAR_DOT = 46;
var CHAR_FORWARD_SLASH = 47;
var ErrorInvalidArgType = class extends Error {
  constructor(name, expected, actual) {
    let determiner;
    if (typeof expected === "string" && expected.indexOf("not ") === 0) {
      determiner = "must not be";
      expected = expected.replace(/^not /, "");
    } else {
      determiner = "must be";
    }
    const type = name.indexOf(".") !== -1 ? "property" : "argument";
    let msg = `The "${name}" ${type} ${determiner} of type ${expected}`;
    msg += `. Received type ${typeof actual}`;
    super(msg);
    __publicField(this, "code");
    this.code = "ERR_INVALID_ARG_TYPE";
  }
};
function validateString(value, name) {
  if (typeof value !== "string") {
    throw new ErrorInvalidArgType(name, "string", value);
  }
}
function isPosixPathSeparator(code2) {
  return code2 === CHAR_FORWARD_SLASH;
}
function normalizeString(path, allowAboveRoot, separator, isPathSeparator) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let code2 = 0;
  for (let i = 0; i <= path.length; ++i) {
    if (i < path.length) {
      code2 = path.charCodeAt(i);
    } else if (isPathSeparator(code2)) {
      break;
    } else {
      code2 = CHAR_FORWARD_SLASH;
    }
    if (isPathSeparator(code2)) {
      if (lastSlash === i - 1 || dots === 1) {
      } else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res.charCodeAt(res.length - 1) !== CHAR_DOT || res.charCodeAt(res.length - 2) !== CHAR_DOT) {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf(separator);
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf(separator);
            }
            lastSlash = i;
            dots = 0;
            continue;
          } else if (res.length !== 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = i;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? `${separator}..` : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `${separator}${path.slice(lastSlash + 1, i)}`;
        } else {
          res = path.slice(lastSlash + 1, i);
        }
        lastSegmentLength = i - lastSlash - 1;
      }
      lastSlash = i;
      dots = 0;
    } else if (code2 === CHAR_DOT && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
var posix = {
  normalize(path) {
    validateString(path, "path");
    if (path.length === 0) {
      return ".";
    }
    const isAbsolute2 = path.charCodeAt(0) === CHAR_FORWARD_SLASH;
    const trailingSeparator = path.charCodeAt(path.length - 1) === CHAR_FORWARD_SLASH;
    path = normalizeString(path, !isAbsolute2, "/", isPosixPathSeparator);
    if (path.length === 0) {
      if (isAbsolute2) {
        return "/";
      }
      return trailingSeparator ? "./" : ".";
    }
    if (trailingSeparator) {
      path += "/";
    }
    return isAbsolute2 ? `/${path}` : path;
  },
  isAbsolute(path) {
    validateString(path, "path");
    return path.length > 0 && path.charCodeAt(0) === CHAR_FORWARD_SLASH;
  },
  join(...paths2) {
    if (paths2.length === 0) {
      return ".";
    }
    let joined;
    for (let i = 0; i < paths2.length; ++i) {
      const arg = paths2[i];
      validateString(arg, "path");
      if (arg.length > 0) {
        if (joined === void 0) {
          joined = arg;
        } else {
          joined += `/${arg}`;
        }
      }
    }
    if (joined === void 0) {
      return ".";
    }
    return posix.normalize(joined);
  },
  dirname(path) {
    validateString(path, "path");
    if (path.length === 0) {
      return ".";
    }
    const hasRoot = path.charCodeAt(0) === CHAR_FORWARD_SLASH;
    let end = -1;
    let matchedSlash = true;
    for (let i = path.length - 1; i >= 1; --i) {
      if (path.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          end = i;
          break;
        }
      } else {
        matchedSlash = false;
      }
    }
    if (end === -1) {
      return hasRoot ? "/" : ".";
    }
    if (hasRoot && end === 1) {
      return "//";
    }
    return path.slice(0, end);
  },
  basename(path, ext) {
    if (ext !== void 0) {
      validateString(ext, "ext");
    }
    validateString(path, "path");
    let start = 0;
    let end = -1;
    let matchedSlash = true;
    let i;
    if (ext !== void 0 && ext.length > 0 && ext.length <= path.length) {
      if (ext === path) {
        return "";
      }
      let extIdx = ext.length - 1;
      let firstNonSlashEnd = -1;
      for (i = path.length - 1; i >= 0; --i) {
        const code2 = path.charCodeAt(i);
        if (code2 === CHAR_FORWARD_SLASH) {
          if (!matchedSlash) {
            start = i + 1;
            break;
          }
        } else {
          if (firstNonSlashEnd === -1) {
            matchedSlash = false;
            firstNonSlashEnd = i + 1;
          }
          if (extIdx >= 0) {
            if (code2 === ext.charCodeAt(extIdx)) {
              if (--extIdx === -1) {
                end = i;
              }
            } else {
              extIdx = -1;
              end = firstNonSlashEnd;
            }
          }
        }
      }
      if (start === end) {
        end = firstNonSlashEnd;
      } else if (end === -1) {
        end = path.length;
      }
      return path.slice(start, end);
    }
    for (i = path.length - 1; i >= 0; --i) {
      if (path.charCodeAt(i) === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          start = i + 1;
          break;
        }
      } else if (end === -1) {
        matchedSlash = false;
        end = i + 1;
      }
    }
    if (end === -1) {
      return "";
    }
    return path.slice(start, end);
  },
  extname(path) {
    validateString(path, "path");
    let startDot = -1;
    let startPart = 0;
    let end = -1;
    let matchedSlash = true;
    let preDotState = 0;
    for (let i = path.length - 1; i >= 0; --i) {
      const code2 = path.charCodeAt(i);
      if (code2 === CHAR_FORWARD_SLASH) {
        if (!matchedSlash) {
          startPart = i + 1;
          break;
        }
        continue;
      }
      if (end === -1) {
        matchedSlash = false;
        end = i + 1;
      }
      if (code2 === CHAR_DOT) {
        if (startDot === -1) {
          startDot = i;
        } else if (preDotState !== 1) {
          preDotState = 1;
        }
      } else if (startDot !== -1) {
        preDotState = -1;
      }
    }
    if (startDot === -1 || end === -1 || // We saw a non-dot character immediately before the dot
    preDotState === 0 || // The (right-most) trimmed path component is exactly '..'
    preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
      return "";
    }
    return path.slice(startDot, end);
  },
  sep: "/",
  delimiter: ":"
};
var normalize = posix.normalize;
var isAbsolute = posix.isAbsolute;
var join = posix.join;
var dirname = posix.dirname;
var basename = posix.basename;
var extname = posix.extname;
var sep = posix.sep;
var delimiter = posix.delimiter;

// src/web/ril.ts
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var _ril = Object.freeze({
  TextEncoder: Object.freeze({
    create(_encoding = "utf-8") {
      return encoder;
    }
  }),
  TextDecoder: Object.freeze({
    create(_encoding = "utf-8") {
      return {
        decode(input) {
          if (input === void 0) {
            return decoder.decode(input);
          } else {
            if (input.buffer instanceof SharedArrayBuffer) {
              return decoder.decode(input.slice(0));
            } else {
              return decoder.decode(input);
            }
          }
        }
      };
    }
  }),
  console,
  timer: Object.freeze({
    setTimeout(callback, ms, ...args) {
      const handle = setTimeout(callback, ms, ...args);
      return { dispose: () => clearTimeout(handle) };
    },
    setImmediate(callback, ...args) {
      const handle = setTimeout(callback, 0, ...args);
      return { dispose: () => clearTimeout(handle) };
    },
    setInterval(callback, ms, ...args) {
      const handle = setInterval(callback, ms, ...args);
      return { dispose: () => clearInterval(handle) };
    }
  }),
  clock: Object.freeze({
    realtime() {
      return BigInt(Date.now()) * 1000000n;
    },
    monotonic() {
      const now = self.performance.timeOrigin + self.performance.now();
      const ms = Math.trunc(now);
      const msf = now - ms;
      return BigInt(ms) * 1000000n + BigInt(Math.round(msf * 1e6));
    }
  }),
  crypto: Object.freeze({
    randomGet(size) {
      const result = new Uint8Array(size);
      self.crypto.getRandomValues(result);
      return result;
    },
    randomUUID() {
      if (crypto.randomUUID) {
        return crypto.randomUUID();
      }
      return "10000000-1000-4000-8000-100000000000".replace(
        /[018]/g,
        (c) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
      );
    }
  }),
  path: path_exports,
  workbench: Object.freeze({
    hasTrash: false
  })
});
function RIL() {
  return _ril;
}
((RIL2) => {
  function install() {
    if (!ral_default.isInstalled()) {
      ral_default.install(_ril);
    }
  }
  RIL2.install = install;
})(RIL || (RIL = {}));
if (!ral_default.isInstalled()) {
  ral_default.install(_ril);
}
var ril_default = RIL;

// src/web/test/index.ts
init_promises();

// src/common/test/index.ts
init_define_process();
init_ral();
var import_vscode10 = __toESM(require("vscode"));
init_service();
init_fileDescriptor();
init_kernel();
init_vscodeFileSystemDriver();
init_service();
async function createWorkspaceContent() {
  const path = ral_default().path;
  if (import_vscode10.default.workspace.workspaceFolders === void 0 || import_vscode10.default.workspace.workspaceFolders.length === 0) {
    throw new Error(`No test workspace found`);
  }
  const folder = import_vscode10.default.workspace.workspaceFolders[0].uri;
  const encoder2 = ral_default().TextEncoder.create();
  const fixture = folder.with({ path: path.join(folder.path, "fixture") });
  await import_vscode10.default.workspace.fs.createDirectory(fixture);
  const read = fixture.with({ path: path.join(fixture.path, "read") });
  const helloWorld = folder.with({ path: path.join(read.path, "helloWorld.txt") });
  await import_vscode10.default.workspace.fs.writeFile(helloWorld, encoder2.encode("Hello World"));
  const stats = await import_vscode10.default.workspace.fs.stat(helloWorld);
  await import_vscode10.default.workspace.fs.writeFile(folder.with({ path: path.join(read.path, "large.txt") }), encoder2.encode("1".repeat(3e3)));
  const tmp = folder.with({ path: path.join(folder.path, "tmp") });
  await import_vscode10.default.workspace.fs.createDirectory(tmp);
  return {
    root: folder,
    fixture,
    tmp,
    stats: {
      mtime: BigInt(stats.mtime) * 1000000n,
      ctime: BigInt(stats.ctime) * 1000000n
    }
  };
}
async function createTmp(workspaceContent) {
  await import_vscode10.default.workspace.fs.createDirectory(workspaceContent.tmp);
}
async function cleanupTmp(workspaceContent) {
  await import_vscode10.default.workspace.fs.delete(workspaceContent.tmp, { recursive: true });
}
async function cleanupWorkspaceContent(workspaceContent) {
  await import_vscode10.default.workspace.fs.delete(workspaceContent.tmp, { recursive: true });
  await import_vscode10.default.workspace.fs.delete(workspaceContent.fixture, { recursive: true });
}
function createWasiService(workspaceContent) {
  const fileDescriptors = new FileDescriptors();
  const deviceDrivers = kernel_default.deviceDrivers;
  const fileSystem = create2(kernel_default.nextDeviceId(), workspaceContent.root);
  deviceDrivers.add(fileSystem);
  const preOpenDirectories = /* @__PURE__ */ new Map([
    ["/workspace", fileSystem]
  ]);
  const env = { "var1": "value1", "var2": "value2" };
  const options = {
    args: ["arg1", "arg22", "arg333"],
    env
  };
  const clock = Clock.create();
  const fileSystemService = DeviceWasiService.create(deviceDrivers, fileDescriptors, clock, void 0, options);
  const environmentService = EnvironmentWasiService.create(fileDescriptors, "testApp", preOpenDirectories.entries(), options);
  const clockService = ClockWasiService.create(clock);
  const result = Object.assign({}, NoSysWasiService, environmentService, clockService, fileSystemService);
  return result;
}

// src/common/test/messages.ts
init_define_process();
var TestsDoneMessage;
((TestsDoneMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate.method === "testsDone";
  }
  TestsDoneMessage2.is = is;
})(TestsDoneMessage || (TestsDoneMessage = {}));
var ConsoleMessage;
((ConsoleMessage2) => {
  function is(message) {
    const candidate = message;
    return candidate.method === "console";
  }
  ConsoleMessage2.is = is;
})(ConsoleMessage || (ConsoleMessage = {}));
var TestSetupMessage;
((TestSetupMessage3) => {
  function is(message) {
    const candidate = message;
    return candidate.method === "testSetup";
  }
  TestSetupMessage3.is = is;
})(TestSetupMessage || (TestSetupMessage = {}));

// src/web/process.ts
init_define_process();
var import_vscode14 = require("vscode");
init_ral();

// src/common/preview1/process.ts
init_define_process();
init_ral();
var import_vscode13 = require("vscode");
init_fileDescriptor();
init_rootFileSystemDriver();

// src/common/preview1/terminalDriver.ts
init_define_process();
var import_vscode11 = require("vscode");
init_deviceDriver();
init_fileDescriptor();
init_wasi();
var TerminalBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;

// src/common/preview1/pipeDriver.ts
init_define_process();
var import_vscode12 = require("vscode");
init_deviceDriver();
init_fileDescriptor();
init_wasi();
var PipeBaseRights = Rights.fd_read | Rights.fd_fdstat_set_flags | Rights.fd_write | Rights.fd_filestat_get | Rights.poll_fd_readwrite;

// src/common/preview1/process.ts
init_service();
init_kernel();
init_wasi();
init_streams();
init_fileSystem();
var MapDirDescriptor;
((MapDirDescriptor2) => {
  function getDescriptors(descriptors) {
    let workspaceFolders;
    const extensions2 = [];
    const vscodeFileSystems = [];
    const memoryFileSystems = [];
    if (descriptors === void 0) {
      return { workspaceFolders, extensions: extensions2, vscodeFileSystems, memoryFileSystems };
    }
    for (const descriptor of descriptors) {
      if (descriptor.kind === "workspaceFolder") {
        workspaceFolders = descriptor;
      } else if (descriptor.kind === "extensionLocation") {
        extensions2.push(descriptor);
      } else if (descriptor.kind === "vscodeFileSystem") {
        vscodeFileSystems.push(descriptor);
      } else if (descriptor.kind === "memoryFileSystem") {
        memoryFileSystems.push(descriptor);
      }
    }
    return { workspaceFolders, extensions: extensions2, vscodeFileSystems, memoryFileSystems };
  }
  MapDirDescriptor2.getDescriptors = getDescriptors;
})(MapDirDescriptor || (MapDirDescriptor = {}));
var MountPointOptions;
((MountPointOptions2) => {
  function is(value) {
    const candidate = value;
    return candidate && Array.isArray(candidate.mountPoints);
  }
  MountPointOptions2.is = is;
})(MountPointOptions || (MountPointOptions = {}));
var RootFileSystemOptions;
((RootFileSystemOptions2) => {
  function is(value) {
    const candidate = value;
    return candidate && candidate.rootFileSystem instanceof WasmRootFileSystemImpl;
  }
  RootFileSystemOptions2.is = is;
})(RootFileSystemOptions || (RootFileSystemOptions = {}));

// src/web/process.ts
init_service();
var BrowserServiceConnection = class extends ServiceConnection {
  constructor(wasiService, port, logChannel) {
    super(wasiService, logChannel);
    __publicField(this, "port");
    this.port = port;
    this.port.onmessage = ((event2) => {
      this.handleMessage(event2.data).catch((error) => ral_default().console.error(error));
    });
  }
  postMessage(message) {
    try {
      this.port.postMessage(message);
    } catch (error) {
      ral_default().console.error(error);
    }
  }
};

// src/web/test/index.ts
ril_default.install();
async function run() {
  const workspaceContent = await createWorkspaceContent();
  await doRun(workspaceContent, true);
  try {
    await cleanupTmp(workspaceContent);
  } catch (err) {
    console.error(err);
  }
  await createTmp(workspaceContent);
  await doRun(workspaceContent, false);
  try {
    await cleanupWorkspaceContent(workspaceContent);
  } catch (err) {
    console.error(err);
  }
  init_mocha();
  mocha.setup({
    ui: "tdd",
    color: true,
    reporter: void 0
  });
  init_deviceDriver_main_test();
  return new Promise((resolve, reject) => {
    mocha.run((failures) => {
      if (failures > 0) {
        reject(new Error(`${failures} tests failed.`));
      } else {
        resolve();
      }
    });
  });
}
var TestBrowserServiceConnection = class extends BrowserServiceConnection {
  constructor(wasiService, port) {
    super(wasiService, port);
    __publicField(this, "_testDone");
    this._testDone = CapturedPromise.create();
  }
  testDone() {
    return this._testDone.promise;
  }
  async handleMessage(message) {
    if (TestsDoneMessage.is(message)) {
      if (message.failures > 0) {
        this._testDone.reject(new Error(`${message.failures} tests failed.`));
      } else {
        this._testDone.resolve();
      }
    } else if (ConsoleMessage.is(message)) {
      console[message.severity](...message.args);
    } else {
      return super.handleMessage(message);
    }
  }
};
async function doRun(workspaceContent, shared) {
  const wasiService = createWasiService(workspaceContent);
  const workerURL = "http://localhost:3000/static/devextensions/dist/web/test/testWorker.js?vscode-coi=3";
  const worker = new Worker(workerURL);
  const connection = new TestBrowserServiceConnection(wasiService, worker);
  await connection.workerReady();
  const message = { method: "testSetup", shared, stats: workspaceContent.stats };
  connection.postMessage(message);
  return connection.testDone();
}
/*! Bundled license information:

mocha/mocha.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <feross@feross.org> <http://feross.org>
   * @license  MIT
   *)
  (*!
   * mocha
   * Copyright(c) 2011-2026 OpenJS Foundation and contributors, https://openjsf.org
   * MIT Licensed
   *)

assert/build/internal/util/comparisons.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <feross@feross.org> <http://feross.org>
   * @license  MIT
   *)
*/
//# sourceMappingURL=index.js.map
