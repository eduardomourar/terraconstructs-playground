"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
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

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/debug.js
var require_debug = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/debug.js"(exports, module2) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module2.exports = debug;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/constants.js
var require_constants = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/constants.js"(exports, module2) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
    var RELEASE_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    module2.exports = {
      MAX_LENGTH,
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_SAFE_INTEGER,
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/re.js
var require_re = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/re.js"(exports, module2) {
    "use strict";
    var {
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_LENGTH
    } = require_constants();
    var debug = require_debug();
    exports = module2.exports = {};
    var re = exports.re = [];
    var safeRe = exports.safeRe = [];
    var src = exports.src = [];
    var safeSrc = exports.safeSrc = [];
    var t = exports.t = {};
    var R = 0;
    var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
    var safeRegexReplacements = [
      ["\\s", 1],
      ["\\d", MAX_LENGTH],
      [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
    ];
    var makeSafeRegex = (value) => {
      for (const [token, max] of safeRegexReplacements) {
        value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
      }
      return value;
    };
    var createToken = (name, value, isGlobal) => {
      const safe = makeSafeRegex(value);
      const index = R++;
      debug(name, index, value);
      t[name] = index;
      src[index] = value;
      safeSrc[index] = safe;
      re[index] = new RegExp(value, isGlobal ? "g" : void 0);
      safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
    };
    createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
    createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
    createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
    createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
    createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
    createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
    createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
    createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
    createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
    createToken("FULL", `^${src[t.FULLPLAIN]}$`);
    createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
    createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
    createToken("GTLT", "((?:<|>)?=?)");
    createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
    createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
    createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
    createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
    createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
    createToken("COERCERTL", src[t.COERCE], true);
    createToken("COERCERTLFULL", src[t.COERCEFULL], true);
    createToken("LONETILDE", "(?:~>?)");
    createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
    exports.tildeTrimReplace = "$1~";
    createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
    createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("LONECARET", "(?:\\^)");
    createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
    exports.caretTrimReplace = "$1^";
    createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
    createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
    createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
    createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
    exports.comparatorTrimReplace = "$1$2$3";
    createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
    createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
    createToken("STAR", "(<|>)?=?\\s*\\*");
    createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/parse-options.js
var require_parse_options = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/parse-options.js"(exports, module2) {
    "use strict";
    var looseOption = Object.freeze({ loose: true });
    var emptyOpts = Object.freeze({});
    var parseOptions = (options) => {
      if (!options) {
        return emptyOpts;
      }
      if (typeof options !== "object") {
        return looseOption;
      }
      return options;
    };
    module2.exports = parseOptions;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/identifiers.js
var require_identifiers = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/identifiers.js"(exports, module2) {
    "use strict";
    var numeric = /^[0-9]+$/;
    var compareIdentifiers = (a, b) => {
      if (typeof a === "number" && typeof b === "number") {
        return a === b ? 0 : a < b ? -1 : 1;
      }
      const anum = numeric.test(a);
      const bnum = numeric.test(b);
      if (anum && bnum) {
        a = +a;
        b = +b;
      }
      return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
    };
    var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
    module2.exports = {
      compareIdentifiers,
      rcompareIdentifiers
    };
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/semver.js
var require_semver = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/semver.js"(exports, module2) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re, t } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
    var SemVer = class _SemVer {
      constructor(version, options) {
        options = parseOptions(options);
        if (version instanceof _SemVer) {
          if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
            return version;
          } else {
            version = version.version;
          }
        } else if (typeof version !== "string") {
          throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
        }
        if (version.length > MAX_LENGTH) {
          throw new TypeError(
            `version is longer than ${MAX_LENGTH} characters`
          );
        }
        debug("SemVer", version, options);
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
        if (!m) {
          throw new TypeError(`Invalid Version: ${version}`);
        }
        this.raw = version;
        this.major = +m[1];
        this.minor = +m[2];
        this.patch = +m[3];
        if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
          throw new TypeError("Invalid major version");
        }
        if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
          throw new TypeError("Invalid minor version");
        }
        if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
          throw new TypeError("Invalid patch version");
        }
        if (!m[4]) {
          this.prerelease = [];
        } else {
          this.prerelease = m[4].split(".").map((id) => {
            if (/^[0-9]+$/.test(id)) {
              const num = +id;
              if (num >= 0 && num < MAX_SAFE_INTEGER) {
                return num;
              }
            }
            return id;
          });
        }
        this.build = m[5] ? m[5].split(".") : [];
        this.format();
      }
      format() {
        this.version = `${this.major}.${this.minor}.${this.patch}`;
        if (this.prerelease.length) {
          this.version += `-${this.prerelease.join(".")}`;
        }
        return this.version;
      }
      toString() {
        return this.version;
      }
      compare(other) {
        debug("SemVer.compare", this.version, this.options, other);
        if (!(other instanceof _SemVer)) {
          if (typeof other === "string" && other === this.version) {
            return 0;
          }
          other = new _SemVer(other, this.options);
        }
        if (other.version === this.version) {
          return 0;
        }
        return this.compareMain(other) || this.comparePre(other);
      }
      compareMain(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.major < other.major) {
          return -1;
        }
        if (this.major > other.major) {
          return 1;
        }
        if (this.minor < other.minor) {
          return -1;
        }
        if (this.minor > other.minor) {
          return 1;
        }
        if (this.patch < other.patch) {
          return -1;
        }
        if (this.patch > other.patch) {
          return 1;
        }
        return 0;
      }
      comparePre(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.prerelease.length && !other.prerelease.length) {
          return -1;
        } else if (!this.prerelease.length && other.prerelease.length) {
          return 1;
        } else if (!this.prerelease.length && !other.prerelease.length) {
          return 0;
        }
        let i = 0;
        do {
          const a = this.prerelease[i];
          const b = other.prerelease[i];
          debug("prerelease compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      compareBuild(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        let i = 0;
        do {
          const a = this.build[i];
          const b = other.build[i];
          debug("build compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      // preminor will bump the version up to the next minor release, and immediately
      // down to pre-release. premajor and prepatch work the same way.
      inc(release, identifier, identifierBase) {
        if (release.startsWith("pre")) {
          if (!identifier && identifierBase === false) {
            throw new Error("invalid increment argument: identifier is empty");
          }
          if (identifier) {
            const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
            if (!match || match[1] !== identifier) {
              throw new Error(`invalid identifier: ${identifier}`);
            }
          }
        }
        switch (release) {
          case "premajor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "preminor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "prepatch":
            this.prerelease.length = 0;
            this.inc("patch", identifier, identifierBase);
            this.inc("pre", identifier, identifierBase);
            break;
          // If the input is a non-prerelease version, this acts the same as
          // prepatch.
          case "prerelease":
            if (this.prerelease.length === 0) {
              this.inc("patch", identifier, identifierBase);
            }
            this.inc("pre", identifier, identifierBase);
            break;
          case "release":
            if (this.prerelease.length === 0) {
              throw new Error(`version ${this.raw} is not a prerelease`);
            }
            this.prerelease.length = 0;
            break;
          case "major":
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
              this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
          case "minor":
            if (this.patch !== 0 || this.prerelease.length === 0) {
              this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
          case "patch":
            if (this.prerelease.length === 0) {
              this.patch++;
            }
            this.prerelease = [];
            break;
          // This probably shouldn't be used publicly.
          // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
          case "pre": {
            const base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [base];
            } else {
              let i = this.prerelease.length;
              while (--i >= 0) {
                if (typeof this.prerelease[i] === "number") {
                  this.prerelease[i]++;
                  i = -2;
                }
              }
              if (i === -1) {
                if (identifier === this.prerelease.join(".") && identifierBase === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(base);
              }
            }
            if (identifier) {
              let prerelease = [identifier, base];
              if (identifierBase === false) {
                prerelease = [identifier];
              }
              if (compareIdentifiers(this.prerelease[0], identifier) === 0) {
                if (isNaN(this.prerelease[1])) {
                  this.prerelease = prerelease;
                }
              } else {
                this.prerelease = prerelease;
              }
            }
            break;
          }
          default:
            throw new Error(`invalid increment argument: ${release}`);
        }
        this.raw = this.format();
        if (this.build.length) {
          this.raw += `+${this.build.join(".")}`;
        }
        return this;
      }
    };
    module2.exports = SemVer;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/parse.js
var require_parse = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/parse.js"(exports, module2) {
    "use strict";
    var SemVer = require_semver();
    var parse = (version, options, throwErrors = false) => {
      if (version instanceof SemVer) {
        return version;
      }
      try {
        return new SemVer(version, options);
      } catch (er) {
        if (!throwErrors) {
          return null;
        }
        throw er;
      }
    };
    module2.exports = parse;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/lrucache.js
var require_lrucache = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/internal/lrucache.js"(exports, module2) {
    "use strict";
    var LRUCache = class {
      constructor() {
        this.max = 1e3;
        this.map = /* @__PURE__ */ new Map();
      }
      get(key) {
        const value = this.map.get(key);
        if (value === void 0) {
          return void 0;
        } else {
          this.map.delete(key);
          this.map.set(key, value);
          return value;
        }
      }
      delete(key) {
        return this.map.delete(key);
      }
      set(key, value) {
        const deleted = this.delete(key);
        if (!deleted && value !== void 0) {
          if (this.map.size >= this.max) {
            const firstKey = this.map.keys().next().value;
            this.delete(firstKey);
          }
          this.map.set(key, value);
        }
        return this;
      }
    };
    module2.exports = LRUCache;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/compare.js
var require_compare = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/compare.js"(exports, module2) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module2.exports = compare;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/eq.js
var require_eq = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/eq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module2.exports = eq;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/neq.js
var require_neq = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/neq.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module2.exports = neq;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/gt.js
var require_gt = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/gt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module2.exports = gt;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/gte.js
var require_gte = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/gte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module2.exports = gte;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/lt.js
var require_lt = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/lt.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lt = (a, b, loose) => compare(a, b, loose) < 0;
    module2.exports = lt;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/lte.js
var require_lte = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/lte.js"(exports, module2) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module2.exports = lte;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/cmp.js
var require_cmp = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/cmp.js"(exports, module2) {
    "use strict";
    var eq = require_eq();
    var neq = require_neq();
    var gt = require_gt();
    var gte = require_gte();
    var lt = require_lt();
    var lte = require_lte();
    var cmp = (a, op, b, loose) => {
      switch (op) {
        case "===":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a === b;
        case "!==":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a !== b;
        case "":
        case "=":
        case "==":
          return eq(a, b, loose);
        case "!=":
          return neq(a, b, loose);
        case ">":
          return gt(a, b, loose);
        case ">=":
          return gte(a, b, loose);
        case "<":
          return lt(a, b, loose);
        case "<=":
          return lte(a, b, loose);
        default:
          throw new TypeError(`Invalid operator: ${op}`);
      }
    };
    module2.exports = cmp;
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/comparator.js
var require_comparator = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/comparator.js"(exports, module2) {
    "use strict";
    var ANY = /* @__PURE__ */ Symbol("SemVer ANY");
    var Comparator = class _Comparator {
      static get ANY() {
        return ANY;
      }
      constructor(comp, options) {
        options = parseOptions(options);
        if (comp instanceof _Comparator) {
          if (comp.loose === !!options.loose) {
            return comp;
          } else {
            comp = comp.value;
          }
        }
        comp = comp.trim().split(/\s+/).join(" ");
        debug("comparator", comp, options);
        this.options = options;
        this.loose = !!options.loose;
        this.parse(comp);
        if (this.semver === ANY) {
          this.value = "";
        } else {
          this.value = this.operator + this.semver.version;
        }
        debug("comp", this);
      }
      parse(comp) {
        const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
        const m = comp.match(r);
        if (!m) {
          throw new TypeError(`Invalid comparator: ${comp}`);
        }
        this.operator = m[1] !== void 0 ? m[1] : "";
        if (this.operator === "=") {
          this.operator = "";
        }
        if (!m[2]) {
          this.semver = ANY;
        } else {
          this.semver = new SemVer(m[2], this.options.loose);
        }
      }
      toString() {
        return this.value;
      }
      test(version) {
        debug("Comparator.test", version, this.options.loose);
        if (this.semver === ANY || version === ANY) {
          return true;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        return cmp(version, this.operator, this.semver, this.options);
      }
      intersects(comp, options) {
        if (!(comp instanceof _Comparator)) {
          throw new TypeError("a Comparator is required");
        }
        if (this.operator === "") {
          if (this.value === "") {
            return true;
          }
          return new Range(comp.value, options).test(this.value);
        } else if (comp.operator === "") {
          if (comp.value === "") {
            return true;
          }
          return new Range(this.value, options).test(comp.semver);
        }
        options = parseOptions(options);
        if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
          return false;
        }
        if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
          return false;
        }
        if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
          return true;
        }
        if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
          return true;
        }
        if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
          return true;
        }
        if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
          return true;
        }
        if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
          return true;
        }
        return false;
      }
    };
    module2.exports = Comparator;
    var parseOptions = require_parse_options();
    var { safeRe: re, t } = require_re();
    var cmp = require_cmp();
    var debug = require_debug();
    var SemVer = require_semver();
    var Range = require_range();
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/range.js
var require_range = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/classes/range.js"(exports, module2) {
    "use strict";
    var SPACE_CHARACTERS = /\s+/g;
    var Range = class _Range {
      constructor(range, options) {
        options = parseOptions(options);
        if (range instanceof _Range) {
          if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
            return range;
          } else {
            return new _Range(range.raw, options);
          }
        }
        if (range instanceof Comparator) {
          this.raw = range.value;
          this.set = [[range]];
          this.formatted = void 0;
          return this;
        }
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
        this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
        if (!this.set.length) {
          throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        }
        if (this.set.length > 1) {
          const first = this.set[0];
          this.set = this.set.filter((c) => !isNullSet(c[0]));
          if (this.set.length === 0) {
            this.set = [first];
          } else if (this.set.length > 1) {
            for (const c of this.set) {
              if (c.length === 1 && isAny(c[0])) {
                this.set = [c];
                break;
              }
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let i = 0; i < this.set.length; i++) {
            if (i > 0) {
              this.formatted += "||";
            }
            const comps = this.set[i];
            for (let k = 0; k < comps.length; k++) {
              if (k > 0) {
                this.formatted += " ";
              }
              this.formatted += comps[k].toString().trim();
            }
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(range) {
        range = range.replace(BUILDSTRIPRE, "");
        const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
        const memoKey = memoOpts + ":" + range;
        const cached = cache.get(memoKey);
        if (cached) {
          return cached;
        }
        const loose = this.options.loose;
        const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
        range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
        debug("hyphen replace", range);
        range = range.replace(re[t.COMPARATORTRIM], comparatorTrimReplace);
        debug("comparator trim", range);
        range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
        debug("tilde trim", range);
        range = range.replace(re[t.CARETTRIM], caretTrimReplace);
        debug("caret trim", range);
        let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
        if (loose) {
          rangeList = rangeList.filter((comp) => {
            debug("loose invalid filter", comp, this.options);
            return !!comp.match(re[t.COMPARATORLOOSE]);
          });
        }
        debug("range list", rangeList);
        const rangeMap = /* @__PURE__ */ new Map();
        const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
        for (const comp of comparators) {
          if (isNullSet(comp)) {
            return [comp];
          }
          rangeMap.set(comp.value, comp);
        }
        if (rangeMap.size > 1 && rangeMap.has("")) {
          rangeMap.delete("");
        }
        const result = [...rangeMap.values()];
        cache.set(memoKey, result);
        return result;
      }
      intersects(range, options) {
        if (!(range instanceof _Range)) {
          throw new TypeError("a Range is required");
        }
        return this.set.some((thisComparators) => {
          return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
            return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
              return rangeComparators.every((rangeComparator) => {
                return thisComparator.intersects(rangeComparator, options);
              });
            });
          });
        });
      }
      // if ANY of the sets match ALL of its comparators, then pass
      test(version) {
        if (!version) {
          return false;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        for (let i = 0; i < this.set.length; i++) {
          if (testSet(this.set[i], version, this.options)) {
            return true;
          }
        }
        return false;
      }
    };
    module2.exports = Range;
    var LRU = require_lrucache();
    var cache = new LRU();
    var parseOptions = require_parse_options();
    var Comparator = require_comparator();
    var debug = require_debug();
    var SemVer = require_semver();
    var {
      safeRe: re,
      src,
      t,
      comparatorTrimReplace,
      tildeTrimReplace,
      caretTrimReplace
    } = require_re();
    var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
    var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
    var isNullSet = (c) => c.value === "<0.0.0-0";
    var isAny = (c) => c.value === "";
    var isSatisfiable = (comparators, options) => {
      let result = true;
      const remainingComparators = comparators.slice();
      let testComparator = remainingComparators.pop();
      while (result && remainingComparators.length) {
        result = remainingComparators.every((otherComparator) => {
          return testComparator.intersects(otherComparator, options);
        });
        testComparator = remainingComparators.pop();
      }
      return result;
    };
    var parseComparator = (comp, options) => {
      comp = comp.replace(re[t.BUILD], "");
      debug("comp", comp, options);
      comp = replaceCarets(comp, options);
      debug("caret", comp);
      comp = replaceTildes(comp, options);
      debug("tildes", comp);
      comp = replaceXRanges(comp, options);
      debug("xrange", comp);
      comp = replaceStars(comp, options);
      debug("stars", comp);
      return comp;
    };
    var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("tilde", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0 <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          ret = `>=${M}.${m}.0 <${M}.${+m + 1}.0-0`;
        } else if (pr) {
          debug("replaceTilde pr", pr);
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        } else {
          ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
        }
        debug("tilde return", ret);
        return ret;
      });
    };
    var replaceCarets = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
    };
    var replaceCaret = (comp, options) => {
      debug("caret", comp, options);
      const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("caret", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          if (M === "0") {
            ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
          } else {
            ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
          }
        } else if (pr) {
          debug("replaceCaret pr", pr);
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
          }
        } else {
          debug("no pr");
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p}${z} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}${z} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
          }
        }
        debug("caret return", ret);
        return ret;
      });
    };
    var replaceXRanges = (comp, options) => {
      debug("replaceXRanges", comp, options);
      return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
    };
    var replaceXRange = (comp, options) => {
      comp = comp.trim();
      const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
      return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
        debug("xRange", comp, ret, gtlt, M, m, p, pr);
        const xM = isX(M);
        const xm = xM || isX(m);
        const xp = xm || isX(p);
        const anyX = xp;
        if (gtlt === "=" && anyX) {
          gtlt = "";
        }
        pr = options.includePrerelease ? "-0" : "";
        if (xM) {
          if (gtlt === ">" || gtlt === "<") {
            ret = "<0.0.0-0";
          } else {
            ret = "*";
          }
        } else if (gtlt && anyX) {
          if (xm) {
            m = 0;
          }
          p = 0;
          if (gtlt === ">") {
            gtlt = ">=";
            if (xm) {
              M = +M + 1;
              m = 0;
              p = 0;
            } else {
              m = +m + 1;
              p = 0;
            }
          } else if (gtlt === "<=") {
            gtlt = "<";
            if (xm) {
              M = +M + 1;
            } else {
              m = +m + 1;
            }
          }
          if (gtlt === "<") {
            pr = "-0";
          }
          ret = `${gtlt + M}.${m}.${p}${pr}`;
        } else if (xm) {
          ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
        } else if (xp) {
          ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
        }
        debug("xRange return", ret);
        return ret;
      });
    };
    var replaceStars = (comp, options) => {
      debug("replaceStars", comp, options);
      return comp.trim().replace(re[t.STAR], "");
    };
    var replaceGTE0 = (comp, options) => {
      debug("replaceGTE0", comp, options);
      return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
    };
    var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
      if (isX(fM)) {
        from = "";
      } else if (isX(fm)) {
        from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
      } else if (isX(fp)) {
        from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
      } else if (fpr) {
        from = `>=${from}`;
      } else {
        from = `>=${from}${incPr ? "-0" : ""}`;
      }
      if (isX(tM)) {
        to = "";
      } else if (isX(tm)) {
        to = `<${+tM + 1}.0.0-0`;
      } else if (isX(tp)) {
        to = `<${tM}.${+tm + 1}.0-0`;
      } else if (tpr) {
        to = `<=${tM}.${tm}.${tp}-${tpr}`;
      } else if (incPr) {
        to = `<${tM}.${tm}.${+tp + 1}-0`;
      } else {
        to = `<=${to}`;
      }
      return `${from} ${to}`.trim();
    };
    var testSet = (set, version, options) => {
      for (let i = 0; i < set.length; i++) {
        if (!set[i].test(version)) {
          return false;
        }
      }
      if (version.prerelease.length && !options.includePrerelease) {
        for (let i = 0; i < set.length; i++) {
          debug(set[i].semver);
          if (set[i].semver === Comparator.ANY) {
            continue;
          }
          if (set[i].semver.prerelease.length > 0) {
            const allowed = set[i].semver;
            if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
              return true;
            }
          }
        }
        return false;
      }
      return true;
    };
  }
});

