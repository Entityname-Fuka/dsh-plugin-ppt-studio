window.__ModuleLoader__.load({
  id: "dsh-plugin-ppt-studio",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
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

// node_modules/jszip/dist/jszip.min.js
var require_jszip_min = __commonJS({
  "node_modules/jszip/dist/jszip.min.js"(exports, module2) {
    !function(e) {
      if ("object" == typeof exports && "undefined" != typeof module2) module2.exports = e();
      else if ("function" == typeof define && define.amd) define([], e);
      else {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : this).JSZip = e();
      }
    }(function() {
      return function s(a, o, h) {
        function u(r, e2) {
          if (!o[r]) {
            if (!a[r]) {
              var t = "function" == typeof require && require;
              if (!e2 && t) return t(r, true);
              if (l) return l(r, true);
              var n = new Error("Cannot find module '" + r + "'");
              throw n.code = "MODULE_NOT_FOUND", n;
            }
            var i = o[r] = { exports: {} };
            a[r][0].call(i.exports, function(e3) {
              var t2 = a[r][1][e3];
              return u(t2 || e3);
            }, i, i.exports, s, a, o, h);
          }
          return o[r].exports;
        }
        for (var l = "function" == typeof require && require, e = 0; e < h.length; e++) u(h[e]);
        return u;
      }({ 1: [function(e, t, r) {
        "use strict";
        var d = e("./utils"), c = e("./support"), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        r.encode = function(e2) {
          for (var t2, r2, n, i, s, a, o, h = [], u = 0, l = e2.length, f = l, c2 = "string" !== d.getTypeOf(e2); u < e2.length; ) f = l - u, n = c2 ? (t2 = e2[u++], r2 = u < l ? e2[u++] : 0, u < l ? e2[u++] : 0) : (t2 = e2.charCodeAt(u++), r2 = u < l ? e2.charCodeAt(u++) : 0, u < l ? e2.charCodeAt(u++) : 0), i = t2 >> 2, s = (3 & t2) << 4 | r2 >> 4, a = 1 < f ? (15 & r2) << 2 | n >> 6 : 64, o = 2 < f ? 63 & n : 64, h.push(p.charAt(i) + p.charAt(s) + p.charAt(a) + p.charAt(o));
          return h.join("");
        }, r.decode = function(e2) {
          var t2, r2, n, i, s, a, o = 0, h = 0, u = "data:";
          if (e2.substr(0, u.length) === u) throw new Error("Invalid base64 input, it looks like a data url.");
          var l, f = 3 * (e2 = e2.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (e2.charAt(e2.length - 1) === p.charAt(64) && f--, e2.charAt(e2.length - 2) === p.charAt(64) && f--, f % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (l = c.uint8array ? new Uint8Array(0 | f) : new Array(0 | f); o < e2.length; ) t2 = p.indexOf(e2.charAt(o++)) << 2 | (i = p.indexOf(e2.charAt(o++))) >> 4, r2 = (15 & i) << 4 | (s = p.indexOf(e2.charAt(o++))) >> 2, n = (3 & s) << 6 | (a = p.indexOf(e2.charAt(o++))), l[h++] = t2, 64 !== s && (l[h++] = r2), 64 !== a && (l[h++] = n);
          return l;
        };
      }, { "./support": 30, "./utils": 32 }], 2: [function(e, t, r) {
        "use strict";
        var n = e("./external"), i = e("./stream/DataWorker"), s = e("./stream/Crc32Probe"), a = e("./stream/DataLengthProbe");
        function o(e2, t2, r2, n2, i2) {
          this.compressedSize = e2, this.uncompressedSize = t2, this.crc32 = r2, this.compression = n2, this.compressedContent = i2;
        }
        o.prototype = { getContentWorker: function() {
          var e2 = new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), t2 = this;
          return e2.on("end", function() {
            if (this.streamInfo.data_length !== t2.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
          }), e2;
        }, getCompressedWorker: function() {
          return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
        } }, o.createWorkerFrom = function(e2, t2, r2) {
          return e2.pipe(new s()).pipe(new a("uncompressedSize")).pipe(t2.compressWorker(r2)).pipe(new a("compressedSize")).withStreamInfo("compression", t2);
        }, t.exports = o;
      }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(e, t, r) {
        "use strict";
        var n = e("./stream/GenericWorker");
        r.STORE = { magic: "\0\0", compressWorker: function() {
          return new n("STORE compression");
        }, uncompressWorker: function() {
          return new n("STORE decompression");
        } }, r.DEFLATE = e("./flate");
      }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(e, t, r) {
        "use strict";
        var n = e("./utils");
        var o = function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n2 = 0; n2 < 8; n2++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        }();
        t.exports = function(e2, t2) {
          return void 0 !== e2 && e2.length ? "string" !== n.getTypeOf(e2) ? function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3[a])];
            return -1 ^ e3;
          }(0 | t2, e2, e2.length, 0) : function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3.charCodeAt(a))];
            return -1 ^ e3;
          }(0 | t2, e2, e2.length, 0) : 0;
        };
      }, { "./utils": 32 }], 5: [function(e, t, r) {
        "use strict";
        r.base64 = false, r.binary = false, r.dir = false, r.createFolders = true, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
      }, {}], 6: [function(e, t, r) {
        "use strict";
        var n = null;
        n = "undefined" != typeof Promise ? Promise : e("lie"), t.exports = { Promise: n };
      }, { lie: 37 }], 7: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array, i = e("pako"), s = e("./utils"), a = e("./stream/GenericWorker"), o = n ? "uint8array" : "array";
        function h(e2, t2) {
          a.call(this, "FlateWorker/" + e2), this._pako = null, this._pakoAction = e2, this._pakoOptions = t2, this.meta = {};
        }
        r.magic = "\b\0", s.inherits(h, a), h.prototype.processChunk = function(e2) {
          this.meta = e2.meta, null === this._pako && this._createPako(), this._pako.push(s.transformTo(o, e2.data), false);
        }, h.prototype.flush = function() {
          a.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], true);
        }, h.prototype.cleanUp = function() {
          a.prototype.cleanUp.call(this), this._pako = null;
        }, h.prototype._createPako = function() {
          this._pako = new i[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
          var t2 = this;
          this._pako.onData = function(e2) {
            t2.push({ data: e2, meta: t2.meta });
          };
        }, r.compressWorker = function(e2) {
          return new h("Deflate", e2);
        }, r.uncompressWorker = function() {
          return new h("Inflate", {});
        };
      }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(e, t, r) {
        "use strict";
        function A(e2, t2) {
          var r2, n2 = "";
          for (r2 = 0; r2 < t2; r2++) n2 += String.fromCharCode(255 & e2), e2 >>>= 8;
          return n2;
        }
        function n(e2, t2, r2, n2, i2, s2) {
          var a, o, h = e2.file, u = e2.compression, l = s2 !== O.utf8encode, f = I.transformTo("string", s2(h.name)), c = I.transformTo("string", O.utf8encode(h.name)), d = h.comment, p = I.transformTo("string", s2(d)), m = I.transformTo("string", O.utf8encode(d)), _ = c.length !== h.name.length, g = m.length !== d.length, b = "", v = "", y = "", w = h.dir, k = h.date, x = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
          t2 && !r2 || (x.crc32 = e2.crc32, x.compressedSize = e2.compressedSize, x.uncompressedSize = e2.uncompressedSize);
          var S = 0;
          t2 && (S |= 8), l || !_ && !g || (S |= 2048);
          var z = 0, C = 0;
          w && (z |= 16), "UNIX" === i2 ? (C = 798, z |= function(e3, t3) {
            var r3 = e3;
            return e3 || (r3 = t3 ? 16893 : 33204), (65535 & r3) << 16;
          }(h.unixPermissions, w)) : (C = 20, z |= function(e3) {
            return 63 & (e3 || 0);
          }(h.dosPermissions)), a = k.getUTCHours(), a <<= 6, a |= k.getUTCMinutes(), a <<= 5, a |= k.getUTCSeconds() / 2, o = k.getUTCFullYear() - 1980, o <<= 4, o |= k.getUTCMonth() + 1, o <<= 5, o |= k.getUTCDate(), _ && (v = A(1, 1) + A(B(f), 4) + c, b += "up" + A(v.length, 2) + v), g && (y = A(1, 1) + A(B(p), 4) + m, b += "uc" + A(y.length, 2) + y);
          var E = "";
          return E += "\n\0", E += A(S, 2), E += u.magic, E += A(a, 2), E += A(o, 2), E += A(x.crc32, 4), E += A(x.compressedSize, 4), E += A(x.uncompressedSize, 4), E += A(f.length, 2), E += A(b.length, 2), { fileRecord: R.LOCAL_FILE_HEADER + E + f + b, dirRecord: R.CENTRAL_FILE_HEADER + A(C, 2) + E + A(p.length, 2) + "\0\0\0\0" + A(z, 4) + A(n2, 4) + f + b + p };
        }
        var I = e("../utils"), i = e("../stream/GenericWorker"), O = e("../utf8"), B = e("../crc32"), R = e("../signature");
        function s(e2, t2, r2, n2) {
          i.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t2, this.zipPlatform = r2, this.encodeFileName = n2, this.streamFiles = e2, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        I.inherits(s, i), s.prototype.push = function(e2) {
          var t2 = e2.meta.percent || 0, r2 = this.entriesCount, n2 = this._sources.length;
          this.accumulate ? this.contentBuffer.push(e2) : (this.bytesWritten += e2.data.length, i.prototype.push.call(this, { data: e2.data, meta: { currentFile: this.currentFile, percent: r2 ? (t2 + 100 * (r2 - n2 - 1)) / r2 : 100 } }));
        }, s.prototype.openedSource = function(e2) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = e2.file.name;
          var t2 = this.streamFiles && !e2.file.dir;
          if (t2) {
            var r2 = n(e2, t2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({ data: r2.fileRecord, meta: { percent: 0 } });
          } else this.accumulate = true;
        }, s.prototype.closedSource = function(e2) {
          this.accumulate = false;
          var t2 = this.streamFiles && !e2.file.dir, r2 = n(e2, t2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(r2.dirRecord), t2) this.push({ data: function(e3) {
            return R.DATA_DESCRIPTOR + A(e3.crc32, 4) + A(e3.compressedSize, 4) + A(e3.uncompressedSize, 4);
          }(e2), meta: { percent: 100 } });
          else for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, s.prototype.flush = function() {
          for (var e2 = this.bytesWritten, t2 = 0; t2 < this.dirRecords.length; t2++) this.push({ data: this.dirRecords[t2], meta: { percent: 100 } });
          var r2 = this.bytesWritten - e2, n2 = function(e3, t3, r3, n3, i2) {
            var s2 = I.transformTo("string", i2(n3));
            return R.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A(e3, 2) + A(e3, 2) + A(t3, 4) + A(r3, 4) + A(s2.length, 2) + s2;
          }(this.dirRecords.length, r2, e2, this.zipComment, this.encodeFileName);
          this.push({ data: n2, meta: { percent: 100 } });
        }, s.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, s.prototype.registerPrevious = function(e2) {
          this._sources.push(e2);
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.closedSource(t2.previous.streamInfo), t2._sources.length ? t2.prepareNextSource() : t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
        }, s.prototype.error = function(e2) {
          var t2 = this._sources;
          if (!i.prototype.error.call(this, e2)) return false;
          for (var r2 = 0; r2 < t2.length; r2++) try {
            t2[r2].error(e2);
          } catch (e3) {
          }
          return true;
        }, s.prototype.lock = function() {
          i.prototype.lock.call(this);
          for (var e2 = this._sources, t2 = 0; t2 < e2.length; t2++) e2[t2].lock();
        }, t.exports = s;
      }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(e, t, r) {
        "use strict";
        var u = e("../compressions"), n = e("./ZipFileWorker");
        r.generateWorker = function(e2, a, t2) {
          var o = new n(a.streamFiles, t2, a.platform, a.encodeFileName), h = 0;
          try {
            e2.forEach(function(e3, t3) {
              h++;
              var r2 = function(e4, t4) {
                var r3 = e4 || t4, n3 = u[r3];
                if (!n3) throw new Error(r3 + " is not a valid compression method !");
                return n3;
              }(t3.options.compression, a.compression), n2 = t3.options.compressionOptions || a.compressionOptions || {}, i = t3.dir, s = t3.date;
              t3._compressWorker(r2, n2).withStreamInfo("file", { name: e3, dir: i, date: s, comment: t3.comment || "", unixPermissions: t3.unixPermissions, dosPermissions: t3.dosPermissions }).pipe(o);
            }), o.entriesCount = h;
          } catch (e3) {
            o.error(e3);
          }
          return o;
        };
      }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(e, t, r) {
        "use strict";
        function n() {
          if (!(this instanceof n)) return new n();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var e2 = new n();
            for (var t2 in this) "function" != typeof this[t2] && (e2[t2] = this[t2]);
            return e2;
          };
        }
        (n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.2", n.loadAsync = function(e2, t2) {
          return new n().loadAsync(e2, t2);
        }, n.external = e("./external"), t.exports = n;
      }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(e, t, r) {
        "use strict";
        var u = e("./utils"), i = e("./external"), n = e("./utf8"), s = e("./zipEntries"), a = e("./stream/Crc32Probe"), l = e("./nodejsUtils");
        function f(n2) {
          return new i.Promise(function(e2, t2) {
            var r2 = n2.decompressed.getContentWorker().pipe(new a());
            r2.on("error", function(e3) {
              t2(e3);
            }).on("end", function() {
              r2.streamInfo.crc32 !== n2.decompressed.crc32 ? t2(new Error("Corrupted zip : CRC32 mismatch")) : e2();
            }).resume();
          });
        }
        t.exports = function(e2, o) {
          var h = this;
          return o = u.extend(o || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: n.utf8decode }), l.isNode && l.isStream(e2) ? i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u.prepareContent("the loaded zip file", e2, true, o.optimizedBinaryString, o.base64).then(function(e3) {
            var t2 = new s(o);
            return t2.load(e3), t2;
          }).then(function(e3) {
            var t2 = [i.Promise.resolve(e3)], r2 = e3.files;
            if (o.checkCRC32) for (var n2 = 0; n2 < r2.length; n2++) t2.push(f(r2[n2]));
            return i.Promise.all(t2);
          }).then(function(e3) {
            for (var t2 = e3.shift(), r2 = t2.files, n2 = 0; n2 < r2.length; n2++) {
              var i2 = r2[n2], s2 = i2.fileNameStr, a2 = u.resolve(i2.fileNameStr);
              h.file(a2, i2.decompressed, { binary: true, optimizedBinaryString: true, date: i2.date, dir: i2.dir, comment: i2.fileCommentStr.length ? i2.fileCommentStr : null, unixPermissions: i2.unixPermissions, dosPermissions: i2.dosPermissions, createFolders: o.createFolders }), i2.dir || (h.file(a2).unsafeOriginalName = s2);
            }
            return t2.zipComment.length && (h.comment = t2.zipComment), h;
          });
        };
      }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../stream/GenericWorker");
        function s(e2, t2) {
          i.call(this, "Nodejs stream input adapter for " + e2), this._upstreamEnded = false, this._bindStream(t2);
        }
        n.inherits(s, i), s.prototype._bindStream = function(e2) {
          var t2 = this;
          (this._stream = e2).pause(), e2.on("data", function(e3) {
            t2.push({ data: e3, meta: { percent: 0 } });
          }).on("error", function(e3) {
            t2.isPaused ? this.generatedError = e3 : t2.error(e3);
          }).on("end", function() {
            t2.isPaused ? t2._upstreamEnded = true : t2.end();
          });
        }, s.prototype.pause = function() {
          return !!i.prototype.pause.call(this) && (this._stream.pause(), true);
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
        }, t.exports = s;
      }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(e, t, r) {
        "use strict";
        var i = e("readable-stream").Readable;
        function n(e2, t2, r2) {
          i.call(this, t2), this._helper = e2;
          var n2 = this;
          e2.on("data", function(e3, t3) {
            n2.push(e3) || n2._helper.pause(), r2 && r2(t3);
          }).on("error", function(e3) {
            n2.emit("error", e3);
          }).on("end", function() {
            n2.push(null);
          });
        }
        e("../utils").inherits(n, i), n.prototype._read = function() {
          this._helper.resume();
        }, t.exports = n;
      }, { "../utils": 32, "readable-stream": 16 }], 14: [function(e, t, r) {
        "use strict";
        t.exports = { isNode: "undefined" != typeof Buffer, newBufferFrom: function(e2, t2) {
          if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e2, t2);
          if ("number" == typeof e2) throw new Error('The "data" argument must not be a number');
          return new Buffer(e2, t2);
        }, allocBuffer: function(e2) {
          if (Buffer.alloc) return Buffer.alloc(e2);
          var t2 = new Buffer(e2);
          return t2.fill(0), t2;
        }, isBuffer: function(e2) {
          return Buffer.isBuffer(e2);
        }, isStream: function(e2) {
          return e2 && "function" == typeof e2.on && "function" == typeof e2.pause && "function" == typeof e2.resume;
        } };
      }, {}], 15: [function(e, t, r) {
        "use strict";
        function s(e2, t2, r2) {
          var n2, i2 = u.getTypeOf(t2), s2 = u.extend(r2 || {}, f);
          s2.date = s2.date || /* @__PURE__ */ new Date(), null !== s2.compression && (s2.compression = s2.compression.toUpperCase()), "string" == typeof s2.unixPermissions && (s2.unixPermissions = parseInt(s2.unixPermissions, 8)), s2.unixPermissions && 16384 & s2.unixPermissions && (s2.dir = true), s2.dosPermissions && 16 & s2.dosPermissions && (s2.dir = true), s2.dir && (e2 = g(e2)), s2.createFolders && (n2 = _(e2)) && b.call(this, n2, true);
          var a2 = "string" === i2 && false === s2.binary && false === s2.base64;
          r2 && void 0 !== r2.binary || (s2.binary = !a2), (t2 instanceof c && 0 === t2.uncompressedSize || s2.dir || !t2 || 0 === t2.length) && (s2.base64 = false, s2.binary = true, t2 = "", s2.compression = "STORE", i2 = "string");
          var o2 = null;
          o2 = t2 instanceof c || t2 instanceof l ? t2 : p.isNode && p.isStream(t2) ? new m(e2, t2) : u.prepareContent(e2, t2, s2.binary, s2.optimizedBinaryString, s2.base64);
          var h2 = new d(e2, o2, s2);
          this.files[e2] = h2;
        }
        var i = e("./utf8"), u = e("./utils"), l = e("./stream/GenericWorker"), a = e("./stream/StreamHelper"), f = e("./defaults"), c = e("./compressedObject"), d = e("./zipObject"), o = e("./generate"), p = e("./nodejsUtils"), m = e("./nodejs/NodejsStreamInputAdapter"), _ = function(e2) {
          "/" === e2.slice(-1) && (e2 = e2.substring(0, e2.length - 1));
          var t2 = e2.lastIndexOf("/");
          return 0 < t2 ? e2.substring(0, t2) : "";
        }, g = function(e2) {
          return "/" !== e2.slice(-1) && (e2 += "/"), e2;
        }, b = function(e2, t2) {
          return t2 = void 0 !== t2 ? t2 : f.createFolders, e2 = g(e2), this.files[e2] || s.call(this, e2, null, { dir: true, createFolders: t2 }), this.files[e2];
        };
        function h(e2) {
          return "[object RegExp]" === Object.prototype.toString.call(e2);
        }
        var n = { load: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, forEach: function(e2) {
          var t2, r2, n2;
          for (t2 in this.files) n2 = this.files[t2], (r2 = t2.slice(this.root.length, t2.length)) && t2.slice(0, this.root.length) === this.root && e2(r2, n2);
        }, filter: function(r2) {
          var n2 = [];
          return this.forEach(function(e2, t2) {
            r2(e2, t2) && n2.push(t2);
          }), n2;
        }, file: function(e2, t2, r2) {
          if (1 !== arguments.length) return e2 = this.root + e2, s.call(this, e2, t2, r2), this;
          if (h(e2)) {
            var n2 = e2;
            return this.filter(function(e3, t3) {
              return !t3.dir && n2.test(e3);
            });
          }
          var i2 = this.files[this.root + e2];
          return i2 && !i2.dir ? i2 : null;
        }, folder: function(r2) {
          if (!r2) return this;
          if (h(r2)) return this.filter(function(e3, t3) {
            return t3.dir && r2.test(e3);
          });
          var e2 = this.root + r2, t2 = b.call(this, e2), n2 = this.clone();
          return n2.root = t2.name, n2;
        }, remove: function(r2) {
          r2 = this.root + r2;
          var e2 = this.files[r2];
          if (e2 || ("/" !== r2.slice(-1) && (r2 += "/"), e2 = this.files[r2]), e2 && !e2.dir) delete this.files[r2];
          else for (var t2 = this.filter(function(e3, t3) {
            return t3.name.slice(0, r2.length) === r2;
          }), n2 = 0; n2 < t2.length; n2++) delete this.files[t2[n2].name];
          return this;
        }, generate: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, generateInternalStream: function(e2) {
          var t2, r2 = {};
          try {
            if ((r2 = u.extend(e2 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: i.utf8encode })).type = r2.type.toLowerCase(), r2.compression = r2.compression.toUpperCase(), "binarystring" === r2.type && (r2.type = "string"), !r2.type) throw new Error("No output type specified.");
            u.checkSupport(r2.type), "darwin" !== r2.platform && "freebsd" !== r2.platform && "linux" !== r2.platform && "sunos" !== r2.platform || (r2.platform = "UNIX"), "win32" === r2.platform && (r2.platform = "DOS");
            var n2 = r2.comment || this.comment || "";
            t2 = o.generateWorker(this, r2, n2);
          } catch (e3) {
            (t2 = new l("error")).error(e3);
          }
          return new a(t2, r2.type || "string", r2.mimeType);
        }, generateAsync: function(e2, t2) {
          return this.generateInternalStream(e2).accumulate(t2);
        }, generateNodeStream: function(e2, t2) {
          return (e2 = e2 || {}).type || (e2.type = "nodebuffer"), this.generateInternalStream(e2).toNodejsStream(t2);
        } };
        t.exports = n;
      }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(e, t, r) {
        "use strict";
        t.exports = e("stream");
      }, { stream: void 0 }], 17: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
          for (var t2 = 0; t2 < this.data.length; t2++) e2[t2] = 255 & e2[t2];
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data[this.zero + e2];
        }, i.prototype.lastIndexOfSignature = function(e2) {
          for (var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.length - 4; 0 <= s; --s) if (this.data[s] === t2 && this.data[s + 1] === r2 && this.data[s + 2] === n2 && this.data[s + 3] === i2) return s - this.zero;
          return -1;
        }, i.prototype.readAndCheckSignature = function(e2) {
          var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.readData(4);
          return t2 === s[0] && r2 === s[1] && n2 === s[2] && i2 === s[3];
        }, i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return [];
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 18: [function(e, t, r) {
        "use strict";
        var n = e("../utils");
        function i(e2) {
          this.data = e2, this.length = e2.length, this.index = 0, this.zero = 0;
        }
        i.prototype = { checkOffset: function(e2) {
          this.checkIndex(this.index + e2);
        }, checkIndex: function(e2) {
          if (this.length < this.zero + e2 || e2 < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e2 + "). Corrupted zip ?");
        }, setIndex: function(e2) {
          this.checkIndex(e2), this.index = e2;
        }, skip: function(e2) {
          this.setIndex(this.index + e2);
        }, byteAt: function() {
        }, readInt: function(e2) {
          var t2, r2 = 0;
          for (this.checkOffset(e2), t2 = this.index + e2 - 1; t2 >= this.index; t2--) r2 = (r2 << 8) + this.byteAt(t2);
          return this.index += e2, r2;
        }, readString: function(e2) {
          return n.transformTo("string", this.readData(e2));
        }, readData: function() {
        }, lastIndexOfSignature: function() {
        }, readAndCheckSignature: function() {
        }, readDate: function() {
          var e2 = this.readInt(4);
          return new Date(Date.UTC(1980 + (e2 >> 25 & 127), (e2 >> 21 & 15) - 1, e2 >> 16 & 31, e2 >> 11 & 31, e2 >> 5 & 63, (31 & e2) << 1));
        } }, t.exports = i;
      }, { "../utils": 32 }], 19: [function(e, t, r) {
        "use strict";
        var n = e("./Uint8ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data.charCodeAt(this.zero + e2);
        }, i.prototype.lastIndexOfSignature = function(e2) {
          return this.data.lastIndexOf(e2) - this.zero;
        }, i.prototype.readAndCheckSignature = function(e2) {
          return e2 === this.readData(4);
        }, i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 21: [function(e, t, r) {
        "use strict";
        var n = e("./ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return new Uint8Array(0);
          var t2 = this.data.subarray(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../support"), s = e("./ArrayReader"), a = e("./StringReader"), o = e("./NodeBufferReader"), h = e("./Uint8ArrayReader");
        t.exports = function(e2) {
          var t2 = n.getTypeOf(e2);
          return n.checkSupport(t2), "string" !== t2 || i.uint8array ? "nodebuffer" === t2 ? new o(e2) : i.uint8array ? new h(n.transformTo("uint8array", e2)) : new s(n.transformTo("array", e2)) : new a(e2);
        };
      }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(e, t, r) {
        "use strict";
        r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}], 24: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../utils");
        function s(e2) {
          n.call(this, "ConvertWorker to " + e2), this.destType = e2;
        }
        i.inherits(s, n), s.prototype.processChunk = function(e2) {
          this.push({ data: i.transformTo(this.destType, e2.data), meta: e2.meta });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../crc32");
        function s() {
          n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        e("../utils").inherits(s, n), s.prototype.processChunk = function(e2) {
          this.streamInfo.crc32 = i(e2.data, this.streamInfo.crc32 || 0), this.push(e2);
        }, t.exports = s;
      }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataLengthProbe for " + e2), this.propName = e2, this.withStreamInfo(e2, 0);
        }
        n.inherits(s, i), s.prototype.processChunk = function(e2) {
          if (e2) {
            var t2 = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = t2 + e2.data.length;
          }
          i.prototype.processChunk.call(this, e2);
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataWorker");
          var t2 = this;
          this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, e2.then(function(e3) {
            t2.dataIsReady = true, t2.data = e3, t2.max = e3 && e3.length || 0, t2.type = n.getTypeOf(e3), t2.isPaused || t2._tickAndRepeat();
          }, function(e3) {
            t2.error(e3);
          });
        }
        n.inherits(s, i), s.prototype.cleanUp = function() {
          i.prototype.cleanUp.call(this), this.data = null;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, n.delay(this._tickAndRepeat, [], this)), true);
        }, s.prototype._tickAndRepeat = function() {
          this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
        }, s.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return false;
          var e2 = null, t2 = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              e2 = this.data.substring(this.index, t2);
              break;
            case "uint8array":
              e2 = this.data.subarray(this.index, t2);
              break;
            case "array":
            case "nodebuffer":
              e2 = this.data.slice(this.index, t2);
          }
          return this.index = t2, this.push({ data: e2, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(e, t, r) {
        "use strict";
        function n(e2) {
          this.name = e2 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
        }
        n.prototype = { push: function(e2) {
          this.emit("data", e2);
        }, end: function() {
          if (this.isFinished) return false;
          this.flush();
          try {
            this.emit("end"), this.cleanUp(), this.isFinished = true;
          } catch (e2) {
            this.emit("error", e2);
          }
          return true;
        }, error: function(e2) {
          return !this.isFinished && (this.isPaused ? this.generatedError = e2 : (this.isFinished = true, this.emit("error", e2), this.previous && this.previous.error(e2), this.cleanUp()), true);
        }, on: function(e2, t2) {
          return this._listeners[e2].push(t2), this;
        }, cleanUp: function() {
          this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
        }, emit: function(e2, t2) {
          if (this._listeners[e2]) for (var r2 = 0; r2 < this._listeners[e2].length; r2++) this._listeners[e2][r2].call(this, t2);
        }, pipe: function(e2) {
          return e2.registerPrevious(this);
        }, registerPrevious: function(e2) {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.streamInfo = e2.streamInfo, this.mergeStreamInfo(), this.previous = e2;
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, pause: function() {
          return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
        }, resume: function() {
          if (!this.isPaused || this.isFinished) return false;
          var e2 = this.isPaused = false;
          return this.generatedError && (this.error(this.generatedError), e2 = true), this.previous && this.previous.resume(), !e2;
        }, flush: function() {
        }, processChunk: function(e2) {
          this.push(e2);
        }, withStreamInfo: function(e2, t2) {
          return this.extraStreamInfo[e2] = t2, this.mergeStreamInfo(), this;
        }, mergeStreamInfo: function() {
          for (var e2 in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e2) && (this.streamInfo[e2] = this.extraStreamInfo[e2]);
        }, lock: function() {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.isLocked = true, this.previous && this.previous.lock();
        }, toString: function() {
          var e2 = "Worker " + this.name;
          return this.previous ? this.previous + " -> " + e2 : e2;
        } }, t.exports = n;
      }, {}], 29: [function(e, t, r) {
        "use strict";
        var h = e("../utils"), i = e("./ConvertWorker"), s = e("./GenericWorker"), u = e("../base64"), n = e("../support"), a = e("../external"), o = null;
        if (n.nodestream) try {
          o = e("../nodejs/NodejsStreamOutputAdapter");
        } catch (e2) {
        }
        function l(e2, o2) {
          return new a.Promise(function(t2, r2) {
            var n2 = [], i2 = e2._internalType, s2 = e2._outputType, a2 = e2._mimeType;
            e2.on("data", function(e3, t3) {
              n2.push(e3), o2 && o2(t3);
            }).on("error", function(e3) {
              n2 = [], r2(e3);
            }).on("end", function() {
              try {
                var e3 = function(e4, t3, r3) {
                  switch (e4) {
                    case "blob":
                      return h.newBlob(h.transformTo("arraybuffer", t3), r3);
                    case "base64":
                      return u.encode(t3);
                    default:
                      return h.transformTo(e4, t3);
                  }
                }(s2, function(e4, t3) {
                  var r3, n3 = 0, i3 = null, s3 = 0;
                  for (r3 = 0; r3 < t3.length; r3++) s3 += t3[r3].length;
                  switch (e4) {
                    case "string":
                      return t3.join("");
                    case "array":
                      return Array.prototype.concat.apply([], t3);
                    case "uint8array":
                      for (i3 = new Uint8Array(s3), r3 = 0; r3 < t3.length; r3++) i3.set(t3[r3], n3), n3 += t3[r3].length;
                      return i3;
                    case "nodebuffer":
                      return Buffer.concat(t3);
                    default:
                      throw new Error("concat : unsupported type '" + e4 + "'");
                  }
                }(i2, n2), a2);
                t2(e3);
              } catch (e4) {
                r2(e4);
              }
              n2 = [];
            }).resume();
          });
        }
        function f(e2, t2, r2) {
          var n2 = t2;
          switch (t2) {
            case "blob":
            case "arraybuffer":
              n2 = "uint8array";
              break;
            case "base64":
              n2 = "string";
          }
          try {
            this._internalType = n2, this._outputType = t2, this._mimeType = r2, h.checkSupport(n2), this._worker = e2.pipe(new i(n2)), e2.lock();
          } catch (e3) {
            this._worker = new s("error"), this._worker.error(e3);
          }
        }
        f.prototype = { accumulate: function(e2) {
          return l(this, e2);
        }, on: function(e2, t2) {
          var r2 = this;
          return "data" === e2 ? this._worker.on(e2, function(e3) {
            t2.call(r2, e3.data, e3.meta);
          }) : this._worker.on(e2, function() {
            h.delay(t2, arguments, r2);
          }), this;
        }, resume: function() {
          return h.delay(this._worker.resume, [], this._worker), this;
        }, pause: function() {
          return this._worker.pause(), this;
        }, toNodejsStream: function(e2) {
          if (h.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
          return new o(this, { objectMode: "nodebuffer" !== this._outputType }, e2);
        } }, t.exports = f;
      }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(e, t, r) {
        "use strict";
        if (r.base64 = true, r.array = true, r.string = true, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = "undefined" != typeof Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = false;
        else {
          var n = new ArrayBuffer(0);
          try {
            r.blob = 0 === new Blob([n], { type: "application/zip" }).size;
          } catch (e2) {
            try {
              var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              i.append(n), r.blob = 0 === i.getBlob("application/zip").size;
            } catch (e3) {
              r.blob = false;
            }
          }
        }
        try {
          r.nodestream = !!e("readable-stream").Readable;
        } catch (e2) {
          r.nodestream = false;
        }
      }, { "readable-stream": 16 }], 31: [function(e, t, s) {
        "use strict";
        for (var o = e("./utils"), h = e("./support"), r = e("./nodejsUtils"), n = e("./stream/GenericWorker"), u = new Array(256), i = 0; i < 256; i++) u[i] = 252 <= i ? 6 : 248 <= i ? 5 : 240 <= i ? 4 : 224 <= i ? 3 : 192 <= i ? 2 : 1;
        u[254] = u[254] = 1;
        function a() {
          n.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function l() {
          n.call(this, "utf-8 encode");
        }
        s.utf8encode = function(e2) {
          return h.nodebuffer ? r.newBufferFrom(e2, "utf-8") : function(e3) {
            var t2, r2, n2, i2, s2, a2 = e3.length, o2 = 0;
            for (i2 = 0; i2 < a2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o2 += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
            for (t2 = h.uint8array ? new Uint8Array(o2) : new Array(o2), i2 = s2 = 0; s2 < o2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
            return t2;
          }(e2);
        }, s.utf8decode = function(e2) {
          return h.nodebuffer ? o.transformTo("nodebuffer", e2).toString("utf-8") : function(e3) {
            var t2, r2, n2, i2, s2 = e3.length, a2 = new Array(2 * s2);
            for (t2 = r2 = 0; t2 < s2; ) if ((n2 = e3[t2++]) < 128) a2[r2++] = n2;
            else if (4 < (i2 = u[n2])) a2[r2++] = 65533, t2 += i2 - 1;
            else {
              for (n2 &= 2 === i2 ? 31 : 3 === i2 ? 15 : 7; 1 < i2 && t2 < s2; ) n2 = n2 << 6 | 63 & e3[t2++], i2--;
              1 < i2 ? a2[r2++] = 65533 : n2 < 65536 ? a2[r2++] = n2 : (n2 -= 65536, a2[r2++] = 55296 | n2 >> 10 & 1023, a2[r2++] = 56320 | 1023 & n2);
            }
            return a2.length !== r2 && (a2.subarray ? a2 = a2.subarray(0, r2) : a2.length = r2), o.applyFromCharCode(a2);
          }(e2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2));
        }, o.inherits(a, n), a.prototype.processChunk = function(e2) {
          var t2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2.data);
          if (this.leftOver && this.leftOver.length) {
            if (h.uint8array) {
              var r2 = t2;
              (t2 = new Uint8Array(r2.length + this.leftOver.length)).set(this.leftOver, 0), t2.set(r2, this.leftOver.length);
            } else t2 = this.leftOver.concat(t2);
            this.leftOver = null;
          }
          var n2 = function(e3, t3) {
            var r3;
            for ((t3 = t3 || e3.length) > e3.length && (t3 = e3.length), r3 = t3 - 1; 0 <= r3 && 128 == (192 & e3[r3]); ) r3--;
            return r3 < 0 ? t3 : 0 === r3 ? t3 : r3 + u[e3[r3]] > t3 ? r3 : t3;
          }(t2), i2 = t2;
          n2 !== t2.length && (h.uint8array ? (i2 = t2.subarray(0, n2), this.leftOver = t2.subarray(n2, t2.length)) : (i2 = t2.slice(0, n2), this.leftOver = t2.slice(n2, t2.length))), this.push({ data: s.utf8decode(i2), meta: e2.meta });
        }, a.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({ data: s.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
        }, s.Utf8DecodeWorker = a, o.inherits(l, n), l.prototype.processChunk = function(e2) {
          this.push({ data: s.utf8encode(e2.data), meta: e2.meta });
        }, s.Utf8EncodeWorker = l;
      }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(e, t, a) {
        "use strict";
        var o = e("./support"), h = e("./base64"), r = e("./nodejsUtils"), u = e("./external");
        function n(e2) {
          return e2;
        }
        function l(e2, t2) {
          for (var r2 = 0; r2 < e2.length; ++r2) t2[r2] = 255 & e2.charCodeAt(r2);
          return t2;
        }
        e("setimmediate"), a.newBlob = function(t2, r2) {
          a.checkSupport("blob");
          try {
            return new Blob([t2], { type: r2 });
          } catch (e2) {
            try {
              var n2 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return n2.append(t2), n2.getBlob(r2);
            } catch (e3) {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var i = { stringifyByChunk: function(e2, t2, r2) {
          var n2 = [], i2 = 0, s2 = e2.length;
          if (s2 <= r2) return String.fromCharCode.apply(null, e2);
          for (; i2 < s2; ) "array" === t2 || "nodebuffer" === t2 ? n2.push(String.fromCharCode.apply(null, e2.slice(i2, Math.min(i2 + r2, s2)))) : n2.push(String.fromCharCode.apply(null, e2.subarray(i2, Math.min(i2 + r2, s2)))), i2 += r2;
          return n2.join("");
        }, stringifyByChar: function(e2) {
          for (var t2 = "", r2 = 0; r2 < e2.length; r2++) t2 += String.fromCharCode(e2[r2]);
          return t2;
        }, applyCanBeUsed: { uint8array: function() {
          try {
            return o.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
          } catch (e2) {
            return false;
          }
        }(), nodebuffer: function() {
          try {
            return o.nodebuffer && 1 === String.fromCharCode.apply(null, r.allocBuffer(1)).length;
          } catch (e2) {
            return false;
          }
        }() } };
        function s(e2) {
          var t2 = 65536, r2 = a.getTypeOf(e2), n2 = true;
          if ("uint8array" === r2 ? n2 = i.applyCanBeUsed.uint8array : "nodebuffer" === r2 && (n2 = i.applyCanBeUsed.nodebuffer), n2) for (; 1 < t2; ) try {
            return i.stringifyByChunk(e2, r2, t2);
          } catch (e3) {
            t2 = Math.floor(t2 / 2);
          }
          return i.stringifyByChar(e2);
        }
        function f(e2, t2) {
          for (var r2 = 0; r2 < e2.length; r2++) t2[r2] = e2[r2];
          return t2;
        }
        a.applyFromCharCode = s;
        var c = {};
        c.string = { string: n, array: function(e2) {
          return l(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.string.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return l(e2, new Uint8Array(e2.length));
        }, nodebuffer: function(e2) {
          return l(e2, r.allocBuffer(e2.length));
        } }, c.array = { string: s, array: n, arraybuffer: function(e2) {
          return new Uint8Array(e2).buffer;
        }, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.arraybuffer = { string: function(e2) {
          return s(new Uint8Array(e2));
        }, array: function(e2) {
          return f(new Uint8Array(e2), new Array(e2.byteLength));
        }, arraybuffer: n, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(new Uint8Array(e2));
        } }, c.uint8array = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return e2.buffer;
        }, uint8array: n, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.nodebuffer = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.nodebuffer.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return f(e2, new Uint8Array(e2.length));
        }, nodebuffer: n }, a.transformTo = function(e2, t2) {
          if (t2 = t2 || "", !e2) return t2;
          a.checkSupport(e2);
          var r2 = a.getTypeOf(t2);
          return c[r2][e2](t2);
        }, a.resolve = function(e2) {
          for (var t2 = e2.split("/"), r2 = [], n2 = 0; n2 < t2.length; n2++) {
            var i2 = t2[n2];
            "." === i2 || "" === i2 && 0 !== n2 && n2 !== t2.length - 1 || (".." === i2 ? r2.pop() : r2.push(i2));
          }
          return r2.join("/");
        }, a.getTypeOf = function(e2) {
          if ("string" == typeof e2) return "string";
          var t2 = Object.prototype.toString.call(e2);
          return "[object Array]" === t2 ? "array" : o.nodebuffer && r.isBuffer(e2) ? "nodebuffer" : o.uint8array && "[object Uint8Array]" === t2 ? "uint8array" : o.arraybuffer && "[object ArrayBuffer]" === t2 ? "arraybuffer" : void 0;
        }, a.checkSupport = function(e2) {
          if (!o[e2.toLowerCase()]) throw new Error(e2 + " is not supported by this platform");
        }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(e2) {
          var t2, r2, n2 = "";
          for (r2 = 0; r2 < (e2 || "").length; r2++) n2 += "\\x" + ((t2 = e2.charCodeAt(r2)) < 16 ? "0" : "") + t2.toString(16).toUpperCase();
          return n2;
        }, a.delay = function(e2, t2, r2) {
          setImmediate(function() {
            e2.apply(r2 || null, t2 || []);
          });
        }, a.inherits = function(e2, t2) {
          function r2() {
          }
          r2.prototype = t2.prototype, e2.prototype = new r2();
        }, a.extend = function() {
          var e2, t2, r2 = {};
          for (e2 = 0; e2 < arguments.length; e2++) for (t2 in arguments[e2]) Object.prototype.hasOwnProperty.call(arguments[e2], t2) && void 0 === r2[t2] && (r2[t2] = arguments[e2][t2]);
          return r2;
        }, a.prepareContent = function(r2, e2, n2, i2, s2) {
          return u.Promise.resolve(e2).then(function(n3) {
            return o.blob && (n3 instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(n3))) ? void 0 !== Blob.prototype.arrayBuffer ? n3.arrayBuffer() : "undefined" != typeof FileReader ? new u.Promise(function(t2, r3) {
              var e3 = new FileReader();
              e3.onload = function(e4) {
                t2(e4.target.result);
              }, e3.onerror = function(e4) {
                r3(e4.target.error);
              }, e3.readAsArrayBuffer(n3);
            }) : u.Promise.reject(new Error(r2 + " is a Blob, but we have no way of reading it.")) : n3;
          }).then(function(e3) {
            var t2 = a.getTypeOf(e3);
            return t2 ? ("arraybuffer" === t2 ? e3 = a.transformTo("uint8array", e3) : "string" === t2 && (s2 ? e3 = h.decode(e3) : n2 && true !== i2 && (e3 = function(e4) {
              return l(e4, o.uint8array ? new Uint8Array(e4.length) : new Array(e4.length));
            }(e3))), e3) : u.Promise.reject(new Error("Can't read the data of '" + r2 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), i = e("./utils"), s = e("./signature"), a = e("./zipEntry"), o = e("./support");
        function h(e2) {
          this.files = [], this.loadOptions = e2;
        }
        h.prototype = { checkSignature: function(e2) {
          if (!this.reader.readAndCheckSignature(e2)) {
            this.reader.index -= 4;
            var t2 = this.reader.readString(4);
            throw new Error("Corrupted zip or bug: unexpected signature (" + i.pretty(t2) + ", expected " + i.pretty(e2) + ")");
          }
        }, isSignature: function(e2, t2) {
          var r2 = this.reader.index;
          this.reader.setIndex(e2);
          var n2 = this.reader.readString(4) === t2;
          return this.reader.setIndex(r2), n2;
        }, readBlockEndOfCentral: function() {
          this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
          var e2 = this.reader.readData(this.zipCommentLength), t2 = o.uint8array ? "uint8array" : "array", r2 = i.transformTo(t2, e2);
          this.zipComment = this.loadOptions.decodeFileName(r2);
        }, readBlockZip64EndOfCentral: function() {
          this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
          for (var e2, t2, r2, n2 = this.zip64EndOfCentralSize - 44; 0 < n2; ) e2 = this.reader.readInt(2), t2 = this.reader.readInt(4), r2 = this.reader.readData(t2), this.zip64ExtensibleData[e2] = { id: e2, length: t2, value: r2 };
        }, readBlockZip64EndOfCentralLocator: function() {
          if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
        }, readLocalFiles: function() {
          var e2, t2;
          for (e2 = 0; e2 < this.files.length; e2++) t2 = this.files[e2], this.reader.setIndex(t2.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), t2.readLocalPart(this.reader), t2.handleUTF8(), t2.processAttributes();
        }, readCentralDir: function() {
          var e2;
          for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER); ) (e2 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e2);
          if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
        }, readEndOfCentral: function() {
          var e2 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
          if (e2 < 0) throw !this.isSignature(0, s.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
          this.reader.setIndex(e2);
          var t2 = e2;
          if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS || this.centralDirRecords === i.MAX_VALUE_16BITS || this.centralDirSize === i.MAX_VALUE_32BITS || this.centralDirOffset === i.MAX_VALUE_32BITS) {
            if (this.zip64 = true, (e2 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
            if (this.reader.setIndex(e2), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
            this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
          }
          var r2 = this.centralDirOffset + this.centralDirSize;
          this.zip64 && (r2 += 20, r2 += 12 + this.zip64EndOfCentralSize);
          var n2 = t2 - r2;
          if (0 < n2) this.isSignature(t2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n2);
          else if (n2 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n2) + " bytes.");
        }, prepareReader: function(e2) {
          this.reader = n(e2);
        }, load: function(e2) {
          this.prepareReader(e2), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
        } }, t.exports = h;
      }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), s = e("./utils"), i = e("./compressedObject"), a = e("./crc32"), o = e("./utf8"), h = e("./compressions"), u = e("./support");
        function l(e2, t2) {
          this.options = e2, this.loadOptions = t2;
        }
        l.prototype = { isEncrypted: function() {
          return 1 == (1 & this.bitFlag);
        }, useUTF8: function() {
          return 2048 == (2048 & this.bitFlag);
        }, readLocalPart: function(e2) {
          var t2, r2;
          if (e2.skip(22), this.fileNameLength = e2.readInt(2), r2 = e2.readInt(2), this.fileName = e2.readData(this.fileNameLength), e2.skip(r2), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
          if (null === (t2 = function(e3) {
            for (var t3 in h) if (Object.prototype.hasOwnProperty.call(h, t3) && h[t3].magic === e3) return h[t3];
            return null;
          }(this.compressionMethod))) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
          this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t2, e2.readData(this.compressedSize));
        }, readCentralPart: function(e2) {
          this.versionMadeBy = e2.readInt(2), e2.skip(2), this.bitFlag = e2.readInt(2), this.compressionMethod = e2.readString(2), this.date = e2.readDate(), this.crc32 = e2.readInt(4), this.compressedSize = e2.readInt(4), this.uncompressedSize = e2.readInt(4);
          var t2 = e2.readInt(2);
          if (this.extraFieldsLength = e2.readInt(2), this.fileCommentLength = e2.readInt(2), this.diskNumberStart = e2.readInt(2), this.internalFileAttributes = e2.readInt(2), this.externalFileAttributes = e2.readInt(4), this.localHeaderOffset = e2.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
          e2.skip(t2), this.readExtraFields(e2), this.parseZIP64ExtraField(e2), this.fileComment = e2.readData(this.fileCommentLength);
        }, processAttributes: function() {
          this.unixPermissions = null, this.dosPermissions = null;
          var e2 = this.versionMadeBy >> 8;
          this.dir = !!(16 & this.externalFileAttributes), 0 == e2 && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e2 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true);
        }, parseZIP64ExtraField: function() {
          if (this.extraFields[1]) {
            var e2 = n(this.extraFields[1].value);
            this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4));
          }
        }, readExtraFields: function(e2) {
          var t2, r2, n2, i2 = e2.index + this.extraFieldsLength;
          for (this.extraFields || (this.extraFields = {}); e2.index + 4 < i2; ) t2 = e2.readInt(2), r2 = e2.readInt(2), n2 = e2.readData(r2), this.extraFields[t2] = { id: t2, length: r2, value: n2 };
          e2.setIndex(i2);
        }, handleUTF8: function() {
          var e2 = u.uint8array ? "uint8array" : "array";
          if (this.useUTF8()) this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
          else {
            var t2 = this.findExtraFieldUnicodePath();
            if (null !== t2) this.fileNameStr = t2;
            else {
              var r2 = s.transformTo(e2, this.fileName);
              this.fileNameStr = this.loadOptions.decodeFileName(r2);
            }
            var n2 = this.findExtraFieldUnicodeComment();
            if (null !== n2) this.fileCommentStr = n2;
            else {
              var i2 = s.transformTo(e2, this.fileComment);
              this.fileCommentStr = this.loadOptions.decodeFileName(i2);
            }
          }
        }, findExtraFieldUnicodePath: function() {
          var e2 = this.extraFields[28789];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileName) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        }, findExtraFieldUnicodeComment: function() {
          var e2 = this.extraFields[25461];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileComment) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        } }, t.exports = l;
      }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(e, t, r) {
        "use strict";
        function n(e2, t2, r2) {
          this.name = e2, this.dir = r2.dir, this.date = r2.date, this.comment = r2.comment, this.unixPermissions = r2.unixPermissions, this.dosPermissions = r2.dosPermissions, this._data = t2, this._dataBinary = r2.binary, this.options = { compression: r2.compression, compressionOptions: r2.compressionOptions };
        }
        var s = e("./stream/StreamHelper"), i = e("./stream/DataWorker"), a = e("./utf8"), o = e("./compressedObject"), h = e("./stream/GenericWorker");
        n.prototype = { internalStream: function(e2) {
          var t2 = null, r2 = "string";
          try {
            if (!e2) throw new Error("No output type specified.");
            var n2 = "string" === (r2 = e2.toLowerCase()) || "text" === r2;
            "binarystring" !== r2 && "text" !== r2 || (r2 = "string"), t2 = this._decompressWorker();
            var i2 = !this._dataBinary;
            i2 && !n2 && (t2 = t2.pipe(new a.Utf8EncodeWorker())), !i2 && n2 && (t2 = t2.pipe(new a.Utf8DecodeWorker()));
          } catch (e3) {
            (t2 = new h("error")).error(e3);
          }
          return new s(t2, r2, "");
        }, async: function(e2, t2) {
          return this.internalStream(e2).accumulate(t2);
        }, nodeStream: function(e2, t2) {
          return this.internalStream(e2 || "nodebuffer").toNodejsStream(t2);
        }, _compressWorker: function(e2, t2) {
          if (this._data instanceof o && this._data.compression.magic === e2.magic) return this._data.getCompressedWorker();
          var r2 = this._decompressWorker();
          return this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, e2, t2);
        }, _decompressWorker: function() {
          return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof h ? this._data : new i(this._data);
        } };
        for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, f = 0; f < u.length; f++) n.prototype[u[f]] = l;
        t.exports = n;
      }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(e, l, t) {
        (function(t2) {
          "use strict";
          var r, n, e2 = t2.MutationObserver || t2.WebKitMutationObserver;
          if (e2) {
            var i = 0, s = new e2(u), a = t2.document.createTextNode("");
            s.observe(a, { characterData: true }), r = function() {
              a.data = i = ++i % 2;
            };
          } else if (t2.setImmediate || void 0 === t2.MessageChannel) r = "document" in t2 && "onreadystatechange" in t2.document.createElement("script") ? function() {
            var e3 = t2.document.createElement("script");
            e3.onreadystatechange = function() {
              u(), e3.onreadystatechange = null, e3.parentNode.removeChild(e3), e3 = null;
            }, t2.document.documentElement.appendChild(e3);
          } : function() {
            setTimeout(u, 0);
          };
          else {
            var o = new t2.MessageChannel();
            o.port1.onmessage = u, r = function() {
              o.port2.postMessage(0);
            };
          }
          var h = [];
          function u() {
            var e3, t3;
            n = true;
            for (var r2 = h.length; r2; ) {
              for (t3 = h, h = [], e3 = -1; ++e3 < r2; ) t3[e3]();
              r2 = h.length;
            }
            n = false;
          }
          l.exports = function(e3) {
            1 !== h.push(e3) || n || r();
          };
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}], 37: [function(e, t, r) {
        "use strict";
        var i = e("immediate");
        function u() {
        }
        var l = {}, s = ["REJECTED"], a = ["FULFILLED"], n = ["PENDING"];
        function o(e2) {
          if ("function" != typeof e2) throw new TypeError("resolver must be a function");
          this.state = n, this.queue = [], this.outcome = void 0, e2 !== u && d(this, e2);
        }
        function h(e2, t2, r2) {
          this.promise = e2, "function" == typeof t2 && (this.onFulfilled = t2, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r2 && (this.onRejected = r2, this.callRejected = this.otherCallRejected);
        }
        function f(t2, r2, n2) {
          i(function() {
            var e2;
            try {
              e2 = r2(n2);
            } catch (e3) {
              return l.reject(t2, e3);
            }
            e2 === t2 ? l.reject(t2, new TypeError("Cannot resolve promise with itself")) : l.resolve(t2, e2);
          });
        }
        function c(e2) {
          var t2 = e2 && e2.then;
          if (e2 && ("object" == typeof e2 || "function" == typeof e2) && "function" == typeof t2) return function() {
            t2.apply(e2, arguments);
          };
        }
        function d(t2, e2) {
          var r2 = false;
          function n2(e3) {
            r2 || (r2 = true, l.reject(t2, e3));
          }
          function i2(e3) {
            r2 || (r2 = true, l.resolve(t2, e3));
          }
          var s2 = p(function() {
            e2(i2, n2);
          });
          "error" === s2.status && n2(s2.value);
        }
        function p(e2, t2) {
          var r2 = {};
          try {
            r2.value = e2(t2), r2.status = "success";
          } catch (e3) {
            r2.status = "error", r2.value = e3;
          }
          return r2;
        }
        (t.exports = o).prototype.finally = function(t2) {
          if ("function" != typeof t2) return this;
          var r2 = this.constructor;
          return this.then(function(e2) {
            return r2.resolve(t2()).then(function() {
              return e2;
            });
          }, function(e2) {
            return r2.resolve(t2()).then(function() {
              throw e2;
            });
          });
        }, o.prototype.catch = function(e2) {
          return this.then(null, e2);
        }, o.prototype.then = function(e2, t2) {
          if ("function" != typeof e2 && this.state === a || "function" != typeof t2 && this.state === s) return this;
          var r2 = new this.constructor(u);
          this.state !== n ? f(r2, this.state === a ? e2 : t2, this.outcome) : this.queue.push(new h(r2, e2, t2));
          return r2;
        }, h.prototype.callFulfilled = function(e2) {
          l.resolve(this.promise, e2);
        }, h.prototype.otherCallFulfilled = function(e2) {
          f(this.promise, this.onFulfilled, e2);
        }, h.prototype.callRejected = function(e2) {
          l.reject(this.promise, e2);
        }, h.prototype.otherCallRejected = function(e2) {
          f(this.promise, this.onRejected, e2);
        }, l.resolve = function(e2, t2) {
          var r2 = p(c, t2);
          if ("error" === r2.status) return l.reject(e2, r2.value);
          var n2 = r2.value;
          if (n2) d(e2, n2);
          else {
            e2.state = a, e2.outcome = t2;
            for (var i2 = -1, s2 = e2.queue.length; ++i2 < s2; ) e2.queue[i2].callFulfilled(t2);
          }
          return e2;
        }, l.reject = function(e2, t2) {
          e2.state = s, e2.outcome = t2;
          for (var r2 = -1, n2 = e2.queue.length; ++r2 < n2; ) e2.queue[r2].callRejected(t2);
          return e2;
        }, o.resolve = function(e2) {
          if (e2 instanceof this) return e2;
          return l.resolve(new this(u), e2);
        }, o.reject = function(e2) {
          var t2 = new this(u);
          return l.reject(t2, e2);
        }, o.all = function(e2) {
          var r2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var n2 = e2.length, i2 = false;
          if (!n2) return this.resolve([]);
          var s2 = new Array(n2), a2 = 0, t2 = -1, o2 = new this(u);
          for (; ++t2 < n2; ) h2(e2[t2], t2);
          return o2;
          function h2(e3, t3) {
            r2.resolve(e3).then(function(e4) {
              s2[t3] = e4, ++a2 !== n2 || i2 || (i2 = true, l.resolve(o2, s2));
            }, function(e4) {
              i2 || (i2 = true, l.reject(o2, e4));
            });
          }
        }, o.race = function(e2) {
          var t2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var r2 = e2.length, n2 = false;
          if (!r2) return this.resolve([]);
          var i2 = -1, s2 = new this(u);
          for (; ++i2 < r2; ) a2 = e2[i2], t2.resolve(a2).then(function(e3) {
            n2 || (n2 = true, l.resolve(s2, e3));
          }, function(e3) {
            n2 || (n2 = true, l.reject(s2, e3));
          });
          var a2;
          return s2;
        };
      }, { immediate: 36 }], 38: [function(e, t, r) {
        "use strict";
        var n = {};
        (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n;
      }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(e, t, r) {
        "use strict";
        var a = e("./zlib/deflate"), o = e("./utils/common"), h = e("./utils/strings"), i = e("./zlib/messages"), s = e("./zlib/zstream"), u = Object.prototype.toString, l = 0, f = -1, c = 0, d = 8;
        function p(e2) {
          if (!(this instanceof p)) return new p(e2);
          this.options = o.assign({ level: f, method: d, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 < t2.windowBits ? t2.windowBits = -t2.windowBits : t2.gzip && 0 < t2.windowBits && t2.windowBits < 16 && (t2.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
          var r2 = a.deflateInit2(this.strm, t2.level, t2.method, t2.windowBits, t2.memLevel, t2.strategy);
          if (r2 !== l) throw new Error(i[r2]);
          if (t2.header && a.deflateSetHeader(this.strm, t2.header), t2.dictionary) {
            var n2;
            if (n2 = "string" == typeof t2.dictionary ? h.string2buf(t2.dictionary) : "[object ArrayBuffer]" === u.call(t2.dictionary) ? new Uint8Array(t2.dictionary) : t2.dictionary, (r2 = a.deflateSetDictionary(this.strm, n2)) !== l) throw new Error(i[r2]);
            this._dict_set = true;
          }
        }
        function n(e2, t2) {
          var r2 = new p(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || i[r2.err];
          return r2.result;
        }
        p.prototype.push = function(e2, t2) {
          var r2, n2, i2 = this.strm, s2 = this.options.chunkSize;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? 4 : 0, "string" == typeof e2 ? i2.input = h.string2buf(e2) : "[object ArrayBuffer]" === u.call(e2) ? i2.input = new Uint8Array(e2) : i2.input = e2, i2.next_in = 0, i2.avail_in = i2.input.length;
          do {
            if (0 === i2.avail_out && (i2.output = new o.Buf8(s2), i2.next_out = 0, i2.avail_out = s2), 1 !== (r2 = a.deflate(i2, n2)) && r2 !== l) return this.onEnd(r2), !(this.ended = true);
            0 !== i2.avail_out && (0 !== i2.avail_in || 4 !== n2 && 2 !== n2) || ("string" === this.options.to ? this.onData(h.buf2binstring(o.shrinkBuf(i2.output, i2.next_out))) : this.onData(o.shrinkBuf(i2.output, i2.next_out)));
          } while ((0 < i2.avail_in || 0 === i2.avail_out) && 1 !== r2);
          return 4 === n2 ? (r2 = a.deflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === l) : 2 !== n2 || (this.onEnd(l), !(i2.avail_out = 0));
        }, p.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, p.prototype.onEnd = function(e2) {
          e2 === l && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Deflate = p, r.deflate = n, r.deflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, n(e2, t2);
        }, r.gzip = function(e2, t2) {
          return (t2 = t2 || {}).gzip = true, n(e2, t2);
        };
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(e, t, r) {
        "use strict";
        var c = e("./zlib/inflate"), d = e("./utils/common"), p = e("./utils/strings"), m = e("./zlib/constants"), n = e("./zlib/messages"), i = e("./zlib/zstream"), s = e("./zlib/gzheader"), _ = Object.prototype.toString;
        function a(e2) {
          if (!(this instanceof a)) return new a(e2);
          this.options = d.assign({ chunkSize: 16384, windowBits: 0, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 <= t2.windowBits && t2.windowBits < 16 && (t2.windowBits = -t2.windowBits, 0 === t2.windowBits && (t2.windowBits = -15)), !(0 <= t2.windowBits && t2.windowBits < 16) || e2 && e2.windowBits || (t2.windowBits += 32), 15 < t2.windowBits && t2.windowBits < 48 && 0 == (15 & t2.windowBits) && (t2.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new i(), this.strm.avail_out = 0;
          var r2 = c.inflateInit2(this.strm, t2.windowBits);
          if (r2 !== m.Z_OK) throw new Error(n[r2]);
          this.header = new s(), c.inflateGetHeader(this.strm, this.header);
        }
        function o(e2, t2) {
          var r2 = new a(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || n[r2.err];
          return r2.result;
        }
        a.prototype.push = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h = this.strm, u = this.options.chunkSize, l = this.options.dictionary, f = false;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? m.Z_FINISH : m.Z_NO_FLUSH, "string" == typeof e2 ? h.input = p.binstring2buf(e2) : "[object ArrayBuffer]" === _.call(e2) ? h.input = new Uint8Array(e2) : h.input = e2, h.next_in = 0, h.avail_in = h.input.length;
          do {
            if (0 === h.avail_out && (h.output = new d.Buf8(u), h.next_out = 0, h.avail_out = u), (r2 = c.inflate(h, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && l && (o2 = "string" == typeof l ? p.string2buf(l) : "[object ArrayBuffer]" === _.call(l) ? new Uint8Array(l) : l, r2 = c.inflateSetDictionary(this.strm, o2)), r2 === m.Z_BUF_ERROR && true === f && (r2 = m.Z_OK, f = false), r2 !== m.Z_STREAM_END && r2 !== m.Z_OK) return this.onEnd(r2), !(this.ended = true);
            h.next_out && (0 !== h.avail_out && r2 !== m.Z_STREAM_END && (0 !== h.avail_in || n2 !== m.Z_FINISH && n2 !== m.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i2 = p.utf8border(h.output, h.next_out), s2 = h.next_out - i2, a2 = p.buf2string(h.output, i2), h.next_out = s2, h.avail_out = u - s2, s2 && d.arraySet(h.output, h.output, i2, s2, 0), this.onData(a2)) : this.onData(d.shrinkBuf(h.output, h.next_out)))), 0 === h.avail_in && 0 === h.avail_out && (f = true);
          } while ((0 < h.avail_in || 0 === h.avail_out) && r2 !== m.Z_STREAM_END);
          return r2 === m.Z_STREAM_END && (n2 = m.Z_FINISH), n2 === m.Z_FINISH ? (r2 = c.inflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === m.Z_OK) : n2 !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(h.avail_out = 0));
        }, a.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, a.prototype.onEnd = function(e2) {
          e2 === m.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = d.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Inflate = a, r.inflate = o, r.inflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, o(e2, t2);
        }, r.ungzip = o;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
        r.assign = function(e2) {
          for (var t2 = Array.prototype.slice.call(arguments, 1); t2.length; ) {
            var r2 = t2.shift();
            if (r2) {
              if ("object" != typeof r2) throw new TypeError(r2 + "must be non-object");
              for (var n2 in r2) r2.hasOwnProperty(n2) && (e2[n2] = r2[n2]);
            }
          }
          return e2;
        }, r.shrinkBuf = function(e2, t2) {
          return e2.length === t2 ? e2 : e2.subarray ? e2.subarray(0, t2) : (e2.length = t2, e2);
        };
        var i = { arraySet: function(e2, t2, r2, n2, i2) {
          if (t2.subarray && e2.subarray) e2.set(t2.subarray(r2, r2 + n2), i2);
          else for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          var t2, r2, n2, i2, s2, a;
          for (t2 = n2 = 0, r2 = e2.length; t2 < r2; t2++) n2 += e2[t2].length;
          for (a = new Uint8Array(n2), t2 = i2 = 0, r2 = e2.length; t2 < r2; t2++) s2 = e2[t2], a.set(s2, i2), i2 += s2.length;
          return a;
        } }, s = { arraySet: function(e2, t2, r2, n2, i2) {
          for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          return [].concat.apply([], e2);
        } };
        r.setTyped = function(e2) {
          e2 ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, i)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s));
        }, r.setTyped(n);
      }, {}], 42: [function(e, t, r) {
        "use strict";
        var h = e("./common"), i = true, s = true;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch (e2) {
          i = false;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (e2) {
          s = false;
        }
        for (var u = new h.Buf8(256), n = 0; n < 256; n++) u[n] = 252 <= n ? 6 : 248 <= n ? 5 : 240 <= n ? 4 : 224 <= n ? 3 : 192 <= n ? 2 : 1;
        function l(e2, t2) {
          if (t2 < 65537 && (e2.subarray && s || !e2.subarray && i)) return String.fromCharCode.apply(null, h.shrinkBuf(e2, t2));
          for (var r2 = "", n2 = 0; n2 < t2; n2++) r2 += String.fromCharCode(e2[n2]);
          return r2;
        }
        u[254] = u[254] = 1, r.string2buf = function(e2) {
          var t2, r2, n2, i2, s2, a = e2.length, o = 0;
          for (i2 = 0; i2 < a; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
          for (t2 = new h.Buf8(o), i2 = s2 = 0; s2 < o; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
          return t2;
        }, r.buf2binstring = function(e2) {
          return l(e2, e2.length);
        }, r.binstring2buf = function(e2) {
          for (var t2 = new h.Buf8(e2.length), r2 = 0, n2 = t2.length; r2 < n2; r2++) t2[r2] = e2.charCodeAt(r2);
          return t2;
        }, r.buf2string = function(e2, t2) {
          var r2, n2, i2, s2, a = t2 || e2.length, o = new Array(2 * a);
          for (r2 = n2 = 0; r2 < a; ) if ((i2 = e2[r2++]) < 128) o[n2++] = i2;
          else if (4 < (s2 = u[i2])) o[n2++] = 65533, r2 += s2 - 1;
          else {
            for (i2 &= 2 === s2 ? 31 : 3 === s2 ? 15 : 7; 1 < s2 && r2 < a; ) i2 = i2 << 6 | 63 & e2[r2++], s2--;
            1 < s2 ? o[n2++] = 65533 : i2 < 65536 ? o[n2++] = i2 : (i2 -= 65536, o[n2++] = 55296 | i2 >> 10 & 1023, o[n2++] = 56320 | 1023 & i2);
          }
          return l(o, n2);
        }, r.utf8border = function(e2, t2) {
          var r2;
          for ((t2 = t2 || e2.length) > e2.length && (t2 = e2.length), r2 = t2 - 1; 0 <= r2 && 128 == (192 & e2[r2]); ) r2--;
          return r2 < 0 ? t2 : 0 === r2 ? t2 : r2 + u[e2[r2]] > t2 ? r2 : t2;
        };
      }, { "./common": 41 }], 43: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2, r2, n) {
          for (var i = 65535 & e2 | 0, s = e2 >>> 16 & 65535 | 0, a = 0; 0 !== r2; ) {
            for (r2 -= a = 2e3 < r2 ? 2e3 : r2; s = s + (i = i + t2[n++] | 0) | 0, --a; ) ;
            i %= 65521, s %= 65521;
          }
          return i | s << 16 | 0;
        };
      }, {}], 44: [function(e, t, r) {
        "use strict";
        t.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
      }, {}], 45: [function(e, t, r) {
        "use strict";
        var o = function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n = 0; n < 8; n++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        }();
        t.exports = function(e2, t2, r2, n) {
          var i = o, s = n + r2;
          e2 ^= -1;
          for (var a = n; a < s; a++) e2 = e2 >>> 8 ^ i[255 & (e2 ^ t2[a])];
          return -1 ^ e2;
        };
      }, {}], 46: [function(e, t, r) {
        "use strict";
        var h, c = e("../utils/common"), u = e("./trees"), d = e("./adler32"), p = e("./crc32"), n = e("./messages"), l = 0, f = 4, m = 0, _ = -2, g = -1, b = 4, i = 2, v = 8, y = 9, s = 286, a = 30, o = 19, w = 2 * s + 1, k = 15, x = 3, S = 258, z = S + x + 1, C = 42, E = 113, A = 1, I = 2, O = 3, B = 4;
        function R(e2, t2) {
          return e2.msg = n[t2], t2;
        }
        function T(e2) {
          return (e2 << 1) - (4 < e2 ? 9 : 0);
        }
        function D(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        function F(e2) {
          var t2 = e2.state, r2 = t2.pending;
          r2 > e2.avail_out && (r2 = e2.avail_out), 0 !== r2 && (c.arraySet(e2.output, t2.pending_buf, t2.pending_out, r2, e2.next_out), e2.next_out += r2, t2.pending_out += r2, e2.total_out += r2, e2.avail_out -= r2, t2.pending -= r2, 0 === t2.pending && (t2.pending_out = 0));
        }
        function N(e2, t2) {
          u._tr_flush_block(e2, 0 <= e2.block_start ? e2.block_start : -1, e2.strstart - e2.block_start, t2), e2.block_start = e2.strstart, F(e2.strm);
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = t2;
        }
        function P(e2, t2) {
          e2.pending_buf[e2.pending++] = t2 >>> 8 & 255, e2.pending_buf[e2.pending++] = 255 & t2;
        }
        function L(e2, t2) {
          var r2, n2, i2 = e2.max_chain_length, s2 = e2.strstart, a2 = e2.prev_length, o2 = e2.nice_match, h2 = e2.strstart > e2.w_size - z ? e2.strstart - (e2.w_size - z) : 0, u2 = e2.window, l2 = e2.w_mask, f2 = e2.prev, c2 = e2.strstart + S, d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
          e2.prev_length >= e2.good_match && (i2 >>= 2), o2 > e2.lookahead && (o2 = e2.lookahead);
          do {
            if (u2[(r2 = t2) + a2] === p2 && u2[r2 + a2 - 1] === d2 && u2[r2] === u2[s2] && u2[++r2] === u2[s2 + 1]) {
              s2 += 2, r2++;
              do {
              } while (u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && s2 < c2);
              if (n2 = S - (c2 - s2), s2 = c2 - S, a2 < n2) {
                if (e2.match_start = t2, o2 <= (a2 = n2)) break;
                d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
              }
            }
          } while ((t2 = f2[t2 & l2]) > h2 && 0 != --i2);
          return a2 <= e2.lookahead ? a2 : e2.lookahead;
        }
        function j(e2) {
          var t2, r2, n2, i2, s2, a2, o2, h2, u2, l2, f2 = e2.w_size;
          do {
            if (i2 = e2.window_size - e2.lookahead - e2.strstart, e2.strstart >= f2 + (f2 - z)) {
              for (c.arraySet(e2.window, e2.window, f2, f2, 0), e2.match_start -= f2, e2.strstart -= f2, e2.block_start -= f2, t2 = r2 = e2.hash_size; n2 = e2.head[--t2], e2.head[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              for (t2 = r2 = f2; n2 = e2.prev[--t2], e2.prev[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              i2 += f2;
            }
            if (0 === e2.strm.avail_in) break;
            if (a2 = e2.strm, o2 = e2.window, h2 = e2.strstart + e2.lookahead, u2 = i2, l2 = void 0, l2 = a2.avail_in, u2 < l2 && (l2 = u2), r2 = 0 === l2 ? 0 : (a2.avail_in -= l2, c.arraySet(o2, a2.input, a2.next_in, l2, h2), 1 === a2.state.wrap ? a2.adler = d(a2.adler, o2, l2, h2) : 2 === a2.state.wrap && (a2.adler = p(a2.adler, o2, l2, h2)), a2.next_in += l2, a2.total_in += l2, l2), e2.lookahead += r2, e2.lookahead + e2.insert >= x) for (s2 = e2.strstart - e2.insert, e2.ins_h = e2.window[s2], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + 1]) & e2.hash_mask; e2.insert && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + x - 1]) & e2.hash_mask, e2.prev[s2 & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = s2, s2++, e2.insert--, !(e2.lookahead + e2.insert < x)); ) ;
          } while (e2.lookahead < z && 0 !== e2.strm.avail_in);
        }
        function Z(e2, t2) {
          for (var r2, n2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 !== r2 && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2)), e2.match_length >= x) if (n2 = u._tr_tally(e2, e2.strstart - e2.match_start, e2.match_length - x), e2.lookahead -= e2.match_length, e2.match_length <= e2.max_lazy_match && e2.lookahead >= x) {
              for (e2.match_length--; e2.strstart++, e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart, 0 != --e2.match_length; ) ;
              e2.strstart++;
            } else e2.strstart += e2.match_length, e2.match_length = 0, e2.ins_h = e2.window[e2.strstart], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + 1]) & e2.hash_mask;
            else n2 = u._tr_tally(e2, 0, e2.window[e2.strstart]), e2.lookahead--, e2.strstart++;
            if (n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function W(e2, t2) {
          for (var r2, n2, i2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), e2.prev_length = e2.match_length, e2.prev_match = e2.match_start, e2.match_length = x - 1, 0 !== r2 && e2.prev_length < e2.max_lazy_match && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2), e2.match_length <= 5 && (1 === e2.strategy || e2.match_length === x && 4096 < e2.strstart - e2.match_start) && (e2.match_length = x - 1)), e2.prev_length >= x && e2.match_length <= e2.prev_length) {
              for (i2 = e2.strstart + e2.lookahead - x, n2 = u._tr_tally(e2, e2.strstart - 1 - e2.prev_match, e2.prev_length - x), e2.lookahead -= e2.prev_length - 1, e2.prev_length -= 2; ++e2.strstart <= i2 && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 != --e2.prev_length; ) ;
              if (e2.match_available = 0, e2.match_length = x - 1, e2.strstart++, n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
            } else if (e2.match_available) {
              if ((n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1])) && N(e2, false), e2.strstart++, e2.lookahead--, 0 === e2.strm.avail_out) return A;
            } else e2.match_available = 1, e2.strstart++, e2.lookahead--;
          }
          return e2.match_available && (n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1]), e2.match_available = 0), e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function M(e2, t2, r2, n2, i2) {
          this.good_length = e2, this.max_lazy = t2, this.nice_length = r2, this.max_chain = n2, this.func = i2;
        }
        function H() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new c.Buf16(2 * w), this.dyn_dtree = new c.Buf16(2 * (2 * a + 1)), this.bl_tree = new c.Buf16(2 * (2 * o + 1)), D(this.dyn_ltree), D(this.dyn_dtree), D(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new c.Buf16(k + 1), this.heap = new c.Buf16(2 * s + 1), D(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new c.Buf16(2 * s + 1), D(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function G(e2) {
          var t2;
          return e2 && e2.state ? (e2.total_in = e2.total_out = 0, e2.data_type = i, (t2 = e2.state).pending = 0, t2.pending_out = 0, t2.wrap < 0 && (t2.wrap = -t2.wrap), t2.status = t2.wrap ? C : E, e2.adler = 2 === t2.wrap ? 0 : 1, t2.last_flush = l, u._tr_init(t2), m) : R(e2, _);
        }
        function K(e2) {
          var t2 = G(e2);
          return t2 === m && function(e3) {
            e3.window_size = 2 * e3.w_size, D(e3.head), e3.max_lazy_match = h[e3.level].max_lazy, e3.good_match = h[e3.level].good_length, e3.nice_match = h[e3.level].nice_length, e3.max_chain_length = h[e3.level].max_chain, e3.strstart = 0, e3.block_start = 0, e3.lookahead = 0, e3.insert = 0, e3.match_length = e3.prev_length = x - 1, e3.match_available = 0, e3.ins_h = 0;
          }(e2.state), t2;
        }
        function Y(e2, t2, r2, n2, i2, s2) {
          if (!e2) return _;
          var a2 = 1;
          if (t2 === g && (t2 = 6), n2 < 0 ? (a2 = 0, n2 = -n2) : 15 < n2 && (a2 = 2, n2 -= 16), i2 < 1 || y < i2 || r2 !== v || n2 < 8 || 15 < n2 || t2 < 0 || 9 < t2 || s2 < 0 || b < s2) return R(e2, _);
          8 === n2 && (n2 = 9);
          var o2 = new H();
          return (e2.state = o2).strm = e2, o2.wrap = a2, o2.gzhead = null, o2.w_bits = n2, o2.w_size = 1 << o2.w_bits, o2.w_mask = o2.w_size - 1, o2.hash_bits = i2 + 7, o2.hash_size = 1 << o2.hash_bits, o2.hash_mask = o2.hash_size - 1, o2.hash_shift = ~~((o2.hash_bits + x - 1) / x), o2.window = new c.Buf8(2 * o2.w_size), o2.head = new c.Buf16(o2.hash_size), o2.prev = new c.Buf16(o2.w_size), o2.lit_bufsize = 1 << i2 + 6, o2.pending_buf_size = 4 * o2.lit_bufsize, o2.pending_buf = new c.Buf8(o2.pending_buf_size), o2.d_buf = 1 * o2.lit_bufsize, o2.l_buf = 3 * o2.lit_bufsize, o2.level = t2, o2.strategy = s2, o2.method = r2, K(e2);
        }
        h = [new M(0, 0, 0, 0, function(e2, t2) {
          var r2 = 65535;
          for (r2 > e2.pending_buf_size - 5 && (r2 = e2.pending_buf_size - 5); ; ) {
            if (e2.lookahead <= 1) {
              if (j(e2), 0 === e2.lookahead && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            e2.strstart += e2.lookahead, e2.lookahead = 0;
            var n2 = e2.block_start + r2;
            if ((0 === e2.strstart || e2.strstart >= n2) && (e2.lookahead = e2.strstart - n2, e2.strstart = n2, N(e2, false), 0 === e2.strm.avail_out)) return A;
            if (e2.strstart - e2.block_start >= e2.w_size - z && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = 0, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : (e2.strstart > e2.block_start && (N(e2, false), e2.strm.avail_out), A);
        }), new M(4, 4, 8, 4, Z), new M(4, 5, 16, 8, Z), new M(4, 6, 32, 32, Z), new M(4, 4, 16, 16, W), new M(8, 16, 32, 32, W), new M(8, 16, 128, 128, W), new M(8, 32, 128, 256, W), new M(32, 128, 258, 1024, W), new M(32, 258, 258, 4096, W)], r.deflateInit = function(e2, t2) {
          return Y(e2, t2, v, 15, 8, 0);
        }, r.deflateInit2 = Y, r.deflateReset = K, r.deflateResetKeep = G, r.deflateSetHeader = function(e2, t2) {
          return e2 && e2.state ? 2 !== e2.state.wrap ? _ : (e2.state.gzhead = t2, m) : _;
        }, r.deflate = function(e2, t2) {
          var r2, n2, i2, s2;
          if (!e2 || !e2.state || 5 < t2 || t2 < 0) return e2 ? R(e2, _) : _;
          if (n2 = e2.state, !e2.output || !e2.input && 0 !== e2.avail_in || 666 === n2.status && t2 !== f) return R(e2, 0 === e2.avail_out ? -5 : _);
          if (n2.strm = e2, r2 = n2.last_flush, n2.last_flush = t2, n2.status === C) if (2 === n2.wrap) e2.adler = 0, U(n2, 31), U(n2, 139), U(n2, 8), n2.gzhead ? (U(n2, (n2.gzhead.text ? 1 : 0) + (n2.gzhead.hcrc ? 2 : 0) + (n2.gzhead.extra ? 4 : 0) + (n2.gzhead.name ? 8 : 0) + (n2.gzhead.comment ? 16 : 0)), U(n2, 255 & n2.gzhead.time), U(n2, n2.gzhead.time >> 8 & 255), U(n2, n2.gzhead.time >> 16 & 255), U(n2, n2.gzhead.time >> 24 & 255), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 255 & n2.gzhead.os), n2.gzhead.extra && n2.gzhead.extra.length && (U(n2, 255 & n2.gzhead.extra.length), U(n2, n2.gzhead.extra.length >> 8 & 255)), n2.gzhead.hcrc && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending, 0)), n2.gzindex = 0, n2.status = 69) : (U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 3), n2.status = E);
          else {
            var a2 = v + (n2.w_bits - 8 << 4) << 8;
            a2 |= (2 <= n2.strategy || n2.level < 2 ? 0 : n2.level < 6 ? 1 : 6 === n2.level ? 2 : 3) << 6, 0 !== n2.strstart && (a2 |= 32), a2 += 31 - a2 % 31, n2.status = E, P(n2, a2), 0 !== n2.strstart && (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), e2.adler = 1;
          }
          if (69 === n2.status) if (n2.gzhead.extra) {
            for (i2 = n2.pending; n2.gzindex < (65535 & n2.gzhead.extra.length) && (n2.pending !== n2.pending_buf_size || (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending !== n2.pending_buf_size)); ) U(n2, 255 & n2.gzhead.extra[n2.gzindex]), n2.gzindex++;
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), n2.gzindex === n2.gzhead.extra.length && (n2.gzindex = 0, n2.status = 73);
          } else n2.status = 73;
          if (73 === n2.status) if (n2.gzhead.name) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.name.length ? 255 & n2.gzhead.name.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.gzindex = 0, n2.status = 91);
          } else n2.status = 91;
          if (91 === n2.status) if (n2.gzhead.comment) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.comment.length ? 255 & n2.gzhead.comment.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.status = 103);
          } else n2.status = 103;
          if (103 === n2.status && (n2.gzhead.hcrc ? (n2.pending + 2 > n2.pending_buf_size && F(e2), n2.pending + 2 <= n2.pending_buf_size && (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), e2.adler = 0, n2.status = E)) : n2.status = E), 0 !== n2.pending) {
            if (F(e2), 0 === e2.avail_out) return n2.last_flush = -1, m;
          } else if (0 === e2.avail_in && T(t2) <= T(r2) && t2 !== f) return R(e2, -5);
          if (666 === n2.status && 0 !== e2.avail_in) return R(e2, -5);
          if (0 !== e2.avail_in || 0 !== n2.lookahead || t2 !== l && 666 !== n2.status) {
            var o2 = 2 === n2.strategy ? function(e3, t3) {
              for (var r3; ; ) {
                if (0 === e3.lookahead && (j(e3), 0 === e3.lookahead)) {
                  if (t3 === l) return A;
                  break;
                }
                if (e3.match_length = 0, r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++, r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            }(n2, t2) : 3 === n2.strategy ? function(e3, t3) {
              for (var r3, n3, i3, s3, a3 = e3.window; ; ) {
                if (e3.lookahead <= S) {
                  if (j(e3), e3.lookahead <= S && t3 === l) return A;
                  if (0 === e3.lookahead) break;
                }
                if (e3.match_length = 0, e3.lookahead >= x && 0 < e3.strstart && (n3 = a3[i3 = e3.strstart - 1]) === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3]) {
                  s3 = e3.strstart + S;
                  do {
                  } while (n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && i3 < s3);
                  e3.match_length = S - (s3 - i3), e3.match_length > e3.lookahead && (e3.match_length = e3.lookahead);
                }
                if (e3.match_length >= x ? (r3 = u._tr_tally(e3, 1, e3.match_length - x), e3.lookahead -= e3.match_length, e3.strstart += e3.match_length, e3.match_length = 0) : (r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++), r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            }(n2, t2) : h[n2.level].func(n2, t2);
            if (o2 !== O && o2 !== B || (n2.status = 666), o2 === A || o2 === O) return 0 === e2.avail_out && (n2.last_flush = -1), m;
            if (o2 === I && (1 === t2 ? u._tr_align(n2) : 5 !== t2 && (u._tr_stored_block(n2, 0, 0, false), 3 === t2 && (D(n2.head), 0 === n2.lookahead && (n2.strstart = 0, n2.block_start = 0, n2.insert = 0))), F(e2), 0 === e2.avail_out)) return n2.last_flush = -1, m;
          }
          return t2 !== f ? m : n2.wrap <= 0 ? 1 : (2 === n2.wrap ? (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), U(n2, e2.adler >> 16 & 255), U(n2, e2.adler >> 24 & 255), U(n2, 255 & e2.total_in), U(n2, e2.total_in >> 8 & 255), U(n2, e2.total_in >> 16 & 255), U(n2, e2.total_in >> 24 & 255)) : (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), F(e2), 0 < n2.wrap && (n2.wrap = -n2.wrap), 0 !== n2.pending ? m : 1);
        }, r.deflateEnd = function(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state.status) !== C && 69 !== t2 && 73 !== t2 && 91 !== t2 && 103 !== t2 && t2 !== E && 666 !== t2 ? R(e2, _) : (e2.state = null, t2 === E ? R(e2, -3) : m) : _;
        }, r.deflateSetDictionary = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2 = t2.length;
          if (!e2 || !e2.state) return _;
          if (2 === (s2 = (r2 = e2.state).wrap) || 1 === s2 && r2.status !== C || r2.lookahead) return _;
          for (1 === s2 && (e2.adler = d(e2.adler, t2, l2, 0)), r2.wrap = 0, l2 >= r2.w_size && (0 === s2 && (D(r2.head), r2.strstart = 0, r2.block_start = 0, r2.insert = 0), u2 = new c.Buf8(r2.w_size), c.arraySet(u2, t2, l2 - r2.w_size, r2.w_size, 0), t2 = u2, l2 = r2.w_size), a2 = e2.avail_in, o2 = e2.next_in, h2 = e2.input, e2.avail_in = l2, e2.next_in = 0, e2.input = t2, j(r2); r2.lookahead >= x; ) {
            for (n2 = r2.strstart, i2 = r2.lookahead - (x - 1); r2.ins_h = (r2.ins_h << r2.hash_shift ^ r2.window[n2 + x - 1]) & r2.hash_mask, r2.prev[n2 & r2.w_mask] = r2.head[r2.ins_h], r2.head[r2.ins_h] = n2, n2++, --i2; ) ;
            r2.strstart = n2, r2.lookahead = x - 1, j(r2);
          }
          return r2.strstart += r2.lookahead, r2.block_start = r2.strstart, r2.insert = r2.lookahead, r2.lookahead = 0, r2.match_length = r2.prev_length = x - 1, r2.match_available = 0, e2.next_in = o2, e2.input = h2, e2.avail_in = a2, r2.wrap = s2, m;
        }, r.deflateInfo = "pako deflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
        };
      }, {}], 48: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2) {
          var r2, n, i, s, a, o, h, u, l, f, c, d, p, m, _, g, b, v, y, w, k, x, S, z, C;
          r2 = e2.state, n = e2.next_in, z = e2.input, i = n + (e2.avail_in - 5), s = e2.next_out, C = e2.output, a = s - (t2 - e2.avail_out), o = s + (e2.avail_out - 257), h = r2.dmax, u = r2.wsize, l = r2.whave, f = r2.wnext, c = r2.window, d = r2.hold, p = r2.bits, m = r2.lencode, _ = r2.distcode, g = (1 << r2.lenbits) - 1, b = (1 << r2.distbits) - 1;
          e: do {
            p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = m[d & g];
            t: for (; ; ) {
              if (d >>>= y = v >>> 24, p -= y, 0 === (y = v >>> 16 & 255)) C[s++] = 65535 & v;
              else {
                if (!(16 & y)) {
                  if (0 == (64 & y)) {
                    v = m[(65535 & v) + (d & (1 << y) - 1)];
                    continue t;
                  }
                  if (32 & y) {
                    r2.mode = 12;
                    break e;
                  }
                  e2.msg = "invalid literal/length code", r2.mode = 30;
                  break e;
                }
                w = 65535 & v, (y &= 15) && (p < y && (d += z[n++] << p, p += 8), w += d & (1 << y) - 1, d >>>= y, p -= y), p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = _[d & b];
                r: for (; ; ) {
                  if (d >>>= y = v >>> 24, p -= y, !(16 & (y = v >>> 16 & 255))) {
                    if (0 == (64 & y)) {
                      v = _[(65535 & v) + (d & (1 << y) - 1)];
                      continue r;
                    }
                    e2.msg = "invalid distance code", r2.mode = 30;
                    break e;
                  }
                  if (k = 65535 & v, p < (y &= 15) && (d += z[n++] << p, (p += 8) < y && (d += z[n++] << p, p += 8)), h < (k += d & (1 << y) - 1)) {
                    e2.msg = "invalid distance too far back", r2.mode = 30;
                    break e;
                  }
                  if (d >>>= y, p -= y, (y = s - a) < k) {
                    if (l < (y = k - y) && r2.sane) {
                      e2.msg = "invalid distance too far back", r2.mode = 30;
                      break e;
                    }
                    if (S = c, (x = 0) === f) {
                      if (x += u - y, y < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        x = s - k, S = C;
                      }
                    } else if (f < y) {
                      if (x += u + f - y, (y -= f) < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        if (x = 0, f < w) {
                          for (w -= y = f; C[s++] = c[x++], --y; ) ;
                          x = s - k, S = C;
                        }
                      }
                    } else if (x += f - y, y < w) {
                      for (w -= y; C[s++] = c[x++], --y; ) ;
                      x = s - k, S = C;
                    }
                    for (; 2 < w; ) C[s++] = S[x++], C[s++] = S[x++], C[s++] = S[x++], w -= 3;
                    w && (C[s++] = S[x++], 1 < w && (C[s++] = S[x++]));
                  } else {
                    for (x = s - k; C[s++] = C[x++], C[s++] = C[x++], C[s++] = C[x++], 2 < (w -= 3); ) ;
                    w && (C[s++] = C[x++], 1 < w && (C[s++] = C[x++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (n < i && s < o);
          n -= w = p >> 3, d &= (1 << (p -= w << 3)) - 1, e2.next_in = n, e2.next_out = s, e2.avail_in = n < i ? i - n + 5 : 5 - (n - i), e2.avail_out = s < o ? o - s + 257 : 257 - (s - o), r2.hold = d, r2.bits = p;
        };
      }, {}], 49: [function(e, t, r) {
        "use strict";
        var I = e("../utils/common"), O = e("./adler32"), B = e("./crc32"), R = e("./inffast"), T = e("./inftrees"), D = 1, F = 2, N = 0, U = -2, P = 1, n = 852, i = 592;
        function L(e2) {
          return (e2 >>> 24 & 255) + (e2 >>> 8 & 65280) + ((65280 & e2) << 8) + ((255 & e2) << 24);
        }
        function s() {
          this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I.Buf16(320), this.work = new I.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function a(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state, e2.total_in = e2.total_out = t2.total = 0, e2.msg = "", t2.wrap && (e2.adler = 1 & t2.wrap), t2.mode = P, t2.last = 0, t2.havedict = 0, t2.dmax = 32768, t2.head = null, t2.hold = 0, t2.bits = 0, t2.lencode = t2.lendyn = new I.Buf32(n), t2.distcode = t2.distdyn = new I.Buf32(i), t2.sane = 1, t2.back = -1, N) : U;
        }
        function o(e2) {
          var t2;
          return e2 && e2.state ? ((t2 = e2.state).wsize = 0, t2.whave = 0, t2.wnext = 0, a(e2)) : U;
        }
        function h(e2, t2) {
          var r2, n2;
          return e2 && e2.state ? (n2 = e2.state, t2 < 0 ? (r2 = 0, t2 = -t2) : (r2 = 1 + (t2 >> 4), t2 < 48 && (t2 &= 15)), t2 && (t2 < 8 || 15 < t2) ? U : (null !== n2.window && n2.wbits !== t2 && (n2.window = null), n2.wrap = r2, n2.wbits = t2, o(e2))) : U;
        }
        function u(e2, t2) {
          var r2, n2;
          return e2 ? (n2 = new s(), (e2.state = n2).window = null, (r2 = h(e2, t2)) !== N && (e2.state = null), r2) : U;
        }
        var l, f, c = true;
        function j(e2) {
          if (c) {
            var t2;
            for (l = new I.Buf32(512), f = new I.Buf32(32), t2 = 0; t2 < 144; ) e2.lens[t2++] = 8;
            for (; t2 < 256; ) e2.lens[t2++] = 9;
            for (; t2 < 280; ) e2.lens[t2++] = 7;
            for (; t2 < 288; ) e2.lens[t2++] = 8;
            for (T(D, e2.lens, 0, 288, l, 0, e2.work, { bits: 9 }), t2 = 0; t2 < 32; ) e2.lens[t2++] = 5;
            T(F, e2.lens, 0, 32, f, 0, e2.work, { bits: 5 }), c = false;
          }
          e2.lencode = l, e2.lenbits = 9, e2.distcode = f, e2.distbits = 5;
        }
        function Z(e2, t2, r2, n2) {
          var i2, s2 = e2.state;
          return null === s2.window && (s2.wsize = 1 << s2.wbits, s2.wnext = 0, s2.whave = 0, s2.window = new I.Buf8(s2.wsize)), n2 >= s2.wsize ? (I.arraySet(s2.window, t2, r2 - s2.wsize, s2.wsize, 0), s2.wnext = 0, s2.whave = s2.wsize) : (n2 < (i2 = s2.wsize - s2.wnext) && (i2 = n2), I.arraySet(s2.window, t2, r2 - n2, i2, s2.wnext), (n2 -= i2) ? (I.arraySet(s2.window, t2, r2 - n2, n2, 0), s2.wnext = n2, s2.whave = s2.wsize) : (s2.wnext += i2, s2.wnext === s2.wsize && (s2.wnext = 0), s2.whave < s2.wsize && (s2.whave += i2))), 0;
        }
        r.inflateReset = o, r.inflateReset2 = h, r.inflateResetKeep = a, r.inflateInit = function(e2) {
          return u(e2, 15);
        }, r.inflateInit2 = u, r.inflate = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2, f2, c2, d, p, m, _, g, b, v, y, w, k, x, S, z, C = 0, E = new I.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
          if (!e2 || !e2.state || !e2.output || !e2.input && 0 !== e2.avail_in) return U;
          12 === (r2 = e2.state).mode && (r2.mode = 13), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, f2 = o2, c2 = h2, x = N;
          e: for (; ; ) switch (r2.mode) {
            case P:
              if (0 === r2.wrap) {
                r2.mode = 13;
                break;
              }
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (2 & r2.wrap && 35615 === u2) {
                E[r2.check = 0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0), l2 = u2 = 0, r2.mode = 2;
                break;
              }
              if (r2.flags = 0, r2.head && (r2.head.done = false), !(1 & r2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
                e2.msg = "incorrect header check", r2.mode = 30;
                break;
              }
              if (8 != (15 & u2)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (l2 -= 4, k = 8 + (15 & (u2 >>>= 4)), 0 === r2.wbits) r2.wbits = k;
              else if (k > r2.wbits) {
                e2.msg = "invalid window size", r2.mode = 30;
                break;
              }
              r2.dmax = 1 << k, e2.adler = r2.check = 1, r2.mode = 512 & u2 ? 10 : 12, l2 = u2 = 0;
              break;
            case 2:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.flags = u2, 8 != (255 & r2.flags)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (57344 & r2.flags) {
                e2.msg = "unknown header flags set", r2.mode = 30;
                break;
              }
              r2.head && (r2.head.text = u2 >> 8 & 1), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 3;
            case 3:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.time = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, E[2] = u2 >>> 16 & 255, E[3] = u2 >>> 24 & 255, r2.check = B(r2.check, E, 4, 0)), l2 = u2 = 0, r2.mode = 4;
            case 4:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.xflags = 255 & u2, r2.head.os = u2 >> 8), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 5;
            case 5:
              if (1024 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length = u2, r2.head && (r2.head.extra_len = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0;
              } else r2.head && (r2.head.extra = null);
              r2.mode = 6;
            case 6:
              if (1024 & r2.flags && (o2 < (d = r2.length) && (d = o2), d && (r2.head && (k = r2.head.extra_len - r2.length, r2.head.extra || (r2.head.extra = new Array(r2.head.extra_len)), I.arraySet(r2.head.extra, n2, s2, d, k)), 512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, r2.length -= d), r2.length)) break e;
              r2.length = 0, r2.mode = 7;
            case 7:
              if (2048 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.name += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.name = null);
              r2.length = 0, r2.mode = 8;
            case 8:
              if (4096 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.comment += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.comment = null);
              r2.mode = 9;
            case 9:
              if (512 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (65535 & r2.check)) {
                  e2.msg = "header crc mismatch", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.head && (r2.head.hcrc = r2.flags >> 9 & 1, r2.head.done = true), e2.adler = r2.check = 0, r2.mode = 12;
              break;
            case 10:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              e2.adler = r2.check = L(u2), l2 = u2 = 0, r2.mode = 11;
            case 11:
              if (0 === r2.havedict) return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, 2;
              e2.adler = r2.check = 1, r2.mode = 12;
            case 12:
              if (5 === t2 || 6 === t2) break e;
            case 13:
              if (r2.last) {
                u2 >>>= 7 & l2, l2 -= 7 & l2, r2.mode = 27;
                break;
              }
              for (; l2 < 3; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              switch (r2.last = 1 & u2, l2 -= 1, 3 & (u2 >>>= 1)) {
                case 0:
                  r2.mode = 14;
                  break;
                case 1:
                  if (j(r2), r2.mode = 20, 6 !== t2) break;
                  u2 >>>= 2, l2 -= 2;
                  break e;
                case 2:
                  r2.mode = 17;
                  break;
                case 3:
                  e2.msg = "invalid block type", r2.mode = 30;
              }
              u2 >>>= 2, l2 -= 2;
              break;
            case 14:
              for (u2 >>>= 7 & l2, l2 -= 7 & l2; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
                e2.msg = "invalid stored block lengths", r2.mode = 30;
                break;
              }
              if (r2.length = 65535 & u2, l2 = u2 = 0, r2.mode = 15, 6 === t2) break e;
            case 15:
              r2.mode = 16;
            case 16:
              if (d = r2.length) {
                if (o2 < d && (d = o2), h2 < d && (d = h2), 0 === d) break e;
                I.arraySet(i2, n2, s2, d, a2), o2 -= d, s2 += d, h2 -= d, a2 += d, r2.length -= d;
                break;
              }
              r2.mode = 12;
              break;
            case 17:
              for (; l2 < 14; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.nlen = 257 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ndist = 1 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ncode = 4 + (15 & u2), u2 >>>= 4, l2 -= 4, 286 < r2.nlen || 30 < r2.ndist) {
                e2.msg = "too many length or distance symbols", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 18;
            case 18:
              for (; r2.have < r2.ncode; ) {
                for (; l2 < 3; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.lens[A[r2.have++]] = 7 & u2, u2 >>>= 3, l2 -= 3;
              }
              for (; r2.have < 19; ) r2.lens[A[r2.have++]] = 0;
              if (r2.lencode = r2.lendyn, r2.lenbits = 7, S = { bits: r2.lenbits }, x = T(0, r2.lens, 0, 19, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid code lengths set", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 19;
            case 19:
              for (; r2.have < r2.nlen + r2.ndist; ) {
                for (; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (b < 16) u2 >>>= _, l2 -= _, r2.lens[r2.have++] = b;
                else {
                  if (16 === b) {
                    for (z = _ + 2; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    if (u2 >>>= _, l2 -= _, 0 === r2.have) {
                      e2.msg = "invalid bit length repeat", r2.mode = 30;
                      break;
                    }
                    k = r2.lens[r2.have - 1], d = 3 + (3 & u2), u2 >>>= 2, l2 -= 2;
                  } else if (17 === b) {
                    for (z = _ + 3; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 3 + (7 & (u2 >>>= _)), u2 >>>= 3, l2 -= 3;
                  } else {
                    for (z = _ + 7; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 11 + (127 & (u2 >>>= _)), u2 >>>= 7, l2 -= 7;
                  }
                  if (r2.have + d > r2.nlen + r2.ndist) {
                    e2.msg = "invalid bit length repeat", r2.mode = 30;
                    break;
                  }
                  for (; d--; ) r2.lens[r2.have++] = k;
                }
              }
              if (30 === r2.mode) break;
              if (0 === r2.lens[256]) {
                e2.msg = "invalid code -- missing end-of-block", r2.mode = 30;
                break;
              }
              if (r2.lenbits = 9, S = { bits: r2.lenbits }, x = T(D, r2.lens, 0, r2.nlen, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid literal/lengths set", r2.mode = 30;
                break;
              }
              if (r2.distbits = 6, r2.distcode = r2.distdyn, S = { bits: r2.distbits }, x = T(F, r2.lens, r2.nlen, r2.ndist, r2.distcode, 0, r2.work, S), r2.distbits = S.bits, x) {
                e2.msg = "invalid distances set", r2.mode = 30;
                break;
              }
              if (r2.mode = 20, 6 === t2) break e;
            case 20:
              r2.mode = 21;
            case 21:
              if (6 <= o2 && 258 <= h2) {
                e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, R(e2, c2), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, 12 === r2.mode && (r2.back = -1);
                break;
              }
              for (r2.back = 0; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (g && 0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.lencode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, r2.length = b, 0 === g) {
                r2.mode = 26;
                break;
              }
              if (32 & g) {
                r2.back = -1, r2.mode = 12;
                break;
              }
              if (64 & g) {
                e2.msg = "invalid literal/length code", r2.mode = 30;
                break;
              }
              r2.extra = 15 & g, r2.mode = 22;
            case 22:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              r2.was = r2.length, r2.mode = 23;
            case 23:
              for (; g = (C = r2.distcode[u2 & (1 << r2.distbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.distcode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, 64 & g) {
                e2.msg = "invalid distance code", r2.mode = 30;
                break;
              }
              r2.offset = b, r2.extra = 15 & g, r2.mode = 24;
            case 24:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.offset += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              if (r2.offset > r2.dmax) {
                e2.msg = "invalid distance too far back", r2.mode = 30;
                break;
              }
              r2.mode = 25;
            case 25:
              if (0 === h2) break e;
              if (d = c2 - h2, r2.offset > d) {
                if ((d = r2.offset - d) > r2.whave && r2.sane) {
                  e2.msg = "invalid distance too far back", r2.mode = 30;
                  break;
                }
                p = d > r2.wnext ? (d -= r2.wnext, r2.wsize - d) : r2.wnext - d, d > r2.length && (d = r2.length), m = r2.window;
              } else m = i2, p = a2 - r2.offset, d = r2.length;
              for (h2 < d && (d = h2), h2 -= d, r2.length -= d; i2[a2++] = m[p++], --d; ) ;
              0 === r2.length && (r2.mode = 21);
              break;
            case 26:
              if (0 === h2) break e;
              i2[a2++] = r2.length, h2--, r2.mode = 21;
              break;
            case 27:
              if (r2.wrap) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 |= n2[s2++] << l2, l2 += 8;
                }
                if (c2 -= h2, e2.total_out += c2, r2.total += c2, c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, a2 - c2) : O(r2.check, i2, c2, a2 - c2)), c2 = h2, (r2.flags ? u2 : L(u2)) !== r2.check) {
                  e2.msg = "incorrect data check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 28;
            case 28:
              if (r2.wrap && r2.flags) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (4294967295 & r2.total)) {
                  e2.msg = "incorrect length check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 29;
            case 29:
              x = 1;
              break e;
            case 30:
              x = -3;
              break e;
            case 31:
              return -4;
            case 32:
            default:
              return U;
          }
          return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, (r2.wsize || c2 !== e2.avail_out && r2.mode < 30 && (r2.mode < 27 || 4 !== t2)) && Z(e2, e2.output, e2.next_out, c2 - e2.avail_out) ? (r2.mode = 31, -4) : (f2 -= e2.avail_in, c2 -= e2.avail_out, e2.total_in += f2, e2.total_out += c2, r2.total += c2, r2.wrap && c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, e2.next_out - c2) : O(r2.check, i2, c2, e2.next_out - c2)), e2.data_type = r2.bits + (r2.last ? 64 : 0) + (12 === r2.mode ? 128 : 0) + (20 === r2.mode || 15 === r2.mode ? 256 : 0), (0 == f2 && 0 === c2 || 4 === t2) && x === N && (x = -5), x);
        }, r.inflateEnd = function(e2) {
          if (!e2 || !e2.state) return U;
          var t2 = e2.state;
          return t2.window && (t2.window = null), e2.state = null, N;
        }, r.inflateGetHeader = function(e2, t2) {
          var r2;
          return e2 && e2.state ? 0 == (2 & (r2 = e2.state).wrap) ? U : ((r2.head = t2).done = false, N) : U;
        }, r.inflateSetDictionary = function(e2, t2) {
          var r2, n2 = t2.length;
          return e2 && e2.state ? 0 !== (r2 = e2.state).wrap && 11 !== r2.mode ? U : 11 === r2.mode && O(1, t2, n2, 0) !== r2.check ? -3 : Z(e2, t2, n2, n2) ? (r2.mode = 31, -4) : (r2.havedict = 1, N) : U;
        }, r.inflateInfo = "pako inflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(e, t, r) {
        "use strict";
        var D = e("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
        t.exports = function(e2, t2, r2, n, i, s, a, o) {
          var h, u, l, f, c, d, p, m, _, g = o.bits, b = 0, v = 0, y = 0, w = 0, k = 0, x = 0, S = 0, z = 0, C = 0, E = 0, A = null, I = 0, O = new D.Buf16(16), B = new D.Buf16(16), R = null, T = 0;
          for (b = 0; b <= 15; b++) O[b] = 0;
          for (v = 0; v < n; v++) O[t2[r2 + v]]++;
          for (k = g, w = 15; 1 <= w && 0 === O[w]; w--) ;
          if (w < k && (k = w), 0 === w) return i[s++] = 20971520, i[s++] = 20971520, o.bits = 1, 0;
          for (y = 1; y < w && 0 === O[y]; y++) ;
          for (k < y && (k = y), b = z = 1; b <= 15; b++) if (z <<= 1, (z -= O[b]) < 0) return -1;
          if (0 < z && (0 === e2 || 1 !== w)) return -1;
          for (B[1] = 0, b = 1; b < 15; b++) B[b + 1] = B[b] + O[b];
          for (v = 0; v < n; v++) 0 !== t2[r2 + v] && (a[B[t2[r2 + v]]++] = v);
          if (d = 0 === e2 ? (A = R = a, 19) : 1 === e2 ? (A = F, I -= 257, R = N, T -= 257, 256) : (A = U, R = P, -1), b = y, c = s, S = v = E = 0, l = -1, f = (C = 1 << (x = k)) - 1, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
          for (; ; ) {
            for (p = b - S, _ = a[v] < d ? (m = 0, a[v]) : a[v] > d ? (m = R[T + a[v]], A[I + a[v]]) : (m = 96, 0), h = 1 << b - S, y = u = 1 << x; i[c + (E >> S) + (u -= h)] = p << 24 | m << 16 | _ | 0, 0 !== u; ) ;
            for (h = 1 << b - 1; E & h; ) h >>= 1;
            if (0 !== h ? (E &= h - 1, E += h) : E = 0, v++, 0 == --O[b]) {
              if (b === w) break;
              b = t2[r2 + a[v]];
            }
            if (k < b && (E & f) !== l) {
              for (0 === S && (S = k), c += y, z = 1 << (x = b - S); x + S < w && !((z -= O[x + S]) <= 0); ) x++, z <<= 1;
              if (C += 1 << x, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
              i[l = E & f] = k << 24 | x << 16 | c - s | 0;
            }
          }
          return 0 !== E && (i[c + E] = b - S << 24 | 64 << 16 | 0), o.bits = k, 0;
        };
      }, { "../utils/common": 41 }], 51: [function(e, t, r) {
        "use strict";
        t.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
      }, {}], 52: [function(e, t, r) {
        "use strict";
        var i = e("../utils/common"), o = 0, h = 1;
        function n(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        var s = 0, a = 29, u = 256, l = u + 1 + a, f = 30, c = 19, _ = 2 * l + 1, g = 15, d = 16, p = 7, m = 256, b = 16, v = 17, y = 18, w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z = new Array(2 * (l + 2));
        n(z);
        var C = new Array(2 * f);
        n(C);
        var E = new Array(512);
        n(E);
        var A = new Array(256);
        n(A);
        var I = new Array(a);
        n(I);
        var O, B, R, T = new Array(f);
        function D(e2, t2, r2, n2, i2) {
          this.static_tree = e2, this.extra_bits = t2, this.extra_base = r2, this.elems = n2, this.max_length = i2, this.has_stree = e2 && e2.length;
        }
        function F(e2, t2) {
          this.dyn_tree = e2, this.max_code = 0, this.stat_desc = t2;
        }
        function N(e2) {
          return e2 < 256 ? E[e2] : E[256 + (e2 >>> 7)];
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = 255 & t2, e2.pending_buf[e2.pending++] = t2 >>> 8 & 255;
        }
        function P(e2, t2, r2) {
          e2.bi_valid > d - r2 ? (e2.bi_buf |= t2 << e2.bi_valid & 65535, U(e2, e2.bi_buf), e2.bi_buf = t2 >> d - e2.bi_valid, e2.bi_valid += r2 - d) : (e2.bi_buf |= t2 << e2.bi_valid & 65535, e2.bi_valid += r2);
        }
        function L(e2, t2, r2) {
          P(e2, r2[2 * t2], r2[2 * t2 + 1]);
        }
        function j(e2, t2) {
          for (var r2 = 0; r2 |= 1 & e2, e2 >>>= 1, r2 <<= 1, 0 < --t2; ) ;
          return r2 >>> 1;
        }
        function Z(e2, t2, r2) {
          var n2, i2, s2 = new Array(g + 1), a2 = 0;
          for (n2 = 1; n2 <= g; n2++) s2[n2] = a2 = a2 + r2[n2 - 1] << 1;
          for (i2 = 0; i2 <= t2; i2++) {
            var o2 = e2[2 * i2 + 1];
            0 !== o2 && (e2[2 * i2] = j(s2[o2]++, o2));
          }
        }
        function W(e2) {
          var t2;
          for (t2 = 0; t2 < l; t2++) e2.dyn_ltree[2 * t2] = 0;
          for (t2 = 0; t2 < f; t2++) e2.dyn_dtree[2 * t2] = 0;
          for (t2 = 0; t2 < c; t2++) e2.bl_tree[2 * t2] = 0;
          e2.dyn_ltree[2 * m] = 1, e2.opt_len = e2.static_len = 0, e2.last_lit = e2.matches = 0;
        }
        function M(e2) {
          8 < e2.bi_valid ? U(e2, e2.bi_buf) : 0 < e2.bi_valid && (e2.pending_buf[e2.pending++] = e2.bi_buf), e2.bi_buf = 0, e2.bi_valid = 0;
        }
        function H(e2, t2, r2, n2) {
          var i2 = 2 * t2, s2 = 2 * r2;
          return e2[i2] < e2[s2] || e2[i2] === e2[s2] && n2[t2] <= n2[r2];
        }
        function G(e2, t2, r2) {
          for (var n2 = e2.heap[r2], i2 = r2 << 1; i2 <= e2.heap_len && (i2 < e2.heap_len && H(t2, e2.heap[i2 + 1], e2.heap[i2], e2.depth) && i2++, !H(t2, n2, e2.heap[i2], e2.depth)); ) e2.heap[r2] = e2.heap[i2], r2 = i2, i2 <<= 1;
          e2.heap[r2] = n2;
        }
        function K(e2, t2, r2) {
          var n2, i2, s2, a2, o2 = 0;
          if (0 !== e2.last_lit) for (; n2 = e2.pending_buf[e2.d_buf + 2 * o2] << 8 | e2.pending_buf[e2.d_buf + 2 * o2 + 1], i2 = e2.pending_buf[e2.l_buf + o2], o2++, 0 === n2 ? L(e2, i2, t2) : (L(e2, (s2 = A[i2]) + u + 1, t2), 0 !== (a2 = w[s2]) && P(e2, i2 -= I[s2], a2), L(e2, s2 = N(--n2), r2), 0 !== (a2 = k[s2]) && P(e2, n2 -= T[s2], a2)), o2 < e2.last_lit; ) ;
          L(e2, m, t2);
        }
        function Y(e2, t2) {
          var r2, n2, i2, s2 = t2.dyn_tree, a2 = t2.stat_desc.static_tree, o2 = t2.stat_desc.has_stree, h2 = t2.stat_desc.elems, u2 = -1;
          for (e2.heap_len = 0, e2.heap_max = _, r2 = 0; r2 < h2; r2++) 0 !== s2[2 * r2] ? (e2.heap[++e2.heap_len] = u2 = r2, e2.depth[r2] = 0) : s2[2 * r2 + 1] = 0;
          for (; e2.heap_len < 2; ) s2[2 * (i2 = e2.heap[++e2.heap_len] = u2 < 2 ? ++u2 : 0)] = 1, e2.depth[i2] = 0, e2.opt_len--, o2 && (e2.static_len -= a2[2 * i2 + 1]);
          for (t2.max_code = u2, r2 = e2.heap_len >> 1; 1 <= r2; r2--) G(e2, s2, r2);
          for (i2 = h2; r2 = e2.heap[1], e2.heap[1] = e2.heap[e2.heap_len--], G(e2, s2, 1), n2 = e2.heap[1], e2.heap[--e2.heap_max] = r2, e2.heap[--e2.heap_max] = n2, s2[2 * i2] = s2[2 * r2] + s2[2 * n2], e2.depth[i2] = (e2.depth[r2] >= e2.depth[n2] ? e2.depth[r2] : e2.depth[n2]) + 1, s2[2 * r2 + 1] = s2[2 * n2 + 1] = i2, e2.heap[1] = i2++, G(e2, s2, 1), 2 <= e2.heap_len; ) ;
          e2.heap[--e2.heap_max] = e2.heap[1], function(e3, t3) {
            var r3, n3, i3, s3, a3, o3, h3 = t3.dyn_tree, u3 = t3.max_code, l2 = t3.stat_desc.static_tree, f2 = t3.stat_desc.has_stree, c2 = t3.stat_desc.extra_bits, d2 = t3.stat_desc.extra_base, p2 = t3.stat_desc.max_length, m2 = 0;
            for (s3 = 0; s3 <= g; s3++) e3.bl_count[s3] = 0;
            for (h3[2 * e3.heap[e3.heap_max] + 1] = 0, r3 = e3.heap_max + 1; r3 < _; r3++) p2 < (s3 = h3[2 * h3[2 * (n3 = e3.heap[r3]) + 1] + 1] + 1) && (s3 = p2, m2++), h3[2 * n3 + 1] = s3, u3 < n3 || (e3.bl_count[s3]++, a3 = 0, d2 <= n3 && (a3 = c2[n3 - d2]), o3 = h3[2 * n3], e3.opt_len += o3 * (s3 + a3), f2 && (e3.static_len += o3 * (l2[2 * n3 + 1] + a3)));
            if (0 !== m2) {
              do {
                for (s3 = p2 - 1; 0 === e3.bl_count[s3]; ) s3--;
                e3.bl_count[s3]--, e3.bl_count[s3 + 1] += 2, e3.bl_count[p2]--, m2 -= 2;
              } while (0 < m2);
              for (s3 = p2; 0 !== s3; s3--) for (n3 = e3.bl_count[s3]; 0 !== n3; ) u3 < (i3 = e3.heap[--r3]) || (h3[2 * i3 + 1] !== s3 && (e3.opt_len += (s3 - h3[2 * i3 + 1]) * h3[2 * i3], h3[2 * i3 + 1] = s3), n3--);
            }
          }(e2, t2), Z(s2, u2, e2.bl_count);
        }
        function X2(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), t2[2 * (r2 + 1) + 1] = 65535, n2 = 0; n2 <= r2; n2++) i2 = a2, a2 = t2[2 * (n2 + 1) + 1], ++o2 < h2 && i2 === a2 || (o2 < u2 ? e2.bl_tree[2 * i2] += o2 : 0 !== i2 ? (i2 !== s2 && e2.bl_tree[2 * i2]++, e2.bl_tree[2 * b]++) : o2 <= 10 ? e2.bl_tree[2 * v]++ : e2.bl_tree[2 * y]++, s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4));
        }
        function V(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), n2 = 0; n2 <= r2; n2++) if (i2 = a2, a2 = t2[2 * (n2 + 1) + 1], !(++o2 < h2 && i2 === a2)) {
            if (o2 < u2) for (; L(e2, i2, e2.bl_tree), 0 != --o2; ) ;
            else 0 !== i2 ? (i2 !== s2 && (L(e2, i2, e2.bl_tree), o2--), L(e2, b, e2.bl_tree), P(e2, o2 - 3, 2)) : o2 <= 10 ? (L(e2, v, e2.bl_tree), P(e2, o2 - 3, 3)) : (L(e2, y, e2.bl_tree), P(e2, o2 - 11, 7));
            s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4);
          }
        }
        n(T);
        var q = false;
        function J(e2, t2, r2, n2) {
          P(e2, (s << 1) + (n2 ? 1 : 0), 3), function(e3, t3, r3, n3) {
            M(e3), n3 && (U(e3, r3), U(e3, ~r3)), i.arraySet(e3.pending_buf, e3.window, t3, r3, e3.pending), e3.pending += r3;
          }(e2, t2, r2, true);
        }
        r._tr_init = function(e2) {
          q || (function() {
            var e3, t2, r2, n2, i2, s2 = new Array(g + 1);
            for (n2 = r2 = 0; n2 < a - 1; n2++) for (I[n2] = r2, e3 = 0; e3 < 1 << w[n2]; e3++) A[r2++] = n2;
            for (A[r2 - 1] = n2, n2 = i2 = 0; n2 < 16; n2++) for (T[n2] = i2, e3 = 0; e3 < 1 << k[n2]; e3++) E[i2++] = n2;
            for (i2 >>= 7; n2 < f; n2++) for (T[n2] = i2 << 7, e3 = 0; e3 < 1 << k[n2] - 7; e3++) E[256 + i2++] = n2;
            for (t2 = 0; t2 <= g; t2++) s2[t2] = 0;
            for (e3 = 0; e3 <= 143; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (; e3 <= 255; ) z[2 * e3 + 1] = 9, e3++, s2[9]++;
            for (; e3 <= 279; ) z[2 * e3 + 1] = 7, e3++, s2[7]++;
            for (; e3 <= 287; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (Z(z, l + 1, s2), e3 = 0; e3 < f; e3++) C[2 * e3 + 1] = 5, C[2 * e3] = j(e3, 5);
            O = new D(z, w, u + 1, l, g), B = new D(C, k, 0, f, g), R = new D(new Array(0), x, 0, c, p);
          }(), q = true), e2.l_desc = new F(e2.dyn_ltree, O), e2.d_desc = new F(e2.dyn_dtree, B), e2.bl_desc = new F(e2.bl_tree, R), e2.bi_buf = 0, e2.bi_valid = 0, W(e2);
        }, r._tr_stored_block = J, r._tr_flush_block = function(e2, t2, r2, n2) {
          var i2, s2, a2 = 0;
          0 < e2.level ? (2 === e2.strm.data_type && (e2.strm.data_type = function(e3) {
            var t3, r3 = 4093624447;
            for (t3 = 0; t3 <= 31; t3++, r3 >>>= 1) if (1 & r3 && 0 !== e3.dyn_ltree[2 * t3]) return o;
            if (0 !== e3.dyn_ltree[18] || 0 !== e3.dyn_ltree[20] || 0 !== e3.dyn_ltree[26]) return h;
            for (t3 = 32; t3 < u; t3++) if (0 !== e3.dyn_ltree[2 * t3]) return h;
            return o;
          }(e2)), Y(e2, e2.l_desc), Y(e2, e2.d_desc), a2 = function(e3) {
            var t3;
            for (X2(e3, e3.dyn_ltree, e3.l_desc.max_code), X2(e3, e3.dyn_dtree, e3.d_desc.max_code), Y(e3, e3.bl_desc), t3 = c - 1; 3 <= t3 && 0 === e3.bl_tree[2 * S[t3] + 1]; t3--) ;
            return e3.opt_len += 3 * (t3 + 1) + 5 + 5 + 4, t3;
          }(e2), i2 = e2.opt_len + 3 + 7 >>> 3, (s2 = e2.static_len + 3 + 7 >>> 3) <= i2 && (i2 = s2)) : i2 = s2 = r2 + 5, r2 + 4 <= i2 && -1 !== t2 ? J(e2, t2, r2, n2) : 4 === e2.strategy || s2 === i2 ? (P(e2, 2 + (n2 ? 1 : 0), 3), K(e2, z, C)) : (P(e2, 4 + (n2 ? 1 : 0), 3), function(e3, t3, r3, n3) {
            var i3;
            for (P(e3, t3 - 257, 5), P(e3, r3 - 1, 5), P(e3, n3 - 4, 4), i3 = 0; i3 < n3; i3++) P(e3, e3.bl_tree[2 * S[i3] + 1], 3);
            V(e3, e3.dyn_ltree, t3 - 1), V(e3, e3.dyn_dtree, r3 - 1);
          }(e2, e2.l_desc.max_code + 1, e2.d_desc.max_code + 1, a2 + 1), K(e2, e2.dyn_ltree, e2.dyn_dtree)), W(e2), n2 && M(e2);
        }, r._tr_tally = function(e2, t2, r2) {
          return e2.pending_buf[e2.d_buf + 2 * e2.last_lit] = t2 >>> 8 & 255, e2.pending_buf[e2.d_buf + 2 * e2.last_lit + 1] = 255 & t2, e2.pending_buf[e2.l_buf + e2.last_lit] = 255 & r2, e2.last_lit++, 0 === t2 ? e2.dyn_ltree[2 * r2]++ : (e2.matches++, t2--, e2.dyn_ltree[2 * (A[r2] + u + 1)]++, e2.dyn_dtree[2 * N(t2)]++), e2.last_lit === e2.lit_bufsize - 1;
        }, r._tr_align = function(e2) {
          P(e2, 2, 3), L(e2, m, z), function(e3) {
            16 === e3.bi_valid ? (U(e3, e3.bi_buf), e3.bi_buf = 0, e3.bi_valid = 0) : 8 <= e3.bi_valid && (e3.pending_buf[e3.pending++] = 255 & e3.bi_buf, e3.bi_buf >>= 8, e3.bi_valid -= 8);
          }(e2);
        };
      }, { "../utils/common": 41 }], 53: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}], 54: [function(e, t, r) {
        (function(e2) {
          !function(r2, n) {
            "use strict";
            if (!r2.setImmediate) {
              var i, s, t2, a, o = 1, h = {}, u = false, l = r2.document, e3 = Object.getPrototypeOf && Object.getPrototypeOf(r2);
              e3 = e3 && e3.setTimeout ? e3 : r2, i = "[object process]" === {}.toString.call(r2.process) ? function(e4) {
                process.nextTick(function() {
                  c(e4);
                });
              } : function() {
                if (r2.postMessage && !r2.importScripts) {
                  var e4 = true, t3 = r2.onmessage;
                  return r2.onmessage = function() {
                    e4 = false;
                  }, r2.postMessage("", "*"), r2.onmessage = t3, e4;
                }
              }() ? (a = "setImmediate$" + Math.random() + "$", r2.addEventListener ? r2.addEventListener("message", d, false) : r2.attachEvent("onmessage", d), function(e4) {
                r2.postMessage(a + e4, "*");
              }) : r2.MessageChannel ? ((t2 = new MessageChannel()).port1.onmessage = function(e4) {
                c(e4.data);
              }, function(e4) {
                t2.port2.postMessage(e4);
              }) : l && "onreadystatechange" in l.createElement("script") ? (s = l.documentElement, function(e4) {
                var t3 = l.createElement("script");
                t3.onreadystatechange = function() {
                  c(e4), t3.onreadystatechange = null, s.removeChild(t3), t3 = null;
                }, s.appendChild(t3);
              }) : function(e4) {
                setTimeout(c, 0, e4);
              }, e3.setImmediate = function(e4) {
                "function" != typeof e4 && (e4 = new Function("" + e4));
                for (var t3 = new Array(arguments.length - 1), r3 = 0; r3 < t3.length; r3++) t3[r3] = arguments[r3 + 1];
                var n2 = { callback: e4, args: t3 };
                return h[o] = n2, i(o), o++;
              }, e3.clearImmediate = f;
            }
            function f(e4) {
              delete h[e4];
            }
            function c(e4) {
              if (u) setTimeout(c, 0, e4);
              else {
                var t3 = h[e4];
                if (t3) {
                  u = true;
                  try {
                    !function(e5) {
                      var t4 = e5.callback, r3 = e5.args;
                      switch (r3.length) {
                        case 0:
                          t4();
                          break;
                        case 1:
                          t4(r3[0]);
                          break;
                        case 2:
                          t4(r3[0], r3[1]);
                          break;
                        case 3:
                          t4(r3[0], r3[1], r3[2]);
                          break;
                        default:
                          t4.apply(n, r3);
                      }
                    }(t3);
                  } finally {
                    f(e4), u = false;
                  }
                }
              }
            }
            function d(e4) {
              e4.source === r2 && "string" == typeof e4.data && 0 === e4.data.indexOf(a) && c(+e4.data.slice(a.length));
            }
          }("undefined" == typeof self ? void 0 === e2 ? this : e2 : self);
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}] }, {}, [10])(10);
    });
  }
});

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  ArtifactCard: () => ArtifactCard,
  DocHeaderBar: () => DocHeaderBar,
  IndexInspectorModal: () => IndexInspectorModal,
  NotesAndStatusBar: () => NotesAndStatusBar,
  PptWorkspace: () => PptWorkspace,
  RemoteDshClientBridge: () => RemoteDshClientBridge,
  RibbonToolbar: () => RibbonToolbar,
  SelectionBus: () => SelectionBus,
  SelectionChipBar: () => SelectionChipBar,
  SlideCanvas: () => SlideCanvas,
  SlideRenderer: () => SlideRenderer,
  SlideshowModal: () => SlideshowModal,
  TabStrip: () => TabStrip,
  ThumbnailRail: () => ThumbnailRail,
  apply: () => apply,
  defaultSelectionBus: () => defaultSelectionBus,
  inject: () => inject,
  isRealDshContext: () => isRealDshContext,
  name: () => name,
  parseDshFileResourceAddress: () => parseDshFileResourceAddress,
  renderArtifactCard: () => renderArtifactCard,
  renderPptWorkspace: () => renderPptWorkspace,
  renderSelectionChipBar: () => renderSelectionChipBar,
  resolveTabTitle: () => resolveTabTitle
});
module.exports = __toCommonJS(index_exports);
var import_react13 = __toESM(require("react"), 1);

// src/core/constants.ts
var SLIDE_CANVAS_WIDTH_PT = 960;
var SLIDE_CANVAS_HEIGHT_PT = 540;
var SLIDE_4_3_WIDTH_PT = 720;
var SLIDE_4_3_HEIGHT_PT = 540;
var PT_TO_PX_RATIO = 4 / 3;
var EMU_PER_PT = 12700;
var OOXML_WIDESCREEN_CX_EMU = 12192e3;
var OOXML_WIDESCREEN_CY_EMU = 6858e3;
var OOXML_STANDARD_4_3_CX_EMU = 9144e3;
var OOXML_STANDARD_4_3_CY_EMU = 6858e3;
var ASPECT_RATIO_16_9 = 2;
var ASPECT_RATIO_4_3 = 1;
var RIBBON_TABS = [
  "\u5F00\u59CB",
  "\u63D2\u5165",
  "\u7F8E\u5316",
  "\u5207\u6362",
  "\u52A8\u753B",
  "\u653E\u6620",
  "\u89C6\u56FE"
];
var DEFAULT_CANVAS_ZOOM_PERCENT = 39;
var SELECTION_EVENT_CHANGED = "docs:selectionChanged";
var SELECTION_EVENT_SEND = "docs:selectionSend";
var SELECTION_URI_SCHEME = "tdoc-selection://";
var SELECTION_MENTION_TYPE = "tencentDocsSelection";
var SELECTION_DEFAULT_SEQUENCE_EPOCH = "__legacy_epoch__";
var SELECTION_WAKEUP_MAX_RETRIES = 20;
var SELECTION_WAKEUP_RETRY_INTERVAL_MS = 100;
var SELECTION_SENT_DEDUP_CACHE_MAX = 100;
var ZORDER_BRING_TO_FRONT_OP = 0;
var ZORDER_SEND_TO_BACK_OP = 1;
var ZORDER_BRING_FORWARD_OP = 2;
var ZORDER_SEND_BACKWARD_OP = 3;
var FREE_MARQUEE_MIN_DRAG_PT = 6;
var SNAP_GUIDE_THRESHOLD_PT = 5;
var SLIDE_EXTENSION_REGEX = /\.(pptx|ppt|pps|pot|pptm|ppsx|ppsm|potx|potm)($|\?)/i;
var DEFAULT_FONT_FAMILY = "PingFang SC, Microsoft YaHei, Inter, Segoe UI, sans-serif";
var BUILTIN_THEMES = [
  {
    theme_id: "deep-ocean-tech",
    name: "\u6DF1\u6D77\u7B97\u529B\uFF08Deep Ocean Tech\uFF09",
    description: "\u6DF1\u6D77\u84DD\u5E95\u8272\u914D\u8367\u5149\u9752\u4E0E\u6570\u5B57\u7D2B\uFF0C\u9002\u5408\u7B97\u529B\u3001AI \u4E0E\u786C\u79D1\u6280\u53D1\u5E03\u4F1A\u6F14\u793A",
    background: "090D18",
    surface: "11182B",
    primary: "38E8D4",
    secondary: "846BFF",
    accent: "F59E0B",
    textPrimary: "F1F5F9",
    textSecondary: "94A3B8",
    border: "22304A",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "clean-daylight",
    name: "\u6781\u7B80\u767D\u663C\uFF08Clean Daylight\uFF09",
    description: "\u7EAF\u767D\u5E95\u8272\u4E0E\u79D1\u6280\u84DD\u5F3A\u8C03\u8272\uFF0C\u9002\u5408\u5B63\u5EA6\u590D\u76D8\u3001\u7BA1\u7406\u5C42\u6C47\u62A5\u4E0E\u4EA7\u54C1\u8BC4\u5BA1",
    background: "FFFFFF",
    surface: "F7F8FA",
    primary: "2563EB",
    secondary: "0EA5E9",
    accent: "10B981",
    textPrimary: "111827",
    textSecondary: "6B7280",
    border: "E5E7EB",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "midnight-slate",
    name: "\u6697\u591C\u77F3\u677F\uFF08Midnight Slate\uFF09",
    description: "\u6DF1\u7070\u84DD\u80CC\u666F\u914D\u5929\u84DD\u4E0E\u7425\u73C0\u91D1\uFF0C\u9002\u5408\u67B6\u6784\u8BC4\u5BA1\u4E0E\u6280\u672F\u8DEF\u7EBF\u6C47\u62A5",
    background: "0F172A",
    surface: "1E293B",
    primary: "38BDF8",
    secondary: "A78BFA",
    accent: "FBBF24",
    textPrimary: "F8FAFC",
    textSecondary: "94A3B8",
    border: "334155",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "warm-executive",
    name: "\u6696\u8C03\u9AD8\u7BA1\uFF08Warm Executive\uFF09",
    description: "\u8C61\u7259\u7C73\u767D\u5E95\u8272\u4E0E\u6DF1\u68D5\u91D1\u8C03\uFF0C\u9002\u5408\u6218\u7565\u89C4\u5212\u3001\u6295\u8D44\u8DEF\u6F14\u4E0E\u5E74\u5EA6\u62A5\u544A",
    background: "FAF8F5",
    surface: "F1ECE4",
    primary: "B45309",
    secondary: "1D4ED8",
    accent: "059669",
    textPrimary: "1C1917",
    textSecondary: "57534E",
    border: "E7E0D5",
    fontFamily: DEFAULT_FONT_FAMILY
  }
];
var BUILTIN_ANIM_TYPES = [
  { anim_type: "fadeIn", label: "\u6DE1\u5165", category: "entrance", subtypes: ["allAtOnce", "byParagraph"] },
  { anim_type: "flyIn", label: "\u98DE\u5165", category: "entrance", subtypes: ["fromBottom", "fromLeft", "fromRight"] },
  { anim_type: "zoomIn", label: "\u7F29\u653E\u8FDB\u5165", category: "entrance", subtypes: ["center", "slideCenter"] },
  { anim_type: "wipeIn", label: "\u64E6\u9664", category: "entrance", subtypes: ["fromLeft", "fromTop"] },
  { anim_type: "pulse", label: "\u8109\u51B2\u5F3A\u8C03", category: "emphasis", subtypes: ["soft", "strong"] },
  { anim_type: "growShrink", label: "\u653E\u5927/\u7F29\u5C0F", category: "emphasis", subtypes: ["110%", "90%"] },
  { anim_type: "fadeOut", label: "\u6DE1\u51FA", category: "exit", subtypes: ["allAtOnce"] },
  { anim_type: "flyOut", label: "\u98DE\u51FA", category: "exit", subtypes: ["toBottom", "toRight"] }
];
function pxToPt(px) {
  return px / PT_TO_PX_RATIO;
}
function ptToEmu(pt) {
  return Math.round(pt * EMU_PER_PT);
}
function emuToPt(emu) {
  return Math.round(emu / EMU_PER_PT * 100) / 100;
}
function normalizeColor(input, fallback = "000000") {
  if (!input) return fallback;
  const trimmed = String(input).trim();
  if (trimmed.toLowerCase() === "none" || trimmed.toLowerCase() === "transparent") {
    return "none";
  }
  const raw = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return raw.toUpperCase();
  }
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return raw.split("").map((ch) => ch + ch).join("").toUpperCase();
  }
  if (/^[0-9a-fA-F]{8}$/.test(raw)) {
    return raw.slice(0, 6).toUpperCase();
  }
  throw new Error(`Invalid hex color "${input}": expected 6-digit RRGGBB or "none"`);
}

// src/core/context-index.ts
function round4(n) {
  return Math.round(n * 1e4) / 1e4;
}
function round2(n) {
  return Math.round(n * 100) / 100;
}
function normalizeRectPt(rect) {
  const x = rect.w >= 0 ? rect.x : rect.x + rect.w;
  const y = rect.h >= 0 ? rect.y : rect.y + rect.h;
  const w = Math.abs(rect.w);
  const h = Math.abs(rect.h);
  return {
    x: round2(x),
    y: round2(y),
    w: round2(w),
    h: round2(h)
  };
}
function computeRectIntersection(a, b) {
  const ra = normalizeRectPt(a);
  const rb = normalizeRectPt(b);
  const x1 = Math.max(ra.x, rb.x);
  const y1 = Math.max(ra.y, rb.y);
  const x2 = Math.min(ra.x + ra.w, rb.x + rb.w);
  const y2 = Math.min(ra.y + ra.h, rb.y + rb.h);
  if (x2 <= x1 || y2 <= y1) return null;
  return {
    x: round2(x1),
    y: round2(y1),
    w: round2(x2 - x1),
    h: round2(y2 - y1)
  };
}
function computeOverlapRatio(elementBounds, queryRect) {
  const elRect = {
    x: elementBounds.x,
    y: elementBounds.y,
    w: Math.max(1, elementBounds.w),
    h: Math.max(1, elementBounds.h)
  };
  const inter = computeRectIntersection(elRect, queryRect);
  if (!inter) return 0;
  const elementArea = elRect.w * elRect.h;
  if (elementArea <= 0) return 0;
  const interArea = inter.w * inter.h;
  return Math.max(0, Math.min(1, round4(interArea / elementArea)));
}
function computeUnionBounds(boundsList) {
  if (boundsList.length === 0) {
    return { x: 0, y: 0, w: 0, h: 0 };
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const b of boundsList) {
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.w);
    maxY = Math.max(maxY, b.y + b.h);
  }
  return {
    x: round2(minX),
    y: round2(minY),
    w: round2(Math.max(0, maxX - minX)),
    h: round2(Math.max(0, maxY - minY))
  };
}
function buildTextPreview(el) {
  if (el.text?.content) {
    const clean = el.text.content.replace(/\s+/g, " ").trim();
    return clean.length > 120 ? `${clean.slice(0, 117)}...` : clean;
  }
  if (el.chart) {
    const title = el.chart.title ?? el.name ?? "\u56FE\u8868";
    const seriesSummary = el.chart.series.map((s) => s.name).join(" / ");
    return `${title} [${el.chart.chartType}: ${seriesSummary}]`;
  }
  if (el.table) {
    const header = el.table.cells[0]?.map((c) => c.text).filter(Boolean).join(" | ");
    return `\u8868\u683C ${el.table.rows}x${el.table.cols}${header ? `: ${header}` : ""}`;
  }
  if (el.name) return el.name;
  return void 0;
}
function buildIndexedElementHit(el, shapeIndex, overlapRatio = 1, tableCells) {
  const hit = {
    shape_id: el.shape_id,
    shape_index: shapeIndex,
    type: el.type,
    role: el.role,
    bounds_pt: { ...el.bounds },
    overlap_ratio: overlapRatio,
    text_preview: buildTextPreview(el),
    style_summary: {
      fill_color: el.fill?.color,
      border_color: el.border?.color,
      font_size: el.text?.fontSize,
      font_color: el.text?.fontColor
    }
  };
  if (el.table) {
    hit.table_cells = tableCells ?? {
      start_row: 0,
      start_col: 0,
      end_row: Math.max(0, el.table.rows - 1),
      end_col: Math.max(0, el.table.cols - 1)
    };
  }
  if (el.chart) {
    hit.chart_summary = {
      chart_type: el.chart.chartType,
      title: el.chart.title,
      series_names: el.chart.series.map((s) => s.name),
      categories: [...el.chart.categories]
    };
  }
  return hit;
}
function recommendToolsForHits(hits) {
  const tools = /* @__PURE__ */ new Set();
  if (hits.length === 0) {
    tools.add("slide_add_shape");
    tools.add("slide_add_text");
    tools.add("slide_add_chart");
    tools.add("slide_set_page_properties");
    return Array.from(tools);
  }
  for (const hit of hits) {
    if (hit.type === "chart") {
      tools.add("slide_get_chart_info");
      tools.add("slide_update_chart_data");
      tools.add("slide_change_chart_type");
      tools.add("slide_update_chart_series_style");
    } else if (hit.type === "table") {
      tools.add("slide_get_table_info");
      tools.add("slide_set_cell_text");
      tools.add("slide_set_cell_style");
      tools.add("slide_merge_table_cells");
    } else if (hit.type === "text") {
      tools.add("slide_set_text");
      tools.add("slide_set_text_property");
      tools.add("slide_set_shape_properties");
    } else {
      tools.add("slide_set_shape_properties");
      if (hit.text_preview) {
        tools.add("slide_set_text");
        tools.add("slide_set_text_property");
      }
    }
  }
  tools.add("slide_remove_shapes");
  return Array.from(tools);
}
function querySlideRegion(deckOrSlide, pageIndex, bboxPt, options) {
  const slide = "slides" in deckOrSlide ? deckOrSlide.slides[pageIndex] : deckOrSlide;
  if (!slide) {
    throw new RangeError(`page_index ${pageIndex} not found`);
  }
  const normalizedBox = normalizeRectPt(bboxPt);
  const minOverlap = options?.minOverlapRatio ?? 0.05;
  const exclude = new Set(options?.excludeRoles ?? []);
  const hits = [];
  slide.elements.forEach((el, idx) => {
    if (el.role && exclude.has(el.role)) return;
    const ratio = computeOverlapRatio(el.bounds, normalizedBox);
    if (ratio >= minOverlap) {
      hits.push(buildIndexedElementHit(el, idx, ratio));
    }
  });
  hits.sort((a, b) => {
    if (b.overlap_ratio !== a.overlap_ratio) {
      return b.overlap_ratio - a.overlap_ratio;
    }
    return a.shape_index - b.shape_index;
  });
  const selectionMode = options?.selectionMode ?? "free-marquee";
  const textSummary = hits.map((h) => h.text_preview).filter((t) => Boolean(t)).join(" | ") || `\u7B2C ${pageIndex + 1} \u9875\u6846\u9009\u533A\u57DF (${normalizedBox.w}\xD7${normalizedBox.h} pt)`;
  return {
    page_index: pageIndex,
    slide_id: slide.slide_id,
    bbox_pt: normalizedBox,
    selection_mode: selectionMode,
    elements: hits,
    recommended_tools: recommendToolsForHits(hits),
    text_summary: textSummary
  };
}
function buildSelectionPayload(deck, pageIndex, params) {
  const slide = deck.slides[pageIndex];
  if (!slide) {
    throw new RangeError(`page_index ${pageIndex} not found`);
  }
  const timestamp = params.timestamp ?? Date.now();
  let hits = [];
  let bboxPt;
  let selectionMode;
  if (params.selection_mode === "whole-slide") {
    hits = slide.elements.map(
      (el, idx) => buildIndexedElementHit(el, idx, 1, params.table_cells)
    );
    bboxPt = {
      x: 0,
      y: 0,
      w: deck.width_pt,
      h: deck.height_pt
    };
    selectionMode = "whole-slide";
  } else if (params.bbox_pt) {
    const query = querySlideRegion(slide, pageIndex, params.bbox_pt, {
      minOverlapRatio: params.minOverlapRatio ?? 0.05,
      selectionMode: params.selection_mode ?? "free-marquee"
    });
    hits = query.elements;
    bboxPt = query.bbox_pt;
    selectionMode = params.selection_mode ?? "free-marquee";
  } else {
    const indexSet = /* @__PURE__ */ new Set();
    if (params.shape_indices) {
      for (const idx of params.shape_indices) {
        if (idx >= 0 && idx < slide.elements.length) indexSet.add(idx);
      }
    }
    if (params.shape_ids) {
      for (const id of params.shape_ids) {
        const idx = slide.elements.findIndex((e) => e.shape_id === id);
        if (idx >= 0) indexSet.add(idx);
      }
    }
    const sortedIndices = Array.from(indexSet).sort((a, b) => a - b);
    hits = sortedIndices.map(
      (idx) => buildIndexedElementHit(slide.elements[idx], idx, 1, params.table_cells)
    );
    bboxPt = computeUnionBounds(hits.map((h) => h.bounds_pt));
    selectionMode = params.selection_mode ?? (hits.length > 1 ? "multi-element" : "element");
  }
  const shapeIds = hits.map((h) => h.shape_id);
  const shapeIndices = hits.map((h) => h.shape_index);
  const previewJoined = hits.map((h) => h.text_preview).filter((t) => Boolean(t)).slice(0, 4).join(" \xB7 ");
  const summaryText = selectionMode === "whole-slide" ? previewJoined ? `\u6574\u9875\u300C${slide.title}\u300D\uFF1A${previewJoined}` : `\u6574\u9875\u300C${slide.title}\u300D(P${pageIndex + 1})` : previewJoined || `${slide.title} (P${pageIndex + 1})`;
  const rangeId = params.rangeId ?? (selectionMode === "whole-slide" ? `sel_p${pageIndex}_whole_slide_${timestamp.toString(36)}` : `sel_p${pageIndex}_${shapeIds.slice(0, 2).join("_") || "region"}_${timestamp.toString(36)}`);
  const recommendedTools = selectionMode === "whole-slide" ? Array.from(
    /* @__PURE__ */ new Set([
      "slide_get_page_info",
      "slide_set_page_properties",
      "slide_update_page_with_jsx",
      "slide_set_notes_text",
      "slide_add_text",
      "slide_add_shape",
      ...recommendToolsForHits(hits)
    ])
  ) : recommendToolsForHits(hits);
  return {
    rangeId,
    text: summaryText,
    description: params.description ?? (selectionMode === "whole-slide" ? `\u7B2C ${pageIndex + 1} \u9875 \xB7 \u6574\u9875\uFF08${slide.title}\uFF0C\u5171 ${hits.length} \u4E2A\u5143\u7D20\uFF09` : `\u7B2C ${pageIndex + 1} \u9875 (${hits.length} \u4E2A\u5143\u7D20, ${selectionMode})`),
    timestamp,
    fileId: deck.file_id,
    title: selectionMode === "whole-slide" ? `${deck.file_name} \xB7 \u7B2C ${pageIndex + 1} \u9875\uFF08\u6574\u9875\uFF09` : `${deck.file_name} \xB7 P${pageIndex + 1}`,
    page_index: pageIndex,
    slide_id: slide.slide_id,
    selection_mode: selectionMode,
    shape_ids: shapeIds,
    shape_indices: shapeIndices,
    bbox_pt: bboxPt,
    elements: hits,
    recommended_tools: recommendedTools,
    aiPrompt: params.aiPrompt
  };
}
function buildWholeSlideSelectionPayload(deck, pageIndex, options) {
  return buildSelectionPayload(deck, pageIndex, {
    ...options,
    selection_mode: "whole-slide"
  });
}
function sanitizeDocumentSelectionForDraft(payload) {
  const clone = JSON.parse(JSON.stringify(payload));
  delete clone.aiPrompt;
  delete clone.sourceApi;
  return clone;
}
function toActiveDocumentSelection(event) {
  const sel = event.selection;
  const sanitized = sanitizeDocumentSelectionForDraft(sel);
  return {
    sessionId: event.sessionId,
    documentResourceUri: event.documentResourceUri,
    filePath: event.filePath,
    fileType: event.fileType,
    consumerSurface: event.consumerSurface,
    sequence: event.sequence,
    sequenceEpoch: event.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
    fileId: sel.fileId,
    rangeId: sel.rangeId,
    title: sel.title,
    selectionText: sel.text,
    description: sel.description,
    timestamp: sel.timestamp,
    aiPrompt: sel.aiPrompt,
    selectionPayload: sanitized
  };
}
function getDocumentSelectionBlockKey(input) {
  if ("_meta" in input) {
    const m = input._meta;
    return `${m.documentResourceUri}
${m.rangeId}
${m.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${m.sequence}`;
  }
  if ("selection" in input) {
    return `${input.documentResourceUri}
${input.selection.rangeId}
${input.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${input.sequence}`;
  }
  return `${input.documentResourceUri}
${input.rangeId}
${input.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${input.sequence}`;
}
function createDocumentSelectionContextBlock(input, options) {
  const active = "selection" in input ? toActiveDocumentSelection(input) : input;
  return {
    type: "resource_link",
    name: active.title || active.selectionText || "\u5E7B\u706F\u7247\u9009\u533A",
    uri: `${SELECTION_URI_SCHEME}${encodeURIComponent(active.rangeId)}`,
    title: active.title,
    _meta: {
      mentionType: SELECTION_MENTION_TYPE,
      type: "document-selection",
      displayAsPhrase: true,
      displayAsContext: false,
      documentResourceUri: active.documentResourceUri,
      filePath: active.filePath,
      fileType: active.fileType,
      fileId: active.fileId,
      rangeId: active.rangeId,
      sequence: active.sequence,
      sequenceEpoch: active.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
      selectionPayload: active.selectionPayload,
      ...active.aiPrompt ? { aiPrompt: active.aiPrompt } : {},
      ...options?.selectionPairId ? { selectionPairId: options.selectionPairId } : {},
      ...options?.selectionAutoPrompt !== void 0 ? { selectionAutoPrompt: options.selectionAutoPrompt } : {}
    }
  };
}
function isDocumentSelectionContextBlock(block) {
  if (!block || typeof block !== "object") return false;
  const obj = block;
  if (obj.type !== "resource_link") return false;
  const meta = obj._meta;
  return meta?.mentionType === SELECTION_MENTION_TYPE && typeof obj.uri === "string" && obj.uri.startsWith(SELECTION_URI_SCHEME);
}
function syncDocumentSelectionContextBlock(blocks, activeSelection, options) {
  const replaceDoc = options?.replaceExistingDocumentSelection ?? true;
  if (!activeSelection) {
    return blocks.filter((b) => !isDocumentSelectionContextBlock(b));
  }
  const nextBlock = createDocumentSelectionContextBlock(activeSelection, {
    selectionPairId: options?.selectionPairId,
    selectionAutoPrompt: options?.selectionAutoPrompt
  });
  const nextKey = getDocumentSelectionBlockKey(nextBlock);
  const filtered = blocks.filter((b) => {
    if (!isDocumentSelectionContextBlock(b)) return true;
    if (getDocumentSelectionBlockKey(b) === nextKey) return false;
    if (replaceDoc && b._meta.documentResourceUri === nextBlock._meta.documentResourceUri) {
      return false;
    }
    if (b._meta.rangeId === nextBlock._meta.rangeId) {
      return false;
    }
    return true;
  });
  return [...filtered, nextBlock];
}
function formatSelectionAnchor(timestamp) {
  return `@tdoc-selection#${timestamp}`;
}
function renderTencentDocsSelectionPrompt(blocksInput, userMessage) {
  const blocks = Array.isArray(blocksInput) ? blocksInput : [blocksInput];
  const validBlocks = blocks.filter(isDocumentSelectionContextBlock);
  if (validBlocks.length === 0) {
    return userMessage ?? "";
  }
  const anchors = [];
  const xmlSegments = [];
  for (const block of validBlocks) {
    const payload = sanitizeDocumentSelectionForDraft(
      block._meta.selectionPayload
    );
    anchors.push(formatSelectionAnchor(payload.timestamp));
    xmlSegments.push(
      [
        "<tencent_docs_selection>",
        `  <selection_payload format="json">${JSON.stringify(payload)}</selection_payload>`,
        "</tencent_docs_selection>"
      ].join("\n")
    );
  }
  const anchorLine = anchors.join(" ");
  const xmlBody = xmlSegments.join("\n");
  if (userMessage && userMessage.trim()) {
    const hasAnchor = userMessage.includes("@tdoc-selection#");
    const promptHeader = hasAnchor ? userMessage.trim() : `${anchorLine} ${userMessage.trim()}`;
    return `${promptHeader}

${xmlBody}`;
  }
  return `${anchorLine}
${xmlBody}`;
}
function formatSelectionReferenceText(payload, options) {
  const page = payload.page_index + 1;
  const fileName = options?.fileName || payload.title?.split("\xB7")[0]?.trim() || "\u6F14\u793A\u6587\u7A3F";
  const mode = payload.selection_mode;
  if (mode === "whole-slide") {
    const preview = (payload.elements || []).map((el) => el.text_preview).filter((t) => Boolean(t)).slice(0, 4).join(" \xB7 ");
    return preview ? `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF0C\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09\uFF1A${preview}` : `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF0C\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09`;
  }
  const modeLabel = selectionModeLabel(mode);
  const parts = (payload.elements || []).slice(0, 6).map((el, i) => {
    const preview = el.text_preview?.trim();
    const typeLabel = el.role || el.type || "\u5143\u7D20";
    return preview ? `${i + 1}. ${typeLabel}\u300C${preview}\u300D` : `${i + 1}. ${typeLabel}`;
  });
  const head = `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875 \xB7 ${modeLabel}\uFF08\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09`;
  return parts.length > 0 ? `${head}\uFF1A
${parts.join("\n")}` : head;
}
function selectionModeLabel(mode) {
  switch (mode) {
    case "free-marquee":
      return "\u6846\u9009\u533A\u57DF";
    case "multi-element":
      return "\u591A\u9009\u5143\u7D20";
    case "table-cells":
      return "\u8868\u683C\u9009\u533A";
    case "whole-slide":
      return "\u6574\u9875";
    default:
      return "\u5143\u7D20";
  }
}
function buildSelectionQuoteSummary(payload, options) {
  const page = payload.page_index + 1;
  const fileName = options?.fileName || payload.title?.split("\xB7")[0]?.trim() || "\u6F14\u793A\u6587\u7A3F";
  const body = formatSelectionReferenceText(payload, options);
  const modeLabel = selectionModeLabel(payload.selection_mode);
  if (payload.selection_mode === "whole-slide") {
    return {
      label: "PPT \u5F15\u7528",
      title: `${fileName} \xB7 \u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF09`,
      detail: `${payload.elements.length} \u4E2A\u5143\u7D20`,
      body
    };
  }
  const firstPreview = (payload.elements || []).map((el) => el.text_preview?.trim()).find(Boolean) || "";
  const pLabel = (payload.elements || [])[0]?.role || (payload.elements || [])[0]?.type || "";
  const detailParts = [`${payload.elements.length} \u4E2A\u5143\u7D20`];
  if (pLabel) detailParts.unshift(pLabel);
  if (firstPreview) detailParts.push(`\u300C${firstPreview.slice(0, 18)}\u300D`);
  return {
    label: "PPT \u5F15\u7528",
    title: `${fileName} \xB7 \u7B2C ${page} \u9875 \xB7 ${modeLabel}`,
    detail: detailParts.join(" \xB7 "),
    body
  };
}

// src/core/ooxml.ts
var import_jszip = __toESM(require_jszip_min(), 1);

// src/core/deck-engine.ts
var MAX_AI_EDIT_HISTORY = 30;
var DesignGateError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "DesignGateError";
  }
};
function cloneDeck(value) {
  return JSON.parse(JSON.stringify(value));
}
function generateId(prefix) {
  const rand = Math.random().toString(36).slice(2, 8);
  const ts = Date.now().toString(36).slice(-4);
  return `${prefix}_${ts}${rand}`;
}
function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}
function round22(n) {
  return Math.round(n * 100) / 100;
}
function createBlankSlide(slideId, title = "\u7A7A\u767D\u9875", bgColor = "FFFFFF") {
  return {
    slide_id: slideId ?? generateId("slide"),
    title,
    background: { color: normalizeColor(bgColor, "FFFFFF") },
    transition: { type: "none", durationMs: 350 },
    notes: "",
    elements: []
  };
}
function createEmptyDeck(params) {
  const aspect = params?.aspect_ratio ?? ASPECT_RATIO_16_9;
  const width_pt = aspect === ASPECT_RATIO_4_3 ? SLIDE_4_3_WIDTH_PT : SLIDE_CANVAS_WIDTH_PT;
  const height_pt = aspect === ASPECT_RATIO_4_3 ? SLIDE_4_3_HEIGHT_PT : SLIDE_CANVAS_HEIGHT_PT;
  const theme = BUILTIN_THEMES.find((t) => t.theme_id === params?.theme_id) ?? BUILTIN_THEMES[1];
  const fileName = params?.file_name ?? "\u65B0\u5EFA\u6F14\u793A\u6587\u7A3F.pptx";
  const fileId = params?.file_id ?? generateId("deck");
  const firstSlide = createBlankSlide("slide_1", params?.title ?? "\u6807\u9898\u9875", theme.background);
  firstSlide.elements.push(
    {
      shape_id: "s1_title",
      type: "text",
      name: "\u4E3B\u6807\u9898",
      role: "title",
      bounds: { x: 64, y: 170, w: width_pt - 128, h: 72 },
      zIndex: 0,
      text: {
        content: params?.title ?? "\u53CC\u51FB\u8F93\u5165\u6F14\u793A\u6587\u7A3F\u6807\u9898",
        fontName: theme.fontFamily,
        fontSize: 36,
        fontColor: theme.textPrimary,
        bold: true,
        align: "center",
        vAlign: "middle"
      }
    },
    {
      shape_id: "s1_subtitle",
      type: "text",
      name: "\u526F\u6807\u9898",
      role: "subtitle",
      bounds: { x: 120, y: 256, w: width_pt - 240, h: 40 },
      zIndex: 1,
      text: {
        content: "\u70B9\u51FB\u6DFB\u52A0\u526F\u6807\u9898\u6216\u4F7F\u7528\u81EA\u7531\u6846\u9009\u8BA9 AI \u534F\u52A9\u5B8C\u5584",
        fontName: theme.fontFamily,
        fontSize: 16,
        fontColor: theme.textSecondary,
        align: "center",
        vAlign: "middle"
      }
    }
  );
  return {
    file_id: fileId,
    file_name: fileName,
    file_path: params?.file_path ?? `/workspace/${fileName}`,
    aspect_ratio: aspect,
    width_pt,
    height_pt,
    theme_id: theme.theme_id,
    design_md: params?.design_md,
    version: 1,
    updated_at: Date.now(),
    slides: [firstSlide],
    sections: [],
    comments: [],
    ai_edits: []
  };
}
function parseJsxMarkup(markup) {
  const src = markup.trim();
  let pos = 0;
  function skipWs() {
    while (pos < src.length && /\s/.test(src[pos])) pos++;
  }
  function parseQuotedOrExpr() {
    skipWs();
    const ch = src[pos];
    if (ch === '"' || ch === "'") {
      const quote = ch;
      pos++;
      let out = "";
      while (pos < src.length && src[pos] !== quote) {
        if (src[pos] === "\\" && pos + 1 < src.length) {
          pos++;
        }
        out += src[pos++];
      }
      if (src[pos] === quote) pos++;
      return out;
    }
    if (ch === "{") {
      pos++;
      let depth = 1;
      const start = pos;
      let inStr = null;
      while (pos < src.length && depth > 0) {
        const c = src[pos];
        if (inStr) {
          if (c === "\\") pos++;
          else if (c === inStr) inStr = null;
        } else {
          if (c === '"' || c === "'") inStr = c;
          else if (c === "{") depth++;
          else if (c === "}") depth--;
        }
        pos++;
      }
      const raw = src.slice(start, pos - 1).trim();
      if (raw === "true") return true;
      if (raw === "false") return false;
      if (raw === "null") return null;
      if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
      try {
        return JSON.parse(raw);
      } catch {
        try {
          const normalized = raw.replace(/([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:/g, '$1"$2":').replace(/'/g, '"');
          return JSON.parse(normalized);
        } catch {
          return raw;
        }
      }
    }
    return true;
  }
  function parseNode() {
    skipWs();
    if (src[pos] !== "<") {
      throw new Error(`Expected '<' at position ${pos} in JSX markup`);
    }
    pos++;
    let tagName = "";
    while (pos < src.length && /[A-Za-z0-9_]/.test(src[pos])) {
      tagName += src[pos++];
    }
    const props = {};
    while (pos < src.length) {
      skipWs();
      if (src.slice(pos, pos + 2) === "/>") {
        pos += 2;
        return { tag: tagName, props, children: [] };
      }
      if (src[pos] === ">") {
        pos++;
        break;
      }
      let key = "";
      while (pos < src.length && /[A-Za-z0-9_-]/.test(src[pos])) {
        key += src[pos++];
      }
      if (!key) {
        pos++;
        continue;
      }
      skipWs();
      if (src[pos] === "=") {
        pos++;
        props[key] = parseQuotedOrExpr();
      } else {
        props[key] = true;
      }
    }
    const children = [];
    while (pos < src.length) {
      if (src.slice(pos, pos + 2) === "</") {
        pos += 2;
        while (pos < src.length && src[pos] !== ">") pos++;
        if (src[pos] === ">") pos++;
        break;
      }
      if (src[pos] === "<") {
        children.push(parseNode());
      } else {
        let txt = "";
        while (pos < src.length && src[pos] !== "<") {
          txt += src[pos++];
        }
        const trimmed = txt.trim();
        if (trimmed) children.push(trimmed);
      }
    }
    return { tag: tagName, props, children };
  }
  return parseNode();
}
function readNum(props, keys, fallback, convertPx = false) {
  if (!props) return fallback;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "number" && Number.isFinite(val)) {
      return convertPx ? round22(pxToPt(val)) : round22(val);
    }
  }
  return fallback;
}
function readStr(props, keys) {
  if (!props) return void 0;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "string") return val;
  }
  return void 0;
}
function readBool(props, keys, fallback) {
  if (!props) return fallback;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "boolean") return val;
  }
  return fallback;
}
function compileJsxPage(input, pageIndex, theme) {
  const root = typeof input === "string" ? parseJsxMarkup(input) : input;
  const activeTheme = theme ?? BUILTIN_THEMES[0];
  const rootProps = root.props ?? {};
  const convertPx = readStr(rootProps, ["unit"]) === "px";
  const slideBg = normalizeColor(
    readStr(rootProps, ["background", "bg", "bgColor"]) ?? activeTheme.background,
    activeTheme.background
  );
  const slideTitle = readStr(rootProps, ["title", "name"]) ?? `\u7B2C ${pageIndex + 1} \u9875`;
  const slideNotes = readStr(rootProps, ["notes"]) ?? "";
  const slideId = readStr(rootProps, ["slide_id", "id"]) ?? `slide_${pageIndex + 1}_${Date.now().toString(36).slice(-3)}`;
  const elements = [];
  const usedIds = /* @__PURE__ */ new Set();
  let seq = 0;
  function allocShapeId(explicitId, role, tag) {
    if (explicitId && !usedIds.has(explicitId)) {
      usedIds.add(explicitId);
      return explicitId;
    }
    const base = `s${pageIndex + 1}_${(role ?? tag).toLowerCase().replace(/[^a-z0-9_]/g, "_")}`;
    let candidate = `${base}_${++seq}`;
    while (usedIds.has(candidate)) {
      candidate = `${base}_${++seq}`;
    }
    usedIds.add(candidate);
    return candidate;
  }
  function collectText(node) {
    const p = node.props ?? {};
    const propText = readStr(p, ["content", "text"]);
    if (propText !== void 0) return propText;
    const parts = [];
    for (const c of node.children ?? []) {
      if (typeof c === "string") parts.push(c);
      else if (c.tag === "Text") parts.push(collectText(c));
    }
    return parts.join("\n");
  }
  function visit(node, offsetX, offsetY) {
    const p = node.props ?? {};
    const usePx = convertPx || readStr(p, ["unit"]) === "px";
    const x = round22(offsetX + readNum(p, ["x", "left"], 45, usePx));
    const y = round22(offsetY + readNum(p, ["y", "top"], 45, usePx));
    const w = round22(readNum(p, ["w", "width"], 240, usePx));
    const h = round22(readNum(p, ["h", "height"], 80, usePx));
    const role = readStr(p, ["role"]);
    const explicitId = readStr(p, ["shape_id", "id"]);
    const name2 = readStr(p, ["name"]);
    if (node.tag === "Slide") {
      for (const child of node.children ?? []) {
        if (typeof child !== "string") visit(child, 0, 0);
      }
      return;
    }
    if (node.tag === "Box") {
      const fillRaw = readStr(p, ["fill", "fillColor", "bg", "background"]);
      const borderRaw = readStr(p, ["border", "borderColor", "stroke"]);
      const shapeType = readStr(p, ["shapeType", "shape"]) ?? "roundRect";
      const cornerRadius = readNum(p, ["cornerRadius", "radius"], 8, usePx);
      const fillAlpha = readNum(p, ["fillAlpha", "alpha"], 0);
      const borderWidth = readNum(p, ["borderWidth", "strokeWidth"], 1);
      const boxText = readStr(p, ["text", "content"]);
      const el = {
        shape_id: allocShapeId(explicitId, role ?? "box", "box"),
        type: "shape",
        name: name2,
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        shapeType,
        cornerRadius,
        fill: fillRaw ? { color: normalizeColor(fillRaw), alpha: fillAlpha } : { color: activeTheme.surface, alpha: 0 },
        border: borderRaw ? { color: normalizeColor(borderRaw), width: borderWidth } : { color: activeTheme.border, width: 1 }
      };
      if (boxText) {
        el.text = {
          content: boxText,
          fontName: readStr(p, ["fontName"]) ?? activeTheme.fontFamily,
          fontSize: readNum(p, ["fontSize"], 13, usePx),
          fontColor: normalizeColor(
            readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
          ),
          bold: readBool(p, ["bold"], false),
          align: readStr(p, ["align"]) ?? "left",
          vAlign: readStr(p, ["vAlign"]) ?? "middle"
        };
      }
      elements.push(el);
      for (const child of node.children ?? []) {
        if (typeof child === "string") {
          if (!el.text) {
            el.text = {
              content: child,
              fontName: activeTheme.fontFamily,
              fontSize: readNum(p, ["fontSize"], 13, usePx),
              fontColor: normalizeColor(
                readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
              ),
              bold: readBool(p, ["bold"], false),
              align: readStr(p, ["align"]) ?? "left",
              vAlign: readStr(p, ["vAlign"]) ?? "middle"
            };
          }
        } else {
          const childRelative = readBool(child.props, ["relative"], false);
          visit(child, childRelative ? x : 0, childRelative ? y : 0);
        }
      }
      return;
    }
    if (node.tag === "Text") {
      const content = collectText(node);
      const fontColor = normalizeColor(
        readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
      );
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "text", "text"),
        type: "text",
        name: name2,
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        text: {
          content,
          fontName: readStr(p, ["fontName"]) ?? activeTheme.fontFamily,
          fontSize: readNum(p, ["fontSize"], 14, usePx),
          fontColor,
          bold: readBool(p, ["bold"], false),
          italic: readBool(p, ["italic"], false),
          underline: readBool(p, ["underline"], false),
          align: readStr(p, ["align"]) ?? "left",
          vAlign: readStr(p, ["vAlign"]) ?? "top",
          lineHeight: readNum(p, ["lineHeight"], 1.35)
        }
      });
      return;
    }
    if (node.tag === "Chart") {
      const categories = Array.isArray(p.categories) ? p.categories.map(String) : ["Q1", "Q2", "Q3", "Q4"];
      const seriesRaw = Array.isArray(p.series) ? p.series : [];
      const series = seriesRaw.map((s, idx) => {
        const obj = s;
        const palette = [
          activeTheme.primary,
          activeTheme.secondary,
          activeTheme.accent
        ];
        return {
          name: String(obj.name ?? `\u7CFB\u5217 ${idx + 1}`),
          values: Array.isArray(obj.values) ? obj.values.map((v) => Number(v) || 0) : [],
          color: normalizeColor(
            typeof obj.color === "string" ? obj.color : palette[idx % palette.length]
          )
        };
      });
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "chart", "chart"),
        type: "chart",
        name: name2 ?? readStr(p, ["title"]) ?? "\u56FE\u8868",
        role: role ?? "chart",
        bounds: { x, y, w, h },
        zIndex: elements.length,
        chart: {
          chartType: readStr(p, ["chartType", "type"]) ?? "bar",
          title: readStr(p, ["title"]),
          categories,
          series,
          showLegend: readBool(p, ["showLegend"], true),
          showGridlines: readBool(p, ["showGridlines"], true),
          showDataLabels: readBool(p, ["showDataLabels"], false),
          yAxisMax: typeof p.yAxisMax === "number" ? p.yAxisMax : void 0,
          yAxisStep: typeof p.yAxisStep === "number" ? p.yAxisStep : void 0,
          unit: readStr(p, ["unitLabel", "unit"])
        }
      });
      return;
    }
    if (node.tag === "Table") {
      const rowsData = Array.isArray(p.data) ? p.data : [["\u6307\u6807", "\u6570\u503C"], ["\u793A\u4F8B", "100%"]];
      const rows = rowsData.length;
      const cols = rows > 0 ? Math.max(...rowsData.map((r) => r.length)) : 1;
      const cells = rowsData.map(
        (row, rIdx) => Array.from({ length: cols }, (_, cIdx) => ({
          text: String(row[cIdx] ?? ""),
          bold: rIdx === 0,
          fontSize: rIdx === 0 ? 12 : 11,
          fontColor: rIdx === 0 ? activeTheme.textPrimary : activeTheme.textSecondary,
          bgColor: rIdx === 0 ? activeTheme.surface : void 0,
          align: cIdx === 0 ? "left" : "center",
          vAlign: "middle"
        }))
      );
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "table", "table"),
        type: "table",
        name: name2 ?? "\u8868\u683C",
        role: role ?? "table",
        bounds: { x, y, w, h },
        zIndex: elements.length,
        table: {
          rows,
          cols,
          cells,
          headerBg: normalizeColor(readStr(p, ["headerBg"]) ?? activeTheme.surface),
          borderColor: normalizeColor(
            readStr(p, ["borderColor"]) ?? activeTheme.border
          )
        }
      });
      return;
    }
    if (node.tag === "SVG") {
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "svg", "svg"),
        type: "svg",
        name: name2 ?? "\u77E2\u91CF\u56FE\u5F62",
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        svg: {
          viewBox: readStr(p, ["viewBox"]) ?? `0 0 ${w} ${h}`,
          markup: readStr(p, ["markup"]) ?? ""
        }
      });
      return;
    }
    if (node.tag === "Image") {
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "image", "image"),
        type: "image",
        name: name2 ?? "\u56FE\u7247",
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        image: {
          src: readStr(p, ["src"]) ?? "",
          alt: readStr(p, ["alt"]) ?? name2,
          objectFit: readStr(p, ["objectFit"]) ?? "contain"
        }
      });
      return;
    }
    if (node.tag === "Line") {
      const x1 = readNum(p, ["x1"], x, usePx);
      const y1 = readNum(p, ["y1"], y, usePx);
      const x2 = readNum(p, ["x2"], x + w, usePx);
      const y2 = readNum(p, ["y2"], y, usePx);
      const minX = Math.min(x1, x2);
      const minY = Math.min(y1, y2);
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "line", "line"),
        type: "line",
        name: name2,
        role: role ?? "decoration",
        bounds: {
          x: minX,
          y: minY,
          w: Math.max(1, Math.abs(x2 - x1)),
          h: Math.max(1, Math.abs(y2 - y1))
        },
        zIndex: elements.length,
        line: {
          x1,
          y1,
          x2,
          y2,
          lineType: readStr(p, ["lineType"]) ?? "line",
          color: normalizeColor(readStr(p, ["color"]) ?? activeTheme.primary),
          width: readNum(p, ["width", "strokeWidth"], 1.5),
          dash: readStr(p, ["dash"]) ?? "solid"
        }
      });
    }
  }
  visit(root, 0, 0);
  return {
    slide_id: slideId,
    title: slideTitle,
    background: { color: slideBg },
    transition: { type: "none", durationMs: 350 },
    notes: slideNotes,
    elements
  };
}
var DeckEngine = class {
  deck;
  options;
  undoStack = [];
  redoStack = [];
  transactionDepth = 0;
  transactionCaptured = false;
  constructor(initialDeck, options) {
    this.deck = initialDeck ? cloneDeck(initialDeck) : createEmptyDeck();
    this.options = {
      requireDesignMd: options?.requireDesignMd ?? false,
      maxHistory: options?.maxHistory ?? 100
    };
    this.reindexAllElements();
  }
  reindexSlide(slide) {
    slide.elements.forEach((el, idx) => {
      el.zIndex = idx;
    });
  }
  reindexAllElements() {
    for (const slide of this.deck.slides) {
      this.reindexSlide(slide);
    }
  }
  deckContentSignature(deck) {
    return JSON.stringify({
      file_name: deck.file_name,
      file_path: deck.file_path,
      aspect_ratio: deck.aspect_ratio,
      width_pt: deck.width_pt,
      height_pt: deck.height_pt,
      theme_id: deck.theme_id,
      design_md: deck.design_md,
      slides: deck.slides,
      sections: deck.sections,
      comments: deck.comments
    });
  }
  pushUndoSnapshot(label = "\u4FEE\u6539\u5E7B\u706F\u7247", pageIndex) {
    if (this.transactionDepth > 0) {
      if (this.transactionCaptured) return;
      this.transactionCaptured = true;
    }
    this.undoStack.push({
      id: generateId("hist"),
      label,
      page_index: pageIndex,
      timestamp: Date.now(),
      snapshot: JSON.stringify(this.deck)
    });
    if (this.undoStack.length > this.options.maxHistory) {
      this.undoStack.shift();
    }
    this.redoStack = [];
  }
  /**
   * Groups multiple DeckEngine mutations into a single atomic manual undo entry
   * with a human-readable label and page_index. No-op mutations do not push an entry.
   */
  runTransaction(label, fn, meta) {
    const isOuter = this.transactionDepth === 0;
    const beforeSig = isOuter ? this.deckContentSignature(this.deck) : "";
    const beforeSnapshot = isOuter ? JSON.stringify(this.deck) : "";
    const prevRedoStack = isOuter ? this.redoStack : null;
    this.transactionDepth += 1;
    if (isOuter) {
      this.transactionCaptured = true;
    }
    try {
      const result = fn();
      if (isOuter) {
        const afterSig = this.deckContentSignature(this.deck);
        if (afterSig !== beforeSig) {
          this.undoStack.push({
            id: generateId("hist"),
            label,
            page_index: meta?.page_index,
            timestamp: Date.now(),
            snapshot: beforeSnapshot
          });
          if (this.undoStack.length > this.options.maxHistory) {
            this.undoStack.shift();
          }
          this.redoStack = [];
        } else if (prevRedoStack) {
          this.redoStack = prevRedoStack;
        }
      }
      return result;
    } catch (err) {
      if (isOuter) {
        this.deck = JSON.parse(beforeSnapshot);
        this.reindexAllElements();
        if (prevRedoStack) this.redoStack = prevRedoStack;
      }
      throw err;
    } finally {
      this.transactionDepth -= 1;
      if (this.transactionDepth === 0) {
        this.transactionCaptured = false;
      }
    }
  }
  bumpVersion() {
    this.deck.version += 1;
    this.deck.updated_at = Date.now();
  }
  assertPageIndex(pageIndex) {
    if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex >= this.deck.slides.length) {
      throw new RangeError(
        `page_index ${pageIndex} out of bounds (0..${this.deck.slides.length - 1})`
      );
    }
    return this.deck.slides[pageIndex];
  }
  assertShapeIndex(slide, shapeIndex) {
    if (!Number.isInteger(shapeIndex) || shapeIndex < 0 || shapeIndex >= slide.elements.length) {
      throw new RangeError(
        `shape_index ${shapeIndex} out of bounds (0..${slide.elements.length - 1})`
      );
    }
    return slide.elements[shapeIndex];
  }
  assertDesignGate(bypass) {
    if (this.options.requireDesignMd && !bypass) {
      if (!this.deck.design_md || !this.deck.design_md.trim()) {
        throw new DesignGateError(
          "DESIGN.md contract is required before generating slides. Call slide_set_design first or pass bypassDesignGate."
        );
      }
    }
  }
  getDeck() {
    return cloneDeck(this.deck);
  }
  getDeckRef() {
    return this.deck;
  }
  loadDeck(deck, options) {
    if (options?.resetHistory) {
      this.resetToBaseline(deck);
      return;
    }
    this.pushUndoSnapshot();
    this.deck = cloneDeck(deck);
    this.reindexAllElements();
  }
  /**
   * Replaces the deck and establishes it as a fresh Manual Undo Baseline,
   * clearing manual undo/redo stacks without touching AI edit history.
   */
  resetToBaseline(deck) {
    this.deck = cloneDeck(deck);
    this.undoStack = [];
    this.redoStack = [];
    this.reindexAllElements();
  }
  setRequireDesignMd(require2) {
    this.options.requireDesignMd = require2;
  }
  getRequireDesignMd() {
    return this.options.requireDesignMd;
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  getManualHistory() {
    return {
      undo: [...this.undoStack].reverse().map(({ id, label, page_index, timestamp }) => ({
        id,
        label,
        page_index,
        timestamp
      })),
      redo: [...this.redoStack].reverse().map(({ id, label, page_index, timestamp }) => ({
        id,
        label,
        page_index,
        timestamp
      }))
    };
  }
  renameDeck(newName, newPath) {
    const trimmed = newName.trim();
    if (!trimmed) return this.getDeck();
    const targetPath = newPath !== void 0 ? newPath : this.deck.file_path;
    if (trimmed === this.deck.file_name && targetPath === this.deck.file_path) {
      return this.getDeck();
    }
    this.pushUndoSnapshot("\u91CD\u547D\u540D\u6587\u6863");
    this.deck.file_name = trimmed;
    this.deck.file_path = targetPath;
    this.bumpVersion();
    return this.getDeck();
  }
  undoWithMeta() {
    const prev = this.undoStack.pop();
    if (!prev) return { deck: this.getDeck(), entry: null };
    this.redoStack.push({
      id: prev.id,
      label: prev.label,
      page_index: prev.page_index,
      timestamp: prev.timestamp,
      snapshot: JSON.stringify(this.deck)
    });
    this.deck = JSON.parse(prev.snapshot);
    this.reindexAllElements();
    return {
      deck: this.getDeck(),
      entry: {
        id: prev.id,
        label: prev.label,
        page_index: prev.page_index,
        timestamp: prev.timestamp
      }
    };
  }
  redoWithMeta() {
    const next = this.redoStack.pop();
    if (!next) return { deck: this.getDeck(), entry: null };
    this.undoStack.push({
      id: next.id,
      label: next.label,
      page_index: next.page_index,
      timestamp: next.timestamp,
      snapshot: JSON.stringify(this.deck)
    });
    this.deck = JSON.parse(next.snapshot);
    this.reindexAllElements();
    return {
      deck: this.getDeck(),
      entry: {
        id: next.id,
        label: next.label,
        page_index: next.page_index,
        timestamp: next.timestamp
      }
    };
  }
  undoSteps(steps) {
    const n = Math.max(0, Math.min(Math.floor(steps), this.undoStack.length));
    let lastEntry = null;
    for (let i = 0; i < n; i++) {
      lastEntry = this.undoWithMeta().entry;
    }
    return { deck: this.getDeck(), count: n, lastEntry };
  }
  redoSteps(steps) {
    const n = Math.max(0, Math.min(Math.floor(steps), this.redoStack.length));
    let lastEntry = null;
    for (let i = 0; i < n; i++) {
      lastEntry = this.redoWithMeta().entry;
    }
    return { deck: this.getDeck(), count: n, lastEntry };
  }
  undo() {
    return this.undoWithMeta().deck;
  }
  redo() {
    return this.redoWithMeta().deck;
  }
  setDesign(designMd) {
    this.pushUndoSnapshot();
    this.deck.design_md = designMd;
    this.bumpVersion();
    return this.getDeck();
  }
  getInfo() {
    return {
      file_id: this.deck.file_id,
      file_name: this.deck.file_name,
      file_path: this.deck.file_path,
      aspect_ratio: this.deck.aspect_ratio,
      width_pt: this.deck.width_pt,
      height_pt: this.deck.height_pt,
      theme_id: this.deck.theme_id,
      has_design_md: Boolean(this.deck.design_md && this.deck.design_md.trim()),
      version: this.deck.version,
      slide_count: this.deck.slides.length,
      slides: this.deck.slides.map((s, idx) => ({
        page_index: idx,
        slide_id: s.slide_id,
        title: s.title,
        element_count: s.elements.length
      }))
    };
  }
  getPageInfo(pageIndex) {
    const slide = this.assertPageIndex(pageIndex);
    return {
      page_index: pageIndex,
      slide_id: slide.slide_id,
      title: slide.title,
      background: cloneDeck(slide.background),
      transition: slide.transition ? cloneDeck(slide.transition) : void 0,
      notes: slide.notes,
      elements: slide.elements.map((el, idx) => ({
        ...cloneDeck(el),
        shape_index: idx
      }))
    };
  }
  addSlide(params) {
    this.assertDesignGate(params?.bypassDesignGate);
    this.pushUndoSnapshot();
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === this.deck.theme_id) ?? BUILTIN_THEMES[0];
    const insertAt = params?.insert_index !== void 0 ? clamp(params.insert_index, 0, this.deck.slides.length) : this.deck.slides.length;
    const slide = createBlankSlide(
      void 0,
      params?.title ?? `\u7B2C ${insertAt + 1} \u9875`,
      params?.background_color ?? theme.background
    );
    if (params?.notes) slide.notes = params.notes;
    this.deck.slides.splice(insertAt, 0, slide);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(slide) };
  }
  addPageWithJsx(params) {
    this.assertDesignGate(params.bypassDesignGate);
    this.pushUndoSnapshot();
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === this.deck.theme_id) ?? BUILTIN_THEMES[0];
    const insertAt = params.insert_index !== void 0 ? clamp(params.insert_index, 0, this.deck.slides.length) : this.deck.slides.length;
    const compiled = compileJsxPage(params.jsx, insertAt, theme);
    this.reindexSlide(compiled);
    this.deck.slides.splice(insertAt, 0, compiled);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(compiled) };
  }
  duplicateSlide(pageIndex) {
    const src = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const copy = cloneDeck(src);
    copy.slide_id = generateId("slide");
    copy.title = `${src.title} (\u526F\u672C)`;
    copy.elements = copy.elements.map((el, idx) => ({
      ...el,
      shape_id: `${el.shape_id}_copy_${idx}_${Date.now().toString(36).slice(-3)}`
    }));
    const insertAt = pageIndex + 1;
    this.deck.slides.splice(insertAt, 0, copy);
    this.reindexSlide(copy);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(copy) };
  }
  removeSlide(pageIndex) {
    if (this.deck.slides.length <= 1) {
      throw new Error("Cannot remove the last remaining slide");
    }
    const target = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    this.deck.slides.splice(pageIndex, 1);
    this.bumpVersion();
    return {
      removed_slide_id: target.slide_id,
      slide_count: this.deck.slides.length
    };
  }
  moveSlide(fromIndex, toIndex) {
    this.assertPageIndex(fromIndex);
    const dest = clamp(toIndex, 0, this.deck.slides.length - 1);
    if (fromIndex === dest) return this.getDeck();
    this.pushUndoSnapshot();
    const [moved] = this.deck.slides.splice(fromIndex, 1);
    this.deck.slides.splice(dest, 0, moved);
    this.bumpVersion();
    return this.getDeck();
  }
  setPageProperties(pageIndex, props) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    if (props.title !== void 0) slide.title = props.title;
    if (props.background_color !== void 0) {
      slide.background.color = normalizeColor(props.background_color);
    }
    if (props.background_gradient !== void 0) {
      slide.background.gradient = props.background_gradient;
    }
    if (props.transition_type !== void 0) {
      slide.transition = {
        type: props.transition_type,
        durationMs: props.transition_duration_ms ?? slide.transition?.durationMs ?? 350
      };
    } else if (props.transition_duration_ms !== void 0 && slide.transition) {
      slide.transition.durationMs = props.transition_duration_ms;
    }
    this.bumpVersion();
    return cloneDeck(slide);
  }
  setSlideSize(aspectRatio) {
    this.pushUndoSnapshot();
    this.deck.aspect_ratio = aspectRatio;
    this.deck.width_pt = aspectRatio === ASPECT_RATIO_4_3 ? SLIDE_4_3_WIDTH_PT : SLIDE_CANVAS_WIDTH_PT;
    this.deck.height_pt = aspectRatio === ASPECT_RATIO_4_3 ? SLIDE_4_3_HEIGHT_PT : SLIDE_CANVAS_HEIGHT_PT;
    this.bumpVersion();
    return this.getDeck();
  }
  getShapeInfo(pageIndex, shapeIndex, shapeId) {
    const slide = this.assertPageIndex(pageIndex);
    let idx = shapeIndex;
    if (idx === void 0 && shapeId) {
      idx = slide.elements.findIndex((e) => e.shape_id === shapeId);
    }
    if (idx === void 0 || idx < 0) {
      throw new Error(`Shape not found on page ${pageIndex}`);
    }
    const el = this.assertShapeIndex(slide, idx);
    return { ...cloneDeck(el), shape_index: idx };
  }
  nextShapeId(slide, pageIndex, prefix) {
    const existing = new Set(slide.elements.map((e) => e.shape_id));
    let i = slide.elements.length + 1;
    let candidate = `s${pageIndex + 1}_${prefix}_${i}`;
    while (existing.has(candidate)) {
      i++;
      candidate = `s${pageIndex + 1}_${prefix}_${i}`;
    }
    return candidate;
  }
  addShape(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const fillColor = spec.fill_color ? normalizeColor(spec.fill_color) : void 0;
    const borderColor = spec.border_color ? normalizeColor(spec.border_color) : void 0;
    const hasFill = fillColor !== void 0 && fillColor !== "none";
    const hasBorder = borderColor !== void 0 && borderColor !== "none";
    if (!hasFill && !hasBorder) {
      throw new Error(
        'slide_add_shape requires at least one of fill_color or border_color (cannot both be omitted or "none")'
      );
    }
    this.pushUndoSnapshot();
    const shapeId = spec.shape_id ?? this.nextShapeId(slide, pageIndex, spec.role ?? "shape");
    const el = {
      shape_id: shapeId,
      type: "shape",
      name: spec.name,
      role: spec.role,
      bounds: {
        x: round22(spec.x),
        y: round22(spec.y),
        w: Math.max(1, round22(spec.w)),
        h: Math.max(1, round22(spec.h))
      },
      rotation: spec.rotation,
      zIndex: slide.elements.length,
      shapeType: spec.shape_type ?? "rect",
      cornerRadius: spec.corner_radius,
      fill: fillColor ? { color: fillColor, alpha: spec.fill_alpha ?? 0 } : void 0,
      border: borderColor ? {
        color: borderColor,
        width: spec.border_width ?? 1,
        dash: spec.border_dash ?? "solid"
      } : void 0
    };
    if (spec.text !== void 0) {
      el.text = {
        content: spec.text,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: spec.font_size ?? 13,
        fontColor: normalizeColor(spec.font_color, "F1F5F9"),
        bold: spec.bold ?? false,
        align: spec.align ?? "center",
        vAlign: "middle"
      };
    }
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  addShapes(pageIndex, specs) {
    this.assertPageIndex(pageIndex);
    if (!specs.length) return [];
    const results = [];
    for (const s of specs) {
      results.push(this.addShape(pageIndex, s));
    }
    return results;
  }
  addLineShape(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const minX = Math.min(spec.x1, spec.x2);
    const minY = Math.min(spec.y1, spec.y2);
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "line"),
      type: "line",
      name: spec.name ?? "\u8FDE\u63A5\u7EBF",
      role: "decoration",
      bounds: {
        x: round22(minX),
        y: round22(minY),
        w: Math.max(1, round22(Math.abs(spec.x2 - spec.x1))),
        h: Math.max(1, round22(Math.abs(spec.y2 - spec.y1)))
      },
      zIndex: slide.elements.length,
      line: {
        x1: round22(spec.x1),
        y1: round22(spec.y1),
        x2: round22(spec.x2),
        y2: round22(spec.y2),
        lineType: spec.line_type ?? "line",
        color: normalizeColor(spec.color, "38E8D4"),
        width: spec.width ?? 1.5,
        dash: spec.dash ?? "solid"
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  setShapeProperties(pageIndex, params) {
    const slide = this.assertPageIndex(pageIndex);
    const resolveIndices = () => {
      if (params.shape_indices && params.shape_indices.length > 0) {
        return params.shape_indices;
      }
      if (params.shape_ids && params.shape_ids.length > 0) {
        return params.shape_ids.map((id) => {
          const idx = slide.elements.findIndex((e) => e.shape_id === id);
          if (idx < 0) throw new Error(`shape_id "${id}" not found on page ${pageIndex}`);
          return idx;
        });
      }
      if (params.shape_index !== void 0) return [params.shape_index];
      if (params.shape_id) {
        const idx = slide.elements.findIndex((e) => e.shape_id === params.shape_id);
        if (idx < 0) {
          throw new Error(`shape_id "${params.shape_id}" not found on page ${pageIndex}`);
        }
        return [idx];
      }
      throw new Error("Must provide shape_index, shape_id, shape_indices, or shape_ids");
    };
    const indices = resolveIndices();
    for (const idx of indices) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const applyPatch = (el, patch) => {
      if (typeof patch.x === "number") el.bounds.x = round22(patch.x);
      if (typeof patch.y === "number") el.bounds.y = round22(patch.y);
      if (typeof patch.w === "number") el.bounds.w = Math.max(1, round22(patch.w));
      if (typeof patch.h === "number") el.bounds.h = Math.max(1, round22(patch.h));
      if (typeof patch.rotation === "number") el.rotation = patch.rotation;
      if (typeof patch.corner_radius === "number") el.cornerRadius = patch.corner_radius;
      if (typeof patch.name === "string") el.name = patch.name;
      if (typeof patch.fill_color === "string") {
        const c = normalizeColor(patch.fill_color);
        if (c === "none") {
          el.fill = void 0;
        } else {
          el.fill = {
            color: c,
            alpha: typeof patch.fill_alpha === "number" ? patch.fill_alpha : el.fill?.alpha ?? 0
          };
        }
      } else if (typeof patch.fill_alpha === "number" && el.fill) {
        el.fill.alpha = patch.fill_alpha;
      }
      if (typeof patch.border_color === "string") {
        const bc = normalizeColor(patch.border_color);
        if (bc === "none") {
          el.border = void 0;
        } else {
          el.border = {
            color: bc,
            width: typeof patch.border_width === "number" ? patch.border_width : el.border?.width ?? 1,
            dash: patch.border_dash ?? el.border?.dash ?? "solid"
          };
        }
      } else {
        if (typeof patch.border_width === "number" && el.border) {
          el.border.width = patch.border_width;
        }
        if (typeof patch.border_dash === "string" && el.border) {
          el.border.dash = patch.border_dash;
        }
      }
      if (el.type === "line" && el.line) {
        if (typeof patch.fill_color === "string" && patch.fill_color !== "none") {
          el.line.color = normalizeColor(patch.fill_color);
        }
        if (typeof patch.border_color === "string" && patch.border_color !== "none") {
          el.line.color = normalizeColor(patch.border_color);
        }
        if (typeof patch.border_width === "number") {
          el.line.width = patch.border_width;
        }
      }
    };
    if (params.updates && params.updates.length > 0) {
      if (params.updates.length !== indices.length) {
        throw new Error(
          `Batch updates length (${params.updates.length}) must match target shape count (${indices.length})`
        );
      }
      indices.forEach((idx, i) => {
        applyPatch(slide.elements[idx], params.updates[i]);
      });
    } else {
      const sharedPatch = {
        x: params.x,
        y: params.y,
        w: params.w,
        h: params.h,
        rotation: params.rotation,
        fill_color: params.fill_color,
        fill_alpha: params.fill_alpha,
        border_color: params.border_color,
        border_width: params.border_width,
        border_dash: params.border_dash,
        corner_radius: params.corner_radius,
        name: params.name
      };
      for (const idx of indices) {
        applyPatch(slide.elements[idx], sharedPatch);
      }
    }
    this.bumpVersion();
    return {
      updated_indices: indices,
      elements: indices.map((i) => cloneDeck(slide.elements[i]))
    };
  }
  removeShapes(pageIndex, shapeIndices) {
    const slide = this.assertPageIndex(pageIndex);
    const uniqueSorted = [...new Set(shapeIndices)].sort((a, b) => b - a);
    for (const idx of uniqueSorted) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const removedIds = [];
    for (const idx of uniqueSorted) {
      const [removed] = slide.elements.splice(idx, 1);
      if (removed) removedIds.push(removed.shape_id);
    }
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      removed_ids: removedIds.reverse(),
      remaining_count: slide.elements.length
    };
  }
  reorderShape(pageIndex, shapeIndex, op) {
    const slide = this.assertPageIndex(pageIndex);
    this.assertShapeIndex(slide, shapeIndex);
    const len = slide.elements.length;
    let newIndex = shapeIndex;
    if (op === ZORDER_BRING_TO_FRONT_OP) newIndex = len - 1;
    else if (op === ZORDER_SEND_TO_BACK_OP) newIndex = 0;
    else if (op === ZORDER_BRING_FORWARD_OP) newIndex = Math.min(len - 1, shapeIndex + 1);
    else if (op === ZORDER_SEND_BACKWARD_OP) newIndex = Math.max(0, shapeIndex - 1);
    else throw new Error(`Invalid z-order op ${op}; expected 0, 1, 2, or 3`);
    if (newIndex !== shapeIndex) {
      this.pushUndoSnapshot();
      const [item] = slide.elements.splice(shapeIndex, 1);
      slide.elements.splice(newIndex, 0, item);
      this.reindexSlide(slide);
      this.bumpVersion();
    }
    return { old_index: shapeIndex, new_index: newIndex };
  }
  groupShapes(pageIndex, shapeIndices) {
    const slide = this.assertPageIndex(pageIndex);
    if (shapeIndices.length < 2) {
      throw new Error("At least 2 shapes are required to form a group");
    }
    for (const idx of shapeIndices) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const groupId = generateId("grp");
    for (const idx of shapeIndices) {
      slide.elements[idx].groupId = groupId;
    }
    this.bumpVersion();
    return { group_id: groupId };
  }
  ungroupShapes(pageIndex, groupId) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    let count = 0;
    for (const el of slide.elements) {
      if (el.groupId === groupId) {
        delete el.groupId;
        count++;
      }
    }
    if (count > 0) this.bumpVersion();
    return { ungrouped_count: count };
  }
  getText(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    return el.text ? cloneDeck(el.text) : null;
  }
  addText(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, spec.role ?? "text"),
      type: "text",
      name: spec.name,
      role: spec.role ?? "body",
      bounds: {
        x: round22(spec.x),
        y: round22(spec.y),
        w: Math.max(10, round22(spec.w)),
        h: Math.max(10, round22(spec.h))
      },
      zIndex: slide.elements.length,
      text: {
        content: spec.content,
        fontName: spec.font_name ?? DEFAULT_FONT_FAMILY,
        fontSize: spec.font_size ?? 14,
        fontColor: normalizeColor(spec.font_color, "F1F5F9"),
        bold: spec.bold ?? false,
        italic: spec.italic ?? false,
        underline: spec.underline ?? false,
        align: spec.align ?? "left",
        vAlign: spec.v_align ?? "top",
        lineHeight: spec.line_height ?? 1.35
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  setText(pageIndex, shapeIndex, content) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (el.text && el.text.content === content) {
      return cloneDeck(el);
    }
    this.pushUndoSnapshot("\u4FEE\u6539\u6587\u672C\u5185\u5BB9", pageIndex);
    if (!el.text) {
      el.text = {
        content,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 14,
        fontColor: "F1F5F9",
        align: "left",
        vAlign: "middle"
      };
    } else {
      el.text.content = content;
    }
    this.bumpVersion();
    return cloneDeck(el);
  }
  appendText(pageIndex, shapeIndex, extra) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    this.pushUndoSnapshot();
    if (!el.text) {
      el.text = {
        content: extra,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 14,
        fontColor: "F1F5F9",
        align: "left",
        vAlign: "middle"
      };
    } else {
      el.text.content = el.text.content ? `${el.text.content}
${extra}` : extra;
    }
    this.bumpVersion();
    return cloneDeck(el);
  }
  setTextProperty(pageIndex, shapeIndex, props) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.text) {
      throw new Error(`Element at shape_index ${shapeIndex} has no text container`);
    }
    this.pushUndoSnapshot();
    if (props.font_name !== void 0) el.text.fontName = props.font_name;
    if (props.font_size !== void 0) {
      el.text.fontSize = Math.max(6, Math.min(200, props.font_size));
    }
    if (props.font_color !== void 0) {
      el.text.fontColor = normalizeColor(props.font_color);
    }
    if (props.bold !== void 0) el.text.bold = props.bold;
    if (props.italic !== void 0) el.text.italic = props.italic;
    if (props.underline !== void 0) el.text.underline = props.underline;
    if (props.align !== void 0) el.text.align = props.align;
    if (props.v_align !== void 0) el.text.vAlign = props.v_align;
    if (props.line_height !== void 0) el.text.lineHeight = props.line_height;
    this.bumpVersion();
    return cloneDeck(el);
  }
  findText(query, pageIndex) {
    if (!query) return [];
    const results = [];
    const start = pageIndex !== void 0 ? pageIndex : 0;
    const end = pageIndex !== void 0 ? pageIndex + 1 : this.deck.slides.length;
    for (let p = start; p < end; p++) {
      const slide = this.assertPageIndex(p);
      slide.elements.forEach((el, sIdx) => {
        if (el.text && el.text.content.includes(query)) {
          results.push({
            page_index: p,
            shape_index: sIdx,
            shape_id: el.shape_id,
            matched_text: el.text.content
          });
        }
        if (el.table) {
          for (const row of el.table.cells) {
            for (const cell of row) {
              if (cell.text.includes(query)) {
                results.push({
                  page_index: p,
                  shape_index: sIdx,
                  shape_id: el.shape_id,
                  matched_text: cell.text
                });
              }
            }
          }
        }
      });
    }
    return results;
  }
  findReplaceText(find, replace, pageIndex) {
    if (!find) return { replacements: 0 };
    this.pushUndoSnapshot();
    let count = 0;
    const start = pageIndex !== void 0 ? pageIndex : 0;
    const end = pageIndex !== void 0 ? pageIndex + 1 : this.deck.slides.length;
    for (let p = start; p < end; p++) {
      const slide = this.assertPageIndex(p);
      for (const el of slide.elements) {
        if (el.text && el.text.content.includes(find)) {
          const parts = el.text.content.split(find);
          count += parts.length - 1;
          el.text.content = parts.join(replace);
        }
        if (el.table) {
          for (const row of el.table.cells) {
            for (const cell of row) {
              if (cell.text.includes(find)) {
                const parts = cell.text.split(find);
                count += parts.length - 1;
                cell.text = parts.join(replace);
              }
            }
          }
        }
      }
    }
    if (count > 0) this.bumpVersion();
    else this.undoStack.pop();
    return { replacements: count };
  }
  addTable(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const data = spec.data;
    const rows = data ? data.length : Math.max(1, spec.rows ?? 3);
    const cols = data ? Math.max(1, ...data.map((r) => r.length)) : Math.max(1, spec.cols ?? 3);
    const headerBg = normalizeColor(spec.header_bg, "1A243D");
    const zebraBg = spec.zebra_bg ? normalizeColor(spec.zebra_bg) : void 0;
    const borderColor = normalizeColor(spec.border_color, "22304A");
    this.pushUndoSnapshot();
    const cells = Array.from(
      { length: rows },
      (_, r) => Array.from({ length: cols }, (_2, c) => ({
        text: data?.[r]?.[c] ?? "",
        bold: r === 0,
        fontSize: r === 0 ? 12 : 11,
        fontColor: r === 0 ? "F1F5F9" : "CBD5E1",
        bgColor: r === 0 ? headerBg : r % 2 === 1 ? zebraBg : void 0,
        align: c === 0 ? "left" : "center",
        vAlign: "middle"
      }))
    );
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "table"),
      type: "table",
      name: spec.name ?? "\u6570\u636E\u8868",
      role: "table",
      bounds: {
        x: round22(spec.x),
        y: round22(spec.y),
        w: Math.max(40, round22(spec.w)),
        h: Math.max(30, round22(spec.h))
      },
      zIndex: slide.elements.length,
      table: {
        rows,
        cols,
        cells,
        headerBg,
        zebraBg,
        borderColor
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  getTableInfo(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    return cloneDeck(el.table);
  }
  assertTableCell(table, row, col) {
    if (!Number.isInteger(row) || row < 0 || row >= table.rows || !Number.isInteger(col) || col < 0 || col >= table.cols) {
      throw new RangeError(
        `Table cell (${row}, ${col}) out of bounds (0..${table.rows - 1}, 0..${table.cols - 1})`
      );
    }
    return table.cells[row][col];
  }
  setCellText(pageIndex, shapeIndex, row, col, text) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    const cell = this.assertTableCell(el.table, row, col);
    this.pushUndoSnapshot();
    cell.text = text;
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  setCellStyle(pageIndex, shapeIndex, row, col, style) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    const cell = this.assertTableCell(el.table, row, col);
    this.pushUndoSnapshot();
    if (style.bg_color !== void 0) {
      const bg = normalizeColor(style.bg_color);
      cell.bgColor = bg === "none" ? void 0 : bg;
    }
    if (style.font_color !== void 0) {
      cell.fontColor = normalizeColor(style.font_color);
    }
    if (style.font_size !== void 0) cell.fontSize = style.font_size;
    if (style.bold !== void 0) cell.bold = style.bold;
    if (style.italic !== void 0) cell.italic = style.italic;
    if (style.align !== void 0) cell.align = style.align;
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  mergeTableCells(pageIndex, shapeIndex, startRow, startCol, endRow, endCol) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    this.assertTableCell(el.table, startRow, startCol);
    this.assertTableCell(el.table, endRow, endCol);
    const r0 = Math.min(startRow, endRow);
    const r1 = Math.max(startRow, endRow);
    const c0 = Math.min(startCol, endCol);
    const c1 = Math.max(startCol, endCol);
    this.pushUndoSnapshot();
    const anchor = el.table.cells[r0][c0];
    anchor.rowSpan = r1 - r0 + 1;
    anchor.colSpan = c1 - c0 + 1;
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        if (r === r0 && c === c0) continue;
        el.table.cells[r][c].mergedInto = { row: r0, col: c0 };
      }
    }
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  addChart(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const palette = ["38E8D4", "846BFF", "F59E0B", "38BDF8"];
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "chart"),
      type: "chart",
      name: spec.name ?? spec.title ?? "\u7EDF\u8BA1\u56FE\u8868",
      role: "chart",
      bounds: {
        x: round22(spec.x),
        y: round22(spec.y),
        w: Math.max(80, round22(spec.w)),
        h: Math.max(60, round22(spec.h))
      },
      zIndex: slide.elements.length,
      chart: {
        chartType: spec.chart_type,
        title: spec.title,
        categories: [...spec.categories],
        series: spec.series.map((s, idx) => ({
          name: s.name,
          values: [...s.values],
          color: normalizeColor(s.color, palette[idx % palette.length])
        })),
        showLegend: spec.show_legend ?? true,
        showGridlines: spec.show_gridlines ?? true,
        showDataLabels: spec.show_data_labels ?? false,
        yAxisMax: spec.y_axis_max,
        yAxisStep: spec.y_axis_step,
        unit: spec.unit
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  getChartInfo(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    return cloneDeck(el.chart);
  }
  updateChartData(pageIndex, shapeIndex, data) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    this.pushUndoSnapshot();
    if (data.title !== void 0) el.chart.title = data.title;
    if (data.categories !== void 0) el.chart.categories = [...data.categories];
    if (data.series !== void 0) {
      el.chart.series = data.series.map((s, idx) => ({
        name: s.name,
        values: [...s.values],
        color: s.color ? normalizeColor(s.color) : el.chart?.series[idx]?.color ?? "38E8D4"
      }));
    }
    if (data.unit !== void 0) el.chart.unit = data.unit;
    if (data.y_axis_max !== void 0) el.chart.yAxisMax = data.y_axis_max;
    if (data.y_axis_step !== void 0) el.chart.yAxisStep = data.y_axis_step;
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  changeChartType(pageIndex, shapeIndex, chartType) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    this.pushUndoSnapshot();
    el.chart.chartType = chartType;
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  updateChartSeriesStyle(pageIndex, shapeIndex, seriesIndex, style) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    if (!Number.isInteger(seriesIndex) || seriesIndex < 0 || seriesIndex >= el.chart.series.length) {
      throw new RangeError(`series_index ${seriesIndex} out of bounds`);
    }
    this.pushUndoSnapshot();
    const target = el.chart.series[seriesIndex];
    if (style.name !== void 0) target.name = style.name;
    if (style.color !== void 0) target.color = normalizeColor(style.color);
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  listAnimTypes() {
    return BUILTIN_ANIM_TYPES;
  }
  addAnim(pageIndex, shapeIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    const meta = BUILTIN_ANIM_TYPES.find((a) => a.anim_type === spec.anim_type);
    this.pushUndoSnapshot();
    const anim = {
      anim_id: generateId("anim"),
      anim_type: spec.anim_type,
      anim_subtype: spec.anim_subtype ?? meta?.subtypes[0],
      category: spec.category ?? meta?.category ?? "entrance",
      trigger: spec.trigger ?? "onClick",
      durationMs: spec.duration_ms ?? 500,
      delayMs: spec.delay_ms ?? 0
    };
    if (!el.animations) el.animations = [];
    el.animations.push(anim);
    this.bumpVersion();
    return cloneDeck(anim);
  }
  removeAnim(pageIndex, shapeIndex, animId) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.animations || el.animations.length === 0) {
      return { removed_count: 0 };
    }
    this.pushUndoSnapshot();
    const before = el.animations.length;
    if (animId) {
      el.animations = el.animations.filter((a) => a.anim_id !== animId);
    } else {
      el.animations = [];
    }
    const removed = before - el.animations.length;
    if (removed > 0) this.bumpVersion();
    else this.undoStack.pop();
    return { removed_count: removed };
  }
  listBuiltinThemes() {
    return cloneDeck(BUILTIN_THEMES);
  }
  setTheme(themeId, applyToExistingSlides = true) {
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === themeId);
    if (!theme) {
      throw new Error(`Unknown theme_id "${themeId}"`);
    }
    this.pushUndoSnapshot();
    this.deck.theme_id = theme.theme_id;
    if (applyToExistingSlides) {
      for (const slide of this.deck.slides) {
        slide.background.color = theme.background;
        for (const el of slide.elements) {
          if (el.role === "title" && el.text) {
            el.text.fontColor = theme.textPrimary;
          } else if (el.role === "subtitle" && el.text) {
            el.text.fontColor = theme.textSecondary;
          }
        }
      }
    }
    this.bumpVersion();
    return this.getDeck();
  }
  getNotesText(pageIndex) {
    return this.assertPageIndex(pageIndex).notes;
  }
  setNotesText(pageIndex, notes) {
    const slide = this.assertPageIndex(pageIndex);
    if (slide.notes === notes) {
      return cloneDeck(slide);
    }
    this.pushUndoSnapshot("\u7F16\u8F91\u6F14\u8BB2\u8005\u5907\u6CE8", pageIndex);
    slide.notes = notes;
    this.bumpVersion();
    return cloneDeck(slide);
  }
  /**
   * Executes a mutating callback as a tracked AI Edit, recording a full pre-edit snapshot
   * so slide_undo_ai_edit can revert cleanly.
   */
  runTrackedAiEdit(toolName, summary, fn, meta) {
    const beforeSnapshot = JSON.stringify({
      aspect_ratio: this.deck.aspect_ratio,
      width_pt: this.deck.width_pt,
      height_pt: this.deck.height_pt,
      theme_id: this.deck.theme_id,
      design_md: this.deck.design_md,
      slides: this.deck.slides,
      sections: this.deck.sections,
      comments: this.deck.comments
    });
    const result = fn();
    const edit = {
      edit_id: generateId("aiedit"),
      version: this.deck.version,
      timestamp: Date.now(),
      tool_name: toolName,
      summary,
      page_index: meta?.page_index,
      shape_ids: meta?.shape_ids,
      selection_range_id: meta?.selection_range_id,
      before_snapshot: beforeSnapshot,
      reverted: false
    };
    this.deck.ai_edits.push(edit);
    if (this.deck.ai_edits.length > MAX_AI_EDIT_HISTORY) {
      this.deck.ai_edits.splice(0, this.deck.ai_edits.length - MAX_AI_EDIT_HISTORY);
    }
    this.undoStack = [];
    this.redoStack = [];
    return { result, edit: cloneDeck(edit) };
  }
  listRecentAiEdits(limit = 20) {
    const items = this.deck.ai_edits.slice(-Math.max(1, limit)).reverse().map((e) => ({
      edit_id: e.edit_id,
      version: e.version,
      timestamp: e.timestamp,
      tool_name: e.tool_name,
      summary: e.summary,
      page_index: e.page_index,
      shape_ids: e.shape_ids ? [...e.shape_ids] : void 0,
      selection_range_id: e.selection_range_id,
      before_snapshot: e.before_snapshot,
      reverted: Boolean(e.reverted)
    }));
    return items;
  }
  undoAiEdit(editId) {
    const targetIdx = editId ? this.deck.ai_edits.findIndex((e) => e.edit_id === editId && !e.reverted) : (() => {
      for (let i = this.deck.ai_edits.length - 1; i >= 0; i--) {
        if (!this.deck.ai_edits[i].reverted) return i;
      }
      return -1;
    })();
    if (targetIdx < 0) {
      throw new Error(
        editId ? `No active AI edit found with edit_id "${editId}"` : "No AI edits available to undo"
      );
    }
    const target = this.deck.ai_edits[targetIdx];
    const restored = JSON.parse(target.before_snapshot);
    this.deck.aspect_ratio = restored.aspect_ratio;
    this.deck.width_pt = restored.width_pt;
    this.deck.height_pt = restored.height_pt;
    this.deck.theme_id = restored.theme_id;
    this.deck.design_md = restored.design_md;
    this.deck.slides = restored.slides;
    this.deck.sections = restored.sections;
    this.deck.comments = restored.comments;
    target.reverted = true;
    for (let i = targetIdx + 1; i < this.deck.ai_edits.length; i++) {
      this.deck.ai_edits[i].reverted = true;
    }
    this.reindexAllElements();
    this.bumpVersion();
    this.undoStack = [];
    this.redoStack = [];
    return {
      reverted_edit: cloneDeck(target),
      deck: this.getDeck()
    };
  }
};

// src/core/ooxml.ts
function escapeXml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function unescapeXml(str) {
  return String(str).replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
}
var RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`;
var THEME_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="DSH Studio Theme">
  <a:themeElements>
    <a:clrScheme name="DSH">
      <a:dk1><a:srgbClr val="090D18"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="11182B"/></a:dk2>
      <a:lt2><a:srgbClr val="F1F5F9"/></a:lt2>
      <a:accent1><a:srgbClr val="38E8D4"/></a:accent1>
      <a:accent2><a:srgbClr val="846BFF"/></a:accent2>
      <a:accent3><a:srgbClr val="F59E0B"/></a:accent3>
      <a:accent4><a:srgbClr val="38BDF8"/></a:accent4>
      <a:accent5><a:srgbClr val="10B981"/></a:accent5>
      <a:accent6><a:srgbClr val="EC4899"/></a:accent6>
      <a:hlink><a:srgbClr val="38E8D4"/></a:hlink>
      <a:folHlink><a:srgbClr val="846BFF"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="DSH">
      <a:majorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Microsoft YaHei"/></a:majorFont>
      <a:minorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Microsoft YaHei"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="DSH">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`;
var SLIDE_MASTER_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`;
var SLIDE_MASTER_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`;
var SLIDE_LAYOUT_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
</p:sldLayout>`;
var SLIDE_LAYOUT_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`;
function mapShapeKindToPrst(kind) {
  switch (kind) {
    case "roundRect":
      return "roundRect";
    case "ellipse":
      return "ellipse";
    case "triangle":
      return "triangle";
    case "rightArrow":
      return "rightArrow";
    case "leftArrow":
      return "leftArrow";
    case "diamond":
      return "diamond";
    default:
      return "rect";
  }
}
function buildTextBodyXml(el) {
  const txt = el.text;
  if (!txt) {
    return `<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>`;
  }
  const algn = txt.align === "center" ? "ctr" : txt.align === "right" ? "r" : "l";
  const anchor = txt.vAlign === "middle" ? "ctr" : txt.vAlign === "bottom" ? "b" : "t";
  const sz = Math.round((txt.fontSize || 14) * 100);
  const color = normalizeColor(txt.fontColor, "F1F5F9");
  const fontColorXml = color === "none" ? "" : `<a:solidFill><a:srgbClr val="${color}"/></a:solidFill>`;
  const bAttr = txt.bold ? ' b="1"' : "";
  const iAttr = txt.italic ? ' i="1"' : "";
  const uAttr = txt.underline ? ' u="sng"' : "";
  const paragraphs = (txt.content || "").split(/\r?\n/);
  const pXml = paragraphs.map(
    (line) => `<a:p><a:pPr algn="${algn}"/><a:r><a:rPr lang="zh-CN" sz="${sz}"${bAttr}${iAttr}${uAttr} dirty="0">${fontColorXml}</a:rPr><a:t>${escapeXml(line)}</a:t></a:r></a:p>`
  ).join("");
  return `<p:txBody><a:bodyPr wrap="square" anchor="${anchor}"/><a:lstStyle/>${pXml}</p:txBody>`;
}
function buildChartGroupXml(el, allocId) {
  const chart = el.chart;
  const bx = el.bounds.x;
  const by = el.bounds.y;
  const bw = el.bounds.w;
  const bh = el.bounds.h;
  const xEmu = ptToEmu(bx);
  const yEmu = ptToEmu(by);
  const cxEmu = Math.max(12700, ptToEmu(bw));
  const cyEmu = Math.max(12700, ptToEmu(bh));
  const children = [];
  const pushRect = (name2, x, y, w, h, fillHex, borderHex, prst = "rect") => {
    const id = allocId();
    const ln = borderHex ? `<a:ln w="9525"><a:solidFill><a:srgbClr val="${normalizeColor(borderHex)}"/></a:solidFill></a:ln>` : "";
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name2)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="${ptToEmu(x)}" y="${ptToEmu(y)}"/><a:ext cx="${Math.max(12700, ptToEmu(w))}" cy="${Math.max(12700, ptToEmu(h))}"/></a:xfrm>
        <a:prstGeom prst="${prst}"><a:avLst/></a:prstGeom>
        <a:solidFill><a:srgbClr val="${normalizeColor(fillHex)}"/></a:solidFill>
        ${ln}
      </p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>
    </p:sp>`);
  };
  const pushLabel = (name2, x, y, w, h, text, fontSize, colorHex, align = "ctr", bold = false) => {
    const id = allocId();
    const sz = Math.round(fontSize * 100);
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name2)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="${ptToEmu(x)}" y="${ptToEmu(y)}"/><a:ext cx="${Math.max(12700, ptToEmu(w))}" cy="${Math.max(12700, ptToEmu(h))}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        <a:noFill/>
      </p:spPr>
      <p:txBody>
        <a:bodyPr wrap="square" anchor="ctr" lIns="0" tIns="0" rIns="0" bIns="0"/>
        <a:lstStyle/>
        <a:p><a:pPr algn="${align}"/><a:r><a:rPr lang="zh-CN" sz="${sz}"${bold ? ' b="1"' : ""} dirty="0"><a:solidFill><a:srgbClr val="${normalizeColor(colorHex)}"/></a:solidFill></a:rPr><a:t>${escapeXml(text)}</a:t></a:r></a:p>
      </p:txBody>
    </p:sp>`);
  };
  pushRect(
    `${el.shape_id}_bg`,
    bx,
    by,
    bw,
    bh,
    el.fill?.color && el.fill.color !== "none" ? el.fill.color : "11182B",
    el.border?.color && el.border.color !== "none" ? el.border.color : "253759",
    "roundRect"
  );
  if (chart.title) {
    pushLabel(`${el.shape_id}_title`, bx + 16, by + 12, bw - 32, 24, chart.title, 13, "F8FAFC", "l", true);
  }
  const defaultColors = ["38E8D4", "846BFF", "F59E0B", "10B981", "38BDF8"];
  const series = chart.series ?? [];
  const categories = chart.categories ?? [];
  let legendX = bx + 16;
  const legendY = by + (chart.title ? 40 : 14);
  series.forEach((s, si) => {
    const color = s.color || defaultColors[si % defaultColors.length];
    pushRect(`${el.shape_id}_lg_sw_${si}`, legendX, legendY + 4, 10, 10, color);
    const lblW = Math.min(140, Math.max(54, s.name.length * 11 + 14));
    pushLabel(`${el.shape_id}_lg_tx_${si}`, legendX + 14, legendY, lblW, 18, s.name, 10, "CBD5E1", "l");
    legendX += lblW + 22;
  });
  const plotX = bx + 28;
  const plotY = legendY + 26;
  const plotW = Math.max(80, bw - 56);
  const plotH = Math.max(60, bh - (plotY - by) - 42);
  const maxVal = Math.max(
    1,
    chart.yAxisMax ?? 0,
    ...series.flatMap((s) => s.values.map((v) => Number.isFinite(v) ? v : 0))
  );
  for (let g = 0; g <= 3; g++) {
    const gy = plotY + plotH * g / 3;
    pushRect(`${el.shape_id}_grid_${g}`, plotX, gy, plotW, g === 3 ? 1.2 : 0.6, g === 3 ? "334155" : "1E293B");
  }
  const catCount = Math.max(1, categories.length);
  const serCount = Math.max(1, series.length);
  const groupW = plotW / catCount;
  const barGap = 4;
  const barW = Math.max(8, Math.min(34, (groupW * 0.68 - barGap * (serCount - 1)) / serCount));
  const totalBarsW = barW * serCount + barGap * (serCount - 1);
  categories.forEach((cat, ci) => {
    const groupStartX = plotX + ci * groupW + (groupW - totalBarsW) / 2;
    series.forEach((s, si) => {
      const val = Number(s.values[ci] ?? 0);
      const ratio = Math.max(0.03, Math.min(1, val / maxVal));
      const barH = Math.max(4, plotH * ratio);
      const xBar = groupStartX + si * (barW + barGap);
      const yBar = plotY + plotH - barH;
      const color = s.color || defaultColors[si % defaultColors.length];
      pushRect(`${el.shape_id}_bar_${ci}_${si}`, xBar, yBar, barW, barH, color);
      pushLabel(
        `${el.shape_id}_val_${ci}_${si}`,
        xBar - 6,
        Math.max(plotY - 14, yBar - 16),
        barW + 12,
        14,
        `${val}${chart.unit ?? ""}`,
        9,
        "E2E8F0",
        "ctr",
        true
      );
    });
    pushLabel(
      `${el.shape_id}_cat_${ci}`,
      plotX + ci * groupW,
      plotY + plotH + 6,
      groupW,
      24,
      cat,
      10,
      "CBD5E1",
      "ctr"
    );
  });
  const grpId = allocId();
  return `<p:grpSp>
    <p:nvGrpSpPr>
      <p:cNvPr id="${grpId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvGrpSpPr/>
      <p:nvPr/>
    </p:nvGrpSpPr>
    <p:grpSpPr>
      <a:xfrm>
        <a:off x="${xEmu}" y="${yEmu}"/>
        <a:ext cx="${cxEmu}" cy="${cyEmu}"/>
        <a:chOff x="${xEmu}" y="${yEmu}"/>
        <a:chExt cx="${cxEmu}" cy="${cyEmu}"/>
      </a:xfrm>
    </p:grpSpPr>
    ${children.join("\n")}
  </p:grpSp>`;
}
function buildShapeXml(el, allocId) {
  if (el.type === "chart" && el.chart) {
    return buildChartGroupXml(el, allocId);
  }
  const numericId = allocId();
  const x = ptToEmu(el.bounds.x);
  const y = ptToEmu(el.bounds.y);
  const cx = Math.max(12700, ptToEmu(el.bounds.w));
  const cy = Math.max(12700, ptToEmu(el.bounds.h));
  const isTextOnly = el.type === "text";
  const prst = mapShapeKindToPrst(el.shapeType);
  const rotAttr = el.rotation ? ` rot="${Math.round(el.rotation * 6e4)}"` : "";
  let fillXml = "<a:noFill/>";
  if (el.fill && el.fill.color !== "none") {
    const color = normalizeColor(el.fill.color);
    const alphaAttr = el.fill.alpha && el.fill.alpha > 0 ? `<a:alpha val="${Math.round((100 - el.fill.alpha) * 1e3)}"/>` : "";
    fillXml = `<a:solidFill><a:srgbClr val="${color}">${alphaAttr}</a:srgbClr></a:solidFill>`;
  }
  let lnXml = "";
  if (el.type === "line" && el.line) {
    const lc = normalizeColor(el.line.color, "38E8D4");
    const lw = ptToEmu(el.line.width || 1.5);
    lnXml = `<a:ln w="${lw}"><a:solidFill><a:srgbClr val="${lc}"/></a:solidFill></a:ln>`;
  } else if (el.border && el.border.color !== "none") {
    const bc = normalizeColor(el.border.color);
    const bw = ptToEmu(el.border.width ?? 1);
    lnXml = `<a:ln w="${bw}"><a:solidFill><a:srgbClr val="${bc}"/></a:solidFill></a:ln>`;
  }
  if (el.type === "table" && el.table) {
    return buildTableGraphicFrameXml(el, numericId);
  }
  return `<p:sp>
    <p:nvSpPr>
      <p:cNvPr id="${numericId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvSpPr${isTextOnly ? ' txBox="1"' : ""}/>
      <p:nvPr/>
    </p:nvSpPr>
    <p:spPr>
      <a:xfrm${rotAttr}><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
      <a:prstGeom prst="${prst}"><a:avLst/></a:prstGeom>
      ${fillXml}
      ${lnXml}
    </p:spPr>
    ${buildTextBodyXml(el)}
  </p:sp>`;
}
function buildTableGraphicFrameXml(el, numericId) {
  const table = el.table;
  const x = ptToEmu(el.bounds.x);
  const y = ptToEmu(el.bounds.y);
  const cx = Math.max(12700, ptToEmu(el.bounds.w));
  const cy = Math.max(12700, ptToEmu(el.bounds.h));
  const colW = Math.round(cx / Math.max(1, table.cols));
  const rowH = Math.round(cy / Math.max(1, table.rows));
  const gridCols = Array.from(
    { length: table.cols },
    () => `<a:gridCol w="${colW}"/>`
  ).join("");
  const rowsXml = table.cells.map((row) => {
    const cellsXml = row.map((cell) => {
      const fill = cell.bgColor ? `<a:solidFill><a:srgbClr val="${normalizeColor(cell.bgColor)}"/></a:solidFill>` : "<a:noFill/>";
      const sz = Math.round((cell.fontSize ?? 11) * 100);
      const fc = normalizeColor(cell.fontColor, "F1F5F9");
      const bAttr = cell.bold ? ' b="1"' : "";
      return `<a:tc>
            <a:txBody>
              <a:bodyPr/>
              <a:lstStyle/>
              <a:p><a:r><a:rPr lang="zh-CN" sz="${sz}"${bAttr}><a:solidFill><a:srgbClr val="${fc}"/></a:solidFill></a:rPr><a:t>${escapeXml(cell.text)}</a:t></a:r></a:p>
            </a:txBody>
            <a:tcPr>${fill}</a:tcPr>
          </a:tc>`;
    }).join("");
    return `<a:tr h="${rowH}">${cellsXml}</a:tr>`;
  }).join("");
  return `<p:graphicFrame>
    <p:nvGraphicFramePr>
      <p:cNvPr id="${numericId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr>
      <p:nvPr/>
    </p:nvGraphicFramePr>
    <p:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></p:xfrm>
    <a:graphic>
      <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table">
        <a:tbl>
          <a:tblPr firstRow="1" bandRow="1"/>
          <a:tblGrid>${gridCols}</a:tblGrid>
          ${rowsXml}
        </a:tbl>
      </a:graphicData>
    </a:graphic>
  </p:graphicFrame>`;
}
function buildSlideXml(slide) {
  const bgHex = normalizeColor(slide.background?.color, "FFFFFF");
  const bgXml = bgHex === "none" ? "" : `<p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bgHex}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`;
  let nextId = 2;
  const allocId = () => nextId++;
  const shapesXml = slide.elements.map((el) => buildShapeXml(el, allocId)).join("\n");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld name="${escapeXml(slide.title)}">
    ${bgXml}
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapesXml}
    </p:spTree>
  </p:cSld>
</p:sld>`;
}
function buildNotesSlideXml(notes) {
  const paragraphs = (notes || "").split(/\r?\n/);
  const pXml = paragraphs.map(
    (line) => `<a:p><a:r><a:rPr lang="zh-CN"/><a:t>${escapeXml(line)}</a:t></a:r></a:p>`
  ).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:notes xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="Notes Placeholder"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr>
        <p:spPr/>
        <p:txBody><a:bodyPr/><a:lstStyle/>${pXml}</p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
</p:notes>`;
}
async function exportDeckToPptxBuffer(deck) {
  const zip = new import_jszip.default();
  const cx = deck.aspect_ratio === ASPECT_RATIO_4_3 ? OOXML_STANDARD_4_3_CX_EMU : OOXML_WIDESCREEN_CX_EMU;
  const cy = deck.aspect_ratio === ASPECT_RATIO_4_3 ? OOXML_STANDARD_4_3_CY_EMU : OOXML_WIDESCREEN_CY_EMU;
  const szType = deck.aspect_ratio === ASPECT_RATIO_4_3 ? "screen4x3" : "screen16x9";
  const slideCount = deck.slides.length;
  const slideOverrides = deck.slides.map(
    (_, i) => `  <Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/notesSlides/notesSlide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>`
  ).join("\n");
  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="json" ContentType="application/json"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
${slideOverrides}
</Types>`;
  const sldIdLst = deck.slides.map(
    (_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`
  ).join("");
  const presentationXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  <p:sldIdLst>${sldIdLst}</p:sldIdLst>
  <p:sldSz cx="${cx}" cy="${cy}" type="${szType}"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`;
  const slideRelsEntries = deck.slides.map(
    (_, i) => `  <Relationship Id="rId${i + 3}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`
  ).join("\n");
  const presentationRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
${slideRelsEntries}
</Relationships>`;
  zip.file("[Content_Types].xml", contentTypesXml);
  zip.file("_rels/.rels", RELS_XML);
  zip.file("ppt/presentation.xml", presentationXml);
  zip.file("ppt/_rels/presentation.xml.rels", presentationRelsXml);
  zip.file("ppt/theme/theme1.xml", THEME_XML);
  zip.file("ppt/slideMasters/slideMaster1.xml", SLIDE_MASTER_XML);
  zip.file("ppt/slideMasters/_rels/slideMaster1.xml.rels", SLIDE_MASTER_RELS_XML);
  zip.file("ppt/slideLayouts/slideLayout1.xml", SLIDE_LAYOUT_XML);
  zip.file("ppt/slideLayouts/_rels/slideLayout1.xml.rels", SLIDE_LAYOUT_RELS_XML);
  for (let i = 0; i < slideCount; i++) {
    const slide = deck.slides[i];
    const num = i + 1;
    zip.file(`ppt/slides/slide${num}.xml`, buildSlideXml(slide));
    zip.file(
      `ppt/slides/_rels/slide${num}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide${num}.xml"/>
</Relationships>`
    );
    zip.file(`ppt/notesSlides/notesSlide${num}.xml`, buildNotesSlideXml(slide.notes));
    zip.file(
      `ppt/notesSlides/_rels/notesSlide${num}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide${num}.xml"/>
</Relationships>`
    );
  }
  const sidecarDeck = cloneDeck(deck);
  sidecarDeck.ai_edits = [];
  zip.file("ppt/dshStudio/index.json", JSON.stringify(sidecarDeck, null, 2));
  return zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 6 }
  });
}
function extractAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}="([^"]*)"`, "i");
  const m = tag.match(re);
  return m ? unescapeXml(m[1]) : void 0;
}
function extractAllTextFromXml(xmlFragment) {
  const paragraphs = [];
  const pMatches = xmlFragment.match(/<a:p\b[\s\S]*?<\/a:p>/g);
  if (pMatches && pMatches.length > 0) {
    for (const p of pMatches) {
      const tMatches2 = [...p.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)];
      paragraphs.push(tMatches2.map((m) => unescapeXml(m[1])).join(""));
    }
    return paragraphs.join("\n").trim();
  }
  const tMatches = [...xmlFragment.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)];
  return tMatches.map((m) => unescapeXml(m[1])).join("").trim();
}
function parseSlideXmlToPage(slideXml, slideIndex, notesText) {
  const cSldTag = slideXml.match(/<p:cSld\b[^>]*>/)?.[0] ?? "";
  const slideTitle = extractAttr(cSldTag, "name") || `\u5E7B\u706F\u7247 ${slideIndex + 1}`;
  const bgMatch = slideXml.match(/<p:bg>[\s\S]*?<\/p:bg>/);
  const bgColorMatch = bgMatch?.[0].match(/<a:srgbClr\s+val="([0-9a-fA-F]{6})"/);
  const bgColor = bgColorMatch ? bgColorMatch[1].toUpperCase() : "FFFFFF";
  const elements = [];
  const spMatches = slideXml.match(/<p:sp\b[\s\S]*?<\/p:sp>/g) ?? [];
  spMatches.forEach((sp, idx) => {
    const cNvPr = sp.match(/<p:cNvPr\b[^>]*>/)?.[0] ?? "";
    const shapeName = extractAttr(cNvPr, "name");
    const cNvSpPr = sp.match(/<p:cNvSpPr\b[^>]*>/)?.[0] ?? "";
    const isTxBox = extractAttr(cNvSpPr, "txBox") === "1";
    const offTag = sp.match(/<a:off\b[^>]*>/)?.[0] ?? "";
    const extTag = sp.match(/<a:ext\b[^>]*>/)?.[0] ?? "";
    const x = emuToPt(Number(extractAttr(offTag, "x") ?? 0));
    const y = emuToPt(Number(extractAttr(offTag, "y") ?? 0));
    const w = Math.max(10, emuToPt(Number(extractAttr(extTag, "cx") ?? 127e3)));
    const h = Math.max(10, emuToPt(Number(extractAttr(extTag, "cy") ?? 127e3)));
    const prstTag = sp.match(/<a:prstGeom\b[^>]*>/)?.[0] ?? "";
    const prst = extractAttr(prstTag, "prst") ?? "rect";
    const spPrBlock = sp.match(/<p:spPr>[\s\S]*?<\/p:spPr>/)?.[0] ?? "";
    const fillBlock = spPrBlock.match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/)?.[0];
    const fillHex = fillBlock?.match(/val="([0-9a-fA-F]{6})"/)?.[1];
    const lnBlock = spPrBlock.match(/<a:ln\b[\s\S]*?<\/a:ln>/)?.[0];
    const borderHex = lnBlock?.match(/val="([0-9a-fA-F]{6})"/)?.[1];
    const lnTag = lnBlock?.match(/<a:ln\b[^>]*>/)?.[0] ?? "";
    const borderWidthEmu = Number(extractAttr(lnTag, "w") ?? 12700);
    const txBody = sp.match(/<p:txBody>[\s\S]*?<\/p:txBody>/)?.[0] ?? "";
    const textContent = extractAllTextFromXml(txBody);
    const rPrTag = txBody.match(/<a:rPr\b[^>]*>/)?.[0] ?? "";
    const szAttr = extractAttr(rPrTag, "sz");
    const fontSize = szAttr ? Math.round(Number(szAttr) / 100) : 14;
    const bold = extractAttr(rPrTag, "b") === "1";
    const italic = extractAttr(rPrTag, "i") === "1";
    const fontHex = txBody.match(/<a:rPr\b[\s\S]*?<a:srgbClr\s+val="([0-9a-fA-F]{6})"/)?.[1] ?? (bgColor === "FFFFFF" ? "111827" : "F1F5F9");
    const el = {
      shape_id: shapeName && /^[A-Za-z0-9_-]+$/.test(shapeName) ? shapeName : `s${slideIndex + 1}_el_${idx + 1}`,
      type: isTxBox || !fillHex && !borderHex && textContent ? "text" : "shape",
      name: shapeName || void 0,
      bounds: { x, y, w, h },
      zIndex: elements.length,
      shapeType: prst,
      fill: fillHex ? { color: fillHex.toUpperCase(), alpha: 0 } : void 0,
      border: borderHex ? { color: borderHex.toUpperCase(), width: emuToPt(borderWidthEmu) } : void 0
    };
    if (textContent) {
      el.text = {
        content: textContent,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize,
        fontColor: fontHex.toUpperCase(),
        bold,
        italic,
        align: "left",
        vAlign: "top"
      };
    }
    elements.push(el);
  });
  const gfMatches = slideXml.match(/<p:graphicFrame\b[\s\S]*?<\/p:graphicFrame>/g) ?? [];
  gfMatches.forEach((gf, idx) => {
    const tbl = gf.match(/<a:tbl>[\s\S]*?<\/a:tbl>/)?.[0];
    if (!tbl) return;
    const offTag = gf.match(/<a:off\b[^>]*>/)?.[0] ?? "";
    const extTag = gf.match(/<a:ext\b[^>]*>/)?.[0] ?? "";
    const x = emuToPt(Number(extractAttr(offTag, "x") ?? 0));
    const y = emuToPt(Number(extractAttr(offTag, "y") ?? 0));
    const w = Math.max(40, emuToPt(Number(extractAttr(extTag, "cx") ?? 254e4)));
    const h = Math.max(30, emuToPt(Number(extractAttr(extTag, "cy") ?? 127e4)));
    const trMatches = tbl.match(/<a:tr\b[\s\S]*?<\/a:tr>/g) ?? [];
    const cells = trMatches.map((tr, rIdx) => {
      const tcMatches = tr.match(/<a:tc\b[\s\S]*?<\/a:tc>/g) ?? [];
      return tcMatches.map((tc) => ({
        text: extractAllTextFromXml(tc),
        bold: rIdx === 0,
        fontSize: rIdx === 0 ? 12 : 11,
        fontColor: "111827",
        align: "left",
        vAlign: "middle"
      }));
    });
    const rows = cells.length || 1;
    const cols = rows > 0 ? Math.max(1, ...cells.map((r) => r.length)) : 1;
    elements.push({
      shape_id: `s${slideIndex + 1}_table_${idx + 1}`,
      type: "table",
      name: "\u5BFC\u5165\u8868\u683C",
      role: "table",
      bounds: { x, y, w, h },
      zIndex: elements.length,
      table: {
        rows,
        cols,
        cells
      }
    });
  });
  return {
    slide_id: `slide_${slideIndex + 1}`,
    title: slideTitle,
    background: { color: bgColor },
    transition: { type: "none", durationMs: 350 },
    notes: notesText,
    elements
  };
}
async function importDeckFromPptxBuffer(data, options) {
  const zip = await import_jszip.default.loadAsync(data);
  const preferSidecar = options?.preferSidecar ?? true;
  if (preferSidecar) {
    const sidecarFile = zip.file("ppt/dshStudio/index.json");
    if (sidecarFile) {
      const jsonText = await sidecarFile.async("string");
      const parsed = JSON.parse(jsonText);
      if (options?.fileName) parsed.file_name = options.fileName;
      if (options?.filePath) parsed.file_path = options.filePath;
      return parsed;
    }
  }
  let aspectRatio = ASPECT_RATIO_16_9;
  let widthPt = SLIDE_CANVAS_WIDTH_PT;
  let heightPt = SLIDE_CANVAS_HEIGHT_PT;
  const presFile = zip.file("ppt/presentation.xml");
  if (presFile) {
    const presXml = await presFile.async("string");
    const sldSz = presXml.match(/<p:sldSz\b[^>]*>/)?.[0];
    if (sldSz) {
      const cx = Number(extractAttr(sldSz, "cx") ?? OOXML_WIDESCREEN_CX_EMU);
      const cy = Number(extractAttr(sldSz, "cy") ?? OOXML_WIDESCREEN_CY_EMU);
      if (cx > 0 && cy > 0) {
        const ratio = cx / cy;
        if (Math.abs(ratio - 4 / 3) < 0.1) {
          aspectRatio = ASPECT_RATIO_4_3;
          widthPt = SLIDE_4_3_WIDTH_PT;
          heightPt = SLIDE_4_3_HEIGHT_PT;
        } else {
          aspectRatio = ASPECT_RATIO_16_9;
          widthPt = emuToPt(cx);
          heightPt = emuToPt(cy);
        }
      }
    }
  }
  const slideFiles = Object.keys(zip.files).map((p) => {
    const m = p.match(/^ppt\/slides\/slide(\d+)\.xml$/i);
    return m ? { path: p, num: Number(m[1]) } : null;
  }).filter((v) => v !== null).sort((a, b) => a.num - b.num);
  const slides = [];
  for (let i = 0; i < slideFiles.length; i++) {
    const sf = slideFiles[i];
    const slideXml = await zip.file(sf.path).async("string");
    let notesText = "";
    const notesFile = zip.file(`ppt/notesSlides/notesSlide${sf.num}.xml`);
    if (notesFile) {
      const notesXml = await notesFile.async("string");
      notesText = extractAllTextFromXml(notesXml);
    }
    slides.push(parseSlideXmlToPage(slideXml, i, notesText));
  }
  const fileName = options?.fileName ?? "\u5BFC\u5165\u7684\u6F14\u793A\u6587\u7A3F.pptx";
  const deck = createEmptyDeck({
    file_name: fileName,
    file_path: options?.filePath ?? `/workspace/${fileName}`,
    aspect_ratio: aspectRatio
  });
  deck.width_pt = widthPt;
  deck.height_pt = heightPt;
  if (slides.length > 0) {
    deck.slides = slides;
  }
  return deck;
}

// src/client/components/ArtifactCard.tsx
var import_react3 = require("react");

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var import_react2 = require("react");

// node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// node_modules/lucide-react/dist/esm/Icon.js
var import_react = require("react");

// node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/lucide-react/dist/esm/Icon.js
var Icon = (0, import_react.forwardRef)(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => {
    return (0, import_react.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = (0, import_react2.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
      ...props
    })
  );
  Component.displayName = `${iconName}`;
  return Component;
};

// node_modules/lucide-react/dist/esm/icons/align-center.js
var AlignCenter = createLucideIcon("AlignCenter", [
  ["path", { d: "M17 12H7", key: "16if0g" }],
  ["path", { d: "M19 18H5", key: "18s9l3" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);

// node_modules/lucide-react/dist/esm/icons/align-left.js
var AlignLeft = createLucideIcon("AlignLeft", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);

// node_modules/lucide-react/dist/esm/icons/align-right.js
var AlignRight = createLucideIcon("AlignRight", [
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M21 18H7", key: "1ygte8" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);

// node_modules/lucide-react/dist/esm/icons/arrow-up-to-line.js
var ArrowUpToLine = createLucideIcon("ArrowUpToLine", [
  ["path", { d: "M5 3h14", key: "7usisc" }],
  ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
  ["path", { d: "M12 7v14", key: "1akyts" }]
]);

// node_modules/lucide-react/dist/esm/icons/bold.js
var Bold = createLucideIcon("Bold", [
  [
    "path",
    { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8", key: "mg9rjx" }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/chart-column.js
var ChartColumn = createLucideIcon("ChartColumn", [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
]);

// node_modules/lucide-react/dist/esm/icons/chart-pie.js
var ChartPie = createLucideIcon("ChartPie", [
  [
    "path",
    {
      d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
      key: "pzmjnu"
    }
  ],
  ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
]);

// node_modules/lucide-react/dist/esm/icons/chevron-down.js
var ChevronDown = createLucideIcon("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);

// node_modules/lucide-react/dist/esm/icons/chevron-left.js
var ChevronLeft = createLucideIcon("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);

// node_modules/lucide-react/dist/esm/icons/chevron-right.js
var ChevronRight = createLucideIcon("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);

// node_modules/lucide-react/dist/esm/icons/chevron-up.js
var ChevronUp = createLucideIcon("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);

// node_modules/lucide-react/dist/esm/icons/circle-play.js
var CirclePlay = createLucideIcon("CirclePlay", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polygon", { points: "10 8 16 12 10 16 10 8", key: "1cimsy" }]
]);

// node_modules/lucide-react/dist/esm/icons/circle-plus.js
var CirclePlus = createLucideIcon("CirclePlus", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
]);

// node_modules/lucide-react/dist/esm/icons/circle.js
var Circle = createLucideIcon("Circle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
]);

// node_modules/lucide-react/dist/esm/icons/code-xml.js
var CodeXml = createLucideIcon("CodeXml", [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
]);

// node_modules/lucide-react/dist/esm/icons/copy.js
var Copy = createLucideIcon("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);

// node_modules/lucide-react/dist/esm/icons/crosshair.js
var Crosshair = createLucideIcon("Crosshair", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
]);

// node_modules/lucide-react/dist/esm/icons/download.js
var Download = createLucideIcon("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);

// node_modules/lucide-react/dist/esm/icons/ellipsis.js
var Ellipsis = createLucideIcon("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);

// node_modules/lucide-react/dist/esm/icons/eraser.js
var Eraser = createLucideIcon("Eraser", [
  [
    "path",
    {
      d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",
      key: "182aya"
    }
  ],
  ["path", { d: "M22 21H7", key: "t4ddhn" }],
  ["path", { d: "m5 11 9 9", key: "1mo9qw" }]
]);

// node_modules/lucide-react/dist/esm/icons/external-link.js
var ExternalLink = createLucideIcon("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);

// node_modules/lucide-react/dist/esm/icons/file-plus-2.js
var FilePlus2 = createLucideIcon("FilePlus2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
]);

// node_modules/lucide-react/dist/esm/icons/folder-open.js
var FolderOpen = createLucideIcon("FolderOpen", [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/folder.js
var Folder = createLucideIcon("Folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/history.js
var History = createLucideIcon("History", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);

// node_modules/lucide-react/dist/esm/icons/italic.js
var Italic = createLucideIcon("Italic", [
  ["line", { x1: "19", x2: "10", y1: "4", y2: "4", key: "15jd3p" }],
  ["line", { x1: "14", x2: "5", y1: "20", y2: "20", key: "bu0au3" }],
  ["line", { x1: "15", x2: "9", y1: "4", y2: "20", key: "uljnxc" }]
]);

// node_modules/lucide-react/dist/esm/icons/layers.js
var Layers = createLucideIcon("Layers", [
  [
    "path",
    {
      d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
      key: "8b97xw"
    }
  ],
  ["path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", key: "dd6zsq" }],
  ["path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65", key: "ep9fru" }]
]);

// node_modules/lucide-react/dist/esm/icons/layout-grid.js
var LayoutGrid = createLucideIcon("LayoutGrid", [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
]);

// node_modules/lucide-react/dist/esm/icons/list-tree.js
var ListTree = createLucideIcon("ListTree", [
  ["path", { d: "M21 12h-8", key: "1bmf0i" }],
  ["path", { d: "M21 6H8", key: "1pqkrb" }],
  ["path", { d: "M21 18h-8", key: "1tm79t" }],
  ["path", { d: "M3 6v4c0 1.1.9 2 2 2h3", key: "1ywdgy" }],
  ["path", { d: "M3 10v6c0 1.1.9 2 2 2h3", key: "2wc746" }]
]);

// node_modules/lucide-react/dist/esm/icons/maximize-2.js
var Maximize2 = createLucideIcon("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);

// node_modules/lucide-react/dist/esm/icons/maximize.js
var Maximize = createLucideIcon("Maximize", [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
  ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
  ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
  ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
]);

// node_modules/lucide-react/dist/esm/icons/message-square-plus.js
var MessageSquarePlus = createLucideIcon("MessageSquarePlus", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
  ["path", { d: "M12 7v6", key: "lw1j43" }],
  ["path", { d: "M9 10h6", key: "9gxzsh" }]
]);

// node_modules/lucide-react/dist/esm/icons/minimize-2.js
var Minimize2 = createLucideIcon("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);

// node_modules/lucide-react/dist/esm/icons/minus.js
var Minus = createLucideIcon("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);

// node_modules/lucide-react/dist/esm/icons/monitor-play.js
var MonitorPlay = createLucideIcon("MonitorPlay", [
  [
    "path",
    {
      d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",
      key: "1pctta"
    }
  ],
  ["path", { d: "M12 17v4", key: "1riwvh" }],
  ["path", { d: "M8 21h8", key: "1ev6f3" }],
  ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", key: "x3v2xh" }]
]);

// node_modules/lucide-react/dist/esm/icons/paintbrush.js
var Paintbrush = createLucideIcon("Paintbrush", [
  ["path", { d: "m14.622 17.897-10.68-2.913", key: "vj2p1u" }],
  [
    "path",
    {
      d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
      key: "18tc5c"
    }
  ],
  [
    "path",
    {
      d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
      key: "ytzfxy"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/palette.js
var Palette = createLucideIcon("Palette", [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/panel-right-close.js
var PanelRightClose = createLucideIcon("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);

// node_modules/lucide-react/dist/esm/icons/pen-tool.js
var PenTool = createLucideIcon("PenTool", [
  [
    "path",
    {
      d: "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
      key: "nt11vn"
    }
  ],
  [
    "path",
    {
      d: "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
      key: "15qc1e"
    }
  ],
  ["path", { d: "m2.3 2.3 7.286 7.286", key: "1wuzzi" }],
  ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
]);

// node_modules/lucide-react/dist/esm/icons/play.js
var Play = createLucideIcon("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);

// node_modules/lucide-react/dist/esm/icons/plus.js
var Plus = createLucideIcon("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);

// node_modules/lucide-react/dist/esm/icons/printer.js
var Printer = createLucideIcon("Printer", [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
]);

// node_modules/lucide-react/dist/esm/icons/rectangle-horizontal.js
var RectangleHorizontal = createLucideIcon("RectangleHorizontal", [
  ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }]
]);

// node_modules/lucide-react/dist/esm/icons/redo-2.js
var Redo2 = createLucideIcon("Redo2", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);

// node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
var RotateCcw = createLucideIcon("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);

// node_modules/lucide-react/dist/esm/icons/save.js
var Save = createLucideIcon("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);

// node_modules/lucide-react/dist/esm/icons/search.js
var Search = createLucideIcon("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);

// node_modules/lucide-react/dist/esm/icons/share-2.js
var Share2 = createLucideIcon("Share2", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);

// node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
var SlidersHorizontal = createLucideIcon("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);

// node_modules/lucide-react/dist/esm/icons/sparkles.js
var Sparkles = createLucideIcon("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);

// node_modules/lucide-react/dist/esm/icons/square.js
var Square = createLucideIcon("Square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);

// node_modules/lucide-react/dist/esm/icons/sticky-note.js
var StickyNote = createLucideIcon("StickyNote", [
  ["path", { d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z", key: "qazsjp" }],
  ["path", { d: "M15 3v4a2 2 0 0 0 2 2h4", key: "40519r" }]
]);

// node_modules/lucide-react/dist/esm/icons/table-2.js
var Table2 = createLucideIcon("Table2", [
  [
    "path",
    {
      d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
      key: "gugj83"
    }
  ]
]);

// node_modules/lucide-react/dist/esm/icons/trash-2.js
var Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);

// node_modules/lucide-react/dist/esm/icons/trending-up.js
var TrendingUp = createLucideIcon("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);

// node_modules/lucide-react/dist/esm/icons/type.js
var Type = createLucideIcon("Type", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]);

// node_modules/lucide-react/dist/esm/icons/underline.js
var Underline = createLucideIcon("Underline", [
  ["path", { d: "M6 4v6a6 6 0 0 0 12 0V4", key: "9kb039" }],
  ["line", { x1: "4", x2: "20", y1: "20", y2: "20", key: "nun2al" }]
]);

// node_modules/lucide-react/dist/esm/icons/undo-2.js
var Undo2 = createLucideIcon("Undo2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);

// node_modules/lucide-react/dist/esm/icons/upload.js
var Upload = createLucideIcon("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);

// node_modules/lucide-react/dist/esm/icons/x.js
var X = createLucideIcon("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);

// src/client/components/ArtifactCard.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var ArtifactCard = ({
  artifact,
  onOpenArtifact,
  onOpenWindow,
  onShareArtifact,
  onViewAllArtifacts
}) => {
  const [menuOpen, setMenuOpen] = (0, import_react3.useState)(false);
  const sizeLabel = artifact.fileSizeLabel || (artifact.fileSizeBytes ? `${(artifact.fileSizeBytes / 1024).toFixed(1)} KB` : "76.3 KB");
  const totalCount = artifact.totalArtifactsCount ?? 1;
  const sourceCount = artifact.sourceCount ?? 12;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { "data-testid": "dsh-artifact-entry", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: "dsh-artifact-card",
        role: "button",
        tabIndex: 0,
        onClick: () => onOpenArtifact?.(artifact),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenArtifact?.(artifact);
          }
        },
        title: "\u70B9\u51FB\u5728\u53F3\u4FA7\u5DE5\u4F5C\u533A\u6253\u5F00\u5E76\u7F16\u8F91\u6F14\u793A\u6587\u7A3F",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-ppt-badge-lg", "aria-hidden": "true", children: "P" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-artifact-info", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-artifact-name", children: artifact.fileName }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsh-artifact-meta", children: sizeLabel })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "div",
            {
              className: "dsh-artifact-actions",
              onClick: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ppt-popover-anchor", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-icon-btn",
                      title: "\u66F4\u591A\u64CD\u4F5C",
                      onClick: () => setMenuOpen((v) => !v),
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { size: 16 })
                    }
                  ),
                  menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ppt-dropdown-menu align-right", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-dropdown-item",
                        onClick: () => {
                          setMenuOpen(false);
                          onOpenArtifact?.(artifact);
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5728\u53F3\u4FA7\u680F\u6253\u5F00\u7F16\u8F91" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-dropdown-item",
                        onClick: () => {
                          setMenuOpen(false);
                          onOpenWindow?.(artifact);
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00 (1440\xD7900)" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-dropdown-item",
                        onClick: () => {
                          setMenuOpen(false);
                          onShareArtifact?.(artifact);
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5BFC\u51FA .pptx \u6587\u4EF6" }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-icon-btn",
                    "data-office-window-entry": "true",
                    title: "\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",
                    onClick: () => onOpenWindow?.(artifact),
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 15 })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-share-btn",
                    onClick: () => onShareArtifact?.(artifact),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 13 }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u5206\u4EAB" })
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-artifact-subbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-link-btn",
          onClick: () => onViewAllArtifacts?.() ?? onOpenArtifact?.(artifact),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              "\u67E5\u770B\u6240\u6709\u4EA7\u7269 (",
              totalCount,
              ")"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 13 })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-source-pills", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-source-dots", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-source-dot", style: { background: "#2563EB" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-source-dot", style: { background: "#10B981" } }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dsh-source-dot", style: { background: "#F59E0B" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          sourceCount,
          " \u4E2A\u6570\u636E\u8282\u70B9"
        ] })
      ] })
    ] })
  ] });
};

// src/client/components/PptWorkspace.tsx
var import_react11 = require("react");

// src/core/sample-deck.ts
var SAMPLE_DESIGN_MD = `# DESIGN.md \xB7 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5

- **\u753B\u5E03\u89C4\u8303**\uFF1A16:9\uFF08960 \xD7 540 pt\uFF09\uFF0C\u4E09\u533A\u7248\u5F0F\uFF08\u6807\u9898\u533A 0..90pt\uFF0C\u5185\u5BB9\u533A 90..495pt\uFF0C\u9875\u811A\u533A 495..540pt\uFF09\uFF0C\u6C34\u5E73\u5B89\u5168\u8FB9\u8DDD 45pt\u3002
- **\u89C6\u89C9\u6BCD\u9898**\uFF1A\u6DF1\u6D77\u7B97\u529B\uFF08Deep Ocean Tech\uFF09\u2014\u2014\u6DF1\u6D77\u84DD #090D18 \u5E95\u8272\u3001\u6697\u591C\u5361\u7247 #11182B\u3001\u5FAE\u4EAE\u63CF\u8FB9 #22304A\u3001\u8367\u5149\u9752 #38E8D4 \u4E3B\u5F3A\u8C03\u3001\u6570\u5B57\u7D2B #846BFF \u8F85\u5F3A\u8C03\u3002
- **\u6392\u7248\u94C1\u5F8B**\uFF1A\u4E3B\u6807\u9898 22~26pt \u52A0\u7C97\uFF0CKPI \u6570\u5B57 42~56pt \u7A81\u51FA\uFF0C\u6B63\u6587 11~14pt \u7559\u8DB3\u884C\u8DDD\uFF1B\u56FE\u8868/\u8868\u683C\u6BCF\u9875\u4E0D\u8D85\u8FC7 1 \u4E2A\u89C6\u89C9\u7126\u70B9\u3002
`;
function makeHeaderElements(pageNum, kicker, title, subtitle) {
  const prefix = `s${pageNum}`;
  return [
    {
      shape_id: `${prefix}_kicker`,
      type: "text",
      name: "\u7AE0\u8282\u6807\u7B7E",
      role: "badge",
      bounds: { x: 42, y: 22, w: 320, h: 18 },
      zIndex: 0,
      text: {
        content: kicker,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 10,
        fontColor: "38E8D4",
        bold: true,
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_title`,
      type: "text",
      name: "\u9875\u9762\u4E3B\u6807\u9898",
      role: "title",
      bounds: { x: 42, y: 40, w: 780, h: 34 },
      zIndex: 1,
      text: {
        content: title,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 23,
        fontColor: "F1F5F9",
        bold: true,
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_subtitle`,
      type: "text",
      name: "\u9875\u9762\u526F\u6807\u9898",
      role: "subtitle",
      bounds: { x: 42, y: 74, w: 840, h: 22 },
      zIndex: 2,
      text: {
        content: subtitle,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 12,
        fontColor: "94A3B8",
        align: "left",
        vAlign: "middle"
      }
    }
  ];
}
function makeFooterElements(pageNum, totalPages = 12) {
  const prefix = `s${pageNum}`;
  const pageStr = `${String(pageNum).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`;
  return [
    {
      shape_id: `${prefix}_footer_brand`,
      type: "text",
      name: "\u9875\u811A\u6765\u6E90",
      role: "footer",
      bounds: { x: 42, y: 512, w: 420, h: 18 },
      zIndex: 90,
      text: {
        content: "DSH Research \xB7 2026 \u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7814\u62A5",
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 9,
        fontColor: "64748B",
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_footer_page`,
      type: "text",
      name: "\u9875\u7801",
      role: "footer",
      bounds: { x: 820, y: 512, w: 98, h: 18 },
      zIndex: 91,
      text: {
        content: pageStr,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 9,
        fontColor: "64748B",
        align: "right",
        vAlign: "middle"
      }
    }
  ];
}
function reindexSlide(slide) {
  slide.elements.forEach((el, idx) => {
    el.zIndex = idx;
  });
  return slide;
}
function createSampleDeck() {
  const slides = [
    // Page 1: Cover
    reindexSlide({
      slide_id: "slide_1",
      title: "\u5C01\u9762\uFF1A2026 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 400 },
      notes: "\u5F00\u573A\u4ECB\u7ECD\uFF1A\u4ECA\u5929\u5411\u5927\u5BB6\u6C47\u62A5\u300A2026 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5\u300B\u3002\u672C\u6B21\u5206\u6790\u805A\u7126\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u3001\u7AEF\u4E91\u534F\u540C\u67B6\u6784\u4E0E\u7EC6\u7C92\u5EA6\u5DE5\u5177\u7F16\u6392\u4E09\u5927\u6838\u5FC3\u53D8\u5316\u3002",
      elements: [
        {
          shape_id: "s1_glow_card",
          type: "shape",
          name: "\u5C01\u9762\u88C5\u9970\u5361\u7247",
          role: "decoration",
          bounds: { x: 42, y: 42, w: 876, h: 456 },
          zIndex: 0,
          shapeType: "roundRect",
          cornerRadius: 16,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1.2 }
        },
        {
          shape_id: "s1_badge",
          type: "shape",
          name: "\u5E74\u5EA6\u62A5\u544A\u5FBD\u7AE0",
          role: "badge",
          bounds: { x: 84, y: 98, w: 224, h: 30 },
          zIndex: 1,
          shapeType: "roundRect",
          cornerRadius: 15,
          fill: { color: "132A38", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "ANNUAL TECH BRIEF \xB7 2026",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 10,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s1_title",
          type: "text",
          name: "\u4E3B\u6807\u9898",
          role: "title",
          bounds: { x: 84, y: 150, w: 780, h: 96 },
          zIndex: 2,
          text: {
            content: "\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\n\u5DE5\u7A0B\u5316\u8D8B\u52BF\u7B80\u62A5",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 38,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "middle",
            lineHeight: 1.22
          }
        },
        {
          shape_id: "s1_subtitle",
          type: "text",
          name: "\u526F\u6807\u9898",
          role: "subtitle",
          bounds: { x: 84, y: 266, w: 680, h: 48 },
          zIndex: 3,
          text: {
            content: "\u4ECE\u5355\u8F6E\u95EE\u7B54\u5230\u957F\u7A0B\u63A8\u7406\u4E0E\u591A\u5DE5\u5177\u7CBE\u51C6\u534F\u540C\uFF1A\u7B97\u529B\u57FA\u7840\u8BBE\u65BD\u4E0E\u684C\u9762\u667A\u80FD\u4F53\u7684\u4E0B\u4E00\u4EE3\u6F14\u8FDB\u8DEF\u5F84",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 14,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.5
          }
        },
        {
          shape_id: "s1_accent_line",
          type: "line",
          name: "\u4E3B\u9898\u5206\u5272\u7EBF",
          role: "decoration",
          bounds: { x: 84, y: 344, w: 180, h: 3 },
          zIndex: 4,
          line: {
            x1: 84,
            y1: 344,
            x2: 264,
            y2: 344,
            lineType: "line",
            color: "38E8D4",
            width: 3
          }
        },
        {
          shape_id: "s1_meta_box",
          type: "text",
          name: "\u53D1\u5E03\u4FE1\u606F",
          role: "footer",
          bounds: { x: 84, y: 374, w: 520, h: 64 },
          zIndex: 5,
          text: {
            content: "\u7F16\u5236\u56E2\u961F\uFF1ADSH \u7CFB\u7EDF\u67B6\u6784\u7814\u7A76\u7EC4\n\u9002\u7528\u5BF9\u8C61\uFF1A\u6280\u672F\u51B3\u7B56\u5C42 / AI \u57FA\u7840\u8BBE\u65BD\u5DE5\u7A0B\u5E08 / \u4EA7\u54C1\u8D1F\u8D23\u4EBA",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "top",
            lineHeight: 1.6
          }
        },
        {
          shape_id: "s1_side_pill",
          type: "shape",
          name: "\u5173\u952E\u6570\u636E\u9884\u89C8\u5361",
          role: "kpi",
          bounds: { x: 650, y: 344, w: 224, h: 110 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "151D34", alpha: 0 },
          border: { color: "846BFF", width: 1.2 },
          text: {
            content: "70%+\n2026 \u63A8\u7406\u7B97\u529B\u5360\u6BD4\u9884\u671F",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 16,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle",
            lineHeight: 1.5
          }
        }
      ]
    }),
    // Page 2: Core KPI Overview
    reindexSlide({
      slide_id: "slide_2",
      title: "\u6838\u5FC3\u6307\u6807\u603B\u89C8\uFF1A\u56DB\u7EF4\u6F14\u8FDB\u4FE1\u53F7",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u672C\u9875\u5C55\u793A\u63A8\u52A8 2026 \u5E74\u667A\u80FD\u4F53\u666E\u53CA\u7684\u56DB\u7EC4\u5173\u952E\u6307\u6807\uFF1A\u63A8\u7406\u541E\u5410\u63D0\u5347 3.8 \u500D\u3001\u63A8\u7406\u7B97\u529B\u5360\u6BD4\u7A81\u7834 70%\u3001\u5355\u4F4D Token \u63A8\u7406\u6210\u672C\u4E0B\u964D 64%\uFF0C\u4EE5\u53CA\u7AEF\u4E91\u9996\u5305\u54CD\u5E94\u538B\u4F4E\u81F3 18.5 \u6BEB\u79D2\u3002",
      elements: [
        ...makeHeaderElements(
          2,
          "EXECUTIVE SUMMARY \xB7 KEY METRICS",
          "\u6838\u5FC3\u6307\u6807\u603B\u89C8\uFF1A\u667A\u80FD\u4F53\u843D\u5730\u8FDB\u5165\u62D0\u70B9",
          "\u6027\u80FD\u3001\u6210\u672C\u4E0E\u5EF6\u8FDF\u4E09\u5927\u7EA6\u675F\u540C\u6B65\u6539\u5584\uFF0C\u9A71\u52A8\u957F\u7A0B\u4EFB\u52A1\u4ECE\u5B9E\u9A8C\u8D70\u5411\u751F\u4EA7\u5E38\u6001"
        ),
        ...[
          {
            id: "s2_kpi_1",
            x: 42,
            num: "3.8\xD7",
            label: "\u63A8\u7406\u541E\u5410\u5BC6\u5EA6\u63D0\u5347",
            desc: "FP8 \u91CF\u5316\u4E0E KV-Cache \u590D\u7528\u5E26\u6765\u96C6\u7FA4\u541E\u5410\u8DC3\u5347",
            color: "38E8D4"
          },
          {
            id: "s2_kpi_2",
            x: 264,
            num: "70%+",
            label: "\u63A8\u7406\u7B97\u529B\u5168\u5C40\u5360\u6BD4",
            desc: "\u957F\u601D\u7EF4\u94FE\u4E0E\u591A\u6B65\u5DE5\u5177\u8C03\u7528\u6210\u4E3A\u7B97\u529B\u6D88\u8D39\u4E3B\u529B",
            color: "846BFF"
          },
          {
            id: "s2_kpi_3",
            x: 486,
            num: "-64%",
            label: "\u767E\u4E07 Token \u7EFC\u5408\u6210\u672C",
            desc: "MoE \u7A00\u758F\u6FC0\u6D3B\u4E0E\u6295\u673A\u89E3\u7801\u5927\u5E45\u538B\u4F4E\u8FB9\u9645\u6210\u672C",
            color: "38E8D4"
          },
          {
            id: "s2_kpi_4",
            x: 708,
            num: "18.5 ms",
            label: "\u7AEF\u4FA7\u5C40\u90E8\u7D22\u5F15\u5EF6\u8FDF",
            desc: "\u672C\u5730\u5411\u91CF/\u7A7A\u95F4\u9009\u533A\u5B9E\u65F6\u900F\u4F20\u81F3 Agent \u4E0A\u4E0B\u6587",
            color: "F59E0B"
          }
        ].flatMap((card) => [
          {
            shape_id: `${card.id}_card`,
            type: "shape",
            name: `${card.label}\u5361\u7247`,
            role: "kpi",
            bounds: { x: card.x, y: 124, w: 206, h: 256 },
            zIndex: 10,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `${card.id}_value`,
            type: "text",
            name: `${card.label}\u6570\u503C`,
            role: "kpi",
            bounds: { x: card.x + 16, y: 152, w: 174, h: 64 },
            zIndex: 11,
            text: {
              content: card.num,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 38,
              fontColor: card.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `${card.id}_title`,
            type: "text",
            name: `${card.label}\u6807\u9898`,
            role: "body",
            bounds: { x: card.x + 16, y: 224, w: 174, h: 32 },
            zIndex: 12,
            text: {
              content: card.label,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 14,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `${card.id}_desc`,
            type: "text",
            name: `${card.label}\u8BF4\u660E`,
            role: "body",
            bounds: { x: card.x + 16, y: 266, w: 174, h: 86 },
            zIndex: 13,
            text: {
              content: card.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: "94A3B8",
              align: "left",
              vAlign: "top",
              lineHeight: 1.5
            }
          }
        ]),
        {
          shape_id: "s2_bottom_note",
          type: "shape",
          name: "\u5E95\u90E8\u6D1E\u5BDF\u6761",
          role: "callout",
          bounds: { x: 42, y: 412, w: 876, h: 70 },
          zIndex: 30,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "\u6838\u5FC3\u7ED3\u8BBA\uFF1A2026 \u5E74\u7ADE\u4E89\u7126\u70B9\u5DF2\u4ECE\u201C\u57FA\u7840\u6A21\u578B\u53C2\u6570\u7ADE\u8D5B\u201D\u8F6C\u5411\u201C\u63A8\u7406\u65F6\u8BA1\u7B97\u6548\u7387 + \u684C\u9762\u573A\u666F\u7CBE\u51C6\u4E0A\u4E0B\u6587\u63A7\u5236\u201D\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "E2E8F0",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(2)
      ]
    }),
    // Page 3: Agenda / TOC
    reindexSlide({
      slide_id: "slide_3",
      title: "\u8BAE\u7A0B\u5BFC\u822A\uFF1A\u56DB\u5927\u7814\u7A76\u6A21\u5757",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u7B80\u62A5\u5206\u4E3A\u56DB\u4E2A\u90E8\u5206\uFF1A\u63A8\u7406\u8303\u5F0F\u6F14\u8FDB\u3001Token \u4EF7\u503C\u7ED3\u6784\u3001\u7AEF\u4E91\u534F\u540C\u5DE5\u7A0B\u4EE5\u53CA 2026 \u843D\u5730\u8DEF\u7EBF\u56FE\u3002",
      elements: [
        ...makeHeaderElements(
          3,
          "AGENDA \xB7 REPORT STRUCTURE",
          "\u62A5\u544A\u8BAE\u7A0B\u4E0E\u6838\u5FC3\u7814\u7A76\u6846\u67B6",
          "\u56F4\u7ED5\u7B97\u529B\u7ED3\u6784\u3001\u8F6F\u4EF6\u534F\u8BAE\u4E0E\u573A\u666F\u95ED\u73AF\u5C55\u5F00\u7CFB\u7EDF\u6027\u8BC4\u4F30"
        ),
        ...[
          {
            idx: "01",
            y: 124,
            title: "\u63A8\u7406\u8303\u5F0F\u8DC3\u8FC1\uFF1A\u4ECE\u5355\u8F6E\u8865\u5168\u5230\u957F\u7A0B\u667A\u80FD\u4F53\u89C4\u5212",
            sub: "\u591A\u6B65\u601D\u8003\u3001\u5DE5\u5177\u8C03\u7528\u5FAA\u73AF\u4E0E\u4E0A\u4E0B\u6587\u72B6\u6001\u673A\u6F14\u8FDB",
            accent: "38E8D4"
          },
          {
            idx: "02",
            y: 214,
            title: "Token \u4EF7\u503C\u7ED3\u6784\u91CD\u5851\uFF1A70%+ \u7B97\u529B\u5411\u63A8\u7406\u4FA7\u503E\u659C",
            sub: "2023\u20132026 \u9884\u8BAD\u7EC3 vs \u63A8\u7406\u8D1F\u8F7D\u5360\u6BD4\u5B9E\u8BC1\u4E0E\u9884\u6D4B",
            accent: "846BFF"
          },
          {
            idx: "03",
            y: 304,
            title: "\u7EC6\u7C92\u5EA6\u4E0A\u4E0B\u6587\u7D22\u5F15\uFF1A\u81EA\u7531\u6846\u9009\u4E0E 0-based \u7CBE\u51C6\u4FEE\u6539",
            sub: "\u7AEF\u4FA7\u9009\u533A\u534F\u8BAE\u4E0E atomic slide_* \u5DE5\u5177\u96F6\u8BEF\u5DEE\u534F\u540C",
            accent: "38E8D4"
          },
          {
            idx: "04",
            y: 394,
            title: "2026 \u843D\u5730\u8DEF\u7EBF\u56FE\u4E0E\u57FA\u7840\u8BBE\u65BD\u6295\u8D44\u4F18\u5148\u7EA7\u5EFA\u8BAE",
            sub: "Q1\u2013Q4 \u5173\u952E\u91CC\u7A0B\u7891\u3001ROI \u8BC4\u4F30\u4E0E\u56E2\u961F\u7EC4\u7EC7\u5EFA\u8BAE",
            accent: "F59E0B"
          }
        ].flatMap((item) => [
          {
            shape_id: `s3_row_${item.idx}`,
            type: "shape",
            name: `\u76EE\u5F55\u9879${item.idx}`,
            role: "body",
            bounds: { x: 42, y: item.y, w: 876, h: 74 },
            zIndex: 10,
            shapeType: "roundRect",
            cornerRadius: 10,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `s3_num_${item.idx}`,
            type: "text",
            name: `\u7F16\u53F7${item.idx}`,
            role: "badge",
            bounds: { x: 64, y: item.y + 14, w: 68, h: 46 },
            zIndex: 11,
            text: {
              content: item.idx,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 26,
              fontColor: item.accent,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s3_title_${item.idx}`,
            type: "text",
            name: `\u7AE0\u8282\u540D${item.idx}`,
            role: "body",
            bounds: { x: 146, y: item.y + 12, w: 720, h: 26 },
            zIndex: 12,
            text: {
              content: item.title,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 15,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s3_sub_${item.idx}`,
            type: "text",
            name: `\u7AE0\u8282\u7B80\u4ECB${item.idx}`,
            role: "subtitle",
            bounds: { x: 146, y: item.y + 40, w: 720, h: 22 },
            zIndex: 13,
            text: {
              content: item.sub,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: "94A3B8",
              align: "left",
              vAlign: "middle"
            }
          }
        ]),
        ...makeFooterElements(3)
      ]
    }),
    // Page 4: Section Divider
    reindexSlide({
      slide_id: "slide_4",
      title: "\u7AE0\u8282\u8FC7\u6E21\uFF1A01 \u63A8\u7406\u8303\u5F0F\u4E0E\u5DE5\u7A0B\u95ED\u73AF",
      background: { color: "090D18" },
      transition: { type: "push", durationMs: 400 },
      notes: "\u8FDB\u5165\u7B2C\u4E00\u90E8\u5206\uFF1A\u89E3\u6790\u65B0\u4E00\u4EE3\u667A\u80FD\u4F53\u5982\u4F55\u628A\u81EA\u7136\u8BED\u8A00\u610F\u56FE\u8F6C\u5316\u4E3A\u53EF\u5BA1\u8BA1\u3001\u53EF\u56DE\u6EDA\u7684\u539F\u5B50\u7EA7\u5DE5\u4F5C\u533A\u64CD\u4F5C\u3002",
      elements: [
        {
          shape_id: "s4_panel",
          type: "shape",
          name: "\u7AE0\u8282\u80CC\u666F\u6846",
          role: "decoration",
          bounds: { x: 42, y: 64, w: 876, h: 412 },
          zIndex: 0,
          shapeType: "roundRect",
          cornerRadius: 16,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s4_section_num",
          type: "text",
          name: "\u7AE0\u8282\u53F7",
          role: "badge",
          bounds: { x: 96, y: 134, w: 220, h: 68 },
          zIndex: 1,
          text: {
            content: "SECTION 01",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 16,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s4_title",
          type: "text",
          name: "\u7AE0\u8282\u5927\u6807\u9898",
          role: "title",
          bounds: { x: 96, y: 196, w: 740, h: 92 },
          zIndex: 2,
          text: {
            content: "\u63A8\u7406\u8303\u5F0F\u8DC3\u8FC1\uFF1A\n\u4ECE\u751F\u6210\u6574\u9875\u5230\u201C\u6846\u9009\u5373\u6539\u201D\u7684\u7CBE\u51C6\u95ED\u73AF",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 30,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "middle",
            lineHeight: 1.3
          }
        },
        {
          shape_id: "s4_desc",
          type: "text",
          name: "\u7AE0\u8282\u5BFC\u8BED",
          role: "subtitle",
          bounds: { x: 96, y: 312, w: 680, h: 64 },
          zIndex: 3,
          text: {
            content: "\u7528\u6237\u4E0D\u518D\u6EE1\u8DB3\u4E8E\u201C\u91CD\u65B0\u751F\u6210\u4E00\u6574\u4EFD\u6587\u6863\u201D\uFF0C\u800C\u662F\u8981\u6C42\u667A\u80FD\u4F53\u7CBE\u51C6\u7406\u89E3\u753B\u5E03\u9009\u533A\u5750\u6807\u4E0E\u5143\u7D20\u8BED\u4E49\uFF0C\u505A\u5230\u5C40\u90E8\u65E0\u635F\u4FEE\u6539\u4E0E\u4E00\u952E\u53EF\u9006\u64A4\u9500\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 14,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.6
          }
        },
        ...makeFooterElements(4)
      ]
    }),
    // Page 5: Architecture Flow
    reindexSlide({
      slide_id: "slide_5",
      title: "\u667A\u80FD\u4F53\u7EC6\u7C92\u5EA6\u7F16\u6392\u67B6\u6784\u6D41\u7A0B",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u67B6\u6784\u95ED\u73AF\u5171\u5206\u56DB\u6B65\uFF1A\u753B\u5E03\u6846\u9009\u89E6\u53D1\u7A7A\u95F4\u7D22\u5F15 -> \u5E8F\u5217\u5316\u4E3A tdoc-selection XML \u4E0A\u4E0B\u6587 -> \u6A21\u578B\u8DEF\u7531\u8C03\u7528 slide_* \u539F\u5B50\u5DE5\u5177 -> \u7248\u672C\u5FEB\u7167\u843D\u76D8\u5E76\u5B9E\u65F6\u91CD\u7ED8\u753B\u5E03\u3002",
      elements: [
        ...makeHeaderElements(
          5,
          "ARCHITECTURE \xB7 CLOSED-LOOP PIPELINE",
          "\u7AEF\u4E91\u534F\u540C\uFF1A\u7EC6\u7C92\u5EA6\u9009\u533A\u611F\u77E5\u4E0E\u539F\u5B50\u6267\u884C\u95ED\u73AF",
          "\u901A\u8FC7 0-based \u5750\u6807\u5BF9\u9F50\u4E0E\u7ED3\u6784\u5316\u4E0A\u4E0B\u6587\u900F\u4F20\uFF0C\u5C06\u201C\u5C40\u90E8\u4FEE\u6539\u5E7B\u706F\u7247\u201D\u7684\u8BEF\u6539\u7387\u964D\u81F3\u63A5\u8FD1\u96F6"
        ),
        ...[
          {
            x: 42,
            step: "STEP 01",
            title: "\u81EA\u7531\u6846\u9009 / \u70B9\u9009",
            body: "\u753B\u5E03\u6355\u83B7 bbox_pt \u4E0E\u547D\u4E2D\u7684 0-based shape_index\uFF0C\u8BA1\u7B97 overlap_ratio\u3002",
            color: "38E8D4"
          },
          {
            x: 266,
            step: "STEP 02",
            title: "\u4E0A\u4E0B\u6587\u534F\u8BAE\u900F\u4F20",
            body: "\u751F\u6210 tdoc-selection:// \u82AF\u7247\u4E0E <tencent_docs_selection> \u7ED3\u6784\u5316\u8F7D\u8377\u3002",
            color: "846BFF"
          },
          {
            x: 490,
            step: "STEP 03",
            title: "\u539F\u5B50\u5DE5\u5177\u7CBE\u51C6\u6267\u884C",
            body: "Agent \u6309\u63A8\u8350\u5DE5\u5177\u6E05\u5355\u8C03\u7528 slide_set_shape_properties \u7B49 30+ \u5DE5\u5177\u3002",
            color: "38E8D4"
          },
          {
            x: 714,
            step: "STEP 04",
            title: "\u5373\u65F6\u91CD\u7ED8\u4E0E\u53EF\u9006\u64A4\u9500",
            body: "\u753B\u5E03 60fps \u66F4\u65B0\u5E76\u5199\u5165 ai_edits \u7248\u672C\u6808\uFF0C\u652F\u6301 slide_undo_ai_edit \u56DE\u9000\u3002",
            color: "F59E0B"
          }
        ].flatMap((node, idx) => {
          const items = [
            {
              shape_id: `s5_node_${idx + 1}`,
              type: "shape",
              name: node.title,
              role: "body",
              bounds: { x: node.x, y: 146, w: 200, h: 204 },
              zIndex: 10 + idx * 4,
              shapeType: "roundRect",
              cornerRadius: 12,
              fill: { color: "11182B", alpha: 0 },
              border: { color: node.color, width: 1.2 }
            },
            {
              shape_id: `s5_step_${idx + 1}`,
              type: "text",
              name: node.step,
              role: "badge",
              bounds: { x: node.x + 16, y: 164, w: 168, h: 22 },
              zIndex: 11 + idx * 4,
              text: {
                content: node.step,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 11,
                fontColor: node.color,
                bold: true,
                align: "left",
                vAlign: "middle"
              }
            },
            {
              shape_id: `s5_node_title_${idx + 1}`,
              type: "text",
              name: `${node.title}\u6807\u9898`,
              role: "body",
              bounds: { x: node.x + 16, y: 194, w: 168, h: 32 },
              zIndex: 12 + idx * 4,
              text: {
                content: node.title,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 15,
                fontColor: "F1F5F9",
                bold: true,
                align: "left",
                vAlign: "middle"
              }
            },
            {
              shape_id: `s5_node_body_${idx + 1}`,
              type: "text",
              name: `${node.title}\u8BF4\u660E`,
              role: "body",
              bounds: { x: node.x + 16, y: 234, w: 168, h: 96 },
              zIndex: 13 + idx * 4,
              text: {
                content: node.body,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 11,
                fontColor: "94A3B8",
                align: "left",
                vAlign: "top",
                lineHeight: 1.55
              }
            }
          ];
          if (idx < 3) {
            items.push({
              shape_id: `s5_arrow_${idx + 1}`,
              type: "line",
              name: `\u6D41\u7A0B\u7BAD\u5934${idx + 1}`,
              role: "decoration",
              bounds: { x: node.x + 202, y: 244, w: 20, h: 2 },
              zIndex: 30 + idx,
              line: {
                x1: node.x + 202,
                y1: 245,
                x2: node.x + 222,
                y2: 245,
                lineType: "arrow",
                color: "38E8D4",
                width: 2
              }
            });
          }
          return items;
        }),
        {
          shape_id: "s5_protocol_bar",
          type: "shape",
          name: "\u534F\u8BAE\u6458\u8981\u680F",
          role: "callout",
          bounds: { x: 42, y: 386, w: 876, h: 92 },
          zIndex: 40,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 },
          text: {
            content: "\u5DE5\u7A0B\u4FDD\u969C\uFF1A\u5168\u94FE\u8DEF\u7EDF\u4E00\u91C7\u7528 960 \xD7 540 pt \u903B\u8F91\u753B\u5E03\uFF081 pt = 12700 EMU\uFF09\uFF0Cpage_index / shape_index / table row-col \u5168\u7A0B 0-based\uFF0C\u65E0\u9700\u4EFB\u4F55\u4E0B\u6807\u6362\u7B97\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "CBD5E1",
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(5)
      ]
    }),
    // Page 6 (page_index = 5): Default Active Slide! Grouped Bar Chart + 70%+ KPI Insight
    reindexSlide({
      slide_id: "slide_6",
      title: "\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u4E0E Token \u4EF7\u503C\u7ED3\u6784",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u3010\u7B2C 6 \u9875\u91CD\u70B9\u8BB2\u89E3\u3011\u4ECE 2023 Q4 \u5230 2026 E\uFF0C\u5B9E\u65F6\u63A8\u7406\u4E0E\u591A\u667A\u80FD\u4F53\u534F\u540C\u7B97\u529B\u5360\u6BD4\u7531 32% \u8DC3\u5347\u81F3 76%\uFF0C\u8DE8\u8FC7 70%+ \u5173\u952E\u4E34\u754C\u70B9\u3002\u5EFA\u8BAE\u7528\u9F20\u6807\u5F00\u542F\u53F3\u4E0A\u89D2\u201C\u81EA\u7531\u6846\u9009\u6A21\u5F0F\u201D\u6846\u9009\u5DE6\u4FA7\u67F1\u72B6\u56FE\u6216\u53F3\u4FA7 70%+ \u5361\u7247\uFF0C\u6D4B\u8BD5 AI \u7CBE\u51C6\u6539\u8272\u6216\u6539\u6570\u636E\u3002",
      elements: [
        ...makeHeaderElements(
          6,
          "CHAPTER 02 \xB7 WORKLOAD & VALUE SHIFT",
          "\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u4E0E Token \u4EF7\u503C\u7ED3\u6784",
          "2023\u20132026 \u5E74\u5168\u5C40\u7B97\u529B\u5206\u914D\u4E2D\u201C\u957F\u601D\u7EF4\u94FE\u63A8\u7406\u201D\u4E0E\u201C\u591A\u667A\u80FD\u4F53\u534F\u540C\u201D\u5360\u6BD4\u663E\u8457\u62AC\u5347"
        ),
        {
          shape_id: "s6_chart_card",
          type: "shape",
          name: "\u56FE\u8868\u80CC\u666F\u5BB9\u5668",
          role: "decoration",
          bounds: { x: 42, y: 112, w: 560, h: 326 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s6_chart_workload",
          type: "chart",
          name: "\u9884\u8BAD\u7EC3\u4E0E\u63A8\u7406\u7B97\u529B\u5360\u6BD4\u67F1\u72B6\u56FE",
          role: "chart",
          bounds: { x: 58, y: 126, w: 528, h: 298 },
          zIndex: 4,
          chart: {
            chartType: "bar",
            title: "\u5168\u5C40\u6570\u636E\u4E2D\u5FC3 AI \u7B97\u529B\u8D1F\u8F7D\u7ED3\u6784\u6F14\u8FDB\uFF08%\uFF09",
            categories: ["2023 Q4", "2024 Q4", "2025 Q4", "2026 E"],
            series: [
              {
                name: "\u9884\u8BAD\u7EC3\u7B97\u529B\u5360\u6BD4",
                values: [68, 52, 34, 24],
                color: "846BFF"
              },
              {
                name: "\u5B9E\u65F6\u63A8\u7406\u4E0E Agent \u5360\u6BD4",
                values: [32, 48, 66, 76],
                color: "38E8D4"
              }
            ],
            showLegend: true,
            showGridlines: true,
            showDataLabels: true,
            yAxisMax: 100,
            yAxisStep: 25,
            unit: "%"
          }
        },
        {
          shape_id: "s6_kpi_card",
          type: "shape",
          name: "\u53F3\u4FA7 KPI \u6D1E\u5BDF\u5361\u7247",
          role: "kpi",
          bounds: { x: 622, y: 112, w: 296, h: 326 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "264058", width: 1.2 }
        },
        {
          shape_id: "s6_kpi_badge",
          type: "shape",
          name: "\u6D1E\u5BDF\u5FBD\u7AE0",
          role: "badge",
          bounds: { x: 644, y: 132, w: 96, h: 24 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "132F3B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "KEY INSIGHT",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 9,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s6_kpi_70pct",
          type: "text",
          name: "\u6838\u5FC3\u6307\u6807 70%+",
          role: "kpi",
          bounds: { x: 644, y: 164, w: 252, h: 72 },
          zIndex: 7,
          text: {
            content: "70%+",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 54,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s6_kpi_headline",
          type: "text",
          name: "\u6D1E\u5BDF\u4E3B\u7ED3\u8BBA",
          role: "body",
          bounds: { x: 644, y: 240, w: 252, h: 44 },
          zIndex: 8,
          text: {
            content: "2026 \u5E74\u63A8\u7406\u4FA7\u7B97\u529B\u9700\u6C42\u5C06\u8DE8\u8FC7\u4E03\u6210\u4E34\u754C\u70B9",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "top",
            lineHeight: 1.35
          }
        },
        {
          shape_id: "s6_kpi_bullets",
          type: "text",
          name: "\u6D1E\u5BDF\u8981\u70B9\u5217\u8868",
          role: "body",
          bounds: { x: 644, y: 294, w: 252, h: 126 },
          zIndex: 9,
          text: {
            content: "\u2022 \u601D\u8003\u94FE\u6269\u5BB9\uFF1A\u5355\u6B21\u590D\u6742\u4EFB\u52A1\u63A8\u7406 Token \u6D88\u8017\u8F83 2024 \u5E74\u63D0\u5347 6.4 \u500D\n\u2022 \u5DE5\u5177\u591A\u8F6E\u53CD\u9988\uFF1A\u4EE3\u7801\u4E0E\u6587\u6863\u7F16\u8F91\u5668\u9AD8\u9891\u5F80\u8FD4\u62C9\u52A8\u9AD8\u5E76\u53D1\u5C0F\u5305\u9700\u6C42\n\u2022 \u4EF7\u503C\u8FC1\u79FB\uFF1A\u9AD8\u9644\u52A0\u503C\u8F93\u51FA\u96C6\u4E2D\u5728\u7ED3\u6784\u5316\u5DE5\u5177\u6267\u884C\u4E0E\u8D28\u91CF\u6821\u9A8C",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 11,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.55
          }
        },
        {
          shape_id: "s6_verdict_bar",
          type: "shape",
          name: "\u5E95\u90E8\u6838\u5FC3\u5224\u65AD\u6761",
          role: "callout",
          bounds: { x: 42, y: 454, w: 876, h: 46 },
          zIndex: 10,
          shapeType: "roundRect",
          cornerRadius: 8,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "846BFF", width: 1 },
          text: {
            content: "\u6838\u5FC3\u5224\u65AD\uFF1A\u7B97\u529B\u5EFA\u8BBE\u91CD\u5FC3\u6B63\u4ECE\u201C\u5355\u6B21\u5343\u4EBF\u53C2\u6570\u8BAD\u7EC3\u201D\u8F6C\u5411\u201C\u4F4E\u5EF6\u8FDF\u9AD8\u5E76\u53D1\u63A8\u7406\u96C6\u7FA4\u4E0E\u7AEF\u4FA7\u534F\u540C\u8C03\u5EA6\u201D\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "E2E8F0",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(6)
      ]
    }),
    // Page 7: Comparison Table
    reindexSlide({
      slide_id: "slide_7",
      title: "\u7AEF\u4E91\u6DF7\u5408\u63A8\u7406\u90E8\u7F72\u6A21\u5F0F\u5BF9\u6BD4",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u7AEF\u3001\u8FB9\u3001\u4E91\u4E09\u5C42\u534F\u540C\u90E8\u7F72\uFF1A\u5C40\u90E8\u9690\u79C1\u68C0\u7D22\u4E0E\u754C\u9762\u9009\u533A\u7D22\u5F15\u653E\u5728\u7AEF\u4FA7 NPU\uFF0C\u5E38\u89C4\u591A\u6B65\u7F16\u6392\u7531\u8FB9\u7F18/\u4E91\u7AEF\u5F39\u6027\u627F\u63A5\u3002",
      elements: [
        ...makeHeaderElements(
          7,
          "DEPLOYMENT MATRIX \xB7 HYBRID TOPOLOGY",
          "\u7AEF\u4E91\u6DF7\u5408\u63A8\u7406\u90E8\u7F72\u67B6\u6784\u5BF9\u6BD4\u8BC4\u4F30",
          "\u7EFC\u5408\u9996\u5305\u5EF6\u8FDF\u3001\u6570\u636E\u9690\u79C1\u3001\u5E76\u53D1\u5F39\u6027\u4E0E\u5355\u6B21\u8C03\u7528\u6210\u672C\u56DB\u7EF4\u6307\u6807"
        ),
        {
          shape_id: "s7_comparison_table",
          type: "table",
          name: "\u7AEF\u4E91\u90E8\u7F72\u5BF9\u6BD4\u8868",
          role: "table",
          bounds: { x: 42, y: 122, w: 876, h: 274 },
          zIndex: 4,
          table: {
            rows: 5,
            cols: 5,
            headerBg: "17223B",
            zebraBg: "0E1526",
            borderColor: "22304A",
            cells: [
              [
                { text: "\u8BC4\u4F30\u7EF4\u5EA6", bold: true, fontColor: "38E8D4", bgColor: "17223B", align: "left" },
                { text: "\u7EAF\u7AEF\u4FA7 NPU", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "\u4F01\u4E1A\u8FB9\u7F18\u5FAE\u96C6\u7FA4", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "\u4E91\u7AEF\u65D7\u8230\u63A8\u7406\u96C6\u7FA4", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "DSH \u7AEF\u4E91\u6DF7\u5408\u6A21\u5F0F", bold: true, fontColor: "38E8D4", bgColor: "132A38", align: "center" }
              ],
              [
                { text: "\u9996\u5305\u54CD\u5E94\u5EF6\u8FDF (TTFT)", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "15 ~ 35 ms", fontColor: "CBD5E1", align: "center" },
                { text: "60 ~ 140 ms", fontColor: "CBD5E1", align: "center" },
                { text: "280 ~ 650 ms", fontColor: "CBD5E1", align: "center" },
                { text: "< 80 ms\uFF08\u7AEF\u4FA7\u8DEF\u7531\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ],
              [
                { text: "\u590D\u6742\u5DE5\u5177\u89C4\u5212\u51C6\u786E\u7387", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "74.2%", fontColor: "94A3B8", align: "center" },
                { text: "86.8%", fontColor: "CBD5E1", align: "center" },
                { text: "96.4%", fontColor: "CBD5E1", align: "center" },
                { text: "96.1%\uFF08\u6309\u9700\u5347\u6863\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ],
              [
                { text: "\u672C\u5730\u6587\u6863\u9690\u79C1\u4FDD\u62A4", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "\u5B8C\u5168\u79BB\u7EBF\u4E0D\u51FA\u57DF", fontColor: "CBD5E1", align: "center" },
                { text: "\u5185\u7F51\u9694\u79BB", fontColor: "CBD5E1", align: "center" },
                { text: "\u4F9D\u8D56\u4F20\u8F93\u52A0\u5BC6", fontColor: "94A3B8", align: "center" },
                { text: "\u6700\u5C0F\u9009\u533A\u5207\u7247\u8131\u654F", bold: true, fontColor: "846BFF", align: "center" }
              ],
              [
                { text: "\u7EFC\u5408\u6BCF\u5343\u6B21\u7F16\u8F91\u6210\u672C", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "\u7535\u8D39\u7EA7\uFF08\u8FD1\u96F6\u8FB9\u9645\uFF09", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE51.8 / \u5343\u6B21", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE54.6 / \u5343\u6B21", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE51.4 / \u5343\u6B21\uFF08\u6700\u4F18\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ]
            ]
          }
        },
        {
          shape_id: "s7_takeaway",
          type: "shape",
          name: "\u8868\u683C\u7ED3\u8BBA\u5361",
          role: "callout",
          bounds: { x: 42, y: 416, w: 876, h: 70 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 },
          text: {
            content: "\u67B6\u6784\u5EFA\u8BAE\uFF1A\u901A\u8FC7\u9009\u533A\u5207\u7247\u53EA\u5411\u4E91\u7AEF\u6A21\u578B\u53D1\u9001\u547D\u4E2D\u5143\u7D20 JSON\uFF08\u7EA6 0.5 KB\uFF09\uFF0C\u65E2\u4FDD\u62A4\u5168\u6587\u9690\u79C1\uFF0C\u53C8\u5C06\u63A8\u7406\u6210\u672C\u538B\u7F29 68% \u4EE5\u4E0A\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(7)
      ]
    }),
    // Page 8: Market Forecast Line Chart
    reindexSlide({
      slide_id: "slide_8",
      title: "\u5E02\u573A\u9884\u6D4B\uFF1A\u667A\u80FD\u4F53\u8C03\u7528\u89C4\u6A21\u4E0E\u6210\u672C\u66F2\u7EBF",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u6298\u7EBF\u56FE\u6E05\u6670\u5C55\u793A\u4E86\u526A\u5200\u5DEE\u6548\u5E94\uFF1A\u4F01\u4E1A\u7EA7\u667A\u80FD\u4F53\u65E5\u5747\u8C03\u7528\u91CF\u6307\u6570\u7EA7\u589E\u957F\uFF0C\u800C\u6BCF\u767E\u4E07\u63A8\u7406 Token \u4EF7\u683C\u6301\u7EED\u4E0B\u63A2\u3002",
      elements: [
        ...makeHeaderElements(
          8,
          "MARKET FORECAST \xB7 SCALING ECONOMICS",
          "\u4F01\u4E1A\u7EA7\u667A\u80FD\u4F53\u8C03\u7528\u6307\u6570\u4E0E\u8FB9\u9645\u6210\u672C\u526A\u5200\u5DEE",
          "2023\u20132027 \u5E74\u5355\u4F4D\u63A8\u7406\u6210\u672C\u4E0B\u964D\u91CA\u653E\u4E07\u4EBF\u7EA7\u684C\u9762\u5DE5\u4F5C\u6D41\u81EA\u52A8\u5316\u9700\u6C42"
        ),
        {
          shape_id: "s8_chart_card",
          type: "shape",
          name: "\u6298\u7EBF\u56FE\u5361\u7247",
          role: "decoration",
          bounds: { x: 42, y: 114, w: 616, h: 368 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s8_line_chart",
          type: "chart",
          name: "\u667A\u80FD\u4F53\u8C03\u7528\u4E0E\u6210\u672C\u8D8B\u52BF\u6298\u7EBF\u56FE",
          role: "chart",
          bounds: { x: 58, y: 128, w: 584, h: 340 },
          zIndex: 4,
          chart: {
            chartType: "line",
            title: "2023\u20132027 \u8C03\u7528\u6307\u6570 vs \u63A8\u7406\u6210\u672C\u6307\u6570\uFF08\u57FA\u671F 2023 = 100\uFF09",
            categories: ["2023", "2024", "2025", "2026 E", "2027 E"],
            series: [
              {
                name: "\u684C\u9762\u667A\u80FD\u4F53\u8C03\u7528\u6307\u6570",
                values: [100, 185, 340, 590, 880],
                color: "38E8D4"
              },
              {
                name: "\u63A8\u7406\u5355\u4F4D\u6210\u672C\u6307\u6570",
                values: [100, 62, 38, 22, 14],
                color: "846BFF"
              }
            ],
            showLegend: true,
            showGridlines: true,
            showDataLabels: true
          }
        },
        {
          shape_id: "s8_side_stat_1",
          type: "shape",
          name: "\u5E74\u590D\u5408\u589E\u901F\u5361",
          role: "kpi",
          bounds: { x: 678, y: 114, w: 240, h: 174 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "72.4%\n\n\u667A\u80FD\u4F53\u5DE5\u5177\u8C03\u7528\u91CF 4 \u5E74 CAGR",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s8_side_stat_2",
          type: "shape",
          name: "\u6210\u672C\u964D\u5E45\u5361",
          role: "kpi",
          bounds: { x: 678, y: 308, w: 240, h: 174 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "846BFF", width: 1 },
          text: {
            content: "86%\n\n\u81F3 2027 \u5E74\u5355\u6B21\u63A8\u7406\u6210\u672C\u9884\u671F\u964D\u5E45",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "846BFF",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(8)
      ]
    }),
    // Page 9: Protocol & Three Entry Pillars
    reindexSlide({
      slide_id: "slide_9",
      title: "\u684C\u9762\u63D2\u4EF6\u5DE5\u7A0B\u6807\u51C6\uFF1A\u4E09\u5165\u53E3\u4E0E\u7A7A\u95F4\u7D22\u5F15",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u4ECB\u7ECD DSH Desktop \u63D2\u4EF6\u7684\u4E09\u4E00\u81F4\u5165\u53E3\u8BBE\u8BA1\u4E0E tdoc-selection:// \u9009\u533A\u82AF\u7247\u901A\u4FE1\u534F\u8BAE\u3002",
      elements: [
        ...makeHeaderElements(
          9,
          "ENGINEERING STANDARD \xB7 WORKSPACE PROTOCOL",
          "\u529E\u516C\u667A\u80FD\u4F53\u63D2\u4EF6\u4E09\u5927\u6838\u5FC3\u80FD\u529B\u652F\u67F1",
          "\u4EE5\u53EF\u7EC4\u5408\u7684 Cordis \u63D2\u4EF6\u67B6\u6784\u7EDF\u4E00\u5BF9\u63A5\u670D\u52A1\u7AEF\u5DE5\u5177\u96C6\u4E0E\u684C\u9762\u4EA4\u4E92\u4FA7\u680F"
        ),
        ...[
          {
            x: 42,
            badge: "PILLAR 01",
            title: "\u4E09\u5165\u53E3\u65E0\u611F\u534F\u540C",
            items: "\u2022 \u5BF9\u8BDD\u6D41 .pptx \u4EA7\u7269\u5361\u7247\u4E00\u952E\u5524\u8D77\n\u2022 \u53F3\u4FA7\u591A\u6807\u7B7E\u680F + \u65B0\u5EFA/\u5BFC\u5165\n\u2022 \u8F93\u5165\u6846\u9009\u533A\u82AF\u7247\u70B9\u51FB\u7CBE\u51C6\u56DE\u8DF3",
            border: "38E8D4"
          },
          {
            x: 344,
            badge: "PILLAR 02",
            title: "\u81EA\u7531\u6846\u9009\u7A7A\u95F4\u7D22\u5F15",
            items: "\u2022 960\xD7540 pt \u77E9\u5F62\u76F8\u4EA4\u67E5\u8BE2\n\u2022 \u81EA\u52A8\u8BA1\u7B97 overlap_ratio \u91CD\u53E0\u5EA6\n\u2022 \u667A\u80FD\u63A8\u8350\u4E0B\u4E00\u6B65 slide_* \u5DE5\u5177",
            border: "846BFF"
          },
          {
            x: 646,
            badge: "PILLAR 03",
            title: "OOXML \u65E0\u635F\u53CC\u5C42\u5C01\u88C5",
            items: "\u2022 \u5B8C\u6574\u4EA7\u51FA\u6807\u51C6 slides/notes XML\n\u2022 \u5185\u5D4C ppt/dshStudio/index.json\n\u2022 \u517C\u987E\u5916\u90E8 Office \u6253\u5F00\u4E0E\u7F16\u8F91\u4FDD\u771F",
            border: "F59E0B"
          }
        ].flatMap((col, idx) => [
          {
            shape_id: `s9_card_${idx + 1}`,
            type: "shape",
            name: col.title,
            role: "body",
            bounds: { x: col.x, y: 132, w: 272, h: 330 },
            zIndex: 5 + idx * 4,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: col.border, width: 1.2 }
          },
          {
            shape_id: `s9_badge_${idx + 1}`,
            type: "text",
            name: col.badge,
            role: "badge",
            bounds: { x: col.x + 20, y: 154, w: 232, h: 22 },
            zIndex: 6 + idx * 4,
            text: {
              content: col.badge,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: col.border,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s9_title_${idx + 1}`,
            type: "text",
            name: `${col.title}\u6807\u9898`,
            role: "body",
            bounds: { x: col.x + 20, y: 186, w: 232, h: 34 },
            zIndex: 7 + idx * 4,
            text: {
              content: col.title,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 17,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s9_items_${idx + 1}`,
            type: "text",
            name: `${col.title}\u5217\u8868`,
            role: "body",
            bounds: { x: col.x + 20, y: 236, w: 232, h: 200 },
            zIndex: 8 + idx * 4,
            text: {
              content: col.items,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12.5,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "top",
              lineHeight: 1.8
            }
          }
        ]),
        ...makeFooterElements(9)
      ]
    }),
    // Page 10: Industry Scenario Pie Chart
    reindexSlide({
      slide_id: "slide_10",
      title: "\u884C\u4E1A\u843D\u5730\u573A\u666F\u7B97\u529B\u5206\u5E03",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u4EE3\u7801\u7814\u53D1\u3001\u529E\u516C\u6587\u6863\u7F16\u6392\u4E0E\u6570\u636E\u5206\u6790\u5408\u8BA1\u8D21\u732E\u4E86\u8D85\u8FC7\u4E03\u6210\u7684\u684C\u9762\u667A\u80FD\u4F53\u9AD8\u9891\u63A8\u7406\u573A\u666F\u3002",
      elements: [
        ...makeHeaderElements(
          10,
          "ADOPTION MIX \xB7 VERTICAL SCENARIOS",
          "2026 \u4F01\u4E1A\u684C\u9762\u667A\u80FD\u4F53\u9AD8\u9891\u5E94\u7528\u573A\u666F\u5360\u6BD4",
          "\u9AD8\u9891\u4EA4\u4E92\u578B\u77E5\u8BC6\u5DE5\u4F5C\u6D41\u6B63\u7387\u5148\u8DD1\u901A\u4EBA\u673A\u534F\u540C ROI \u6B63\u5FAA\u73AF"
        ),
        {
          shape_id: "s10_pie_card",
          type: "shape",
          name: "\u997C\u56FE\u5BB9\u5668",
          role: "decoration",
          bounds: { x: 42, y: 118, w: 496, h: 364 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s10_pie_chart",
          type: "chart",
          name: "\u573A\u666F\u5360\u6BD4\u997C\u56FE",
          role: "chart",
          bounds: { x: 58, y: 132, w: 464, h: 336 },
          zIndex: 4,
          chart: {
            chartType: "pie",
            title: "\u9AD8\u9891\u63A8\u7406\u4EFB\u52A1\u573A\u666F\u5206\u5E03\uFF08%\uFF09",
            categories: ["\u4EE3\u7801\u7814\u53D1\u4E0E\u8C03\u8BD5", "\u6F14\u793A\u6587\u7A3F\u4E0E\u6587\u6863\u7CBE\u4FEE", "\u5546\u4E1A\u6570\u636E\u5206\u6790", "\u5BA2\u670D\u4E0E\u8FD0\u8425\u534F\u540C"],
            series: [
              {
                name: "\u5360\u6BD4",
                values: [36, 28, 22, 14],
                color: "38E8D4"
              }
            ],
            showLegend: true,
            showDataLabels: true,
            unit: "%"
          }
        },
        {
          shape_id: "s10_insight_box",
          type: "shape",
          name: "\u573A\u666F\u6D1E\u5BDF\u5361\u7247",
          role: "callout",
          bounds: { x: 558, y: 118, w: 360, h: 364 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s10_insight_title",
          type: "text",
          name: "\u91CD\u70B9\u8D5B\u9053\u8BF4\u660E\u6807\u9898",
          role: "body",
          bounds: { x: 582, y: 142, w: 312, h: 32 },
          zIndex: 6,
          text: {
            content: "\u4E3A\u4EC0\u4E48\u201C\u6587\u6863\u7CBE\u4FEE\u201D\u8DC3\u5C45\u7B2C\u4E8C\uFF1F",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 17,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s10_insight_text",
          type: "text",
          name: "\u91CD\u70B9\u8D5B\u9053\u8BF4\u660E\u6B63\u6587",
          role: "body",
          bounds: { x: 582, y: 188, w: 312, h: 270 },
          zIndex: 7,
          text: {
            content: "1. \u6240\u89C1\u5373\u6240\u5F97\u7684\u753B\u5E03\u53CD\u9988\uFF1APPT/\u6587\u6863\u4FEE\u6539\u7ED3\u679C\u53EF\u5728 1 \u79D2\u5185\u53EF\u89C6\u5316\u6821\u9A8C\u3002\n\n2. \u5C40\u90E8\u4FEE\u6539\u521A\u9700\u6781\u5F3A\uFF1A90% \u7684\u65E5\u5E38\u5DE5\u4F5C\u4E0D\u662F\u201C\u4ECE\u96F6\u751F\u6210\u201D\uFF0C\u800C\u662F\u4FEE\u6539\u67D0\u5F20\u56FE\u8868\u914D\u8272\u3001\u8C03\u6574\u67D0\u6BB5\u5B57\u4F53\u6216\u66F4\u65B0\u5B63\u5EA6\u6570\u636E\u3002\n\n3. \u9009\u533A\u8BED\u4E49\u7ED1\u5B9A\uFF1A\u5C06\u81EA\u7531\u6846\u9009\u533A\u57DF\u76F4\u63A5\u6620\u5C04\u5230\u540E\u7AEF\u539F\u5B50\u5DE5\u5177\uFF0C\u6D88\u9664\u6A21\u578B\u201C\u5E7B\u89C9\u6539\u9519\u9875\u201D\u7684\u75DB\u70B9\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12.5,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "top",
            lineHeight: 1.65
          }
        },
        ...makeFooterElements(10)
      ]
    }),
    // Page 11: Roadmap
    reindexSlide({
      slide_id: "slide_11",
      title: "2026 \u5E74\u5EA6\u6F14\u8FDB\u4E0E\u5B9E\u65BD\u8DEF\u7EBF\u56FE",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u56DB\u4E2A\u5B63\u5EA6\u7684\u6F14\u8FDB\u8DEF\u5F84\u6E05\u6670\u53EF\u843D\u5730\uFF1AQ1 \u6253\u901A\u5DE5\u5177\u57FA\u5EA7\uFF0CQ2 \u843D\u5730\u6DF7\u5408\u8DEF\u7531\uFF0CQ3 \u5B8C\u5584\u591A\u6587\u6863\u8054\u52A8\uFF0CQ4 \u5B9E\u73B0\u4F01\u4E1A\u7EA7\u81EA\u4E3B\u4F18\u5316\u3002",
      elements: [
        ...makeHeaderElements(
          11,
          "ROADMAP \xB7 2026 EXECUTION PLAN",
          "2026 Q1\u2013Q4 \u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u5DE5\u7A0B\u5316\u8DEF\u7EBF\u56FE",
          "\u5206\u9636\u6BB5\u5B8C\u6210\u539F\u5B50\u5DE5\u5177\u57FA\u5EA7\u3001\u7AEF\u4E91\u63A8\u7406\u8C03\u5EA6\u4E0E\u7EC4\u7EC7\u7EA7\u5DE5\u4F5C\u6D41\u95ED\u73AF"
        ),
        ...[
          {
            q: "2026 Q1",
            title: "\u63D2\u4EF6\u57FA\u5EA7\u4E0E\u5DE5\u5177\u7EDF\u4E00",
            desc: "\u4E0A\u7EBF Cordis \u53CC\u9762\u63D2\u4EF6\u300132+ slide_* \u539F\u5B50\u5DE5\u5177\u53CA 0-based \u7A7A\u95F4\u7D22\u5F15\u534F\u8BAE\u3002",
            x: 42,
            y: 136,
            color: "38E8D4"
          },
          {
            q: "2026 Q2",
            title: "\u7AEF\u4E91\u5206\u5C42\u63A8\u7406\u8C03\u5EA6",
            desc: "\u5B9E\u73B0\u9AD8\u9891\u9009\u533A\u95EE\u7B54\u7AEF\u4FA7\u6BEB\u79D2\u54CD\u5E94\uFF0C\u590D\u6742\u6392\u7248\u751F\u6210\u52A8\u6001\u8DEF\u7531\u81F3\u9AD8\u63A8\u7406\u96C6\u7FA4\u3002",
            x: 266,
            y: 190,
            color: "846BFF"
          },
          {
            q: "2026 Q3",
            title: "\u8DE8\u6587\u6863\u591A\u6A21\u6001\u534F\u540C",
            desc: "\u6253\u901A\u8868\u683C/\u6587\u6863/PPT \u4E4B\u95F4\u7684\u6570\u636E\u8054\u52A8\u66F4\u65B0\u4E0E\u54C1\u724C DESIGN.md \u81EA\u52A8\u5408\u89C4\u5DE1\u68C0\u3002",
            x: 490,
            y: 244,
            color: "38BDF8"
          },
          {
            q: "2026 Q4",
            title: "\u81EA\u9002\u5E94\u7EC4\u7EC7\u77E5\u8BC6\u98DE\u8F6E",
            desc: "\u57FA\u4E8E\u5386\u53F2 AI \u7F16\u8F91\u4E0E\u64A4\u9500\u504F\u597D\u65E5\u5FD7\uFF0C\u81EA\u52A8\u6C89\u6DC0\u56E2\u961F\u4E13\u5C5E\u89C6\u89C9\u6A21\u677F\u4E0E\u63D0\u793A\u8BCD\u7B56\u7565\u3002",
            x: 714,
            y: 298,
            color: "F59E0B"
          }
        ].flatMap((m, idx) => [
          {
            shape_id: `s11_q${idx + 1}_card`,
            type: "shape",
            name: `${m.q}\u91CC\u7A0B\u7891`,
            role: "body",
            bounds: { x: m.x, y: m.y, w: 204, h: 176 },
            zIndex: 5 + idx * 3,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: m.color, width: 1.2 }
          },
          {
            shape_id: `s11_q${idx + 1}_tag`,
            type: "text",
            name: `${m.q}\u65F6\u95F4\u6807\u7B7E`,
            role: "badge",
            bounds: { x: m.x + 16, y: m.y + 16, w: 172, h: 24 },
            zIndex: 6 + idx * 3,
            text: {
              content: `${m.q} \xB7 ${m.title}`,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12,
              fontColor: m.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s11_q${idx + 1}_desc`,
            type: "text",
            name: `${m.q}\u8BE6\u60C5`,
            role: "body",
            bounds: { x: m.x + 16, y: m.y + 52, w: 172, h: 108 },
            zIndex: 7 + idx * 3,
            text: {
              content: m.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11.5,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "top",
              lineHeight: 1.55
            }
          }
        ]),
        ...makeFooterElements(11)
      ]
    }),
    // Page 12: Summary & Closing
    reindexSlide({
      slide_id: "slide_12",
      title: "\u603B\u7ED3\u4E0E\u884C\u52A8\u5EFA\u8BAE",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 400 },
      notes: "\u603B\u7ED3\u4E09\u6761\u7ACB\u5373\u843D\u5730\u7684\u884C\u52A8\u5EFA\u8BAE\uFF0C\u5E76\u9080\u8BF7\u4E0E\u4F1A\u56E2\u961F\u5C31\u63A8\u7406\u57FA\u7840\u8BBE\u65BD\u9884\u7B97\u548C\u63D2\u4EF6\u8BD5\u70B9\u573A\u666F\u63D0\u95EE\u8BA8\u8BBA\u3002",
      elements: [
        ...makeHeaderElements(
          12,
          "CONCLUSION \xB7 STRATEGIC ACTIONS",
          "\u603B\u7ED3\uFF1A\u628A\u63E1\u63A8\u7406\u65F6\u4EE3\u7684\u4E09\u5927\u786E\u5B9A\u6027\u673A\u4F1A",
          "\u4EE5\u9AD8\u8D28\u91CF\u4E0A\u4E0B\u6587\u534F\u8BAE\u4E0E\u53EF\u9006\u4EBA\u673A\u534F\u4F5C\u754C\u9762\uFF0C\u6700\u5927\u5316\u91CA\u653E\u7B97\u529B\u6295\u8D44\u56DE\u62A5"
        ),
        ...[
          {
            y: 126,
            idx: "01",
            title: "\u6309 70%+ \u63A8\u7406\u5360\u6BD4\u91CD\u6784\u7B97\u529B\u9884\u7B97\u7ED3\u6784",
            desc: "\u4F18\u5148\u6269\u5BB9\u9AD8\u663E\u5B58\u5E26\u5BBD\u63A8\u7406\u5361\u4E0E KV-Cache \u6C60\u5316\u80FD\u529B\uFF0C\u964D\u4F4E\u957F\u4E0A\u4E0B\u6587\u591A\u8F6E\u5BF9\u8BDD\u7684\u5C3E\u5EF6\u8FDF\u3002",
            color: "38E8D4"
          },
          {
            y: 234,
            idx: "02",
            title: "\u5168\u9762\u63A8\u884C\u201C\u9009\u533A\u5373\u4E0A\u4E0B\u6587\u201D\u4EA4\u4E92\u6807\u51C6",
            desc: "\u5728\u684C\u9762\u529E\u516C\u63D2\u4EF6\u4E2D\u6807\u914D\u81EA\u7531\u6846\u9009\u4E0E 0-based \u5143\u7D20\u7D22\u5F15\uFF0C\u8BA9\u7528\u6237\u4E0E Agent \u6240\u6307\u5373\u6240\u5F97\u3002",
            color: "846BFF"
          },
          {
            y: 342,
            idx: "03",
            title: "\u5EFA\u7ACB DESIGN.md \u5951\u7EA6\u95E8\u7981\u4E0E AI \u7248\u672C\u64A4\u9500\u6808",
            desc: "\u4EE5\u5DE5\u7A0B\u7EA7\u7EA6\u675F\u5B88\u4F4F\u6392\u7248\u7F8E\u5B66\u5E95\u7EBF\uFF0C\u5E76\u7528\u53EF\u8FFD\u6EAF\u5FEB\u7167\u8D4B\u4E88\u7528\u6237\u5145\u5206\u7684\u63A7\u5236\u611F\u4E0E\u5B89\u5168\u611F\u3002",
            color: "F59E0B"
          }
        ].flatMap((row, idx) => [
          {
            shape_id: `s12_action_${idx + 1}`,
            type: "shape",
            name: `\u884C\u52A8\u5EFA\u8BAE${idx + 1}`,
            role: "body",
            bounds: { x: 42, y: Number(row.y), w: 876, h: 90 },
            zIndex: 5 + idx * 3,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `s12_action_title_${idx + 1}`,
            type: "text",
            name: `\u5EFA\u8BAE\u6807\u9898${idx + 1}`,
            role: "body",
            bounds: { x: 68, y: Number(row.y) + 14, w: 820, h: 28 },
            zIndex: 6 + idx * 3,
            text: {
              content: `${row.idx}  |  ${row.title}`,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 15,
              fontColor: row.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s12_action_desc_${idx + 1}`,
            type: "text",
            name: `\u5EFA\u8BAE\u63CF\u8FF0${idx + 1}`,
            role: "body",
            bounds: { x: 68, y: Number(row.y) + 46, w: 820, h: 32 },
            zIndex: 7 + idx * 3,
            text: {
              content: row.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "middle"
            }
          }
        ]),
        {
          shape_id: "s12_thanks",
          type: "text",
          name: "\u611F\u8C22\u4E0E Q&A",
          role: "footer",
          bounds: { x: 42, y: 454, w: 876, h: 38 },
          zIndex: 20,
          text: {
            content: "\u611F\u8C22\u8046\u542C \xB7 \u6B22\u8FCE\u6846\u9009\u4EFB\u610F\u9875\u9762\u5143\u7D20\u5411 DSH Agent \u63D0\u95EE\u6216\u53D1\u8D77\u7CBE\u51C6\u4FEE\u6539",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "94A3B8",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(12)
      ]
    })
  ];
  return {
    file_id: "deck_future_compute_2026",
    file_name: "\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5.pptx",
    file_path: "/workspace/\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5.pptx",
    aspect_ratio: ASPECT_RATIO_16_9,
    width_pt: SLIDE_CANVAS_WIDTH_PT,
    height_pt: SLIDE_CANVAS_HEIGHT_PT,
    theme_id: "deep-ocean-tech",
    design_md: SAMPLE_DESIGN_MD,
    version: 1,
    updated_at: 176383e7,
    slides,
    sections: [
      { section_id: "sec_1", title: "\u6838\u5FC3\u6D1E\u5BDF\u4E0E\u67B6\u6784", start_page_index: 0 },
      { section_id: "sec_2", title: "\u63A8\u7406\u8D1F\u8F7D\u4E0E\u7ECF\u6D4E\u6027", start_page_index: 5 },
      { section_id: "sec_3", title: "\u5DE5\u7A0B\u6807\u51C6\u4E0E\u8DEF\u7EBF\u56FE", start_page_index: 8 }
    ],
    comments: [],
    ai_edits: []
  };
}

// src/client/selection-bus.ts
var SelectionBus = class {
  blocks = [];
  dismissedKeys = /* @__PURE__ */ new Set();
  sentDedupCache = [];
  sentDedupSet = /* @__PURE__ */ new Set();
  wakeupQueue = [];
  wakeupTimer = null;
  sendHandler = null;
  listeners = /* @__PURE__ */ new Set();
  sequenceCounter = 1;
  eventListeners = /* @__PURE__ */ new Map();
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  notify() {
    for (const fn of this.listeners) {
      fn();
    }
  }
  on(eventName, handler) {
    let set = this.eventListeners.get(eventName);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      this.eventListeners.set(eventName, set);
    }
    set.add(handler);
    return () => {
      set?.delete(handler);
    };
  }
  emit(eventName, payload) {
    const set = this.eventListeners.get(eventName);
    if (set) {
      for (const fn of set) {
        fn(payload);
      }
    }
    if (eventName === SELECTION_EVENT_CHANGED && payload && typeof payload === "object") {
      this.handleSelectionChanged(payload);
    } else if (eventName === SELECTION_EVENT_SEND && payload && typeof payload === "object") {
      this.handleSelectionSend(payload);
    }
  }
  nextSequence() {
    return this.sequenceCounter++;
  }
  getBlocks() {
    return this.blocks;
  }
  registerSendHandler(handler) {
    this.sendHandler = handler;
    if (handler && this.wakeupQueue.length > 0) {
      this.flushWakeupQueue();
    }
  }
  handleSelectionChanged(event) {
    const key = getDocumentSelectionBlockKey({
      documentResourceUri: event.documentResourceUri,
      rangeId: event.selection.rangeId,
      sequenceEpoch: event.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
      sequence: event.sequence
    });
    if (this.dismissedKeys.has(key)) {
      return null;
    }
    const pairId = event.selection.aiPrompt ? `pair_${event.selection.rangeId}` : void 0;
    this.blocks = syncDocumentSelectionContextBlock(this.blocks, event, {
      replaceExistingDocumentSelection: true,
      selectionPairId: pairId,
      selectionAutoPrompt: Boolean(event.selection.aiPrompt)
    });
    const latest = this.blocks[this.blocks.length - 1] ?? null;
    this.notify();
    return latest;
  }
  handleSelectionSend(event) {
    const key = getDocumentSelectionBlockKey({
      documentResourceUri: event.documentResourceUri,
      rangeId: event.selection.rangeId,
      sequenceEpoch: event.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
      sequence: event.sequence
    });
    if (this.sentDedupSet.has(key)) {
      return;
    }
    if (this.sendHandler) {
      this.dispatchSend(event, key);
      return;
    }
    this.wakeupQueue.push({
      id: key,
      event,
      retries: 0,
      createdAt: Date.now()
    });
    this.scheduleWakeupRetry();
  }
  scheduleWakeupRetry() {
    if (this.wakeupTimer !== null) return;
    this.wakeupTimer = setTimeout(() => {
      this.wakeupTimer = null;
      this.flushWakeupQueue();
    }, SELECTION_WAKEUP_RETRY_INTERVAL_MS);
  }
  flushWakeupQueue() {
    if (this.wakeupQueue.length === 0) return;
    if (!this.sendHandler) {
      const remaining = [];
      for (const item of this.wakeupQueue) {
        if (item.retries + 1 < SELECTION_WAKEUP_MAX_RETRIES) {
          remaining.push({ ...item, retries: item.retries + 1 });
        }
      }
      this.wakeupQueue = remaining;
      if (this.wakeupQueue.length > 0) {
        this.scheduleWakeupRetry();
      }
      return;
    }
    const items = [...this.wakeupQueue];
    this.wakeupQueue = [];
    for (const item of items) {
      if (!this.sentDedupSet.has(item.id)) {
        this.dispatchSend(item.event, item.id);
      }
    }
  }
  dispatchSend(event, key) {
    if (!this.sendHandler) return;
    this.recordSentKey(key);
    const block = createDocumentSelectionContextBlock(event, {
      selectionAutoPrompt: Boolean(event.selection.aiPrompt)
    });
    const prompt = event.selection.aiPrompt?.trim() || "\u8BF7\u57FA\u4E8E\u8BE5\u5E7B\u706F\u7247\u9009\u533A\u5185\u5BB9\u8FDB\u884C\u5206\u6790\u6216\u4F18\u5316\u3002";
    this.sendHandler({
      prompt,
      blocks: [block],
      event,
      _meta: { fileViewerTriggerSource: "keyboard_shortcut" }
    });
  }
  recordSentKey(key) {
    if (this.sentDedupSet.has(key)) return;
    this.sentDedupSet.add(key);
    this.sentDedupCache.push(key);
    if (this.sentDedupCache.length > SELECTION_SENT_DEDUP_CACHE_MAX) {
      const evicted = this.sentDedupCache.shift();
      if (evicted) this.sentDedupSet.delete(evicted);
    }
  }
  dismissBlock(block) {
    const key = getDocumentSelectionBlockKey(block);
    this.dismissedKeys.add(key);
    this.blocks = this.blocks.filter(
      (b) => getDocumentSelectionBlockKey(b) !== key && b._meta.rangeId !== block._meta.rangeId
    );
    this.notify();
  }
  clearBlocks() {
    if (this.blocks.length === 0) return;
    this.blocks = [];
    this.notify();
  }
  serializeBlocksForPrompt(userMessage, extraBlocks) {
    const active = extraBlocks ?? this.blocks;
    return renderTencentDocsSelectionPrompt(active, userMessage);
  }
};
var defaultSelectionBus = new SelectionBus();

// src/client/components/DocHeaderBar.tsx
var import_react4 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
function formatHistoryTime(ts) {
  try {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  } catch {
    return "";
  }
}
var DocHeaderBar = ({
  deck,
  isDirty,
  canUndo = false,
  canRedo = false,
  undoEntries = [],
  redoEntries = [],
  hasSavedBaseline = false,
  onRename,
  onLocateFolder,
  onUndo,
  onRedo,
  onJumpHistory,
  onSave,
  onRevertToSaved,
  onExportPptx,
  onOpenExternal,
  onStartSlideshow,
  onUndoAiEdit,
  onInspectDeckIndex,
  onShare
}) => {
  const [editing, setEditing] = (0, import_react4.useState)(false);
  const [draftName, setDraftName] = (0, import_react4.useState)(deck.file_name);
  const [moreOpen, setMoreOpen] = (0, import_react4.useState)(false);
  const [historyOpen, setHistoryOpen] = (0, import_react4.useState)(false);
  const commitName = () => {
    setEditing(false);
    const trimmed = draftName.trim();
    if (trimmed && trimmed !== deck.file_name) {
      const normalized = trimmed.toLowerCase().endsWith(".pptx") ? trimmed : `${trimmed}.pptx`;
      onRename(normalized);
    }
  };
  const activeAiEdits = deck.ai_edits.filter((e) => !e.reverted).slice(-6).reverse();
  const nextUndo = undoEntries[0];
  const nextRedo = redoEntries[0];
  const undoTitle = nextUndo ? `\u64A4\u9500\uFF1A${nextUndo.label}\uFF08\u8FD8\u53EF\u64A4\u9500 ${undoEntries.length} \u6B65\uFF09(Ctrl+Z)` : "\u64A4\u9500\u624B\u52A8\u4FEE\u6539 (Ctrl+Z)";
  const redoTitle = nextRedo ? `\u91CD\u505A\uFF1A${nextRedo.label}\uFF08\u8FD8\u53EF\u91CD\u505A ${redoEntries.length} \u6B65\uFF09(Ctrl+Y)` : "\u91CD\u505A\u624B\u52A8\u4FEE\u6539 (Ctrl+Y)";
  const redoDisplayOrder = [...redoEntries].reverse();
  const hasAnyManualHistory = undoEntries.length > 0 || redoEntries.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-doc-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-doc-title-group", children: [
      editing ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "input",
        {
          className: "ppt-doc-name-input",
          autoFocus: true,
          value: draftName,
          onChange: (e) => setDraftName(e.target.value),
          onBlur: commitName,
          onKeyDown: (e) => {
            if (e.key === "Enter") commitName();
            if (e.key === "Escape") {
              setEditing(false);
              setDraftName(deck.file_name);
            }
          }
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "ppt-doc-name-btn",
          title: "\u70B9\u51FB\u91CD\u547D\u540D\u6F14\u793A\u6587\u7A3F",
          onClick: () => {
            setDraftName(deck.file_name);
            setEditing(true);
          },
          children: deck.file_name
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          title: `\u6587\u4EF6\u8DEF\u5F84: ${deck.file_path}`,
          onClick: onLocateFolder,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Folder, { size: 14 })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-doc-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-popover-anchor ppt-undo-split", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            "data-testid": "ppt-header-undo-btn",
            disabled: !canUndo,
            title: undoTitle,
            "aria-label": "\u64A4\u9500\u624B\u52A8\u4FEE\u6539",
            onClick: onUndo,
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Undo2, { size: 15 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: `dsh-icon-btn ppt-undo-caret-btn ${historyOpen ? "is-active" : ""}`,
            "data-testid": "ppt-manual-history-btn",
            title: `\u67E5\u770B\u624B\u52A8\u64CD\u4F5C\u5386\u53F2\uFF08\u53EF\u64A4\u9500 ${undoEntries.length} \u6B65\uFF09`,
            "aria-label": "\u67E5\u770B\u624B\u52A8\u64CD\u4F5C\u5386\u53F2",
            onClick: () => {
              setMoreOpen(false);
              setHistoryOpen((v) => !v);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChevronDown, { size: 11 })
          }
        ),
        historyOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "div",
          {
            className: "ppt-dropdown-menu align-right ppt-history-dropdown",
            "data-testid": "ppt-manual-history-menu",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-history-header", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(History, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  "\u624B\u52A8\u64CD\u4F5C\u5386\u53F2\uFF08\u53EF\u64A4\u9500 ",
                  undoEntries.length,
                  " / \u53EF\u91CD\u505A ",
                  redoEntries.length,
                  "\uFF09"
                ] })
              ] }),
              !hasAnyManualHistory ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "ppt-history-empty", children: "\u6682\u65E0\u53EF\u64A4\u9500\u7684\u624B\u52A8\u64CD\u4F5C" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-history-list", children: [
                redoDisplayOrder.map((entry, idx) => {
                  const stepsToRedo = redoDisplayOrder.length - idx;
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "ppt-history-item is-redo",
                      "data-testid": `ppt-history-redo-${stepsToRedo}`,
                      onClick: () => {
                        setHistoryOpen(false);
                        onJumpHistory?.("redo", stepsToRedo);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-history-label", children: entry.label }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ppt-history-meta", children: [
                          entry.page_index !== void 0 ? `\u7B2C ${entry.page_index + 1} \u9875` : "\u5168\u5C40",
                          " ",
                          "\xB7 ",
                          formatHistoryTime(entry.timestamp)
                        ] })
                      ]
                    },
                    `redo_${entry.id}_${idx}`
                  );
                }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-history-item is-current", "data-testid": "ppt-history-current", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ppt-history-label", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-history-current-dot" }),
                    nextUndo ? nextUndo.label : "\u521D\u59CB\u57FA\u7EBF\u72B6\u6001"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-history-meta", children: nextUndo ? `${nextUndo.page_index !== void 0 ? `\u7B2C ${nextUndo.page_index + 1} \u9875` : "\u5168\u5C40"} \xB7 \u5F53\u524D` : "\u5F53\u524D" })
                ] }),
                undoEntries.slice(1).map((entry, idx) => {
                  const stepsToUndo = idx + 1;
                  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "ppt-history-item",
                      "data-testid": `ppt-history-undo-${stepsToUndo}`,
                      onClick: () => {
                        setHistoryOpen(false);
                        onJumpHistory?.("undo", stepsToUndo);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-history-label", children: entry.label }),
                        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ppt-history-meta", children: [
                          entry.page_index !== void 0 ? `\u7B2C ${entry.page_index + 1} \u9875` : "\u5168\u5C40",
                          " ",
                          "\xB7 ",
                          formatHistoryTime(entry.timestamp)
                        ] })
                      ]
                    },
                    `undo_${entry.id}_${idx}`
                  );
                }),
                undoEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "ppt-history-item is-baseline",
                    "data-testid": "ppt-history-baseline",
                    onClick: () => {
                      setHistoryOpen(false);
                      onJumpHistory?.("undo", undoEntries.length);
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-history-label", children: "\u521D\u59CB\u57FA\u7EBF\u72B6\u6001" }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "ppt-history-meta", children: [
                        "\u56DE\u9000\u5168\u90E8 ",
                        undoEntries.length,
                        " \u6B65"
                      ] })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          "data-testid": "ppt-header-redo-btn",
          disabled: !canRedo,
          title: redoTitle,
          "aria-label": "\u91CD\u505A\u624B\u52A8\u4FEE\u6539",
          onClick: onRedo,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Redo2, { size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          style: { position: "relative" },
          title: isDirty ? "\u4FDD\u5B58\u5F53\u524D\u66F4\u6539 (\u6709\u672A\u4FDD\u5B58\u4FEE\u6539)" : "\u5DF2\u4FDD\u5B58",
          onClick: onSave,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Save, { size: 15 }),
            isDirty && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ppt-dirty-dot" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          title: "\u5BFC\u51FA\u5E76\u4E0B\u8F7D\u6807\u51C6 .pptx \u6587\u4EF6",
          onClick: onExportPptx,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Upload, { size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          "data-testid": "ppt-header-external-btn",
          title: "\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",
          "aria-label": "\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00",
          onClick: onOpenExternal,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ExternalLink, { size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          title: "\u4ECE\u5F53\u524D\u9875\u5F00\u59CB\u653E\u6620\u9884\u89C8",
          onClick: onStartSlideshow,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CirclePlay, { size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-popover-anchor", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            "data-testid": "ppt-header-more-btn",
            title: "\u66F4\u591A\u64CD\u4F5C\u4E0E AI \u7F16\u8F91\u5386\u53F2",
            onClick: () => setMoreOpen((v) => !v),
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Ellipsis, { size: 15 })
          }
        ),
        moreOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "ppt-dropdown-menu align-right", style: { minWidth: 268 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-dropdown-item",
              "data-testid": "ppt-revert-saved-btn",
              disabled: !hasSavedBaseline,
              title: hasSavedBaseline ? "\u653E\u5F03\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u8FD8\u539F\u5230\u4E0A\u6B21\u4FDD\u5B58\u72B6\u6001" : "\u5C1A\u672A\u4FDD\u5B58\u8FC7\uFF0C\u65E0\u6CD5\u8FD8\u539F",
              onClick: () => {
                if (!hasSavedBaseline) return;
                setMoreOpen(false);
                onRevertToSaved?.();
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\u8FD8\u539F\u5230\u4E0A\u6B21\u4FDD\u5B58" }),
                !hasSavedBaseline && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: 11, color: "#9ca3af" }, children: "\u5C1A\u672A\u4FDD\u5B58\u8FC7\uFF0C\u65E0\u6CD5\u8FD8\u539F" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "ppt-dropdown-item",
              onClick: () => {
                setMoreOpen(false);
                onInspectDeckIndex();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\u67E5\u770B\u5F53\u524D\u9875\u4E0A\u4E0B\u6587\u7D22\u5F15 JSON" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "div",
            {
              style: {
                borderTop: "1px solid #f0f2f5",
                margin: "4px 0",
                padding: "4px 8px 2px",
                fontSize: 11,
                color: "#9ca3af",
                display: "flex",
                alignItems: "center",
                gap: 4
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(History, { size: 11 }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
                  "\u6700\u8FD1 AI \u7CBE\u51C6\u7F16\u8F91\u8BB0\u5F55 (",
                  activeAiEdits.length,
                  ")"
                ] })
              ]
            }
          ),
          activeAiEdits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { padding: "6px 9px", fontSize: 11.5, color: "#9ca3af" }, children: "\u6682\u65E0\u53EF\u64A4\u9500\u7684 AI \u7F16\u8F91\u8BB0\u5F55" }) : activeAiEdits.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-dropdown-item",
              onClick: () => {
                setMoreOpen(false);
                onUndoAiEdit(rec.edit_id);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                  "span",
                  {
                    style: {
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: 192
                    },
                    children: [
                      "v",
                      rec.version,
                      ": ",
                      rec.summary
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RotateCcw, { size: 12, color: "#2563eb" })
              ]
            },
            rec.edit_id
          ))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: "dsh-share-btn", onClick: onShare, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Share2, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\u5206\u4EAB" })
      ] })
    ] })
  ] });
};

// src/client/components/IndexInspectorModal.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var IndexInspectorModal = ({
  payload,
  xmlPreview,
  contextBlock,
  onClose,
  onCopy
}) => {
  const jsonText = JSON.stringify(payload, null, 2);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      className: "ppt-modal-backdrop",
      onClick: onClose,
      role: "dialog",
      "aria-label": "\u7EC6\u7C92\u5EA6\u4E0A\u4E0B\u6587\u7D22\u5F15\u67E5\u770B\u5668",
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ppt-modal-card", onClick: (e) => e.stopPropagation(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ppt-modal-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
            "Agent \u7EC6\u7C92\u5EA6\u9009\u533A\u7D22\u5F15\u8BE6\u60C5 \xB7 \u7B2C ",
            payload.page_index + 1,
            " \u9875 (0-based page_index:",
            " ",
            payload.page_index,
            ")"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "dsh-icon-btn", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(X, { size: 16 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ppt-modal-body", style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { fontSize: 12, color: "#4b5563", lineHeight: 1.55 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: "URI" }),
              ":",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: contextBlock?.uri || `tdoc-selection://${encodeURIComponent(payload.rangeId)}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: "selection_mode" }),
              ": ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: payload.selection_mode }),
              " \xB7",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: "shape_indices (0-based)" }),
              ":",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("code", { children: [
                "[",
                payload.shape_indices.join(", "),
                "]"
              ] }),
              " \xB7",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: "recommended_tools" }),
              ":",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: payload.recommended_tools.join(", ") })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                  fontSize: 12,
                  fontWeight: 600
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "SlideSelectionPayload JSON\uFF08\u76F4\u63A5\u5BF9\u9F50 slide_* \u5DE5\u5177\u5165\u53C2\uFF09" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "ppt-hud-btn",
                      onClick: () => onCopy?.(jsonText),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Copy, { size: 12 }),
                        " \u590D\u5236 JSON"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: "ppt-code-pre", children: jsonText })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                  fontSize: 12,
                  fontWeight: 600
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "LLM Prompt \u5E8F\u5217\u5316 XML\uFF08<tencent_docs_selection>\uFF09" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "ppt-hud-btn",
                      onClick: () => onCopy?.(xmlPreview),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Copy, { size: 12 }),
                        " \u590D\u5236 XML"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: "ppt-code-pre", children: xmlPreview })
          ] })
        ] })
      ] })
    }
  );
};

// src/client/components/NotesAndStatusBar.tsx
var import_react5 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var NotesAndStatusBar = ({
  notes,
  showNotes,
  showOutline,
  isSlideSorter,
  currentPageIndex,
  totalPages,
  zoomPercent,
  onChangeNotes,
  onToggleNotes,
  onToggleOutline,
  onToggleSlideSorter,
  onStartSlideshow,
  onFitWindow,
  onChangeZoom
}) => {
  const [draft, setDraft] = (0, import_react5.useState)(notes);
  const lastCommittedRef = (0, import_react5.useRef)(notes);
  const isComposingRef = (0, import_react5.useRef)(false);
  const pendingPasteRef = (0, import_react5.useRef)(false);
  const idleTimerRef = (0, import_react5.useRef)(null);
  (0, import_react5.useEffect)(() => {
    setDraft(notes);
    lastCommittedRef.current = notes;
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, [notes, currentPageIndex]);
  (0, import_react5.useEffect)(() => {
    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);
  const commitDraft = (nextValue, kind) => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (nextValue === lastCommittedRef.current) return;
    lastCommittedRef.current = nextValue;
    onChangeNotes(nextValue, kind);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    showNotes && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ppt-notes-bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "textarea",
      {
        className: "ppt-notes-textarea",
        "data-testid": "ppt-notes-textarea",
        placeholder: "\u70B9\u51FB\u6DFB\u52A0\u5907\u6CE8",
        value: draft,
        onCompositionStart: () => {
          isComposingRef.current = true;
          if (idleTimerRef.current) {
            clearTimeout(idleTimerRef.current);
            idleTimerRef.current = null;
          }
        },
        onCompositionEnd: (e) => {
          isComposingRef.current = false;
          const val = e.currentTarget.value;
          setDraft(val);
          commitDraft(val, "edit");
        },
        onPaste: () => {
          if (draft !== lastCommittedRef.current) {
            commitDraft(draft, "edit");
          }
          pendingPasteRef.current = true;
        },
        onChange: (e) => {
          const val = e.target.value;
          setDraft(val);
          if (pendingPasteRef.current) {
            pendingPasteRef.current = false;
            commitDraft(val, "paste");
            return;
          }
          if (isComposingRef.current) {
            return;
          }
          if (idleTimerRef.current) {
            clearTimeout(idleTimerRef.current);
          }
          idleTimerRef.current = setTimeout(() => {
            idleTimerRef.current = null;
            commitDraft(val, "edit");
          }, 800);
        },
        onBlur: () => {
          if (!isComposingRef.current) {
            commitDraft(draft, "edit");
          }
        }
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ppt-status-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ppt-status-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: `dsh-icon-btn ${showOutline ? "is-active" : ""}`,
            style: { width: 22, height: 22 },
            title: "\u5207\u6362\u7F29\u7565\u56FE / \u5927\u7EB2\u5BFC\u822A",
            onClick: onToggleOutline,
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ListTree, { size: 13 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
          "\u7B2C ",
          Math.min(totalPages, currentPageIndex + 1),
          " \u9875/\u5171 ",
          totalPages,
          " \u9875"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ppt-status-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            style: {
              width: 22,
              height: 22,
              color: showNotes ? "#2563EB" : void 0
            },
            title: "\u663E\u793A/\u9690\u85CF\u6F14\u8BB2\u8005\u5907\u6CE8",
            onClick: onToggleNotes,
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StickyNote, { size: 13 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            style: {
              width: 22,
              height: 22,
              color: isSlideSorter ? "#2563EB" : void 0
            },
            title: "\u5E7B\u706F\u7247\u6D4F\u89C8\u89C6\u56FE",
            onClick: onToggleSlideSorter,
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LayoutGrid, { size: 13 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            style: { width: 22, height: 22 },
            title: "\u4ECE\u5F53\u524D\u9875\u653E\u6620",
            onClick: onStartSlideshow,
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(MonitorPlay, { size: 13 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            style: { width: 22, height: 22 },
            title: "\u9002\u5E94\u7A97\u53E3 (39%)",
            onClick: onFitWindow,
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Maximize, { size: 13 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ppt-zoom-control", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              className: "ppt-zoom-btn",
              title: "\u7F29\u5C0F\u753B\u5E03",
              onClick: () => onChangeZoom(Math.max(20, zoomPercent - 5)),
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Minus, { size: 11 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { minWidth: 34, textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: [
            zoomPercent,
            "%"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              className: "ppt-zoom-btn",
              title: "\u653E\u5927\u753B\u5E03",
              onClick: () => onChangeZoom(Math.min(140, zoomPercent + 5)),
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Plus, { size: 11 })
            }
          )
        ] })
      ] })
    ] })
  ] });
};

// src/client/components/RibbonToolbar.tsx
var import_react6 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var SWATCHES = ["38E8D4", "846BFF", "2563EB", "F59E0B", "10B981", "EF4444", "F1F5F9", "11182B"];
var RibbonToolbar = ({
  deck,
  activePageIndex,
  selectedElements,
  canUndo,
  canRedo,
  isMarqueeMode,
  showOutline,
  showNotes,
  zoomPercent,
  onUndo,
  onRedo,
  onInsertText,
  onInsertShape,
  onInsertLine,
  onInsertTable,
  onInsertChart,
  onUpdateTextStyle,
  onUpdateShapeStyle,
  onClearFormatting,
  onCopyStyle,
  onReorderShape,
  onDeleteSelected,
  onApplyTheme,
  onSetPageBackground,
  onSetTransition,
  onAddAnimation,
  onRemoveAnimation,
  onSetAspectRatio,
  onFindReplace,
  onStartSlideshow,
  onToggleSlideSorter,
  onToggleMarqueeMode,
  onToggleOutline,
  onToggleNotes,
  onChangeZoom,
  onToast
}) => {
  const [activeTab, setActiveTab] = (0, import_react6.useState)("\u5F00\u59CB");
  const [collapsed, setCollapsed] = (0, import_react6.useState)(false);
  const [openMenu, setOpenMenu] = (0, import_react6.useState)(null);
  const [findText, setFindText] = (0, import_react6.useState)("");
  const [replaceText, setReplaceText] = (0, import_react6.useState)("");
  const primarySel = selectedElements[0];
  const currentSlide = deck.slides[activePageIndex];
  const toggleMenu = (key) => {
    setOpenMenu((prev) => prev === key ? null : key);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ppt-ribbon-tabs", role: "tablist", "aria-label": "PPT Ribbon \u9009\u9879\u5361", children: RIBBON_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": activeTab === tab,
        className: `ppt-ribbon-tab ${activeTab === tab ? "is-active" : ""}`,
        onClick: () => {
          setActiveTab(tab);
          setCollapsed(false);
          setOpenMenu(null);
        },
        children: tab
      },
      tab
    )) }),
    !collapsed && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-strip", children: [
      activeTab === "\u5F00\u59CB" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-grid2x2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-icon-btn",
              style: { width: 22, height: 22 },
              disabled: !canUndo,
              title: "\u64A4\u9500 (Ctrl+Z)",
              onClick: onUndo,
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Undo2, { size: 13 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-icon-btn",
              style: { width: 22, height: 22 },
              disabled: !canRedo,
              title: "\u91CD\u505A (Ctrl+Y)",
              onClick: onRedo,
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Redo2, { size: 13 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-icon-btn",
              style: { width: 22, height: 22 },
              title: "\u683C\u5F0F\u5237\uFF08\u590D\u5236/\u7C98\u8D34\u6837\u5F0F\uFF09",
              onClick: onCopyStyle,
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Paintbrush, { size: 12 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-icon-btn",
              style: { width: 22, height: 22 },
              disabled: selectedElements.length === 0,
              title: "\u6E05\u9664\u9009\u4E2D\u5143\u7D20\u683C\u5F0F",
              onClick: onClearFormatting,
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Eraser, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ppt-ribbon-divider" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-ribbon-tool-btn",
              onClick: () => toggleMenu("insert"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CirclePlus, { size: 17, strokeWidth: 1.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ppt-ribbon-tool-label", children: [
                  "\u63D2\u5165 ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 10 })
                ] })
              ]
            }
          ),
          openMenu === "insert" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-dropdown-menu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  setOpenMenu(null);
                  onInsertText();
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u63D2\u5165\u6587\u672C\u6846" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Type, { size: 13 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  setOpenMenu(null);
                  onInsertShape("roundRect");
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u5706\u89D2\u5361\u7247" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RectangleHorizontal, { size: 13 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  setOpenMenu(null);
                  onInsertShape("ellipse");
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u5706\u5F62 / \u692D\u5706" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Circle, { size: 13 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  setOpenMenu(null);
                  onInsertTable();
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u6570\u636E\u8868\u683C (3\xD73)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Table2, { size: 13 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  setOpenMenu(null);
                  onInsertChart("bar");
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u67F1\u72B6\u56FE" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChartColumn, { size: 13 })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-ribbon-tool-btn",
              onClick: () => toggleMenu("font"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: 15, fontWeight: 600, lineHeight: "17px" }, children: "Aa" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ppt-ribbon-tool-label", children: [
                  "\u5B57\u4F53 ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 10 })
                ] })
              ]
            }
          ),
          openMenu === "font" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-dropdown-menu", style: { minWidth: 220, padding: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", gap: 4, marginBottom: 8 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-ribbon-inline-btn",
                  onClick: () => onUpdateTextStyle({
                    font_size: (primarySel?.text?.fontSize ?? 14) + 2
                  }),
                  children: "A+"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-ribbon-inline-btn",
                  onClick: () => onUpdateTextStyle({
                    font_size: Math.max(8, (primarySel?.text?.fontSize ?? 14) - 2)
                  }),
                  children: "A-"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: `ppt-ribbon-inline-btn ${primarySel?.text?.bold ? "is-active" : ""}`,
                  onClick: () => onUpdateTextStyle({ bold: !primarySel?.text?.bold }),
                  children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Bold, { size: 12 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: `ppt-ribbon-inline-btn ${primarySel?.text?.italic ? "is-active" : ""}`,
                  onClick: () => onUpdateTextStyle({ italic: !primarySel?.text?.italic }),
                  children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Italic, { size: 12 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  className: `ppt-ribbon-inline-btn ${primarySel?.text?.underline ? "is-active" : ""}`,
                  onClick: () => onUpdateTextStyle({ underline: !primarySel?.text?.underline }),
                  children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Underline, { size: 12 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: 11, color: "#6b7280", marginBottom: 4 }, children: "\u6587\u5B57\u989C\u8272" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "flex", gap: 5, flexWrap: "wrap" }, children: SWATCHES.map((hex) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                title: `#${hex}`,
                onClick: () => onUpdateTextStyle({ font_color: hex }),
                style: {
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  background: `#${hex}`,
                  cursor: "pointer"
                }
              },
              hex
            )) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-ribbon-tool-btn",
              onClick: () => toggleMenu("paragraph"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AlignLeft, { size: 16, strokeWidth: 1.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ppt-ribbon-tool-label", children: [
                  "\u6BB5\u843D ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 10 })
                ] })
              ]
            }
          ),
          openMenu === "paragraph" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "ppt-dropdown-menu", style: { minWidth: 160, padding: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "ppt-ribbon-inline-btn",
                onClick: () => {
                  onUpdateTextStyle({ align: "left" });
                  setOpenMenu(null);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AlignLeft, { size: 13 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "ppt-ribbon-inline-btn",
                onClick: () => {
                  onUpdateTextStyle({ align: "center" });
                  setOpenMenu(null);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AlignCenter, { size: 13 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "ppt-ribbon-inline-btn",
                onClick: () => {
                  onUpdateTextStyle({ align: "right" });
                  setOpenMenu(null);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AlignRight, { size: 13 })
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-ribbon-tool-btn",
              onClick: () => toggleMenu("draw"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PenTool, { size: 16, strokeWidth: 1.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ppt-ribbon-tool-label", children: [
                  "\u7ED8\u56FE ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 10 })
                ] })
              ]
            }
          ),
          openMenu === "draw" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-dropdown-menu", style: { minWidth: 210, padding: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: 11, color: "#6b7280", marginBottom: 4 }, children: "\u5F62\u72B6\u586B\u5145\u8272" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }, children: SWATCHES.map((hex) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => onUpdateShapeStyle({ fill_color: hex }),
                style: {
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  background: `#${hex}`,
                  cursor: "pointer"
                }
              },
              hex
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  onReorderShape(0);
                  setOpenMenu(null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u7F6E\u4E8E\u9876\u5C42" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Layers, { size: 12 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  onReorderShape(1);
                  setOpenMenu(null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u7F6E\u4E8E\u5E95\u5C42" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Layers, { size: 12 })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                style: { color: "#dc2626" },
                onClick: () => {
                  onDeleteSelected();
                  setOpenMenu(null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u5220\u9664\u9009\u4E2D\u5143\u7D20" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Trash2, { size: 12 })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-tool-btn",
            title: "\u4E3A\u9009\u4E2D\u5143\u7D20\u6DFB\u52A0\u6DE1\u5165\u52A8\u753B",
            onClick: () => {
              if (selectedElements.length === 0) {
                setActiveTab("\u52A8\u753B");
              } else {
                onAddAnimation("fadeIn");
              }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sparkles, { size: 16, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ppt-ribbon-tool-label", children: "\u52A8\u753B" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ppt-ribbon-tool-btn",
              onClick: () => toggleMenu("pageSetup"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SlidersHorizontal, { size: 16, strokeWidth: 1.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "ppt-ribbon-tool-label", children: [
                  "\u9875\u9762\u8BBE\u7F6E ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 10 })
                ] })
              ]
            }
          ),
          openMenu === "pageSetup" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-dropdown-menu", style: { minWidth: 196 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  onSetAspectRatio(2);
                  setOpenMenu(null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u5BBD\u5C4F 16:9 (960\xD7540pt)" }),
                  deck.aspect_ratio === 2 ? "\u2713" : ""
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "ppt-dropdown-item",
                onClick: () => {
                  onSetAspectRatio(1);
                  setOpenMenu(null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "\u6807\u51C6 4:3 (720\xD7540pt)" }),
                  deck.aspect_ratio === 1 ? "\u2713" : ""
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  borderTop: "1px solid #f0f2f5",
                  padding: "6px 8px 4px",
                  fontSize: 11,
                  color: "#6b7280"
                },
                children: "\u5F53\u524D\u9875\u80CC\u666F\u8272"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "flex", gap: 5, padding: "2px 8px 6px" }, children: ["090D18", "11182B", "0F172A", "FFFFFF", "FAF8F5"].map((hex) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => {
                  onSetPageBackground(hex);
                  setOpenMenu(null);
                },
                style: {
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  background: `#${hex}`,
                  cursor: "pointer"
                }
              },
              hex
            )) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-tool-btn",
            title: "\u6253\u5370\u6F14\u793A\u6587\u7A3F",
            onClick: () => {
              onToast("\u6B63\u5728\u51C6\u5907\u6253\u5370\u89C6\u56FE...");
              window.print?.();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Printer, { size: 16, strokeWidth: 1.7 }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ppt-ribbon-tool-label", children: "\u6253\u5370" })
            ]
          }
        )
      ] }),
      activeTab === "\u63D2\u5165" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "ppt-ribbon-inline-btn", onClick: onInsertText, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Type, { size: 13 }),
          " \u6587\u672C\u6846"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertShape("rect"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Square, { size: 13 }),
              " \u77E9\u5F62"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertShape("roundRect"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RectangleHorizontal, { size: 13 }),
              " \u5706\u89D2\u5361\u7247"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertShape("ellipse"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Circle, { size: 13 }),
              " \u5706\u5F62"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "ppt-ribbon-inline-btn", onClick: onInsertLine, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Minus, { size: 13 }),
          " \u7BAD\u5934\u7EBF"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "ppt-ribbon-inline-btn", onClick: onInsertTable, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Table2, { size: 13 }),
          " \u8868\u683C"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertChart("bar"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChartColumn, { size: 13 }),
              " \u67F1\u72B6\u56FE"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertChart("line"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TrendingUp, { size: 13 }),
              " \u6298\u7EBF\u56FE"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onInsertChart("pie"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChartPie, { size: 13 }),
              " \u997C\u56FE"
            ]
          }
        )
      ] }),
      activeTab === "\u7F8E\u5316" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { style: { fontSize: 11.5, color: "#6b7280", marginRight: 4 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Palette, { size: 13, style: { verticalAlign: "middle", marginRight: 3 } }),
          "\u4E00\u952E\u5207\u6362\u4E3B\u9898\uFF1A"
        ] }),
        BUILTIN_THEMES.map((theme) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${deck.theme_id === theme.theme_id ? "is-active" : ""}`,
            onClick: () => onApplyTheme(theme.theme_id),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "span",
                {
                  style: {
                    width: 11,
                    height: 11,
                    borderRadius: 3,
                    background: `#${theme.background}`,
                    border: `1.5px solid #${theme.primary}`
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: theme.name.split("\uFF08")[0] })
            ]
          },
          theme.theme_id
        ))
      ] }),
      activeTab === "\u5207\u6362" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: 11.5, color: "#6b7280", marginRight: 4 }, children: "\u5F53\u524D\u9875\u5207\u6362\u52A8\u753B\uFF1A" }),
        [
          ["none", "\u65E0\u5207\u6362"],
          ["fade", "\u6DE1\u51FA\u6DE1\u5165"],
          ["push", "\u5E73\u6ED1\u63A8\u5165"],
          ["wipe", "\u64E6\u9664"],
          ["zoom", "\u7F29\u653E"]
        ].map(([type, label]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${(currentSlide?.transition?.type || "none") === type ? "is-active" : ""}`,
            onClick: () => onSetTransition(type),
            children: label
          },
          type
        ))
      ] }),
      activeTab === "\u52A8\u753B" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        BUILTIN_ANIM_TYPES.slice(0, 6).map((anim) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onAddAnimation(anim.anim_type),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Sparkles, { size: 12 }),
              " ",
              anim.label
            ]
          },
          anim.anim_type
        )),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: onRemoveAnimation,
            children: "\u79FB\u9664\u52A8\u753B"
          }
        )
      ] }),
      activeTab === "\u653E\u6620" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onStartSlideshow(true),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Play, { size: 12 }),
              " \u4ECE\u5934\u5F00\u59CB\u653E\u6620"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: () => onStartSlideshow(false),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MonitorPlay, { size: 12 }),
              " \u4ECE\u5F53\u524D\u9875\u653E\u6620"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: "ppt-ribbon-inline-btn",
            onClick: onToggleSlideSorter,
            children: "\u5E7B\u706F\u7247\u6D4F\u89C8\u89C6\u56FE"
          }
        )
      ] }),
      activeTab === "\u89C6\u56FE" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-ribbon-commands", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${isMarqueeMode ? "is-active" : ""}`,
            onClick: onToggleMarqueeMode,
            children: "\u81EA\u7531\u6846\u9009\u6A21\u5F0F"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${showOutline ? "is-active" : ""}`,
            onClick: onToggleOutline,
            children: "\u5DE6\u4FA7\u7F29\u7565\u56FE\u680F"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${showNotes ? "is-active" : ""}`,
            onClick: onToggleNotes,
            children: "\u6F14\u8BB2\u8005\u5907\u6CE8"
          }
        ),
        [39, 50, 75, 100].map((z) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: `ppt-ribbon-inline-btn ${zoomPercent === z ? "is-active" : ""}`,
            onClick: () => onChangeZoom(z),
            children: [
              z,
              "%"
            ]
          },
          z
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 2, flexShrink: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-popover-anchor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-icon-btn",
              title: "\u67E5\u627E\u4E0E\u66FF\u6362\u6587\u672C",
              onClick: () => toggleMenu("search"),
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Search, { size: 14 })
            }
          ),
          openMenu === "search" && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "ppt-dropdown-menu align-right", style: { minWidth: 230, padding: 10 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                className: "ppt-hud-ai-input",
                style: { width: "100%", marginBottom: 6 },
                placeholder: "\u67E5\u627E\u5185\u5BB9...",
                value: findText,
                onChange: (e) => setFindText(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                className: "ppt-hud-ai-input",
                style: { width: "100%", marginBottom: 8 },
                placeholder: "\u66FF\u6362\u4E3A...",
                value: replaceText,
                onChange: (e) => setReplaceText(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "ppt-hud-btn primary",
                style: { width: "100%", justifyContent: "center" },
                onClick: () => {
                  const count = onFindReplace(findText, replaceText);
                  onToast(`\u5DF2\u66FF\u6362 ${count} \u5904\u5339\u914D\u6587\u672C`);
                  setOpenMenu(null);
                },
                children: "\u5168\u90E8\u66FF\u6362"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            title: "\u6298\u53E0\u529F\u80FD\u533A",
            onClick: () => setCollapsed(true),
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronUp, { size: 14 })
          }
        )
      ] })
    ] }),
    collapsed && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "flex-end",
          padding: "2px 10px",
          borderTop: "1px solid #f2f4f7"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            style: { width: 22, height: 20 },
            title: "\u5C55\u5F00\u529F\u80FD\u533A",
            onClick: () => setCollapsed(false),
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChevronDown, { size: 13 })
          }
        )
      }
    )
  ] });
};

// src/client/components/SlideCanvas.tsx
var import_react7 = require("react");

// src/core/svg-sanitizer.ts
var DANGEROUS_TAG_PAIRS = [
  "script",
  "foreignObject",
  "iframe",
  "object",
  "embed",
  "applet",
  "link",
  "meta",
  "base"
];
var DANGEROUS_SELF_CLOSING_TAGS = [
  "script",
  "foreignObject",
  "iframe",
  "object",
  "embed",
  "applet",
  "link",
  "meta",
  "base"
];
function decodeHtmlEntitiesForCheck(input) {
  return input.replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  }).replace(/&#([0-9]+);?/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  }).replace(/&colon;/gi, ":").replace(/&tab;/gi, "	").replace(/&newline;/gi, "\n");
}
function isDangerousUrlValue(rawValue) {
  const decoded = decodeHtmlEntitiesForCheck(rawValue).replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  return decoded.startsWith("javascript:") || decoded.startsWith("vbscript:") || decoded.startsWith("data:text/html") || decoded.startsWith("data:application/xhtml");
}
function sanitizeStyleText(cssText) {
  return cssText.replace(/@import\b[^;]*(;|$)/gi, "").replace(/expression\s*\([^)]*\)/gi, "").replace(/url\s*\(\s*(['"]?)\s*(?:javascript|vbscript|data:text\/html)[\s\S]*?\1\s*\)/gi, "none");
}
function sanitizeSvgMarkup(markup) {
  if (!markup || typeof markup !== "string") return "";
  let out = markup;
  for (const tag of DANGEROUS_TAG_PAIRS) {
    const pairRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi");
    out = out.replace(pairRe, "");
  }
  for (const tag of DANGEROUS_SELF_CLOSING_TAGS) {
    const openRe = new RegExp(`<\\/?${tag}\\b[^>]*\\/?>`, "gi");
    out = out.replace(openRe, "");
  }
  out = out.replace(
    /(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>)/gi,
    (_m, open, body, close) => `${open}${sanitizeStyleText(body)}${close}`
  );
  out = out.replace(
    /\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
    ""
  );
  out = out.replace(
    /\s+((?:xlink:)?href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,
    (match, _attr, dq, sq, uq) => {
      const value = dq ?? sq ?? uq ?? "";
      return isDangerousUrlValue(value) ? "" : match;
    }
  );
  out = out.replace(
    /(\s+style\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi,
    (_m, prefix, dq, sq) => {
      const quote = dq !== void 0 ? '"' : "'";
      const cleaned = sanitizeStyleText(dq ?? sq ?? "");
      return `${prefix}${quote}${cleaned}${quote}`;
    }
  );
  return out;
}

// src/client/components/SlideRenderer.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function resolveImageSrc(src, options) {
  const raw = (src ?? "").trim();
  if (!raw) return raw;
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  if (/^file:/i.test(raw)) return raw;
  const base = (options?.apiBase ?? "/dsh-ppt-studio/api").replace(/\/+$/, "");
  const params = new URLSearchParams();
  params.set("path", raw);
  if (options?.deckId) params.set("deckId", options.deckId);
  return `${base}/asset?${params.toString()}`;
}
function normalizeHex(hex) {
  if (!hex || hex.toLowerCase() === "none") return "transparent";
  const clean = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(clean) || /^[0-9a-fA-F]{3}$/.test(clean)) {
    return `#${clean}`;
  }
  return hex;
}
function toCssColor(hex, alpha = 0) {
  if (!hex || hex.toLowerCase() === "none") return "transparent";
  const normalized = normalizeHex(hex);
  if (!normalized.startsWith("#")) return normalized;
  const opacity = Math.max(0, Math.min(1, 1 - alpha / 100));
  if (opacity >= 0.999) return normalized;
  const full = normalized.length === 4 ? `#${normalized[1]}${normalized[1]}${normalized[2]}${normalized[2]}${normalized[3]}${normalized[3]}` : normalized;
  const r = parseInt(full.slice(1, 3), 16);
  const g = parseInt(full.slice(3, 5), 16);
  const b = parseInt(full.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`;
}
function isDarkBackground(bgHex) {
  const clean = (bgHex || "090D18").replace(/^#/, "");
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.5;
}
function ptToPx(pt) {
  return pt * PT_TO_PX_RATIO;
}
function dashArrayFor(dash, width = 1) {
  if (dash === "dash") return `${width * 4} ${width * 2.5}`;
  if (dash === "dot") return `${width * 1.2} ${width * 2.2}`;
  return void 0;
}
function renderTextContent(text, editing, onCommit, onCancel) {
  const justify = text.vAlign === "middle" ? "center" : text.vAlign === "bottom" ? "flex-end" : "flex-start";
  const textAlign = text.align || "left";
  const fontSizePx = ptToPx(text.fontSize || 14);
  const lineHeight = text.lineHeight ?? 1.32;
  const baseColor = toCssColor(text.fontColor || "F1F5F9", 0);
  if (editing) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "textarea",
      {
        autoFocus: true,
        defaultValue: text.content,
        onClick: (e) => e.stopPropagation(),
        onMouseDown: (e) => e.stopPropagation(),
        onBlur: (e) => onCommit?.(e.currentTarget.value),
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onCancel?.();
          } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            onCommit?.(e.currentTarget.value);
          }
        },
        style: {
          width: "100%",
          height: "100%",
          resize: "none",
          border: "1px dashed #38E8D4",
          outline: "none",
          background: "rgba(15, 23, 42, 0.72)",
          color: baseColor,
          fontFamily: text.fontName || DEFAULT_FONT_FAMILY,
          fontSize: `${fontSizePx}px`,
          fontWeight: text.bold ? 700 : 400,
          fontStyle: text.italic ? "italic" : "normal",
          textAlign,
          lineHeight,
          padding: "4px 6px",
          boxSizing: "border-box"
        }
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: justify,
        textAlign,
        fontFamily: text.fontName || DEFAULT_FONT_FAMILY,
        fontSize: `${fontSizePx}px`,
        color: baseColor,
        fontWeight: text.bold ? 700 : 400,
        fontStyle: text.italic ? "italic" : "normal",
        textDecoration: text.underline ? "underline" : "none",
        lineHeight,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        overflow: "hidden",
        padding: "2px 4px"
      },
      children: text.spans && text.spans.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: text.spans.map((span, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "span",
        {
          style: {
            fontFamily: span.fontName || text.fontName || DEFAULT_FONT_FAMILY,
            fontSize: span.fontSize ? `${ptToPx(span.fontSize)}px` : void 0,
            color: span.fontColor ? toCssColor(span.fontColor) : void 0,
            fontWeight: span.bold !== void 0 ? span.bold ? 700 : 400 : void 0,
            fontStyle: span.italic !== void 0 ? span.italic ? "italic" : "normal" : void 0,
            textDecoration: span.underline ? "underline" : void 0
          },
          children: span.text
        },
        idx
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: text.content })
    }
  );
}
function renderTable(table, widthPx, heightPx) {
  const borderColor = normalizeHex(table.borderColor || "22304A");
  const headerBg = normalizeHex(table.headerBg || "17223B");
  const zebraBg = normalizeHex(table.zebraBg || "0F172A");
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "table",
    {
      style: {
        width: `${widthPx}px`,
        height: `${heightPx}px`,
        borderCollapse: "collapse",
        tableLayout: "fixed",
        fontFamily: DEFAULT_FONT_FAMILY
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: table.cells.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "tr",
        {
          style: {
            height: table.rowHeights?.[rIdx] ? `${ptToPx(table.rowHeights[rIdx])}px` : void 0
          },
          children: row.map((cell, cIdx) => {
            if (cell.mergedInto) return null;
            const bg = cell.bgColor ? normalizeHex(cell.bgColor) : rIdx === 0 ? headerBg : rIdx % 2 === 1 ? "transparent" : zebraBg;
            const cBorder = cell.borderColor ? normalizeHex(cell.borderColor) : borderColor;
            return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "td",
              {
                rowSpan: cell.rowSpan,
                colSpan: cell.colSpan,
                style: {
                  width: table.colWidths?.[cIdx] ? `${ptToPx(table.colWidths[cIdx])}px` : void 0,
                  background: bg,
                  color: normalizeHex(cell.fontColor || (rIdx === 0 ? "38E8D4" : "E2E8F0")),
                  fontSize: `${ptToPx(cell.fontSize || (rIdx === 0 ? 11 : 10.5))}px`,
                  fontWeight: cell.bold ?? rIdx === 0 ? 700 : 400,
                  fontStyle: cell.italic ? "italic" : "normal",
                  textAlign: cell.align || "left",
                  verticalAlign: cell.vAlign || "middle",
                  border: `1px solid ${cBorder}`,
                  padding: "6px 9px",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                },
                children: cell.text
              },
              cIdx
            );
          })
        },
        rIdx
      )) })
    }
  );
}
var DEFAULT_CHART_PALETTE = ["#38E8D4", "#846BFF", "#38BDF8", "#F59E0B", "#F472B6"];
function renderChart(chart, widthPx, heightPx, darkBg, shapeId) {
  const titleColor = darkBg ? "#F1F5F9" : "#111827";
  const axisColor = darkBg ? "#94A3B8" : "#6B7280";
  const gridColor = darkBg ? "rgba(148, 163, 184, 0.16)" : "rgba(107, 114, 128, 0.18)";
  const labelColor = darkBg ? "#E2E8F0" : "#1F2937";
  const padTop = chart.title ? 46 : 24;
  const padBottom = chart.showLegend !== false ? 56 : 36;
  const padLeft = 52;
  const padRight = 24;
  const plotW = Math.max(40, widthPx - padLeft - padRight);
  const plotH = Math.max(40, heightPx - padTop - padBottom);
  const allValues = chart.series.flatMap((s) => s.values);
  const rawMax = Math.max(10, ...allValues, chart.yAxisMax || 0);
  const niceMax = chart.yAxisMax || Math.ceil(rawMax / 10) * 10;
  const tickCount = 5;
  if (chart.chartType === "pie") {
    const firstSeries = chart.series[0]?.values || [];
    const total = Math.max(
      1,
      firstSeries.reduce((acc, v) => acc + Math.max(0, v), 0)
    );
    const cx = widthPx * 0.38;
    const cy = padTop + plotH * 0.52;
    const r = Math.min(plotW * 0.32, plotH * 0.44);
    let startAngle = -Math.PI / 2;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: widthPx, height: heightPx, viewBox: `0 0 ${widthPx} ${heightPx}`, children: [
      chart.title && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x: widthPx / 2,
          y: 26,
          textAnchor: "middle",
          fill: titleColor,
          fontSize: 16,
          fontWeight: 700,
          fontFamily: DEFAULT_FONT_FAMILY,
          children: chart.title
        }
      ),
      firstSeries.map((val, i) => {
        const angle = Math.max(0, val) / total * Math.PI * 2;
        const endAngle = startAngle + angle;
        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const largeArc = angle > Math.PI ? 1 : 0;
        const pathD = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
        const color = chart.series[i]?.color ? normalizeHex(chart.series[i]?.color) : DEFAULT_CHART_PALETTE[i % DEFAULT_CHART_PALETTE.length];
        startAngle = endAngle;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: pathD, fill: color, stroke: darkBg ? "#090D18" : "#FFFFFF", strokeWidth: 2 }, i);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx, cy, r: r * 0.48, fill: darkBg ? "#090D18" : "#FFFFFF" }),
      chart.categories.map((cat, i) => {
        const val = firstSeries[i] ?? 0;
        const pct = (val / total * 100).toFixed(1);
        const color = DEFAULT_CHART_PALETTE[i % DEFAULT_CHART_PALETTE.length];
        const ly = padTop + 26 + i * 24;
        const lx = cx + r + 28;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: lx, y: ly - 9, width: 10, height: 10, rx: 2, fill: color }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("text", { x: lx + 16, y: ly, fill: labelColor, fontSize: 12, fontFamily: DEFAULT_FONT_FAMILY, children: [
            cat,
            " (",
            pct,
            "%)"
          ] })
        ] }, i);
      })
    ] });
  }
  const catCount = Math.max(1, chart.categories.length);
  const seriesCount = Math.max(1, chart.series.length);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: widthPx, height: heightPx, viewBox: `0 0 ${widthPx} ${heightPx}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("defs", { children: chart.series.map((s, sIdx) => {
      const base = s.color ? normalizeHex(s.color) : DEFAULT_CHART_PALETTE[sIdx % DEFAULT_CHART_PALETTE.length];
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "linearGradient",
        {
          id: `grad-${shapeId}-${sIdx}`,
          x1: "0",
          y1: "0",
          x2: "0",
          y2: "1",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: base, stopOpacity: 0.95 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: base, stopOpacity: 0.55 })
          ]
        },
        sIdx
      );
    }) }),
    chart.title && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "text",
      {
        x: widthPx / 2,
        y: 26,
        textAnchor: "middle",
        fill: titleColor,
        fontSize: 16,
        fontWeight: 700,
        fontFamily: DEFAULT_FONT_FAMILY,
        children: chart.title
      }
    ),
    Array.from({ length: tickCount + 1 }).map((_, idx) => {
      const ratio = idx / tickCount;
      const y = padTop + plotH * (1 - ratio);
      const tickVal = Math.round(niceMax * ratio);
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
        chart.showGridlines !== false && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "line",
          {
            x1: padLeft,
            y1: y,
            x2: padLeft + plotW,
            y2: y,
            stroke: gridColor,
            strokeWidth: 1,
            strokeDasharray: idx === 0 ? void 0 : "3 3"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: padLeft - 8,
            y: y + 4,
            textAnchor: "end",
            fill: axisColor,
            fontSize: 11,
            fontFamily: DEFAULT_FONT_FAMILY,
            children: tickVal
          }
        )
      ] }, idx);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "line",
      {
        x1: padLeft,
        y1: padTop + plotH,
        x2: padLeft + plotW,
        y2: padTop + plotH,
        stroke: axisColor,
        strokeOpacity: 0.5,
        strokeWidth: 1
      }
    ),
    chart.categories.map((cat, cIdx) => {
      const slotW = plotW / catCount;
      const x = padLeft + slotW * cIdx + slotW / 2;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "text",
        {
          x,
          y: padTop + plotH + 18,
          textAnchor: "middle",
          fill: axisColor,
          fontSize: 12,
          fontFamily: DEFAULT_FONT_FAMILY,
          children: cat
        },
        cIdx
      );
    }),
    chart.chartType === "bar" && chart.categories.map((_, cIdx) => {
      const slotW = plotW / catCount;
      const groupW = Math.min(slotW * 0.62, seriesCount * 46);
      const barGap = 8;
      const barW = Math.max(10, (groupW - barGap * (seriesCount - 1)) / seriesCount);
      const groupStartX = padLeft + slotW * cIdx + (slotW - groupW) / 2;
      return chart.series.map((s, sIdx) => {
        const val = s.values[cIdx] ?? 0;
        const h = Math.max(2, Math.max(0, val) / niceMax * plotH);
        const x = groupStartX + sIdx * (barW + barGap);
        const y = padTop + plotH - h;
        const fillColor = s.color ? normalizeHex(s.color) : DEFAULT_CHART_PALETTE[sIdx % DEFAULT_CHART_PALETTE.length];
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "rect",
            {
              x,
              y,
              width: barW,
              height: h,
              rx: 3,
              fill: `url(#grad-${shapeId}-${sIdx})`,
              stroke: fillColor,
              strokeWidth: 1
            }
          ),
          chart.showDataLabels !== false && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "text",
            {
              x: x + barW / 2,
              y: y - 6,
              textAnchor: "middle",
              fill: labelColor,
              fontSize: 11,
              fontWeight: 600,
              fontFamily: DEFAULT_FONT_FAMILY,
              children: [
                val,
                chart.unit ? chart.unit : ""
              ]
            }
          )
        ] }, `${cIdx}-${sIdx}`);
      });
    }),
    (chart.chartType === "line" || chart.chartType === "area") && chart.series.map((s, sIdx) => {
      const color = s.color ? normalizeHex(s.color) : DEFAULT_CHART_PALETTE[sIdx % DEFAULT_CHART_PALETTE.length];
      const points = chart.categories.map((_, cIdx) => {
        const slotW = plotW / catCount;
        const x = padLeft + slotW * cIdx + slotW / 2;
        const val = s.values[cIdx] ?? 0;
        const y = padTop + plotH - Math.max(0, val) / niceMax * plotH;
        return { x, y, val };
      });
      const polyPts = points.map((p) => `${p.x},${p.y}`).join(" ");
      const areaPath = points.length > 0 ? `M ${points[0].x} ${padTop + plotH} ` + points.map((p) => `L ${p.x} ${p.y}`).join(" ") + ` L ${points[points.length - 1].x} ${padTop + plotH} Z` : "";
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
        chart.chartType === "area" && areaPath && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: areaPath, fill: color, fillOpacity: 0.18 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "polyline",
          {
            fill: "none",
            stroke: color,
            strokeWidth: 2.6,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            points: polyPts
          }
        ),
        points.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: p.x, cy: p.y, r: 4, fill: color, stroke: "#090D18", strokeWidth: 1.5 }),
          chart.showDataLabels !== false && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "text",
            {
              x: p.x,
              y: p.y - 9,
              textAnchor: "middle",
              fill: labelColor,
              fontSize: 11,
              fontWeight: 600,
              children: p.val
            }
          )
        ] }, idx))
      ] }, sIdx);
    }),
    chart.showLegend !== false && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: `translate(${widthPx / 2 - chart.series.length * 64}, ${heightPx - 20})`, children: chart.series.map((s, sIdx) => {
      const color = s.color ? normalizeHex(s.color) : DEFAULT_CHART_PALETTE[sIdx % DEFAULT_CHART_PALETTE.length];
      const offset = sIdx * 130;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { transform: `translate(${offset}, 0)`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: 0, y: -8, width: 10, height: 10, rx: 2, fill: color }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "text",
          {
            x: 15,
            y: 1,
            fill: axisColor,
            fontSize: 11.5,
            fontFamily: DEFAULT_FONT_FAMILY,
            children: s.name
          }
        )
      ] }, sIdx);
    }) })
  ] });
}
function renderCustomShapeSvg(el, widthPx, heightPx, fillCss, borderCss, borderWidth) {
  const kind = el.shapeType;
  let points = "";
  if (kind === "triangle") {
    points = `${widthPx / 2},2 ${widthPx - 2},${heightPx - 2} 2,${heightPx - 2}`;
  } else if (kind === "diamond") {
    points = `${widthPx / 2},2 ${widthPx - 2},${heightPx / 2} ${widthPx / 2},${heightPx - 2} 2,${heightPx / 2}`;
  } else if (kind === "rightArrow") {
    const shaftY1 = heightPx * 0.28;
    const shaftY2 = heightPx * 0.72;
    const headX = widthPx * 0.65;
    points = `2,${shaftY1} ${headX},${shaftY1} ${headX},2 ${widthPx - 2},${heightPx / 2} ${headX},${heightPx - 2} ${headX},${shaftY2} 2,${shaftY2}`;
  } else if (kind === "leftArrow") {
    const shaftY1 = heightPx * 0.28;
    const shaftY2 = heightPx * 0.72;
    const headX = widthPx * 0.35;
    points = `2,${heightPx / 2} ${headX},2 ${headX},${shaftY1} ${widthPx - 2},${shaftY1} ${widthPx - 2},${shaftY2} ${headX},${shaftY2} ${headX},${heightPx - 2}`;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "svg",
    {
      width: widthPx,
      height: heightPx,
      style: { position: "absolute", inset: 0, pointerEvents: "none" },
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "polygon",
        {
          points,
          fill: fillCss,
          stroke: borderCss,
          strokeWidth: borderWidth,
          strokeLinejoin: "round"
        }
      )
    }
  );
}
var SlideRenderer = ({
  slide,
  widthPt = SLIDE_CANVAS_WIDTH_PT,
  heightPt = SLIDE_CANVAS_HEIGHT_PT,
  scale,
  interactive = false,
  editingShapeId = null,
  onCommitInlineText,
  onCancelInlineText,
  deckId,
  children
}) => {
  const stageWidthPx = ptToPx(widthPt);
  const stageHeightPx = ptToPx(heightPt);
  const scaledW = Math.round(stageWidthPx * scale * 10) / 10;
  const scaledH = Math.round(stageHeightPx * scale * 10) / 10;
  const bgHex = slide.background?.color || "090D18";
  const darkBg = isDarkBackground(bgHex);
  const backgroundCss = slide.background?.gradient ? slide.background.gradient : normalizeHex(bgHex);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "div",
    {
      className: "ppt-stage-outer",
      style: {
        width: `${scaledW}px`,
        height: `${scaledH}px`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "div",
        {
          className: "ppt-stage-inner",
          style: {
            width: `${stageWidthPx}px`,
            height: `${stageHeightPx}px`,
            transform: `scale(${scale})`,
            background: backgroundCss
          },
          children: [
            slide.elements.map((el, idx) => {
              const left = ptToPx(el.bounds.x);
              const top = ptToPx(el.bounds.y);
              const w = ptToPx(el.bounds.w);
              const h = ptToPx(el.bounds.h);
              const fillCss = el.fill ? toCssColor(el.fill.color, el.fill.alpha ?? 0) : "transparent";
              const borderWidth = el.border?.width ?? (el.border ? 1 : 0);
              const borderCss = el.border ? toCssColor(el.border.color, el.border.alpha ?? 0) : "transparent";
              const borderStyle = el.border?.dash === "dash" ? "dashed" : el.border?.dash === "dot" ? "dotted" : "solid";
              const isPolyShape = el.type === "shape" && (el.shapeType === "triangle" || el.shapeType === "diamond" || el.shapeType === "rightArrow" || el.shapeType === "leftArrow");
              const borderRadius = el.shapeType === "ellipse" ? "50%" : el.cornerRadius !== void 0 ? `${ptToPx(el.cornerRadius)}px` : el.shapeType === "roundRect" ? "10px" : "0px";
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "div",
                {
                  "data-shape-id": el.shape_id,
                  "data-shape-index": idx,
                  style: {
                    position: "absolute",
                    left: `${left}px`,
                    top: `${top}px`,
                    width: `${w}px`,
                    height: `${h}px`,
                    zIndex: el.zIndex ?? idx,
                    transform: el.rotation ? `rotate(${el.rotation}deg)` : void 0,
                    background: isPolyShape ? "transparent" : fillCss,
                    border: !isPolyShape && borderWidth > 0 && borderCss !== "transparent" ? `${borderWidth}px ${borderStyle} ${borderCss}` : void 0,
                    borderRadius,
                    boxSizing: "border-box",
                    pointerEvents: interactive ? "auto" : "none"
                  },
                  children: [
                    isPolyShape && renderCustomShapeSvg(el, w, h, fillCss, borderCss, borderWidth),
                    el.type === "line" && el.line && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                      "svg",
                      {
                        width: Math.max(w, 4),
                        height: Math.max(h, 4),
                        style: { overflow: "visible", display: "block" },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                            "marker",
                            {
                              id: `arrow-end-${el.shape_id}`,
                              viewBox: "0 0 10 10",
                              refX: "8",
                              refY: "5",
                              markerWidth: "6",
                              markerHeight: "6",
                              orient: "auto-start-reverse",
                              children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: normalizeHex(el.line.color) })
                            }
                          ) }),
                          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                            "line",
                            {
                              x1: ptToPx(el.line.x1 - el.bounds.x),
                              y1: ptToPx(el.line.y1 - el.bounds.y),
                              x2: ptToPx(el.line.x2 - el.bounds.x),
                              y2: ptToPx(el.line.y2 - el.bounds.y),
                              stroke: normalizeHex(el.line.color),
                              strokeWidth: el.line.width || 2,
                              strokeDasharray: dashArrayFor(el.line.dash, el.line.width || 2),
                              markerEnd: el.line.lineType === "arrow" || el.line.lineType === "doubleArrow" ? `url(#arrow-end-${el.shape_id})` : void 0,
                              markerStart: el.line.lineType === "doubleArrow" ? `url(#arrow-end-${el.shape_id})` : void 0
                            }
                          )
                        ]
                      }
                    ),
                    el.type === "table" && el.table && renderTable(el.table, w, h),
                    el.type === "chart" && el.chart && renderChart(el.chart, w, h, darkBg, el.shape_id),
                    el.type === "svg" && el.svg && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "svg",
                      {
                        width: w,
                        height: h,
                        viewBox: el.svg.viewBox,
                        dangerouslySetInnerHTML: { __html: sanitizeSvgMarkup(el.svg.markup) }
                      }
                    ),
                    el.type === "image" && el.image && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                      "img",
                      {
                        src: resolveImageSrc(el.image.src, { deckId }),
                        alt: el.image.alt || "",
                        style: {
                          width: "100%",
                          height: "100%",
                          objectFit: el.image.objectFit || "cover",
                          display: "block"
                        }
                      }
                    ),
                    el.text && renderTextContent(
                      el.text,
                      editingShapeId === el.shape_id,
                      (newVal) => onCommitInlineText?.(el.shape_id, newVal),
                      onCancelInlineText
                    )
                  ]
                },
                el.shape_id
              );
            }),
            children
          ]
        }
      )
    }
  );
};

// src/client/components/SlideCanvas.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var HANDLES = [
  { dir: "nw", style: { top: -4, left: -4 }, cursor: "nwse-resize" },
  { dir: "n", style: { top: -4, left: "50%", marginLeft: -4 }, cursor: "ns-resize" },
  { dir: "ne", style: { top: -4, right: -4 }, cursor: "nesw-resize" },
  { dir: "e", style: { top: "50%", right: -4, marginTop: -4 }, cursor: "ew-resize" },
  { dir: "se", style: { bottom: -4, right: -4 }, cursor: "nwse-resize" },
  { dir: "s", style: { bottom: -4, left: "50%", marginLeft: -4 }, cursor: "ns-resize" },
  { dir: "sw", style: { bottom: -4, left: -4 }, cursor: "nesw-resize" },
  { dir: "w", style: { top: "50%", left: -4, marginTop: -4 }, cursor: "ew-resize" }
];
var SlideCanvas = ({
  deck,
  slide,
  pageIndex,
  zoomPercent,
  isMarqueeMode,
  selectedShapeIds,
  flashShapeIds,
  onToggleMarqueeMode,
  onSelectShapes,
  onMoveResizeElement,
  onCommitInlineText,
  onReorderTop,
  onDuplicateElement,
  onDeleteElement,
  onSendSelectionToComposer,
  onSendSelectionAiEdit,
  onToast
}) => {
  const stageScale = zoomPercent / 100;
  const pxPerPt = PT_TO_PX_RATIO * stageScale;
  const stageContainerRef = (0, import_react7.useRef)(null);
  const [editingShapeId, setEditingShapeId] = (0, import_react7.useState)(null);
  const [snapGuides, setSnapGuides] = (0, import_react7.useState)({});
  const [dragPreview, setDragPreview] = (0, import_react7.useState)(null);
  const [marqueeDraft, setMarqueeDraft] = (0, import_react7.useState)(null);
  const [marqueeResult, setMarqueeResult] = (0, import_react7.useState)(null);
  const [wholeSlideResult, setWholeSlideResult] = (0, import_react7.useState)(null);
  const [aiInputOpen, setAiInputOpen] = (0, import_react7.useState)(false);
  const [aiPromptText, setAiPromptText] = (0, import_react7.useState)("");
  const [inspectPayload, setInspectPayload] = (0, import_react7.useState)(null);
  (0, import_react7.useEffect)(() => {
    setMarqueeDraft(null);
    setMarqueeResult(null);
    setWholeSlideResult(null);
    setDragPreview(null);
    setAiInputOpen(false);
  }, [deck.file_id, pageIndex]);
  const effectiveSlide = (0, import_react7.useMemo)(() => {
    if (!dragPreview) return slide;
    return {
      ...slide,
      elements: slide.elements.map(
        (el) => el.shape_id === dragPreview.shapeId ? { ...el, bounds: dragPreview.bounds } : el
      )
    };
  }, [slide, dragPreview]);
  const handleSelectWholeSlide = () => {
    setEditingShapeId(null);
    setMarqueeDraft(null);
    setMarqueeResult(null);
    const payload = buildWholeSlideSelectionPayload(deck, pageIndex);
    setWholeSlideResult(payload);
    onSelectShapes(payload.shape_ids);
  };
  const liveMarqueeHits = (0, import_react7.useMemo)(() => {
    const activeBox = marqueeDraft ?? marqueeResult?.bbox_pt ?? null;
    if (!activeBox || activeBox.w < 2 && activeBox.h < 2) return /* @__PURE__ */ new Set();
    const q = querySlideRegion(slide, pageIndex, activeBox, {
      minOverlapRatio: 0.05,
      selectionMode: "free-marquee"
    });
    return new Set(q.elements.map((e) => e.shape_id));
  }, [marqueeDraft, marqueeResult, slide, pageIndex]);
  const clientToSlidePt = (clientX, clientY) => {
    const rect = stageContainerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const x = Math.max(0, Math.min(deck.width_pt, (clientX - rect.left) / pxPerPt));
    const y = Math.max(0, Math.min(deck.height_pt, (clientY - rect.top) / pxPerPt));
    return { x, y };
  };
  const handleStageMouseDown = (e) => {
    if (isMarqueeMode) {
      e.preventDefault();
      e.stopPropagation();
      setEditingShapeId(null);
      setMarqueeResult(null);
      setWholeSlideResult(null);
      setAiInputOpen(false);
      const start = clientToSlidePt(e.clientX, e.clientY);
      setMarqueeDraft({ x: start.x, y: start.y, w: 0, h: 0 });
      const onMove = (ev) => {
        const cur = clientToSlidePt(ev.clientX, ev.clientY);
        setMarqueeDraft(
          normalizeRectPt({
            x: start.x,
            y: start.y,
            w: cur.x - start.x,
            h: cur.y - start.y
          })
        );
      };
      const onUp = (ev) => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        const end = clientToSlidePt(ev.clientX, ev.clientY);
        const rect = normalizeRectPt({
          x: start.x,
          y: start.y,
          w: end.x - start.x,
          h: end.y - start.y
        });
        setMarqueeDraft(null);
        if (rect.w < FREE_MARQUEE_MIN_DRAG_PT && rect.h < FREE_MARQUEE_MIN_DRAG_PT) {
          const pointBox = {
            x: Math.max(0, end.x - 8),
            y: Math.max(0, end.y - 8),
            w: 16,
            h: 16
          };
          const payload = buildSelectionPayload(deck, pageIndex, {
            bbox_pt: pointBox,
            selection_mode: "free-marquee"
          });
          setMarqueeResult(payload);
          onSelectShapes(payload.shape_ids);
        } else {
          const payload = buildSelectionPayload(deck, pageIndex, {
            bbox_pt: rect,
            selection_mode: "free-marquee"
          });
          setMarqueeResult(payload);
          onSelectShapes(payload.shape_ids);
        }
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      return;
    }
    if (e.target === e.currentTarget) {
      onSelectShapes([]);
      setEditingShapeId(null);
      setWholeSlideResult(null);
      setAiInputOpen(false);
    }
  };
  const handleElementMouseDown = (e, el) => {
    if (isMarqueeMode) return;
    e.stopPropagation();
    if (editingShapeId === el.shape_id) return;
    setEditingShapeId(null);
    setWholeSlideResult(null);
    setAiInputOpen(false);
    let nextIds;
    if (e.shiftKey) {
      nextIds = selectedShapeIds.includes(el.shape_id) ? selectedShapeIds.filter((id) => id !== el.shape_id) : [...selectedShapeIds, el.shape_id];
    } else {
      nextIds = [el.shape_id];
    }
    onSelectShapes(nextIds);
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = { ...el.bounds };
    let moved = false;
    let latestBounds = null;
    const otherCenterXs = [
      deck.width_pt / 2,
      ...slide.elements.filter((o) => o.shape_id !== el.shape_id).map((o) => o.bounds.x + o.bounds.w / 2)
    ];
    const otherCenterYs = [
      deck.height_pt / 2,
      ...slide.elements.filter((o) => o.shape_id !== el.shape_id).map((o) => o.bounds.y + o.bounds.h / 2)
    ];
    const onMove = (ev) => {
      const dxPt = (ev.clientX - startX) / pxPerPt;
      const dyPt = (ev.clientY - startY) / pxPerPt;
      if (Math.abs(dxPt) > 1.5 || Math.abs(dyPt) > 1.5) moved = true;
      if (!moved) return;
      let nextX = orig.x + dxPt;
      let nextY = orig.y + dyPt;
      const guides = {};
      const myCx = nextX + orig.w / 2;
      for (const cx of otherCenterXs) {
        if (Math.abs(myCx - cx) <= SNAP_GUIDE_THRESHOLD_PT) {
          nextX = cx - orig.w / 2;
          guides.v = cx;
          break;
        }
      }
      const myCy = nextY + orig.h / 2;
      for (const cy of otherCenterYs) {
        if (Math.abs(myCy - cy) <= SNAP_GUIDE_THRESHOLD_PT) {
          nextY = cy - orig.h / 2;
          guides.h = cy;
          break;
        }
      }
      setSnapGuides(guides);
      latestBounds = {
        ...orig,
        x: Math.round(nextX * 10) / 10,
        y: Math.round(nextY * 10) / 10
      };
      setDragPreview({ shapeId: el.shape_id, bounds: latestBounds });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      setSnapGuides({});
      setDragPreview(null);
      if (moved && latestBounds && (latestBounds.x !== orig.x || latestBounds.y !== orig.y)) {
        onMoveResizeElement(el.shape_id, latestBounds, "move");
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const handleResizeMouseDown = (e, el, dir) => {
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = { ...el.bounds };
    let latestBounds = null;
    const onMove = (ev) => {
      const dx = (ev.clientX - startX) / pxPerPt;
      const dy = (ev.clientY - startY) / pxPerPt;
      let { x, y, w, h } = orig;
      if (dir.includes("e")) w = Math.max(16, orig.w + dx);
      if (dir.includes("s")) h = Math.max(12, orig.h + dy);
      if (dir.includes("w")) {
        const nextW = Math.max(16, orig.w - dx);
        x = orig.x + (orig.w - nextW);
        w = nextW;
      }
      if (dir.includes("n")) {
        const nextH = Math.max(12, orig.h - dy);
        y = orig.y + (orig.h - nextH);
        h = nextH;
      }
      latestBounds = {
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        w: Math.round(w * 10) / 10,
        h: Math.round(h * 10) / 10
      };
      setDragPreview({ shapeId: el.shape_id, bounds: latestBounds });
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      setDragPreview(null);
      if (latestBounds && (latestBounds.x !== orig.x || latestBounds.y !== orig.y || latestBounds.w !== orig.w || latestBounds.h !== orig.h)) {
        onMoveResizeElement(el.shape_id, latestBounds, "resize");
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  const singleSelectedEl = selectedShapeIds.length === 1 ? effectiveSlide.elements.find((e) => e.shape_id === selectedShapeIds[0]) : void 0;
  const activeBoxToDraw = marqueeDraft ?? marqueeResult?.bbox_pt ?? null;
  const activeHudResult = wholeSlideResult ?? (isMarqueeMode ? marqueeResult : null);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ppt-canvas-pane", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "div",
      {
        className: `ppt-canvas-viewport ${isMarqueeMode ? "is-marquee-mode" : ""}`,
        onMouseDown: (e) => {
          if (e.target === e.currentTarget && !isMarqueeMode) {
            onSelectShapes([]);
            setEditingShapeId(null);
            setWholeSlideResult(null);
            setAiInputOpen(false);
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ppt-canvas-floating-tools", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "button",
              {
                type: "button",
                className: `ppt-whole-slide-pill ${wholeSlideResult ? "is-on" : ""}`,
                "data-testid": "ppt-select-whole-slide-btn",
                onClick: () => {
                  if (wholeSlideResult) {
                    setWholeSlideResult(null);
                    setAiInputOpen(false);
                    onSelectShapes([]);
                  } else {
                    handleSelectWholeSlide();
                  }
                },
                title: "\u9009\u4E2D\u5F53\u524D\u6574\u9875\uFF0C\u76F4\u63A5\u5F15\u7528\u7ED9 Agent \u8FDB\u884C\u6574\u9875\u4FEE\u6539\u6216\u91CD\u6392\u7248",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Layers, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u5F15\u7528\u6574\u9875" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "button",
              {
                type: "button",
                className: `ppt-marquee-pill ${isMarqueeMode ? "is-on" : ""}`,
                "data-testid": "ppt-free-marquee-toggle",
                onClick: () => {
                  setWholeSlideResult(null);
                  if (isMarqueeMode) {
                    setMarqueeDraft(null);
                    setMarqueeResult(null);
                    setAiInputOpen(false);
                  }
                  onToggleMarqueeMode();
                },
                title: "\u5F00\u542F\u540E\u53EF\u5728\u5E7B\u706F\u7247\u4E0A\u81EA\u7531\u62D6\u6846\uFF0C\u7CBE\u51C6\u7D22\u5F15\u9009\u4E2D\u5143\u7D20\u5E76\u63A8\u9001\u5230 Agent \u5BF9\u8BDD",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Crosshair, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "\u81EA\u7531\u6846\u9009\u6A21\u5F0F" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ppt-switch-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ppt-switch-thumb" }) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "div",
            {
              ref: stageContainerRef,
              style: { position: "relative" },
              onMouseDown: handleStageMouseDown,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  SlideRenderer,
                  {
                    slide: effectiveSlide,
                    widthPt: deck.width_pt,
                    heightPt: deck.height_pt,
                    scale: stageScale,
                    interactive: !isMarqueeMode,
                    editingShapeId,
                    onCommitInlineText: (id, txt) => {
                      onCommitInlineText(id, txt);
                      setEditingShapeId(null);
                    },
                    onCancelInlineText: () => setEditingShapeId(null),
                    deckId: deck.file_id,
                    children: [
                      snapGuides.v !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                        "div",
                        {
                          className: "ppt-snap-guide-v",
                          style: { left: `${snapGuides.v * PT_TO_PX_RATIO}px` }
                        }
                      ),
                      snapGuides.h !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                        "div",
                        {
                          className: "ppt-snap-guide-h",
                          style: { top: `${snapGuides.h * PT_TO_PX_RATIO}px` }
                        }
                      ),
                      effectiveSlide.elements.map((el) => {
                        const isSelected = selectedShapeIds.includes(el.shape_id);
                        const isMarqueeHit = liveMarqueeHits.has(el.shape_id);
                        const isFlashing = flashShapeIds.includes(el.shape_id);
                        const leftPx = el.bounds.x * PT_TO_PX_RATIO;
                        const topPx = el.bounds.y * PT_TO_PX_RATIO;
                        const wPx = el.bounds.w * PT_TO_PX_RATIO;
                        const hPx = el.bounds.h * PT_TO_PX_RATIO;
                        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                          "div",
                          {
                            className: `ppt-el-overlay ${isSelected ? "is-selected" : ""} ${isMarqueeHit ? "is-marquee-hit" : ""} ${isFlashing ? "is-flash-target" : ""}`,
                            style: {
                              left: `${leftPx}px`,
                              top: `${topPx}px`,
                              width: `${wPx}px`,
                              height: `${hPx}px`,
                              zIndex: (el.zIndex ?? 0) + 100,
                              pointerEvents: isMarqueeMode ? "none" : "auto",
                              cursor: isMarqueeMode ? "crosshair" : "move"
                            },
                            onMouseDown: (e) => handleElementMouseDown(e, el),
                            onDoubleClick: (e) => {
                              if (isMarqueeMode) return;
                              e.stopPropagation();
                              if (el.text || el.type === "text" || el.type === "shape") {
                                setEditingShapeId(el.shape_id);
                              }
                            },
                            children: [
                              (isMarqueeHit || isSelected && isMarqueeMode) && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ppt-shape-id-badge", children: el.shape_id }),
                              !isMarqueeMode && isSelected && selectedShapeIds.length === 1 && editingShapeId !== el.shape_id && HANDLES.map((h) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                                "div",
                                {
                                  className: "ppt-resize-handle",
                                  style: { ...h.style, cursor: h.cursor },
                                  onMouseDown: (e) => handleResizeMouseDown(e, el, h.dir)
                                },
                                h.dir
                              ))
                            ]
                          },
                          `ov_${el.shape_id}`
                        );
                      }),
                      activeBoxToDraw && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                        "div",
                        {
                          className: "ppt-marquee-rect",
                          style: {
                            left: `${activeBoxToDraw.x * PT_TO_PX_RATIO}px`,
                            top: `${activeBoxToDraw.y * PT_TO_PX_RATIO}px`,
                            width: `${Math.max(4, activeBoxToDraw.w * PT_TO_PX_RATIO)}px`,
                            height: `${Math.max(4, activeBoxToDraw.h * PT_TO_PX_RATIO)}px`
                          }
                        }
                      ),
                      wholeSlideResult && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "ppt-whole-slide-outline" })
                    ]
                  }
                ),
                !isMarqueeMode && !wholeSlideResult && singleSelectedEl && !editingShapeId && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "div",
                  {
                    className: "ppt-el-mini-toolbar",
                    style: {
                      left: `${Math.max(0, singleSelectedEl.bounds.x * pxPerPt)}px`,
                      top: `${Math.max(4, singleSelectedEl.bounds.y * pxPerPt - 34)}px`
                    },
                    onMouseDown: (e) => e.stopPropagation(),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "ppt-mini-tb-btn is-accent",
                          onClick: () => {
                            const payload = buildSelectionPayload(deck, pageIndex, {
                              shape_ids: [singleSelectedEl.shape_id],
                              selection_mode: "element"
                            });
                            onSendSelectionToComposer(payload);
                          },
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MessageSquarePlus, { size: 12 }),
                            " \u5F15\u7528\u5230\u5BF9\u8BDD"
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "ppt-mini-tb-btn",
                          title: "\u7F6E\u4E8E\u9876\u5C42",
                          onClick: () => onReorderTop(singleSelectedEl.shape_id),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ArrowUpToLine, { size: 12 }),
                            " \u7F6E\u9876"
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "ppt-mini-tb-btn",
                          title: "\u590D\u5236\u5143\u7D20",
                          onClick: () => onDuplicateElement(singleSelectedEl.shape_id),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Copy, { size: 12 }),
                            " \u590D\u5236"
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "ppt-mini-tb-btn",
                          style: { color: "#dc2626" },
                          title: "\u5220\u9664\u5143\u7D20",
                          onClick: () => onDeleteElement(singleSelectedEl.shape_id),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Trash2, { size: 12 }),
                            " \u5220\u9664"
                          ]
                        }
                      )
                    ]
                  }
                ),
                activeHudResult && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "div",
                  {
                    className: "ppt-marquee-hud",
                    "data-testid": activeHudResult.selection_mode === "whole-slide" ? "ppt-whole-slide-hud" : "ppt-marquee-hud",
                    style: {
                      left: `${Math.max(
                        8,
                        Math.min(
                          deck.width_pt * pxPerPt - 330,
                          activeHudResult.selection_mode === "whole-slide" ? (deck.width_pt * pxPerPt - 340) / 2 : activeHudResult.bbox_pt.x * pxPerPt
                        )
                      )}px`,
                      top: `${Math.min(
                        deck.height_pt * pxPerPt - 20,
                        activeHudResult.selection_mode === "whole-slide" ? deck.height_pt * pxPerPt + 10 : (activeHudResult.bbox_pt.y + activeHudResult.bbox_pt.h) * pxPerPt + 10
                      )}px`
                    },
                    onMouseDown: (e) => e.stopPropagation(),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ppt-marquee-hud-meta", children: [
                        activeHudResult.selection_mode === "whole-slide" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ppt-hud-tag", children: "\u6574\u9875\u6A21\u5F0F" }),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "ppt-hud-tag", children: [
                          "page_index: ",
                          activeHudResult.page_index
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ppt-hud-tag", children: activeHudResult.selection_mode === "whole-slide" ? `\u5171 ${activeHudResult.shape_ids.length} \u4E2A\u5143\u7D20` : `\u547D\u4E2D ${activeHudResult.shape_ids.length} \u4E2A\u5143\u7D20` }),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "ppt-hud-tag", children: [
                          "bbox: [",
                          Math.round(activeHudResult.bbox_pt.x),
                          ",",
                          " ",
                          Math.round(activeHudResult.bbox_pt.y),
                          ",",
                          " ",
                          Math.round(activeHudResult.bbox_pt.w),
                          ",",
                          " ",
                          Math.round(activeHudResult.bbox_pt.h),
                          "] pt"
                        ] })
                      ] }),
                      activeHudResult.shape_ids.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "div",
                        {
                          style: {
                            fontSize: 11,
                            color: "#475569",
                            marginBottom: 8,
                            fontFamily: "var(--dsh-font-mono)",
                            wordBreak: "break-all"
                          },
                          children: [
                            "shape_ids: ",
                            activeHudResult.shape_ids.join(", ")
                          ]
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "ppt-hud-actions", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "ppt-hud-btn primary",
                            onClick: () => {
                              onSendSelectionToComposer(activeHudResult);
                              onToast(
                                activeHudResult.selection_mode === "whole-slide" ? `\u5DF2\u5C06\u7B2C ${activeHudResult.page_index + 1} \u9875\u6574\u9875\u5F15\u7528\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846` : "\u5DF2\u5C06\u7EC6\u7C92\u5EA6\u9009\u533A\u82AF\u7247\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846"
                              );
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MessageSquarePlus, { size: 12 }),
                              " \u5F15\u7528\u5230\u5BF9\u8BDD"
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "ppt-hud-btn",
                            onClick: () => setAiInputOpen((v) => !v),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Sparkles, { size: 12 }),
                              " ",
                              activeHudResult.selection_mode === "whole-slide" ? "AI \u6574\u9875\u4FEE\u6539" : "AI \u7CBE\u51C6\u4FEE\u6539"
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "ppt-hud-btn",
                            onClick: () => setInspectPayload(activeHudResult),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CodeXml, { size: 12 }),
                              " \u67E5\u770B\u7D22\u5F15 JSON"
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                          "button",
                          {
                            type: "button",
                            className: "ppt-hud-btn",
                            onClick: () => {
                              setMarqueeResult(null);
                              setWholeSlideResult(null);
                              setAiInputOpen(false);
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(X, { size: 12 }),
                              " \u53D6\u6D88"
                            ]
                          }
                        )
                      ] }),
                      aiInputOpen && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                        "form",
                        {
                          className: "ppt-hud-ai-row",
                          onSubmit: (e) => {
                            e.preventDefault();
                            if (!aiPromptText.trim()) return;
                            onSendSelectionAiEdit(activeHudResult, aiPromptText.trim());
                            setAiPromptText("");
                            setAiInputOpen(false);
                          },
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                              "input",
                              {
                                className: "ppt-hud-ai-input",
                                autoFocus: true,
                                placeholder: activeHudResult.selection_mode === "whole-slide" ? "\u8F93\u5165\u6574\u9875\u4FEE\u6539\u6307\u4EE4\uFF0C\u5982\uFF1A\u6574\u4F53\u91CD\u6392\u4E3A\u4E09\u680F\u5361\u7247\u3001\u6362\u6D45\u8272\u4E3B\u9898\u3001\u7CBE\u7B80\u6587\u6848" : "\u8F93\u5165\u4FEE\u6539\u6307\u4EE4\uFF0C\u5982\uFF1A\u6539\u6210\u8367\u5149\u9752\u3001\u6807\u9898\u6539\u77ED\u3001\u6570\u503C\u6539 80%",
                                value: aiPromptText,
                                onChange: (e) => setAiPromptText(e.target.value)
                              }
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "submit", className: "ppt-hud-btn primary", children: "\u53D1\u9001" })
                          ]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    inspectPayload && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      IndexInspectorModal,
      {
        payload: inspectPayload,
        xmlPreview: `<tencent_docs_selection>
  <selection_payload format="json">${JSON.stringify(
          inspectPayload
        )}</selection_payload>
</tencent_docs_selection>`,
        onClose: () => setInspectPayload(null),
        onCopy: (txt) => {
          navigator.clipboard?.writeText(txt).catch(() => {
          });
          onToast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
        }
      }
    )
  ] });
};

// src/client/components/SlideshowModal.tsx
var import_react8 = require("react");
var import_react_dom = require("react-dom");
var import_jsx_runtime8 = require("react/jsx-runtime");
var AUTO_HIDE_DELAY_MS = 2e3;
var SlideshowModal = ({
  deck,
  initialPageIndex,
  onClose
}) => {
  const [pageIdx, setPageIdx] = (0, import_react8.useState)(
    Math.max(0, Math.min(deck.slides.length - 1, initialPageIndex))
  );
  const [showNotes, setShowNotes] = (0, import_react8.useState)(false);
  const [controlsVisible, setControlsVisible] = (0, import_react8.useState)(true);
  const [viewport, setViewport] = (0, import_react8.useState)(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1280,
    h: typeof window !== "undefined" ? window.innerHeight : 720
  }));
  const containerRef = (0, import_react8.useRef)(null);
  const pageIdxRef = (0, import_react8.useRef)(pageIdx);
  pageIdxRef.current = pageIdx;
  const onCloseRef = (0, import_react8.useRef)(onClose);
  onCloseRef.current = onClose;
  const enteredFullscreenRef = (0, import_react8.useRef)(false);
  const closedRef = (0, import_react8.useRef)(false);
  const isHoveringControlsRef = (0, import_react8.useRef)(false);
  const hideTimerRef = (0, import_react8.useRef)(null);
  const clearHideTimer = (0, import_react8.useCallback)(() => {
    if (hideTimerRef.current !== null) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);
  const scheduleHideControls = (0, import_react8.useCallback)(() => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      if (!isHoveringControlsRef.current) {
        setControlsVisible(false);
      }
    }, AUTO_HIDE_DELAY_MS);
  }, [clearHideTimer]);
  const triggerClose = (0, import_react8.useCallback)(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    clearHideTimer();
    if (typeof document !== "undefined" && document.fullscreenElement === containerRef.current && typeof document.exitFullscreen === "function") {
      void document.exitFullscreen().catch(() => {
      });
    }
    onCloseRef.current(pageIdxRef.current);
  }, [clearHideTimer]);
  (0, import_react8.useEffect)(() => {
    const el = containerRef.current;
    const updateViewport = () => {
      if (typeof window === "undefined") return;
      setViewport({
        w: window.innerWidth || 1280,
        h: window.innerHeight || 720
      });
    };
    const handleFullscreenChange = () => {
      updateViewport();
      if (typeof document === "undefined") return;
      if (document.fullscreenElement === el) {
        enteredFullscreenRef.current = true;
      } else if (enteredFullscreenRef.current && !document.fullscreenElement) {
        triggerClose();
      }
    };
    if (el && typeof el.requestFullscreen === "function") {
      try {
        Promise.resolve(el.requestFullscreen()).then(() => {
          enteredFullscreenRef.current = true;
          updateViewport();
        }).catch(() => {
        });
      } catch {
      }
    }
    scheduleHideControls();
    window.addEventListener("resize", updateViewport);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      clearHideTimer();
      window.removeEventListener("resize", updateViewport);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if (typeof document !== "undefined" && document.fullscreenElement === el && typeof document.exitFullscreen === "function") {
        void document.exitFullscreen().catch(() => {
        });
      }
    };
  }, [clearHideTimer, scheduleHideControls, triggerClose]);
  (0, import_react8.useEffect)(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        triggerClose();
      } else if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        e.stopPropagation();
        setPageIdx((i) => Math.min(deck.slides.length - 1, i + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        e.stopPropagation();
        setPageIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        setPageIdx(0);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        setPageIdx(Math.max(0, deck.slides.length - 1));
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        e.stopPropagation();
        setShowNotes((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deck.slides.length, triggerClose]);
  const slide = deck.slides[pageIdx];
  if (!slide) return null;
  const baseW = deck.width_pt * PT_TO_PX_RATIO;
  const baseH = deck.height_pt * PT_TO_PX_RATIO;
  const padX = Math.max(16, viewport.w * 0.02);
  const padY = Math.max(16, viewport.h * 0.02);
  const scale = Math.max(
    0.2,
    Math.min((viewport.w - padX) / baseW, (viewport.h - padY) / baseH)
  );
  const modalContent = /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    "div",
    {
      ref: containerRef,
      className: `ppt-slideshow-backdrop dsh-plugin-root ${controlsVisible ? "" : "is-idle"}`,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "\u5168\u5C4F\u653E\u6620\u6A21\u5F0F",
      "data-testid": "ppt-slideshow-modal",
      onMouseMove: () => {
        setControlsVisible(true);
        scheduleHideControls();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "ppt-slideshow-stage", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          SlideRenderer,
          {
            slide,
            widthPt: deck.width_pt,
            heightPt: deck.height_pt,
            scale,
            deckId: deck.file_id
          }
        ) }),
        showNotes && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "aside",
          {
            className: "ppt-slideshow-notes-drawer",
            "aria-label": "\u6F14\u8BB2\u8005\u5907\u6CE8",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "ppt-slideshow-notes-title", children: [
                "\u6F14\u8BB2\u8005\u5907\u6CE8 (\u7B2C ",
                pageIdx + 1,
                " \u9875)"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "ppt-slideshow-notes-body", children: slide.notes || "\uFF08\u5F53\u524D\u9875\u6682\u65E0\u6F14\u8BB2\u8005\u5907\u6CE8\uFF09" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "div",
          {
            className: `ppt-slideshow-controls ${controlsVisible ? "is-visible" : "is-hidden"}`,
            onMouseEnter: () => {
              isHoveringControlsRef.current = true;
              clearHideTimer();
              setControlsVisible(true);
            },
            onMouseLeave: () => {
              isHoveringControlsRef.current = false;
              scheduleHideControls();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-slideshow-btn",
                  disabled: pageIdx === 0,
                  title: "\u4E0A\u4E00\u9875 (\u2190)",
                  onClick: () => setPageIdx((i) => Math.max(0, i - 1)),
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronLeft, { size: 14 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
                pageIdx + 1,
                " / ",
                deck.slides.length,
                " \xB7 ",
                slide.title
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-slideshow-btn",
                  disabled: pageIdx >= deck.slides.length - 1,
                  title: "\u4E0B\u4E00\u9875 (\u2192 / \u7A7A\u683C)",
                  onClick: () => setPageIdx((i) => Math.min(deck.slides.length - 1, i + 1)),
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ChevronRight, { size: 14 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: `ppt-slideshow-btn ${showNotes ? "is-active" : ""}`,
                  onClick: () => setShowNotes((v) => !v),
                  title: "\u5207\u6362\u6F14\u8BB2\u8005\u5907\u6CE8\u9762\u677F (N)",
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(StickyNote, { size: 13 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-slideshow-btn",
                  onClick: triggerClose,
                  title: "\u9000\u51FA\u653E\u6620 (Esc)",
                  children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(X, { size: 14 })
                }
              )
            ]
          }
        )
      ]
    }
  );
  if (typeof document !== "undefined" && document.body) {
    return (0, import_react_dom.createPortal)(modalContent, document.body);
  }
  return modalContent;
};

// src/client/components/TabStrip.tsx
var import_react9 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var TabStrip = ({
  decks,
  activeDeckId,
  dirtyIds,
  isFullscreen,
  onSelectTab,
  onCloseTab,
  onCreateBlankDeck,
  onImportLocalPptx,
  onToggleFullscreen,
  onCollapseSidebar
}) => {
  const [plusMenuOpen, setPlusMenuOpen] = (0, import_react9.useState)(false);
  const fileInputRef = (0, import_react9.useRef)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ppt-tab-strip", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ppt-tabs-scroll", children: [
      decks.map((deck) => {
        const active = deck.file_id === activeDeckId;
        const isDirty = dirtyIds?.has(deck.file_id);
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "div",
          {
            className: `ppt-tab-item ${active ? "is-active" : ""}`,
            role: "tab",
            "aria-selected": active,
            onClick: () => onSelectTab(deck.file_id),
            title: deck.file_name,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-ppt-badge-sm", "aria-hidden": "true", children: "P" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "ppt-tab-label", children: [
                deck.file_name,
                isDirty ? " *" : ""
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  className: "ppt-tab-close",
                  "aria-label": `\u5173\u95ED ${deck.file_name}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    onCloseTab(deck.file_id);
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(X, { size: 12 })
                }
              )
            ]
          },
          deck.file_id
        );
      }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ppt-tab-plus-wrap ppt-popover-anchor", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-icon-btn",
            title: "\u65B0\u5EFA\u6216\u5BFC\u5165 .pptx \u6F14\u793A\u6587\u7A3F",
            "data-testid": "ppt-tab-add-btn",
            onClick: () => setPlusMenuOpen((v) => !v),
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Plus, { size: 16 })
          }
        ),
        plusMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ppt-dropdown-menu", style: { minWidth: 196 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              type: "button",
              className: "ppt-dropdown-item",
              onClick: () => {
                setPlusMenuOpen(false);
                onCreateBlankDeck();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(FilePlus2, { size: 14 }),
                "\u65B0\u5EFA\u7A7A\u767D 16:9 \u6F14\u793A\u6587\u7A3F"
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              type: "button",
              className: "ppt-dropdown-item",
              onClick: () => {
                setPlusMenuOpen(false);
                fileInputRef.current?.click();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(FolderOpen, { size: 14 }),
                "\u5BFC\u5165\u672C\u5730 .pptx \u6587\u4EF6..."
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: ".pptx",
            style: { display: "none" },
            onChange: (e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportLocalPptx(file);
                e.target.value = "";
              }
            }
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ppt-tab-strip-right", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          title: isFullscreen ? "\u9000\u51FA\u5168\u5C4F" : "\u5C55\u5F00\u5168\u5C4F",
          onClick: onToggleFullscreen,
          children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Minimize2, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Maximize2, { size: 15 })
        }
      ),
      onCollapseSidebar && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-icon-btn",
          title: "\u6298\u53E0\u53F3\u4FA7\u5DE5\u4F5C\u533A",
          onClick: onCollapseSidebar,
          children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PanelRightClose, { size: 15 })
        }
      )
    ] })
  ] });
};

// src/client/components/ThumbnailRail.tsx
var import_react10 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var ThumbnailRail = ({
  slides,
  widthPt,
  heightPt,
  activePageIndex,
  onSelectPage,
  onSelectWholeSlide,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
  onMovePage,
  deckId
}) => {
  const [dragIndex, setDragIndex] = (0, import_react10.useState)(null);
  const [dragOverIndex, setDragOverIndex] = (0, import_react10.useState)(null);
  const thumbScale = 104 / (widthPt * PT_TO_PX_RATIO);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("aside", { className: "ppt-thumbnail-rail", "aria-label": "\u5E7B\u706F\u7247\u7F29\u7565\u56FE\u5BFC\u822A", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "button",
      {
        type: "button",
        className: "ppt-add-slide-btn",
        onClick: onAddPage,
        "data-testid": "ppt-add-slide-btn",
        children: "\u6DFB\u52A0\u9875\u9762"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ppt-thumb-list", children: slides.map((slide, idx) => {
      const active = idx === activePageIndex;
      const isOver = dragOverIndex === idx && dragIndex !== idx;
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "div",
        {
          className: `ppt-thumb-row ${active ? "is-active" : ""} ${isOver ? "is-drag-over" : ""}`,
          draggable: true,
          onDragStart: (e) => {
            setDragIndex(idx);
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", String(idx));
          },
          onDragOver: (e) => {
            e.preventDefault();
            setDragOverIndex(idx);
          },
          onDragLeave: () => {
            if (dragOverIndex === idx) setDragOverIndex(null);
          },
          onDrop: (e) => {
            e.preventDefault();
            const from = dragIndex ?? Number(e.dataTransfer.getData("text/plain"));
            setDragIndex(null);
            setDragOverIndex(null);
            if (!Number.isNaN(from) && from !== idx) {
              onMovePage(from, idx);
            }
          },
          onDragEnd: () => {
            setDragIndex(null);
            setDragOverIndex(null);
          },
          onClick: () => onSelectPage(idx),
          title: `\u7B2C ${idx + 1} \u9875: ${slide.title}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "ppt-thumb-index", children: idx + 1 }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ppt-thumb-frame", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                SlideRenderer,
                {
                  slide,
                  widthPt,
                  heightPt,
                  scale: thumbScale,
                  deckId
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "div",
                {
                  className: "ppt-thumb-hover-actions",
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    onSelectWholeSlide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-thumb-mini-btn is-accent",
                        title: "\u5F15\u7528\u6574\u9875\u7ED9 Agent \u4FEE\u6539",
                        "data-testid": `ppt-thumb-ref-page-${idx}`,
                        onClick: () => onSelectWholeSlide(idx),
                        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MessageSquarePlus, { size: 10 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-thumb-mini-btn",
                        title: "\u590D\u5236\u6B64\u9875",
                        onClick: () => onDuplicatePage(idx),
                        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Copy, { size: 10 })
                      }
                    ),
                    slides.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "ppt-thumb-mini-btn",
                        title: "\u5220\u9664\u6B64\u9875",
                        onClick: () => onDeletePage(idx),
                        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Trash2, { size: 10 })
                      }
                    )
                  ]
                }
              )
            ] })
          ]
        },
        slide.slide_id
      );
    }) })
  ] });
};

// src/client/components/PptWorkspace.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function isVirtualDeckPath(filePath) {
  if (!filePath || !filePath.trim()) return true;
  return filePath.startsWith("/workspace/");
}
var PptWorkspace = ({
  ctx,
  selectionBus = defaultSelectionBus,
  initialDecks,
  initialActiveDeckId,
  initialPageIndex,
  isFullscreen: controlledFullscreen,
  onToggleFullscreen,
  onCollapseSidebar
}) => {
  const bridge = ctx?.bridge;
  const [localDecks, setLocalDecks] = (0, import_react11.useState)(() => {
    if (bridge) return bridge.getDecks();
    if (initialDecks && initialDecks.length > 0) return initialDecks;
    return [];
  });
  const [localActiveId, setLocalActiveId] = (0, import_react11.useState)(() => {
    if (bridge) return bridge.getActiveDeckId() || bridge.getDecks()[0]?.file_id || "";
    if (initialActiveDeckId) return initialActiveDeckId;
    return initialDecks && initialDecks[0]?.file_id || "";
  });
  const [localPageIndexMap, setLocalPageIndexMap] = (0, import_react11.useState)(
    () => localActiveId ? { [localActiveId]: initialPageIndex ?? 0 } : {}
  );
  const enginesRef = (0, import_react11.useRef)(/* @__PURE__ */ new Map());
  const savedBaselinesRef = (0, import_react11.useRef)(/* @__PURE__ */ new Map());
  const localStampsRef = (0, import_react11.useRef)(/* @__PURE__ */ new Map());
  const emptyFileInputRef = (0, import_react11.useRef)(null);
  const [, forceTick] = (0, import_react11.useState)(0);
  const deckStamp = (deck) => `${deck.version}:${deck.updated_at}`;
  const recordLocalStamp = (deck) => {
    let set = localStampsRef.current.get(deck.file_id);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      localStampsRef.current.set(deck.file_id, set);
    }
    set.add(deckStamp(deck));
    if (set.size > 240) {
      const first = set.values().next().value;
      if (first !== void 0) set.delete(first);
    }
  };
  (0, import_react11.useEffect)(() => {
    if (!bridge?.subscribe) return;
    return bridge.subscribe(() => {
      forceTick((n) => n + 1);
    });
  }, [bridge]);
  const decks = bridge ? bridge.getDecks() : localDecks;
  const activeDeckId = bridge ? bridge.getActiveDeckId() || decks[0]?.file_id || "" : localActiveId;
  const activeDeck = decks.find((d) => d.file_id === activeDeckId) ?? decks[0];
  const getEngine = (deck) => {
    let eng = enginesRef.current.get(deck.file_id);
    if (!eng) {
      eng = new DeckEngine(deck);
      enginesRef.current.set(deck.file_id, eng);
      recordLocalStamp(deck);
    } else {
      const engDeck = eng.getDeckRef();
      const differs = engDeck.version !== deck.version || engDeck.updated_at !== deck.updated_at;
      if (differs) {
        const isKnownLocal = localStampsRef.current.get(deck.file_id)?.has(deckStamp(deck));
        const aiEditsChanged = engDeck.ai_edits.length !== deck.ai_edits.length;
        if (!isKnownLocal || aiEditsChanged) {
          eng.resetToBaseline(deck);
          recordLocalStamp(deck);
        }
      }
    }
    return eng;
  };
  const commitEngineDeck = (nextDeck, markDirty = true) => {
    recordLocalStamp(nextDeck);
    if (markDirty) {
      setDirtyIds((prev) => new Set(prev).add(nextDeck.file_id));
    }
    if (bridge) {
      bridge.upsertDeck(nextDeck, false);
    } else {
      setLocalDecks(
        (prev) => prev.map((d) => d.file_id === nextDeck.file_id ? nextDeck : d)
      );
    }
    forceTick((n) => n + 1);
  };
  const activePageIndex = activeDeck ? bridge ? Math.max(
    0,
    Math.min(
      activeDeck.slides.length - 1,
      bridge.getActivePageIndex(activeDeck.file_id)
    )
  ) : Math.max(
    0,
    Math.min(
      activeDeck.slides.length - 1,
      localPageIndexMap[activeDeck.file_id] ?? 0
    )
  ) : 0;
  const setActivePageIndex = (idx) => {
    if (!activeDeck) return;
    const clamped = Math.max(0, Math.min(activeDeck.slides.length - 1, idx));
    setSelectedShapeIds([]);
    if (bridge) {
      bridge.setActivePageIndex(activeDeck.file_id, clamped);
    } else {
      setLocalPageIndexMap((prev) => ({ ...prev, [activeDeck.file_id]: clamped }));
    }
  };
  const [dirtyIds, setDirtyIds] = (0, import_react11.useState)(() => /* @__PURE__ */ new Set());
  const [zoomPercent, setZoomPercent] = (0, import_react11.useState)(DEFAULT_CANVAS_ZOOM_PERCENT);
  const [isMarqueeMode, setIsMarqueeMode] = (0, import_react11.useState)(false);
  const [selectedShapeIds, setSelectedShapeIds] = (0, import_react11.useState)([]);
  const [showOutline, setShowOutline] = (0, import_react11.useState)(true);
  const [showNotes, setShowNotes] = (0, import_react11.useState)(true);
  const [isSlideSorter, setIsSlideSorter] = (0, import_react11.useState)(false);
  const [slideshowStartIdx, setSlideshowStartIdx] = (0, import_react11.useState)(null);
  const [internalFullscreen, setInternalFullscreen] = (0, import_react11.useState)(false);
  const [styleClipboard, setStyleClipboard] = (0, import_react11.useState)(null);
  const [inspectPayload, setInspectPayload] = (0, import_react11.useState)(null);
  const [localToast, setLocalToast] = (0, import_react11.useState)(null);
  const [flashShapeIds, setFlashShapeIds] = (0, import_react11.useState)([]);
  const isFullscreen = controlledFullscreen ?? internalFullscreen;
  const notifyToast = (msg) => {
    if (bridge?.onToast) {
      bridge.onToast(msg);
    } else {
      setLocalToast(msg);
      setTimeout(() => setLocalToast(null), 2400);
    }
  };
  const highlightTarget = bridge?.getHighlightTarget();
  (0, import_react11.useEffect)(() => {
    if (!highlightTarget || !activeDeck) return;
    if (highlightTarget.fileId === activeDeck.file_id) {
      setSelectedShapeIds(highlightTarget.shape_ids);
      setFlashShapeIds(highlightTarget.shape_ids);
      const timer = setTimeout(() => setFlashShapeIds([]), 1600);
      return () => clearTimeout(timer);
    }
  }, [highlightTarget?.nonce, activeDeck?.file_id]);
  const currentSlide = activeDeck?.slides[activePageIndex];
  const engine = activeDeck ? getEngine(activeDeck) : null;
  const manualHistory = engine ? engine.getManualHistory() : { undo: [], redo: [] };
  const syncPageAfterHistory = (nextDeck, targetPage) => {
    if (targetPage !== void 0 && nextDeck.slides.length > 0 && targetPage !== activePageIndex) {
      const clamped = Math.max(0, Math.min(nextDeck.slides.length - 1, targetPage));
      setSelectedShapeIds([]);
      if (bridge) {
        bridge.setActivePageIndex(nextDeck.file_id, clamped);
      } else {
        setLocalPageIndexMap((prev) => ({ ...prev, [nextDeck.file_id]: clamped }));
      }
    }
  };
  const performUndo = () => {
    if (!engine?.canUndo()) return;
    const { deck: prev, entry } = engine.undoWithMeta();
    commitEngineDeck(prev);
    syncPageAfterHistory(prev, entry?.page_index);
    if (entry) {
      notifyToast(`\u5DF2\u64A4\u9500\uFF1A${entry.label}`);
    }
  };
  const performRedo = () => {
    if (!engine?.canRedo()) return;
    const { deck: next, entry } = engine.redoWithMeta();
    commitEngineDeck(next);
    syncPageAfterHistory(next, entry?.page_index);
    if (entry) {
      notifyToast(`\u5DF2\u91CD\u505A\uFF1A${entry.label}`);
    }
  };
  const performJumpHistory = (direction, steps) => {
    if (!engine || steps <= 0) return;
    if (direction === "undo") {
      const res = engine.undoSteps(steps);
      if (res.count === 0) return;
      commitEngineDeck(res.deck);
      syncPageAfterHistory(res.deck, res.lastEntry?.page_index);
      notifyToast(`\u5DF2\u56DE\u9000 ${res.count} \u6B65\u624B\u52A8\u64CD\u4F5C`);
    } else {
      const res = engine.redoSteps(steps);
      if (res.count === 0) return;
      commitEngineDeck(res.deck);
      syncPageAfterHistory(res.deck, res.lastEntry?.page_index);
      notifyToast(`\u5DF2\u524D\u8FDB ${res.count} \u6B65\u624B\u52A8\u64CD\u4F5C`);
    }
  };
  for (const d of decks) {
    if (!isVirtualDeckPath(d.file_path) && !savedBaselinesRef.current.has(d.file_id) && !dirtyIds.has(d.file_id)) {
      savedBaselinesRef.current.set(d.file_id, cloneDeck(d));
    }
  }
  const hasSavedBaseline = activeDeck ? savedBaselinesRef.current.has(activeDeck.file_id) : false;
  const shortcutContextRef = (0, import_react11.useRef)({
    disabled: true,
    onUndo: () => {
    },
    onRedo: () => {
    }
  });
  shortcutContextRef.current = {
    disabled: slideshowStartIdx !== null || inspectPayload !== null || !activeDeck || !engine,
    onUndo: performUndo,
    onRedo: performRedo
  };
  (0, import_react11.useEffect)(() => {
    const isEditableElement = (node) => {
      if (!node || typeof Element === "undefined" || !(node instanceof Element)) {
        return false;
      }
      const tag = node.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return true;
      }
      return node.isContentEditable === true;
    };
    const onKeyDown = (e) => {
      const ctxNow = shortcutContextRef.current;
      if (ctxNow.disabled) return;
      if (isEditableElement(e.target) || isEditableElement(document.activeElement)) {
        return;
      }
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        ctxNow.onUndo();
      } else if (key === "y" || key === "z" && e.shiftKey) {
        e.preventDefault();
        ctxNow.onRedo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const selectedElements = (0, import_react11.useMemo)(() => {
    if (!currentSlide) return [];
    return currentSlide.elements.filter((el) => selectedShapeIds.includes(el.shape_id));
  }, [currentSlide, selectedShapeIds]);
  const emitSelectionChanged = (payload, aiPrompt) => {
    if (!activeDeck) return;
    const finalPayload = aiPrompt ? { ...payload, aiPrompt } : payload;
    const event = {
      documentResourceUri: `dsh-resource://file/${activeDeck.file_name}`,
      filePath: activeDeck.file_path,
      fileType: "pptx",
      consumerSurface: "office",
      sequence: selectionBus.nextSequence(),
      sequenceEpoch: "__legacy_epoch__",
      selection: finalPayload
    };
    selectionBus.emit(SELECTION_EVENT_CHANGED, event);
    ctx?.events?.emit(SELECTION_EVENT_CHANGED, event);
  };
  const emitSelectionSend = (payload, prompt) => {
    if (!activeDeck) return;
    const finalPayload = { ...payload, aiPrompt: prompt };
    const event = {
      documentResourceUri: `dsh-resource://file/${activeDeck.file_name}`,
      filePath: activeDeck.file_path,
      fileType: "pptx",
      consumerSurface: "office",
      sequence: selectionBus.nextSequence(),
      sequenceEpoch: "__legacy_epoch__",
      selection: finalPayload
    };
    selectionBus.emit(SELECTION_EVENT_SEND, event);
    ctx?.events?.emit(SELECTION_EVENT_SEND, event);
  };
  const handleCreateBlankDeck = () => {
    const num = decks.length + 1;
    const blank = createEmptyDeck({
      file_name: `\u65B0\u5EFA\u6F14\u793A\u6587\u7A3F_${num}.pptx`,
      theme_id: "deep-ocean-tech",
      title: "\u65B0\u5EFA\u6F14\u793A\u6587\u7A3F"
    });
    if (bridge) {
      bridge.upsertDeck(blank, true);
      bridge.setActivePageIndex(blank.file_id, 0);
    } else {
      setLocalDecks((prev) => [...prev, blank]);
      setLocalActiveId(blank.file_id);
      setLocalPageIndexMap((prev) => ({ ...prev, [blank.file_id]: 0 }));
    }
    notifyToast(`\u5DF2\u521B\u5EFA\u7A7A\u767D 16:9 \u6F14\u793A\u6587\u7A3F\uFF1A${blank.file_name}`);
  };
  const handleImportLocalPptx = async (file) => {
    try {
      const buf = await file.arrayBuffer();
      const imported = await importDeckFromPptxBuffer(buf, { fileName: file.name });
      if (bridge) {
        bridge.upsertDeck(imported, true);
        bridge.setActivePageIndex(imported.file_id, 0);
      } else {
        setLocalDecks((prev) => [...prev, imported]);
        setLocalActiveId(imported.file_id);
        setLocalPageIndexMap((prev) => ({ ...prev, [imported.file_id]: 0 }));
      }
      notifyToast(`\u5DF2\u5BFC\u5165 ${imported.file_name}\uFF08\u5171 ${imported.slides.length} \u9875\uFF09`);
    } catch (err) {
      notifyToast(`\u5BFC\u5165\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
    }
  };
  const handleLoadSampleDeck = () => {
    const sample = createSampleDeck();
    enginesRef.current.delete(sample.file_id);
    savedBaselinesRef.current.delete(sample.file_id);
    if (bridge) {
      bridge.upsertDeck(sample, true);
      bridge.setActivePageIndex(sample.file_id, 0);
    } else {
      setLocalDecks((prev) => {
        const exists = prev.some((d) => d.file_id === sample.file_id);
        return exists ? prev.map((d) => d.file_id === sample.file_id ? sample : d) : [...prev, sample];
      });
      setLocalActiveId(sample.file_id);
      setLocalPageIndexMap((prev) => ({ ...prev, [sample.file_id]: 0 }));
    }
    notifyToast(`\u5DF2\u52A0\u8F7D\u793A\u4F8B\u6A21\u677F\uFF1A${sample.file_name}`);
  };
  const handleSaveDeck = () => {
    if (!activeDeck || !engine) return;
    if (bridge?.saveDeckToFile) {
      void bridge.saveDeckToFile(activeDeck.file_id, activeDeck.file_path).then((res) => {
        if (res.ok) {
          const savedSnapshot = cloneDeck(activeDeck);
          if (res.filePath && res.filePath.trim()) {
            savedSnapshot.file_path = res.filePath.trim();
            engine.getDeckRef().file_path = savedSnapshot.file_path;
            if (savedSnapshot.file_path !== activeDeck.file_path) {
              bridge.upsertDeck(savedSnapshot, false);
            }
          }
          savedBaselinesRef.current.set(savedSnapshot.file_id, cloneDeck(savedSnapshot));
          setDirtyIds((prev) => {
            const next = new Set(prev);
            next.delete(savedSnapshot.file_id);
            return next;
          });
          forceTick((n) => n + 1);
          notifyToast(`\u5DF2\u4FDD\u5B58 ${savedSnapshot.file_name} (v${savedSnapshot.version})`);
        } else {
          notifyToast(`\u4FDD\u5B58\u5931\u8D25\uFF1A${res.error || "\u79BB\u7EBF\u6A21\u5F0F"}`);
        }
      });
    } else {
      savedBaselinesRef.current.set(activeDeck.file_id, cloneDeck(activeDeck));
      setDirtyIds((prev) => {
        const next = new Set(prev);
        next.delete(activeDeck.file_id);
        return next;
      });
      forceTick((n) => n + 1);
      notifyToast(`\u5DF2\u4FDD\u5B58 ${activeDeck.file_name} (v${activeDeck.version})`);
    }
  };
  const handleRevertToSaved = () => {
    if (!activeDeck || !engine) return;
    const baseline = savedBaselinesRef.current.get(activeDeck.file_id);
    if (!baseline) return;
    if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm("\u5C06\u653E\u5F03\u81EA\u4E0A\u6B21\u4FDD\u5B58\u4EE5\u6765\u7684\u5168\u90E8\u672A\u4FDD\u5B58\u4FEE\u6539\uFF0C\u786E\u5B9A\u8FD8\u539F\uFF1F")) {
      return;
    }
    const restored = cloneDeck(baseline);
    engine.resetToBaseline(restored);
    setSelectedShapeIds([]);
    setDirtyIds((prev) => {
      if (!prev.has(activeDeck.file_id)) return prev;
      const next = new Set(prev);
      next.delete(activeDeck.file_id);
      return next;
    });
    commitEngineDeck(restored, false);
    notifyToast(`\u5DF2\u8FD8\u539F\u5230\u4E0A\u6B21\u4FDD\u5B58\u72B6\u6001\uFF1A${restored.file_name}`);
  };
  const handleOpenExternal = () => {
    if (!activeDeck) return;
    if (isVirtualDeckPath(activeDeck.file_path)) {
      notifyToast("\u8BF7\u5148\u4FDD\u5B58\u6216\u5BFC\u51FA\u4E3A\u672C\u5730 .pptx \u6587\u4EF6");
      return;
    }
    if (!bridge?.openExternalFile) {
      notifyToast("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8C03\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00");
      return;
    }
    void bridge.openExternalFile(activeDeck.file_path).then((res) => {
      if (res.ok) {
        notifyToast(`\u5DF2\u4F7F\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00 ${activeDeck.file_name}`);
      } else {
        notifyToast(res.error || "\u65E0\u6CD5\u4F7F\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u5E94\u7528\u6253\u5F00");
      }
    });
  };
  const handleExportPptx = async () => {
    if (!activeDeck) return;
    try {
      const buf = await exportDeckToPptxBuffer(activeDeck);
      const blob = new Blob([new Uint8Array(buf).buffer], {
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = activeDeck.file_name.endsWith(".pptx") ? activeDeck.file_name : `${activeDeck.file_name}.pptx`;
      a.click();
      URL.revokeObjectURL(url);
      notifyToast(`\u5DF2\u5BFC\u51FA ${a.download}`);
    } catch (err) {
      notifyToast(`\u5BFC\u51FA\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
    }
  };
  if (!activeDeck || !currentSlide || !engine) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "div",
      {
        className: `dsh-right-pane ${isFullscreen ? "is-fullscreen" : ""}`,
        style: { width: "100%", maxWidth: "none", height: "100%" },
        "data-testid": "dsh-ppt-workspace",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "ppt-empty-workspace", "data-testid": "ppt-empty-workspace", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-empty-badge", children: "P" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-empty-title", children: "PPT Studio \u7A7A\u6001\u5DE5\u4F5C\u533A" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-empty-subtitle", children: "\u4ECE\u65B0\u5EFA\u7A7A\u767D\u6F14\u793A\u6587\u7A3F\u3001\u5BFC\u5165\u672C\u5730 .pptx \u6587\u4EF6\u6216\u52A0\u8F7D\u5185\u7F6E\u793A\u4F8B\u6A21\u677F\u5F00\u59CB" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "ppt-empty-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                "button",
                {
                  type: "button",
                  className: "ppt-hud-btn primary",
                  "data-testid": "ppt-empty-create-btn",
                  onClick: handleCreateBlankDeck,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FilePlus2, { size: 14 }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "\u65B0\u5EFA\u7A7A\u767D PPT" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                "button",
                {
                  type: "button",
                  className: "ppt-hud-btn",
                  "data-testid": "ppt-empty-import-btn",
                  onClick: () => emptyFileInputRef.current?.click(),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(FolderOpen, { size: 14 }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "\u5BFC\u5165\u672C\u5730 .pptx" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                "button",
                {
                  type: "button",
                  className: "ppt-hud-btn",
                  "data-testid": "ppt-empty-sample-btn",
                  onClick: handleLoadSampleDeck,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sparkles, { size: 14 }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "\u52A0\u8F7D\u793A\u4F8B\u6A21\u677F" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "input",
              {
                ref: emptyFileInputRef,
                type: "file",
                accept: ".pptx",
                style: { display: "none" },
                onChange: (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    void handleImportLocalPptx(file);
                    e.target.value = "";
                  }
                }
              }
            )
          ] }),
          (localToast || bridge?.getToastMessage?.()) && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-toast", children: localToast || bridge?.getToastMessage?.() })
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    "div",
    {
      className: `dsh-right-pane ${isFullscreen ? "is-fullscreen" : ""}`,
      style: { width: "100%", maxWidth: "none", height: "100%" },
      "data-testid": "dsh-ppt-workspace",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          TabStrip,
          {
            decks,
            activeDeckId: activeDeck.file_id,
            dirtyIds,
            isFullscreen,
            onSelectTab: (id) => {
              setSelectedShapeIds([]);
              if (bridge) bridge.setActiveDeckId(id);
              else setLocalActiveId(id);
            },
            onCloseTab: (id) => {
              enginesRef.current.delete(id);
              savedBaselinesRef.current.delete(id);
              localStampsRef.current.delete(id);
              setDirtyIds((prev) => {
                if (!prev.has(id)) return prev;
                const next = new Set(prev);
                next.delete(id);
                return next;
              });
              setSelectedShapeIds([]);
              if (bridge) {
                bridge.closeDeck(id);
              } else {
                const next = localDecks.filter((d) => d.file_id !== id);
                setLocalDecks(next);
                if (localActiveId === id) {
                  setLocalActiveId(next[0]?.file_id ?? "");
                }
              }
            },
            onCreateBlankDeck: handleCreateBlankDeck,
            onImportLocalPptx: handleImportLocalPptx,
            onToggleFullscreen: () => {
              if (onToggleFullscreen) onToggleFullscreen();
              else setInternalFullscreen((v) => !v);
            },
            onCollapseSidebar: onCollapseSidebar ?? bridge?.onCollapseRightSidebar
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          DocHeaderBar,
          {
            deck: activeDeck,
            isDirty: dirtyIds.has(activeDeck.file_id),
            canUndo: engine.canUndo(),
            canRedo: engine.canRedo(),
            undoEntries: manualHistory.undo,
            redoEntries: manualHistory.redo,
            hasSavedBaseline,
            onRename: (newName) => {
              const nextPath = isVirtualDeckPath(activeDeck.file_path) ? `/workspace/${newName}` : void 0;
              const next = engine.renameDeck(newName, nextPath);
              commitEngineDeck(next);
              notifyToast(`\u5DF2\u91CD\u547D\u540D\u4E3A ${newName}`);
            },
            onLocateFolder: () => notifyToast(`\u6587\u4EF6\u4F4D\u4E8E\uFF1A${activeDeck.file_path}`),
            onUndo: performUndo,
            onRedo: performRedo,
            onJumpHistory: performJumpHistory,
            onSave: handleSaveDeck,
            onRevertToSaved: handleRevertToSaved,
            onExportPptx: handleExportPptx,
            onOpenExternal: handleOpenExternal,
            onStartSlideshow: () => setSlideshowStartIdx(activePageIndex),
            onUndoAiEdit: (editId) => {
              try {
                const res = engine.undoAiEdit(editId);
                commitEngineDeck(res.deck);
                notifyToast(`\u5DF2\u64A4\u9500 AI \u7F16\u8F91\uFF1A${res.reverted_edit.summary}`);
              } catch (err) {
                notifyToast(err instanceof Error ? err.message : "\u65E0\u6CD5\u64A4\u9500 AI \u7F16\u8F91");
              }
            },
            onInspectDeckIndex: () => {
              const payload = buildSelectionPayload(activeDeck, activePageIndex, {
                shape_ids: selectedShapeIds.length > 0 ? selectedShapeIds : currentSlide.elements.slice(0, 3).map((e) => e.shape_id),
                selection_mode: selectedShapeIds.length > 1 ? "multi-element" : "element"
              });
              setInspectPayload(payload);
            },
            onShare: handleExportPptx
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          RibbonToolbar,
          {
            deck: activeDeck,
            activePageIndex,
            selectedElements,
            canUndo: engine.canUndo(),
            canRedo: engine.canRedo(),
            isMarqueeMode,
            showOutline,
            showNotes,
            zoomPercent,
            onUndo: performUndo,
            onRedo: performRedo,
            onInsertText: () => {
              const res = engine.runTransaction(
                "\u63D2\u5165\u6587\u672C\u6846",
                () => engine.addText(activePageIndex, {
                  x: 120,
                  y: 160,
                  w: 320,
                  h: 64,
                  content: "\u53CC\u51FB\u7F16\u8F91\u6587\u672C\u5185\u5BB9",
                  font_size: 18,
                  font_color: activeDeck.theme_id === "clean-daylight" ? "111827" : "F1F5F9",
                  bold: true
                }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              setSelectedShapeIds([res.element.shape_id]);
            },
            onInsertShape: (shapeType) => {
              const res = engine.runTransaction(
                "\u63D2\u5165\u56FE\u5F62",
                () => engine.addShape(activePageIndex, {
                  shape_type: shapeType,
                  x: 180,
                  y: 180,
                  w: 220,
                  h: 110,
                  fill_color: "16213A",
                  border_color: "38E8D4",
                  border_width: 1.5,
                  corner_radius: shapeType === "roundRect" ? 10 : void 0,
                  text: "\u65B0\u589E\u56FE\u5F62\u5361\u7247",
                  font_color: "F1F5F9"
                }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              setSelectedShapeIds([res.element.shape_id]);
            },
            onInsertLine: () => {
              const res = engine.runTransaction(
                "\u63D2\u5165\u7EBF\u6761",
                () => engine.addLineShape(activePageIndex, {
                  x1: 160,
                  y1: 270,
                  x2: 460,
                  y2: 270,
                  line_type: "arrow",
                  color: "38E8D4",
                  width: 2
                }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              setSelectedShapeIds([res.element.shape_id]);
            },
            onInsertTable: () => {
              const res = engine.runTransaction(
                "\u63D2\u5165\u8868\u683C",
                () => engine.addTable(activePageIndex, {
                  x: 140,
                  y: 160,
                  w: 440,
                  h: 180,
                  data: [
                    ["\u7EF4\u5EA6", "2025 \u57FA\u51C6", "2026 \u9884\u6D4B"],
                    ["\u63A8\u7406\u7B97\u529B\u5360\u6BD4", "46%", "70%+"],
                    ["\u5355\u4F4D Token \u6210\u672C", "$1.00", "$0.28"]
                  ]
                }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              setSelectedShapeIds([res.element.shape_id]);
            },
            onInsertChart: (chartType) => {
              const res = engine.runTransaction(
                "\u63D2\u5165\u56FE\u8868",
                () => engine.addChart(activePageIndex, {
                  x: 140,
                  y: 145,
                  w: 460,
                  h: 250,
                  chart_type: chartType,
                  title: "\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u589E\u957F\u6307\u6807",
                  categories: ["Q1", "Q2", "Q3", "Q4"],
                  series: [
                    { name: "\u63A8\u7406\u8D1F\u8F7D", values: [38, 49, 62, 74], color: "38E8D4" },
                    { name: "\u8BAD\u7EC3\u8D1F\u8F7D", values: [42, 40, 35, 29], color: "846BFF" }
                  ],
                  show_data_labels: true
                }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              setSelectedShapeIds([res.element.shape_id]);
            },
            onUpdateTextStyle: (patch) => {
              if (selectedShapeIds.length === 0) {
                notifyToast("\u8BF7\u5148\u9009\u4E2D\u5305\u542B\u6587\u672C\u7684\u5143\u7D20");
                return;
              }
              engine.runTransaction(
                selectedShapeIds.length > 1 ? "\u6279\u91CF\u4FEE\u6539\u6587\u5B57\u6837\u5F0F" : "\u4FEE\u6539\u6587\u5B57\u6837\u5F0F",
                () => {
                  for (const id of selectedShapeIds) {
                    const idx = currentSlide.elements.findIndex((e) => e.shape_id === id);
                    if (idx >= 0 && currentSlide.elements[idx].text) {
                      engine.setTextProperty(activePageIndex, idx, patch);
                    }
                  }
                },
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
            },
            onUpdateShapeStyle: (patch) => {
              if (selectedShapeIds.length === 0) {
                notifyToast("\u8BF7\u5148\u9009\u4E2D\u753B\u5E03\u5143\u7D20");
                return;
              }
              engine.runTransaction(
                selectedShapeIds.length > 1 ? "\u6279\u91CF\u4FEE\u6539\u56FE\u5F62\u6837\u5F0F" : "\u4FEE\u6539\u56FE\u5F62\u6837\u5F0F",
                () => {
                  engine.setShapeProperties(activePageIndex, {
                    shape_ids: selectedShapeIds,
                    ...patch
                  });
                },
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
            },
            onClearFormatting: () => {
              if (selectedShapeIds.length === 0) return;
              engine.runTransaction(
                "\u6E05\u9664\u6587\u5B57\u683C\u5F0F",
                () => {
                  for (const id of selectedShapeIds) {
                    const idx = currentSlide.elements.findIndex((e) => e.shape_id === id);
                    if (idx >= 0 && currentSlide.elements[idx].text) {
                      engine.setTextProperty(activePageIndex, idx, {
                        bold: false,
                        italic: false,
                        underline: false,
                        font_size: 13
                      });
                    }
                  }
                },
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              notifyToast("\u5DF2\u6E05\u9664\u9009\u4E2D\u5143\u7D20\u5B57\u4F53\u683C\u5F0F");
            },
            onCopyStyle: () => {
              if (!styleClipboard) {
                const src = selectedElements[0];
                if (!src) {
                  notifyToast("\u8BF7\u5148\u9009\u4E2D\u8981\u590D\u5236\u6837\u5F0F\u7684\u6E90\u5143\u7D20");
                  return;
                }
                setStyleClipboard({
                  fill: src.fill,
                  border: src.border,
                  fontColor: src.text?.fontColor,
                  fontSize: src.text?.fontSize,
                  bold: src.text?.bold
                });
                notifyToast("\u5DF2\u62FE\u53D6\u683C\u5F0F\uFF1A\u8BF7\u70B9\u51FB\u76EE\u6807\u5143\u7D20\u540E\u518D\u70B9\u4E00\u6B21\u683C\u5F0F\u5237\u5E94\u7528");
              } else {
                if (selectedShapeIds.length === 0) {
                  setStyleClipboard(null);
                  return;
                }
                engine.runTransaction(
                  "\u5E94\u7528\u683C\u5F0F\u5237",
                  () => {
                    for (const id of selectedShapeIds) {
                      const idx = currentSlide.elements.findIndex((e) => e.shape_id === id);
                      if (idx >= 0) {
                        if (styleClipboard.fill) {
                          engine.setShapeProperties(activePageIndex, {
                            shape_index: idx,
                            fill_color: styleClipboard.fill.color,
                            fill_alpha: styleClipboard.fill.alpha
                          });
                        }
                        if (currentSlide.elements[idx].text && styleClipboard.fontColor) {
                          engine.setTextProperty(activePageIndex, idx, {
                            font_color: styleClipboard.fontColor,
                            font_size: styleClipboard.fontSize,
                            bold: styleClipboard.bold
                          });
                        }
                      }
                    }
                  },
                  { page_index: activePageIndex }
                );
                setStyleClipboard(null);
                commitEngineDeck(engine.getDeck());
                notifyToast("\u683C\u5F0F\u5237\u5DF2\u5E94\u7528");
              }
            },
            onReorderShape: (op) => {
              if (selectedShapeIds.length === 0) return;
              const idx = currentSlide.elements.findIndex(
                (e) => e.shape_id === selectedShapeIds[0]
              );
              if (idx >= 0) {
                engine.runTransaction(
                  "\u8C03\u6574\u56FE\u5C42\u987A\u5E8F",
                  () => engine.reorderShape(activePageIndex, idx, op),
                  { page_index: activePageIndex }
                );
                commitEngineDeck(engine.getDeck());
              }
            },
            onDeleteSelected: () => {
              const indices = selectedShapeIds.map((id) => currentSlide.elements.findIndex((e) => e.shape_id === id)).filter((i) => i >= 0);
              if (indices.length > 0) {
                engine.runTransaction(
                  indices.length > 1 ? "\u6279\u91CF\u5220\u9664\u5143\u7D20" : "\u5220\u9664\u5143\u7D20",
                  () => engine.removeShapes(activePageIndex, indices),
                  { page_index: activePageIndex }
                );
                commitEngineDeck(engine.getDeck());
                setSelectedShapeIds([]);
              }
            },
            onApplyTheme: (themeId) => {
              const updated = engine.runTransaction(
                "\u5207\u6362\u89C6\u89C9\u4E3B\u9898",
                () => engine.setTheme(themeId, true)
              );
              commitEngineDeck(updated);
              notifyToast("\u5DF2\u5207\u6362\u6F14\u793A\u6587\u7A3F\u89C6\u89C9\u4E3B\u9898");
            },
            onSetPageBackground: (hex) => {
              engine.runTransaction(
                "\u4FEE\u6539\u9875\u9762\u80CC\u666F",
                () => engine.setPageProperties(activePageIndex, { background_color: hex }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
            },
            onSetTransition: (type) => {
              engine.runTransaction(
                "\u8BBE\u7F6E\u9875\u9762\u5207\u6362\u6548\u679C",
                () => engine.setPageProperties(activePageIndex, { transition_type: type }),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
              notifyToast(`\u5DF2\u8BBE\u7F6E\u5F53\u524D\u9875\u5207\u6362\u6548\u679C\uFF1A${type}`);
            },
            onAddAnimation: (animType) => {
              if (selectedShapeIds.length === 0) {
                notifyToast("\u8BF7\u5148\u5728\u753B\u5E03\u4E2D\u9009\u4E2D\u4E00\u4E2A\u5143\u7D20");
                return;
              }
              const idx = currentSlide.elements.findIndex(
                (e) => e.shape_id === selectedShapeIds[0]
              );
              if (idx >= 0) {
                engine.runTransaction(
                  "\u6DFB\u52A0\u5143\u7D20\u52A8\u753B",
                  () => engine.addAnim(activePageIndex, idx, { anim_type: animType }),
                  { page_index: activePageIndex }
                );
                commitEngineDeck(engine.getDeck());
                notifyToast(`\u5DF2\u6DFB\u52A0\u52A8\u753B\uFF1A${animType}`);
              }
            },
            onRemoveAnimation: () => {
              if (selectedShapeIds.length === 0) return;
              const idx = currentSlide.elements.findIndex(
                (e) => e.shape_id === selectedShapeIds[0]
              );
              if (idx >= 0) {
                engine.runTransaction(
                  "\u79FB\u9664\u5143\u7D20\u52A8\u753B",
                  () => engine.removeAnim(activePageIndex, idx),
                  { page_index: activePageIndex }
                );
                commitEngineDeck(engine.getDeck());
                notifyToast("\u5DF2\u79FB\u9664\u9009\u4E2D\u5143\u7D20\u52A8\u753B");
              }
            },
            onSetAspectRatio: (ratio) => {
              const updated = engine.runTransaction(
                "\u5207\u6362\u753B\u5E03\u6BD4\u4F8B",
                () => engine.setSlideSize(ratio)
              );
              commitEngineDeck(updated);
              notifyToast(`\u753B\u5E03\u5DF2\u5207\u6362\u4E3A ${ratio === 2 ? "16:9 \u5BBD\u5C4F" : "4:3 \u6807\u51C6"}`);
            },
            onFindReplace: (find, replace) => {
              const res = engine.runTransaction(
                "\u67E5\u627E\u5E76\u66FF\u6362",
                () => engine.findReplaceText(find, replace)
              );
              if (res.replacements > 0) {
                commitEngineDeck(engine.getDeck());
              }
              return res.replacements;
            },
            onStartSlideshow: (fromStart) => setSlideshowStartIdx(fromStart ? 0 : activePageIndex),
            onToggleSlideSorter: () => setIsSlideSorter((v) => !v),
            onToggleMarqueeMode: () => setIsMarqueeMode((v) => !v),
            onToggleOutline: () => setShowOutline((v) => !v),
            onToggleNotes: () => setShowNotes((v) => !v),
            onChangeZoom: (z) => setZoomPercent(z),
            onToast: notifyToast
          }
        ),
        isSlideSorter ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-sorter-grid", children: activeDeck.slides.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "div",
          {
            className: `ppt-sorter-card ${idx === activePageIndex ? "is-active" : ""}`,
            onClick: () => {
              setActivePageIndex(idx);
              setIsSlideSorter(false);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { pointerEvents: "none", overflow: "hidden", borderRadius: 4 }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                SlideRenderer,
                {
                  slide: s,
                  widthPt: activeDeck.width_pt,
                  heightPt: activeDeck.height_pt,
                  scale: 158 / (activeDeck.width_pt * PT_TO_PX_RATIO),
                  deckId: activeDeck.file_id
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { fontSize: 11.5, marginTop: 5, color: "#374151", fontWeight: 500 }, children: [
                idx + 1,
                ". ",
                s.title
              ] })
            ]
          },
          s.slide_id
        )) }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "ppt-editor-body", children: [
          showOutline && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            ThumbnailRail,
            {
              slides: activeDeck.slides,
              widthPt: activeDeck.width_pt,
              heightPt: activeDeck.height_pt,
              activePageIndex,
              deckId: activeDeck.file_id,
              onSelectPage: setActivePageIndex,
              onSelectWholeSlide: (idx) => {
                setActivePageIndex(idx);
                const payload = buildWholeSlideSelectionPayload(activeDeck, idx);
                setSelectedShapeIds(payload.shape_ids);
                emitSelectionSend(payload, "");
                notifyToast(`\u5DF2\u5C06\u7B2C ${idx + 1} \u9875\u6574\u9875\u5F15\u7528\u63CF\u8FF0\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846`);
              },
              onAddPage: () => {
                const res = engine.runTransaction(
                  "\u65B0\u589E\u9875\u9762",
                  () => engine.addSlide({
                    insert_index: activePageIndex + 1,
                    bypassDesignGate: true
                  }),
                  { page_index: activePageIndex + 1 }
                );
                commitEngineDeck(engine.getDeck());
                setActivePageIndex(res.page_index);
              },
              onDuplicatePage: (idx) => {
                const res = engine.runTransaction(
                  "\u590D\u5236\u9875\u9762",
                  () => engine.duplicateSlide(idx),
                  { page_index: idx + 1 }
                );
                commitEngineDeck(engine.getDeck());
                setActivePageIndex(res.page_index);
              },
              onDeletePage: (idx) => {
                const targetPage = Math.max(0, Math.min(idx, activeDeck.slides.length - 2));
                engine.runTransaction(
                  "\u5220\u9664\u9875\u9762",
                  () => engine.removeSlide(idx),
                  { page_index: targetPage }
                );
                commitEngineDeck(engine.getDeck());
                setActivePageIndex(targetPage);
              },
              onMovePage: (from, to) => {
                const updated = engine.runTransaction(
                  "\u8C03\u6574\u9875\u9762\u987A\u5E8F",
                  () => engine.moveSlide(from, to),
                  { page_index: to }
                );
                commitEngineDeck(updated);
                setActivePageIndex(to);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            SlideCanvas,
            {
              deck: activeDeck,
              slide: currentSlide,
              pageIndex: activePageIndex,
              zoomPercent,
              isMarqueeMode,
              selectedShapeIds,
              flashShapeIds,
              onToggleMarqueeMode: () => setIsMarqueeMode((v) => !v),
              onSelectShapes: (ids) => setSelectedShapeIds(ids),
              onMoveResizeElement: (shapeId, nextBounds, kind) => {
                engine.runTransaction(
                  kind === "resize" ? "\u8C03\u6574\u5143\u7D20\u5927\u5C0F" : "\u79FB\u52A8\u5143\u7D20",
                  () => engine.setShapeProperties(activePageIndex, {
                    shape_id: shapeId,
                    x: nextBounds.x,
                    y: nextBounds.y,
                    w: nextBounds.w,
                    h: nextBounds.h
                  }),
                  { page_index: activePageIndex }
                );
                commitEngineDeck(engine.getDeck());
              },
              onCommitInlineText: (shapeId, newText) => {
                const idx = currentSlide.elements.findIndex((e) => e.shape_id === shapeId);
                if (idx >= 0) {
                  const prevText = currentSlide.elements[idx].text?.content ?? "";
                  if (prevText === newText) return;
                  engine.runTransaction(
                    "\u4FEE\u6539\u6587\u672C\u5185\u5BB9",
                    () => engine.setText(activePageIndex, idx, newText),
                    { page_index: activePageIndex }
                  );
                  commitEngineDeck(engine.getDeck());
                }
              },
              onReorderTop: (shapeId) => {
                const idx = currentSlide.elements.findIndex((e) => e.shape_id === shapeId);
                if (idx >= 0) {
                  engine.runTransaction(
                    "\u5143\u7D20\u7F6E\u9876",
                    () => engine.reorderShape(activePageIndex, idx, 0),
                    { page_index: activePageIndex }
                  );
                  commitEngineDeck(engine.getDeck());
                }
              },
              onDuplicateElement: (shapeId) => {
                const src = currentSlide.elements.find((e) => e.shape_id === shapeId);
                if (!src) return;
                if (src.type === "text" && src.text) {
                  const res = engine.runTransaction(
                    "\u590D\u5236\u5143\u7D20",
                    () => engine.addText(activePageIndex, {
                      x: src.bounds.x + 18,
                      y: src.bounds.y + 18,
                      w: src.bounds.w,
                      h: src.bounds.h,
                      content: src.text.content,
                      font_size: src.text.fontSize,
                      font_color: src.text.fontColor,
                      bold: src.text.bold,
                      align: src.text.align
                    }),
                    { page_index: activePageIndex }
                  );
                  commitEngineDeck(engine.getDeck());
                  setSelectedShapeIds([res.element.shape_id]);
                } else {
                  const res = engine.runTransaction(
                    "\u590D\u5236\u5143\u7D20",
                    () => engine.addShape(activePageIndex, {
                      shape_type: src.shapeType || "rect",
                      x: src.bounds.x + 18,
                      y: src.bounds.y + 18,
                      w: src.bounds.w,
                      h: src.bounds.h,
                      fill_color: src.fill?.color || "16213A",
                      border_color: src.border?.color || "38E8D4",
                      text: src.text?.content,
                      font_color: src.text?.fontColor
                    }),
                    { page_index: activePageIndex }
                  );
                  commitEngineDeck(engine.getDeck());
                  setSelectedShapeIds([res.element.shape_id]);
                }
              },
              onDeleteElement: (shapeId) => {
                const idx = currentSlide.elements.findIndex((e) => e.shape_id === shapeId);
                if (idx >= 0) {
                  engine.runTransaction(
                    "\u5220\u9664\u5143\u7D20",
                    () => engine.removeShapes(activePageIndex, [idx]),
                    { page_index: activePageIndex }
                  );
                  commitEngineDeck(engine.getDeck());
                  setSelectedShapeIds((prev) => prev.filter((id) => id !== shapeId));
                }
              },
              onSendSelectionToComposer: (payload) => {
                emitSelectionSend(payload, "");
                notifyToast("\u5DF2\u5C06\u9009\u533A\u5F15\u7528\u63CF\u8FF0\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846");
              },
              onSendSelectionAiEdit: (payload, prompt) => {
                emitSelectionSend(payload, prompt);
              },
              onToast: notifyToast
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NotesAndStatusBar,
          {
            notes: currentSlide.notes,
            showNotes,
            showOutline,
            isSlideSorter,
            currentPageIndex: activePageIndex,
            totalPages: activeDeck.slides.length,
            zoomPercent,
            onChangeNotes: (txt, kind) => {
              engine.runTransaction(
                kind === "paste" ? "\u7C98\u8D34\u6F14\u8BB2\u8005\u5907\u6CE8" : "\u7F16\u8F91\u6F14\u8BB2\u8005\u5907\u6CE8",
                () => engine.setNotesText(activePageIndex, txt),
                { page_index: activePageIndex }
              );
              commitEngineDeck(engine.getDeck());
            },
            onToggleNotes: () => setShowNotes((v) => !v),
            onToggleOutline: () => setShowOutline((v) => !v),
            onToggleSlideSorter: () => setIsSlideSorter((v) => !v),
            onStartSlideshow: () => setSlideshowStartIdx(activePageIndex),
            onFitWindow: () => setZoomPercent(DEFAULT_CANVAS_ZOOM_PERCENT),
            onChangeZoom: (z) => setZoomPercent(z)
          }
        ),
        slideshowStartIdx !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          SlideshowModal,
          {
            deck: activeDeck,
            initialPageIndex: slideshowStartIdx,
            onClose: (lastPageIndex) => {
              setSlideshowStartIdx(null);
              setActivePageIndex(lastPageIndex);
            }
          }
        ),
        inspectPayload && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          IndexInspectorModal,
          {
            payload: inspectPayload,
            xmlPreview: renderTencentDocsSelectionPrompt({
              type: "resource_link",
              name: inspectPayload.title,
              uri: `tdoc-selection://${encodeURIComponent(inspectPayload.rangeId)}`,
              title: inspectPayload.title,
              _meta: {
                mentionType: "tencentDocsSelection",
                type: "document-selection",
                displayAsPhrase: true,
                displayAsContext: false,
                documentResourceUri: `dsh-resource://file/${activeDeck.file_name}`,
                filePath: activeDeck.file_path,
                fileType: "pptx",
                fileId: activeDeck.file_id,
                rangeId: inspectPayload.rangeId,
                sequence: 1,
                sequenceEpoch: "__legacy_epoch__",
                selectionPayload: inspectPayload
              }
            }),
            onClose: () => setInspectPayload(null),
            onCopy: (txt) => {
              navigator.clipboard?.writeText(txt).catch(() => {
              });
              notifyToast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
            }
          }
        ),
        (localToast || bridge?.getToastMessage?.()) && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "ppt-toast", children: localToast || bridge?.getToastMessage?.() })
      ]
    }
  );
};

// src/client/components/SelectionChipBar.tsx
var import_react12 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
function formatChipText(block) {
  const payload = block._meta.selectionPayload;
  const pageNum = payload.page_index + 1;
  const count = payload.shape_ids.length;
  if (payload.selection_mode === "whole-slide") {
    return `\u7B2C ${pageNum} \u9875 \xB7 \u6574\u9875 (${count} \u4E2A\u5143\u7D20)`;
  }
  const modeLabel = payload.selection_mode === "free-marquee" ? "\u81EA\u7531\u6846\u9009" : payload.selection_mode === "multi-element" ? "\u591A\u9009" : payload.selection_mode === "table-cells" ? "\u8868\u683C\u9009\u533A" : "\u5143\u7D20";
  return `\u7B2C ${pageNum} \u9875 \xB7 ${modeLabel} \xB7 ${count} \u4E2A\u5143\u7D20`;
}
var SelectionChipBar = ({
  selectionBus,
  onFocusSelection,
  onCopyToast,
  onInsertPrompt
}) => {
  const blocks = (0, import_react12.useSyncExternalStore)(
    selectionBus.subscribe,
    () => selectionBus.getBlocks(),
    () => selectionBus.getBlocks()
  );
  const [inspectingBlock, setInspectingBlock] = (0, import_react12.useState)(
    null
  );
  if (blocks.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-selection-chip-bar", "data-testid": "dsh-selection-chip-bar", children: blocks.map((block) => {
      const payload = block._meta.selectionPayload;
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
        "div",
        {
          className: "dsh-selection-chip",
          role: "button",
          tabIndex: 0,
          title: `\u70B9\u51FB\u5B9A\u4F4D\u5E76\u9AD8\u4EAE\uFF1A${payload.text}`,
          onClick: () => onFocusSelection?.({
            fileId: block._meta.fileId,
            uri: block._meta.documentResourceUri,
            page_index: payload.page_index,
            shape_ids: payload.shape_ids,
            bbox_pt: payload.bbox_pt,
            rangeId: payload.rangeId
          }),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onFocusSelection?.({
                fileId: block._meta.fileId,
                uri: block._meta.documentResourceUri,
                page_index: payload.page_index,
                shape_ids: payload.shape_ids,
                bbox_pt: payload.bbox_pt,
                rangeId: payload.rangeId
              });
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-ppt-badge-sm", style: { width: 14, height: 14, fontSize: 9 }, children: "P" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Crosshair, { size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-selection-chip-label", children: formatChipText(block) }),
            onInsertPrompt && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-selection-chip-action",
                "data-testid": "dsh-selection-insert-btn",
                title: "\u63D2\u5165\u5230\u5BF9\u8BDD",
                "aria-label": "\u63D2\u5165\u5230\u5BF9\u8BDD",
                style: { padding: "1px 5px", fontSize: 10.5, fontWeight: 600, gap: 3 },
                onClick: (e) => {
                  e.stopPropagation();
                  onInsertPrompt(renderTencentDocsSelectionPrompt(block));
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(MessageSquarePlus, { size: 11 }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "\u63D2\u5165\u5F15\u7528" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-selection-chip-action",
                title: "\u67E5\u770B Agent \u7D22\u5F15 JSON / XML",
                onClick: (e) => {
                  e.stopPropagation();
                  setInspectingBlock(block);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(CodeXml, { size: 11 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-selection-chip-action",
                title: "\u79FB\u9664\u6B64\u9009\u533A\u5F15\u7528",
                "aria-label": "\u79FB\u9664\u6B64\u9009\u533A\u5F15\u7528",
                onClick: (e) => {
                  e.stopPropagation();
                  selectionBus.dismissBlock(block);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(X, { size: 11 })
              }
            )
          ]
        },
        block.uri
      );
    }) }),
    inspectingBlock && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      IndexInspectorModal,
      {
        payload: inspectingBlock._meta.selectionPayload,
        contextBlock: inspectingBlock,
        xmlPreview: renderTencentDocsSelectionPrompt(inspectingBlock),
        onClose: () => setInspectingBlock(null),
        onCopy: (txt) => {
          navigator.clipboard?.writeText(txt).catch(() => {
          });
          onCopyToast?.("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
        }
      }
    )
  ] });
};

// src/client/dsh-types.ts
function isRealDshContext(ctx) {
  return typeof ctx.slots?.inject === "function";
}

// src/client/remote-bridge.ts
var DEFAULT_API_BASE = "/dsh-ppt-studio/api";
function normalizeBaseUrl(raw) {
  const value = (raw || DEFAULT_API_BASE).trim();
  return value.endsWith("/") ? value.slice(0, -1) : value;
}
function clampPageIndex(deck, idx) {
  if (!deck || deck.slides.length === 0) return 0;
  return Math.max(0, Math.min(deck.slides.length - 1, idx));
}
var RemoteDshClientBridge = class _RemoteDshClientBridge {
  baseUrl;
  decks;
  activeDeckId;
  pageIndexByDeck;
  highlightTarget = null;
  listeners = /* @__PURE__ */ new Set();
  eventSource = null;
  disposed = false;
  hasRemoteSync = false;
  pendingRefresh = null;
  pendingUpsertSeq = /* @__PURE__ */ new Map();
  inFlightUpserts = /* @__PURE__ */ new Map();
  localCommittedStamps = /* @__PURE__ */ new Map();
  toastTimer = null;
  toastMessage = null;
  toastCallback;
  static deckStamp(deck) {
    return `${deck.version}:${deck.updated_at}`;
  }
  recordLocalStamp(deck) {
    let set = this.localCommittedStamps.get(deck.file_id);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      this.localCommittedStamps.set(deck.file_id, set);
    }
    set.add(_RemoteDshClientBridge.deckStamp(deck));
    if (set.size > 200) {
      const first = set.values().next().value;
      if (first !== void 0) set.delete(first);
    }
  }
  isStaleLocalEcho(incoming) {
    const current = this.getDeckById(incoming.file_id);
    if (!current) return false;
    const incomingStamp = _RemoteDshClientBridge.deckStamp(incoming);
    const currentStamp = _RemoteDshClientBridge.deckStamp(current);
    if (incomingStamp === currentStamp) return true;
    const inFlight = this.inFlightUpserts.get(incoming.file_id) ?? 0;
    const knownLocal = this.localCommittedStamps.get(incoming.file_id);
    if (knownLocal?.has(incomingStamp)) {
      return true;
    }
    if (inFlight > 0 && incoming.ai_edits.length === current.ai_edits.length && incoming.version <= current.version) {
      return true;
    }
    return false;
  }
  onCollapseRightSidebar;
  constructor(options) {
    this.baseUrl = normalizeBaseUrl(options?.baseUrl);
    this.onCollapseRightSidebar = options?.onCollapseRightSidebar;
    this.toastCallback = options?.onToast;
    const initial = options?.initialDecks ? [...options.initialDecks] : [];
    this.decks = initial;
    this.activeDeckId = initial[0]?.file_id ?? null;
    this.pageIndexByDeck = {};
    for (const deck of initial) {
      this.pageIndexByDeck[deck.file_id] = 0;
    }
    if (options?.autoConnect !== false) {
      void this.refreshDecks();
      this.connectEvents();
    }
  }
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  notify() {
    if (this.disposed) return;
    for (const fn of this.listeners) {
      fn();
    }
  }
  onToast = (message) => {
    if (this.toastCallback) {
      this.toastCallback(message);
      return;
    }
    this.toastMessage = message;
    this.notify();
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastTimer = null;
      this.toastMessage = null;
      this.notify();
    }, 2400);
  };
  getToastMessage = () => this.toastMessage;
  setToastHandler(handler) {
    this.toastCallback = handler;
  }
  getDecks = () => this.decks;
  getActiveDeckId = () => this.activeDeckId;
  getDeckById = (fileId) => this.decks.find((d) => d.file_id === fileId);
  getActivePageIndex = (fileId) => {
    const deck = this.getDeckById(fileId);
    const saved = this.pageIndexByDeck[fileId];
    if (typeof saved === "number") {
      return clampPageIndex(deck, saved);
    }
    return 0;
  };
  setActivePageIndex = (fileId, pageIndex) => {
    const deck = this.getDeckById(fileId);
    const clamped = clampPageIndex(deck, pageIndex);
    this.pageIndexByDeck = {
      ...this.pageIndexByDeck,
      [fileId]: clamped
    };
    this.notify();
  };
  setActiveDeckId = (fileId) => {
    if (this.activeDeckId === fileId) return;
    this.activeDeckId = fileId;
    if (!(fileId in this.pageIndexByDeck)) {
      this.pageIndexByDeck = {
        ...this.pageIndexByDeck,
        [fileId]: 0
      };
    }
    this.notify();
  };
  getHighlightTarget = () => this.highlightTarget;
  triggerFocusTarget = (target) => {
    const fileId = target.fileId || this.activeDeckId || this.decks[0]?.file_id;
    if (!fileId) return;
    const deck = this.getDeckById(fileId);
    const clampedPage = clampPageIndex(deck, target.page_index);
    this.activeDeckId = fileId;
    this.pageIndexByDeck = {
      ...this.pageIndexByDeck,
      [fileId]: clampedPage
    };
    this.highlightTarget = {
      fileId,
      page_index: clampedPage,
      shape_ids: [...target.shape_ids],
      bbox_pt: target.bbox_pt,
      nonce: Date.now()
    };
    this.notify();
    this.onToast(
      `\u5DF2\u5B9A\u4F4D\u81F3\u7B2C ${clampedPage + 1} \u9875\u5E76\u9AD8\u4EAE ${target.shape_ids.length} \u4E2A\u5143\u7D20`
    );
  };
  applyLocalDeckUpsert(deck, makeActive = false) {
    const exists = this.decks.some((d) => d.file_id === deck.file_id);
    this.decks = exists ? this.decks.map((d) => d.file_id === deck.file_id ? deck : d) : [...this.decks, deck];
    if (!(deck.file_id in this.pageIndexByDeck)) {
      this.pageIndexByDeck = {
        ...this.pageIndexByDeck,
        [deck.file_id]: 0
      };
    } else {
      this.pageIndexByDeck = {
        ...this.pageIndexByDeck,
        [deck.file_id]: clampPageIndex(deck, this.pageIndexByDeck[deck.file_id])
      };
    }
    if (makeActive || !this.activeDeckId) {
      this.activeDeckId = deck.file_id;
    }
    this.notify();
  }
  upsertDeck = (deck, makeActive = false) => {
    this.recordLocalStamp(deck);
    const seq = (this.pendingUpsertSeq.get(deck.file_id) ?? 0) + 1;
    this.pendingUpsertSeq.set(deck.file_id, seq);
    this.inFlightUpserts.set(
      deck.file_id,
      (this.inFlightUpserts.get(deck.file_id) ?? 0) + 1
    );
    this.applyLocalDeckUpsert(deck, makeActive);
    if (typeof fetch !== "function") {
      this.inFlightUpserts.set(
        deck.file_id,
        Math.max(0, (this.inFlightUpserts.get(deck.file_id) ?? 1) - 1)
      );
      return;
    }
    void fetch(`${this.baseUrl}/decks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deck, makeActive })
    }).then(async (res) => {
      if (!res.ok || this.disposed) return;
      const data = await res.json().catch(() => null);
      if (data?.deck && data.deck.file_id) {
        this.hasRemoteSync = true;
        if (this.pendingUpsertSeq.get(deck.file_id) !== seq) return;
        if (this.isStaleLocalEcho(data.deck)) return;
        this.applyLocalDeckUpsert(data.deck, makeActive);
      }
    }).catch(() => {
    }).finally(() => {
      this.inFlightUpserts.set(
        deck.file_id,
        Math.max(0, (this.inFlightUpserts.get(deck.file_id) ?? 1) - 1)
      );
    });
  };
  closeDeck = (fileId) => {
    this.decks = this.decks.filter((d) => d.file_id !== fileId);
    if (this.activeDeckId === fileId) {
      this.activeDeckId = this.decks[0]?.file_id ?? null;
    }
    this.notify();
    if (typeof fetch !== "function") return;
    void fetch(`${this.baseUrl}/decks/${encodeURIComponent(fileId)}`, {
      method: "DELETE"
    }).catch(() => {
    });
  };
  async refreshDecks() {
    if (this.disposed || typeof fetch !== "function") {
      return this.decks;
    }
    if (this.pendingRefresh) {
      return this.pendingRefresh;
    }
    const request = (async () => {
      try {
        const res = await fetch(`${this.baseUrl}/decks`, {
          method: "GET",
          headers: { Accept: "application/json" }
        });
        if (!res.ok || this.disposed) {
          return this.decks;
        }
        const data = await res.json().catch(() => null);
        const remoteDecks = Array.isArray(data) ? data : Array.isArray(data?.decks) ? data.decks : null;
        if (!remoteDecks) {
          return this.decks;
        }
        if (remoteDecks.length > 0 || this.hasRemoteSync) {
          this.hasRemoteSync = true;
          this.decks = remoteDecks.map((remote) => {
            if (this.isStaleLocalEcho(remote)) {
              return this.getDeckById(remote.file_id) ?? remote;
            }
            return remote;
          });
          const serverActive = Array.isArray(data) ? null : data?.activeFileId ?? data?.active_file_id ?? null;
          if (!this.activeDeckId || !remoteDecks.some((d) => d.file_id === this.activeDeckId)) {
            this.activeDeckId = (serverActive && remoteDecks.some((d) => d.file_id === serverActive) ? serverActive : remoteDecks[0]?.file_id) ?? null;
          }
          const nextPages = {};
          for (const deck of remoteDecks) {
            const prev = this.pageIndexByDeck[deck.file_id];
            nextPages[deck.file_id] = typeof prev === "number" ? clampPageIndex(deck, prev) : 0;
          }
          this.pageIndexByDeck = nextPages;
          this.notify();
        }
        return this.decks;
      } catch {
        return this.decks;
      } finally {
        this.pendingRefresh = null;
      }
    })();
    this.pendingRefresh = request;
    return request;
  }
  connectEvents() {
    if (this.disposed || this.eventSource || typeof EventSource !== "function") {
      return;
    }
    try {
      const es = new EventSource(`${this.baseUrl}/events`);
      this.eventSource = es;
      const handleDeckUpdated = (rawData) => {
        if (this.disposed) return;
        if (rawData) {
          try {
            const parsed = JSON.parse(rawData);
            if (parsed?.deck && parsed.deck.file_id) {
              this.hasRemoteSync = true;
              if (!this.isStaleLocalEcho(parsed.deck)) {
                this.applyLocalDeckUpsert(parsed.deck, false);
              }
            }
          } catch {
          }
        }
        void this.refreshDecks();
      };
      es.addEventListener("deck-updated", (ev) => {
        const raw = ev.data;
        handleDeckUpdated(typeof raw === "string" ? raw : void 0);
      });
      es.onmessage = (ev) => {
        if (typeof ev.data !== "string") return;
        try {
          const parsed = JSON.parse(ev.data);
          if (parsed?.type === "deck-updated") {
            handleDeckUpdated(ev.data);
          }
        } catch {
        }
      };
      es.onerror = () => {
        if (es.readyState === EventSource.CLOSED && this.eventSource === es) {
          this.eventSource = null;
        }
      };
    } catch {
      this.eventSource = null;
    }
  }
  async openFileFromPath(input) {
    const req = typeof input === "string" ? { filePath: input } : input;
    const filePath = req.filePath?.trim();
    if (!filePath || typeof fetch !== "function") return null;
    try {
      const res = await fetch(`${this.baseUrl}/decks/open-file`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filePath,
          file_path: filePath,
          userInitiated: true,
          ...req.resourceAddress ? { resourceAddress: req.resourceAddress } : {},
          ...req.sessionId ? { sessionId: req.sessionId } : {}
        })
      });
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      const deck = data && "deck" in data && data.deck ? data.deck : data && "file_id" in data ? data : null;
      if (!deck) return null;
      this.hasRemoteSync = true;
      this.applyLocalDeckUpsert(deck, true);
      this.setActivePageIndex(deck.file_id, 0);
      return deck;
    } catch {
      return null;
    }
  }
  async openExternalFile(filePath) {
    if (!filePath || typeof fetch !== "function") {
      return { ok: false, error: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8C03\u7528\u7CFB\u7EDF\u5916\u90E8\u5E94\u7528" };
    }
    try {
      const res = await fetch(`${this.baseUrl}/decks/open-external`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath, file_path: filePath })
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return {
          ok: false,
          error: data?.error || `HTTP ${res.status}`
        };
      }
      return {
        ok: data?.ok ?? true,
        filePath: data?.filePath ?? filePath
      };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : String(err)
      };
    }
  }
  async saveDeckToFile(fileId, filePath) {
    if (typeof fetch !== "function") {
      return { ok: false, error: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u7F51\u7EDC\u4FDD\u5B58" };
    }
    try {
      const deck = this.getDeckById(fileId);
      const res = await fetch(
        `${this.baseUrl}/decks/${encodeURIComponent(fileId)}/save-file`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            filePath: filePath ?? deck?.file_path,
            file_path: filePath ?? deck?.file_path,
            deck
          })
        }
      );
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return {
          ok: false,
          error: data?.error || `HTTP ${res.status}`
        };
      }
      return {
        ok: data?.ok ?? true,
        filePath: data?.filePath ?? data?.file_path ?? filePath ?? deck?.file_path
      };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : String(err)
      };
    }
  }
  async callTool(name2, args) {
    if (typeof fetch !== "function") {
      return { ok: false, offline: true, error: "fetch is unavailable" };
    }
    try {
      const res = await fetch(`${this.baseUrl}/tool`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name2,
          tool: name2,
          args,
          arguments: args
        })
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        return data ?? { ok: false, error: `HTTP ${res.status}` };
      }
      void this.refreshDecks();
      return data;
    } catch (err) {
      return {
        ok: false,
        offline: true,
        error: err instanceof Error ? err.message : String(err)
      };
    }
  }
  async syncSelection(payload) {
    if (this.disposed || typeof fetch !== "function") return;
    try {
      await fetch(`${this.baseUrl}/selections`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          selection: payload
        })
      });
    } catch {
    }
  }
  dispose() {
    this.disposed = true;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.eventSource) {
      try {
        this.eventSource.close();
      } catch {
      }
      this.eventSource = null;
    }
    this.listeners.clear();
  }
};

// src/client/index.ts
var name = "dsh-plugin-ppt-studio";
var inject = ["slots", "sidebarRightTabs", "sidebarRight"];
var PLUGIN_STYLE_ATTR = "data-plugin";
var PLUGIN_STYLE_VALUE = "dsh-plugin-ppt-studio";
var PLUGIN_CSS_ATTR = "data-plugin-css";
var PLUGIN_CSS_VALUE = "dsh-plugin-ppt-studio/client.css";
var RESOURCE_DECK_PREFIX = "dsh-resource://ppt-studio/deck/";
var mountedStyleRefs = 0;
function mountPluginStyles() {
  if (typeof document === "undefined" || !document.head) {
    return () => {
    };
  }
  const cssText = true ? '/* ============================================================================\r\n * DSH Desktop \u2014 PPT Studio \u6837\u5F0F\u8868\uFF08\u5BF9\u6807 reference/picture-1.png \u4EAE\u8272\u684C\u9762\u58F3\uFF09\r\n * ============================================================================ */\r\n\r\n:root {\r\n  --dsh-bg-sidebar: #f7f8fa;\r\n  --dsh-bg-main: #ffffff;\r\n  --dsh-bg-canvas: #f2f4f7;\r\n  --dsh-bg-tabstrip: #fafbfc;\r\n  --dsh-bg-hover: #eef1f5;\r\n  --dsh-bg-active-pill: #eaecf0;\r\n  --dsh-border: #ebedf0;\r\n  --dsh-border-strong: #d9dde3;\r\n  --dsh-text-primary: #111827;\r\n  --dsh-text-secondary: #4b5563;\r\n  --dsh-text-muted: #9ca3af;\r\n  --dsh-blue: #2563eb;\r\n  --dsh-blue-soft: rgba(37, 99, 235, 0.1);\r\n  --dsh-orange-ppt: #f97316;\r\n  --dsh-dark-btn: #111827;\r\n  --dsh-dark-btn-hover: #1f2937;\r\n  --dsh-radius-sm: 6px;\r\n  --dsh-radius-md: 10px;\r\n  --dsh-radius-lg: 14px;\r\n  --dsh-font-sans: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Inter", "Segoe UI", sans-serif;\r\n  --dsh-font-mono: "JetBrains Mono", "Cascadia Code", Consolas, monospace;\r\n}\r\n\r\n/*\r\n * \u4F5C\u7528\u57DF\u9694\u79BB\uFF1A\u63D2\u4EF6\u6837\u5F0F\u6CE8\u5165\u5230\u5BBF\u4E3B document.head \u65F6\uFF0C\u7EDD\u4E0D\u80FD\u6539\u52A8\u5BBF\u4E3B\u5168\u5C40\u5E03\u5C40\u3002\r\n * \u6240\u6709\u5168\u5C40\u6027\u91CD\u7F6E\u89C4\u5219\u90FD\u6536\u7A84\u5230\u63D2\u4EF6\u6839\u5BB9\u5668 `.dsh-plugin-root` \u5185\u90E8\r\n * \uFF08\u542B portal \u6302\u5230 body \u7684\u653E\u6620\u6A21\u6001\uFF09\uFF0C\u907F\u514D\u5F71\u54CD DSH \u5176\u5B83\u754C\u9762\u3002\r\n * \u4EC5\u5728\u72EC\u7ACB\u684C\u9762\u58F3\uFF08#root \u7531\u672C\u63D2\u4EF6\u72EC\u5360\uFF09\u91CC\u624D\u5141\u8BB8\u5168\u5C4F\u5E03\u5C40\u3002\r\n */\r\n.dsh-plugin-root,\r\n.dsh-plugin-root *,\r\n.dsh-plugin-root *::before,\r\n.dsh-plugin-root *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.dsh-plugin-root {\r\n  font-family: var(--dsh-font-sans);\r\n  color: var(--dsh-text-primary);\r\n  -webkit-font-smoothing: antialiased;\r\n}\r\n\r\n.dsh-plugin-root button,\r\n.dsh-plugin-root input,\r\n.dsh-plugin-root textarea,\r\n.dsh-plugin-root select {\r\n  font-family: inherit;\r\n}\r\n\r\n/* \u72EC\u7ACB\u684C\u9762\u58F3\u624D\u94FA\u6EE1\u89C6\u53E3\uFF1B\u771F\u5B9E\u5BBF\u4E3B\u5185\u7531\u69FD\u4F4D\u5BB9\u5668\u81EA\u884C\u51B3\u5B9A\u5C3A\u5BF8 */\r\n.dsh-plugin-root.dsh-desktop-shell-root {\r\n  margin: 0;\r\n  padding: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  background: var(--dsh-bg-main);\r\n}\r\n\r\n/* ============================================================================\r\n * \u4E09\u680F\u684C\u9762\u5BBF\u4E3B\u5E03\u5C40 (DesktopShell)\r\n * ============================================================================ */\r\n\r\n.dsh-desktop-shell {\r\n  display: flex;\r\n  width: 100vw;\r\n  height: 100vh;\r\n  overflow: hidden;\r\n  background: var(--dsh-bg-main);\r\n}\r\n\r\n/* \u5DE6\u680F\uFF1A\u4EFB\u52A1\u4E0E\u5386\u53F2\u5BFC\u822A */\r\n.dsh-left-sidebar {\r\n  width: 228px;\r\n  min-width: 228px;\r\n  background: var(--dsh-bg-sidebar);\r\n  border-right: 1px solid var(--dsh-border);\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 10px 10px 12px;\r\n  user-select: none;\r\n}\r\n\r\n.dsh-window-topbar {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  height: 28px;\r\n  padding: 0 4px;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.dsh-traffic-dots {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n}\r\n\r\n.dsh-dot {\r\n  width: 11px;\r\n  height: 11px;\r\n  border-radius: 50%;\r\n  display: inline-block;\r\n}\r\n.dsh-dot-red { background: #ff5f57; }\r\n.dsh-dot-yellow { background: #febc2e; }\r\n.dsh-dot-green { background: #28c840; }\r\n\r\n.dsh-topbar-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: var(--dsh-text-secondary);\r\n}\r\n\r\n.dsh-icon-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 26px;\r\n  height: 26px;\r\n  border: none;\r\n  background: transparent;\r\n  border-radius: 6px;\r\n  color: var(--dsh-text-secondary);\r\n  cursor: pointer;\r\n  padding: 0;\r\n  transition: background 0.14s ease, color 0.14s ease;\r\n}\r\n\r\n.dsh-icon-btn:hover {\r\n  background: var(--dsh-bg-hover);\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.dsh-icon-btn:disabled {\r\n  opacity: 0.35;\r\n  cursor: not-allowed;\r\n}\r\n\r\n.dsh-brand-row {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 6px;\r\n  padding: 4px 2px 12px;\r\n}\r\n\r\n.dsh-brand-title {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-brand-name {\r\n  font-size: 13px;\r\n  font-weight: 700;\r\n  color: var(--dsh-text-primary);\r\n  letter-spacing: -0.01em;\r\n  white-space: nowrap;\r\n}\r\n\r\n.dsh-brand-version {\r\n  font-size: 10px;\r\n  color: var(--dsh-text-muted);\r\n  font-weight: 500;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-discover-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  font-size: 11px;\r\n  color: var(--dsh-text-secondary);\r\n  background: #ffffff;\r\n  border: 1px solid var(--dsh-border-strong);\r\n  border-radius: 999px;\r\n  padding: 3px 8px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-nav-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n}\r\n\r\n.dsh-nav-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 7px 9px;\r\n  border-radius: 8px;\r\n  font-size: 13px;\r\n  color: #1f2937;\r\n  cursor: pointer;\r\n  border: none;\r\n  background: transparent;\r\n  text-align: left;\r\n  width: 100%;\r\n}\r\n\r\n.dsh-nav-item:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.dsh-beta-badge {\r\n  font-size: 9px;\r\n  font-weight: 700;\r\n  color: #6b7280;\r\n  background: #e5e7eb;\r\n  border-radius: 4px;\r\n  padding: 1px 4px;\r\n  margin-left: 2px;\r\n}\r\n\r\n.dsh-recent-section {\r\n  margin-top: 16px;\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  min-height: 0;\r\n}\r\n\r\n.dsh-recent-heading {\r\n  font-size: 11px;\r\n  color: var(--dsh-text-muted);\r\n  padding: 0 9px 6px;\r\n}\r\n\r\n.dsh-recent-item {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 6px;\r\n  width: 100%;\r\n  padding: 7px 9px;\r\n  border-radius: 8px;\r\n  border: none;\r\n  background: transparent;\r\n  cursor: pointer;\r\n  font-size: 12.5px;\r\n  color: #374151;\r\n  text-align: left;\r\n}\r\n\r\n.dsh-recent-item:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.dsh-recent-item.is-active {\r\n  background: var(--dsh-bg-active-pill);\r\n  color: var(--dsh-text-primary);\r\n  font-weight: 500;\r\n}\r\n\r\n.dsh-recent-item-title {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  flex: 1;\r\n}\r\n\r\n.dsh-recent-item-time {\r\n  font-size: 11px;\r\n  color: var(--dsh-text-muted);\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-sidebar-promo-card {\r\n  background: #ffffff;\r\n  border: 1px solid var(--dsh-border);\r\n  border-radius: 10px;\r\n  padding: 10px 11px;\r\n  margin-top: 8px;\r\n}\r\n\r\n.dsh-promo-title {\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: var(--dsh-text-primary);\r\n  margin-bottom: 2px;\r\n}\r\n\r\n.dsh-promo-sub {\r\n  font-size: 11px;\r\n  color: var(--dsh-text-muted);\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.dsh-promo-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n}\r\n\r\n.dsh-promo-dots {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.dsh-promo-dot {\r\n  width: 10px;\r\n  height: 3px;\r\n  border-radius: 2px;\r\n  background: #2563eb;\r\n}\r\n\r\n.dsh-promo-dot.muted {\r\n  width: 4px;\r\n  background: #d1d5db;\r\n}\r\n\r\n.dsh-promo-btn {\r\n  background: var(--dsh-dark-btn);\r\n  color: #ffffff;\r\n  border: none;\r\n  border-radius: 6px;\r\n  font-size: 11px;\r\n  padding: 4px 10px;\r\n  cursor: pointer;\r\n}\r\n\r\n.dsh-sidebar-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 10px 4px 0;\r\n  margin-top: 6px;\r\n  border-top: 1px solid var(--dsh-border);\r\n}\r\n\r\n.dsh-user-badge {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.dsh-user-avatar {\r\n  width: 22px;\r\n  height: 22px;\r\n  border-radius: 6px;\r\n  background: linear-gradient(135deg, #2563eb 0%, #38bdf8 100%);\r\n  color: #ffffff;\r\n  font-size: 11px;\r\n  font-weight: 700;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n/* ============================================================================\r\n * \u4E2D\u680F\uFF1AAgent \u5BF9\u8BDD\u6D41 + Composer\r\n * ============================================================================ */\r\n\r\n.dsh-chat-column {\r\n  flex: 1;\r\n  min-width: 410px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--dsh-bg-main);\r\n  border-right: 1px solid var(--dsh-border);\r\n  position: relative;\r\n}\r\n\r\n.dsh-chat-header {\r\n  height: 44px;\r\n  min-height: 44px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 18px;\r\n  border-bottom: 1px solid #f2f4f7;\r\n}\r\n\r\n.dsh-chat-title {\r\n  font-size: 14.5px;\r\n  font-weight: 600;\r\n  color: var(--dsh-text-primary);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.dsh-chat-header-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n}\r\n\r\n.dsh-chat-scroll {\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  padding: 14px 22px 16px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 14px;\r\n}\r\n\r\n.dsh-msg-user {\r\n  align-self: flex-end;\r\n  max-width: 86%;\r\n  background: #f3f5f8;\r\n  border: 1px solid #e7eaf0;\r\n  border-radius: 12px;\r\n  padding: 9px 13px;\r\n  font-size: 13px;\r\n  line-height: 1.55;\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.dsh-msg-user-chips {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin-bottom: 6px;\r\n}\r\n\r\n.dsh-msg-assistant {\r\n  font-size: 13px;\r\n  line-height: 1.65;\r\n  color: #1f2937;\r\n}\r\n\r\n.dsh-msg-assistant h4 {\r\n  font-size: 13.5px;\r\n  font-weight: 700;\r\n  color: var(--dsh-text-primary);\r\n  margin: 10px 0 4px;\r\n}\r\n\r\n.dsh-msg-assistant ul {\r\n  margin: 4px 0 10px;\r\n  padding-left: 18px;\r\n}\r\n\r\n.dsh-msg-assistant li {\r\n  margin: 3px 0;\r\n}\r\n\r\n.dsh-msg-assistant code {\r\n  background: #f3f4f6;\r\n  padding: 1px 5px;\r\n  border-radius: 4px;\r\n  font-family: var(--dsh-font-mono);\r\n  font-size: 12px;\r\n  color: #111827;\r\n}\r\n\r\n.dsh-msg-source-note {\r\n  font-size: 12px;\r\n  color: var(--dsh-text-muted);\r\n  margin: 6px 0 10px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n}\r\n\r\n.dsh-msg-toolbar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: 8px;\r\n  color: var(--dsh-text-muted);\r\n  font-size: 11.5px;\r\n}\r\n\r\n.dsh-msg-toolbar-sep {\r\n  color: #e5e7eb;\r\n}\r\n\r\n/* ============================================================================\r\n * \u5165\u53E3 1\uFF1A\u5BF9\u8BDD\u6D41 .pptx \u4EA7\u7269\u5361\u7247 (ArtifactCard)\r\n * ============================================================================ */\r\n\r\n.dsh-artifact-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  background: #f7f8fa;\r\n  border: 1px solid #eceef2;\r\n  border-radius: 12px;\r\n  padding: 11px 13px;\r\n  cursor: pointer;\r\n  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;\r\n  margin: 6px 0 8px;\r\n}\r\n\r\n.dsh-artifact-card:hover {\r\n  background: #f2f4f8;\r\n  border-color: #d5dae3;\r\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);\r\n}\r\n\r\n.dsh-ppt-badge-lg {\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 8px;\r\n  background: linear-gradient(135deg, #ff7a33 0%, #f2551d 100%);\r\n  color: #ffffff;\r\n  font-weight: 800;\r\n  font-size: 16px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  flex-shrink: 0;\r\n  box-shadow: 0 1px 3px rgba(242, 85, 29, 0.25);\r\n}\r\n\r\n.dsh-ppt-badge-sm {\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 4px;\r\n  background: linear-gradient(135deg, #ff7a33 0%, #f2551d 100%);\r\n  color: #ffffff;\r\n  font-weight: 800;\r\n  font-size: 10px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-artifact-info {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n\r\n.dsh-artifact-name {\r\n  font-size: 13.5px;\r\n  font-weight: 600;\r\n  color: var(--dsh-text-primary);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.dsh-artifact-meta {\r\n  font-size: 11.5px;\r\n  color: var(--dsh-text-muted);\r\n  margin-top: 2px;\r\n}\r\n\r\n.dsh-artifact-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.dsh-share-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  background: var(--dsh-dark-btn);\r\n  color: #ffffff;\r\n  border: none;\r\n  border-radius: 8px;\r\n  padding: 5px 12px;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: background 0.14s ease;\r\n}\r\n\r\n.dsh-share-btn:hover {\r\n  background: var(--dsh-dark-btn-hover);\r\n}\r\n\r\n.dsh-artifact-subbar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  font-size: 12px;\r\n  color: var(--dsh-text-secondary);\r\n  margin: 4px 0 4px;\r\n}\r\n\r\n.dsh-link-btn {\r\n  border: none;\r\n  background: transparent;\r\n  padding: 0;\r\n  color: var(--dsh-text-secondary);\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n}\r\n\r\n.dsh-link-btn:hover {\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.dsh-source-pills {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  font-size: 12px;\r\n  color: var(--dsh-text-secondary);\r\n}\r\n\r\n.dsh-source-dots {\r\n  display: inline-flex;\r\n  align-items: center;\r\n}\r\n\r\n.dsh-source-dot {\r\n  width: 15px;\r\n  height: 15px;\r\n  border-radius: 50%;\r\n  border: 1.5px solid #ffffff;\r\n  margin-left: -4px;\r\n}\r\n.dsh-source-dot:first-child { margin-left: 0; }\r\n\r\n/* ============================================================================\r\n * \u5165\u53E3 3\uFF1A\u5BF9\u8BDD\u8F93\u5165\u6846 & \u9009\u533A\u82AF\u7247\u6761 (Composer + SelectionChipBar)\r\n * ============================================================================ */\r\n\r\n.dsh-composer-wrap {\r\n  padding: 6px 18px 8px;\r\n  background: var(--dsh-bg-main);\r\n}\r\n\r\n.dsh-composer-box {\r\n  border: 1px solid #dfe3ea;\r\n  border-radius: 16px;\r\n  background: #ffffff;\r\n  padding: 10px 12px 9px;\r\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);\r\n  transition: border-color 0.15s ease;\r\n}\r\n\r\n.dsh-composer-box:focus-within {\r\n  border-color: #93c5fd;\r\n}\r\n\r\n.dsh-selection-chip-bar {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.dsh-selection-chip {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  background: #eff6ff;\r\n  border: 1px solid #bfdbfe;\r\n  color: #1e40af;\r\n  border-radius: 8px;\r\n  padding: 3px 7px;\r\n  font-size: 11.5px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  max-width: 100%;\r\n  transition: background 0.12s ease, border-color 0.12s ease;\r\n}\r\n\r\n.dsh-selection-chip:hover {\r\n  background: #dbeafe;\r\n  border-color: #93c5fd;\r\n}\r\n\r\n.dsh-selection-chip-label {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  max-width: 240px;\r\n}\r\n\r\n.dsh-selection-chip-action {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: none;\r\n  background: transparent;\r\n  color: #3b82f6;\r\n  cursor: pointer;\r\n  padding: 1px;\r\n  border-radius: 4px;\r\n}\r\n\r\n.dsh-selection-chip-action:hover {\r\n  background: rgba(37, 99, 235, 0.14);\r\n  color: #1d4ed8;\r\n}\r\n\r\n.dsh-composer-textarea {\r\n  width: 100%;\r\n  border: none;\r\n  outline: none;\r\n  resize: none;\r\n  font-size: 13.5px;\r\n  line-height: 1.5;\r\n  color: var(--dsh-text-primary);\r\n  background: transparent;\r\n  min-height: 40px;\r\n  max-height: 120px;\r\n}\r\n\r\n.dsh-composer-textarea::placeholder {\r\n  color: #b0b7c3;\r\n}\r\n\r\n.dsh-composer-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  margin-top: 6px;\r\n}\r\n\r\n.dsh-composer-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.dsh-pill-control {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 12px;\r\n  color: var(--dsh-text-secondary);\r\n  background: transparent;\r\n  border: none;\r\n  border-radius: 6px;\r\n  padding: 4px 7px;\r\n  cursor: pointer;\r\n}\r\n\r\n.dsh-pill-control:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.dsh-composer-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.dsh-send-btn {\r\n  width: 28px;\r\n  height: 28px;\r\n  border-radius: 50%;\r\n  border: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: #d1d5db;\r\n  color: #ffffff;\r\n  cursor: pointer;\r\n  transition: background 0.15s ease;\r\n}\r\n\r\n.dsh-send-btn.is-ready {\r\n  background: var(--dsh-dark-btn);\r\n}\r\n\r\n.dsh-disclaimer {\r\n  text-align: center;\r\n  font-size: 11px;\r\n  color: #b0b7c3;\r\n  margin-top: 6px;\r\n}\r\n\r\n/* ============================================================================\r\n * \u53F3\u680F\uFF1ADSH Right Dock \u2014 PPT Studio \u5DE5\u4F5C\u533A\r\n * ============================================================================ */\r\n\r\n.dsh-right-pane {\r\n  width: 48%;\r\n  min-width: 580px;\r\n  max-width: 780px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--dsh-bg-main);\r\n  position: relative;\r\n}\r\n\r\n.dsh-right-pane.is-fullscreen {\r\n  position: fixed;\r\n  inset: 0;\r\n  width: 100vw !important;\r\n  max-width: 100vw !important;\r\n  z-index: 60;\r\n}\r\n\r\n/* \u9876\u90E8\u591A\u6807\u7B7E\u6761 (TabStrip) */\r\n.ppt-tab-strip {\r\n  height: 42px;\r\n  min-height: 42px;\r\n  background: var(--dsh-bg-tabstrip);\r\n  border-bottom: 1px solid var(--dsh-border);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 10px 0 8px;\r\n  gap: 8px;\r\n}\r\n\r\n.ppt-tabs-scroll {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  flex: 1;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n}\r\n\r\n.ppt-tab-item {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 30px;\r\n  padding: 0 9px;\r\n  border-radius: 8px;\r\n  font-size: 12.5px;\r\n  color: var(--dsh-text-secondary);\r\n  background: transparent;\r\n  border: 1px solid transparent;\r\n  cursor: pointer;\r\n  max-width: 190px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-tab-item.is-active {\r\n  background: #ffffff;\r\n  color: var(--dsh-text-primary);\r\n  font-weight: 500;\r\n  border-color: var(--dsh-border);\r\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\r\n}\r\n\r\n.ppt-tab-label {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.ppt-tab-close {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dsh-text-muted);\r\n  cursor: pointer;\r\n  padding: 2px;\r\n  border-radius: 4px;\r\n}\r\n\r\n.ppt-tab-close:hover {\r\n  background: var(--dsh-bg-hover);\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.ppt-tab-plus-wrap {\r\n  position: relative;\r\n}\r\n\r\n.ppt-tab-strip-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n/* \u6587\u6863\u6807\u9898\u64CD\u4F5C\u680F (DocHeaderBar) */\r\n.ppt-doc-header {\r\n  height: 44px;\r\n  min-height: 44px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 12px 0 14px;\r\n  border-bottom: 1px solid var(--dsh-border);\r\n  background: #ffffff;\r\n}\r\n\r\n.ppt-doc-title-group {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  flex: 1;\r\n}\r\n\r\n.ppt-doc-name-btn {\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  color: var(--dsh-text-primary);\r\n  background: transparent;\r\n  border: 1px solid transparent;\r\n  border-radius: 6px;\r\n  padding: 3px 6px;\r\n  cursor: text;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  max-width: 260px;\r\n}\r\n\r\n.ppt-doc-name-btn:hover {\r\n  border-color: var(--dsh-border);\r\n  background: #fafbfc;\r\n}\r\n\r\n.ppt-doc-name-input {\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  color: var(--dsh-text-primary);\r\n  border: 1px solid var(--dsh-blue);\r\n  border-radius: 6px;\r\n  padding: 3px 6px;\r\n  outline: none;\r\n  width: 240px;\r\n}\r\n\r\n.ppt-doc-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-dirty-dot {\r\n  position: absolute;\r\n  top: 4px;\r\n  right: 4px;\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 50%;\r\n  background: #ef4444;\r\n}\r\n\r\n/* Ribbon \u5DE5\u5177\u680F (RibbonToolbar) */\r\n.ppt-ribbon {\r\n  background: #ffffff;\r\n  border-bottom: 1px solid var(--dsh-border);\r\n  user-select: none;\r\n}\r\n\r\n.ppt-ribbon-tabs {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  height: 34px;\r\n  padding: 0 12px;\r\n  border-bottom: 1px solid #f2f4f7;\r\n}\r\n\r\n.ppt-ribbon-tab {\r\n  position: relative;\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: none;\r\n  background: transparent;\r\n  font-size: 12.5px;\r\n  color: var(--dsh-text-secondary);\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n}\r\n\r\n.ppt-ribbon-tab:hover {\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.ppt-ribbon-tab.is-active {\r\n  color: var(--dsh-blue);\r\n  font-weight: 600;\r\n}\r\n\r\n.ppt-ribbon-tab.is-active::after {\r\n  content: "";\r\n  position: absolute;\r\n  left: 8px;\r\n  right: 8px;\r\n  bottom: 0;\r\n  height: 2px;\r\n  background: var(--dsh-blue);\r\n  border-radius: 2px 2px 0 0;\r\n}\r\n\r\n.ppt-ribbon-strip {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  min-height: 54px;\r\n  padding: 5px 10px;\r\n  gap: 6px;\r\n}\r\n\r\n.ppt-ribbon-commands {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.ppt-ribbon-grid2x2 {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, 24px);\r\n  grid-template-rows: repeat(2, 22px);\r\n  gap: 2px;\r\n  padding-right: 4px;\r\n}\r\n\r\n.ppt-ribbon-divider {\r\n  width: 1px;\r\n  height: 32px;\r\n  background: var(--dsh-border);\r\n  margin: 0 3px;\r\n}\r\n\r\n.ppt-ribbon-tool-btn {\r\n  display: inline-flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 2px;\r\n  min-width: 44px;\r\n  height: 44px;\r\n  padding: 3px 6px;\r\n  border: none;\r\n  background: transparent;\r\n  border-radius: 7px;\r\n  color: #374151;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n  position: relative;\r\n  transition: background 0.12s ease;\r\n}\r\n\r\n.ppt-ribbon-tool-btn:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.ppt-ribbon-tool-btn.is-active {\r\n  background: #eff6ff;\r\n  color: var(--dsh-blue);\r\n}\r\n\r\n.ppt-ribbon-tool-label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  white-space: nowrap;\r\n  font-size: 11px;\r\n}\r\n\r\n.ppt-ribbon-inline-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  height: 30px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--dsh-border);\r\n  background: #ffffff;\r\n  border-radius: 6px;\r\n  font-size: 11.5px;\r\n  color: #374151;\r\n  cursor: pointer;\r\n}\r\n\r\n.ppt-ribbon-inline-btn:hover {\r\n  background: var(--dsh-bg-hover);\r\n  border-color: var(--dsh-border-strong);\r\n}\r\n\r\n.ppt-ribbon-inline-btn.is-active {\r\n  background: #eff6ff;\r\n  border-color: #93c5fd;\r\n  color: var(--dsh-blue);\r\n}\r\n\r\n/* \u4E0B\u62C9\u5F39\u51FA\u83DC\u5355 */\r\n.ppt-popover-anchor {\r\n  position: relative;\r\n}\r\n\r\n.ppt-dropdown-menu {\r\n  position: absolute;\r\n  top: calc(100% + 4px);\r\n  left: 0;\r\n  min-width: 170px;\r\n  background: #ffffff;\r\n  border: 1px solid var(--dsh-border-strong);\r\n  border-radius: 10px;\r\n  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);\r\n  padding: 5px;\r\n  z-index: 80;\r\n}\r\n\r\n.ppt-dropdown-menu.align-right {\r\n  left: auto;\r\n  right: 0;\r\n}\r\n\r\n.ppt-dropdown-item {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  width: 100%;\r\n  border: none;\r\n  background: transparent;\r\n  padding: 7px 9px;\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  color: #1f2937;\r\n  cursor: pointer;\r\n  text-align: left;\r\n}\r\n\r\n.ppt-dropdown-item:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.ppt-dropdown-item:disabled {\r\n  opacity: 0.45;\r\n  cursor: not-allowed;\r\n}\r\n\r\n.ppt-dropdown-item:disabled:hover {\r\n  background: transparent;\r\n}\r\n\r\n/* ============================================================================\r\n * \u7F16\u8F91\u5668\u4E3B\u4F53\uFF1A\u5DE6\u4FA7\u7F29\u7565\u56FE\u680F + \u4E2D\u592E\u753B\u5E03 + \u5E95\u90E8\u5907\u6CE8/\u72B6\u6001\u680F\r\n * ============================================================================ */\r\n\r\n.ppt-editor-body {\r\n  flex: 1;\r\n  display: flex;\r\n  min-height: 0;\r\n  overflow: hidden;\r\n}\r\n\r\n/* \u5DE6\u4FA7\u7F29\u7565\u56FE\u680F (ThumbnailRail) */\r\n.ppt-thumbnail-rail {\r\n  width: 142px;\r\n  min-width: 142px;\r\n  background: #ffffff;\r\n  border-right: 1px solid var(--dsh-border);\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 10px 8px 8px;\r\n}\r\n\r\n.ppt-add-slide-btn {\r\n  width: 100%;\r\n  height: 29px;\r\n  border: 1px solid var(--dsh-border-strong);\r\n  background: #ffffff;\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  color: var(--dsh-text-primary);\r\n  cursor: pointer;\r\n  margin-bottom: 10px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-add-slide-btn:hover {\r\n  background: #f9fafb;\r\n  border-color: #bfc5ce;\r\n}\r\n\r\n.ppt-thumb-list {\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  padding-right: 2px;\r\n}\r\n\r\n.ppt-thumb-row {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 6px;\r\n  cursor: pointer;\r\n  position: relative;\r\n}\r\n\r\n.ppt-thumb-index {\r\n  width: 14px;\r\n  font-size: 11px;\r\n  color: #6b7280;\r\n  text-align: right;\r\n  padding-top: 2px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-thumb-row.is-active .ppt-thumb-index {\r\n  color: var(--dsh-blue);\r\n  font-weight: 700;\r\n}\r\n\r\n.ppt-thumb-frame {\r\n  position: relative;\r\n  width: 104px;\r\n  height: 58.5px;\r\n  border-radius: 4px;\r\n  overflow: hidden;\r\n  border: 1.5px solid #d1d5db;\r\n  background: #090d18;\r\n  flex-shrink: 0;\r\n  transition: border-color 0.12s ease, box-shadow 0.12s ease;\r\n}\r\n\r\n.ppt-thumb-row.is-active .ppt-thumb-frame {\r\n  border: 2px solid var(--dsh-blue);\r\n  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.16);\r\n}\r\n\r\n.ppt-thumb-row.is-drag-over .ppt-thumb-frame {\r\n  border-color: #10b981;\r\n}\r\n\r\n.ppt-thumb-hover-actions {\r\n  position: absolute;\r\n  top: 2px;\r\n  right: 2px;\r\n  display: none;\r\n  gap: 2px;\r\n  background: rgba(17, 24, 39, 0.78);\r\n  border-radius: 4px;\r\n  padding: 1px;\r\n}\r\n\r\n.ppt-thumb-row:hover .ppt-thumb-hover-actions {\r\n  display: flex;\r\n}\r\n\r\n.ppt-thumb-mini-btn {\r\n  border: none;\r\n  background: transparent;\r\n  color: #ffffff;\r\n  width: 16px;\r\n  height: 16px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  padding: 0;\r\n  border-radius: 3px;\r\n}\r\n\r\n.ppt-thumb-mini-btn:hover {\r\n  background: rgba(255, 255, 255, 0.2);\r\n}\r\n\r\n.ppt-thumb-mini-btn.is-accent {\r\n  color: #60a5fa;\r\n}\r\n\r\n.ppt-thumb-mini-btn.is-accent:hover {\r\n  background: rgba(37, 99, 235, 0.45);\r\n  color: #ffffff;\r\n}\r\n\r\n/* \u4E2D\u592E\u4EA4\u4E92\u753B\u5E03 (SlideCanvas) */\r\n.ppt-canvas-pane {\r\n  flex: 1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  min-height: 0;\r\n  background: var(--dsh-bg-canvas);\r\n}\r\n\r\n.ppt-canvas-viewport {\r\n  flex: 1;\r\n  position: relative;\r\n  overflow: auto;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 28px 20px 24px;\r\n}\r\n\r\n.ppt-canvas-viewport.is-marquee-mode {\r\n  cursor: crosshair;\r\n}\r\n\r\n/* \u753B\u5E03\u53F3\u4E0A\u89D2\u60AC\u6D6E\u64CD\u4F5C\u7EC4\uFF1A\u5F15\u7528\u6574\u9875 + \u81EA\u7531\u6846\u9009\u6A21\u5F0F */\r\n.ppt-canvas-floating-tools {\r\n  position: absolute;\r\n  top: 10px;\r\n  right: 12px;\r\n  z-index: 30;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.ppt-whole-slide-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  background: #ffffff;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 999px;\r\n  padding: 5px 11px;\r\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  color: #374151;\r\n  cursor: pointer;\r\n  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;\r\n}\r\n\r\n.ppt-whole-slide-pill:hover {\r\n  border-color: #93c5fd;\r\n  color: var(--dsh-blue);\r\n  background: #f8fbff;\r\n}\r\n\r\n.ppt-whole-slide-pill.is-on {\r\n  border-color: #2563eb;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n}\r\n\r\n.ppt-whole-slide-outline {\r\n  position: absolute;\r\n  inset: 0;\r\n  border: 3px solid #2563eb;\r\n  background: rgba(37, 99, 235, 0.06);\r\n  box-shadow: inset 0 0 0 2px rgba(56, 232, 212, 0.35);\r\n  pointer-events: none;\r\n  z-index: 250;\r\n}\r\n\r\n/* \u753B\u5E03\u53F3\u4E0A\u89D2\u60AC\u6D6E\u80F6\u56CA\u5F00\u5173\uFF1A\u81EA\u7531\u6846\u9009\u6A21\u5F0F */\r\n.ppt-marquee-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  background: #ffffff;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 999px;\r\n  padding: 5px 10px 5px 11px;\r\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  color: #374151;\r\n  cursor: pointer;\r\n  user-select: none;\r\n}\r\n\r\n.ppt-marquee-pill.is-on {\r\n  border-color: #93c5fd;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n}\r\n\r\n.ppt-switch-track {\r\n  width: 28px;\r\n  height: 16px;\r\n  border-radius: 999px;\r\n  background: #d1d5db;\r\n  position: relative;\r\n  transition: background 0.15s ease;\r\n}\r\n\r\n.ppt-marquee-pill.is-on .ppt-switch-track {\r\n  background: var(--dsh-blue);\r\n}\r\n\r\n.ppt-switch-thumb {\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 12px;\r\n  height: 12px;\r\n  border-radius: 50%;\r\n  background: #ffffff;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\r\n  transition: transform 0.15s ease;\r\n}\r\n\r\n.ppt-marquee-pill.is-on .ppt-switch-thumb {\r\n  transform: translateX(12px);\r\n}\r\n\r\n.ppt-stage-outer {\r\n  position: relative;\r\n  flex-shrink: 0;\r\n  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.16);\r\n  border-radius: 2px;\r\n}\r\n\r\n.ppt-stage-inner {\r\n  position: relative;\r\n  transform-origin: top left;\r\n  overflow: hidden;\r\n  user-select: none;\r\n}\r\n\r\n/* \u9009\u4E2D\u6846\u4E0E 8 \u5411\u624B\u67C4 */\r\n.ppt-el-overlay {\r\n  position: absolute;\r\n  pointer-events: auto;\r\n  border: 1px solid transparent;\r\n}\r\n\r\n.ppt-el-overlay.is-selected {\r\n  border: 1.5px solid #2563eb;\r\n  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.45);\r\n}\r\n\r\n.ppt-el-overlay.is-marquee-hit {\r\n  border: 1.5px solid #38e8d4;\r\n  background: rgba(56, 232, 212, 0.1);\r\n}\r\n\r\n.ppt-el-overlay.is-flash-target {\r\n  animation: ppt-flash-pulse 1.4s ease-out;\r\n}\r\n\r\n@keyframes ppt-flash-pulse {\r\n  0% {\r\n    box-shadow: 0 0 0 0 rgba(56, 232, 212, 0.95);\r\n    border: 2px solid #38e8d4;\r\n  }\r\n  50% {\r\n    box-shadow: 0 0 0 10px rgba(56, 232, 212, 0);\r\n    border: 2px solid #2563eb;\r\n  }\r\n  100% {\r\n    box-shadow: 0 0 0 0 rgba(37, 99, 235, 0);\r\n  }\r\n}\r\n\r\n.ppt-shape-id-badge {\r\n  position: absolute;\r\n  top: -16px;\r\n  left: 0;\r\n  background: #0f172a;\r\n  color: #38e8d4;\r\n  font-family: var(--dsh-font-mono);\r\n  font-size: 9px;\r\n  padding: 1px 5px;\r\n  border-radius: 4px;\r\n  white-space: nowrap;\r\n  pointer-events: none;\r\n  z-index: 25;\r\n}\r\n\r\n.ppt-resize-handle {\r\n  position: absolute;\r\n  width: 8px;\r\n  height: 8px;\r\n  background: #ffffff;\r\n  border: 1.5px solid #2563eb;\r\n  border-radius: 2px;\r\n  z-index: 22;\r\n}\r\n\r\n.ppt-el-mini-toolbar {\r\n  position: absolute;\r\n  top: -34px;\r\n  left: 0;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  background: #ffffff;\r\n  border: 1px solid #d9dde3;\r\n  border-radius: 8px;\r\n  padding: 3px 5px;\r\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);\r\n  z-index: 40;\r\n  white-space: nowrap;\r\n}\r\n\r\n.ppt-mini-tb-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  border: none;\r\n  background: transparent;\r\n  font-size: 11px;\r\n  color: #1f2937;\r\n  padding: 3px 7px;\r\n  border-radius: 5px;\r\n  cursor: pointer;\r\n}\r\n\r\n.ppt-mini-tb-btn:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n.ppt-mini-tb-btn.is-accent {\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  font-weight: 500;\r\n}\r\n\r\n.ppt-snap-guide-v {\r\n  position: absolute;\r\n  top: 0;\r\n  bottom: 0;\r\n  width: 1px;\r\n  background: #ef4444;\r\n  pointer-events: none;\r\n  z-index: 28;\r\n}\r\n\r\n.ppt-snap-guide-h {\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  height: 1px;\r\n  background: #ef4444;\r\n  pointer-events: none;\r\n  z-index: 28;\r\n}\r\n\r\n/* \u81EA\u7531\u6846\u9009\u77E9\u5F62\u4E0E\u60AC\u6D6E HUD */\r\n.ppt-marquee-rect {\r\n  position: absolute;\r\n  border: 1.5px dashed #2563eb;\r\n  background: rgba(37, 99, 235, 0.14);\r\n  pointer-events: none;\r\n  z-index: 35;\r\n}\r\n\r\n.ppt-marquee-hud {\r\n  position: absolute;\r\n  z-index: 45;\r\n  min-width: 310px;\r\n  max-width: 390px;\r\n  background: #ffffff;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 12px;\r\n  padding: 10px 12px;\r\n  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.18);\r\n  font-size: 12px;\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.ppt-marquee-hud-meta {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin-bottom: 8px;\r\n  font-family: var(--dsh-font-mono);\r\n  font-size: 10.5px;\r\n  color: #334155;\r\n}\r\n\r\n.ppt-hud-tag {\r\n  background: #f1f5f9;\r\n  border: 1px solid #e2e8f0;\r\n  padding: 2px 6px;\r\n  border-radius: 5px;\r\n}\r\n\r\n.ppt-hud-actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.ppt-hud-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  border: 1px solid #d1d5db;\r\n  background: #ffffff;\r\n  color: #1f2937;\r\n  border-radius: 7px;\r\n  padding: 4px 9px;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n}\r\n\r\n.ppt-hud-btn:hover {\r\n  background: #f3f4f6;\r\n}\r\n\r\n.ppt-hud-btn.primary {\r\n  background: #2563eb;\r\n  border-color: #2563eb;\r\n  color: #ffffff;\r\n}\r\n\r\n.ppt-hud-btn.primary:hover {\r\n  background: #1d4ed8;\r\n}\r\n\r\n.ppt-hud-ai-row {\r\n  display: flex;\r\n  gap: 6px;\r\n  margin-top: 8px;\r\n}\r\n\r\n.ppt-hud-ai-input {\r\n  flex: 1;\r\n  border: 1px solid #cbd5e1;\r\n  border-radius: 7px;\r\n  padding: 5px 8px;\r\n  font-size: 12px;\r\n  outline: none;\r\n}\r\n\r\n.ppt-hud-ai-input:focus {\r\n  border-color: #2563eb;\r\n}\r\n\r\n/* \u5E95\u90E8\u5907\u6CE8\u4E0E\u72B6\u6001\u680F (NotesAndStatusBar) */\r\n.ppt-notes-bar {\r\n  background: #ffffff;\r\n  border-top: 1px solid var(--dsh-border);\r\n  padding: 6px 12px;\r\n  height: 54px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-notes-textarea {\r\n  width: 100%;\r\n  height: 100%;\r\n  border: none;\r\n  outline: none;\r\n  resize: none;\r\n  font-size: 12px;\r\n  color: var(--dsh-text-secondary);\r\n  background: transparent;\r\n}\r\n\r\n.ppt-notes-textarea::placeholder {\r\n  color: #9ca3af;\r\n}\r\n\r\n.ppt-status-bar {\r\n  height: 28px;\r\n  min-height: 28px;\r\n  background: #ffffff;\r\n  border-top: 1px solid var(--dsh-border);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 10px;\r\n  font-size: 11.5px;\r\n  color: var(--dsh-text-secondary);\r\n  user-select: none;\r\n}\r\n\r\n.ppt-status-group {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n\r\n.ppt-zoom-control {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n}\r\n\r\n.ppt-zoom-btn {\r\n  width: 18px;\r\n  height: 18px;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dsh-text-secondary);\r\n  border-radius: 4px;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.ppt-zoom-btn:hover {\r\n  background: var(--dsh-bg-hover);\r\n}\r\n\r\n/* ============================================================================\r\n * \u6A21\u6001\u7A97 / \u62BD\u5C49 / \u653E\u6620\u89C6\u56FE\r\n * ============================================================================ */\r\n\r\n.ppt-modal-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgba(15, 23, 42, 0.55);\r\n  z-index: 100;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n}\r\n\r\n.ppt-modal-card {\r\n  width: 720px;\r\n  max-width: 94vw;\r\n  max-height: 86vh;\r\n  background: #ffffff;\r\n  border-radius: 14px;\r\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.28);\r\n  display: flex;\r\n  flex-direction: column;\r\n  overflow: hidden;\r\n}\r\n\r\n.ppt-modal-header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 13px 16px;\r\n  border-bottom: 1px solid var(--dsh-border);\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n\r\n.ppt-modal-body {\r\n  padding: 14px 16px;\r\n  overflow-y: auto;\r\n  flex: 1;\r\n}\r\n\r\n.ppt-code-pre {\r\n  background: #0f172a;\r\n  color: #e2e8f0;\r\n  padding: 12px;\r\n  border-radius: 8px;\r\n  font-family: var(--dsh-font-mono);\r\n  font-size: 11.5px;\r\n  line-height: 1.5;\r\n  overflow-x: auto;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n  margin: 0;\r\n}\r\n\r\n.ppt-empty-workspace {\r\n  flex: 1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 12px;\r\n  padding: 28px 20px;\r\n  text-align: center;\r\n  background: var(--dsh-bg-canvas);\r\n}\r\n\r\n.ppt-empty-badge {\r\n  width: 44px;\r\n  height: 44px;\r\n  border-radius: 12px;\r\n  background: linear-gradient(135deg, #ff7a33 0%, #f2551d 100%);\r\n  color: #ffffff;\r\n  font-size: 20px;\r\n  font-weight: 800;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  box-shadow: 0 4px 12px rgba(242, 85, 29, 0.22);\r\n}\r\n\r\n.ppt-empty-title {\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: var(--dsh-text-primary);\r\n}\r\n\r\n.ppt-empty-subtitle {\r\n  font-size: 12.5px;\r\n  color: var(--dsh-text-secondary);\r\n  max-width: 340px;\r\n  line-height: 1.5;\r\n}\r\n\r\n.ppt-empty-actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  margin-top: 6px;\r\n}\r\n\r\n.ppt-slideshow-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  width: 100vw;\r\n  height: 100vh;\r\n  background: #020617;\r\n  z-index: 99999;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  user-select: none;\r\n}\r\n\r\n.ppt-slideshow-backdrop.is-idle {\r\n  cursor: none;\r\n}\r\n\r\n.ppt-slideshow-stage {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  max-width: 100%;\r\n  max-height: 100%;\r\n}\r\n\r\n.ppt-slideshow-notes-drawer {\r\n  position: fixed;\r\n  top: 24px;\r\n  right: 20px;\r\n  bottom: 76px;\r\n  width: 300px;\r\n  max-width: calc(100vw - 40px);\r\n  background: rgba(15, 23, 42, 0.82);\r\n  backdrop-filter: blur(12px);\r\n  -webkit-backdrop-filter: blur(12px);\r\n  border: 1px solid rgba(148, 163, 184, 0.25);\r\n  border-radius: 12px;\r\n  padding: 16px;\r\n  color: #e2e8f0;\r\n  font-size: 13px;\r\n  line-height: 1.6;\r\n  overflow-y: auto;\r\n  z-index: 100001;\r\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);\r\n}\r\n\r\n.ppt-slideshow-notes-title {\r\n  font-weight: 700;\r\n  color: #38e8d4;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.ppt-slideshow-notes-body {\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n\r\n.ppt-slideshow-controls {\r\n  position: fixed;\r\n  bottom: 18px;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  background: rgba(15, 23, 42, 0.86);\r\n  backdrop-filter: blur(8px);\r\n  -webkit-backdrop-filter: blur(8px);\r\n  border: 1px solid rgba(255, 255, 255, 0.16);\r\n  border-radius: 999px;\r\n  padding: 6px 14px;\r\n  color: #f8fafc;\r\n  font-size: 12px;\r\n  z-index: 100002;\r\n  transition: opacity 0.25s ease, transform 0.25s ease;\r\n}\r\n\r\n.ppt-slideshow-controls.is-hidden {\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transform: translateX(-50%) translateY(8px);\r\n}\r\n\r\n.ppt-slideshow-controls.is-visible {\r\n  opacity: 1;\r\n  pointer-events: auto;\r\n}\r\n\r\n.ppt-slideshow-btn {\r\n  border: none;\r\n  background: rgba(255, 255, 255, 0.12);\r\n  color: #ffffff;\r\n  border-radius: 6px;\r\n  padding: 4px 10px;\r\n  cursor: pointer;\r\n  font-size: 12px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.ppt-slideshow-btn:hover:not(:disabled) {\r\n  background: rgba(255, 255, 255, 0.22);\r\n}\r\n\r\n.ppt-slideshow-btn:disabled {\r\n  opacity: 0.35;\r\n  cursor: not-allowed;\r\n}\r\n\r\n.ppt-slideshow-btn.is-active {\r\n  background: rgba(56, 232, 212, 0.24);\r\n  color: #38e8d4;\r\n}\r\n\r\n.ppt-sorter-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));\r\n  gap: 14px;\r\n  padding: 14px;\r\n  overflow-y: auto;\r\n  flex: 1;\r\n  background: #f2f4f7;\r\n}\r\n\r\n.ppt-sorter-card {\r\n  background: #ffffff;\r\n  border: 2px solid transparent;\r\n  border-radius: 8px;\r\n  padding: 6px;\r\n  cursor: pointer;\r\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);\r\n}\r\n\r\n.ppt-sorter-card.is-active {\r\n  border-color: var(--dsh-blue);\r\n}\r\n\r\n.ppt-toast {\r\n  position: fixed;\r\n  bottom: 24px;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  background: #111827;\r\n  color: #ffffff;\r\n  padding: 8px 16px;\r\n  border-radius: 999px;\r\n  font-size: 12.5px;\r\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);\r\n  z-index: 150;\r\n}\r\n\r\n/* \u624B\u52A8\u64CD\u4F5C\u5386\u53F2\u5206\u5272\u6309\u94AE\u4E0E\u4E0B\u62C9\u83DC\u5355 */\r\n.ppt-undo-split {\r\n  display: inline-flex;\r\n  align-items: center;\r\n}\r\n\r\n.ppt-undo-caret-btn {\r\n  width: 18px !important;\r\n  padding: 0 !important;\r\n  margin-left: -2px;\r\n}\r\n\r\n.ppt-history-dropdown {\r\n  min-width: 276px;\r\n  max-width: 320px;\r\n  padding: 6px !important;\r\n}\r\n\r\n.ppt-history-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 4px 8px 6px;\r\n  border-bottom: 1px solid #f0f2f5;\r\n  margin-bottom: 4px;\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: #6b7280;\r\n}\r\n\r\n.ppt-history-empty {\r\n  padding: 10px 8px;\r\n  font-size: 12px;\r\n  color: #9ca3af;\r\n  text-align: center;\r\n}\r\n\r\n.ppt-history-list {\r\n  max-height: 280px;\r\n  overflow-y: auto;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n}\r\n\r\n.ppt-history-item {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  width: 100%;\r\n  border: none;\r\n  background: transparent;\r\n  padding: 6px 8px;\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  color: #1f2937;\r\n  cursor: pointer;\r\n  text-align: left;\r\n}\r\n\r\n.ppt-history-item:hover:not(.is-current) {\r\n  background: #f3f4f6;\r\n}\r\n\r\n.ppt-history-item.is-current {\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  font-weight: 600;\r\n  cursor: default;\r\n}\r\n\r\n.ppt-history-item.is-redo {\r\n  color: #9ca3af;\r\n}\r\n\r\n.ppt-history-item.is-redo:hover {\r\n  color: #374151;\r\n}\r\n\r\n.ppt-history-item.is-baseline {\r\n  border-top: 1px solid #f0f2f5;\r\n  margin-top: 2px;\r\n  padding-top: 7px;\r\n  color: #6b7280;\r\n}\r\n\r\n.ppt-history-label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.ppt-history-current-dot {\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 999px;\r\n  background: #2563eb;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.ppt-history-meta {\r\n  font-size: 11px;\r\n  color: #9ca3af;\r\n  flex-shrink: 0;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.ppt-history-item.is-current .ppt-history-meta {\r\n  color: #3b82f6;\r\n}\r\n' : "";
  const selector = `style[${PLUGIN_STYLE_ATTR}="${PLUGIN_STYLE_VALUE}"][${PLUGIN_CSS_ATTR}="${PLUGIN_CSS_VALUE}"]`;
  let styleEl = document.head.querySelector(selector);
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.setAttribute(PLUGIN_STYLE_ATTR, PLUGIN_STYLE_VALUE);
    styleEl.setAttribute(PLUGIN_CSS_ATTR, PLUGIN_CSS_VALUE);
    styleEl.textContent = cssText;
    document.head.appendChild(styleEl);
  } else if (cssText && styleEl.textContent !== cssText) {
    styleEl.textContent = cssText;
  }
  mountedStyleRefs += 1;
  return () => {
    mountedStyleRefs = Math.max(0, mountedStyleRefs - 1);
    if (mountedStyleRefs === 0) {
      const current = document.head?.querySelector(selector);
      if (current && current.parentNode) {
        current.parentNode.removeChild(current);
      }
    }
  };
}
function safeDecodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
function parseDshFileResourceAddress(address) {
  if (!address) {
    return { kind: "raw", filePath: "" };
  }
  const stripped = address.split("?")[0].split("#")[0];
  if (stripped.startsWith(RESOURCE_DECK_PREFIX)) {
    const rawId = stripped.slice(RESOURCE_DECK_PREFIX.length);
    return {
      kind: "deck",
      filePath: "",
      deckId: rawId ? safeDecodeSegment(rawId) : void 0
    };
  }
  const sessionPrefix = "dsh-resource://file/session/";
  if (stripped.startsWith(sessionPrefix)) {
    const rest = stripped.slice(sessionPrefix.length);
    const slashIdx = rest.indexOf("/");
    if (slashIdx < 0) {
      return {
        kind: "session",
        sessionId: rest ? safeDecodeSegment(rest) : void 0,
        filePath: ""
      };
    }
    const sessionId = safeDecodeSegment(rest.slice(0, slashIdx));
    const rawPathPart = rest.slice(slashIdx + 1);
    const decodedSegments = rawPathPart.split("/").map(safeDecodeSegment);
    let filePath = decodedSegments.join("/");
    filePath = filePath.replace(/^\/([a-zA-Z]:)/, "$1");
    return {
      kind: "session",
      sessionId: sessionId || void 0,
      filePath
    };
  }
  const absolutePrefix = "dsh-resource://file/absolute/";
  if (stripped.startsWith(absolutePrefix)) {
    const rawRest = stripped.slice(absolutePrefix.length);
    const decodedSegments = rawRest.split("/").map(safeDecodeSegment);
    let filePath = decodedSegments.join("/");
    if (/^\/[a-zA-Z]:/.test(filePath)) {
      filePath = filePath.slice(1);
    } else if (!/^[a-zA-Z]:/.test(filePath) && !filePath.startsWith("/")) {
      filePath = `/${filePath}`;
    }
    return {
      kind: "absolute",
      filePath
    };
  }
  const genericFilePrefix = "dsh-resource://file/";
  if (stripped.startsWith(genericFilePrefix)) {
    const rawRest = stripped.slice(genericFilePrefix.length);
    const decodedSegments = rawRest.split("/").map(safeDecodeSegment);
    let filePath = decodedSegments.join("/");
    filePath = filePath.replace(/^\/([a-zA-Z]:)/, "$1");
    return {
      kind: "raw",
      filePath
    };
  }
  if (stripped.startsWith("file://")) {
    try {
      const url = new URL(stripped);
      const decodedPath = safeDecodeSegment(url.pathname);
      const filePath = url.host && url.host.toLowerCase() !== "localhost" ? `//${url.host}${decodedPath}` : decodedPath.replace(/^\/([a-zA-Z]:)/, "$1");
      return {
        kind: "file-url",
        filePath
      };
    } catch {
      return { kind: "file-url", filePath: stripped };
    }
  }
  return {
    kind: "raw",
    filePath: stripped
  };
}
function normalizeComparePath(value) {
  if (!value) return "";
  const unified = value.replace(/\\/g, "/");
  return /^[a-zA-Z]:\//.test(unified) ? unified.toLowerCase() : unified;
}
function normalizeDiskAddress(address) {
  return parseDshFileResourceAddress(address).filePath;
}
function resolveTabTitle(address, bridge) {
  if (!address || address === "dsh-resource://ppt-studio/new") {
    return "PPT Studio";
  }
  const parsed = parseDshFileResourceAddress(address);
  if (parsed.deckId) {
    const deck = bridge?.getDeckById(parsed.deckId);
    return deck?.file_name || `${parsed.deckId}.pptx`;
  }
  const clean = parsed.filePath || address.split("?")[0].split("#")[0];
  const base = clean.split(/[\\/]/).filter(Boolean).pop();
  if (base) {
    return safeDecodeSegment(base);
  }
  return "\u6F14\u793A\u6587\u7A3F.pptx";
}
function toArtifactItem(raw, bridge) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const fileName = typeof obj.fileName === "string" && obj.fileName || typeof obj.file_name === "string" && obj.file_name || typeof obj.name === "string" && obj.name || typeof obj.title === "string" && obj.title || "";
  const filePath = typeof obj.filePath === "string" && obj.filePath || typeof obj.file_path === "string" && obj.file_path || typeof obj.path === "string" && obj.path || void 0;
  const uri = typeof obj.uri === "string" && obj.uri || typeof obj.url === "string" && obj.url || typeof obj.resourceUri === "string" && obj.resourceUri || "";
  const fileId = typeof obj.fileId === "string" && obj.fileId || typeof obj.file_id === "string" && obj.file_id || typeof obj.id === "string" && obj.id || void 0;
  const probe = fileName || filePath || uri;
  const parsedProbe = parseDshFileResourceAddress(probe);
  if (!probe || !SLIDE_EXTENSION_REGEX.test(probe) && !SLIDE_EXTENSION_REGEX.test(parsedProbe.filePath)) {
    return null;
  }
  const resolvedName = fileName || (filePath ? safeDecodeSegment(normalizeDiskAddress(filePath).split(/[\\/]/).pop() || "") : "") || (uri ? safeDecodeSegment(normalizeDiskAddress(uri).split(/[\\/]/).pop() || "") : "") || "\u6F14\u793A\u6587\u7A3F.pptx";
  const matchedDeck = (fileId ? bridge?.getDeckById(fileId) : void 0) ?? bridge?.getDecks().find((d) => d.file_path === filePath || d.file_name === resolvedName);
  const resolvedId = fileId || matchedDeck?.file_id || resolvedName;
  return {
    id: resolvedId,
    fileId: matchedDeck?.file_id ?? fileId ?? resolvedId,
    fileName: resolvedName,
    filePath: filePath ?? matchedDeck?.file_path,
    uri: uri || `${RESOURCE_DECK_PREFIX}${encodeURIComponent(resolvedId)}`,
    fileSizeBytes: typeof obj.fileSizeBytes === "number" ? obj.fileSizeBytes : void 0,
    fileSizeLabel: typeof obj.fileSizeLabel === "string" ? obj.fileSizeLabel : void 0,
    totalArtifactsCount: typeof obj.totalArtifactsCount === "number" ? obj.totalArtifactsCount : void 0,
    sourceCount: typeof obj.sourceCount === "number" ? obj.sourceCount : void 0
  };
}
function collectToolResultDecks(items, bridge) {
  const results = [];
  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    const obj = item;
    const toolName = typeof obj.toolName === "string" && obj.toolName || typeof obj.name === "string" && obj.name || typeof obj.tool === "string" && obj.tool || "";
    if (!toolName.startsWith("slide_")) continue;
    const candidates = [obj.result, obj.output, obj.args, obj.input, obj];
    for (const cand of candidates) {
      if (!cand || typeof cand !== "object") continue;
      const c = cand;
      const fid = typeof c.file_id === "string" && c.file_id || typeof c.fileId === "string" && c.fileId || "";
      if (fid) {
        const deck = bridge?.getDeckById(fid);
        if (deck) {
          results.push({
            id: deck.file_id,
            fileId: deck.file_id,
            fileName: deck.file_name,
            filePath: deck.file_path,
            uri: `${RESOURCE_DECK_PREFIX}${encodeURIComponent(deck.file_id)}`,
            fileSizeLabel: `${Math.max(42.5, deck.slides.length * 6.35).toFixed(1)} KB`,
            totalArtifactsCount: bridge?.getDecks().length || 1,
            sourceCount: deck.slides.length
          });
          continue;
        }
      }
      const asArt = toArtifactItem(c, bridge);
      if (asArt) results.push(asArt);
    }
  }
  return results;
}
function extractArtifactsFromTurnProps(props, bridge) {
  const found = [];
  if (props.artifact) {
    const item = toArtifactItem(props.artifact, bridge);
    if (item) found.push(item);
  }
  const turn = props.turn ?? props.hooks?.turn?.();
  const message = props.message ?? props.hooks?.message?.();
  const containers = [props, turn, message].filter(
    (v) => Boolean(v && typeof v === "object")
  );
  for (const container of containers) {
    const directArrays = [
      container.artifacts,
      container.deliverables,
      container.files,
      container.attachments
    ];
    for (const arr of directArrays) {
      if (!Array.isArray(arr)) continue;
      for (const entry of arr) {
        const art = toArtifactItem(entry, bridge);
        if (art) found.push(art);
      }
    }
    const toolArrays = [container.toolCalls, container.toolResults, container.parts, container.blocks];
    for (const arr of toolArrays) {
      if (Array.isArray(arr)) {
        found.push(...collectToolResultDecks(arr, bridge));
      }
    }
  }
  if (found.length === 0 && bridge) {
    const role = turn?.role ?? message?.role;
    const textContent = typeof turn?.content === "string" && turn.content || typeof message?.content === "string" && message.content || typeof turn?.text === "string" && turn.text || "";
    if (textContent && role !== "user") {
      for (const deck of bridge.getDecks()) {
        if (textContent.includes(deck.file_name)) {
          found.push({
            id: deck.file_id,
            fileId: deck.file_id,
            fileName: deck.file_name,
            filePath: deck.file_path,
            uri: `${RESOURCE_DECK_PREFIX}${encodeURIComponent(deck.file_id)}`,
            fileSizeLabel: `${Math.max(42.5, deck.slides.length * 6.35).toFixed(1)} KB`,
            totalArtifactsCount: bridge.getDecks().length,
            sourceCount: deck.slides.length
          });
        }
      }
    }
  }
  const dedup = /* @__PURE__ */ new Map();
  for (const art of found) {
    const key = art.fileId || art.filePath || art.fileName;
    if (!dedup.has(key)) {
      dedup.set(key, art);
    }
  }
  return Array.from(dedup.values());
}
async function exportArtifactToPptx(deck, bridge) {
  if (!deck) {
    bridge?.onToast?.("\u672A\u627E\u5230\u53EF\u5BFC\u51FA\u7684\u6F14\u793A\u6587\u7A3F\u6570\u636E");
    return;
  }
  try {
    const buf = await exportDeckToPptxBuffer(deck);
    const blob = new Blob([new Uint8Array(buf).buffer], {
      type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = deck.file_name.endsWith(".pptx") ? deck.file_name : `${deck.file_name}.pptx`;
    a.click();
    URL.revokeObjectURL(url);
    bridge?.onToast?.(`\u5DF2\u5BFC\u51FA ${a.download}`);
  } catch (err) {
    bridge?.onToast?.(`\u5BFC\u51FA\u5931\u8D25\uFF1A${err instanceof Error ? err.message : String(err)}`);
  }
}
function renderPptWorkspace(props, ctx, selectionBus = defaultSelectionBus) {
  return import_react13.default.createElement(PptWorkspace, {
    ctx,
    selectionBus,
    initialActiveDeckId: props.activeDeckId ?? props.tab?.fileId
  });
}
function renderArtifactCard(props, ctx) {
  return import_react13.default.createElement(ArtifactCard, {
    artifact: props.artifact,
    onOpenArtifact: (art) => {
      if (props.onOpenArtifact) {
        props.onOpenArtifact(art);
      } else if (art.fileId && ctx.bridge) {
        ctx.bridge.setActiveDeckId(art.fileId);
      } else if (!isRealDshContext(ctx)) {
        ctx.sidebarRightTabs.open?.({
          id: art.fileId || art.id,
          uri: art.uri,
          title: art.fileName,
          fileId: art.fileId,
          filePath: art.filePath
        });
      } else {
        const targetId = art.fileId || art.id;
        void ctx.sidebarRight?.openResource(
          `${RESOURCE_DECK_PREFIX}${encodeURIComponent(targetId)}`
        );
      }
    },
    onOpenWindow: props.onOpenWindow,
    onShareArtifact: props.onShareArtifact,
    onViewAllArtifacts: props.onViewAllArtifacts
  });
}
function renderSelectionChipBar(props, ctx, selectionBus = defaultSelectionBus) {
  return import_react13.default.createElement(SelectionChipBar, {
    selectionBus,
    onFocusSelection: (target) => {
      if (props.onFocusSelection) {
        props.onFocusSelection(target);
      } else {
        ctx.bridge?.triggerFocusTarget(target);
      }
    },
    onCopyToast: (msg) => ctx.bridge?.onToast?.(msg)
  });
}
function applyRealDshClient(ctx, bus) {
  const disposers = [];
  const disposeStyles = mountPluginStyles();
  disposers.push(disposeStyles);
  let existingBridge;
  try {
    existingBridge = ctx.bridge;
  } catch {
    existingBridge = void 0;
  }
  const ownedRemoteBridge = existingBridge ? null : new RemoteDshClientBridge({
    onCollapseRightSidebar: () => ctx.sidebarRight?.toggleExpanded?.(false)
  });
  const effectiveBridge = existingBridge ?? ownedRemoteBridge;
  const effectiveCtx = existingBridge ? ctx : {
    slots: ctx.slots,
    sidebarRightTabs: ctx.sidebarRightTabs,
    sidebarRight: ctx.sidebarRight,
    bridge: effectiveBridge
  };
  if (ownedRemoteBridge) {
    disposers.push(() => ownedRemoteBridge.dispose());
  }
  let latestInputActions = null;
  const syncSelectionToServer = (payload) => {
    if (!payload || typeof payload !== "object") return;
    const ev = payload;
    if (ev.selection && typeof effectiveBridge.syncSelection === "function") {
      void effectiveBridge.syncSelection(ev.selection);
    }
  };
  disposers.push(bus.on(SELECTION_EVENT_CHANGED, syncSelectionToServer));
  disposers.push(bus.on(SELECTION_EVENT_SEND, syncSelectionToServer));
  bus.registerSendHandler(({ prompt, blocks, event }) => {
    const hasAiPrompt = Boolean(event.selection.aiPrompt?.trim());
    const fileName = effectiveBridge.getDeckById(event.selection.fileId)?.file_name;
    const text = hasAiPrompt ? renderTencentDocsSelectionPrompt(blocks, prompt) : formatSelectionReferenceText(event.selection, { fileName });
    const summary = hasAiPrompt ? void 0 : buildSelectionQuoteSummary(event.selection, { fileName });
    if (insertReferenceText(text, summary)) {
      effectiveBridge.onToast?.(
        hasAiPrompt ? "\u5DF2\u5C06\u9009\u533A\u4E0E AI \u6307\u4EE4\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846" : "\u5DF2\u5C06\u5F15\u7528\u5199\u5165\u5BF9\u8BDD\u8F93\u5165\u6846"
      );
      return;
    }
    if (typeof effectiveBridge.onSendComposerPrompt === "function") {
      try {
        effectiveBridge.onSendComposerPrompt(text, [], { source: "ppt-studio" });
        effectiveBridge.onToast?.("\u5DF2\u5C06\u5F15\u7528\u53D1\u9001\u5230\u5BF9\u8BDD");
        return;
      } catch {
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
      });
    }
    effectiveBridge.onToast?.("\u5DF2\u590D\u5236\u5F15\u7528\u5185\u5BB9\u5230\u526A\u8D34\u677F\uFF08\u5F53\u524D\u73AF\u5883\u672A\u63D0\u4F9B\u8F93\u5165\u6846\u63A5\u53E3\uFF09");
  });
  disposers.push(() => bus.registerSendHandler(null));
  const PptSidebarTab = (props) => {
    let tabInfoFromUseHook;
    if (typeof props.useTabInfo === "function") {
      try {
        tabInfoFromUseHook = props.useTabInfo();
      } catch {
        tabInfoFromUseHook = void 0;
      }
    }
    const tabInfo = tabInfoFromUseHook ?? props.hooks?.tabInfo?.() ?? props.tab;
    const rawAddress = (tabInfo && typeof tabInfo === "object" && "tab" in tabInfo ? tabInfo.tab?.navigation?.address ?? tabInfo.tab?.uri : void 0) ?? (tabInfo && typeof tabInfo === "object" && "navigation" in tabInfo ? tabInfo.navigation?.address : void 0) ?? (tabInfo && typeof tabInfo === "object" && "uri" in tabInfo ? tabInfo.uri : void 0) ?? "";
    const address = typeof rawAddress === "string" ? rawAddress : "";
    const openedAddressToFileIdRef = (0, import_react13.useRef)(/* @__PURE__ */ new Map());
    const inFlightOpenRef = (0, import_react13.useRef)(null);
    const lastFailedOpenRef = (0, import_react13.useRef)(null);
    const parsedAddress = (0, import_react13.useMemo)(
      () => parseDshFileResourceAddress(address),
      [address]
    );
    const deckIdFromUri = parsedAddress.deckId ?? null;
    (0, import_react13.useEffect)(() => {
      if (!address) return;
      if (deckIdFromUri) {
        effectiveBridge.setActiveDeckId(deckIdFromUri);
        if (!effectiveBridge.getDeckById(deckIdFromUri) && typeof effectiveBridge.refreshDecks === "function") {
          void effectiveBridge.refreshDecks().then(() => {
            if (effectiveBridge.getDeckById(deckIdFromUri)) {
              effectiveBridge.setActiveDeckId(deckIdFromUri);
            }
          });
        }
        return;
      }
      const diskPath = parsedAddress.filePath;
      if (diskPath && SLIDE_EXTENSION_REGEX.test(diskPath)) {
        const openKey = `${parsedAddress.sessionId ?? ""}::${diskPath}`;
        const rememberedId = openedAddressToFileIdRef.current.get(openKey);
        const rememberedDeck = rememberedId ? effectiveBridge.getDeckById(rememberedId) : void 0;
        if (rememberedId && !rememberedDeck) {
          openedAddressToFileIdRef.current.delete(openKey);
        }
        const existing = rememberedDeck ?? effectiveBridge.getDecks().find((d) => {
          const normDeck = normalizeComparePath(d.file_path);
          return normDeck === normalizeComparePath(diskPath) || normDeck === normalizeComparePath(address);
        });
        if (existing) {
          effectiveBridge.setActiveDeckId(existing.file_id);
          return;
        }
        if (inFlightOpenRef.current !== openKey && lastFailedOpenRef.current !== openKey && typeof effectiveBridge.openFileFromPath === "function") {
          inFlightOpenRef.current = openKey;
          void effectiveBridge.openFileFromPath({
            filePath: diskPath,
            resourceAddress: address,
            sessionId: parsedAddress.sessionId
          }).then((opened) => {
            if (opened?.file_id) {
              openedAddressToFileIdRef.current.set(openKey, opened.file_id);
              lastFailedOpenRef.current = null;
            } else {
              lastFailedOpenRef.current = openKey;
            }
          }).catch(() => {
            lastFailedOpenRef.current = openKey;
          }).finally(() => {
            if (inFlightOpenRef.current === openKey) {
              inFlightOpenRef.current = null;
            }
          });
        }
      }
    }, [address, deckIdFromUri, parsedAddress.filePath, parsedAddress.sessionId]);
    return import_react13.default.createElement("div", {
      className: "dsh-plugin-root dsh-plugin-pane-root",
      style: { width: "100%", height: "100%", minHeight: 0, display: "flex" }
    }, import_react13.default.createElement(PptWorkspace, {
      ctx: effectiveCtx,
      selectionBus: bus,
      initialActiveDeckId: deckIdFromUri ?? props.activeDeckId,
      onCollapseSidebar: () => ctx.sidebarRight?.toggleExpanded?.(false)
    }));
  };
  const TurnPptArtifactDock = (props) => {
    const [, setDeckSyncTick] = (0, import_react13.useState)(0);
    (0, import_react13.useEffect)(() => {
      if (!effectiveBridge.subscribe) return;
      return effectiveBridge.subscribe(() => {
        setDeckSyncTick((n) => n + 1);
      });
    }, []);
    const artifacts = extractArtifactsFromTurnProps(props, effectiveBridge);
    if (artifacts.length === 0) return null;
    const openArtifact = (art) => {
      const targetId = art.fileId || art.id;
      if (art.filePath && !effectiveBridge.getDeckById(targetId) && typeof effectiveBridge.openFileFromPath === "function") {
        void effectiveBridge.openFileFromPath(art.filePath).then((opened) => {
          const id = opened?.file_id || targetId;
          void ctx.sidebarRight?.openResource(
            `${RESOURCE_DECK_PREFIX}${encodeURIComponent(id)}`
          );
        });
        return;
      }
      if (targetId) {
        effectiveBridge.setActiveDeckId(targetId);
      }
      void ctx.sidebarRight?.openResource(
        `${RESOURCE_DECK_PREFIX}${encodeURIComponent(targetId)}`
      );
    };
    return import_react13.default.createElement(
      "div",
      { className: "dsh-plugin-root" },
      import_react13.default.createElement(
        import_react13.default.Fragment,
        null,
        artifacts.map(
          (art) => import_react13.default.createElement(ArtifactCard, {
            key: art.id || art.fileName,
            artifact: art,
            onOpenArtifact: openArtifact,
            onOpenWindow: (item) => {
              openArtifact(item);
              ctx.sidebarRight?.toggleExpanded?.(true);
            },
            onShareArtifact: (item) => {
              const deck = item.fileId ? effectiveBridge.getDeckById(item.fileId) : effectiveBridge.getDecks().find((d) => d.file_name === item.fileName);
              void exportArtifactToPptx(deck, effectiveBridge);
            },
            onViewAllArtifacts: () => openArtifact(art)
          })
        )
      )
    );
  };
  const ComposerInputCapture = (props) => {
    (0, import_react13.useEffect)(() => {
      latestInputActions = props.inputActions ?? null;
      return () => {
        if (latestInputActions === props.inputActions) {
          latestInputActions = null;
        }
      };
    }, [props.inputActions]);
    return null;
  };
  const insertReferenceText = (text, summary) => {
    const actions = latestInputActions;
    if (!actions) return false;
    if (typeof actions.insertQuote === "function") {
      try {
        const ok = actions.insertQuote(text, summary);
        if (ok !== false) return true;
      } catch {
      }
    }
    if (typeof actions.insertText === "function") {
      const span = actions.captureInsertion?.();
      const ok = actions.insertText(text, span);
      if (ok !== false) return true;
    }
    if (typeof actions.setDraft === "function") {
      actions.setDraft(text);
      return true;
    }
    return false;
  };
  const disposeTab = ctx.sidebarRightTabs.register({
    id: "dsh-plugin-ppt-studio",
    kind: "ppt-studio",
    priority: "extension",
    multiple: true,
    keepMounted: true,
    patterns: [
      "*.pptx",
      "*.ppt",
      "*.pps",
      "*.pot",
      "*.pptm",
      "*.ppsx",
      "*.ppsm",
      "*.potx",
      "*.potm",
      "dsh-resource://ppt-studio/**"
    ],
    canOpen: (address) => {
      if (!address) return false;
      if (address.startsWith("dsh-resource://ppt-studio/") || address.startsWith("dsh-ppt://")) {
        return true;
      }
      const parsed = parseDshFileResourceAddress(address);
      return Boolean(parsed.filePath && SLIDE_EXTENSION_REGEX.test(parsed.filePath));
    },
    title: (address) => resolveTabTitle(address, effectiveBridge),
    guide: [
      {
        id: "ppt-studio-new",
        order: 50,
        title: () => "PPT Studio \u6F14\u793A\u6587\u7A3F",
        description: () => "\u65B0\u5EFA\u6216\u7F16\u8F91 16:9 \u6F14\u793A\u6587\u7A3F\uFF0C\u652F\u6301\u81EA\u7531\u6846\u9009\u7CBE\u51C6\u5F15\u7528"
      }
    ]
  });
  if (typeof disposeTab === "function") {
    disposers.push(disposeTab);
  }
  const disposePane = ctx.slots.inject(
    "sidebar.right.pane.tab",
    () => ctx.slots.register(
      { name: "sidebar.right.pane.tab", key: "dsh-plugin-ppt-studio" },
      PptSidebarTab
    )
  );
  if (typeof disposePane === "function") {
    disposers.push(disposePane);
  }
  const disposeArtifact = ctx.slots.inject(
    "conversation.chat.turnTail",
    () => ctx.slots.register(
      { name: "conversation.chat.turnTail", id: "dsh-plugin-ppt-studio-artifact" },
      TurnPptArtifactDock
    )
  );
  if (typeof disposeArtifact === "function") {
    disposers.push(disposeArtifact);
  }
  const disposeComposer = ctx.slots.inject(
    "conversation.input.dock",
    () => ctx.slots.register(
      { name: "conversation.input.dock", id: "dsh-plugin-ppt-studio-input-capture" },
      ComposerInputCapture
    )
  );
  if (typeof disposeComposer === "function") {
    disposers.push(disposeComposer);
  }
  const cleanup = () => {
    while (disposers.length > 0) {
      const fn = disposers.pop();
      fn?.();
    }
  };
  if (typeof ctx.effect === "function") {
    ctx.effect(() => cleanup, "dsh-plugin-ppt-studio: lifecycle");
  }
  return cleanup;
}
function applyMockDshClient(ctx, bus) {
  const disposeStyles = mountPluginStyles();
  const disposeTab = ctx.sidebarRightTabs.register("dsh-ppt-studio", {
    title: (tab) => tab.title || "\u6F14\u793A\u6587\u7A3F.pptx",
    match: (uri) => SLIDE_EXTENSION_REGEX.test(uri) || uri.startsWith("dsh-ppt://"),
    icon: "presentation"
  });
  const disposePane = ctx.slots.register({
    name: "sidebar.right.pane.tab",
    key: "dsh-ppt-studio",
    render: (props) => renderPptWorkspace(props, ctx, bus)
  });
  const disposeArtifact = ctx.slots.register({
    name: "conversation.message.artifact",
    key: "dsh-ppt-studio-artifact",
    match: (artifact) => SLIDE_EXTENSION_REGEX.test(artifact?.fileName || artifact?.uri || ""),
    render: (props) => renderArtifactCard(props, ctx)
  });
  const disposeComposer = ctx.slots.register({
    name: "conversation.composer.context",
    key: "dsh-ppt-studio-selection",
    render: (props) => renderSelectionChipBar(props, ctx, bus)
  });
  return () => {
    disposeTab?.();
    disposePane?.();
    disposeArtifact?.();
    disposeComposer?.();
    disposeStyles();
  };
}
function apply(ctx, options) {
  const bus = options?.selectionBus ?? defaultSelectionBus;
  if (isRealDshContext(ctx)) {
    try {
      return applyRealDshClient(ctx, bus);
    } catch (err) {
      console.error("[dsh-plugin-ppt-studio] applyRealDshClient threw:", err);
      throw err;
    }
  }
  return applyMockDshClient(ctx, bus);
}
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/align-center.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/align-left.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/align-right.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up-to-line.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/bold.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chart-column.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chart-pie.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-down.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-left.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-up.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-play.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-plus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/code-xml.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/copy.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/crosshair.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/ellipsis.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eraser.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/external-link.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/file-plus-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/folder-open.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/folder.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/history.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/italic.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layers.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layout-grid.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/list-tree.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/maximize-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/maximize.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/message-square-plus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/minimize-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/minus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/monitor-play.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/paintbrush.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/palette.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/panel-right-close.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pen-tool.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/play.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/printer.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rectangle-horizontal.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/redo-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rotate-ccw.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/save.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/share-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sliders-horizontal.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sparkles.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/square.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sticky-note.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/table-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trending-up.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/type.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/underline.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/undo-2.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/upload.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.460.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

    return module.exports;
  }
});