// ../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/node_modules/semver/functions/satisfies.js"(exports, module2) {
    "use strict";
    var Range = require_range();
    var satisfies = (version, range, options) => {
      try {
        range = new Range(range, options);
      } catch (er) {
        return false;
      }
      return range.test(version);
    };
    module2.exports = satisfies;
  }
});

// ../../../../vscode-wasm/wasm-wasi/lib/api/v2.js
var require_v2 = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/lib/api/v2.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Wasm2 = void 0;
    var vscode_1 = require("vscode");
    var semverParse = require_parse();
    var semverSatisfies = require_satisfies();
    var Wasm25;
    (function(Wasm26) {
      let $api = void 0;
      let $promise = void 0;
      function api() {
        if ($api === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($api === void 0) {
          throw new Error(`Wasm2 API not yet loaded. Call await Wasm2.load() first.`);
        }
        return $api;
      }
      Wasm26.api = api;
      async function load() {
        if ($promise === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($promise !== void 0) {
          return $promise;
        }
        const wasiCoreExt = vscode_1.extensions.getExtension("ms-vscode.wasm-wasi-core");
        if (wasiCoreExt === void 0) {
          throw new Error(`Unable to load WASM WASI Core extension.`);
        }
        $promise = doLoad(wasiCoreExt);
        return $promise;
      }
      Wasm26.load = load;
      async function doLoad(wasiCoreExt) {
        try {
          const loader = await wasiCoreExt.activate();
          const api2 = loader.load(2);
          if (api2.versions.api === void 0 || api2.versions.api < 2 || api2.preview3 === void 0) {
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} does not provide API version 2`);
          }
          const extVersion = semverParse(api2.versions.extension);
          if (extVersion === null) {
            throw new Error(`Unable to parse WASM WASI Core extension version: ${api2.versions.extension}`);
          }
          if (!semverSatisfies(extVersion, "^1.0.4")) {
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} is not compatible with this API version 2`);
          }
          $api = api2;
          return $api;
        } catch (error) {
          $api = null;
          throw error;
        }
      }
    })(Wasm25 || (exports.Wasm2 = Wasm25 = {}));
  }
});

// ../../../../vscode-wasm/wasm-wasi/lib/api/v1.js
var require_v1 = __commonJS({
  "../../../../vscode-wasm/wasm-wasi/lib/api/v1.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Wasm = exports.Filetype = exports.OpenFlags = exports.PseudoterminalState = void 0;
    var vscode_1 = require("vscode");
    var semverParse = require_parse();
    var semverSatisfies = require_satisfies();
    var PseudoterminalState;
    (function(PseudoterminalState2) {
      PseudoterminalState2[PseudoterminalState2["free"] = 1] = "free";
      PseudoterminalState2[PseudoterminalState2["idle"] = 2] = "idle";
      PseudoterminalState2[PseudoterminalState2["busy"] = 3] = "busy";
    })(PseudoterminalState || (exports.PseudoterminalState = PseudoterminalState = {}));
    var OpenFlags;
    (function(OpenFlags2) {
      OpenFlags2.none = 0;
      OpenFlags2.create = 1 << 0;
      OpenFlags2.directory = 1 << 1;
      OpenFlags2.exclusive = 1 << 2;
      OpenFlags2.truncate = 1 << 3;
    })(OpenFlags || (exports.OpenFlags = OpenFlags = {}));
    var Filetype;
    (function(Filetype2) {
      Filetype2[Filetype2["unknown"] = 0] = "unknown";
      Filetype2[Filetype2["directory"] = 1] = "directory";
      Filetype2[Filetype2["regular_file"] = 2] = "regular_file";
      Filetype2[Filetype2["character_device"] = 3] = "character_device";
    })(Filetype || (exports.Filetype = Filetype = {}));
    var Wasm;
    (function(Wasm3) {
      let $api = void 0;
      let $promise = void 0;
      function api() {
        if ($api === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($api === void 0) {
          throw new Error(`Wasm API not yet loaded. Call await Wasm.load() first.`);
        }
        return $api;
      }
      Wasm3.api = api;
      async function load() {
        if ($promise === null) {
          throw new Error(`Unable to activate WASM WASI Core extension`);
        }
        if ($promise !== void 0) {
          return $promise;
        }
        const wasiCoreExt = vscode_1.extensions.getExtension("ms-vscode.wasm-wasi-core");
        if (wasiCoreExt === void 0) {
          throw new Error(`Unable to load WASM WASI Core extension.`);
        }
        $promise = doLoad(wasiCoreExt);
        return $promise;
      }
      Wasm3.load = load;
      async function doLoad(wasiCoreExt) {
        try {
          const loader = await wasiCoreExt.activate();
          try {
            let api2;
            let extVersion;
            if (isAPILoader(loader)) {
              api2 = loader.load(1);
              extVersion = semverParse(api2.versions.extension);
            } else if (isWasmLiteral(loader)) {
              api2 = ensureVersions(loader, 1);
              extVersion = semverParse(api2.versions.extension);
            } else {
              throw new Error(`Invalid WASM WASI Core extension API. Expected to find a 'load' function or a WASM namespace literal.`);
            }
            if (extVersion === null) {
              throw new Error(`Unable to parse WASM WASI Core extension version: ${api2.versions.extension}`);
            }
            if (semverSatisfies(extVersion, "^0.13.3")) {
              $api = api2;
              return $api;
            }
            if (semverSatisfies(extVersion, "^1.0.0")) {
              $api = api2;
              return $api;
            }
            throw new Error(`WASM WASI Core extension version ${api2.versions.extension} is not compatible with this API version ${1}`);
          } catch (error) {
            $api = null;
            throw error;
          }
        } catch (err) {
          $promise = null;
          throw new Error(`Unable to activate WASM WASI Core extension: ${err}`);
        }
      }
      function isAPILoader(value) {
        return typeof value.load === "function";
      }
      function isWasmLiteral(value) {
        return typeof value.createProcess === "function";
      }
      function ensureVersions(wasm, api2) {
        const value = wasm;
        if (value.versions === void 0) {
          if (value.version === void 0) {
            throw new Error(`Invalid WASM WASI Core API. Expected to find a 'version' property.`);
          }
          value.versions = { api: api2, extension: value.version };
        }
        return wasm;
      }
    })(Wasm || (exports.Wasm = Wasm = {}));
  }
});

// src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate
});
module.exports = __toCommonJS(extension_exports);

// ../../../../vscode-wasm/webshell/lib/common/client.js
var import_vscode = require("vscode");
var WebShell;
(function(WebShell2) {
  let $promise;
  async function load() {
    if ($promise !== void 0) {
      return $promise;
    }
    const webshellExt = import_vscode.extensions.getExtension("ms-vscode.webshell");
    if (webshellExt === void 0) {
      throw new Error(`Unable to load Webshell extension.`);
    }
    $promise = doLoad(webshellExt);
    return $promise;
  }
  WebShell2.load = load;
  async function doLoad(webshellExt) {
    const loader = await webshellExt.activate();
    return loader.load(1);
  }
})(WebShell || (WebShell = {}));

// src/awsCdkTool.ts
var import_vscode3 = require("vscode");

// src/emulator.ts
var import_vscode2 = require("vscode");
var EMULATOR_ENDPOINT = "https://emulator.local.invalid";
var CLOUDFORMATION_AUTHORITY = "cloudformation.local.invalid";
var SERVICES_IN_CLOUDFORMATION_COMPONENT = /* @__PURE__ */ new Set(["s3", "iam", "ssm", "ecr", "kms", "lambda", "apigateway"]);
var emulatorLoaded;
function signingService(request) {
  const scope = request.headers.get("authorization")?.split("Credential=")[1]?.split(/[,\s]/)[0];
  return scope?.split("/")[3];
}
async function routeToCloudFormationComponent(request, fetchInEmulator) {
  const url = new URL(request.url);
  url.host = CLOUDFORMATION_AUTHORITY;
  const body = request.method === "GET" || request.method === "HEAD" ? void 0 : await request.arrayBuffer();
  return fetchInEmulator(url.toString(), { method: request.method, headers: request.headers, body });
}
function loadEmulator(extensionUri) {
  if (emulatorLoaded === void 0) {
    const uri = import_vscode2.Uri.joinPath(extensionUri, "emulator", "external-dispatch-bridge.js");
    emulatorLoaded = import(`${uri.toString()}`).then(() => {
      const fetchInEmulator = globalThis.fetch;
      globalThis.fetch = (input, init) => {
        const request = input instanceof Request && init === void 0 ? input : new Request(input, init);
        const url = new URL(request.url);
        const service = url.hostname === new URL(EMULATOR_ENDPOINT).hostname ? signingService(request) : void 0;
        if (service !== void 0 && SERVICES_IN_CLOUDFORMATION_COMPONENT.has(service)) {
          return routeToCloudFormationComponent(request, fetchInEmulator);
        }
        return fetchInEmulator(request);
      };
    });
  }
  return emulatorLoaded;
}

// src/awsCdkTool.ts
var import_v2 = __toESM(require_v2());

// ../../../../vscode-wasm/webshell/lib/common/stdio.js
function writeTo(stdio, sink) {
  return (buffer) => {
    const descriptor = stdio[sink];
    if (descriptor === void 0 || descriptor.kind !== "terminal") {
      return;
    }
    void descriptor.terminal.write(buffer);
  };
}

// src/awsCdkTool.ts
var WORKSPACE_MOUNT_POINT = "/workspace";
var TMP_MOUNT_POINT = "/tmp";
var ALIASES = {
  synth: "synthesize",
  ls: "listStacks",
  list: "listStacks",
  "--version": "version",
  "--help": "help",
  "-h": "help",
  "": "help"
};
var EMULATOR_COMMANDS = /* @__PURE__ */ new Set(["bootstrap", "deploy", "diff", "destroy"]);
var EMULATOR_ENVIRONMENT = {
  AWS_ENDPOINT_URL: EMULATOR_ENDPOINT,
  AWS_REGION: "us-east-1",
  AWS_ACCESS_KEY_ID: "test",
  AWS_SECRET_ACCESS_KEY: "test"
};
function toKebabCase(exportName) {
  return exportName.replace(/([A-Z])/g, "-$1").toLowerCase();
}
function resolveExportName(exports, subcommand) {
  const candidates = exports;
  const alias = ALIASES[subcommand];
  if (alias !== void 0 && typeof candidates[alias] === "function") {
    return alias;
  }
  for (const key of Object.keys(candidates)) {
    if (key === "_util" || typeof candidates[key] !== "function") {
      continue;
    }
    if (toKebabCase(key) === subcommand) {
      return key;
    }
  }
  return void 0;
}
var AwsCdkTool = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "component");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("cdk", async (_command, args, _cwd, stdio) => {
      return this.execute(args, stdio);
    });
  }
  async getComponent() {
    if (this.component === void 0) {
      const uri = import_vscode3.Uri.joinPath(this.context.extensionUri, "wasm", "aws-cdk-preview2", "aws-cdk.js");
      this.component = import(`${uri.toString()}`);
    }
    return this.component;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => WebAssembly.compileStreaming(fetch(import_vscode3.Uri.joinPath(extensionUri, "wasm", "aws-cdk-preview2", name).toString()));
  }
  async execute(args, stdio) {
    const subcommand = args[0] ?? "";
    const wasm2 = await import_v2.Wasm2.load();
    const preopens = {
      [TMP_MOUNT_POINT]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
    };
    const workspaceFolder = import_vscode3.workspace.workspaceFolders?.[0];
    if (workspaceFolder !== void 0) {
      preopens[WORKSPACE_MOUNT_POINT] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceFolder.uri));
    }
    const component = await this.getComponent();
    const exportKey = subcommand === "ls" ? "listStacks" : ALIASES[subcommand] ?? subcommand;
    const usesEmulator = EMULATOR_COMMANDS.has(exportKey);
    if (usesEmulator) {
      await loadEmulator(this.context.extensionUri);
    }
    return wasm2.preview3.runPreview2Component(
      component,
      this.getCoreModuleLoader(),
      async () => wasm2.preview3.createPreview2ImportScope({
        cli: {
          arguments: args,
          environment: usesEmulator ? EMULATOR_ENVIRONMENT : {},
          initialCwd: WORKSPACE_MOUNT_POINT,
          stdin: { blockingRead: () => new Uint8Array() },
          stdout: { write: writeTo(stdio, "out") },
          stderr: { write: writeTo(stdio, "err") }
        },
        filesystem: {
          adapter: await wasm2.preview3.createFilesystemAdapter(),
          preopens
        }
      }),
      async (exports) => {
        const exportName = resolveExportName(exports, subcommand);
        if (exportName === void 0) {
          writeTo(stdio, "err")(new TextEncoder().encode(`cdk: unknown command '${subcommand}'. Run "cdk help" for the list of commands.
`));
          return 1;
        }
        try {
          const result = await exports[exportName]();
          if (exportName === "init") {
            if (workspaceFolder === void 0) {
              writeTo(stdio, "err")(new TextEncoder().encode("cdk: init needs an open workspace folder to write into\n"));
              return 1;
            }
            await this.writeInitResult(JSON.parse(result), workspaceFolder.uri, stdio);
            return 0;
          }
          if (result !== "") {
            writeTo(stdio, "out")(new TextEncoder().encode(`${result}
`));
          }
          return 0;
        } catch (error) {
          const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
          writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
          return 1;
        }
      }
    );
  }
  /** `init()` returns a project template as JSON rather than writing through WASI; the host materializes it. */
  async writeInitResult(result, root, stdio) {
    const out = writeTo(stdio, "out");
    for (const [relativePath, content] of Object.entries(result.files)) {
      const uri = import_vscode3.Uri.joinPath(root, ...relativePath.split("/"));
      await import_vscode3.workspace.fs.createDirectory(import_vscode3.Uri.joinPath(uri, ".."));
      await import_vscode3.workspace.fs.writeFile(uri, new TextEncoder().encode(content));
      out(new TextEncoder().encode(`${relativePath}
`));
    }
    out(new TextEncoder().encode(`Applying project template "${result.projectName}"
`));
  }
};

// src/awsCliTool.ts
var import_vscode4 = require("vscode");
var import_v22 = __toESM(require_v2());
var WORKSPACE_MOUNT_POINT2 = "/workspace";
var TMP_MOUNT_POINT2 = "/tmp";
var PROGRAM_NAME = "aws";
var LOCAL_COMMANDS = /* @__PURE__ */ new Set(["", "help", "--help", "-h", "--version"]);
var EMULATOR_PROVIDERS = {
  provideCredentials: () => ({ accessKeyId: "test", secretAccessKey: "test" }),
  provideRegion: (region) => region ?? "us-east-1"
};
var AwsCliTool = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "component");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("aws", async (_command, args, _cwd, stdio) => {
      return this.execute(args, stdio);
    });
  }
  async getComponent() {
    if (this.component === void 0) {
      const uri = import_vscode4.Uri.joinPath(this.context.extensionUri, "wasm", "aws-cli-preview2", "aws.js");
      this.component = import(`${uri.toString()}`);
    }
    return this.component;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => WebAssembly.compileStreaming(fetch(import_vscode4.Uri.joinPath(extensionUri, "wasm", "aws-cli-preview2", name).toString()));
  }
  async execute(args, stdio) {
    const subcommand = args[0] ?? "";
    const wasm2 = await import_v22.Wasm2.load();
    const preopens = {
      [TMP_MOUNT_POINT2]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
    };
    const workspaceFolder = import_vscode4.workspace.workspaceFolders?.[0];
    if (workspaceFolder !== void 0) {
      preopens[WORKSPACE_MOUNT_POINT2] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceFolder.uri));
    }
    const component = await this.getComponent();
    const needsEmulator = !LOCAL_COMMANDS.has(subcommand);
    if (needsEmulator) {
      await loadEmulator(this.context.extensionUri);
    }
    return wasm2.preview3.runPreview2Component(
      component,
      this.getCoreModuleLoader(),
      async () => {
        const scope = await wasm2.preview3.createPreview2ImportScope({
          cli: {
            arguments: [PROGRAM_NAME, ...args],
            environment: needsEmulator ? { AWS_ENDPOINT_URL: EMULATOR_ENDPOINT } : {},
            initialCwd: WORKSPACE_MOUNT_POINT2,
            stdin: { blockingRead: () => new Uint8Array() },
            stdout: { write: writeTo(stdio, "out") },
            stderr: { write: writeTo(stdio, "err") }
          },
          filesystem: {
            adapter: await wasm2.preview3.createFilesystemAdapter(),
            preopens
          }
        });
        return {
          ...scope,
          imports: {
            ...scope.imports,
            "component:aws-cli/providers": EMULATOR_PROVIDERS
          }
        };
      },
      async (exports) => {
        try {
          await exports.run.run();
          return 0;
        } catch (error) {
          const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
          writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
          return 1;
        }
      }
    );
  }
};

// src/cdktnTool.ts
var import_vscode5 = require("vscode");
var import_v23 = __toESM(require_v2());
var SYNTH_FILE_NAME = "cdktn.tf.json";
var TMP_MOUNT_POINT3 = "/tmp";
var TOFU_SERIAL_FLAG = "-parallelism=1";
var OUT_DIR = "cdktf.out";
var STACKS_DIR = "stacks";
var WORKSPACE_MOUNT_POINT3 = "/workspace";
var APP_EXTERNALS = ["cdktn", "constructs", "terraconstructs/lib/aws", "terraconstructs/lib/aws/compute", "terraconstructs/lib/aws/storage", "@tcons/cdk-dynamo-table-viewer"];
var BUNDLE_FILE_NAME = ".cdktn-bundle.cjs";
var REAL_SYNTH_FILE_NAME = "cdk.tf.json";
var ALIASES2 = {
  ls: "listStacks",
  list: "listStacks",
  "--version": "version"
};
var HELP_ALIASES = /* @__PURE__ */ new Set(["help", "--help", "-h", ""]);
var HELP_TEXT = [
  "cdktn - TerraConstructs playground tool",
  "",
  "Synthesizes a fixed demo stack (one AwsStack with one storage.Bucket)",
  "and, for deploy/diff/destroy, runs it through the real `tofu` component",
  "instead of the TerraConstructs component's own built-in SigV4 shortcut.",
  "",
  `  synth         Write the synthesized OpenTofu/Terraform JSON to ${OUT_DIR}/${STACKS_DIR}/<stack>/${SYNTH_FILE_NAME}`,
  "  deploy        synth, then `tofu init` + `tofu apply -auto-approve`",
  "  diff          synth, then `tofu init` + `tofu plan`",
  "  destroy       `tofu init` + `tofu destroy -auto-approve`",
  "  list-stacks   Print the fixed stack's id (alias: ls, list)",
  "  version       Print the TerraConstructs component's package version",
  "  help          This text"
].join("\n");
function adjustForWasiTofu(json) {
  const parsed = JSON.parse(json);
  if (parsed.terraform?.backend !== void 0) {
    delete parsed.terraform.backend;
  }
  for (const [name, provider] of Object.entries(parsed.terraform?.required_providers ?? {})) {
    provider.source = `terraform.io/builtin/${name}`;
    delete provider.version;
  }
  return JSON.stringify(parsed, void 0, 2);
}
function toKebabCase2(exportName) {
  return exportName.replace(/([A-Z])/g, "-$1").toLowerCase();
}
function resolveExportName2(exports, subcommand) {
  const candidates = exports;
  const alias = ALIASES2[subcommand];
  if (alias !== void 0 && typeof candidates[alias] === "function") {
    return alias;
  }
  for (const key of Object.keys(candidates)) {
    if (key === "_util" || key === "synthesizeApp" || typeof candidates[key] !== "function") {
      continue;
    }
    if (toKebabCase2(key) === subcommand) {
      return key;
    }
  }
  return void 0;
}
var CdktnTool = class {
  constructor(context, tofu, tsc, esbuild) {
    __publicField(this, "context");
    __publicField(this, "tofu");
    __publicField(this, "tsc");
    __publicField(this, "esbuild");
    __publicField(this, "component");
    this.context = context;
    this.tofu = tofu;
    this.tsc = tsc;
    this.esbuild = esbuild;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("cdktn", async (_command, args, cwd, stdio, rootFileSystem) => {
      return this.execute(args, cwd, stdio, rootFileSystem);
    });
  }
  async getComponent() {
    if (this.component === void 0) {
      const uri = import_vscode5.Uri.joinPath(this.context.extensionUri, "wasm", "terraconstructs-preview2", "terraconstructs.js");
      this.component = import(`${uri.toString()}`);
    }
    return this.component;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => WebAssembly.compileStreaming(fetch(import_vscode5.Uri.joinPath(extensionUri, "wasm", "terraconstructs-preview2", name).toString()));
  }
  /**
   * `/tmp` scratch space, backed by memory and discarded after each call -
   * unlike the README's claim that `synthesize()` needs no real file I/O
   * at runtime, every export actually touches `/tmp` now (confirmed by
   * running `list-stacks` without it: `ENOENT: no WASI preopen contains
   * '/tmp'`), likely cdktn's own asset-staging path. `deploy`/`diff`/
   * `destroy`'s own one-file local-backend state (`src/state.mjs`) would
   * also live here, but this tool never calls those exports - see the
   * class doc.
   */
  async createFilesystem(wasm2, workspaceUri) {
    const preopens = {
      [TMP_MOUNT_POINT3]: await wasm2.preview3.loadDirectoryCapability(await wasm2.preview3.createInMemoryDirectoryHandle())
    };
    if (workspaceUri !== void 0) {
      preopens[WORKSPACE_MOUNT_POINT3] = await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(workspaceUri));
    }
    return { adapter: await wasm2.preview3.createFilesystemAdapter(), preopens };
  }
  async execute(args, cwd, stdio, rootFileSystem) {
    const subcommand = args[0] ?? "";
    if (HELP_ALIASES.has(subcommand)) {
      writeTo(stdio, "out")(new TextEncoder().encode(`${HELP_TEXT}
`));
      return 0;
    }
    if (subcommand === "synth" || subcommand === "deploy" || subcommand === "diff" || subcommand === "destroy") {
      const cwdUri = await rootFileSystem.toVSCode(cwd);
      if (cwdUri === void 0) {
        writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: cannot resolve working directory '${cwd}'
`));
        return 1;
      }
      const realApp = await this.readCdktfJson(cwdUri);
      if (realApp !== void 0) {
        return this.executeRealApp(realApp, subcommand, cwd, cwdUri, stdio, rootFileSystem);
      }
      const stackId = await this.getStackId(stdio);
      if (stackId === void 0) {
        return 1;
      }
      const stackDir = `${cwd.replace(/\/$/, "")}/${OUT_DIR}/${STACKS_DIR}/${stackId}`;
      const stackDirUri = await rootFileSystem.toVSCode(stackDir);
      if (stackDirUri === void 0) {
        writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: cannot resolve working directory '${stackDir}'
`));
        return 1;
      }
      await import_vscode5.workspace.fs.createDirectory(stackDirUri);
      if (subcommand === "synth") {
        return this.synthesizeToFile(stackDirUri, stackId, stdio);
      }
      if (subcommand === "deploy" || subcommand === "diff") {
        const synthCode = await this.synthesizeToFile(stackDirUri, stackId, stdio);
        if (synthCode !== 0) {
          return synthCode;
        }
        const initCode2 = await this.tofu.run(["init"], stackDir, stdio, rootFileSystem);
        if (initCode2 !== 0) {
          return initCode2;
        }
        return this.tofu.run(subcommand === "deploy" ? ["apply", "-auto-approve", TOFU_SERIAL_FLAG] : ["plan", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
      }
      const initCode = await this.tofu.run(["init"], stackDir, stdio, rootFileSystem);
      if (initCode !== 0) {
        return initCode;
      }
      return this.tofu.run(["destroy", "-auto-approve", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
    }
    return this.callExport(subcommand, stdio);
  }
  /**
   * A real app (anything with its own `cdktf.json`, like `cdktn-workshop` -
   * as opposed to the component's fixed demo stack) names its entry point
   * via the `app` field, conventionally `npx ts-node --prefer-ts-exts
   * bin/<name>.ts` - only the `.ts`/`.tsx` path itself matters here, since
   * this tool compiles and bundles it itself (see `synthesizeRealAppToDisk`)
   * rather than running the app command as written (no `ts-node`/real
   * `node` process-spawning available in this sandbox).
   */
  async readCdktfJson(cwdUri) {
    let config;
    try {
      const bytes = await import_vscode5.workspace.fs.readFile(import_vscode5.Uri.joinPath(cwdUri, "cdktf.json"));
      config = JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return void 0;
    }
    const match = /(\S+\.tsx?)\b/.exec(config.app ?? "");
    return match === null ? void 0 : { entry: match[1] };
  }
  /**
   * `synth`/`deploy`/`diff`/`destroy` for a real app, driving `tsc`→
   * `esbuild`→the component's `synthesizeApp` export instead of the fixed
   * demo stack's own `synthesize()` - see the class doc for why `deploy`/
   * `diff`/`destroy` still hand off to the real `tofu` component rather
   * than anything the app or this component could do itself.
   *
   * Only a single stack is supported - `cdktf.out/manifest.json`'s own
   * `stacks` map could list more than one for a real multi-stack app, but
   * `readManifestStackId` rejects that rather than guessing which one the
   * caller meant.
   */
  async executeRealApp(app, subcommand, cwd, cwdUri, stdio, rootFileSystem) {
    if (subcommand !== "destroy") {
      const synthCode = await this.synthesizeRealAppToDisk(app, cwd, cwdUri, stdio, rootFileSystem);
      if (synthCode !== 0) {
        return synthCode;
      }
      if (subcommand === "synth") {
        return 0;
      }
    }
    const stackId = await this.readManifestStackId(cwdUri, stdio);
    if (stackId === void 0) {
      return 1;
    }
    const stackDir = `${cwd.replace(/\/$/, "")}/${OUT_DIR}/${STACKS_DIR}/${stackId}`;
    if (subcommand !== "destroy") {
      await this.adjustStackFileOnDisk(cwdUri, stackId, stdio);
    }
    const initCode = await this.tofu.run(["init"], stackDir, stdio, rootFileSystem);
    if (initCode !== 0) {
      return initCode;
    }
    if (subcommand === "deploy") {
      return this.tofu.run(["apply", "-auto-approve", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
    }
    if (subcommand === "diff") {
      return this.tofu.run(["plan", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
    }
    return this.tofu.run(["destroy", "-auto-approve", TOFU_SERIAL_FLAG], stackDir, stdio, rootFileSystem);
  }
  /**
   * Compiles the app's TypeScript sources with the real `tsc` component
   * (bare invocation - picks up the app's own `tsconfig.json`, same as a
   * real local `tsc` would), bundles the resulting JS entry point with
   * `esbuild` (marking `APP_EXTERNALS` external so the component's own
   * statically-linked/vendored copies resolve them instead), then hands
   * the bundle source to the component's `synthesizeApp` export, which
   * runs the app's own `app.synth()` for real inside the component's
   * `wasi:filesystem` mount of this same workspace.
   */
  async synthesizeRealAppToDisk(app, cwd, cwdUri, stdio, rootFileSystem) {
    const tscCode = await this.tsc.run([], cwd, stdio, rootFileSystem);
    if (tscCode !== 0) {
      return tscCode;
    }
    const entryJs = app.entry.replace(/\.tsx?$/, ".js");
    const bundleUri = import_vscode5.Uri.joinPath(cwdUri, BUNDLE_FILE_NAME);
    const esbuildCode = await this.esbuild.run(
      [entryJs, "--bundle", `--outfile=${BUNDLE_FILE_NAME}`, "--platform=node", "--format=cjs", ...APP_EXTERNALS.map((name) => `--external:${name}`)],
      cwd,
      stdio,
      rootFileSystem
    );
    if (esbuildCode !== 0) {
      return esbuildCode;
    }
    let bundleSource;
    try {
      bundleSource = new TextDecoder().decode(await import_vscode5.workspace.fs.readFile(bundleUri));
    } finally {
      await import_vscode5.workspace.fs.delete(bundleUri);
    }
    return this.runSynthesizeApp(bundleSource, cwdUri, stdio);
  }
  /** Calls the component's `synthesizeApp` export with the real workspace mounted at `/workspace` - see `createFilesystem`. */
  async runSynthesizeApp(bundleSource, cwdUri, stdio) {
    return this.runComponent(stdio, async (exports) => {
      try {
        const result = await exports.synthesizeApp(bundleSource);
        writeTo(stdio, "out")(new TextEncoder().encode(`${result}
`));
        return 0;
      } catch (error) {
        const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
        writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
        return 1;
      }
    }, cwdUri);
  }
  /** The real app's own `cdktf.out/manifest.json`, written by its own `app.synth()` call - not this component's fixed-stack `listStacks()` export, which only ever knows about the fixed demo stack. */
  async readManifestStackId(cwdUri, stdio) {
    let manifest;
    try {
      const bytes = await import_vscode5.workspace.fs.readFile(import_vscode5.Uri.joinPath(cwdUri, OUT_DIR, "manifest.json"));
      manifest = JSON.parse(new TextDecoder().decode(bytes));
    } catch (error) {
      writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: cannot read ${OUT_DIR}/manifest.json: ${String(error)}
`));
      return void 0;
    }
    const ids = Object.keys(manifest.stacks ?? {});
    if (ids.length === 0) {
      writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: ${OUT_DIR}/manifest.json has no stacks
`));
      return void 0;
    }
    if (ids.length > 1) {
      writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: found multiple stacks (${ids.join(", ")}) - this playground tool only supports a single stack
`));
      return void 0;
    }
    return ids[0];
  }
  /** Same adjustment the fixed demo stack needs (see `adjustForWasiTofu`), applied in place to the real app's own synthesized file on disk. */
  async adjustStackFileOnDisk(cwdUri, stackId, stdio) {
    const fileUri = import_vscode5.Uri.joinPath(cwdUri, OUT_DIR, STACKS_DIR, stackId, REAL_SYNTH_FILE_NAME);
    const json = new TextDecoder().decode(await import_vscode5.workspace.fs.readFile(fileUri));
    await import_vscode5.workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
    writeTo(stdio, "out")(new TextEncoder().encode(`Adjusted ${OUT_DIR}/${STACKS_DIR}/${stackId}/${REAL_SYNTH_FILE_NAME} for the WASI tofu build
`));
  }
  /**
   * Instantiates the component once for one call into it - shared by every
   * method below. `workspaceUri`, when passed, also mounts the real
   * workspace at `/workspace` (see `createFilesystem`) and sets
   * `wasi:cli/environment`'s `initial-cwd` to match - only `synthesizeApp`
   * needs either: the app's own code calls `node:path`'s `resolve()` on
   * relative asset paths (e.g. `Code.fromAsset('lambda')`), which reads
   * `initial-cwd` directly and is otherwise unrelated to (and unaffected
   * by) `synthesize-app.mjs`'s own `process.mjs`-shimmed `cwd()`/`chdir()`
   * that `fs.mjs` uses for its own relative-path resolution - two separate
   * cwd concepts that both need to agree with where the app "runs from".
   */
  async runComponent(stdio, use, workspaceUri) {
    const component = await this.getComponent();
    const wasm2 = await import_v23.Wasm2.load();
    return wasm2.preview3.runPreview2Component(
      component,
      this.getCoreModuleLoader(),
      async () => wasm2.preview3.createPreview2ImportScope({
        cli: {
          arguments: [],
          environment: {},
          initialCwd: workspaceUri !== void 0 ? WORKSPACE_MOUNT_POINT3 : "/",
          stdin: { blockingRead: () => new Uint8Array() },
          stdout: { write: writeTo(stdio, "out") },
          stderr: { write: writeTo(stdio, "err") }
        },
        filesystem: await this.createFilesystem(wasm2, workspaceUri)
      }),
      use
    );
  }
  /** `list-stacks`/`version` (and their aliases) - plain reads from the component, no `tofu` involved. */
  async callExport(subcommand, stdio) {
    return this.runComponent(stdio, async (exports) => {
      const exportName = resolveExportName2(exports, subcommand);
      if (exportName === void 0) {
        writeTo(stdio, "err")(new TextEncoder().encode(`cdktn: unknown command '${subcommand}'. Run "cdktn help" for the list of commands.
`));
        return 1;
      }
      try {
        const result = await exports[exportName]();
        writeTo(stdio, "out")(new TextEncoder().encode(`${result}
`));
        return 0;
      } catch (error) {
        const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
        writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
        return 1;
      }
    });
  }
  /** The fixed demo stack's id, used to name its `cdktf.out/stacks/<id>` directory the same way real `cdktf`/`cdktn` would. */
  async getStackId(stdio) {
    return this.runComponent(stdio, async (exports) => {
      try {
        return await exports.listStacks();
      } catch (error) {
        const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
        writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
        return void 0;
      }
    });
  }
  async synthesizeToFile(stackDirUri, stackId, stdio) {
    return this.runComponent(stdio, async (exports) => {
      let json;
      try {
        json = await exports.synthesize();
      } catch (error) {
        const message = exports._util.isComponentError(error) ? String(error.payload) : String(error);
        writeTo(stdio, "err")(new TextEncoder().encode(`${message}
`));
        return 1;
      }
      const fileUri = import_vscode5.Uri.joinPath(stackDirUri, SYNTH_FILE_NAME);
      await import_vscode5.workspace.fs.writeFile(fileUri, new TextEncoder().encode(adjustForWasiTofu(json)));
      writeTo(stdio, "out")(new TextEncoder().encode(`Wrote ${OUT_DIR}/${STACKS_DIR}/${stackId}/${SYNTH_FILE_NAME}
`));
      return 0;
    });
  }
};

// src/emulatorTool.ts
var USAGE = [
  "Usage: emulator <command>",
  "",
  "Commands:",
  "  emulator stacks             List CloudFormation stacks and their status",
  "  emulator resources STACK    List the resources of a stack",
  "  emulator objects BUCKET     List the objects of an S3 bucket",
  ""
].join("\n");
function scopeHeader(service) {
  return `AWS4-HMAC-SHA256 Credential=test/20260101/us-east-1/${service}/aws4_request, SignedHeaders=host, Signature=0`;
}
function unescapeXml(value) {
  return value.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function rawTag(xml, name) {
  const match = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`).exec(xml);
  return match === null ? "" : match[1];
}
function tag(xml, name) {
  return unescapeXml(rawTag(xml, name));
}
function children(xml, listName, itemName) {
  const list = rawTag(xml, listName);
  const items = [];
  const marker = new RegExp(`<(/?)${itemName}(?:\\s[^>]*)?>`, "g");
  let depth = 0;
  let start = 0;
  for (const match of list.matchAll(marker)) {
    if (match[1] === "") {
      if (depth === 0) {
        start = match.index + match[0].length;
      }
      depth++;
    } else {
      depth--;
      if (depth === 0) {
        items.push(list.slice(start, match.index));
      }
    }
  }
  return items;
}
function table(rows) {
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  return rows.map((row) => row.map((cell, column) => cell.padEnd(widths[column])).join("  ").trimEnd()).join("\n");
}
async function cloudFormation(action, parameters = {}) {
  const body = new URLSearchParams({ Action: action, Version: "2010-05-15", ...parameters });
  const response = await fetch(`${EMULATOR_ENDPOINT}/`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", authorization: scopeHeader("cloudformation") },
    body: body.toString()
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(tag(text, "Message") || `${action} failed with status ${response.status}`);
  }
  return text;
}
async function listStacks() {
  const xml = await cloudFormation("ListStacks");
  const rows = children(xml, "StackSummaries", "member").map((summary) => [tag(summary, "StackName"), tag(summary, "StackStatus"), tag(summary, "CreationTime")]);
  return rows.length === 0 ? "No stacks" : table([["STACK", "STATUS", "CREATED"], ...rows]);
}
async function listResources(stackName) {
  const xml = await cloudFormation("DescribeStackResources", { StackName: stackName });
  const rows = children(xml, "StackResources", "member").map((resource) => [
    tag(resource, "LogicalResourceId"),
    tag(resource, "ResourceType"),
    tag(resource, "PhysicalResourceId"),
    tag(resource, "ResourceStatus")
  ]);
  return rows.length === 0 ? `No resources in stack ${stackName}` : table([["LOGICAL ID", "TYPE", "PHYSICAL ID", "STATUS"], ...rows]);
}
async function listObjects(bucket) {
  const response = await fetch(`${EMULATOR_ENDPOINT}/${encodeURIComponent(bucket)}?list-type=2`, { headers: { authorization: scopeHeader("s3") } });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(tag(text, "Message") || `ListObjectsV2 failed with status ${response.status}`);
  }
  const rows = [...text.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)].map((match) => [tag(match[1], "Key"), tag(match[1], "Size"), tag(match[1], "LastModified")]);
  return rows.length === 0 ? `No objects in bucket ${bucket}` : table([["KEY", "SIZE", "MODIFIED"], ...rows]);
}
var EmulatorTool = class {
  constructor(context) {
    __publicField(this, "context");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("emulator", async (_command, args, _cwd, stdio) => {
      return this.execute(args, stdio);
    });
  }
  async execute(args, stdio) {
    const out = writeTo(stdio, "out");
    const err = writeTo(stdio, "err");
    const encoder = new TextEncoder();
    const [subcommand, argument] = args;
    try {
      if (subcommand === "stacks") {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listStacks()}
`));
      } else if (subcommand === "resources" && argument !== void 0) {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listResources(argument)}
`));
      } else if (subcommand === "objects" && argument !== void 0) {
        await loadEmulator(this.context.extensionUri);
        out(encoder.encode(`${await listObjects(argument)}
`));
      } else if (subcommand === void 0 || subcommand === "help" || subcommand === "--help" || subcommand === "-h") {
        out(encoder.encode(USAGE));
      } else {
        err(encoder.encode(`emulator: invalid arguments
${USAGE}`));
        return 1;
      }
      return 0;
    } catch (error) {
      err(encoder.encode(`emulator: ${error instanceof Error ? error.message : String(error)}
`));
      return 1;
    }
  }
};

// src/esbuildTool.ts
var import_vscode6 = require("vscode");
var import_v1 = __toESM(require_v1());
var EsbuildTool = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "wasm");
    __publicField(this, "module");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("esbuild", async (_command, args, cwd, stdio, rootFileSystem) => {
      return this.run(args, cwd, stdio, rootFileSystem);
    });
  }
  /** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives this to bundle a real app's compiled entry point. */
  async run(args, cwd, stdio, rootFileSystem) {
    const wasm = await this.getWasm();
    const cwdUri = await rootFileSystem.toVSCode(cwd);
    if (cwdUri === void 0) {
      writeTo(stdio, "err")(new TextEncoder().encode(`esbuild: cannot resolve working directory '${cwd}'
`));
      return 1;
    }
    const module2 = await this.getModule(wasm);
    const process2 = await wasm.createProcess("esbuild", module2, {
      args,
      stdio,
      mountPoints: [{ kind: "vscodeFileSystem", uri: cwdUri, mountPoint: "/" }]
    });
    return process2.run();
  }
  getWasm() {
    if (this.wasm === void 0) {
      this.wasm = import_v1.Wasm.load();
    }
    return this.wasm;
  }
  async getModule(wasm) {
    if (this.module === void 0) {
      const uri = import_vscode6.Uri.joinPath(this.context.extensionUri, "wasm", "esbuild-preview1", "esbuild.wasm");
      this.module = wasm.compile(uri);
    }
    return this.module;
  }
};

// src/tofuTool.ts
var import_vscode7 = require("vscode");
var import_v24 = __toESM(require_v2());
var EMULATOR_COMMANDS2 = /* @__PURE__ */ new Set(["plan", "apply", "destroy", "refresh", "import"]);
var PROGRAM_NAME2 = "tofu";
var EMULATOR_ENVIRONMENT2 = {
  AWS_ENDPOINT_URL: EMULATOR_ENDPOINT,
  AWS_REGION: "us-east-1",
  AWS_ACCESS_KEY_ID: "test",
  AWS_SECRET_ACCESS_KEY: "test"
};
var TofuTool = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "component");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("tofu", async (_command, args, cwd, stdio, rootFileSystem) => {
      return this.run(args, cwd, stdio, rootFileSystem);
    });
  }
  /** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives `tofu init`/`apply` this way after synthesizing. */
  async run(args, cwd, stdio, rootFileSystem) {
    return this.execute(args, cwd, stdio, rootFileSystem);
  }
  async getComponent() {
    if (this.component === void 0) {
      const uri = import_vscode7.Uri.joinPath(this.context.extensionUri, "wasm", "tofu-preview3", "tofu.js");
      this.component = import(`${uri.toString()}`);
    }
    return this.component;
  }
  getCoreModuleLoader() {
    const extensionUri = this.context.extensionUri;
    return (name) => WebAssembly.compileStreaming(fetch(import_vscode7.Uri.joinPath(extensionUri, "wasm", "tofu-preview3", name).toString()));
  }
  async execute(args, cwd, stdio, rootFileSystem) {
    const subcommand = args[0] ?? "";
    const wasm2 = await import_v24.Wasm2.load();
    const cwdUri = await rootFileSystem.toVSCode(cwd);
    if (cwdUri === void 0) {
      writeTo(stdio, "err")(new TextEncoder().encode(`tofu: cannot resolve working directory '${cwd}'
`));
      return 1;
    }
    const component = await this.getComponent();
    const needsEmulator = EMULATOR_COMMANDS2.has(subcommand);
    if (needsEmulator) {
      await loadEmulator(this.context.extensionUri);
    }
    return wasm2.preview3.runCommand(
      component,
      this.getCoreModuleLoader(),
      async () => {
        const cli = {
          arguments: [PROGRAM_NAME2, ...args],
          environment: needsEmulator ? EMULATOR_ENVIRONMENT2 : {},
          // The process's root is the shell's cwd itself (see class doc),
          // so '/' is correct here and no arg needs rewriting.
          initialCwd: "/",
          stdin: { blockingRead: () => new Uint8Array() },
          stdout: { write: writeTo(stdio, "out") },
          stderr: { write: writeTo(stdio, "err") }
        };
        const filesystem = {
          adapter: await wasm2.preview3.createFilesystemAdapter(),
          preopens: { "/": await wasm2.preview3.loadDirectoryCapability(wasm2.createVSCodeDirectoryHandle(cwdUri)) }
        };
        const preview2Scope = await wasm2.preview3.createPreview2ImportScope({ cli, filesystem });
        const httpScope = await wasm2.preview3.createImportScope({ cli, filesystem });
        return {
          imports: {
            ...preview2Scope.imports,
            "wasi:http/client": httpScope.imports["wasi:http/client"],
            "wasi:http/types": httpScope.imports["wasi:http/types"]
          },
          dispose: async () => {
            await preview2Scope.dispose();
            await httpScope.dispose();
          }
        };
      }
    );
  }
};

// src/tscTool.ts
var import_vscode8 = require("vscode");
var import_v12 = __toESM(require_v1());
var TscTool = class {
  constructor(context) {
    __publicField(this, "context");
    __publicField(this, "wasm");
    __publicField(this, "module");
    this.context = context;
  }
  contributeHandlers(target) {
    target.registerCommandHandler("tsc", async (_command, args, cwd, stdio, rootFileSystem) => {
      return this.run(args, cwd, stdio, rootFileSystem);
    });
  }
  /** Also callable directly (not just as a webshell command) - `cdktnTool.ts` drives this to compile a real app's TypeScript entry point before bundling it. */
  async run(args, cwd, stdio, rootFileSystem) {
    const wasm = await this.getWasm();
    const cwdUri = await rootFileSystem.toVSCode(cwd);
    if (cwdUri === void 0) {
      writeTo(stdio, "err")(new TextEncoder().encode(`tsc: cannot resolve working directory '${cwd}'
`));
      return 1;
    }
    const module2 = await this.getModule(wasm);
    const process2 = await wasm.createProcess("tsc", module2, {
      args,
      stdio,
      mountPoints: [{ kind: "vscodeFileSystem", uri: cwdUri, mountPoint: "/" }]
    });
    return process2.run();
  }
  getWasm() {
    if (this.wasm === void 0) {
      this.wasm = import_v12.Wasm.load();
    }
    return this.wasm;
  }
  async getModule(wasm) {
    if (this.module === void 0) {
      const uri = import_vscode8.Uri.joinPath(this.context.extensionUri, "wasm", "typescript-preview1", "tsc.wasm");
      this.module = wasm.compile(uri);
    }
    return this.module;
  }
};

// src/extension.ts
async function activate(context) {
  const webshell = await WebShell.load();
  new AwsCliTool(context).contributeHandlers(webshell);
  new AwsCdkTool(context).contributeHandlers(webshell);
  new EmulatorTool(context).contributeHandlers(webshell);
  const tsc = new TscTool(context);
  tsc.contributeHandlers(webshell);
  const esbuild = new EsbuildTool(context);
  esbuild.contributeHandlers(webshell);
  const tofu = new TofuTool(context);
  tofu.contributeHandlers(webshell);
  new CdktnTool(context, tofu, tsc, esbuild).contributeHandlers(webshell);
}
//# sourceMappingURL=extension.js.map
