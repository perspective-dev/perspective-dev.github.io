// ../../rust/perspective-js/dist/esm/wasm/registry.js
async function C(t) {
  let e2;
  t instanceof Response ? e2 = await WebAssembly.instantiateStreaming(t) : typeof t == "string" ? e2 = await WebAssembly.instantiateStreaming(fetch(t)) : t instanceof ArrayBuffer ? e2 = await WebAssembly.instantiate(t) : e2 = t;
  let n = e2.instance.exports, [r3] = WebAssembly.Module.customSections(e2.module, "psp-runtime"), [i7] = WebAssembly.Module.customSections(e2.module, "psp-len"), s = new DataView(i7).getUint32(0, true), a = n.resize(r3.byteLength);
  new Uint8Array(n.memory.buffer).set(new Uint8Array(r3), a);
  let f2 = n.compile(r3.byteLength, s);
  return new Uint8Array(n.memory.buffer).slice(f2, s + f2);
}
if (typeof WebAssembly > "u") throw new Error("WebAssembly not supported.");
async function j(t) {
  t instanceof Function && (t = await t()), t instanceof Promise && (t = await t);
  try {
    return await C(t);
  } catch {
    return console.warn("Stage 0 wasm loading failed, skipping"), new Uint8Array(t);
  }
}
var D = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 5, 3, 1, 4, 1]);
var W;
function B() {
  return W === void 0 && (W = WebAssembly.validate(D)), W;
}
function T(t, e2, n) {
  try {
    let c2 = o.__wbindgen_add_to_stack_pointer(-16), u = m(t, o.__wbindgen_export, o.__wbindgen_export2), g2 = b;
    var r3 = l(e2) ? 0 : m(e2, o.__wbindgen_export, o.__wbindgen_export2), i7 = b;
    o.migrate(c2, u, g2, r3, i7, n);
    var s = _().getInt32(c2 + 0, true), a = _().getInt32(c2 + 4, true), f2 = _().getInt32(c2 + 8, true);
    if (f2) throw k(a);
    return k(s);
  } finally {
    o.__wbindgen_add_to_stack_pointer(16);
  }
}
function $(t, e2, n) {
  try {
    let s = o.__wbindgen_add_to_stack_pointer(-16), a = m(t, o.__wbindgen_export, o.__wbindgen_export2), f2 = b;
    o.validate_config(s, a, f2, e2, l(n) ? 16777215 : n ? 1 : 0);
    var r3 = _().getInt32(s + 0, true), i7 = _().getInt32(s + 4, true);
    if (i7) throw k(r3);
  } finally {
    o.__wbindgen_add_to_stack_pointer(16);
  }
}
function z() {
  return { __proto__: null, "./perspective-migrate.wasm_bg.js": { __proto__: null, __wbg_Error_8c4e43fe74559d73: function(e2, n) {
    return Error(M(e2, n));
  }, __wbg_String_8f0eb39a4a4c2f66: function(e2, n) {
    let r3 = String(n), i7 = m(r3, o.__wbindgen_export, o.__wbindgen_export2), s = b;
    _().setInt32(e2 + 4, s, true), _().setInt32(e2 + 0, i7, true);
  }, __wbg___wbindgen_bigint_get_as_i64_8fcf4ce7f1ca72a2: function(e2, n) {
    let r3 = n, i7 = typeof r3 == "bigint" ? r3 : void 0;
    _().setBigInt64(e2 + 8, l(i7) ? BigInt(0) : i7, true), _().setInt32(e2 + 0, !l(i7), true);
  }, __wbg___wbindgen_boolean_get_bbbb1c18aa2f5e25: function(e2) {
    let n = e2, r3 = typeof n == "boolean" ? n : void 0;
    return l(r3) ? 16777215 : r3 ? 1 : 0;
  }, __wbg___wbindgen_debug_string_0bc8482c6e3508ae: function(e2, n) {
    let r3 = E(n), i7 = m(r3, o.__wbindgen_export, o.__wbindgen_export2), s = b;
    _().setInt32(e2 + 4, s, true), _().setInt32(e2 + 0, i7, true);
  }, __wbg___wbindgen_in_47fa6863be6f2f25: function(e2, n) {
    return e2 in n;
  }, __wbg___wbindgen_is_bigint_31b12575b56f32fc: function(e2) {
    return typeof e2 == "bigint";
  }, __wbg___wbindgen_is_function_0095a73b8b156f76: function(e2) {
    return typeof e2 == "function";
  }, __wbg___wbindgen_is_object_5ae8e5880f2c1fbd: function(e2) {
    let n = e2;
    return typeof n == "object" && n !== null;
  }, __wbg___wbindgen_is_string_cd444516edc5b180: function(e2) {
    return typeof e2 == "string";
  }, __wbg___wbindgen_jsval_eq_11888390b0186270: function(e2, n) {
    return e2 === n;
  }, __wbg___wbindgen_jsval_loose_eq_9dd77d8cd6671811: function(e2, n) {
    return e2 == n;
  }, __wbg___wbindgen_number_get_8ff4255516ccad3e: function(e2, n) {
    let r3 = n, i7 = typeof r3 == "number" ? r3 : void 0;
    _().setFloat64(e2 + 8, l(i7) ? 0 : i7, true), _().setInt32(e2 + 0, !l(i7), true);
  }, __wbg___wbindgen_string_get_72fb696202c56729: function(e2, n) {
    let r3 = n, i7 = typeof r3 == "string" ? r3 : void 0;
    var s = l(i7) ? 0 : m(i7, o.__wbindgen_export, o.__wbindgen_export2), a = b;
    _().setInt32(e2 + 4, a, true), _().setInt32(e2 + 0, s, true);
  }, __wbg___wbindgen_throw_be289d5034ed271b: function(e2, n) {
    throw new Error(M(e2, n));
  }, __wbg_call_389efe28435a9388: function() {
    return R(function(e2, n) {
      return e2.call(n);
    }, arguments);
  }, __wbg_done_57b39ecd9addfe81: function(e2) {
    return e2.done;
  }, __wbg_entries_58c7934c745daac7: function(e2) {
    return Object.entries(e2);
  }, __wbg_get_9b94d73e6221f75c: function(e2, n) {
    return e2[n >>> 0];
  }, __wbg_get_b3ed3ad4be2bc8ac: function() {
    return R(function(e2, n) {
      return Reflect.get(e2, n);
    }, arguments);
  }, __wbg_instanceof_ArrayBuffer_c367199e2fa2aa04: function(e2) {
    let n;
    try {
      n = e2 instanceof ArrayBuffer;
    } catch {
      n = false;
    }
    return n;
  }, __wbg_instanceof_Map_53af74335dec57f4: function(e2) {
    let n;
    try {
      n = e2 instanceof Map;
    } catch {
      n = false;
    }
    return n;
  }, __wbg_instanceof_Uint8Array_9b9075935c74707c: function(e2) {
    let n;
    try {
      n = e2 instanceof Uint8Array;
    } catch {
      n = false;
    }
    return n;
  }, __wbg_isArray_d314bb98fcf08331: function(e2) {
    return Array.isArray(e2);
  }, __wbg_isSafeInteger_bfbc7332a9768d2a: function(e2) {
    return Number.isSafeInteger(e2);
  }, __wbg_iterator_6ff6560ca1568e55: function() {
    return Symbol.iterator;
  }, __wbg_length_32ed9a279acd054c: function(e2) {
    return e2.length;
  }, __wbg_length_35a7bace40f36eac: function(e2) {
    return e2.length;
  }, __wbg_new_361308b2356cecd0: function() {
    return new Object();
  }, __wbg_new_3eb36ae241fe6f44: function() {
    return new Array();
  }, __wbg_new_dca287b076112a51: function() {
    return /* @__PURE__ */ new Map();
  }, __wbg_new_dd2b680c8bf6ae29: function(e2) {
    return new Uint8Array(e2);
  }, __wbg_next_3482f54c49e8af19: function() {
    return R(function(e2) {
      return e2.next();
    }, arguments);
  }, __wbg_next_418f80d8f5303233: function(e2) {
    return e2.next;
  }, __wbg_prototypesetcall_bdcdcc5842e4d77d: function(e2, n, r3) {
    Uint8Array.prototype.set.call(Y(e2, n), r3);
  }, __wbg_set_1eb0999cf5d27fc8: function(e2, n, r3) {
    return e2.set(n, r3);
  }, __wbg_set_3f1d0b984ed272ed: function(e2, n, r3) {
    e2[n] = r3;
  }, __wbg_set_f43e577aea94465b: function(e2, n, r3) {
    e2[n >>> 0] = r3;
  }, __wbg_value_0546255b415e96c1: function(e2) {
    return e2.value;
  }, __wbindgen_cast_0000000000000001: function(e2) {
    return e2;
  }, __wbindgen_cast_0000000000000002: function(e2) {
    return e2;
  }, __wbindgen_cast_0000000000000003: function(e2, n) {
    return M(e2, n);
  }, __wbindgen_cast_0000000000000004: function(e2) {
    return BigInt.asUintN(64, e2);
  }, __wbindgen_init_externref_table: function() {
    let e2 = o.__wbindgen_externrefs, n = e2.grow(4);
    e2.set(0, void 0), e2.set(n + 0, void 0), e2.set(n + 1, null), e2.set(n + 2, true), e2.set(n + 3, false);
  } } };
}
function L(t) {
  let e2 = o.__wbindgen_export4();
  return o.__wbindgen_externrefs.set(e2, t), e2;
}
function E(t) {
  let e2 = typeof t;
  if (e2 == "number" || e2 == "boolean" || t == null) return `${t}`;
  if (e2 == "string") return `"${t}"`;
  if (e2 == "symbol") {
    let i7 = t.description;
    return i7 == null ? "Symbol" : `Symbol(${i7})`;
  }
  if (e2 == "function") {
    let i7 = t.name;
    return typeof i7 == "string" && i7.length > 0 ? `Function(${i7})` : "Function";
  }
  if (Array.isArray(t)) {
    let i7 = t.length, s = "[";
    i7 > 0 && (s += E(t[0]));
    for (let a = 1; a < i7; a++) s += ", " + E(t[a]);
    return s += "]", s;
  }
  let n = /\[object ([^\]]+)\]/.exec(toString.call(t)), r3;
  if (n && n.length > 1) r3 = n[1];
  else return toString.call(t);
  if (r3 == "Object") try {
    return "Object(" + JSON.stringify(t) + ")";
  } catch {
    return "Object";
  }
  return t instanceof Error ? `${t.name}: ${t.message}
${t.stack}` : r3;
}
function Y(t, e2) {
  return t = t >>> 0, h().subarray(t / 1, t / 1 + e2);
}
var w = null;
function _() {
  return (w === null || w.buffer.detached === true || w.buffer.detached === void 0 && w.buffer !== o.memory.buffer) && (w = new DataView(o.memory.buffer)), w;
}
function M(t, e2) {
  return t = t >>> 0, H(t, e2);
}
var v = null;
function h() {
  return (v === null || v.byteLength === 0) && (v = new Uint8Array(o.memory.buffer)), v;
}
function R(t, e2) {
  try {
    return t.apply(this, e2);
  } catch (n) {
    let r3 = L(n);
    o.__wbindgen_export3(r3);
  }
}
function l(t) {
  return t == null;
}
function m(t, e2, n) {
  if (n === void 0) {
    let f2 = O.encode(t), c2 = e2(f2.length, 1) >>> 0;
    return h().subarray(c2, c2 + f2.length).set(f2), b = f2.length, c2;
  }
  let r3 = t.length, i7 = e2(r3, 1) >>> 0, s = h(), a = 0;
  for (; a < r3; a++) {
    let f2 = t.charCodeAt(a);
    if (f2 > 127) break;
    s[i7 + a] = f2;
  }
  if (a !== r3) {
    a !== 0 && (t = t.slice(a)), i7 = n(i7, r3, r3 = a + t.length * 3, 1) >>> 0;
    let f2 = h().subarray(i7 + a, i7 + r3), c2 = O.encodeInto(t, f2);
    a += c2.written, i7 = n(i7, r3, a, 1) >>> 0;
  }
  return b = a, i7;
}
function k(t) {
  let e2 = o.__wbindgen_externrefs.get(t);
  return o.__wbindgen_export5(t), e2;
}
var x = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
x.decode();
var q = 2146435072;
var P = 0;
function H(t, e2) {
  return P += e2, P >= q && (x = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }), x.decode(), P = e2), x.decode(h().subarray(t, t + e2));
}
var O = new TextEncoder();
var b = 0;
var J;
var o;
function X(t, e2) {
  return o = t.exports, J = e2, w = null, v = null, o.__wbindgen_start(), o;
}
async function G(t, e2) {
  if (typeof Response == "function" && t instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == "function") try {
      return await WebAssembly.instantiateStreaming(t, e2);
    } catch (i7) {
      if (t.ok && n(t.type) && t.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", i7);
      else throw i7;
    }
    let r3 = await t.arrayBuffer();
    return await WebAssembly.instantiate(r3, e2);
  } else {
    let r3 = await WebAssembly.instantiate(t, e2);
    return r3 instanceof WebAssembly.Instance ? { instance: r3, module: t } : r3;
  }
  function n(r3) {
    switch (r3) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
async function F(t) {
  if (o !== void 0) return o;
  t !== void 0 && (Object.getPrototypeOf(t) === Object.prototype ? { module_or_path: t } = t : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
  let e2 = z();
  (typeof t == "string" || typeof Request == "function" && t instanceof Request || typeof URL == "function" && t instanceof URL) && (t = fetch(t));
  let { instance: n, module: r3 } = await G(await t, e2);
  return X(n, r3);
}
async function U(t) {
  return await F({ module_or_path: t }), { migrate(e2, n, r3) {
    return T(e2, r3, n);
  }, validate(e2, n, r3) {
    $(e2, n, r3?.strict);
  } };
}
var S = "5.11.0".split(".").slice(0, 2).join(".");
var I = /* @__PURE__ */ Symbol.for("@perspective-dev/wasm");
var A = ["client", "viewer", "server", "server32", "server64", "migrate"];
var p = ["server", "server32", "server64"];
function K(t) {
  return p.includes(t);
}
function V() {
  let t = globalThis;
  return t[I] ??= /* @__PURE__ */ new Map(), t[I];
}
function d() {
  let t = V(), e2 = t.get(S);
  return e2 === void 0 && (e2 = { versions: /* @__PURE__ */ new Set(), sources: {}, consumed: /* @__PURE__ */ new Set() }, t.set(S, e2)), e2.versions.has("5.11.0") || (e2.versions.size > 0 && console.warn(`Perspective 5.11.0 is sharing a page with Perspective ${[...e2.versions].join(", ")}; releases of one major.minor are compatible, but every Perspective package on a page should be the same version.`), e2.versions.add("5.11.0")), e2;
}
function ee() {
  let t = [...V()].filter(([e2]) => e2 !== S).flatMap(([e2, n]) => n.versions ? [...n.versions] : [e2]);
  if (t.length > 0) throw new Error(`Perspective 5.11.0 cannot share a page with Perspective ${t.join(", ")}`);
}
async function y({ source: t, disable_stage_0: e2 }) {
  let n = typeof t == "function" ? await t() : await t;
  if (n instanceof WebAssembly.Module) return n;
  if (n instanceof Uint8Array && (n = n.slice().buffer), typeof Response < "u" && n instanceof Response) {
    if (!n.ok) throw new Error(`Failed to fetch perspective wasm (HTTP ${n.status} "${n.url}")`);
    if (e2) return await n.arrayBuffer();
  }
  return e2 ? n : (await j(n)).buffer;
}
async function te(t) {
  if (t.server !== void 0) return await y(t.server);
  let { server32: e2, server64: n } = t;
  if (n !== void 0 && (e2 === void 0 || B())) try {
    return await y(n);
  } catch (r3) {
    if (e2 === void 0) throw r3;
    console.warn("Memory64 perspective server wasm failed to load, falling back to wasm32", r3);
  }
  return await y(e2);
}
function ne(t) {
  t.consumed.add("viewer"), t.viewer = y(t.sources.viewer).then(t.viewer_provider), t.client === void 0 && (t.client = t.viewer, t.client_origin = "viewer", t.viewer.then((e2) => {
    t.client_runtime = e2;
  }, () => {
  }));
}
function N(t, e2 = {}, n = "user") {
  n !== "default" && ee();
  let r3 = d(), i7 = Object.keys(t).filter((c2) => !A.includes(c2));
  if (i7.length > 0) throw new Error(`Unknown perspective wasm key(s) ${i7.join(", ")}; expected ${A.join(", ")}`);
  let s = A.filter((c2) => t[c2] !== void 0);
  if (n === "default") {
    let c2 = p.some((u) => r3.sources[u] !== void 0);
    s = s.filter((u) => r3.sources[u] === void 0 && !r3.consumed.has(u) && !(c2 && K(u)));
  } else {
    if (s.length === 0) throw new Error(`init() requires at least one of ${A.join(", ")}`);
    let c2 = [];
    for (let u of s) if (r3.consumed.has(u)) {
      if (n === "user" && r3.sources[u] !== void 0) {
        c2.push(u);
        continue;
      }
      throw new Error(`${u} wasm is already initialized`);
    }
    if (c2.length > 0) {
      s = s.filter((g2) => !c2.includes(g2)), r3.warned_duplicates ??= /* @__PURE__ */ new Set();
      let u = c2.filter((g2) => !r3.warned_duplicates.has(g2));
      if (u.length > 0) {
        for (let g2 of u) r3.warned_duplicates.add(g2);
        console.warn(`${u.join(", ")} wasm is already initialized; keeping the existing runtime (Perspective was loaded more than once on this page).`);
      }
    }
    if (s.some(K)) for (let u of p) (n === "replace_server" || r3.sources[u]?.is_default) && delete r3.sources[u];
  }
  if (s.includes("viewer")) {
    if (r3.client !== void 0) throw new Error("viewer wasm must be registered before any Client is created from client wasm");
    if (r3.viewer_provider === void 0) throw new Error("viewer wasm was registered, but @perspective-dev/viewer is not loaded");
  }
  let a = p.filter((c2) => s.includes(c2) || r3.sources[c2] !== void 0);
  if (a.includes("server") && a.length > 1) throw new Error("`server` cannot be combined with `server32` or `server64`");
  let f2 = !!e2.disable_stage_0;
  for (let c2 of s) r3.sources[c2] = { source: t[c2], disable_stage_0: f2, is_default: n === "default" };
  s.includes("viewer") && ne(r3);
}
async function _e(t, e2 = {}) {
  N(t, e2), t.viewer !== void 0 && await d().viewer;
}
function le(t) {
  let e2 = d();
  e2.client_provider ??= t;
}
function be(t) {
  let e2 = d();
  e2.viewer_provider ??= t;
}
function ge(t) {
  let e2 = d();
  if (e2.client !== void 0) throw new Error("client wasm is already initialized");
  e2.consumed.add("client"), e2.client_origin = "glue", e2.client_runtime = { glue: t }, e2.client = Promise.resolve(e2.client_runtime);
}
function we() {
  let t = d();
  if (t.client === void 0) {
    let e2 = t.sources.client;
    if (e2 === void 0) return Promise.reject(new Error("Missing perspective-js.wasm: register `client` or `viewer` with init()"));
    if (t.client_provider === void 0) return Promise.reject(new Error("client wasm was registered, but @perspective-dev/client is not loaded"));
    t.consumed.add("client"), t.client_origin = "client", t.client = y(e2).then(t.client_provider), t.client.then((n) => {
      t.client_runtime = n;
    }, () => {
    });
  }
  return t.client;
}
function ye() {
  let t = d();
  if (t.server === void 0) {
    if (!p.some((e2) => t.sources[e2] !== void 0)) return Promise.reject(new Error("Missing perspective-server.wasm: register `server` (or `server32` / `server64`) with init()"));
    for (let e2 of p) t.consumed.add(e2);
    t.server = te(t.sources);
  }
  return t.server.then((e2) => e2 instanceof WebAssembly.Module ? e2 : e2.slice(0));
}
function re() {
  let t = d();
  if (t.migrate_binary === void 0) {
    let e2 = t.sources.migrate;
    if (e2 === void 0) return Promise.reject(new Error("Missing perspective-migrate.wasm: register `migrate` with init()"));
    t.consumed.add("migrate"), t.migrate_binary = y(e2);
  }
  return t.migrate_binary;
}
function ve() {
  let t = d();
  if (t.validator === void 0) {
    let e2 = re().then(U);
    e2.catch(() => {
      t.validator === e2 && (t.validator = void 0);
    }), t.validator = e2;
  }
  return t.validator;
}

// ../../rust/perspective-js/dist/esm/perspective.js
var he = Object.defineProperty;
var xe = (i7, e2) => {
  for (var t in e2) he(i7, t, { get: e2[t], enumerable: true });
};
function ne2(i7, e2, t) {
  let n;
  async function _3(a, s) {
    if (s.data.cmd === "init") try {
      n = new i7.VirtualServer(e2, t), s.data.id !== void 0 ? a.postMessage({ id: s.data.id }) : a.postMessage(null);
    } catch (u) {
      throw console.error("Error initializing worker:", u), u;
    }
    else try {
      let u = new Uint8Array(s.data), p2 = (await n.handleRequest(u)).slice().buffer;
      a.postMessage(p2, { transfer: [p2] });
    } catch (u) {
      throw console.error("Error handling request in worker:", u), u;
    }
  }
  let o2 = new MessageChannel();
  return o2.port1.onmessage = (a) => {
    _3(o2.port1, a);
  }, o2.port2;
}
var X2 = {};
xe(X2, { Client: () => O2, GenericSQLVirtualServerModel: () => S2, ProxySession: () => E2, Table: () => U2, View: () => A2, VirtualDataSlice: () => k2, VirtualServer: () => W2, default: () => Y2, init: () => Q, initSync: () => $e });
function _e2(i7, e2) {
  let t = new Array(e2.length), n = 0;
  for (let _3 = 0; _3 < e2.length; _3++) t[_3] = i7.substring(n, e2[_3]), n = e2[_3];
  return t;
}
var O2 = class i {
  static __wrap(e2) {
    e2 = e2 >>> 0;
    let t = Object.create(i.prototype);
    return t.__wbg_ptr = e2, V2.register(t, t.__wbg_ptr, t), t;
  }
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, V2.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_client_free(e2, 0);
  }
  __getClassname() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.client___getClassname(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = w2(e2, t);
      return e2 !== 0 && r.__wbindgen_export6(e2, t, 1), n;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  __unsafe_open_view(e2) {
    let t = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), n = f, _3 = r.client___unsafe_open_view(this.__wbg_ptr, t, n);
    return A2.__wrap(_3);
  }
  get_hosted_table_metadata() {
    return r.client_get_hosted_table_metadata(this.__wbg_ptr);
  }
  get_hosted_table_names() {
    return r.client_get_hosted_table_names(this.__wbg_ptr);
  }
  get_metadata() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.client_get_metadata(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = c().getInt32(_3 + 8, true);
      if (n) throw m2(t);
      return m2(e2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  get_name() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.client_get_name(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = w2(e2, t);
      return e2 !== 0 && r.__wbindgen_export6(e2, t, 1), n;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  get_server_metadata() {
    return r.client_get_server_metadata(this.__wbg_ptr);
  }
  get_server_name() {
    return r.client_get_server_name(this.__wbg_ptr);
  }
  handle_error(e2, t) {
    let n = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), _3 = f;
    return r.client_handle_error(this.__wbg_ptr, n, _3, d2(t) ? 0 : y2(t));
  }
  handle_response(e2) {
    return r.client_handle_response(this.__wbg_ptr, e2);
  }
  join(e2, t, n, _3) {
    let o2 = b2(n, r.__wbindgen_export, r.__wbindgen_export2), a = f;
    return r.client_join(this.__wbg_ptr, e2, t, o2, a, d2(_3) ? 0 : y2(_3));
  }
  constructor(e2, t, n) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16);
      r.client_new(s, e2, d2(t) ? 0 : y2(t), d2(n) ? 0 : y2(n));
      var _3 = c().getInt32(s + 0, true), o2 = c().getInt32(s + 4, true), a = c().getInt32(s + 8, true);
      if (a) throw m2(o2);
      return this.__wbg_ptr = _3 >>> 0, V2.register(this, this.__wbg_ptr, this), this;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  new_proxy_session(e2) {
    let t = r.client_new_proxy_session(this.__wbg_ptr, e2);
    return E2.__wrap(t);
  }
  on_error(e2) {
    return r.client_on_error(this.__wbg_ptr, e2);
  }
  on_hosted_tables_update(e2, t) {
    return r.client_on_hosted_tables_update(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  open_table(e2) {
    let t = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), n = f;
    return r.client_open_table(this.__wbg_ptr, t, n);
  }
  remove_hosted_tables_update(e2) {
    return r.client_remove_hosted_tables_update(this.__wbg_ptr, e2);
  }
  system_info() {
    return r.client_system_info(this.__wbg_ptr);
  }
  table(e2, t) {
    return r.client_table(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  terminate() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.client_terminate(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = c().getInt32(_3 + 8, true);
      if (n) throw m2(t);
      return m2(e2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
Symbol.dispose && (O2.prototype[Symbol.dispose] = O2.prototype.free);
var S2 = class {
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ie.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_genericsqlvirtualservermodel_free(e2, 0);
  }
  expressionDescribe(e2, t) {
    try {
      let u = r.__wbindgen_add_to_stack_pointer(-16), l2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), p2 = f, g2 = b2(t, r.__wbindgen_export, r.__wbindgen_export2), v4 = f;
      r.genericsqlvirtualservermodel_expressionDescribe(u, this.__wbg_ptr, l2, p2, g2, v4);
      var n = c().getInt32(u + 0, true), _3 = c().getInt32(u + 4, true), o2 = c().getInt32(u + 8, true), a = c().getInt32(u + 12, true);
      if (a) throw m2(o2);
      var s = w2(n, _3);
      return n !== 0 && r.__wbindgen_export6(n, _3, 1), s;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  expressionsDescribe(e2, t) {
    try {
      let u = r.__wbindgen_add_to_stack_pointer(-16), l2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), p2 = f;
      r.genericsqlvirtualservermodel_expressionsDescribe(u, this.__wbg_ptr, l2, p2, t);
      var n = c().getInt32(u + 0, true), _3 = c().getInt32(u + 4, true), o2 = c().getInt32(u + 8, true), a = c().getInt32(u + 12, true);
      if (a) throw m2(o2);
      var s = w2(n, _3);
      return n !== 0 && r.__wbindgen_export6(n, _3, 1), s;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  getHostedTables() {
    try {
      let a = r.__wbindgen_add_to_stack_pointer(-16);
      r.genericsqlvirtualservermodel_getHostedTables(a, this.__wbg_ptr);
      var e2 = c().getInt32(a + 0, true), t = c().getInt32(a + 4, true), n = c().getInt32(a + 8, true), _3 = c().getInt32(a + 12, true);
      if (_3) throw m2(n);
      var o2 = w2(e2, t);
      return e2 !== 0 && r.__wbindgen_export6(e2, t, 1), o2;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  constructor(e2) {
    try {
      let o2 = r.__wbindgen_add_to_stack_pointer(-16);
      r.genericsqlvirtualservermodel_new(o2, d2(e2) ? 0 : y2(e2));
      var t = c().getInt32(o2 + 0, true), n = c().getInt32(o2 + 4, true), _3 = c().getInt32(o2 + 8, true);
      if (_3) throw m2(n);
      return this.__wbg_ptr = t >>> 0, ie.register(this, this.__wbg_ptr, this), this;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  quoteEntity(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_quoteEntity(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  tableDescribe(e2, t, n, _3) {
    try {
      let p2 = r.__wbindgen_add_to_stack_pointer(-16), g2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), v4 = f;
      r.genericsqlvirtualservermodel_tableDescribe(p2, this.__wbg_ptr, g2, v4, t, n, d2(_3) ? 16777215 : _3 ? 1 : 0);
      var o2 = c().getInt32(p2 + 0, true), a = c().getInt32(p2 + 4, true), s = c().getInt32(p2 + 8, true), u = c().getInt32(p2 + 12, true);
      if (u) throw m2(s);
      var l2 = w2(o2, a);
      return o2 !== 0 && r.__wbindgen_export6(o2, a, 1), l2;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  tableMakeView(e2, t, n, _3, o2) {
    try {
      let g2 = r.__wbindgen_add_to_stack_pointer(-16), v4 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), h3 = f, I3 = b2(t, r.__wbindgen_export, r.__wbindgen_export2), H4 = f;
      r.genericsqlvirtualservermodel_tableMakeView(g2, this.__wbg_ptr, v4, h3, I3, H4, n, _3, d2(o2) ? 16777215 : o2 ? 1 : 0);
      var a = c().getInt32(g2 + 0, true), s = c().getInt32(g2 + 4, true), u = c().getInt32(g2 + 8, true), l2 = c().getInt32(g2 + 12, true);
      if (l2) throw m2(u);
      var p2 = w2(a, s);
      return a !== 0 && r.__wbindgen_export6(a, s, 1), p2;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  tablePath(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = De(e2, r.__wbindgen_export), l2 = f;
      r.genericsqlvirtualservermodel_tablePath(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  tableSchema(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_tableSchema(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  tableSize(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_tableSize(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewCollapse(e2, t, n) {
    try {
      let l2 = r.__wbindgen_add_to_stack_pointer(-16), p2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), g2 = f;
      r.genericsqlvirtualservermodel_viewCollapse(l2, this.__wbg_ptr, p2, g2, t, n);
      var _3 = c().getInt32(l2 + 0, true), o2 = c().getInt32(l2 + 4, true), a = c().getInt32(l2 + 8, true), s = c().getInt32(l2 + 12, true);
      if (s) throw m2(a);
      var u = w2(_3, o2);
      return _3 !== 0 && r.__wbindgen_export6(_3, o2, 1), u;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewColumnSize(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_viewColumnSize(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewDelete(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_viewDelete(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewExpand(e2, t, n) {
    try {
      let l2 = r.__wbindgen_add_to_stack_pointer(-16), p2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), g2 = f;
      r.genericsqlvirtualservermodel_viewExpand(l2, this.__wbg_ptr, p2, g2, t, n);
      var _3 = c().getInt32(l2 + 0, true), o2 = c().getInt32(l2 + 4, true), a = c().getInt32(l2 + 8, true), s = c().getInt32(l2 + 12, true);
      if (s) throw m2(a);
      var u = w2(_3, o2);
      return _3 !== 0 && r.__wbindgen_export6(_3, o2, 1), u;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewGetData(e2, t, n, _3) {
    try {
      let p2 = r.__wbindgen_add_to_stack_pointer(-16), g2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), v4 = f;
      r.genericsqlvirtualservermodel_viewGetData(p2, this.__wbg_ptr, g2, v4, t, n, _3);
      var o2 = c().getInt32(p2 + 0, true), a = c().getInt32(p2 + 4, true), s = c().getInt32(p2 + 8, true), u = c().getInt32(p2 + 12, true);
      if (u) throw m2(s);
      var l2 = w2(o2, a);
      return o2 !== 0 && r.__wbindgen_export6(o2, a, 1), l2;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewGetMinMax(e2, t, n) {
    try {
      let l2 = r.__wbindgen_add_to_stack_pointer(-16), p2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), g2 = f, v4 = b2(t, r.__wbindgen_export, r.__wbindgen_export2), h3 = f;
      r.genericsqlvirtualservermodel_viewGetMinMax(l2, this.__wbg_ptr, p2, g2, v4, h3, n);
      var _3 = c().getInt32(l2 + 0, true), o2 = c().getInt32(l2 + 4, true), a = c().getInt32(l2 + 8, true), s = c().getInt32(l2 + 12, true);
      if (s) throw m2(a);
      var u = w2(_3, o2);
      return _3 !== 0 && r.__wbindgen_export6(_3, o2, 1), u;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewMakeTable(e2, t, n, _3, o2) {
    try {
      let g2 = r.__wbindgen_add_to_stack_pointer(-16), v4 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), h3 = f, I3 = b2(t, r.__wbindgen_export, r.__wbindgen_export2), H4 = f;
      r.genericsqlvirtualservermodel_viewMakeTable(g2, this.__wbg_ptr, v4, h3, I3, H4, n, _3, o2);
      var a = c().getInt32(g2 + 0, true), s = c().getInt32(g2 + 4, true), u = c().getInt32(g2 + 8, true), l2 = c().getInt32(g2 + 12, true);
      if (l2) throw m2(u);
      var p2 = w2(a, s);
      return a !== 0 && r.__wbindgen_export6(a, s, 1), p2;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewSchema(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_viewSchema(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewSetDepth(e2, t, n) {
    try {
      let l2 = r.__wbindgen_add_to_stack_pointer(-16), p2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), g2 = f;
      r.genericsqlvirtualservermodel_viewSetDepth(l2, this.__wbg_ptr, p2, g2, t, n);
      var _3 = c().getInt32(l2 + 0, true), o2 = c().getInt32(l2 + 4, true), a = c().getInt32(l2 + 8, true), s = c().getInt32(l2 + 12, true);
      if (s) throw m2(a);
      var u = w2(_3, o2);
      return _3 !== 0 && r.__wbindgen_export6(_3, o2, 1), u;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  viewSize(e2) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.genericsqlvirtualservermodel_viewSize(s, this.__wbg_ptr, u, l2);
      var t = c().getInt32(s + 0, true), n = c().getInt32(s + 4, true), _3 = c().getInt32(s + 8, true), o2 = c().getInt32(s + 12, true);
      if (o2) throw m2(_3);
      var a = w2(t, n);
      return t !== 0 && r.__wbindgen_export6(t, n, 1), a;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
Symbol.dispose && (S2.prototype[Symbol.dispose] = S2.prototype.free);
var E2 = class i2 {
  static __wrap(e2) {
    e2 = e2 >>> 0;
    let t = Object.create(i2.prototype);
    return t.__wbg_ptr = e2, $2.register(t, t.__wbg_ptr, t), t;
  }
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, $2.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_proxysession_free(e2, 0);
  }
  close() {
    let e2 = this.__destroy_into_raw();
    return r.proxysession_close(e2);
  }
  handle_request(e2) {
    return r.proxysession_handle_request(this.__wbg_ptr, e2);
  }
  constructor(e2, t) {
    Me(e2, O2);
    let n = r.proxysession_new(e2.__wbg_ptr, t);
    return this.__wbg_ptr = n >>> 0, $2.register(this, this.__wbg_ptr, this), this;
  }
};
Symbol.dispose && (E2.prototype[Symbol.dispose] = E2.prototype.free);
var U2 = class i3 {
  static __wrap(e2) {
    e2 = e2 >>> 0;
    let t = Object.create(i3.prototype);
    return t.__wbg_ptr = e2, se.register(t, t.__wbg_ptr, t), t;
  }
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, se.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_table_free(e2, 0);
  }
  __getClassname() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.table___getClassname(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = w2(e2, t);
      return e2 !== 0 && r.__wbindgen_export6(e2, t, 1), n;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  clear() {
    return r.table_clear(this.__wbg_ptr);
  }
  columns() {
    return r.table_columns(this.__wbg_ptr);
  }
  delete(e2) {
    let t = this.__destroy_into_raw();
    return r.table_delete(t, d2(e2) ? 0 : y2(e2));
  }
  describe(e2) {
    return r.table_describe(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  get_client() {
    return r.table_get_client(this.__wbg_ptr);
  }
  get_features() {
    return r.table_get_features(this.__wbg_ptr);
  }
  get_index() {
    return r.table_get_index(this.__wbg_ptr);
  }
  get_limit() {
    return r.table_get_limit(this.__wbg_ptr);
  }
  get_name() {
    return r.table_get_name(this.__wbg_ptr);
  }
  make_port() {
    return r.table_make_port(this.__wbg_ptr);
  }
  metadata() {
    return r.table_metadata(this.__wbg_ptr);
  }
  on_delete(e2) {
    return r.table_on_delete(this.__wbg_ptr, e2);
  }
  remove(e2, t) {
    return r.table_remove(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  remove_delete(e2) {
    return r.table_remove_delete(this.__wbg_ptr, e2);
  }
  replace(e2, t) {
    return r.table_replace(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  schema() {
    return r.table_schema(this.__wbg_ptr);
  }
  size() {
    return r.table_size(this.__wbg_ptr);
  }
  update(e2, t) {
    return r.table_update(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  validate_expressions(e2) {
    return r.table_validate_expressions(this.__wbg_ptr, e2);
  }
  view(e2) {
    return r.table_view(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
};
Symbol.dispose && (U2.prototype[Symbol.dispose] = U2.prototype.free);
var A2 = class i4 {
  static __wrap(e2) {
    e2 = e2 >>> 0;
    let t = Object.create(i4.prototype);
    return t.__wbg_ptr = e2, oe.register(t, t.__wbg_ptr, t), t;
  }
  static __unwrap(e2) {
    return e2 instanceof i4 ? e2.__destroy_into_raw() : 0;
  }
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, oe.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_view_free(e2, 0);
  }
  __get_model() {
    let e2 = r.view___get_model(this.__wbg_ptr);
    return i4.__wrap(e2);
  }
  __unsafe_get_name() {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.view___unsafe_get_name(_3, this.__wbg_ptr);
      var e2 = c().getInt32(_3 + 0, true), t = c().getInt32(_3 + 4, true), n = w2(e2, t);
      return e2 !== 0 && r.__wbindgen_export6(e2, t, 1), n;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  collapse(e2) {
    return r.view_collapse(this.__wbg_ptr, e2);
  }
  column_paths(e2) {
    return r.view_column_paths(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  delete() {
    let e2 = this.__destroy_into_raw();
    return r.view_delete(e2);
  }
  dimensions() {
    return r.view_dimensions(this.__wbg_ptr);
  }
  expand(e2) {
    return r.view_expand(this.__wbg_ptr, e2);
  }
  expression_schema() {
    return r.view_expression_schema(this.__wbg_ptr);
  }
  get_config() {
    return r.view_get_config(this.__wbg_ptr);
  }
  get_min_max(e2) {
    let t = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), n = f;
    return r.view_get_min_max(this.__wbg_ptr, t, n);
  }
  num_columns() {
    return r.view_num_columns(this.__wbg_ptr);
  }
  num_rows() {
    return r.view_num_rows(this.__wbg_ptr);
  }
  on_delete(e2) {
    return r.view_on_delete(this.__wbg_ptr, e2);
  }
  on_remove(e2) {
    return r.view_on_remove(this.__wbg_ptr, e2);
  }
  on_update(e2, t) {
    return r.view_on_update(this.__wbg_ptr, e2, d2(t) ? 0 : y2(t));
  }
  remove_delete(e2) {
    return r.view_remove_delete(this.__wbg_ptr, e2);
  }
  remove_remove(e2) {
    return r.view_remove_remove(this.__wbg_ptr, e2);
  }
  remove_update(e2) {
    return r.view_remove_update(this.__wbg_ptr, e2);
  }
  schema() {
    return r.view_schema(this.__wbg_ptr);
  }
  set_depth(e2) {
    return r.view_set_depth(this.__wbg_ptr, e2);
  }
  to_arrow(e2) {
    return r.view_to_arrow(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_columns(e2) {
    return r.view_to_columns(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_columns_string(e2) {
    return r.view_to_columns_string(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_csv(e2) {
    return r.view_to_csv(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_json(e2) {
    return r.view_to_json(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_json_string(e2) {
    return r.view_to_json_string(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  to_ndjson(e2) {
    return r.view_to_ndjson(this.__wbg_ptr, d2(e2) ? 0 : y2(e2));
  }
  with_typed_arrays(e2, t) {
    return r.view_with_typed_arrays(this.__wbg_ptr, d2(e2) ? 0 : y2(e2), t);
  }
};
Symbol.dispose && (A2.prototype[Symbol.dispose] = A2.prototype.free);
var k2 = class i5 {
  static __wrap(e2) {
    e2 = e2 >>> 0;
    let t = Object.create(i5.prototype);
    return t.__wbg_ptr = e2, G2.register(t, t.__wbg_ptr, t), t;
  }
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, G2.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_virtualdataslice_free(e2, 0);
  }
  fromArrowIpc(e2) {
    try {
      let _3 = r.__wbindgen_add_to_stack_pointer(-16);
      r.virtualdataslice_fromArrowIpc(_3, this.__wbg_ptr, e2);
      var t = c().getInt32(_3 + 0, true), n = c().getInt32(_3 + 4, true);
      if (n) throw m2(t);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  constructor(e2) {
    let t = r.virtualdataslice_new(e2);
    return this.__wbg_ptr = t >>> 0, G2.register(this, this.__wbg_ptr, this), this;
  }
  setBooleanCol(e2, t, n, _3) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.virtualdataslice_setBooleanCol(s, this.__wbg_ptr, u, l2, t, n, d2(_3) ? 4294967297 : _3 >>> 0);
      var o2 = c().getInt32(s + 0, true), a = c().getInt32(s + 4, true);
      if (a) throw m2(o2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  setCol(e2, t, n, _3, o2) {
    try {
      let u = r.__wbindgen_add_to_stack_pointer(-16), l2 = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), p2 = f, g2 = b2(t, r.__wbindgen_export, r.__wbindgen_export2), v4 = f;
      r.virtualdataslice_setCol(u, this.__wbg_ptr, l2, p2, g2, v4, n, _3, d2(o2) ? 4294967297 : o2 >>> 0);
      var a = c().getInt32(u + 0, true), s = c().getInt32(u + 4, true);
      if (s) throw m2(a);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  setDatetimeCol(e2, t, n, _3) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.virtualdataslice_setDatetimeCol(s, this.__wbg_ptr, u, l2, t, n, d2(_3) ? 4294967297 : _3 >>> 0);
      var o2 = c().getInt32(s + 0, true), a = c().getInt32(s + 4, true);
      if (a) throw m2(o2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  setFloatCol(e2, t, n, _3) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.virtualdataslice_setFloatCol(s, this.__wbg_ptr, u, l2, t, n, d2(_3) ? 4294967297 : _3 >>> 0);
      var o2 = c().getInt32(s + 0, true), a = c().getInt32(s + 4, true);
      if (a) throw m2(o2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  setIntegerCol(e2, t, n, _3) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.virtualdataslice_setIntegerCol(s, this.__wbg_ptr, u, l2, t, n, d2(_3) ? 4294967297 : _3 >>> 0);
      var o2 = c().getInt32(s + 0, true), a = c().getInt32(s + 4, true);
      if (a) throw m2(o2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
  setStringCol(e2, t, n, _3) {
    try {
      let s = r.__wbindgen_add_to_stack_pointer(-16), u = b2(e2, r.__wbindgen_export, r.__wbindgen_export2), l2 = f;
      r.virtualdataslice_setStringCol(s, this.__wbg_ptr, u, l2, t, n, d2(_3) ? 4294967297 : _3 >>> 0);
      var o2 = c().getInt32(s + 0, true), a = c().getInt32(s + 4, true);
      if (a) throw m2(o2);
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
Symbol.dispose && (k2.prototype[Symbol.dispose] = k2.prototype.free);
var W2 = class {
  __destroy_into_raw() {
    let e2 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ae.unregister(this), e2;
  }
  free() {
    let e2 = this.__destroy_into_raw();
    r.__wbg_virtualserver_free(e2, 0);
  }
  handleRequest(e2) {
    let t = Ne(e2, r.__wbindgen_export), n = f;
    return r.virtualserver_handleRequest(this.__wbg_ptr, t, n);
  }
  constructor(e2, t) {
    try {
      let a = r.__wbindgen_add_to_stack_pointer(-16);
      r.virtualserver_new(a, e2, d2(t) ? 0 : y2(t));
      var n = c().getInt32(a + 0, true), _3 = c().getInt32(a + 4, true), o2 = c().getInt32(a + 8, true);
      if (o2) throw m2(_3);
      return this.__wbg_ptr = n >>> 0, ae.register(this, this.__wbg_ptr, this), this;
    } finally {
      r.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
Symbol.dispose && (W2.prototype[Symbol.dispose] = W2.prototype.free);
function Q() {
  r.init();
}
function de() {
  return { __proto__: null, "./perspective-js.wasm_bg.js": { __proto__: null, __wbg_Error_8c4e43fe74559d73: function(e2, t) {
    var n = w2(e2, t);
    return Error(n);
  }, __wbg_Number_04624de7d0e8332d: function(e2) {
    return Number(e2);
  }, __wbg_String_8f0eb39a4a4c2f66: function(e2, t) {
    let n = String(t), _3 = b2(n, r.__wbindgen_export, r.__wbindgen_export2), o2 = f;
    c().setInt32(e2 + 4, o2, true), c().setInt32(e2 + 0, _3, true);
  }, __wbg___wbindgen_bigint_get_as_i64_8fcf4ce7f1ca72a2: function(e2, t) {
    let n = t, _3 = typeof n == "bigint" ? n : void 0;
    c().setBigInt64(e2 + 8, d2(_3) ? BigInt(0) : _3, true), c().setInt32(e2 + 0, !d2(_3), true);
  }, __wbg___wbindgen_boolean_get_bbbb1c18aa2f5e25: function(e2) {
    let t = e2, n = typeof t == "boolean" ? t : void 0;
    return d2(n) ? 16777215 : n ? 1 : 0;
  }, __wbg___wbindgen_debug_string_0bc8482c6e3508ae: function(e2, t) {
    let n = K2(t), _3 = b2(n, r.__wbindgen_export, r.__wbindgen_export2), o2 = f;
    c().setInt32(e2 + 4, o2, true), c().setInt32(e2 + 0, _3, true);
  }, __wbg___wbindgen_in_47fa6863be6f2f25: function(e2, t) {
    return e2 in t;
  }, __wbg___wbindgen_is_bigint_31b12575b56f32fc: function(e2) {
    return typeof e2 == "bigint";
  }, __wbg___wbindgen_is_function_0095a73b8b156f76: function(e2) {
    return typeof e2 == "function";
  }, __wbg___wbindgen_is_null_ac34f5003991759a: function(e2) {
    return e2 === null;
  }, __wbg___wbindgen_is_object_5ae8e5880f2c1fbd: function(e2) {
    let t = e2;
    return typeof t == "object" && t !== null;
  }, __wbg___wbindgen_is_string_cd444516edc5b180: function(e2) {
    return typeof e2 == "string";
  }, __wbg___wbindgen_is_undefined_9e4d92534c42d778: function(e2) {
    return e2 === void 0;
  }, __wbg___wbindgen_jsval_eq_11888390b0186270: function(e2, t) {
    return e2 === t;
  }, __wbg___wbindgen_jsval_loose_eq_9dd77d8cd6671811: function(e2, t) {
    return e2 == t;
  }, __wbg___wbindgen_memory_bd1fbcf21fbef3c8: function() {
    return r.memory;
  }, __wbg___wbindgen_number_get_8ff4255516ccad3e: function(e2, t) {
    let n = t, _3 = typeof n == "number" ? n : void 0;
    c().setFloat64(e2 + 8, d2(_3) ? 0 : _3, true), c().setInt32(e2 + 0, !d2(_3), true);
  }, __wbg___wbindgen_string_get_72fb696202c56729: function(e2, t) {
    let n = t, _3 = typeof n == "string" ? n : void 0;
    var o2 = d2(_3) ? 0 : b2(_3, r.__wbindgen_export, r.__wbindgen_export2), a = f;
    c().setInt32(e2 + 4, a, true), c().setInt32(e2 + 0, o2, true);
  }, __wbg___wbindgen_throw_be289d5034ed271b: function(e2, t) {
    var n = w2(e2, t);
    throw new Error(n);
  }, __wbg__wbg_cb_unref_d9b87ff7982e3b21: function(e2) {
    e2._wbg_cb_unref();
  }, __wbg_apply_ada2ee1a60ac7b3c: function() {
    return x2(function(e2, t, n) {
      return e2.apply(t, n);
    }, arguments);
  }, __wbg_at_dfc235641cc0e40c: function(e2, t) {
    return e2.at(t);
  }, __wbg_buffer_26d0910f3a5bc899: function(e2) {
    return e2.buffer;
  }, __wbg_buffer_54972255a1e77b44: function(e2) {
    return e2.buffer;
  }, __wbg_byte_length_bbeba7a3ef545cb2: function(e2) {
    return e2.byteLength;
  }, __wbg_call_389efe28435a9388: function() {
    return x2(function(e2, t) {
      return e2.call(t);
    }, arguments);
  }, __wbg_call_41bedb84c3e5c0c9: function() {
    return x2(function(e2, t, n, _3, o2, a) {
      return e2.call(t, n, _3, o2, a);
    }, arguments);
  }, __wbg_call_4708e0c13bdc8e95: function() {
    return x2(function(e2, t, n) {
      return e2.call(t, n);
    }, arguments);
  }, __wbg_call_812d25f1510c13c8: function() {
    return x2(function(e2, t, n, _3) {
      return e2.call(t, n, _3);
    }, arguments);
  }, __wbg_client_new: function(e2) {
    return O2.__wrap(e2);
  }, __wbg_debug_46a93995fc6f8820: function(e2, t, n, _3) {
    console.debug(e2, t, n, _3);
  }, __wbg_debug_a4099fa12db6cd61: function(e2) {
    console.debug(e2);
  }, __wbg_done_57b39ecd9addfe81: function(e2) {
    return e2.done;
  }, __wbg_entries_58c7934c745daac7: function(e2) {
    return Object.entries(e2);
  }, __wbg_error_794d0ffc9d00d5c3: function(e2, t, n, _3) {
    console.error(e2, t, n, _3);
  }, __wbg_error_9a7fe3f932034cde: function(e2) {
    console.error(e2);
  }, __wbg_error_f852e41c69b0bd84: function(e2, t) {
    console.error(e2, t);
  }, __wbg_from_bddd64e7d5ff6941: function(e2) {
    return Array.from(e2);
  }, __wbg_getEntriesByName_02488cff0bc7581c: function(e2, t, n, _3, o2) {
    var a = w2(t, n), s = w2(_3, o2);
    return e2.getEntriesByName(a, s);
  }, __wbg_getRandomValues_1c61fac11405ffdc: function() {
    return x2(function(e2, t) {
      globalThis.crypto.getRandomValues(P2(e2, t));
    }, arguments);
  }, __wbg_getTime_1e3cd1391c5c3995: function(e2) {
    return e2.getTime();
  }, __wbg_get_76e04509d1922a04: function(e2, t, n) {
    var _3 = w2(t, n);
    let o2 = e2[_3];
    return d2(o2) ? 0 : y2(o2);
  }, __wbg_get_9b94d73e6221f75c: function(e2, t) {
    return e2[t >>> 0];
  }, __wbg_get_b3ed3ad4be2bc8ac: function() {
    return x2(function(e2, t) {
      return Reflect.get(e2, t);
    }, arguments);
  }, __wbg_get_with_ref_key_1dc361bd10053bfe: function(e2, t) {
    return e2[t];
  }, __wbg_has_d4e53238966c12b6: function() {
    return x2(function(e2, t) {
      return Reflect.has(e2, t);
    }, arguments);
  }, __wbg_info_148d043840582012: function(e2) {
    console.info(e2);
  }, __wbg_info_9e602cf10c5c690b: function(e2, t, n, _3) {
    console.info(e2, t, n, _3);
  }, __wbg_instanceof_ArrayBuffer_c367199e2fa2aa04: function(e2) {
    let t;
    try {
      t = e2 instanceof ArrayBuffer;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Array_d9eac779cd191cbc: function(e2) {
    let t;
    try {
      t = e2 instanceof Array;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Date_1b9f15b87f10aa4c: function(e2) {
    let t;
    try {
      t = e2 instanceof Date;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Error_8573fe0b0b480f46: function(e2) {
    let t;
    try {
      t = e2 instanceof Error;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Map_53af74335dec57f4: function(e2) {
    let t;
    try {
      t = e2 instanceof Map;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Object_1c6af87502b733ed: function(e2) {
    let t;
    try {
      t = e2 instanceof Object;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Promise_0094681e3519d6ec: function(e2) {
    let t;
    try {
      t = e2 instanceof Promise;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Uint8Array_9b9075935c74707c: function(e2) {
    let t;
    try {
      t = e2 instanceof Uint8Array;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_instanceof_Window_ed49b2db8df90359: function(e2) {
    let t;
    try {
      t = e2 instanceof Window;
    } catch {
      t = false;
    }
    return t;
  }, __wbg_isArray_d314bb98fcf08331: function(e2) {
    return Array.isArray(e2);
  }, __wbg_isSafeInteger_bfbc7332a9768d2a: function(e2) {
    return Number.isSafeInteger(e2);
  }, __wbg_iterator_6ff6560ca1568e55: function() {
    return Symbol.iterator;
  }, __wbg_keys_b50a709a76add04e: function(e2) {
    return Object.keys(e2);
  }, __wbg_length_32ed9a279acd054c: function(e2) {
    return e2.length;
  }, __wbg_length_35a7bace40f36eac: function(e2) {
    return e2.length;
  }, __wbg_mark_3b530a64b09ba08a: function() {
    return x2(function(e2, t, n) {
      var _3 = w2(t, n);
      e2.mark(_3);
    }, arguments);
  }, __wbg_measure_288b48c082eae0fe: function() {
    return x2(function(e2, t, n, _3, o2) {
      var a = w2(t, n), s = w2(_3, o2);
      e2.measure(a, s);
    }, arguments);
  }, __wbg_message_9ddc4b9a62a7c379: function(e2) {
    return e2.message;
  }, __wbg_new_361308b2356cecd0: function() {
    return new Object();
  }, __wbg_new_3eb36ae241fe6f44: function() {
    return new Array();
  }, __wbg_new_72b49615380db768: function(e2, t) {
    var n = w2(e2, t);
    return new Error(n);
  }, __wbg_new_b5d9e2fb389fef91: function(e2, t) {
    try {
      var n = { a: e2, b: t }, _3 = (a, s) => {
        let u = n.a;
        n.a = 0;
        try {
          return We(u, n.b, a, s);
        } finally {
          n.a = u;
        }
      };
      return new Promise(_3);
    } finally {
      n.a = n.b = 0;
    }
  }, __wbg_new_dca287b076112a51: function() {
    return /* @__PURE__ */ new Map();
  }, __wbg_new_dd2b680c8bf6ae29: function(e2) {
    return new Uint8Array(e2);
  }, __wbg_new_from_slice_19d21922ff3c0ae6: function(e2, t) {
    return new Uint32Array(ce(e2, t));
  }, __wbg_new_from_slice_a3d2629dc1826784: function(e2, t) {
    return new Uint8Array(P2(e2, t));
  }, __wbg_new_no_args_1c7c842f08d00ebb: function(e2, t) {
    var n = w2(e2, t);
    return new Function(n);
  }, __wbg_next_3482f54c49e8af19: function() {
    return x2(function(e2) {
      return e2.next();
    }, arguments);
  }, __wbg_next_418f80d8f5303233: function(e2) {
    return e2.next;
  }, __wbg_now_ebffdf7e580f210d: function(e2) {
    return e2.now();
  }, __wbg_parse_708461a1feddfb38: function() {
    return x2(function(e2, t) {
      var n = w2(e2, t);
      return JSON.parse(n);
    }, arguments);
  }, __wbg_performance_06f12ba62483475d: function(e2) {
    let t = e2.performance;
    return d2(t) ? 0 : y2(t);
  }, __wbg_prototypesetcall_bdcdcc5842e4d77d: function(e2, t, n) {
    Uint8Array.prototype.set.call(P2(e2, t), n);
  }, __wbg_push_8ffdcb2063340ba5: function(e2, t) {
    return e2.push(t);
  }, __wbg_queueMicrotask_0aa0a927f78f5d98: function(e2) {
    return e2.queueMicrotask;
  }, __wbg_queueMicrotask_5bb536982f78a56f: function(e2) {
    queueMicrotask(e2);
  }, __wbg_reject_a2176de7f1212be5: function(e2) {
    return Promise.reject(e2);
  }, __wbg_resolve_002c4b7d9d8f6b64: function(e2) {
    return Promise.resolve(e2);
  }, __wbg_run_bceca54f76b5d891: function() {
    return x2(function(e2, t) {
      return e2.run(t);
    }, arguments);
  }, __wbg_set_1eb0999cf5d27fc8: function(e2, t, n) {
    return e2.set(t, n);
  }, __wbg_set_3f1d0b984ed272ed: function(e2, t, n) {
    e2[t] = n;
  }, __wbg_set_6cb8631f80447a67: function() {
    return x2(function(e2, t, n) {
      return Reflect.set(e2, t, n);
    }, arguments);
  }, __wbg_set_f43e577aea94465b: function(e2, t, n) {
    e2[t >>> 0] = n;
  }, __wbg_split_strings_0db49cd7ce95164e: function(e2, t, n) {
    var _3 = w2(e2, t);
    return _e2(_3, n);
  }, __wbg_startTime_248495bfbcb427d3: function(e2) {
    return e2.startTime;
  }, __wbg_static_accessor_GLOBAL_12837167ad935116: function() {
    let e2 = typeof global > "u" ? null : global;
    return d2(e2) ? 0 : y2(e2);
  }, __wbg_static_accessor_GLOBAL_THIS_e628e89ab3b1c95f: function() {
    let e2 = typeof globalThis > "u" ? null : globalThis;
    return d2(e2) ? 0 : y2(e2);
  }, __wbg_static_accessor_SELF_a621d3dfbb60d0ce: function() {
    let e2 = typeof self > "u" ? null : self;
    return d2(e2) ? 0 : y2(e2);
  }, __wbg_static_accessor_WINDOW_f8727f0cf888e0bd: function() {
    let e2 = typeof window > "u" ? null : window;
    return d2(e2) ? 0 : y2(e2);
  }, __wbg_stringify_8d1cc6ff383e8bae: function() {
    return x2(function(e2) {
      return JSON.stringify(e2);
    }, arguments);
  }, __wbg_table_new: function(e2) {
    return U2.__wrap(e2);
  }, __wbg_then_0d9fe2c7b1857d32: function(e2, t, n) {
    return e2.then(t, n);
  }, __wbg_then_b9e7b3b5f1a9e1b5: function(e2, t) {
    return e2.then(t);
  }, __wbg_toString_964ff7fe6eca8362: function(e2) {
    return e2.toString();
  }, __wbg_trace_9007714a6fbee374: function(e2) {
    console.trace(e2);
  }, __wbg_trace_bd16b570941b54fb: function(e2, t, n, _3) {
    console.trace(e2, t, n, _3);
  }, __wbg_value_0546255b415e96c1: function(e2) {
    return e2.value;
  }, __wbg_values_5da93bc719d272cf: function(e2) {
    return Object.values(e2);
  }, __wbg_view_new: function(e2) {
    return A2.__wrap(e2);
  }, __wbg_view_unwrap: function(e2) {
    return A2.__unwrap(e2);
  }, __wbg_virtualdataslice_new: function(e2) {
    return k2.__wrap(e2);
  }, __wbg_warn_a40b971467b219c7: function(e2, t, n, _3) {
    console.warn(e2, t, n, _3);
  }, __wbg_warn_f7ae1b2e66ccb930: function(e2) {
    console.warn(e2);
  }, __wbindgen_cast_0000000000000001: function(e2, t) {
    return ue(e2, t, r.__wasm_bindgen_func_elem_1338, Se);
  }, __wbindgen_cast_0000000000000002: function(e2, t) {
    return ue(e2, t, r.__wasm_bindgen_func_elem_1338, ke);
  }, __wbindgen_cast_0000000000000003: function(e2, t) {
    return Be(e2, t, r.__wasm_bindgen_func_elem_4958, Ae);
  }, __wbindgen_cast_0000000000000004: function(e2) {
    return e2;
  }, __wbindgen_cast_0000000000000005: function(e2) {
    return e2;
  }, __wbindgen_cast_0000000000000006: function(e2, t) {
    var n = w2(e2, t);
    return n;
  }, __wbindgen_cast_0000000000000007: function(e2, t) {
    return Oe(e2, t);
  }, __wbindgen_cast_0000000000000008: function(e2, t) {
    return Fe(e2, t);
  }, __wbindgen_cast_0000000000000009: function(e2, t) {
    return Ee(e2, t);
  }, __wbindgen_cast_000000000000000a: function(e2, t) {
    return ce(e2, t);
  }, __wbindgen_cast_000000000000000b: function(e2, t) {
    return P2(e2, t);
  }, __wbindgen_cast_000000000000000c: function(e2) {
    return BigInt.asUintN(64, e2);
  }, __wbindgen_cast_000000000000000d: function(e2, t) {
    var n = Ue(e2, t).slice();
    return r.__wbindgen_export6(e2, t * 4, 4), n;
  }, __wbindgen_cast_000000000000000e: function(e2, t) {
    var n = P2(e2, t).slice();
    return r.__wbindgen_export6(e2, t * 1, 1), n;
  }, __wbindgen_init_externref_table: function() {
    let e2 = r.__wbindgen_externrefs, t = e2.grow(4);
    e2.set(0, void 0), e2.set(t + 0, void 0), e2.set(t + 1, null), e2.set(t + 2, true), e2.set(t + 3, false);
  }, __wbindgen_object_is_undefined: function(e2) {
    return e2 === void 0;
  } } };
}
function ke(i7, e2) {
  r.__wasm_bindgen_func_elem_2187(i7, e2);
}
function Se(i7, e2) {
  return r.__wasm_bindgen_func_elem_2186(i7, e2);
}
function Ae(i7, e2, t) {
  r.__wasm_bindgen_func_elem_4975(i7, e2, t);
}
function We(i7, e2, t, n) {
  r.__wasm_bindgen_func_elem_13307(i7, e2, t, n);
}
var V2 = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_client_free(i7 >>> 0, 1));
var ie = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_genericsqlvirtualservermodel_free(i7 >>> 0, 1));
var $2 = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_proxysession_free(i7 >>> 0, 1));
var se = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_table_free(i7 >>> 0, 1));
var oe = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_view_free(i7 >>> 0, 1));
var G2 = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_virtualdataslice_free(i7 >>> 0, 1));
var ae = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => r.__wbg_virtualserver_free(i7 >>> 0, 1));
function y2(i7) {
  let e2 = r.__wbindgen_export4();
  return r.__wbindgen_externrefs.set(e2, i7), e2;
}
function Me(i7, e2) {
  if (!(i7 instanceof e2)) throw new Error(`expected instance of ${e2.name}`);
}
var N2 = typeof FinalizationRegistry > "u" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((i7) => i7.dtor(i7.a, i7.b));
function K2(i7) {
  let e2 = typeof i7;
  if (e2 == "number" || e2 == "boolean" || i7 == null) return `${i7}`;
  if (e2 == "string") return `"${i7}"`;
  if (e2 == "symbol") {
    let _3 = i7.description;
    return _3 == null ? "Symbol" : `Symbol(${_3})`;
  }
  if (e2 == "function") {
    let _3 = i7.name;
    return typeof _3 == "string" && _3.length > 0 ? `Function(${_3})` : "Function";
  }
  if (Array.isArray(i7)) {
    let _3 = i7.length, o2 = "[";
    _3 > 0 && (o2 += K2(i7[0]));
    for (let a = 1; a < _3; a++) o2 += ", " + K2(i7[a]);
    return o2 += "]", o2;
  }
  let t = /\[object ([^\]]+)\]/.exec(toString.call(i7)), n;
  if (t && t.length > 1) n = t[1];
  else return toString.call(i7);
  if (n == "Object") try {
    return "Object(" + JSON.stringify(i7) + ")";
  } catch {
    return "Object";
  }
  return i7 instanceof Error ? `${i7.name}: ${i7.message}
${i7.stack}` : n;
}
function Oe(i7, e2) {
  return i7 = i7 >>> 0, Pe().subarray(i7 / 4, i7 / 4 + e2);
}
function Fe(i7, e2) {
  return i7 = i7 >>> 0, Re().subarray(i7 / 8, i7 / 8 + e2);
}
function Ee(i7, e2) {
  return i7 = i7 >>> 0, Ce().subarray(i7 / 4, i7 / 4 + e2);
}
function Ue(i7, e2) {
  i7 = i7 >>> 0;
  let t = c(), n = [];
  for (let _3 = i7; _3 < i7 + 4 * e2; _3 += 4) n.push(r.__wbindgen_externrefs.get(t.getUint32(_3, true)));
  return r.__wbindgen_export5(i7, e2), n;
}
function ce(i7, e2) {
  return i7 = i7 >>> 0, Te().subarray(i7 / 4, i7 / 4 + e2);
}
function P2(i7, e2) {
  return i7 = i7 >>> 0, F2().subarray(i7 / 1, i7 / 1 + e2);
}
function w2(i7, e2) {
  return i7 === 0 ? je(e2) : qe(i7, e2);
}
var M2 = null;
function c() {
  return (M2 === null || M2.buffer.detached === true || M2.buffer.detached === void 0 && M2.buffer !== r.memory.buffer) && (M2 = new DataView(r.memory.buffer)), M2;
}
var R2 = null;
function Pe() {
  return (R2 === null || R2.byteLength === 0) && (R2 = new Float32Array(r.memory.buffer)), R2;
}
var j2 = null;
function Re() {
  return (j2 === null || j2.byteLength === 0) && (j2 = new Float64Array(r.memory.buffer)), j2;
}
function je(i7) {
  return r.__wbindgen_externrefs.get(i7);
}
var C2 = null;
function Ce() {
  return (C2 === null || C2.byteLength === 0) && (C2 = new Int32Array(r.memory.buffer)), C2;
}
function qe(i7, e2) {
  return i7 = i7 >>> 0, ze(i7, e2);
}
var q2 = null;
function Te() {
  return (q2 === null || q2.byteLength === 0) && (q2 = new Uint32Array(r.memory.buffer)), q2;
}
var T2 = null;
function F2() {
  return (T2 === null || T2.byteLength === 0) && (T2 = new Uint8Array(r.memory.buffer)), T2;
}
function x2(i7, e2) {
  try {
    return i7.apply(this, e2);
  } catch (t) {
    let n = y2(t);
    r.__wbindgen_export3(n);
  }
}
function d2(i7) {
  return i7 == null;
}
function ue(i7, e2, t, n) {
  let _3 = { a: i7, b: e2, cnt: 1, dtor: t }, o2 = (...a) => {
    _3.cnt++;
    try {
      return n(_3.a, _3.b, ...a);
    } finally {
      o2._wbg_cb_unref();
    }
  };
  return o2._wbg_cb_unref = () => {
    --_3.cnt === 0 && (_3.dtor(_3.a, _3.b), _3.a = 0, N2.unregister(_3));
  }, N2.register(o2, _3, _3), o2;
}
function Be(i7, e2, t, n) {
  let _3 = { a: i7, b: e2, cnt: 1, dtor: t }, o2 = (...a) => {
    _3.cnt++;
    let s = _3.a;
    _3.a = 0;
    try {
      return n(s, _3.b, ...a);
    } finally {
      _3.a = s, o2._wbg_cb_unref();
    }
  };
  return o2._wbg_cb_unref = () => {
    --_3.cnt === 0 && (_3.dtor(_3.a, _3.b), _3.a = 0, N2.unregister(_3));
  }, N2.register(o2, _3, _3), o2;
}
function Ne(i7, e2) {
  let t = e2(i7.length * 1, 1) >>> 0;
  return F2().set(i7, t / 1), f = i7.length, t;
}
function De(i7, e2) {
  let t = e2(i7.length * 4, 4) >>> 0;
  for (let n = 0; n < i7.length; n++) {
    let _3 = y2(i7[n]);
    c().setUint32(t + 4 * n, _3, true);
  }
  return f = i7.length, t;
}
function b2(i7, e2, t) {
  if (t === void 0) {
    let s = le2.encode(i7), u = e2(s.length, 1) >>> 0;
    return F2().subarray(u, u + s.length).set(s), f = s.length, u;
  }
  let n = i7.length, _3 = e2(n, 1) >>> 0, o2 = F2(), a = 0;
  for (; a < n; a++) {
    let s = i7.charCodeAt(a);
    if (s > 127) break;
    o2[_3 + a] = s;
  }
  if (a !== n) {
    a !== 0 && (i7 = i7.slice(a)), _3 = t(_3, n, n = a + i7.length * 3, 1) >>> 0;
    let s = F2().subarray(_3 + a, _3 + n), u = le2.encodeInto(i7, s);
    a += u.written, _3 = t(_3, n, a, 1) >>> 0;
  }
  return f = a, _3;
}
function m2(i7) {
  let e2 = r.__wbindgen_externrefs.get(i7);
  return r.__wbindgen_export7(i7), e2;
}
var B2 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
B2.decode();
var Le = 2146435072;
var J2 = 0;
function ze(i7, e2) {
  return J2 += e2, J2 >= Le && (B2 = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }), B2.decode(), J2 = e2), B2.decode(F2().subarray(i7, i7 + e2));
}
var le2 = new TextEncoder();
var f = 0;
var He;
var r;
function ge2(i7, e2) {
  return r = i7.exports, He = e2, M2 = null, R2 = null, j2 = null, C2 = null, q2 = null, T2 = null, r.__wbindgen_start(), r;
}
async function Ve(i7, e2) {
  if (typeof Response == "function" && i7 instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == "function") try {
      return await WebAssembly.instantiateStreaming(i7, e2);
    } catch (_3) {
      if (i7.ok && t(i7.type) && i7.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", _3);
      else throw _3;
    }
    let n = await i7.arrayBuffer();
    return await WebAssembly.instantiate(n, e2);
  } else {
    let n = await WebAssembly.instantiate(i7, e2);
    return n instanceof WebAssembly.Instance ? { instance: n, module: i7 } : n;
  }
  function t(n) {
    switch (n) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
function $e(i7) {
  if (r !== void 0) return r;
  i7 !== void 0 && (Object.getPrototypeOf(i7) === Object.prototype ? { module: i7 } = i7 : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
  let e2 = de();
  i7 instanceof WebAssembly.Module || (i7 = new WebAssembly.Module(i7));
  let t = new WebAssembly.Instance(i7, e2);
  return ge2(t, i7);
}
async function Y2(i7) {
  if (r !== void 0) return r;
  i7 !== void 0 && (Object.getPrototypeOf(i7) === Object.prototype ? { module_or_path: i7 } = i7 : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
  let e2 = de();
  (typeof i7 == "string" || typeof Request == "function" && i7 instanceof Request || typeof URL == "function" && i7 instanceof URL) && (i7 = fetch(i7));
  let { instance: t, module: n } = await Ve(await i7, e2);
  return ge2(t, n);
}
function Ge() {
  let i7, e2, t = new Promise((n, _3) => {
    i7 = n, e2 = _3;
  });
  return [i7, t, e2];
}
async function fe(i7, e2, t, n, _3) {
  let o2, a;
  async function s() {
    if (a?.readyState === i7.CONNECTING || a?.readyState === i7.OPEN) {
      console.warn(`Already connected ${a.readyState}`);
      return;
    }
    let [p2, g2, v4] = Ge();
    a = new i7(t, n), a.onopen = p2, a.binaryType = "arraybuffer", a.onerror = (h3) => {
      let I3 = h3.message || "Generic Websocket Error";
      o2.handle_error(I3, s), v4(I3);
    }, a.onclose = (h3) => {
      let I3 = `WebSocket closed ${h3.code}`;
      o2.handle_error(I3, s), v4(I3);
    }, a.onmessage = (h3) => {
      o2.handle_response(h3.data);
    }, await g2;
  }
  async function u(p2) {
    if (a.readyState === i7.CLOSING || a.readyState === i7.CLOSED) {
      let g2 = `WebSocket transport error (${a.readyState})`;
      throw o2.handle_error(g2, s), new Error(g2);
    } else if (a.readyState === i7.CONNECTING) {
      let g2 = `WebSocket message dropped (${a.readyState})`;
      throw new Error(g2);
    } else {
      let g2 = p2.slice().buffer;
      a.send(g2);
    }
  }
  async function l2() {
    console.debug("Closing WebSocket"), a.close();
  }
  return o2 = new e2(u, l2, _3), await s(), o2;
}
function Ke() {
  let i7, e2, t = new Promise((n, _3) => {
    i7 = n, e2 = _3;
  });
  return [i7, t, e2];
}
async function Qe(i7, e2, t) {
  let [n, _3] = Ke();
  i7.addEventListener("message", function o2(a) {
    i7.removeEventListener("message", o2), n(null);
  }), i7.onmessage = function(a) {
    i7.onmessage = function() {
    }, n(null);
  }, i7.onmessageerror = console.error, i7.postMessage({ cmd: "init", args: [e2, t] }, { transfer: e2 === void 0 || e2 instanceof WebAssembly.Module ? [] : [e2] }), await _3;
}
async function pe(i7, e2, t, n) {
  let { server: _3, ...o2 } = n ?? {}, [a, s] = await Promise.all([e2, t]), { Client: u } = await i7, l2, p2;
  if (typeof SharedWorker < "u" && s instanceof SharedWorker) {
    let v4 = s.port;
    l2 = v4, p2 = () => v4.close();
  } else if (typeof Worker < "u" && s instanceof Worker) l2 = s, p2 = () => s.terminate();
  else if (s instanceof MessagePort) l2 = s, p2 = () => s.close();
  else throw new Error("Unsupported worker type");
  let g2 = new u(async (v4) => {
    let h3 = v4.slice().buffer;
    l2.postMessage(h3, { transfer: [h3] });
  }, async () => {
    console.debug("Closing WebWorker"), p2(), await g2.handle_error("Worker terminated");
  }, o2);
  return await Qe(l2, a, _3), l2.onmessage = (v4) => {
    g2.handle_response(v4.data);
  }, l2.onmessageerror = () => {
    g2.handle_error("Worker message error");
  }, s instanceof MessagePort || (s.onerror = (v4) => {
    let h3 = v4.message || "Worker error";
    g2.handle_error(h3);
  }), g2;
}
async function be2(i7, e2, t) {
  let { Client: n } = await i7;
  return await fe(WebSocket, n, e2, void 0, t);
}
var Xe = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 5, 3, 1, 4, 1]);
var Z;
function ee2() {
  return Z === void 0 && (Z = WebAssembly.validate(Xe)), Z;
}
var te2 = 'var V=Object.defineProperty;var j=(s,e,t)=>e in s?V(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var b=(s,e,t)=>j(s,typeof e!="symbol"?e+"":e,t);function F(s){let e=new TextEncoder,t=(l,_)=>{let d=[],g=m=>{for(;m>127;)d.push(m&127|128),m>>>=7;d.push(m)};return g(l<<3|2),g(_.length),d.push(..._),d},n=t(16,e.encode("5.11.0"));if(s?.name&&n.push(...t(17,e.encode(s.name))),s?.metadata?.description){let l=t(1,e.encode(s.metadata.description));n.push(...t(18,new Uint8Array(l)))}return new Uint8Array(n)}var B=class{constructor(){b(this,"tail",Promise.resolve())}run(e){let t=this.tail.then(e,e);return this.tail=t.then(()=>{},()=>{}),t}};async function L(s,e,t){let n=s.psp_residency_safepoint;n&&await e.run(()=>n(t))}var M=class{constructor(e){b(this,"poll_handle");b(this,"server");this.server=e}set_poll_handle(){return this.poll_handle=new Promise((e,t)=>setTimeout(()=>this.server.poll().then(e).catch(t).finally(()=>{this.poll_handle=void 0}))),this.poll_handle}async on_poll_request(){this.poll_handle?await this.poll_handle.then(()=>{if(!this.poll_handle)return this.set_poll_handle()}):await this.set_poll_handle()}},k=class{constructor(e,t){b(this,"clients");b(this,"server");b(this,"module");b(this,"on_poll_request");b(this,"lock");this.clients=new Map,this.module=e,this.on_poll_request=t?.on_poll_request,this.lock=new B;let n=F(t),l=e._psp_is_memory64(),_=l?BigInt(n.byteLength):n.byteLength,d=e._psp_alloc(_);e.HEAPU8.set(n,l?Number(d):Number(d)>>>0),this.server=e._psp_new_server(t?.on_poll_request?1:0,d,_),e._psp_free(d)}make_session(e){let t=this.module._psp_new_session(this.server);return this.clients.set(t,e),new N(this.module,this.server,t,this.clients,this.lock,this.on_poll_request&&(()=>this.on_poll_request(this)))}async poll(){let e=await this.lock.run(()=>this.module._psp_poll(this.server));await H(this.module,e,async t=>{if(t.client_id===0)for(let n of this.clients.values())await n(t.data);else await this.clients.get(t.client_id)(t.data)}),await L(this.module,this.lock,this.server)}delete(){this.module._psp_delete_server(this.server)}},N=class{constructor(e,t,n,l,_,d){b(this,"mod",e);b(this,"server",t);b(this,"client_id",n);b(this,"client_map",l);b(this,"lock",_);b(this,"on_poll_request",d)}async handle_request(e){let t=await z(this.mod,e,async n=>{let l=this.mod._psp_is_memory64()?BigInt(e.byteLength):e.byteLength;return this.lock.run(()=>this.mod._psp_handle_request(this.server,this.client_id,n,l))});await H(this.mod,t,async n=>{await this.client_map.get(n.client_id)(n.data)}),this.on_poll_request?await this.on_poll_request():await this.poll(),await L(this.mod,this.lock,this.server)}async poll(){let e=await this.lock.run(()=>this.mod._psp_poll(this.server));await H(this.mod,e,async t=>{t.client_id===0?await this.client_map.get(this.client_id)(t.data):await this.client_map.get(t.client_id)(t.data)})}close(){this.mod._psp_close_session(this.server,this.client_id)}};async function z(s,e,t){let n=s._psp_is_memory64(),l=s._psp_alloc(n?BigInt(e.byteLength):e.byteLength),_=n?Number(l):Number(l)>>>0;s.HEAPU8.set(e,_);let d=await t(l);return s._psp_free(l),d}async function H(s,e,t){let n=s._psp_is_memory64(),l=n?Number(e):Number(e)>>>0,_=new DataView(s.HEAPU8.buffer,l,n?12:8),d=_.getUint32(0,!0),g=Number(n?_.getBigInt64(4,!0):_.getUint32(4,!0)),m=new DataView(s.HEAPU8.buffer,g,d*(n?16:12)),h=f=>s._psp_free(n?BigInt(f):f),v=[];for(let f=0;f<d;f++)v.push(n?[Number(m.getBigInt64(f*16,!0)),m.getInt32(f*16+8,!0),m.getInt32(f*16+12,!0)]:[m.getUint32(f*12,!0),m.getUint32(f*12+4,!0),m.getInt32(f*12+8,!0)]);try{for(let[f,A,U]of v){let E=new Uint8Array(s.HEAPU8.buffer,f,A);await t({client_id:U,data:E})}}finally{for(let[f]of v)h(f);h(g),h(l)}}var $=console.log.bind(console),q=console.error.bind(console),D=new TextDecoder("utf8"),G=[null,[],[]];function J(s,e=0,t=NaN){for(var n=e+t,l=e;s[l]&&!(l>=n);)++l;return D.decode(s instanceof Uint8Array?s.subarray(e,l):new Uint8Array(s.slice(e,l)))}function O(s,e){var t=G[s];e===0||e===10?((s===1?$:q)(J(t,0)),t.length=0):t.push(e)}async function T(s){let e,t=!1,n,l=()=>new Uint8Array(n.buffer),_=r=>t?Number(r):r>>>0;function d(r){let o=_(r),a=l(),i=o;for(;a[i];)++i;return D.decode(a.subarray(o,i))}let g={heap:l,toAddr:_,readCString:d},m=Object.entries(s.env??{}).filter(([,r])=>typeof r=="string").map(([r,o])=>new TextEncoder().encode(`${r}=${o}\\0`));function h(){async function r(a,i){let p=a.split("/").filter(u=>u.length>0),c=await navigator.storage.getDirectory();for(let u=0;u<p.length-1;u++)c=await c.getDirectoryHandle(p[u],{create:i});return await c.getFileHandle(p[p.length-1],{create:i})}let o=new Map;return{async ensureOpen(a){if(o.has(a))return;let p=await(await r(a,!0)).createSyncAccessHandle();o.set(a,p)},store(a,i,p){try{let c=o.get(d(a));if(!c)return-1;if(c.truncate(p),p>0){let u=_(i);c.write(l().subarray(u,u+p),{at:0})}return c.flush(),p}catch(c){return q("psp_opfs_store failed",c),-1}},load(a,i,p){try{if(p<=0)return 0;let c=o.get(d(a));if(!c)return 0;let u=_(i);return c.read(l().subarray(u,u+p),{at:0})}catch{return 0}},remove(a){try{let i=d(a),p=o.get(i);if(p){try{p.close()}catch{}o.delete(i)}(async()=>{try{let c=i.split("/").filter(y=>y.length>0),u=await navigator.storage.getDirectory();for(let y=0;y<c.length-1;y++)u=await u.getDirectoryHandle(c[y],{create:!1});await u.removeEntry(c[c.length-1])}catch{}})()}catch{}}}}let v=s.make_disk_bridge?s.make_disk_bridge(g):h(),f={psp_opfs_store:v.store,psp_opfs_load:v.load,psp_opfs_remove:v.remove},A={HaveOffsetConverter(){console.error("HaveOffsetConverter")},__syscall_ftruncate64(...r){console.error("__syscall_frtuncate64",r)},__syscall_getdents64(...r){console.error("__syscall_frtuncate64",r)},__syscall_unlinkat(...r){console.error("__syscall_frtuncate64",r)},__throw_exception_with_stack_trace(r){let o=new WebAssembly.Exception(e.__cpp_exception,[r],{traceStack:!0});throw o.message="Unexpected internal error",o},clock_time_get(r,o,a){if(t){if(a=a,a=Number(a),!(r==0||r==1||r==2||r==3))return 28;var i;r===0?i=Date.now():i=performance.now();let c=Math.round(i*1e3*1e3),u=new BigInt64Array(n.buffer);return u[a/8]=BigInt(c),0}else{if(a=a,a>>>=0,!(r==0||r==1||r==2||r==3))return 28;var i;r===0?i=Date.now():i=performance.now();var p=Math.round(i*1e6);let u=new BigInt64Array(n.buffer);return u[a>>>3]=BigInt(p),0}},emscripten_asm_const_int(...r){return 0},emscripten_notify_memory_growth(r){t?r=Number(r):(r=r,r>>>=0),r!=0&&console.error("abort")},environ_get(r,o){let a=new DataView(n.buffer),i=_(r),p=_(o);for(let c of m)t?(a.setBigUint64(i,BigInt(p),!0),i+=8):(a.setUint32(i,p,!0),i+=4),l().set(c,p),p+=c.length;return 0},environ_sizes_get(r,o){let a=new DataView(n.buffer),i=m.reduce((p,c)=>p+c.length,0);return t?(a.setBigUint64(_(r),BigInt(m.length),!0),a.setBigUint64(_(o),BigInt(i),!0)):(a.setUint32(_(r),m.length,!0),a.setUint32(_(o),i,!0)),0},fd_close(...r){return console.error("fd_close",r),0},fd_read(...r){return console.error("fd_read",r),0},fd_seek(...r){return console.error("fs_seek",r),0},fd_write(r,o,a,i){let p=new Uint8Array(n.buffer);if(t){o=Number(o),a=Number(a),i=Number(i);let c=0,u=new BigUint64Array(n.buffer);for(let y=0;y<a;y++){let x=Number(u[o/8]),P=Number(u[(o+8)/8]);o+=16;for(let w=0;w<P;w++)O(r,p[x+w]);c+=P}return u[i/8]=BigInt(c),0}else{o=o,a=a,i=i,o>>>=0,a>>>=0,i>>>=0;let c=0,u=new Uint32Array(n.buffer);for(let y=0;y<a;y++){let x=u[o>>>2>>>0],P=u[o+4>>>2>>>0];o+=8;for(let w=0;w<P;w++)O(r,p[x+w>>>0]);c+=P}return u[i>>>2>>>0]=c,0}},proc_exit(r){return console.error("proc_exit",r),0},...f},U=await s.instantiateWasm({env:A,wasi_snapshot_preview1:A},r=>{e=r.exports,t=!!e.psp_is_memory64(),n=r.exports.memory,e._initialize()}),E={};for(let[r,o]of Object.entries(U))E[`_${r}`]=o;return{...U,...E,psp_residency_safepoint:async r=>{let o=e;if(!o.psp_residency_prepare)return;let a=Number(o.psp_residency_prepare(r));for(let i=0;i<a;i++){let p=t?BigInt(i):i,c=d(o.psp_residency_victim_fname(r,p));c&&await v.ensureOpen(c)}o.psp_residency_commit(r)},get HEAPU8(){return new Uint8Array(n.buffer)}}}async function R(s,e){let t=await T({locateFile(n){return n},make_disk_bridge:e?.make_disk_bridge,env:e?.env,instantiateWasm:async(n,l)=>{n.env={...n.env,psp_stack_trace(){let d=Error().stack||"",m=new TextEncoder().encode(d),h=t._psp_alloc(t._psp_is_memory64()?BigInt(m.byteLength+1):m.byteLength+1);return t.HEAPU8.set(m,Number(h)),t.HEAPU8[Number(h)+m.byteLength]=0,h},psp_heap_size(){return t._psp_is_memory64()?BigInt(t.HEAPU8.buffer.byteLength):t.HEAPU8.buffer.byteLength}};let _=await WebAssembly.instantiate(s,n);return l(_.instance),_.instance.exports}});return t}var S,W,I;async function C(s){if(s.data.cmd==="init"){let e=s.data.id;if(!S){let t=await R(s.data.args[0]),n=s.data.args[1];S=new k(t,{on_poll_request:()=>W.on_poll_request(),name:n?.name??"Perspective Web Worker",metadata:n?.metadata}),W=new M(S)}I=S.make_session(async t=>{let n=t.slice().buffer;this.postMessage(n,{transfer:[n]})}),this.postMessage({id:e})}else if(I)await I?.handle_request(new Uint8Array(s.data));else throw new Error("No session")}function Q(s){let e=s.ports[0];e.addEventListener("message",C.bind(e)),e.start()}self.addEventListener("connect",Q);self.addEventListener("message",C.bind(self));\n';
var D2 = null;
async function et() {
  if (D2) return D2;
  let i7 = new Blob([te2], { type: "application/javascript" });
  return D2 = URL.createObjectURL(i7), D2;
}
async function we2() {
  return te2;
}
function me(i7) {
  console.warn("Running perspective in single-threaded mode");
  let e2 = new MessageChannel();
  return Function("const self = arguments[0];" + i7)(e2.port2), e2.port2.start(), e2.port1;
}
async function ye2(i7) {
  let e2 = i7 || { type: "module" };
  try {
    if (typeof window < "u" && window.location && window.location.protocol && window.location.protocol.startsWith("file")) return console.warn("file:// protocol does not reliably support Web Workers"), me(await we2());
    let t = await et();
    return new Worker(t, e2);
  } catch (t) {
    return console.error("Error instantiating worker; falling back to single-threaded mode", t), me(await we2());
  }
}
le(async (i7) => {
  let e2 = i7 instanceof WebAssembly.Module ? i7 : await WebAssembly.compile(i7);
  return await Y2({ module_or_path: e2 }), await Q(), { glue: X2, module: e2 };
});
function z2() {
  return we().then((i7) => i7.glue);
}
async function it(i7, e2) {
  return ne2(await z2(), i7, e2);
}
function st(i7) {
  return i7 instanceof Uint8Array || i7 instanceof ArrayBuffer || typeof Response < "u" && i7 instanceof Response || i7 instanceof Promise || i7 instanceof WebAssembly.Module || typeof i7 == "function";
}
function ot(i7, e2 = false) {
  let t = typeof e2 == "boolean" ? e2 : !!e2.disable_stage_0;
  if (st(i7)) {
    N({ server: i7 }, { disable_stage_0: t }, "replace_server");
    return;
  }
  let { wasm32: n, wasm64: _3, migrate: o2 } = i7;
  if (n === void 0 && _3 === void 0 && o2 === void 0) throw new Error("init_server requires a wasm source or a {wasm32, wasm64, migrate} registration");
  (n !== void 0 || _3 !== void 0) && N({ server32: n, server64: _3 }, { disable_stage_0: t }, "replace_server"), o2 !== void 0 && N({ migrate: o2 }, { disable_stage_0: t });
}
async function at() {
  return await ve();
}
async function ct(i7, e2, t) {
  return (await ve()).migrate(i7, e2, t);
}
async function ut(i7, e2, t) {
  (await ve()).validate(i7, e2, t);
}
function lt(i7) {
  return i7 instanceof Uint8Array || i7 instanceof ArrayBuffer || typeof Response < "u" && i7 instanceof Response || i7 instanceof Promise || i7 instanceof WebAssembly.Module;
}
function dt(i7, e2 = false) {
  lt(i7) ? N({ client: i7 }, { disable_stage_0: e2 }) : ge(i7);
}
async function gt(i7, e2, t) {
  let { Client: n } = await z2();
  return new n(i7, e2, t);
}
async function ft() {
  let { module: i7 } = await we();
  if (i7 === void 0) throw new Error("perspective-js was initialized from a pre-initialized module, so its compiled `WebAssembly.Module` is unavailable");
  return i7;
}
async function pt() {
  return await ye2({ type: "module", name: "perspective-server" });
}
async function bt(i7, e2) {
  return await be2(z2(), i7, e2);
}
async function wt(i7, e2) {
  return typeof i7 > "u" && (i7 = pt()), await pe(z2(), ye(), i7, e2);
}
var Ot = { init: _e, websocket: bt, worker: wt, init_client: dt, init_server: ot, make_client: gt, create_validator: at, migrate: ct, validate: ut, host_supports_memory64: ee2, createMessageHandler: it, getCompiledClientWasm: ft, GenericSQLVirtualServerModel: S2, VirtualDataSlice: k2, VirtualServer: W2 };

// ../../rust/perspective-viewer/dist/esm/perspective-viewer.js
var it2 = Object.defineProperty;
var k3 = (e2, t) => {
  for (var n in t)
    it2(e2, n, { get: t[n], enumerable: true });
};
var J3 = { type: "split-layout", orientation: "horizontal", sizes: [], children: [] };
var M3 = Object.freeze({ CUSTOM_EVENT_NAME_PREFIX: "regular-layout", CHILD_ATTRIBUTE_NAME: "name", MIN_DRAG_DISTANCE: 10, SHOULD_ROUND: false, OVERLAY_CLASSNAME: "overlay", MINIMUM_REDISTRIBUTION_SIZE_THRESHOLD: 0.15, SPLIT_EDGE_TOLERANCE: 0.33, SPLIT_ROOT_EDGE_TOLERANCE: 0.03, GRID_TRACK_COLLAPSE_TOLERANCE: 1e-3, OVERLAY_DEFAULT: "absolute", GRID_DIVIDER_SIZE: 6, GRID_DIVIDER_CHECK_TARGET: true, GRID_DIVIDER_TOUCH_RESIZE: true });
function ot2(e2, t, n) {
  return (t.length === 0 || Math.abs(n - t[t.length - 1]) > e2.GRID_TRACK_COLLAPSE_TOLERANCE) && t.push(n), t;
}
function st2(e2, t) {
  return t.sort((n, r3) => n - r3).reduce(ot2.bind(void 0, e2), []);
}
function B3(e2, t, n, r3, _3) {
  if (e2.type === "tab-layout") return [n, r3];
  let i7 = [n, r3];
  if (e2.orientation === t) {
    let o2 = n, s = r3 - n;
    for (let a = 0; a < e2.children.length; a++) {
      let u = e2.sizes[a], g2 = o2 + u * s;
      i7.push(...B3(e2.children[a], t, o2, g2, _3)), o2 = g2;
    }
  } else for (let o2 of e2.children) i7.push(...B3(o2, t, n, r3, _3));
  return st2(_3, i7);
}
function O3(e2, t, n) {
  let r3 = t.findIndex((_3) => Math.abs(_3 - n) < e2.GRID_TRACK_COLLAPSE_TOLERANCE);
  return r3 === -1 ? 0 : r3;
}
function Q2(e2, t, n, r3, _3, i7, o2, s) {
  if (e2.type === "tab-layout") {
    let b4 = e2.selected ?? 0, p2 = O3(s, t, r3), I3 = O3(s, t, _3), S4 = O3(s, n, i7), X4 = O3(s, n, o2);
    return e2.tabs.map((D6, _t2) => ({ child: D6, colStart: p2, colEnd: I3, rowStart: S4, rowEnd: X4, zIndex: e2.tabs.length > 1 && _t2 === b4 ? 1 : void 0 }));
  }
  let { children: a, sizes: u, orientation: g2 } = e2, c2 = g2 === "horizontal", l2 = c2 ? r3 : i7, d3 = c2 ? _3 - r3 : o2 - i7, f2 = [];
  for (let b4 = 0; b4 < a.length; b4++) {
    let p2 = l2 + u[b4] * d3;
    c2 ? f2.push(...Q2(a[b4], t, n, l2, p2, i7, o2, s)) : f2.push(...Q2(a[b4], t, n, r3, _3, l2, p2, s)), l2 = p2;
  }
  return f2;
}
var ee3 = (e2, t) => `:host ::slotted(*){display:none}:host{display:grid;grid-template-rows:${e2};grid-template-columns:${t}}`;
var z3 = (e2, t, n, r3, _3) => `:host ::slotted([${e2.CHILD_ATTRIBUTE_NAME}="${t}"]){display:flex;grid-column:${r3};grid-row:${n}${_3 === void 0 ? "" : `;z-index:${_3}`}}`;
function R3(e2, t, n = M3) {
  if (e2.type === "tab-layout") {
    let c2 = e2.selected ?? 0, l2 = e2.tabs.length > 1;
    return [ee3("100%", "100%"), ...e2.tabs.map((d3, f2) => z3(n, d3, "1", "1", l2 && f2 === c2 ? 1 : void 0))].join(`
`);
  }
  let r3 = (c2) => c2.slice(0, -1).map((l2, d3) => c2[d3 + 1] - l2).map((l2) => `${n.SHOULD_ROUND ? Math.round(l2 * 100) : l2 * 100}fr`).join(" "), _3 = B3(e2, "horizontal", 0, 1, n), i7 = r3(_3), o2 = B3(e2, "vertical", 0, 1, n), s = r3(o2), a = (c2, l2) => l2 - c2 === 1 ? `${c2 + 1}` : `${c2 + 1} / ${l2 + 1}`, u = Q2(e2, _3, o2, 0, 1, 0, 1, n), g2 = [ee3(s, i7)];
  for (let c2 of u) {
    let l2 = a(c2.colStart, c2.colEnd), d3 = a(c2.rowStart, c2.rowEnd);
    g2.push(z3(n, c2.child, d3, l2, c2.zIndex)), c2.child === t?.[1] && (g2.push(z3(n, t[0], d3, l2)), g2.push(`:host ::slotted([${n.CHILD_ATTRIBUTE_NAME}=${t[0]}]){z-index:2}`));
  }
  return g2.join(`
`);
}
function at2(e2, t = M3) {
  return [ee3("100%", "100%"), z3(t, e2, "1", "1")].join(`
`);
}
var ct2 = { row_start: 0, row_end: 1, col_start: 0, col_end: 1 };
function T3(e2, t, n, r3 = null) {
  return Ce2(e2, t, n, r3);
}
function Ce2(e2, t, n, r3, _3 = null, i7 = structuredClone(ct2), o2 = []) {
  if (e2 < 0 || t < 0 || e2 > 1 || t > 1) return null;
  if (n.type === "tab-layout") {
    let f2 = n.selected ?? 0, b4 = i7.col_end - i7.col_start, p2 = i7.row_end - i7.row_start;
    return { type: "layout-path", layout: n, slot: n.tabs[f2], path: o2, view_window: i7, is_edge: false, column: e2, row: t, column_offset: (e2 - i7.col_start) / b4, row_offset: (t - i7.row_start) / p2, orientation: _3 || "horizontal" };
  }
  let s = n.orientation === "vertical", a = s ? t : e2, u = s ? "row_start" : "col_start", g2 = s ? "row_end" : "col_end", c2 = s ? r3?.rect?.height : r3?.rect?.width, l2 = i7[u], d3 = i7[g2] - i7[u];
  for (let f2 = 0; f2 < n.children.length; f2++) {
    let b4 = l2 + d3 * n.sizes[f2];
    if (r3 && c2) {
      let p2 = r3.size / c2;
      if (Math.abs(a - b4) < p2) return { path: [...o2, f2], type: n.orientation, view_window: { ...i7, [u]: l2, [g2]: b4 } };
    }
    if (a >= l2 && (a < b4 || f2 === n.children.length - 1)) return Ce2(e2, t, n.children[f2], r3, n.orientation, { ...i7, [u]: l2, [g2]: b4 }, [...o2, f2]);
    l2 = b4;
  }
  return null;
}
function U3(e2, t) {
  if (e2.type === "tab-layout") {
    if (e2.tabs.includes(t)) {
      let o2 = e2.tabs.filter((s) => s !== t);
      return o2.length === 0 ? structuredClone(J3) : { type: "tab-layout", tabs: o2 };
    }
    return structuredClone(e2);
  }
  let n = structuredClone(e2), r3 = n.children.findIndex((o2) => o2.type === "tab-layout" ? o2.tabs.includes(t) : false);
  if (r3 !== -1) {
    let o2 = n.children[r3];
    if (o2.tabs.length === 1) {
      let s = n.children.filter((u, g2) => g2 !== r3), a = lt2(n.sizes, r3);
      if (s.length === 1) return s[0];
      n.children = s, n.sizes = a;
    } else o2.tabs.splice(o2.tabs.indexOf(t), 1), o2.selected && o2.selected >= o2.tabs.length && o2.selected--;
    return n;
  }
  let _3 = false, i7 = n.children.map((o2) => {
    if (o2.type === "split-layout") {
      let s = U3(o2, t);
      return s !== o2 && (_3 = true), s;
    }
    return o2;
  });
  return _3 && (n.children = i7), n;
}
function lt2(e2, t) {
  let n = [], r3 = e2[t], _3 = 0;
  for (let i7 = 0; i7 < e2.length; i7++) i7 !== t && (_3 += e2[i7]);
  for (let i7 = 0; i7 < e2.length; i7++) if (i7 !== t) {
    let o2 = e2[i7] / _3;
    n.push(e2[i7] + r3 * o2);
  }
  return n;
}
function A3(e2, t, n, r3) {
  let _3 = (c2) => ({ type: "tab-layout", tabs: [c2] });
  if (n.length === 0) {
    if (e2.type === "tab-layout") return { type: "tab-layout", tabs: [t, ...e2.tabs] };
    if (r3) return { type: "split-layout", orientation: r3, children: [_3(t), e2], sizes: [0.5, 0.5] };
    {
      let c2 = [...e2.children, _3(t)], l2 = [...e2.sizes, Z2(c2.length)];
      return { ...e2, children: c2, sizes: N3(l2) };
    }
  }
  let [i7, ...o2] = n;
  if (r3 && o2.length === 0) {
    if (e2.type === "split-layout" && e2.orientation === r3) {
      let l2 = [...e2.children];
      l2.splice(i7, 0, _3(t));
      let d3 = [...e2.sizes];
      return d3.splice(i7, 0, Z2(l2.length)), { ...e2, children: l2, sizes: N3(d3) };
    }
    let c2 = i7 === 0 ? [_3(t), e2] : [e2, _3(t)];
    return { type: "split-layout", orientation: r3, children: c2, sizes: [0.5, 0.5] };
  }
  if (e2.type === "tab-layout") {
    if (o2.length === 0 && r3 === void 0 && i7 >= 0 && i7 <= e2.tabs.length) {
      let c2 = [...e2.tabs];
      return c2.splice(i7, 0, t), { ...e2, tabs: c2 };
    }
    return A3({ type: "split-layout", orientation: r3 || "horizontal", children: [e2], sizes: [1] }, t, n, r3);
  }
  if (o2.length === 0 || i7 === e2.children.length) {
    if (r3 && e2.children[i7]) {
      let d3 = { type: "split-layout", orientation: r3, children: [_3(t), e2.children[i7]], sizes: [0.5, 0.5] }, f2 = [...e2.children];
      return f2[i7] = d3, { ...e2, children: f2, sizes: N3(e2.sizes) };
    }
    let c2 = [...e2.children];
    c2.splice(i7, 0, _3(t));
    let l2 = [...e2.sizes];
    return l2.splice(i7, 0, Z2(c2.length)), { ...e2, children: c2, sizes: N3(l2) };
  }
  let s = e2.children[i7], a = s.type === "tab-layout" && o2.length > 0 && r3 !== void 0 ? e2.orientation === "horizontal" ? "vertical" : "horizontal" : r3, u = A3(s, t, o2, a), g2 = [...e2.children];
  return g2[i7] = u, { ...e2, children: g2 };
}
function Z2(e2) {
  return 1 / Math.max(1, e2 - 1);
}
function N3(e2) {
  let t = e2.reduce((n, r3) => n + r3, 0);
  return !Number.isFinite(t) || t <= 0 ? e2.map(() => 1 / e2.length) : e2.map((n) => n / t);
}
function Y3(e2, t, n, r3 = M3) {
  let _3 = structuredClone(e2), i7 = _3, o2 = { horizontal: n || 0, vertical: n || 0 };
  for (let s = 0; s < t.length - 1; s++) i7.type === "split-layout" && (o2[i7.orientation] /= i7.sizes[t[s]], i7 = i7.children[t[s]]);
  if (i7.type === "split-layout") if (n === void 0) i7.sizes = i7.sizes.map((s) => 1 / i7.sizes.length);
  else {
    let s = o2[i7.orientation], a = t[t.length - 1];
    a < i7.sizes.length - 1 && (i7.sizes = ut2(r3, i7.sizes, a, s));
  }
  return _3;
}
function ut2(e2, t, n, r3) {
  let _3 = [...t], i7 = 0;
  for (let s = 0; s <= n; s++) i7 += t[s];
  let o2 = 0;
  for (let s = n + 1; s < t.length; s++) o2 += t[s];
  r3 = Math.sign(r3) * Math.min(Math.abs(r3), (1 - e2.MINIMUM_REDISTRIBUTION_SIZE_THRESHOLD) * (r3 > 0 ? i7 : o2));
  for (let s = 0; s <= n; s++) {
    let a = t[s] / i7;
    _3[s] = t[s] - r3 * a;
  }
  for (let s = n + 1; s < t.length; s++) {
    let a = t[s] / o2;
    _3[s] = t[s] + r3 * a;
  }
  return _3;
}
function Ie(e2, t, n, r3) {
  let _3 = parseFloat(n.paddingLeft), i7 = parseFloat(n.paddingTop), o2 = t.width - _3 - parseFloat(n.paddingRight), s = t.height - i7 - parseFloat(n.paddingBottom), a = _3 + e2.col_start * o2, u = i7 + e2.row_start * s, g2 = (e2.col_end - e2.col_start) * o2, c2 = (e2.row_end - e2.row_start) * s;
  if (r3) {
    let l2 = parseFloat(r3.marginTop), d3 = parseFloat(r3.marginRight), f2 = parseFloat(r3.marginBottom), b4 = parseFloat(r3.marginLeft);
    g2 -= b4 + d3, c2 -= l2 + f2;
  }
  return { x: a, y: u, width: g2, height: c2 };
}
function gt2(e2, t, n, r3, _3 = M3, i7) {
  if (!r3) return `:host ::slotted([${_3.CHILD_ATTRIBUTE_NAME}="${e2}"]){display:none;}`;
  let o2 = Ie(r3.view_window, t, n, i7), s = `display:flex;position:absolute!important;z-index:2;top:${o2.y}px;left:${o2.x}px;height:${o2.height}px;width:${o2.width}px;`;
  return `::slotted([${_3.CHILD_ATTRIBUTE_NAME}="${e2}"]){${s}}`;
}
function te3(e2) {
  if (e2.type === "tab-layout") return e2.selected = e2.selected || 0, e2;
  let t = [], n = [];
  for (let r3 = 0; r3 < e2.children.length; r3++) {
    let _3 = e2.children[r3], i7 = e2.sizes[r3], o2 = te3(_3);
    if (o2.type === "split-layout" && o2.orientation === e2.orientation) for (let s = 0; s < o2.children.length; s++) t.push(o2.children[s]), n.push(o2.sizes[s] * i7);
    else t.push(o2), n.push(i7);
  }
  return t.length === 1 ? t[0] : { type: "split-layout", orientation: e2.orientation, children: t, sizes: n };
}
function dt2(e2, t) {
  return Se2(e2, t, []);
}
function Se2(e2, t, n) {
  if (t.type === "tab-layout") return t.tabs.includes(e2) ? n : null;
  for (let r3 = 0; r3 < t.children.length; r3++) {
    let _3 = Se2(e2, t.children[r3], [...n, r3]);
    if (_3) return _3;
  }
  return null;
}
function ft2(e2) {
  let t = {};
  return Ee2(e2, t, [], null, { row_start: 0, row_end: 1, col_start: 0, col_end: 1 }), t;
}
function Ee2(e2, t, n, r3, _3) {
  if (e2.type === "tab-layout") {
    let g2 = e2.selected ?? 0, c2 = e2.tabs[g2], l2 = (_3.col_start + _3.col_end) / 2, d3 = (_3.row_start + _3.row_end) / 2;
    t[c2] = { type: "layout-path", layout: e2, slot: c2, path: n, view_window: _3, is_edge: false, column: l2, row: d3, column_offset: 0.5, row_offset: 0.5, orientation: r3 || "horizontal" };
    return;
  }
  let i7 = e2.orientation === "vertical", o2 = i7 ? "row_start" : "col_start", s = i7 ? "row_end" : "col_end", a = _3[o2], u = _3[s] - _3[o2];
  for (let g2 = 0; g2 < e2.children.length; g2++) {
    let c2 = a + u * e2.sizes[g2], l2 = { ..._3, [o2]: a, [s]: c2 };
    Ee2(e2.children[g2], t, [...n, g2], e2.orientation, l2), a = c2;
  }
}
var bt2 = class {
  constructor(e2, t, n) {
    this.S = e2, this.P = t, this.g = n;
  }
  #n = false;
  #e = [];
  #t = null;
  #r = 0;
  run(e2, t, n) {
    return new Promise((r3, _3) => {
      this.#e.push({ layout: e2, fn: t, overlay: n, resolve: r3, reject: _3 }), this.#n || this.#_();
    });
  }
  resume() {
    if (this.#t) {
      let e2 = this.#t;
      this.#t = null, e2();
    }
  }
  cancelPending() {
    this.#r++;
    let e2 = this.#e;
    this.#e = [];
    for (let t of e2) t.resolve();
  }
  async #_() {
    this.#n = true;
    try {
      for (; this.#e.length > 0; ) {
        let e2 = this.#e;
        this.#e = [];
        let t = this.#r, n = e2[e2.length - 1];
        this.#i(n.layout, n.overlay) || await new Promise((_3) => {
          this.#t = _3;
        });
        let r3 = t !== this.#r;
        for (let _3 of e2) try {
          r3 || _3.fn(), _3.resolve();
        } catch (i7) {
          _3.reject(i7);
        }
      }
    } finally {
      this.#n = false;
    }
  }
  #i(e2, t) {
    this.g?.();
    let n = { calculatePresizePaths: () => ft2(e2), overlay: t }, r3 = new CustomEvent(this.P, { cancelable: true, detail: n });
    return this.S.dispatchEvent(r3);
  }
};
function xe2(e2, t, n, r3, _3, i7, o2 = M3) {
  if (e2 < o2.SPLIT_ROOT_EDGE_TOLERANCE) return F3(n, r3, _3, [0], true, "horizontal");
  if (e2 > 1 - o2.SPLIT_ROOT_EDGE_TOLERANCE) return F3(n, r3, _3, _3.path.length > 0 ? _3.path : [1], false, "horizontal");
  if (t < o2.SPLIT_ROOT_EDGE_TOLERANCE) return F3(n, r3, _3, [0], true, "vertical");
  if (t > 1 - o2.SPLIT_ROOT_EDGE_TOLERANCE) return F3(n, r3, _3, _3.path.length > 0 ? _3.path : [1], false, "vertical");
  let s = _3.column_offset < o2.SPLIT_EDGE_TOLERANCE || _3.column_offset > 1 - o2.SPLIT_EDGE_TOLERANCE, a = _3.row_offset < o2.SPLIT_EDGE_TOLERANCE || _3.row_offset > 1 - o2.SPLIT_EDGE_TOLERANCE;
  if (s && a) {
    let u = Math.abs(_3.column_offset - 0.5), g2 = Math.abs(_3.row_offset - 0.5), c2 = (i7?.width || 1) * (_3.view_window.col_end - _3.view_window.col_start), l2 = (i7?.height || 1) * (_3.view_window.row_end - _3.view_window.row_start), d3 = c2 / 2 - u * c2 < l2 / 2 - g2 * l2;
    return G3(n, r3, _3, d3 ? _3.column_offset < o2.SPLIT_EDGE_TOLERANCE : _3.row_offset < o2.SPLIT_EDGE_TOLERANCE, d3 ? "horizontal" : "vertical");
  }
  return s ? G3(n, r3, _3, _3.column_offset < o2.SPLIT_EDGE_TOLERANCE, "horizontal") : a ? G3(n, r3, _3, _3.row_offset < o2.SPLIT_EDGE_TOLERANCE, "vertical") : { ..._3, path: [..._3.path, 0] };
}
function F3(e2, t, n, r3, _3, i7) {
  return G3(e2, t, { ...n, path: r3, orientation: i7 }, _3, i7);
}
function G3(e2, t, n, r3, _3) {
  let i7;
  if (n.orientation === _3) if (n.path.length === 0) i7 = [r3 ? 0 : 1];
  else {
    let a = n.path[n.path.length - 1];
    i7 = [...n.path.slice(0, -1), r3 ? a : a + 1];
  }
  else i7 = [...n.path, r3 ? 0 : 1];
  let o2 = A3(e2, t, i7, _3), s = pt2(o2, i7);
  return { ...n, path: i7, slot: n.slot, is_edge: true, orientation: _3, view_window: s };
}
function pt2(e2, t) {
  let n = { row_start: 0, row_end: 1, col_start: 0, col_end: 1 }, r3 = e2;
  for (let _3 of t) {
    if (r3.type === "tab-layout") break;
    let i7 = Math.min(_3, r3.children.length - 1), o2 = r3.orientation === "vertical", s = o2 ? "row_start" : "col_start", a = o2 ? "row_end" : "col_end", u = n[a] - n[s], g2 = r3.sizes.slice(0, i7).reduce((c2, l2) => c2 + l2 * u, n[s]);
    n = { ...n, [s]: g2, [a]: g2 + u * r3.sizes[i7] }, r3 = r3.children[i7];
  }
  return n;
}
var wt2 = class {
  constructor(e2) {
    this.p = e2;
  }
  async set(e2, { slot: t }, n = this.p.physics.OVERLAY_CLASSNAME, r3 = this.p.physics.OVERLAY_DEFAULT) {
    let _3 = this.p, i7 = U3(_3.panel, t), o2 = `:scope > [${_3.physics.CHILD_ATTRIBUTE_NAME}="${t}"]`, s = _3.querySelector(o2);
    s && s.classList.add(n);
    let [a, u, g2, c2] = _3.relativeCoordinates(e2, true), l2 = T3(a, u, i7);
    l2 && (l2 = xe2(a, u, i7, t, l2, g2, _3.physics));
    let d3 = l2 ? { slot: t, path: l2 } : null;
    await _3.presizeQueue.run(i7, () => {
      if (r3 === "grid" && l2) {
        let p2 = [t, l2?.slot], I3 = R3(i7, p2, _3.physics);
        _3.stylesheet.replaceSync(I3);
      } else if (r3 === "absolute") {
        let p2 = R3(i7, void 0, _3.physics);
        for (; s?.tagName === "SLOT" && s; ) s = s.assignedElements()[0];
        let I3 = s ? getComputedStyle(s) : void 0, S4 = gt2(t, g2, c2, l2, _3.physics, I3);
        _3.stylesheet.replaceSync([p2, S4].join(`
`));
      }
    }, d3);
    let f2 = `${_3.physics.CUSTOM_EVENT_NAME_PREFIX}-before-update`, b4 = new CustomEvent(f2, { detail: i7 });
    _3.dispatchEvent(b4);
  }
  async clear(e2, { slot: t }, n = this.p.physics.OVERLAY_CLASSNAME) {
    let r3 = this.p, _3 = `:scope > [${r3.physics.CHILD_ATTRIBUTE_NAME}="${t}"]`, i7 = r3.querySelector(_3), o2 = r3.panel;
    if (e2 !== null) {
      let s = U3(r3.panel, t), [a, u, g2] = r3.relativeCoordinates(e2, false), c2 = T3(a, u, s);
      if (c2) {
        let l2 = xe2(a, u, s, t, c2, g2, r3.physics), d3 = l2.is_edge ? l2.orientation : void 0;
        o2 = A3(s, t, l2.path, d3);
      }
    }
    await r3.restore(o2), i7?.classList.remove(n);
  }
};
var ke2 = class extends HTMLElement {
  s;
  n;
  i;
  a;
  d;
  u;
  h;
  o;
  t;
  l;
  E;
  f;
  L;
  constructor() {
    super(), this.t = M3, this.n = structuredClone(J3), this.i = this.n, this.s = this.attachShadow({ mode: "open" }), this.s.innerHTML = "<slot></slot>", this.a = new CSSStyleSheet(), this.d = new CSSStyleSheet(), this.h = false;
    let e2 = `${this.t.CUSTOM_EVENT_NAME_PREFIX}-before-resize`;
    this.l = new bt2(this, e2, () => {
      this.o = void 0;
    }), this.E = new wt2(this.create_overlay_host()), this.s.adoptedStyleSheets = [this.a, this.d];
  }
  connectedCallback() {
    this.L ??= new ResizeObserver(() => {
      this.o = void 0;
    }), this.L.observe(this), this.addEventListener("dblclick", this.onDblClick), this.addEventListener("pointerdown", this.onPointerDown), this.addEventListener("pointerup", this.onPointerUp), this.addEventListener("pointermove", this.onPointerMove), this.addEventListener("pointercancel", this.onPointerCancel), this.addEventListener("lostpointercapture", this.onPointerCancel), this.update_touch_listener();
  }
  disconnectedCallback() {
    this.L?.disconnect(), this.removeEventListener("dblclick", this.onDblClick), this.removeEventListener("pointerdown", this.onPointerDown), this.removeEventListener("pointerup", this.onPointerUp), this.removeEventListener("pointermove", this.onPointerMove), this.removeEventListener("pointercancel", this.onPointerCancel), this.removeEventListener("lostpointercapture", this.onPointerCancel), this.update_touch_listener();
  }
  calculateIntersect = (e2) => {
    let [t, n, r3] = this.relativeCoordinates(e2, false);
    return T3(t, n, this.n);
  };
  calculatePath = (e2) => dt2(e2, this.n);
  setOverlayState = async (e2, t, n, r3) => {
    await this.E.set(e2, t, n, r3);
  };
  clearOverlayState = async (e2, t, n) => {
    await this.E.clear(e2, t, n);
  };
  insertPanel = async (e2, t = [], n) => {
    let r3;
    typeof n == "boolean" && n ? r3 = "horizontal" : typeof n == "string" && (r3 = n), await this.restore(A3(this.i, e2, t, r3));
  };
  removePanel = async (e2) => {
    await this.restore(U3(this.i, e2));
  };
  select = async (e2) => {
    let t = structuredClone(this.i), n = this.getPanel(e2, t);
    if (!n) return;
    let r3 = n.tabs.indexOf(e2);
    r3 !== -1 && n.selected !== r3 && (n.selected = r3, await this.restore(t));
    let _3 = `${this.t.CUSTOM_EVENT_NAME_PREFIX}-select`;
    this.dispatchEvent(new CustomEvent(_3, { detail: { name: e2 } }));
  };
  getPanel = (e2, t = this.n) => {
    if (t.type === "tab-layout") return t.tabs.includes(e2) ? t : null;
    for (let n of t.children) {
      let r3 = this.getPanel(e2, n);
      if (r3) return r3;
    }
    return null;
  };
  clear = async () => {
    await this.restore(J3);
  };
  maximize = async (e2) => {
    if (!this.getPanel(e2, this.i)) return;
    let t = { type: "tab-layout", tabs: [e2], selected: 0 };
    await this.l.run(t, () => {
      this.f = e2, this.a.replaceSync(at2(e2, this.t));
    });
  };
  minimize = async () => {
    this.f !== void 0 && await this.l.run(this.i, () => {
      this.f = void 0, this.a.replaceSync(R3(this.n, void 0, this.t));
    });
  };
  restoreSync = (e2, t = false) => {
    this.l.cancelPending(), this.o = void 0, this.f = void 0, this.n = t ? e2 : te3(e2), this.i = this.n;
    let n = R3(this.n, void 0, this.t);
    this.a.replaceSync(n);
    let r3 = `${this.t.CUSTOM_EVENT_NAME_PREFIX}-update`, _3 = new CustomEvent(r3, { detail: this.n });
    this.dispatchEvent(_3);
  };
  restore = async (e2, t = false) => {
    let n = t ? e2 : te3(e2);
    this.i = n, await this.l.run(n, () => {
      this.f = void 0, this.n = n;
      let r3 = R3(this.n, void 0, this.t);
      this.a.replaceSync(r3);
      let _3 = `${this.t.CUSTOM_EVENT_NAME_PREFIX}-update`, i7 = new CustomEvent(_3, { detail: this.n });
      this.dispatchEvent(i7);
    });
  };
  resumeResize = () => {
    this.l.resume();
  };
  save = () => structuredClone(this.n);
  restorePhysics(e2) {
    this.t = Object.freeze({ ...this.t, ...e2 }), this.update_touch_listener();
  }
  savePhysics() {
    return this.t;
  }
  relativeCoordinates = (e2, t = true) => {
    (t || !this.o) && (this.o = { box: this.getBoundingClientRect(), style: getComputedStyle(this) });
    let n = this.o.box, r3 = this.o.style, _3 = parseFloat(r3.paddingLeft), i7 = parseFloat(r3.paddingTop), o2 = n.width - _3 - parseFloat(r3.paddingRight), s = n.height - i7 - parseFloat(r3.paddingBottom), a = e2.clientX - n.left - _3, u = e2.clientY - n.top - i7, g2 = Math.max(0, Math.min(1, a / o2)), c2 = Math.max(0, Math.min(1, u / s));
    return [g2, c2, n, r3];
  };
  realCoordinates = (e2, t) => {
    this.o || (this.o = { box: this.getBoundingClientRect(), style: getComputedStyle(this) });
    let n = this.o.box, r3 = this.o.style, _3;
    t && (_3 = getComputedStyle(t));
    let i7 = Ie(e2, n, r3, _3);
    return new DOMRect(n.left + i7.x, n.top + i7.y, i7.width, i7.height);
  };
  diffCoordinates = (e2, t) => {
    let [n, r3, _3] = this.relativeCoordinates(e2, false), i7 = (n - t.column) * _3.width, o2 = (r3 - t.row) * _3.height;
    return Math.sqrt(i7 ** 2 + o2 ** 2);
  };
  create_overlay_host() {
    let e2 = this;
    return { get panel() {
      return e2.i;
    }, get physics() {
      return e2.t;
    }, get stylesheet() {
      return e2.a;
    }, get presizeQueue() {
      return e2.l;
    }, relativeCoordinates: (t, n) => e2.relativeCoordinates(t, n), restore: (t, n) => e2.restore(t, n), querySelector: (t) => e2.querySelector(t), dispatchEvent: (t) => e2.dispatchEvent(t) };
  }
  onDblClick = async (e2) => {
    let [t, n, r3] = this.relativeCoordinates(e2, false), _3 = T3(t, n, this.n, { rect: r3, size: this.t.GRID_DIVIDER_SIZE });
    if (_3?.type === "horizontal" || _3?.type === "vertical") {
      let i7 = Y3(this.i, _3.path, void 0);
      await this.restore(i7, true);
    }
  };
  hit_divider(e2, t) {
    if (this.t.GRID_DIVIDER_CHECK_TARGET && t !== this) return null;
    let [n, r3, _3] = this.relativeCoordinates(e2), i7 = this.t.GRID_DIVIDER_SIZE, o2 = T3(n, r3, this.n, { rect: _3, size: i7 });
    return o2 && o2.type !== "layout-path" ? [o2, n, r3] : null;
  }
  update_touch_listener() {
    this.isConnected && this.t.GRID_DIVIDER_TOUCH_RESIZE ? this.addEventListener("touchstart", this.onTouchStart, { passive: false }) : this.removeEventListener("touchstart", this.onTouchStart);
  }
  onTouchStart = (e2) => {
    let t = e2.changedTouches[0];
    e2.cancelable && t && this.hit_divider(t, e2.target) && e2.preventDefault();
  };
  onPointerDown = (e2) => {
    if (e2.button !== 0) return;
    let t = this.hit_divider(e2, e2.target);
    t && (this.u = [...t, e2.pointerId], this.setPointerCapture(e2.pointerId), e2.preventDefault());
  };
  onPointerCancel = async (e2) => {
    this.u?.[3] === e2.pointerId && (this.u = void 0, await this.restore(this.i, true));
  };
  onPointerMove = async (e2) => {
    if (this.u) {
      let [i7, o2] = this.relativeCoordinates(e2, false), [{ path: s, type: a }, u, g2] = this.u, c2 = a === "horizontal" ? u - i7 : g2 - o2, l2 = Y3(this.n, s, c2);
      await this.l.run(l2, () => {
        this.a.replaceSync(R3(l2, void 0, this.t));
      });
    }
    if (this.t.GRID_DIVIDER_CHECK_TARGET && e2.target !== this) {
      this.h && (this.h = false, this.d.replaceSync(""));
      return;
    }
    let [t, n, r3] = this.relativeCoordinates(e2, false), _3 = T3(t, n, this.n, { rect: r3, size: this.t.GRID_DIVIDER_SIZE });
    _3?.type === "vertical" ? (this.d.replaceSync(":host{cursor:row-resize"), this.h = true) : _3?.type === "horizontal" ? (this.d.replaceSync(":host{cursor:col-resize"), this.h = true) : this.h && (this.h = false, this.d.replaceSync(""));
  };
  onPointerUp = async (e2) => {
    let t = this.u;
    if (t) {
      this.u = void 0, this.releasePointerCapture(e2.pointerId);
      let [n, r3] = this.relativeCoordinates(e2, false), [{ path: _3, type: i7 }, o2, s] = t, a = i7 === "horizontal" ? o2 - n : s - r3, u = Y3(this.i, _3, a);
      await this.restore(u, true);
    }
  };
};
var mt = `
:host{box-sizing:border-box;flex-direction:column;pointer-events:none}
[part~="titlebar"]{height:24px;flex-shrink:0;user-select:none;overflow:hidden;touch-action:none}
[part~="container"]{flex:1 1 auto;min-height:0;pointer-events:auto}
[part~="title"]{flex:1 1 auto;pointer-events:none}
[part~="close"]{align-self:stretch}
:host([inactive]) [part~="container"]{display:none}
.tabs{display:grid;width:100%;height:100%}
.tabs slot[name="tab"]{display:grid;grid-row:1;pointer-events:auto}
.tabs regular-layout-tab{display:flex;overflow:hidden}
`;
var ht = `
	<div part="titlebar"><div class="tabs" part="titlebar-track"><slot name="tab"><regular-layout-tab></regular-layout-tab></slot></div></div>
	<div part="container"><slot></slot></div>
`;
var yt = (e2) => `"${e2.replace(/[\\"\n]/g, (t) => t === `
` ? "\\A " : `\\${t}`)}"`;
var vt = (e2) => `--regular-layout-${globalThis.CSS.escape(e2)}--title`;
var Re2 = class extends HTMLElement {
  s;
  v;
  b;
  e;
  _;
  T;
  r = null;
  connectedCallback() {
    this.v ??= new CSSStyleSheet(), this.v.replaceSync(mt), this.b ??= new CSSStyleSheet(), this.s ??= this.attachShadow({ mode: "open" }), this.s.adoptedStyleSheets = [this.v, this.b], this.s.innerHTML = ht, this.e = this.parentElement, this._ = this.s.children[0], this.T = this._.querySelector("regular-layout-tab"), this._.addEventListener("pointerdown", this.onPointerDown), this.addEventListener("pointermove", this.onPointerMove), this.addEventListener("pointerup", this.onPointerUp), this.addEventListener("pointercancel", this.onPointerCancel), this.addEventListener("lostpointercapture", this.onPointerCancel), this.e.addEventListener("regular-layout-update", this.drawTabs), this.e.addEventListener("regular-layout-before-update", this.drawTabs);
  }
  disconnectedCallback() {
    this._.removeEventListener("pointerdown", this.onPointerDown), this.removeEventListener("pointermove", this.onPointerMove), this.removeEventListener("pointerup", this.onPointerUp), this.removeEventListener("pointercancel", this.onPointerCancel), this.removeEventListener("lostpointercapture", this.onPointerCancel), this.e.removeEventListener("regular-layout-update", this.drawTabs), this.e.removeEventListener("regular-layout-before-update", this.drawTabs);
  }
  onPointerDown = (e2) => {
    if (e2.button === 0 && e2.target.part.contains("tab")) {
      let t = this.getAttribute(this.e.savePhysics().CHILD_ATTRIBUTE_NAME), n = this.e.calculateIntersect(e2);
      n && t ? (this.r = { path: { ...n, slot: t } }, this.setPointerCapture(e2.pointerId), e2.preventDefault()) : this.r = null;
    }
  };
  onPointerMove = (e2) => {
    if (this.r) {
      let t = this.e.savePhysics();
      if (!this.r.moved && this.e.diffCoordinates(e2, this.r.path) <= t.MIN_DRAG_DISTANCE) return;
      this.r.moved = true, this.e.setOverlayState(e2, this.r.path);
    }
  };
  onPointerUp = (e2) => {
    let t = this.r;
    this.r = null, t?.moved && this.e.clearOverlayState(e2, t.path);
  };
  onPointerCancel = (e2) => {
    let t = this.r;
    this.r = null, t?.moved && this.e.clearOverlayState(null, t.path);
  };
  drawTabs = (e2) => {
    let t = this.e.savePhysics().CHILD_ATTRIBUTE_NAME, n = this.getAttribute(t);
    if (!n) return;
    let r3 = this.e.getPanel(n, e2.detail);
    r3 || (r3 = { type: "tab-layout", tabs: [n], selected: 0 });
    let _3 = r3.tabs.indexOf(n), i7 = (r3.selected ?? 0) === _3;
    this.toggleAttribute("inactive", !i7), this.T.populate(this.e, r3, _3), this.drawTab(n, _3, r3.tabs.length);
  };
  drawTab = (e2, t, n) => {
    this.b.replaceSync([`.tabs{grid-template-columns:repeat(${n},var(--rl-tab-width,1fr))}`, `.tabs slot[name="tab"]{grid-column:${t + 1}}`, `[part~="title"]::before{content:var(${vt(e2)}, ${yt(e2)})}`].join(`
`));
  };
};
var Te2 = class extends HTMLElement {
  e;
  c;
  m;
  populate = (e2, t, n) => {
    if (this.setAttribute(e2.savePhysics().CHILD_ATTRIBUTE_NAME, t.tabs[n]), this.c) (n === t.selected != (n === this.c?.selected) || this.c?.tabs[n] !== t.tabs[n]) && (t.selected === n ? (this.children[1].part.add("active-close"), this.part.add("active-tab")) : (this.children[1].part.remove("active-close"), this.part.remove("active-tab")));
    else {
      let r3 = t.selected === n, _3 = r3 ? "active-close close" : "close";
      this.innerHTML = `<div part="title"></div><button part="${_3}"></button>`, r3 ? this.part.add("tab", "active-tab") : this.part.add("tab"), this.addEventListener("pointerdown", this.onTabClick), this.children[1].addEventListener("pointerdown", this.onTabClose);
    }
    this.c = t, this.e = e2, this.m = n;
  };
  onTabClose = (e2) => {
    e2 instanceof PointerEvent && e2?.button !== 0 || this.c !== void 0 && this.m !== void 0 && this.e?.removePanel(this.c.tabs[this.m]);
  };
  onTabClick = (e2) => {
    e2.button === 0 && this.c !== void 0 && this.m !== void 0 && this.e?.select(this.c.tabs[this.m]);
  };
};
var xt = [["regular-layout", ke2], ["regular-layout-frame", Re2], ["regular-layout-tab", Te2]];
function Me2(e2 = customElements) {
  for (let [t, n] of xt) e2.get(t) || e2.define(t, n);
}
Me2();
var Pe2 = 'var Rt=Object.defineProperty;var Et=(i,t)=>{for(var e in t)Rt(i,e,{get:t[e],enumerable:!0})};var $={};Et($,{Client:()=>C,Formatter:()=>E,GenericSQLVirtualServerModel:()=>U,PerspectiveDebugPluginElement:()=>B,PerspectiveViewerElement:()=>H,ProxySession:()=>P,Table:()=>z,View:()=>x,VirtualDataSlice:()=>O,VirtualServer:()=>V,css_gradient:()=>Pt,css_palette:()=>zt,date_format_modifiers:()=>Ot,default:()=>At,formatter:()=>jt,getColumnConfigDefaults:()=>Mt,getPluginConfigDefaults:()=>qt,get_wasm_module:()=>Dt,get_worker_url:()=>Lt,has_date_format_shape:()=>Nt,init:()=>Wt,initSync:()=>le,parse_css_color:()=>Ut,parse_css_gradient:()=>Bt,parse_css_palette:()=>Ht,plugin_utils:()=>Vt,registerPlugin:()=>$t,setColumnConfigDefaults:()=>Gt,setPluginConfigDefaults:()=>Jt,source_column:()=>Xt});function rt(i,t){let e=new Array(t.length),n=0;for(let _=0;_<t.length;_++)e[_]=i.substring(n,t[_]),n=t[_];return e}function _t(i,t){let e=new Array(t.length),n=0;for(let _=0;_<t.length;_++)e[_]=i.substring(n,t[_]),n=t[_];return e}function ot(i,t){try{for(let e of i.formatToParts(t))if(e.type==="timeZoneName")return e.value}catch{return}}function it(i,t,e){try{let n=Temporal.Instant.fromEpochMilliseconds(t).toZonedDateTimeISO(i),_=n.add({nanoseconds:1}).getTimeZoneTransition("previous"),o=n.getTimeZoneTransition("next");return e[0]=n.offsetNanoseconds/1e9,e[1]=_===null?-1/0:_.epochMilliseconds,e[2]=o===null?1/0:o.epochMilliseconds,!0}catch{return!1}}var ct=window.ResizeObserver;var st=window.IntersectionObserver;function at(i,t){if(!globalThis.ClipboardItem||!globalThis.navigator?.clipboard?.write)throw new Error("Clipboard API unavailable");return navigator.clipboard.write([new ClipboardItem({[i]:t})])}function ut(i,t,e,n,_){if(customElements.get(t)){console.warn(`Custom element "${t}" is already registered; skipping duplicate registration (Perspective was loaded more than once on this page).`);return}let o=i[e],s=o.prototype;class a extends HTMLElement{constructor(){super(),this._instance=new o(this)}}let f=Object.getOwnPropertyNames(s);for(let l of f)"get"in Object.getOwnPropertyDescriptor(s,l)?Object.defineProperty(a.prototype,l,{get:function(){return this._instance[l]}}):Object.defineProperty(a.prototype,l,{value:function(...m){return this._instance[l].call(this._instance,...m)}});for(let l of n)Object.defineProperty(a,l,{value:function(...m){return i[l].call(i,...m)}});for(let l of _)Object.defineProperty(a,l,{get:function(){return i[l].call(i)}});customElements.define(t,a)}function gt(i){customElements.get(i)||customElements.define(i,class extends HTMLElement{})}var C=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,X.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,X.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_client_free(t,0)}__getClassname(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.client___getClassname(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}__unsafe_open_view(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w,_=r.client___unsafe_open_view(this.__wbg_ptr,e,n);return x.__wrap(_)}get_hosted_table_metadata(){return r.client_get_hosted_table_metadata(this.__wbg_ptr)}get_hosted_table_names(){return r.client_get_hosted_table_names(this.__wbg_ptr)}get_metadata(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.client_get_metadata(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=c().getInt32(_+8,!0);if(n)throw p(e);return p(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}get_name(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.client_get_name(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}get_server_metadata(){return r.client_get_server_metadata(this.__wbg_ptr)}get_server_name(){return r.client_get_server_name(this.__wbg_ptr)}handle_error(t,e){let n=v(t,r.__wbindgen_export,r.__wbindgen_export2),_=w;return r.client_handle_error(this.__wbg_ptr,n,_,u(e)?0:d(e))}handle_response(t){return r.client_handle_response(this.__wbg_ptr,t)}join(t,e,n,_){let o=v(n,r.__wbindgen_export,r.__wbindgen_export2),s=w;return r.client_join(this.__wbg_ptr,t,e,o,s,u(_)?0:d(_))}constructor(t,e,n){try{let a=r.__wbindgen_add_to_stack_pointer(-16);r.client_new(a,t,u(e)?0:d(e),u(n)?0:d(n));var _=c().getInt32(a+0,!0),o=c().getInt32(a+4,!0),s=c().getInt32(a+8,!0);if(s)throw p(o);return this.__wbg_ptr=_>>>0,X.register(this,this.__wbg_ptr,this),this}finally{r.__wbindgen_add_to_stack_pointer(16)}}new_proxy_session(t){let e=r.client_new_proxy_session(this.__wbg_ptr,t);return P.__wrap(e)}on_error(t){return r.client_on_error(this.__wbg_ptr,t)}on_hosted_tables_update(t,e){return r.client_on_hosted_tables_update(this.__wbg_ptr,t,u(e)?0:d(e))}open_table(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;return r.client_open_table(this.__wbg_ptr,e,n)}remove_hosted_tables_update(t){return r.client_remove_hosted_tables_update(this.__wbg_ptr,t)}system_info(){return r.client_system_info(this.__wbg_ptr)}table(t,e){return r.client_table(this.__wbg_ptr,t,u(e)?0:d(e))}terminate(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.client_terminate(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=c().getInt32(_+8,!0);if(n)throw p(e);return p(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(C.prototype[Symbol.dispose]=C.prototype.free);var E=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,dt.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,dt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_formatter_free(t,0)}format(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.formatter_format(o,this.__wbg_ptr,t);var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),_}finally{r.__wbindgen_add_to_stack_pointer(16)}}format_column(t){let e=It(t,r.__wbindgen_export),n=w;return r.formatter_format_column(this.__wbg_ptr,e,n)}format_strings(t){let e=It(t,r.__wbindgen_export),n=w;return r.formatter_format_strings(this.__wbg_ptr,e,n)}};Symbol.dispose&&(E.prototype[Symbol.dispose]=E.prototype.free);var U=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,wt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_genericsqlvirtualservermodel_free(t,0)}expressionDescribe(t,e){try{let f=r.__wbindgen_add_to_stack_pointer(-16),l=v(t,r.__wbindgen_export,r.__wbindgen_export2),m=w,h=v(e,r.__wbindgen_export,r.__wbindgen_export2),y=w;r.genericsqlvirtualservermodel_expressionDescribe(f,this.__wbg_ptr,l,m,h,y);var n=c().getInt32(f+0,!0),_=c().getInt32(f+4,!0),o=c().getInt32(f+8,!0),s=c().getInt32(f+12,!0);if(s)throw p(o);var a=g(n,_);return n!==0&&r.__wbindgen_export6(n,_,1),a}finally{r.__wbindgen_add_to_stack_pointer(16)}}expressionsDescribe(t,e){try{let f=r.__wbindgen_add_to_stack_pointer(-16),l=v(t,r.__wbindgen_export,r.__wbindgen_export2),m=w;r.genericsqlvirtualservermodel_expressionsDescribe(f,this.__wbg_ptr,l,m,e);var n=c().getInt32(f+0,!0),_=c().getInt32(f+4,!0),o=c().getInt32(f+8,!0),s=c().getInt32(f+12,!0);if(s)throw p(o);var a=g(n,_);return n!==0&&r.__wbindgen_export6(n,_,1),a}finally{r.__wbindgen_add_to_stack_pointer(16)}}getHostedTables(){try{let s=r.__wbindgen_add_to_stack_pointer(-16);r.genericsqlvirtualservermodel_getHostedTables(s,this.__wbg_ptr);var t=c().getInt32(s+0,!0),e=c().getInt32(s+4,!0),n=c().getInt32(s+8,!0),_=c().getInt32(s+12,!0);if(_)throw p(n);var o=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}constructor(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.genericsqlvirtualservermodel_new(o,u(t)?0:d(t));var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return this.__wbg_ptr=e>>>0,wt.register(this,this.__wbg_ptr,this),this}finally{r.__wbindgen_add_to_stack_pointer(16)}}quoteEntity(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_quoteEntity(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}tableDescribe(t,e,n,_){try{let m=r.__wbindgen_add_to_stack_pointer(-16),h=v(t,r.__wbindgen_export,r.__wbindgen_export2),y=w;r.genericsqlvirtualservermodel_tableDescribe(m,this.__wbg_ptr,h,y,e,n,u(_)?16777215:_?1:0);var o=c().getInt32(m+0,!0),s=c().getInt32(m+4,!0),a=c().getInt32(m+8,!0),f=c().getInt32(m+12,!0);if(f)throw p(a);var l=g(o,s);return o!==0&&r.__wbindgen_export6(o,s,1),l}finally{r.__wbindgen_add_to_stack_pointer(16)}}tableMakeView(t,e,n,_,o){try{let h=r.__wbindgen_add_to_stack_pointer(-16),y=v(t,r.__wbindgen_export,r.__wbindgen_export2),k=w,j=v(e,r.__wbindgen_export,r.__wbindgen_export2),M=w;r.genericsqlvirtualservermodel_tableMakeView(h,this.__wbg_ptr,y,k,j,M,n,_,u(o)?16777215:o?1:0);var s=c().getInt32(h+0,!0),a=c().getInt32(h+4,!0),f=c().getInt32(h+8,!0),l=c().getInt32(h+12,!0);if(l)throw p(f);var m=g(s,a);return s!==0&&r.__wbindgen_export6(s,a,1),m}finally{r.__wbindgen_add_to_stack_pointer(16)}}tablePath(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=nt(t,r.__wbindgen_export),l=w;r.genericsqlvirtualservermodel_tablePath(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}tableSchema(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_tableSchema(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}tableSize(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_tableSize(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewCollapse(t,e,n){try{let l=r.__wbindgen_add_to_stack_pointer(-16),m=v(t,r.__wbindgen_export,r.__wbindgen_export2),h=w;r.genericsqlvirtualservermodel_viewCollapse(l,this.__wbg_ptr,m,h,e,n);var _=c().getInt32(l+0,!0),o=c().getInt32(l+4,!0),s=c().getInt32(l+8,!0),a=c().getInt32(l+12,!0);if(a)throw p(s);var f=g(_,o);return _!==0&&r.__wbindgen_export6(_,o,1),f}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewColumnSize(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_viewColumnSize(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewDelete(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_viewDelete(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewExpand(t,e,n){try{let l=r.__wbindgen_add_to_stack_pointer(-16),m=v(t,r.__wbindgen_export,r.__wbindgen_export2),h=w;r.genericsqlvirtualservermodel_viewExpand(l,this.__wbg_ptr,m,h,e,n);var _=c().getInt32(l+0,!0),o=c().getInt32(l+4,!0),s=c().getInt32(l+8,!0),a=c().getInt32(l+12,!0);if(a)throw p(s);var f=g(_,o);return _!==0&&r.__wbindgen_export6(_,o,1),f}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewGetData(t,e,n,_){try{let m=r.__wbindgen_add_to_stack_pointer(-16),h=v(t,r.__wbindgen_export,r.__wbindgen_export2),y=w;r.genericsqlvirtualservermodel_viewGetData(m,this.__wbg_ptr,h,y,e,n,_);var o=c().getInt32(m+0,!0),s=c().getInt32(m+4,!0),a=c().getInt32(m+8,!0),f=c().getInt32(m+12,!0);if(f)throw p(a);var l=g(o,s);return o!==0&&r.__wbindgen_export6(o,s,1),l}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewGetMinMax(t,e,n){try{let l=r.__wbindgen_add_to_stack_pointer(-16),m=v(t,r.__wbindgen_export,r.__wbindgen_export2),h=w,y=v(e,r.__wbindgen_export,r.__wbindgen_export2),k=w;r.genericsqlvirtualservermodel_viewGetMinMax(l,this.__wbg_ptr,m,h,y,k,n);var _=c().getInt32(l+0,!0),o=c().getInt32(l+4,!0),s=c().getInt32(l+8,!0),a=c().getInt32(l+12,!0);if(a)throw p(s);var f=g(_,o);return _!==0&&r.__wbindgen_export6(_,o,1),f}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewMakeTable(t,e,n,_,o){try{let h=r.__wbindgen_add_to_stack_pointer(-16),y=v(t,r.__wbindgen_export,r.__wbindgen_export2),k=w,j=v(e,r.__wbindgen_export,r.__wbindgen_export2),M=w;r.genericsqlvirtualservermodel_viewMakeTable(h,this.__wbg_ptr,y,k,j,M,n,_,o);var s=c().getInt32(h+0,!0),a=c().getInt32(h+4,!0),f=c().getInt32(h+8,!0),l=c().getInt32(h+12,!0);if(l)throw p(f);var m=g(s,a);return s!==0&&r.__wbindgen_export6(s,a,1),m}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewSchema(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_viewSchema(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewSetDepth(t,e,n){try{let l=r.__wbindgen_add_to_stack_pointer(-16),m=v(t,r.__wbindgen_export,r.__wbindgen_export2),h=w;r.genericsqlvirtualservermodel_viewSetDepth(l,this.__wbg_ptr,m,h,e,n);var _=c().getInt32(l+0,!0),o=c().getInt32(l+4,!0),s=c().getInt32(l+8,!0),a=c().getInt32(l+12,!0);if(a)throw p(s);var f=g(_,o);return _!==0&&r.__wbindgen_export6(_,o,1),f}finally{r.__wbindgen_add_to_stack_pointer(16)}}viewSize(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.genericsqlvirtualservermodel_viewSize(a,this.__wbg_ptr,f,l);var e=c().getInt32(a+0,!0),n=c().getInt32(a+4,!0),_=c().getInt32(a+8,!0),o=c().getInt32(a+12,!0);if(o)throw p(_);var s=g(e,n);return e!==0&&r.__wbindgen_export6(e,n,1),s}finally{r.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(U.prototype[Symbol.dispose]=U.prototype.free);var B=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,lt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_perspectivedebugpluginelement_free(t,0)}clear(){return r.perspectivedebugpluginelement_clear(this.__wbg_ptr)}get config_column_names(){return r.perspectivedebugpluginelement_config_column_names(this.__wbg_ptr)}connectedCallback(){r.perspectivedebugpluginelement_connectedCallback(this.__wbg_ptr)}delete(){return r.perspectivedebugpluginelement_delete(this.__wbg_ptr)}draw(t){return tt(t,x),r.perspectivedebugpluginelement_draw(this.__wbg_ptr,t.__wbg_ptr)}get min_config_columns(){return r.perspectivedebugpluginelement_min_config_columns(this.__wbg_ptr)}get name(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.perspectivedebugpluginelement_name(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}constructor(t){let e=r.perspectivedebugpluginelement_new(t);return this.__wbg_ptr=e>>>0,lt.register(this,this.__wbg_ptr,this),this}resize(){return r.perspectivedebugpluginelement_resize(this.__wbg_ptr)}restore(t){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.perspectivedebugpluginelement_restore(_,this.__wbg_ptr,u(t)?0:d(t));var e=c().getInt32(_+0,!0),n=c().getInt32(_+4,!0);if(n)throw p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}restyle(){r.perspectivedebugpluginelement_connectedCallback(this.__wbg_ptr)}save(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.perspectivedebugpluginelement_save(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=c().getInt32(_+8,!0);if(n)throw p(e);return p(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}get select_mode(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.perspectivedebugpluginelement_select_mode(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}update(t){return tt(t,x),r.perspectivedebugpluginelement_update(this.__wbg_ptr,t.__wbg_ptr)}};Symbol.dispose&&(B.prototype[Symbol.dispose]=B.prototype.free);var H=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,Y.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Y.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_perspectiveviewerelement_free(t,0)}__get_model(){let t=r.perspectiveviewerelement___get_model(this.__wbg_ptr);return i.__wrap(t)}addPanel(t,e){return r.perspectiveviewerelement_addPanel(this.__wbg_ptr,t,u(e)?0:d(e))}agentConfig(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_agentConfig(o,this.__wbg_ptr,t);var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}agentPrompt(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;return r.perspectiveviewerelement_agentPrompt(this.__wbg_ptr,e,n)}agentReset(){return r.perspectiveviewerelement_agentReset(this.__wbg_ptr)}connectedCallback(){try{let n=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_connectedCallback(n,this.__wbg_ptr);var t=c().getInt32(n+0,!0),e=c().getInt32(n+4,!0);if(e)throw p(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}copy(t){return r.perspectiveviewerelement_copy(this.__wbg_ptr,u(t)?0:d(t))}delete(){let t=this.__destroy_into_raw();return r.perspectiveviewerelement_delete(t)}download(t){return r.perspectiveviewerelement_download(this.__wbg_ptr,u(t)?0:d(t))}eject(t){return r.perspectiveviewerelement_eject(this.__wbg_ptr,u(t)?0:d(t))}export(t){return r.perspectiveviewerelement_export(this.__wbg_ptr,u(t)?0:d(t))}flush(){return r.perspectiveviewerelement_flush(this.__wbg_ptr)}getActivePanel(){return r.perspectiveviewerelement_getActivePanel(this.__wbg_ptr)}getAllPlugins(){return r.perspectiveviewerelement_getAllPlugins(this.__wbg_ptr)}getClient(t){return r.perspectiveviewerelement_getClient(this.__wbg_ptr,u(t)?0:d(t))}getEditPort(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_getEditPort(o,this.__wbg_ptr,u(t)?0:d(t));var e=c().getFloat64(o+0,!0),n=c().getInt32(o+8,!0),_=c().getInt32(o+12,!0);if(_)throw p(n);return e}finally{r.__wbindgen_add_to_stack_pointer(16)}}getPanelNames(){return r.perspectiveviewerelement_getPanelNames(this.__wbg_ptr)}getPlugin(t){try{let a=r.__wbindgen_add_to_stack_pointer(-16);var e=u(t)?0:v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;r.perspectiveviewerelement_getPlugin(a,this.__wbg_ptr,e,n);var _=c().getInt32(a+0,!0),o=c().getInt32(a+4,!0),s=c().getInt32(a+8,!0);if(s)throw p(o);return p(_)}finally{r.__wbindgen_add_to_stack_pointer(16)}}getRenderStats(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_getRenderStats(o,this.__wbg_ptr,u(t)?0:d(t));var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}getSelection(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_getSelection(o,this.__wbg_ptr,u(t)?0:d(t));var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}getTable(t){return r.perspectiveviewerelement_getTable(this.__wbg_ptr,u(t)?0:d(t))}getThemes(){return r.perspectiveviewerelement_getThemes(this.__wbg_ptr)}getView(t){return r.perspectiveviewerelement_getView(this.__wbg_ptr,u(t)?0:d(t))}getViewConfig(t){return r.perspectiveviewerelement_getViewConfig(this.__wbg_ptr,u(t)?0:d(t))}invalidate(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_invalidate(o,this.__wbg_ptr,u(t)?0:d(t));var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}invokeCommand(t,e){try{let o=r.__wbindgen_add_to_stack_pointer(-16),s=v(t,r.__wbindgen_export,r.__wbindgen_export2),a=w;r.perspectiveviewerelement_invokeCommand(o,this.__wbg_ptr,s,a,e);var n=c().getInt32(o+0,!0),_=c().getInt32(o+4,!0);if(_)throw p(n)}finally{r.__wbindgen_add_to_stack_pointer(16)}}load(t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_load(o,this.__wbg_ptr,t);var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}constructor(t){let e=r.perspectiveviewerelement_new(t);return this.__wbg_ptr=e>>>0,Y.register(this,this.__wbg_ptr,this),this}queryCommands(t,e,n,_){try{let f=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_queryCommands(f,this.__wbg_ptr,t,e,n,_);var o=c().getInt32(f+0,!0),s=c().getInt32(f+4,!0),a=c().getInt32(f+8,!0);if(a)throw p(s);return p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}removePanel(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;return r.perspectiveviewerelement_removePanel(this.__wbg_ptr,e,n)}reset(t,e){return r.perspectiveviewerelement_reset(this.__wbg_ptr,u(t)?16777215:t?1:0,u(e)?0:d(e))}resetError(){return r.perspectiveviewerelement_resetError(this.__wbg_ptr)}resetThemes(t){var e=u(t)?0:nt(t,r.__wbindgen_export),n=w;return r.perspectiveviewerelement_resetThemes(this.__wbg_ptr,e,n)}resize(t){return r.perspectiveviewerelement_resize(this.__wbg_ptr,u(t)?0:d(t))}restore(t,e){return r.perspectiveviewerelement_restore(this.__wbg_ptr,t,u(e)?0:d(e))}restoreWorkspace(t,e){return r.perspectiveviewerelement_restoreWorkspace(this.__wbg_ptr,t,u(e)?0:d(e))}restyleElement(){return r.perspectiveviewerelement_restyleElement(this.__wbg_ptr)}save(t){return r.perspectiveviewerelement_save(this.__wbg_ptr,u(t)?0:d(t))}saveWorkspace(t){return r.perspectiveviewerelement_saveWorkspace(this.__wbg_ptr,u(t)?0:d(t))}setActivePanel(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;return r.perspectiveviewerelement_setActivePanel(this.__wbg_ptr,e,n)}setAutoPause(t){return r.perspectiveviewerelement_setAutoPause(this.__wbg_ptr,t)}setAutoSize(t){r.perspectiveviewerelement_setAutoSize(this.__wbg_ptr,t)}setCommandSchema(t,e){try{let s=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_setCommandSchema(s,this.__wbg_ptr,u(t)?0:d(t),u(e)?0:d(e));var n=c().getInt32(s+0,!0),_=c().getInt32(s+4,!0),o=c().getInt32(s+8,!0);if(o)throw p(_);return p(n)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setSelection(t,e){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.perspectiveviewerelement_setSelection(o,this.__wbg_ptr,u(t)?0:d(t),u(e)?0:d(e));var n=c().getInt32(o+0,!0),_=c().getInt32(o+4,!0);if(_)throw p(n)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setThrottle(t){r.perspectiveviewerelement_setThrottle(this.__wbg_ptr,!u(t),u(t)?0:t)}showCommandMenu(t,e,n){return r.perspectiveviewerelement_showCommandMenu(this.__wbg_ptr,t,e,n)}toggleColumnSettings(t,e){let n=v(t,r.__wbindgen_export,r.__wbindgen_export2),_=w;return r.perspectiveviewerelement_toggleColumnSettings(this.__wbg_ptr,n,_,u(e)?0:d(e))}toggleConfig(t){return r.perspectiveviewerelement_toggleConfig(this.__wbg_ptr,u(t)?16777215:t?1:0)}toggleWorkspaceConfig(t){return r.perspectiveviewerelement_toggleWorkspaceConfig(this.__wbg_ptr,u(t)?16777215:t?1:0)}};Symbol.dispose&&(H.prototype[Symbol.dispose]=H.prototype.free);var P=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,K.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,K.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_proxysession_free(t,0)}close(){let t=this.__destroy_into_raw();return r.proxysession_close(t)}handle_request(t){return r.proxysession_handle_request(this.__wbg_ptr,t)}constructor(t,e){tt(t,C);let n=r.proxysession_new(t.__wbg_ptr,e);return this.__wbg_ptr=n>>>0,K.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(P.prototype[Symbol.dispose]=P.prototype.free);var z=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,pt.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,pt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_table_free(t,0)}__getClassname(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.table___getClassname(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}clear(){return r.table_clear(this.__wbg_ptr)}columns(){return r.table_columns(this.__wbg_ptr)}delete(t){let e=this.__destroy_into_raw();return r.table_delete(e,u(t)?0:d(t))}describe(t){return r.table_describe(this.__wbg_ptr,u(t)?0:d(t))}get_client(){return r.table_get_client(this.__wbg_ptr)}get_features(){return r.table_get_features(this.__wbg_ptr)}get_index(){return r.table_get_index(this.__wbg_ptr)}get_limit(){return r.table_get_limit(this.__wbg_ptr)}get_name(){return r.table_get_name(this.__wbg_ptr)}make_port(){return r.table_make_port(this.__wbg_ptr)}metadata(){return r.table_metadata(this.__wbg_ptr)}on_delete(t){return r.table_on_delete(this.__wbg_ptr,t)}remove(t,e){return r.table_remove(this.__wbg_ptr,t,u(e)?0:d(e))}remove_delete(t){return r.table_remove_delete(this.__wbg_ptr,t)}replace(t,e){return r.table_replace(this.__wbg_ptr,t,u(e)?0:d(e))}schema(){return r.table_schema(this.__wbg_ptr)}size(){return r.table_size(this.__wbg_ptr)}update(t,e){return r.table_update(this.__wbg_ptr,t,u(e)?0:d(e))}validate_expressions(t){return r.table_validate_expressions(this.__wbg_ptr,t)}view(t){return r.table_view(this.__wbg_ptr,u(t)?0:d(t))}};Symbol.dispose&&(z.prototype[Symbol.dispose]=z.prototype.free);var x=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,vt.register(e,e.__wbg_ptr,e),e}static __unwrap(t){return t instanceof i?t.__destroy_into_raw():0}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,vt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_view_free(t,0)}__get_model(){let t=r.view___get_model(this.__wbg_ptr);return i.__wrap(t)}__unsafe_get_name(){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.view___unsafe_get_name(_,this.__wbg_ptr);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}collapse(t){return r.view_collapse(this.__wbg_ptr,t)}column_paths(t){return r.view_column_paths(this.__wbg_ptr,u(t)?0:d(t))}delete(){let t=this.__destroy_into_raw();return r.view_delete(t)}dimensions(){return r.view_dimensions(this.__wbg_ptr)}expand(t){return r.view_expand(this.__wbg_ptr,t)}expression_schema(){return r.view_expression_schema(this.__wbg_ptr)}get_config(){return r.view_get_config(this.__wbg_ptr)}get_min_max(t){let e=v(t,r.__wbindgen_export,r.__wbindgen_export2),n=w;return r.view_get_min_max(this.__wbg_ptr,e,n)}num_columns(){return r.view_num_columns(this.__wbg_ptr)}num_rows(){return r.view_num_rows(this.__wbg_ptr)}on_delete(t){return r.view_on_delete(this.__wbg_ptr,t)}on_remove(t){return r.view_on_remove(this.__wbg_ptr,t)}on_update(t,e){return r.view_on_update(this.__wbg_ptr,t,u(e)?0:d(e))}remove_delete(t){return r.view_remove_delete(this.__wbg_ptr,t)}remove_remove(t){return r.view_remove_remove(this.__wbg_ptr,t)}remove_update(t){return r.view_remove_update(this.__wbg_ptr,t)}schema(){return r.view_schema(this.__wbg_ptr)}set_depth(t){return r.view_set_depth(this.__wbg_ptr,t)}to_arrow(t){return r.view_to_arrow(this.__wbg_ptr,u(t)?0:d(t))}to_columns(t){return r.view_to_columns(this.__wbg_ptr,u(t)?0:d(t))}to_columns_string(t){return r.view_to_columns_string(this.__wbg_ptr,u(t)?0:d(t))}to_csv(t){return r.view_to_csv(this.__wbg_ptr,u(t)?0:d(t))}to_json(t){return r.view_to_json(this.__wbg_ptr,u(t)?0:d(t))}to_json_string(t){return r.view_to_json_string(this.__wbg_ptr,u(t)?0:d(t))}to_ndjson(t){return r.view_to_ndjson(this.__wbg_ptr,u(t)?0:d(t))}with_typed_arrays(t,e){return r.view_with_typed_arrays(this.__wbg_ptr,u(t)?0:d(t),e)}};Symbol.dispose&&(x.prototype[Symbol.dispose]=x.prototype.free);var O=class i{static __wrap(t){t=t>>>0;let e=Object.create(i.prototype);return e.__wbg_ptr=t,Z.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Z.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_virtualdataslice_free(t,0)}fromArrowIpc(t){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.virtualdataslice_fromArrowIpc(_,this.__wbg_ptr,t);var e=c().getInt32(_+0,!0),n=c().getInt32(_+4,!0);if(n)throw p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}constructor(t){let e=r.virtualdataslice_new(t);return this.__wbg_ptr=e>>>0,Z.register(this,this.__wbg_ptr,this),this}setBooleanCol(t,e,n,_){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.virtualdataslice_setBooleanCol(a,this.__wbg_ptr,f,l,e,n,u(_)?4294967297:_>>>0);var o=c().getInt32(a+0,!0),s=c().getInt32(a+4,!0);if(s)throw p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setCol(t,e,n,_,o){try{let f=r.__wbindgen_add_to_stack_pointer(-16),l=v(t,r.__wbindgen_export,r.__wbindgen_export2),m=w,h=v(e,r.__wbindgen_export,r.__wbindgen_export2),y=w;r.virtualdataslice_setCol(f,this.__wbg_ptr,l,m,h,y,n,_,u(o)?4294967297:o>>>0);var s=c().getInt32(f+0,!0),a=c().getInt32(f+4,!0);if(a)throw p(s)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setDatetimeCol(t,e,n,_){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.virtualdataslice_setDatetimeCol(a,this.__wbg_ptr,f,l,e,n,u(_)?4294967297:_>>>0);var o=c().getInt32(a+0,!0),s=c().getInt32(a+4,!0);if(s)throw p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setFloatCol(t,e,n,_){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.virtualdataslice_setFloatCol(a,this.__wbg_ptr,f,l,e,n,u(_)?4294967297:_>>>0);var o=c().getInt32(a+0,!0),s=c().getInt32(a+4,!0);if(s)throw p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setIntegerCol(t,e,n,_){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.virtualdataslice_setIntegerCol(a,this.__wbg_ptr,f,l,e,n,u(_)?4294967297:_>>>0);var o=c().getInt32(a+0,!0),s=c().getInt32(a+4,!0);if(s)throw p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}setStringCol(t,e,n,_){try{let a=r.__wbindgen_add_to_stack_pointer(-16),f=v(t,r.__wbindgen_export,r.__wbindgen_export2),l=w;r.virtualdataslice_setStringCol(a,this.__wbg_ptr,f,l,e,n,u(_)?4294967297:_>>>0);var o=c().getInt32(a+0,!0),s=c().getInt32(a+4,!0);if(s)throw p(o)}finally{r.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(O.prototype[Symbol.dispose]=O.prototype.free);var V=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,mt.unregister(this),t}free(){let t=this.__destroy_into_raw();r.__wbg_virtualserver_free(t,0)}handleRequest(t){let e=ge(t,r.__wbindgen_export),n=w;return r.virtualserver_handleRequest(this.__wbg_ptr,e,n)}constructor(t,e){try{let s=r.__wbindgen_add_to_stack_pointer(-16);r.virtualserver_new(s,t,u(e)?0:d(e));var n=c().getInt32(s+0,!0),_=c().getInt32(s+4,!0),o=c().getInt32(s+8,!0);if(o)throw p(_);return this.__wbg_ptr=n>>>0,mt.register(this,this.__wbg_ptr,this),this}finally{r.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(V.prototype[Symbol.dispose]=V.prototype.free);function Pt(i){try{let s=r.__wbindgen_add_to_stack_pointer(-16);r.css_gradient(s,i);var t=c().getInt32(s+0,!0),e=c().getInt32(s+4,!0),n=c().getInt32(s+8,!0),_=c().getInt32(s+12,!0);if(_)throw p(n);var o=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),o}finally{r.__wbindgen_add_to_stack_pointer(16)}}function zt(i){try{let _=r.__wbindgen_add_to_stack_pointer(-16),o=nt(i,r.__wbindgen_export),s=w;r.css_palette(_,o,s);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Ot(i){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.date_format_modifiers(_,u(i)?0:d(i));var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=c().getInt32(_+8,!0);if(n)throw p(e);return p(t)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function jt(i,t,e){try{let s=r.__wbindgen_add_to_stack_pointer(-16),a=v(i,r.__wbindgen_export,r.__wbindgen_export2),f=w;r.formatter(s,a,f,u(t)?0:d(t),u(e)?0:d(e));var n=c().getInt32(s+0,!0),_=c().getInt32(s+4,!0),o=c().getInt32(s+8,!0);if(o)throw p(_);return p(n)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Mt(){try{let n=r.__wbindgen_add_to_stack_pointer(-16);r.getColumnConfigDefaults(n);var i=c().getInt32(n+0,!0),t=c().getInt32(n+4,!0),e=c().getInt32(n+8,!0);if(e)throw p(t);return p(i)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function qt(){try{let n=r.__wbindgen_add_to_stack_pointer(-16);r.getPluginConfigDefaults(n);var i=c().getInt32(n+0,!0),t=c().getInt32(n+4,!0),e=c().getInt32(n+8,!0);if(e)throw p(t);return p(i)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Dt(){try{let n=r.__wbindgen_add_to_stack_pointer(-16);r.get_wasm_module(n);var i=c().getInt32(n+0,!0),t=c().getInt32(n+4,!0),e=c().getInt32(n+8,!0);if(e)throw p(t);return p(i)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Lt(){try{let n=r.__wbindgen_add_to_stack_pointer(-16);r.get_worker_url(n);var i=c().getInt32(n+0,!0),t=c().getInt32(n+4,!0),e=c().getInt32(n+8,!0);if(e)throw p(t);return p(i)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Nt(i){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.has_date_format_shape(_,u(i)?0:d(i));var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=c().getInt32(_+8,!0);if(n)throw p(e);return t!==0}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Wt(i,t,e){r.init(i,t,e)}function Ut(i){let t=v(i,r.__wbindgen_export,r.__wbindgen_export2),e=w;return r.parse_css_color(t,e)}function Bt(i){let t=v(i,r.__wbindgen_export,r.__wbindgen_export2),e=w;return r.parse_css_gradient(t,e)}function Ht(i){let t=v(i,r.__wbindgen_export,r.__wbindgen_export2),e=w;return r.parse_css_palette(t,e)}function Vt(){return r.plugin_utils()}function $t(i){let t=v(i,r.__wbindgen_export,r.__wbindgen_export2),e=w;r.registerPlugin(t,e)}function Gt(i,t){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.setColumnConfigDefaults(_,i,u(t)?0:d(t));var e=c().getInt32(_+0,!0),n=c().getInt32(_+4,!0);if(n)throw p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Jt(i,t){try{let _=r.__wbindgen_add_to_stack_pointer(-16);r.setPluginConfigDefaults(_,i,u(t)?0:d(t));var e=c().getInt32(_+0,!0),n=c().getInt32(_+4,!0);if(n)throw p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}function Xt(i){try{let _=r.__wbindgen_add_to_stack_pointer(-16),o=v(i,r.__wbindgen_export,r.__wbindgen_export2),s=w;r.source_column(_,o,s);var t=c().getInt32(_+0,!0),e=c().getInt32(_+4,!0),n=g(t,e);return t!==0&&r.__wbindgen_export6(t,e,1),n}finally{r.__wbindgen_add_to_stack_pointer(16)}}function St(){return{__proto__:null,"./perspective-viewer.wasm_bg.js":{__proto__:null,__wbg_Error_8c4e43fe74559d73:function(t,e){var n=g(t,e);return Error(n)},__wbg_Number_04624de7d0e8332d:function(t){return Number(t)},__wbg_String_8f0eb39a4a4c2f66:function(t,e){let n=String(e),_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg___wbindgen_bigint_get_as_i64_8fcf4ce7f1ca72a2:function(t,e){let n=e,_=typeof n=="bigint"?n:void 0;c().setBigInt64(t+8,u(_)?BigInt(0):_,!0),c().setInt32(t+0,!u(_),!0)},__wbg___wbindgen_boolean_get_bbbb1c18aa2f5e25:function(t){let e=t,n=typeof e=="boolean"?e:void 0;return u(n)?16777215:n?1:0},__wbg___wbindgen_debug_string_0bc8482c6e3508ae:function(t,e){let n=et(e),_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg___wbindgen_in_47fa6863be6f2f25:function(t,e){return t in e},__wbg___wbindgen_is_bigint_31b12575b56f32fc:function(t){return typeof t=="bigint"},__wbg___wbindgen_is_function_0095a73b8b156f76:function(t){return typeof t=="function"},__wbg___wbindgen_is_null_ac34f5003991759a:function(t){return t===null},__wbg___wbindgen_is_object_5ae8e5880f2c1fbd:function(t){let e=t;return typeof e=="object"&&e!==null},__wbg___wbindgen_is_string_cd444516edc5b180:function(t){return typeof t=="string"},__wbg___wbindgen_is_undefined_9e4d92534c42d778:function(t){return t===void 0},__wbg___wbindgen_jsval_eq_11888390b0186270:function(t,e){return t===e},__wbg___wbindgen_jsval_loose_eq_9dd77d8cd6671811:function(t,e){return t==e},__wbg___wbindgen_number_get_8ff4255516ccad3e:function(t,e){let n=e,_=typeof n=="number"?n:void 0;c().setFloat64(t+8,u(_)?0:_,!0),c().setInt32(t+0,!u(_),!0)},__wbg___wbindgen_string_get_72fb696202c56729:function(t,e){let n=e,_=typeof n=="string"?n:void 0;var o=u(_)?0:v(_,r.__wbindgen_export,r.__wbindgen_export2),s=w;c().setInt32(t+4,s,!0),c().setInt32(t+0,o,!0)},__wbg___wbindgen_throw_be289d5034ed271b:function(t,e){var n=g(t,e);throw new Error(n)},__wbg__wbg_cb_unref_d9b87ff7982e3b21:function(t){t._wbg_cb_unref()},__wbg_abort_2f0584e03e8e3950:function(t){t.abort()},__wbg_addEventListener_3acb0aad4483804c:function(){return b(function(t,e,n,_){var o=g(e,n);t.addEventListener(o,_)},arguments)},__wbg_addEventListener_5ef04ffb1d3af066:function(){return b(function(t,e,n,_,o){var s=g(e,n);t.addEventListener(s,_,o!==0)},arguments)},__wbg_addEventListener_c917b5aafbcf493f:function(){return b(function(t,e,n,_,o){var s=g(e,n);t.addEventListener(s,_,o)},arguments)},__wbg_add_2b0552fe2d2151c8:function(t,e){return t.add(e)},__wbg_add_5be83378df680c25:function(){return b(function(t,e,n){var _=g(e,n);t.add(_)},arguments)},__wbg_adoptedStyleSheets_542d651fbb47685f:function(t){return t.adoptedStyleSheets},__wbg_adoptedStyleSheets_d149afb005470855:function(t){return t.adoptedStyleSheets},__wbg_appendChild_dea38765a26d346d:function(){return b(function(t,e){return t.appendChild(e)},arguments)},__wbg_append_a992ccc37aa62dc4:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);t.append(s,a)},arguments)},__wbg_apply_2e22c45cb4f12415:function(){return b(function(t,e,n){return Reflect.apply(t,e,n)},arguments)},__wbg_apply_ada2ee1a60ac7b3c:function(){return b(function(t,e,n){return t.apply(e,n)},arguments)},__wbg_assign_6170c0d04d5c26f4:function(t,e){return Object.assign(t,e)},__wbg_asyncIterator_58dd45e58aa3721e:function(){return Symbol.asyncIterator},__wbg_at_dfc235641cc0e40c:function(t,e){return t.at(e)},__wbg_attachShadow_d31cd520620b24d6:function(){return b(function(t,e){return t.attachShadow(e)},arguments)},__wbg_blur_07f34335e06e5234:function(){return b(function(t){t.blur()},arguments)},__wbg_body_3a0b4437dadea6bf:function(t){let e=t.body;return u(e)?0:d(e)},__wbg_body_f67922363a220026:function(t){let e=t.body;return u(e)?0:d(e)},__wbg_bootstrap_8a676a5b08104f85:function(t,e,n,_,o,s,a){var f=g(e,n),l=g(_,o);return ut(t,f,l,s,a)},__wbg_bottom_c7ec510a18034add:function(t){return t.bottom},__wbg_bubbles_ad88192d3c29e6f9:function(t){return t.bubbles},__wbg_buffer_26d0910f3a5bc899:function(t){return t.buffer},__wbg_button_d86841d0a03adc44:function(t){return t.button},__wbg_cache_key_b02185c5bc89ef2a:function(t){let e=t.__yew_subtree_cache_key;return u(e)?4294967297:e>>>0},__wbg_calculatePath_e23de2a396927cbc:function(t,e,n){var _=g(e,n);return t.calculatePath(_)},__wbg_calculatePresizePaths_462d9eee04f6714b:function(t){return t.calculatePresizePaths()},__wbg_call_389efe28435a9388:function(){return b(function(t,e){return t.call(e)},arguments)},__wbg_call_41bedb84c3e5c0c9:function(){return b(function(t,e,n,_,o,s){return t.call(e,n,_,o,s)},arguments)},__wbg_call_4708e0c13bdc8e95:function(){return b(function(t,e,n){return t.call(e,n)},arguments)},__wbg_call_812d25f1510c13c8:function(){return b(function(t,e,n,_){return t.call(e,n,_)},arguments)},__wbg_cancelBubble_d93ec09e9c46cd6f:function(t){return t.cancelBubble},__wbg_checked_04db83ac6810bc82:function(t){return t.checked},__wbg_childNodes_75d35de33c9f6fbb:function(t){return t.childNodes},__wbg_children_54099e7692eefa29:function(t){return t.children},__wbg_classList_1a87c34c6d81421e:function(t){return t.classList},__wbg_className_2a1be685f5d518d5:function(t,e){let n=e.className,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_clear_d99ea25883eb24f6:function(){return b(function(t){return t.clear()},arguments)},__wbg_click_0e9c20848b655ed3:function(t){t.click()},__wbg_clientHeight_6432ff0d61ccfe7d:function(t){return t.clientHeight},__wbg_clientWidth_dcf89c40d88df4a3:function(t){return t.clientWidth},__wbg_clientX_a3c5f4ff30e91264:function(t){return t.clientX},__wbg_clientY_e28509acb9b4a42a:function(t){return t.clientY},__wbg_client_new:function(t){return C.__wrap(t)},__wbg_clipboard_98c5a32249fa8416:function(t){return t.clipboard},__wbg_clipboard_write_1b33259ce7b3c13c:function(){return b(function(t,e,n){var _=g(t,e);return at(_,n)},arguments)},__wbg_cloneNode_b85e9102a9a31b29:function(){return b(function(t,e){return t.cloneNode(e!==0)},arguments)},__wbg_cloneNode_eaf4ea08ebf633a5:function(){return b(function(t){return t.cloneNode()},arguments)},__wbg_close_fad2f0ee451926ed:function(t){t.close()},__wbg_closest_11206fe6e0fb4e4e:function(){return b(function(t,e,n){var _=g(e,n);let o=t.closest(_);return u(o)?0:d(o)},arguments)},__wbg_code_dee0dae4730408e1:function(t,e){let n=e.code,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_column_config_schema_b4793cfd9104901b:function(){return b(function(t,e,n,_,o,s,a,f,l,m,h,y){var k=g(e,n),j=g(_,o),M=g(s,a),Tt=g(h,y);return t.column_config_schema(k,j,M,f,l,m,Tt)},arguments)},__wbg_composedPath_9154ab2547c668d5:function(t){return t.composedPath()},__wbg_construct_86626e847de3b629:function(){return b(function(t,e){return Reflect.construct(t,e)},arguments)},__wbg_contains_1056459c33f961e8:function(t,e){return t.contains(e)},__wbg_contains_6f4d5df35ef8a13a:function(t,e,n){var _=g(e,n);return t.contains(_)},__wbg_contentRect_a06e3dee0b2e44e0:function(t){return t.contentRect},__wbg_contentWindow_9efd0073ff9fa45b:function(t){let e=t.contentWindow;return u(e)?0:d(e)},__wbg_createElementNS_ee00621496b30ec2:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);return t.createElementNS(s,a)},arguments)},__wbg_createElement_49f60fdcaae809c8:function(){return b(function(t,e,n){var _=g(e,n);return t.createElement(_)},arguments)},__wbg_createObjectURL_918185db6a10a0c8:function(){return b(function(t,e){let n=URL.createObjectURL(e),_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},arguments)},__wbg_createTextNode_55029686c9591bf3:function(t,e,n){var _=g(e,n);return t.createTextNode(_)},__wbg_cssRules_554f47f3049cf066:function(){return b(function(t){return t.cssRules},arguments)},__wbg_cssRules_85954e7c284ec53b:function(t){return t.cssRules},__wbg_cssText_8f3f27e60c824421:function(t,e){let n=e.cssText,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_dataTransfer_d924a622fbe51b06:function(t){let e=t.dataTransfer;return u(e)?0:d(e)},__wbg_data_5330da50312d0bc1:function(t){return t.data},__wbg_dataset_20cb5c72458ae3fc:function(t){return t.dataset},__wbg_debug_46a93995fc6f8820:function(t,e,n,_){console.debug(t,e,n,_)},__wbg_debug_a4099fa12db6cd61:function(t){console.debug(t)},__wbg_decode_a28a47c6d83f2594:function(){return b(function(t,e,n,_,o){let s=e.decode(A(n,_),o),a=v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},arguments)},__wbg_define_panel_tab_57e1cc829420eaac:function(t,e){var n=g(t,e);gt(n)},__wbg_delete_769bb9997c510f84:function(t){t.delete()},__wbg_delete_8318b529ff42aa20:function(t,e,n){var _=g(e,n);delete t[_]},__wbg_deselect_056bb308d8574572:function(){return b(function(t){return t.deselect()},arguments)},__wbg_detail_934cf9545e3214d3:function(t){return t.detail},__wbg_dispatchEvent_dc8dcc7ddca11378:function(){return b(function(t,e){return t.dispatchEvent(e)},arguments)},__wbg_documentElement_723733f86794182a:function(t){let e=t.documentElement;return u(e)?0:d(e)},__wbg_document_ee35a3d3ae34ef6c:function(t){let e=t.document;return u(e)?0:d(e)},__wbg_done_57b39ecd9addfe81:function(t){return t.done},__wbg_draw_6205885875e308ba:function(){return b(function(t,e,n,_,o){return t.draw(x.__wrap(e),n===4294967297?void 0:n,_===4294967297?void 0:_,o!==0)},arguments)},__wbg_entries_58c7934c745daac7:function(t){return Object.entries(t)},__wbg_error_3c7d958458bf649b:function(t,e){var n=yt(t,e).slice();r.__wbindgen_export6(t,e*4,4),console.error(...n)},__wbg_error_7534b8e9a36f1ab4:function(t,e){var n=g(t,e);t!==0&&r.__wbindgen_export6(t,e,1),console.error(n)},__wbg_error_794d0ffc9d00d5c3:function(t,e,n,_){console.error(t,e,n,_)},__wbg_error_9a7fe3f932034cde:function(t){console.error(t)},__wbg_error_f852e41c69b0bd84:function(t,e){console.error(t,e)},__wbg_fetch_e6e8e0a221783759:function(t,e){return t.fetch(e)},__wbg_focus_128ff465f65677cc:function(){return b(function(t){t.focus()},arguments)},__wbg_fonts_ba4bc521c555025e:function(t){return t.fonts},__wbg_formatter_new:function(t){return E.__wrap(t)},__wbg_from_bddd64e7d5ff6941:function(t){return Array.from(t)},__wbg_getAttribute_b9f6fc4b689c71b0:function(t,e,n,_){var o=g(n,_);let s=e.getAttribute(o);var a=u(s)?0:v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},__wbg_getBoundingClientRect_b5c8c34d07878818:function(t){return t.getBoundingClientRect()},__wbg_getComputedStyle_2d1f9dfe4ee7e0b9:function(){return b(function(t,e){let n=t.getComputedStyle(e);return u(n)?0:d(n)},arguments)},__wbg_getContext_2a5764d48600bc43:function(){return b(function(t,e,n){var _=g(e,n);let o=t.getContext(_);return u(o)?0:d(o)},arguments)},__wbg_getEntriesByName_02488cff0bc7581c:function(t,e,n,_,o){var s=g(e,n),a=g(_,o);return t.getEntriesByName(s,a)},__wbg_getPropertyValue_d6911b2a1f9acba9:function(){return b(function(t,e,n,_){var o=g(n,_);let s=e.getPropertyValue(o),a=v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},arguments)},__wbg_getRandomValues_1c61fac11405ffdc:function(){return b(function(t,e){globalThis.crypto.getRandomValues(A(t,e))},arguments)},__wbg_getReader_804829cfb24eb4dd:function(t){return t.getReader()},__wbg_getRootNode_193e544ed534e810:function(t){return t.getRootNode()},__wbg_getSelection_d345357cda220f17:function(){return b(function(t){let e=t.getSelection();return u(e)?0:d(e)},arguments)},__wbg_getTime_1e3cd1391c5c3995:function(t){return t.getTime()},__wbg_getTimezoneOffset_81776d10a4ec18a8:function(t){return t.getTimezoneOffset()},__wbg_get_0bdeda968867e10e:function(){return b(function(t,e){return Reflect.get(t,e>>>0)},arguments)},__wbg_get_5dd1ee4c9f462865:function(t,e,n,_){var o=g(n,_);let s=e[o];var a=u(s)?0:v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},__wbg_get_76e04509d1922a04:function(t,e,n){var _=g(e,n);let o=t[_];return u(o)?0:d(o)},__wbg_get_941633a1d2f510cb:function(){return b(function(t,e,n,_){var o=g(n,_);let s=e.get(o);var a=u(s)?0:v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},arguments)},__wbg_get_9b94d73e6221f75c:function(t,e){return t[e>>>0]},__wbg_get_b3ed3ad4be2bc8ac:function(){return b(function(t,e){return Reflect.get(t,e)},arguments)},__wbg_get_d8db2ad31d529ff8:function(t,e){let n=t[e>>>0];return u(n)?0:d(n)},__wbg_get_static_config_daecb1f038221351:function(t){return t.get_static_config()},__wbg_get_with_index_d26da38d2c038e1a:function(t,e){let n=t[e>>>0];return u(n)?0:d(n)},__wbg_get_with_ref_key_1dc361bd10053bfe:function(t,e){return t[e]},__wbg_hasAttribute_5d8f52cb4c739280:function(t,e,n){var _=g(e,n);return t.hasAttribute(_)},__wbg_has_991efccb5a701a27:function(t,e){return t.has(e)},__wbg_has_d4e53238966c12b6:function(){return b(function(t,e){return Reflect.has(t,e)},arguments)},__wbg_headers_59a2938db9f80985:function(t){return t.headers},__wbg_height_45209601b4c4ede6:function(t){return t.height},__wbg_height_c2027cf67d1c9b11:function(t){return t.height},__wbg_hidden_8ce6a98b8c12451c:function(t){return t.hidden},__wbg_hidePopover_f52b72171825485d:function(){return b(function(t){t.hidePopover()},arguments)},__wbg_hit_test_1fed86ccd03ee5f2:function(){return b(function(t,e,n){return t.hit_test(e,n)},arguments)},__wbg_host_fb29f8be35c2517d:function(t){return t.host},__wbg_includes_32215c836f1cd3fb:function(t,e,n){return t.includes(e,n)},__wbg_indexOf_e5f91887d9e5023e:function(t,e,n){return t.indexOf(e,n)},__wbg_info_148d043840582012:function(t){console.info(t)},__wbg_info_9e602cf10c5c690b:function(t,e,n,_){console.info(t,e,n,_)},__wbg_insertBefore_1468142836e61a51:function(){return b(function(t,e,n){return t.insertBefore(e,n)},arguments)},__wbg_insertPanel_eee83746bd7ff187:function(t,e,n,_,o){var s=g(e,n);return t.insertPanel(s,_,o)},__wbg_instanceof_ArrayBuffer_c367199e2fa2aa04:function(t){let e;try{e=t instanceof ArrayBuffer}catch{e=!1}return e},__wbg_instanceof_Array_d9eac779cd191cbc:function(t){let e;try{e=t instanceof Array}catch{e=!1}return e},__wbg_instanceof_CanvasRenderingContext2d_4bb052fd1c3d134d:function(t){let e;try{e=t instanceof CanvasRenderingContext2D}catch{e=!1}return e},__wbg_instanceof_CssGroupingRule_875241920a85dfd7:function(t){let e;try{e=t instanceof CSSGroupingRule}catch{e=!1}return e},__wbg_instanceof_CssImportRule_21bd264cef048043:function(t){let e;try{e=t instanceof CSSImportRule}catch{e=!1}return e},__wbg_instanceof_CssStyleRule_23e59108346af0df:function(t){let e;try{e=t instanceof CSSStyleRule}catch{e=!1}return e},__wbg_instanceof_CssStyleSheet_622aeba16e7e2d66:function(t){let e;try{e=t instanceof CSSStyleSheet}catch{e=!1}return e},__wbg_instanceof_CustomEvent_7dc010f377596c94:function(t){let e;try{e=t instanceof CustomEvent}catch{e=!1}return e},__wbg_instanceof_Date_1b9f15b87f10aa4c:function(t){let e;try{e=t instanceof Date}catch{e=!1}return e},__wbg_instanceof_Element_9e662f49ab6c6beb:function(t){let e;try{e=t instanceof Element}catch{e=!1}return e},__wbg_instanceof_Error_8573fe0b0b480f46:function(t){let e;try{e=t instanceof Error}catch{e=!1}return e},__wbg_instanceof_HtmlCanvasElement_3f2f6e1edb1c9792:function(t){let e;try{e=t instanceof HTMLCanvasElement}catch{e=!1}return e},__wbg_instanceof_HtmlElement_5abfac207260fd6f:function(t){let e;try{e=t instanceof HTMLElement}catch{e=!1}return e},__wbg_instanceof_HtmlInputElement_c10b7260b4e0710a:function(t){let e;try{e=t instanceof HTMLInputElement}catch{e=!1}return e},__wbg_instanceof_HtmlLinkElement_5eb5b0855a17d0fc:function(t){let e;try{e=t instanceof HTMLLinkElement}catch{e=!1}return e},__wbg_instanceof_HtmlSelectElement_a1820832b22b0d1e:function(t){let e;try{e=t instanceof HTMLSelectElement}catch{e=!1}return e},__wbg_instanceof_Map_53af74335dec57f4:function(t){let e;try{e=t instanceof Map}catch{e=!1}return e},__wbg_instanceof_Node_da04bd8df43deba3:function(t){let e;try{e=t instanceof Node}catch{e=!1}return e},__wbg_instanceof_Object_1c6af87502b733ed:function(t){let e;try{e=t instanceof Object}catch{e=!1}return e},__wbg_instanceof_Promise_0094681e3519d6ec:function(t){let e;try{e=t instanceof Promise}catch{e=!1}return e},__wbg_instanceof_Response_ee1d54d79ae41977:function(t){let e;try{e=t instanceof Response}catch{e=!1}return e},__wbg_instanceof_ShadowRoot_5285adde3587c73e:function(t){let e;try{e=t instanceof ShadowRoot}catch{e=!1}return e},__wbg_instanceof_Uint8Array_9b9075935c74707c:function(t){let e;try{e=t instanceof Uint8Array}catch{e=!1}return e},__wbg_instanceof_Window_ed49b2db8df90359:function(t){let e;try{e=t instanceof Window}catch{e=!1}return e},__wbg_isArray_d314bb98fcf08331:function(t){return Array.isArray(t)},__wbg_isCollapsed_617e9be3f62f5a25:function(t){return t.isCollapsed},__wbg_isConnected_6110bc2c5462f90e:function(t){return t.isConnected},__wbg_isContentEditable_f5b0ce009dbd035b:function(t){return t.isContentEditable},__wbg_isIntersecting_3f2660b6a3196574:function(t){return t.isIntersecting},__wbg_isSafeInteger_bfbc7332a9768d2a:function(t){return Number.isSafeInteger(t)},__wbg_isSameNode_3caa48d6eb3c880e:function(t,e){return t.isSameNode(e)},__wbg_is_f29129f676e5410c:function(t,e){return Object.is(t,e)},__wbg_item_48715d3212ed96cb:function(t,e){let n=t.item(e>>>0);return u(n)?0:d(n)},__wbg_item_5c82f52b014b3056:function(t,e){let n=t.item(e>>>0);return u(n)?0:d(n)},__wbg_item_64b77e6a26f7de76:function(t,e){let n=t.item(e>>>0);return u(n)?0:d(n)},__wbg_item_ca823df8214b9e2b:function(t,e){let n=t.item(e>>>0);return u(n)?0:d(n)},__wbg_iterator_6ff6560ca1568e55:function(){return Symbol.iterator},__wbg_keyCode_155291a11654466e:function(t){return t.keyCode},__wbg_key_d41e8e825e6bb0e9:function(t,e){let n=e.key,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_keys_b50a709a76add04e:function(t){return Object.keys(t)},__wbg_lastChild_132d67597d5e4aef:function(t){let e=t.lastChild;return u(e)?0:d(e)},__wbg_left_3b7c3c1030d5ca7a:function(t){return t.left},__wbg_length_25851a48867b2afc:function(t){return t.length},__wbg_length_32ed9a279acd054c:function(t){return t.length},__wbg_length_35a7bace40f36eac:function(t){return t.length},__wbg_length_3f12bc1cab862cc3:function(t){return t.length},__wbg_length_e455564ce5cbf46e:function(t){return t.length},__wbg_length_edae0cd13a8d3b71:function(t){return t.length},__wbg_listener_id_3f13203bf7de1e4d:function(t){let e=t.__yew_listener_id;return u(e)?4294967297:e>>>0},__wbg_load_f8d29f3c1bda8dd1:function(t,e,n,_,o){var s=g(e,n),a=g(_,o);return t.load(s,a)},__wbg_long_offset_2cc77e56db478ff2:function(t,e,n){let _=ot(e,n);var o=u(_)?0:v(_,r.__wbindgen_export,r.__wbindgen_export2),s=w;c().setInt32(t+4,s,!0),c().setInt32(t+0,o,!0)},__wbg_mark_3b530a64b09ba08a:function(){return b(function(t,e,n){var _=g(e,n);t.mark(_)},arguments)},__wbg_maximize_918dda0ffb04d979:function(t,e,n){var _=g(e,n);t.maximize(_)},__wbg_measureText_9d64a92333bd05ee:function(){return b(function(t,e,n){var _=g(e,n);return t.measureText(_)},arguments)},__wbg_measure_288b48c082eae0fe:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);t.measure(s,a)},arguments)},__wbg_message_9ddc4b9a62a7c379:function(t){return t.message},__wbg_minimize_c2d42e69eee9f999:function(t){t.minimize()},__wbg_namespaceURI_86e2062c65f0f341:function(t,e){let n=e.namespaceURI;var _=u(n)?0:v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_navigator_43be698ba96fc088:function(t){return t.navigator},__wbg_new_16c83877745f8d12:function(){return b(function(t,e){var n=g(t,e);return new InputEvent(n)},arguments)},__wbg_new_1d5bd472c706b768:function(){return b(function(){return new CSSStyleSheet},arguments)},__wbg_new_245cd5c49157e602:function(t){return new Date(t)},__wbg_new_2ec3ec8c398b20d2:function(){return b(function(){return new TextDecoder},arguments)},__wbg_new_361308b2356cecd0:function(){return new Object},__wbg_new_384a230f8673183c:function(){return b(function(t,e){var n=g(t,e);return new CustomEvent(n)},arguments)},__wbg_new_3eb36ae241fe6f44:function(){return new Array},__wbg_new_406106b44b3d11fa:function(t){return new Set(t)},__wbg_new_4d6596de732ad775:function(t){return new st(t)},__wbg_new_64284bd487f9d239:function(){return b(function(){return new Headers},arguments)},__wbg_new_6f0524fbfa300c47:function(){return b(function(){return new MessageChannel},arguments)},__wbg_new_72b49615380db768:function(t,e){var n=g(t,e);return new Error(n)},__wbg_new_8a6f238a6ece86ea:function(){return new Error},__wbg_new_b5d9e2fb389fef91:function(t,e){try{var n={a:t,b:e},_=(s,a)=>{let f=n.a;n.a=0;try{return ee(f,n.b,s,a)}finally{n.a=f}};return new Promise(_)}finally{n.a=n.b=0}},__wbg_new_b949e7f56150a5d1:function(){return b(function(){return new AbortController},arguments)},__wbg_new_c155239f1b113b68:function(t,e){return new Intl.DateTimeFormat(t,e)},__wbg_new_d68163e31d018f35:function(t){return new ct(t)},__wbg_new_dca287b076112a51:function(){return new Map},__wbg_new_dd2b680c8bf6ae29:function(t){return new Uint8Array(t)},__wbg_new_from_slice_19d21922ff3c0ae6:function(t,e){return new Uint32Array(xt(t,e))},__wbg_new_from_slice_a3d2629dc1826784:function(t,e){return new Uint8Array(A(t,e))},__wbg_new_no_args_1c7c842f08d00ebb:function(t,e){var n=g(t,e);return new Function(n)},__wbg_new_with_event_init_dict_48877e7ca125f3c1:function(){return b(function(t,e,n){var _=g(t,e);return new CustomEvent(_,n)},arguments)},__wbg_new_with_str_and_init_a61cbc6bdef21614:function(){return b(function(t,e,n){var _=g(t,e);return new Request(_,n)},arguments)},__wbg_new_with_str_sequence_and_options_9b8b0bee99ec6b0f:function(){return b(function(t,e){return new Blob(t,e)},arguments)},__wbg_new_with_u8_array_sequence_08b2096a9f3117c0:function(){return b(function(t){return new Blob(t)},arguments)},__wbg_nextSibling_2e988d9bbe3e06f0:function(t){let e=t.nextSibling;return u(e)?0:d(e)},__wbg_next_3482f54c49e8af19:function(){return b(function(t){return t.next()},arguments)},__wbg_next_418f80d8f5303233:function(t){return t.next},__wbg_now_a3af9a2f4bbaa4d1:function(){return Date.now()},__wbg_now_ebffdf7e580f210d:function(t){return t.now()},__wbg_observe_29e564086ff6ff37:function(t,e){t.observe(e)},__wbg_observe_fcf113be056a9380:function(t,e){t.observe(e)},__wbg_of_9ab14f9d4bfb5040:function(t,e){return Array.of(t,e)},__wbg_of_f915f7cd925b21a5:function(t){return Array.of(t)},__wbg_offsetHeight_34f7abc1686733cc:function(t){return t.offsetHeight},__wbg_offsetParent_9627ebca6b03e8b2:function(t){let e=t.offsetParent;return u(e)?0:d(e)},__wbg_offsetWidth_f37b33a53e513101:function(t){return t.offsetWidth},__wbg_offsetX_b76b9bb1f9235de9:function(t){return t.offsetX},__wbg_offsetY_db5c1ddb866e1b82:function(t){return t.offsetY},__wbg_ok_87f537440a0acf85:function(t){return t.ok},__wbg_overlay_f33b79944fc87d9c:function(t){return t.overlay},__wbg_parentElement_75863410a8617953:function(t){let e=t.parentElement;return u(e)?0:d(e)},__wbg_parentNode_d44bd5ec58601e45:function(t){let e=t.parentNode;return u(e)?0:d(e)},__wbg_parse_708461a1feddfb38:function(){return b(function(t,e){var n=g(t,e);return JSON.parse(n)},arguments)},__wbg_performance_06f12ba62483475d:function(t){let e=t.performance;return u(e)?0:d(e)},__wbg_plugin_config_schema_e841ef9099e4a210:function(){return b(function(t,e,n){return t.plugin_config_schema(e,n)},arguments)},__wbg_pointerId_466b1bdcaf2fe835:function(t){return t.pointerId},__wbg_pop_80fa29128215a463:function(t){return t.pop()},__wbg_port1_6251ddc5cf5c9287:function(t){return t.port1},__wbg_port2_b2a294b0ede1e13c:function(t){return t.port2},__wbg_postMessage_99dab4742cd26c46:function(){return b(function(t,e,n,_,o){var s=g(n,_);t.postMessage(e,s,o)},arguments)},__wbg_prepend_12ed960547d9dfe1:function(){return b(function(t,e){t.prepend(e)},arguments)},__wbg_presize_e4ade58776bc6b02:function(){return b(function(t,e,n){return t.presize(e,n)},arguments)},__wbg_preventDefault_cdcfcd7e301b9702:function(t){t.preventDefault()},__wbg_prototypesetcall_bdcdcc5842e4d77d:function(t,e,n){Uint8Array.prototype.set.call(A(t,e),n)},__wbg_push_8ffdcb2063340ba5:function(t,e){return t.push(e)},__wbg_querySelectorAll_1283aae52043a951:function(){return b(function(t,e,n){var _=g(e,n);return t.querySelectorAll(_)},arguments)},__wbg_querySelectorAll_5875742f4e11f759:function(){return b(function(t,e,n){var _=g(e,n);return t.querySelectorAll(_)},arguments)},__wbg_querySelector_1be4292f202b1597:function(){return b(function(t,e,n){var _=g(e,n);let o=t.querySelector(_);return u(o)?0:d(o)},arguments)},__wbg_querySelector_4dc619d02f6cb079:function(){return b(function(t,e,n){var _=g(e,n);let o=t.querySelector(_);return u(o)?0:d(o)},arguments)},__wbg_queueMicrotask_0aa0a927f78f5d98:function(t){return t.queueMicrotask},__wbg_queueMicrotask_5bb536982f78a56f:function(t){queueMicrotask(t)},__wbg_readText_b9ac81623f153a62:function(t){return t.readText()},__wbg_read_68fd377df67e19b0:function(t){return t.read()},__wbg_readyState_cf11f0728fc7b46c:function(t,e){let n=e.readyState,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_realCoordinates_f8886bf05a695beb:function(t,e){return t.realCoordinates(e)},__wbg_reject_a2176de7f1212be5:function(t){return Promise.reject(t)},__wbg_relatedTarget_1557cded94b97af2:function(t){let e=t.relatedTarget;return u(e)?0:d(e)},__wbg_releasePointerCapture_420ef33c7c5fb6f4:function(){return b(function(t,e){t.releasePointerCapture(e)},arguments)},__wbg_removeAllRanges_39254b77dc6257ab:function(){return b(function(t){t.removeAllRanges()},arguments)},__wbg_removeAttribute_87259aab06d9f286:function(){return b(function(t,e,n){var _=g(e,n);t.removeAttribute(_)},arguments)},__wbg_removeChild_2f0b06213dbc49ca:function(){return b(function(t,e){return t.removeChild(e)},arguments)},__wbg_removeEventListener_0c0902ed5009dd9f:function(){return b(function(t,e,n,_,o){var s=g(e,n);t.removeEventListener(s,_,o!==0)},arguments)},__wbg_removeEventListener_e63328781a5b9af9:function(){return b(function(t,e,n,_){var o=g(e,n);t.removeEventListener(o,_)},arguments)},__wbg_removePanel_2fc2e702f6a42127:function(t,e,n){var _=g(e,n);return t.removePanel(_)},__wbg_removeProperty_a0d2ff8a76ffd2b1:function(){return b(function(t,e,n,_){var o=g(n,_);let s=e.removeProperty(o),a=v(s,r.__wbindgen_export,r.__wbindgen_export2),f=w;c().setInt32(t+4,f,!0),c().setInt32(t+0,a,!0)},arguments)},__wbg_remove_31c39325eee968fc:function(t){t.remove()},__wbg_remove_f9451697e0bc6ca0:function(){return b(function(t,e,n){var _=g(e,n);t.remove(_)},arguments)},__wbg_render_fb400fb5bf35a4c7:function(){return b(function(t,e,n){return t.render(x.__wrap(e),n)},arguments)},__wbg_replaceSync_54e9ce897fe6ab6a:function(){return b(function(t,e,n){var _=g(e,n);t.replaceSync(_)},arguments)},__wbg_requestAnimationFrame_43682f8e1c5e5348:function(){return b(function(t,e){return t.requestAnimationFrame(e)},arguments)},__wbg_resize_70018a054342feca:function(){return b(function(t){return t.resize()},arguments)},__wbg_resolve_002c4b7d9d8f6b64:function(t){return Promise.resolve(t)},__wbg_resolvedOptions_4c36dbfa1c4ba2bf:function(t){return t.resolvedOptions()},__wbg_restorePhysics_d371ba911b4891a4:function(t,e){t.restorePhysics(e)},__wbg_restoreSync_3bc901479b661a1f:function(t,e){t.restoreSync(e)},__wbg_restore_1cdadbc44cc0dffd:function(){return b(function(t,e,n){t.restore(e,n)},arguments)},__wbg_restyle_353f57c667ced664:function(t){t.restyle()},__wbg_resumeResize_e8b70da1a8d4d4d6:function(t){t.resumeResize()},__wbg_right_154af6c2b1bf0c89:function(t){return t.right},__wbg_run_bceca54f76b5d891:function(){return b(function(t,e){return t.run(e)},arguments)},__wbg_save_c4ab414825eb2a3c:function(t){return t.save()},__wbg_scrollHeight_25e40881bfad55b6:function(t){return t.scrollHeight},__wbg_scrollLeft_2b817c7719d17438:function(t){return t.scrollLeft},__wbg_scrollTop_0a3a77f9fcbe038e:function(t){return t.scrollTop},__wbg_scrollTop_4161d2a08060cb06:function(t){return t.scrollTop},__wbg_select_2c36bed12ec01ece:function(t,e,n){var _=g(e,n);return t.select(_)},__wbg_select_f96715f412d93f23:function(t){t.select()},__wbg_selectedIndex_b1465d243fcb7142:function(t){return t.selectedIndex},__wbg_selectionEnd_f3cba543517b4aa8:function(){return b(function(t){let e=t.selectionEnd;return u(e)?4294967297:e>>>0},arguments)},__wbg_selectionStart_9cd0aeff14a21252:function(){return b(function(t){let e=t.selectionStart;return u(e)?4294967297:e>>>0},arguments)},__wbg_selectorText_4ebdf4f8074dafea:function(t,e){let n=e.selectorText,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_setAttribute_cc8e4c8a2a008508:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);t.setAttribute(s,a)},arguments)},__wbg_setDragImage_76defbcc7ff30178:function(t,e,n,_){t.setDragImage(e,n,_)},__wbg_setPointerCapture_420db6f6826eb74b:function(){return b(function(t,e){t.setPointerCapture(e)},arguments)},__wbg_setProperty_cbb25c4e74285b39:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);t.setProperty(s,a)},arguments)},__wbg_setSelectionRange_301eef1c51e01d2a:function(){return b(function(t,e,n){t.setSelectionRange(e>>>0,n>>>0)},arguments)},__wbg_setTimeout_21d8cc2869b34c58:function(t,e){return setTimeout(t,e)},__wbg_setTimeout_eff32631ea138533:function(){return b(function(t,e,n){return t.setTimeout(e,n)},arguments)},__wbg_set_1eb0999cf5d27fc8:function(t,e,n){return t.set(e,n)},__wbg_set_3f1d0b984ed272ed:function(t,e,n){t[e]=n},__wbg_set_6cb8631f80447a67:function(){return b(function(t,e,n){return Reflect.set(t,e,n)},arguments)},__wbg_set_body_9a7e00afe3cfe244:function(t,e){t.body=e},__wbg_set_bubbles_739f291693b2bbec:function(t,e){t.bubbles=e!==0},__wbg_set_cache_key_ace1fa875f02b7cd:function(t,e){t.__yew_subtree_cache_key=e>>>0},__wbg_set_capture_d52e7a585f2933c8:function(t,e){t.capture=e!==0},__wbg_set_checked_4b2468680005fbf7:function(t,e){t.checked=e!==0},__wbg_set_className_c1d9e7362164af61:function(t,e,n){var _=g(e,n);t.className=_},__wbg_set_composed_e4a9826a628ca7f8:function(t,e){t.composed=e!==0},__wbg_set_cssText_18380c97092caefa:function(t,e,n){var _=g(e,n);t.cssText=_},__wbg_set_defaultValue_ad528b0a65ceef4a:function(){return b(function(t,e,n){var _=g(e,n);t.defaultValue=_},arguments)},__wbg_set_detail_fa3b358526be3a85:function(t,e){t.detail=e},__wbg_set_dropEffect_042402609f0b7c6b:function(t,e,n){var _=g(e,n);t.dropEffect=_},__wbg_set_f43e577aea94465b:function(t,e,n){t[e>>>0]=n},__wbg_set_fb27b296001e2de9:function(){return b(function(t,e,n,_,o){var s=g(e,n),a=g(_,o);t[s]=a},arguments)},__wbg_set_font_575685c8f7e56957:function(t,e,n){var _=g(e,n);t.font=_},__wbg_set_headers_cfc5f4b2c1f20549:function(t,e){t.headers=e},__wbg_set_innerHTML_edd39677e3460291:function(t,e,n){var _=g(e,n);t.innerHTML=_},__wbg_set_innerText_2f1502f2d0780499:function(t,e,n){var _=g(e,n);t.innerText=_},__wbg_set_listener_id_8b77f7eb9adb712b:function(t,e){t.__yew_listener_id=e>>>0},__wbg_set_method_c3e20375f5ae7fac:function(t,e,n){var _=g(e,n);t.method=_},__wbg_set_mode_6a55f972d62a3c88:function(t,e){t.mode=re[e]},__wbg_set_nodeValue_d947eb0a476b80d7:function(t,e,n){var _=g(e,n);t.nodeValue=_},__wbg_set_onload_7f48f88f0514211d:function(t,e){t.onload=e},__wbg_set_onmessage_0e1ffb1c0d91d2ad:function(t,e){t.onmessage=e},__wbg_set_passive_f411e67e6f28687b:function(t,e){t.passive=e!==0},__wbg_set_scrollLeft_8de8fc187e3a6808:function(t,e){t.scrollLeft=e},__wbg_set_scrollTop_bebe746cd217a3d1:function(t,e){t.scrollTop=e},__wbg_set_scrollTop_fb454582dda63417:function(t,e){t.scrollTop=e},__wbg_set_selectionEnd_01e3269db03d5d2e:function(){return b(function(t,e){t.selectionEnd=e===4294967297?void 0:e},arguments)},__wbg_set_selectionStart_d68d6955c07c2be1:function(){return b(function(t,e){t.selectionStart=e===4294967297?void 0:e},arguments)},__wbg_set_signal_f2d3f8599248896d:function(t,e){t.signal=e},__wbg_set_stream_8a7c5f563fa185b4:function(t,e){t.stream=e!==0},__wbg_set_subtree_id_8be88ea477740786:function(t,e){t.__yew_subtree_id=e>>>0},__wbg_set_type_148de20768639245:function(t,e,n){var _=g(e,n);t.type=_},__wbg_set_value_62a965e38b22b38c:function(t,e,n){var _=g(e,n);t.value=_},__wbg_set_value_c3556fce049236f0:function(t,e,n){var _=g(e,n);t.value=_},__wbg_set_value_ddc3bd01a8467bf1:function(t,e,n){var _=g(e,n);t.value=_},__wbg_shadowRoot_14828067c5922da7:function(t){let e=t.shadowRoot;return u(e)?0:d(e)},__wbg_sheet_38c9043b5f37d85d:function(t){let e=t.sheet;return u(e)?0:d(e)},__wbg_shiftKey_5558a3288542c985:function(t){return t.shiftKey},__wbg_shiftKey_564be91ec842bcc4:function(t){return t.shiftKey},__wbg_showPicker_ba1d36381dae3011:function(){return b(function(t){t.showPicker()},arguments)},__wbg_showPopover_7166cd0808998024:function(){return b(function(t){t.showPopover()},arguments)},__wbg_signal_d1285ecab4ebc5ad:function(t){return t.signal},__wbg_slot_7d421d6c9d6c8352:function(t,e){let n=e.slot,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_split_column_45c2147c02a002ac:function(t,e,n){var _=g(t,e);return _t(_,n)},__wbg_split_strings_0db49cd7ce95164e:function(t,e,n){var _=g(t,e);return rt(_,n)},__wbg_stack_0ed75d68575b0f3c:function(t,e){let n=e.stack,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_startTime_248495bfbcb427d3:function(t){return t.startTime},__wbg_static_accessor_GLOBAL_12837167ad935116:function(){let t=typeof self>"u"?null:self;return u(t)?0:d(t)},__wbg_static_accessor_GLOBAL_THIS_e628e89ab3b1c95f:function(){let t=typeof globalThis>"u"?null:globalThis;return u(t)?0:d(t)},__wbg_static_accessor_PSP_6abf543f7cb6566a:function(){return $},__wbg_static_accessor_SELF_a621d3dfbb60d0ce:function(){let t=typeof self>"u"?null:self;return u(t)?0:d(t)},__wbg_static_accessor_WINDOW_f8727f0cf888e0bd:function(){let t=typeof window>"u"?null:window;return u(t)?0:d(t)},__wbg_statusText_556131a02d60f5cd:function(t,e){let n=e.statusText,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_status_89d7e803db911ee7:function(t){return t.status},__wbg_stopPropagation_6e5e2a085214ac63:function(t){t.stopPropagation()},__wbg_stringify_2fdc12d5545a89d9:function(){return b(function(t,e,n){return JSON.stringify(t,e,n)},arguments)},__wbg_stringify_8d1cc6ff383e8bae:function(){return b(function(t){return JSON.stringify(t)},arguments)},__wbg_styleSheet_66d04471448b344e:function(t){let e=t.styleSheet;return u(e)?0:d(e)},__wbg_styleSheets_54de627270238f6f:function(t){return t.styleSheets},__wbg_styleSheets_f6881090d63936f3:function(t){return t.styleSheets},__wbg_style_0b7c9bd318f8b807:function(t){return t.style},__wbg_style_fa56cf251a93275a:function(t){return t.style},__wbg_subtree_id_1739fcadc43deeca:function(t){let e=t.__yew_subtree_id;return u(e)?4294967297:e>>>0},__wbg_table_new:function(t){return z.__wrap(t)},__wbg_tagName_0cf6d7b647352f04:function(t,e){let n=e.tagName,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_target_521be630ab05b11e:function(t){let e=t.target;return u(e)?0:d(e)},__wbg_temporal_offset_c7c50af6baa90f7c:function(t,e,n,_,o){var s=g(t,e);return it(s,n,ht(_,o))},__wbg_text_083b8727c990c8c0:function(){return b(function(t){return t.text()},arguments)},__wbg_then_0d9fe2c7b1857d32:function(t,e,n){return t.then(e,n)},__wbg_then_b9e7b3b5f1a9e1b5:function(t,e){return t.then(e)},__wbg_timeStamp_ddfe1bf5c2346d68:function(t){return t.timeStamp},__wbg_toString_964ff7fe6eca8362:function(t){return t.toString()},__wbg_toggleAttribute_d89e5c9e9053c9c4:function(){return b(function(t,e,n,_){var o=g(e,n);return t.toggleAttribute(o,_!==0)},arguments)},__wbg_toggle_52417ca95b874e83:function(){return b(function(t,e,n){var _=g(e,n);return t.toggle(_)},arguments)},__wbg_toggle_b8e3ebf1a7aaeb11:function(){return b(function(t,e,n,_){var o=g(e,n);return t.toggle(o,_!==0)},arguments)},__wbg_top_3d27ff6f468cf3fc:function(t){return t.top},__wbg_trace_9007714a6fbee374:function(t){console.trace(t)},__wbg_trace_bd16b570941b54fb:function(t,e,n,_){console.trace(t,e,n,_)},__wbg_type_4edffca24c42b74d:function(t,e){let n=e.type,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_unobserve_9365461f0482db9e:function(t,e){t.unobserve(e)},__wbg_unobserve_b16b81b864c11280:function(t,e){t.unobserve(e)},__wbg_update_f5a4b496a84cb0b6:function(){return b(function(t,e,n,_,o){return t.update(x.__wrap(e),n===4294967297?void 0:n,_===4294967297?void 0:_,o!==0)},arguments)},__wbg_valueAsNumber_5292e7ed56db5658:function(t){return t.valueAsNumber},__wbg_value_0546255b415e96c1:function(t){return t.value},__wbg_value_15684899da869c95:function(t,e){let n=e.value,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_value_d402dce7dcb16251:function(t,e){let n=e.value,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_value_e506a07878790ca0:function(t,e){let n=e.value,_=v(n,r.__wbindgen_export,r.__wbindgen_export2),o=w;c().setInt32(t+4,o,!0),c().setInt32(t+0,_,!0)},__wbg_values_5da93bc719d272cf:function(t){return Object.values(t)},__wbg_view_new:function(t){return x.__wrap(t)},__wbg_view_unwrap:function(t){return x.__unwrap(t)},__wbg_virtualdataslice_new:function(t){return O.__wrap(t)},__wbg_warn_a40b971467b219c7:function(t,e,n,_){console.warn(t,e,n,_)},__wbg_warn_f7ae1b2e66ccb930:function(t){console.warn(t)},__wbg_which_78ecd90ab7c6bdd6:function(t){return t.which},__wbg_width_7444cca5dfea0645:function(t){return t.width},__wbg_width_9bbf873307a2ac4e:function(t){return t.width},__wbg_width_ae46cb8e98ee102f:function(t){return t.width},__wbindgen_cast_0000000000000001:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_22480,Qt)},__wbindgen_cast_0000000000000002:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_5837,bt)},__wbindgen_cast_0000000000000003:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_0000000000000004:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_0000000000000005:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_0000000000000006:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_0000000000000007:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_5837,bt)},__wbindgen_cast_0000000000000008:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_0000000000000009:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_5837,F)},__wbindgen_cast_000000000000000a:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_5837,ne)},__wbindgen_cast_000000000000000b:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_23184,ft)},__wbindgen_cast_000000000000000c:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_23184,ft)},__wbindgen_cast_000000000000000d:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_23184,Yt)},__wbindgen_cast_000000000000000e:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_24472,Zt)},__wbindgen_cast_000000000000000f:function(t,e){return T(t,e,r.__wasm_bindgen_func_elem_24472,Kt)},__wbindgen_cast_0000000000000010:function(t,e){return I(t,e,r.__wasm_bindgen_func_elem_29511,te)},__wbindgen_cast_0000000000000011:function(t){return t},__wbindgen_cast_0000000000000012:function(t){return t},__wbindgen_cast_0000000000000013:function(t,e){var n=g(t,e);return n},__wbindgen_cast_0000000000000014:function(t,e){return _e(t,e)},__wbindgen_cast_0000000000000015:function(t,e){return ht(t,e)},__wbindgen_cast_0000000000000016:function(t,e){return oe(t,e)},__wbindgen_cast_0000000000000017:function(t,e){return xt(t,e)},__wbindgen_cast_0000000000000018:function(t,e){return A(t,e)},__wbindgen_cast_0000000000000019:function(t){return BigInt.asUintN(64,t)},__wbindgen_cast_000000000000001a:function(t,e){var n=yt(t,e).slice();return r.__wbindgen_export6(t,e*4,4),n},__wbindgen_cast_000000000000001b:function(t,e){var n=A(t,e).slice();return r.__wbindgen_export6(t,e*1,1),n},__wbindgen_init_externref_table:function(){let t=r.__wbindgen_externrefs,e=t.grow(4);t.set(0,void 0),t.set(e+0,void 0),t.set(e+1,null),t.set(e+2,!0),t.set(e+3,!1)},__wbindgen_object_is_undefined:function(t){return t===void 0}}}}function Yt(i,t){r.__wasm_bindgen_func_elem_23189(i,t)}function Kt(i,t){r.__wasm_bindgen_func_elem_25340(i,t)}function Zt(i,t){return r.__wasm_bindgen_func_elem_25339(i,t)}function Qt(i,t,e){r.__wasm_bindgen_func_elem_22597(i,t,e)}function bt(i,t,e){r.__wasm_bindgen_func_elem_9775(i,t,e)}function F(i,t,e){r.__wasm_bindgen_func_elem_9776(i,t,e)}function ft(i,t,e){r.__wasm_bindgen_func_elem_23190(i,t,e)}function te(i,t,e){r.__wasm_bindgen_func_elem_29528(i,t,e)}function ee(i,t,e,n){r.__wasm_bindgen_func_elem_38403(i,t,e,n)}function ne(i,t){try{let o=r.__wbindgen_add_to_stack_pointer(-16);r.__wasm_bindgen_func_elem_9777(o,i,t);var e=c().getInt32(o+0,!0),n=c().getInt32(o+4,!0),_=c().getInt32(o+8,!0);if(_)throw p(n);return p(e)}finally{r.__wbindgen_add_to_stack_pointer(16)}}var re=["open","closed"],X=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_client_free(i>>>0,1)),dt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_formatter_free(i>>>0,1)),wt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_genericsqlvirtualservermodel_free(i>>>0,1)),lt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_perspectivedebugpluginelement_free(i>>>0,1)),Y=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_perspectiveviewerelement_free(i>>>0,1)),K=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_proxysession_free(i>>>0,1)),pt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_table_free(i>>>0,1)),vt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_view_free(i>>>0,1)),Z=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_virtualdataslice_free(i>>>0,1)),mt=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>r.__wbg_virtualserver_free(i>>>0,1));function d(i){let t=r.__wbindgen_export4();return r.__wbindgen_externrefs.set(t,i),t}function tt(i,t){if(!(i instanceof t))throw new Error(`expected instance of ${t.name}`)}var J=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(i=>i.dtor(i.a,i.b));function et(i){let t=typeof i;if(t=="number"||t=="boolean"||i==null)return`${i}`;if(t=="string")return`"${i}"`;if(t=="symbol"){let _=i.description;return _==null?"Symbol":`Symbol(${_})`}if(t=="function"){let _=i.name;return typeof _=="string"&&_.length>0?`Function(${_})`:"Function"}if(Array.isArray(i)){let _=i.length,o="[";_>0&&(o+=et(i[0]));for(let s=1;s<_;s++)o+=", "+et(i[s]);return o+="]",o}let e=/\\[object ([^\\]]+)\\]/.exec(toString.call(i)),n;if(e&&e.length>1)n=e[1];else return toString.call(i);if(n=="Object")try{return"Object("+JSON.stringify(i)+")"}catch{return"Object"}return i instanceof Error?`${i.name}: ${i.message}\n${i.stack}`:n}function _e(i,t){return i=i>>>0,ie().subarray(i/4,i/4+t)}function ht(i,t){return i=i>>>0,Ct().subarray(i/8,i/8+t)}function oe(i,t){return i=i>>>0,se().subarray(i/4,i/4+t)}function yt(i,t){i=i>>>0;let e=c(),n=[];for(let _=i;_<i+4*t;_+=4)n.push(r.__wbindgen_externrefs.get(e.getUint32(_,!0)));return r.__wbindgen_export5(i,t),n}function xt(i,t){return i=i>>>0,ue().subarray(i/4,i/4+t)}function A(i,t){return i=i>>>0,R().subarray(i/1,i/1+t)}function g(i,t){return i===0?ce(t):ae(i,t)}var S=null;function c(){return(S===null||S.buffer.detached===!0||S.buffer.detached===void 0&&S.buffer!==r.memory.buffer)&&(S=new DataView(r.memory.buffer)),S}var q=null;function ie(){return(q===null||q.byteLength===0)&&(q=new Float32Array(r.memory.buffer)),q}var D=null;function Ct(){return(D===null||D.byteLength===0)&&(D=new Float64Array(r.memory.buffer)),D}function ce(i){return r.__wbindgen_externrefs.get(i)}var L=null;function se(){return(L===null||L.byteLength===0)&&(L=new Int32Array(r.memory.buffer)),L}function ae(i,t){return i=i>>>0,fe(i,t)}var N=null;function ue(){return(N===null||N.byteLength===0)&&(N=new Uint32Array(r.memory.buffer)),N}var W=null;function R(){return(W===null||W.byteLength===0)&&(W=new Uint8Array(r.memory.buffer)),W}function b(i,t){try{return i.apply(this,t)}catch(e){let n=d(e);r.__wbindgen_export3(n)}}function u(i){return i==null}function T(i,t,e,n){let _={a:i,b:t,cnt:1,dtor:e},o=(...s)=>{_.cnt++;try{return n(_.a,_.b,...s)}finally{o._wbg_cb_unref()}};return o._wbg_cb_unref=()=>{--_.cnt===0&&(_.dtor(_.a,_.b),_.a=0,J.unregister(_))},J.register(o,_,_),o}function I(i,t,e,n){let _={a:i,b:t,cnt:1,dtor:e},o=(...s)=>{_.cnt++;let a=_.a;_.a=0;try{return n(a,_.b,...s)}finally{_.a=a,o._wbg_cb_unref()}};return o._wbg_cb_unref=()=>{--_.cnt===0&&(_.dtor(_.a,_.b),_.a=0,J.unregister(_))},J.register(o,_,_),o}function ge(i,t){let e=t(i.length*1,1)>>>0;return R().set(i,e/1),w=i.length,e}function It(i,t){let e=t(i.length*8,8)>>>0;return Ct().set(i,e/8),w=i.length,e}function nt(i,t){let e=t(i.length*4,4)>>>0;for(let n=0;n<i.length;n++){let _=d(i[n]);c().setUint32(e+4*n,_,!0)}return w=i.length,e}function v(i,t,e){if(e===void 0){let a=kt.encode(i),f=t(a.length,1)>>>0;return R().subarray(f,f+a.length).set(a),w=a.length,f}let n=i.length,_=t(n,1)>>>0,o=R(),s=0;for(;s<n;s++){let a=i.charCodeAt(s);if(a>127)break;o[_+s]=a}if(s!==n){s!==0&&(i=i.slice(s)),_=e(_,n,n=s+i.length*3,1)>>>0;let a=R().subarray(_+s,_+n),f=kt.encodeInto(i,a);s+=f.written,_=e(_,n,s,1)>>>0}return w=s,_}function p(i){let t=r.__wbindgen_externrefs.get(i);return r.__wbindgen_export7(i),t}var G=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});G.decode();var be=2146435072,Q=0;function fe(i,t){return Q+=t,Q>=be&&(G=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),G.decode(),Q=t),G.decode(R().subarray(i,i+t))}var kt=new TextEncoder,w=0,de,r;function Ft(i,t){return r=i.exports,de=t,S=null,q=null,D=null,L=null,N=null,W=null,r.__wbindgen_start(),r}async function we(i,t){if(typeof Response=="function"&&i instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(i,t)}catch(_){if(i.ok&&e(i.type)&&i.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",_);else throw _}let n=await i.arrayBuffer();return await WebAssembly.instantiate(n,t)}else{let n=await WebAssembly.instantiate(i,t);return n instanceof WebAssembly.Instance?{instance:n,module:i}:n}function e(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}function le(i){if(r!==void 0)return r;i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module:i}=i:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));let t=St();i instanceof WebAssembly.Module||(i=new WebAssembly.Module(i));let e=new WebAssembly.Instance(i,t);return Ft(e,i)}async function At(i){if(r!==void 0)return r;i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module_or_path:i}=i:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));let t=St();(typeof i=="string"||typeof Request=="function"&&i instanceof Request||typeof URL=="function"&&i instanceof URL)&&(i=fetch(i));let{instance:e,module:n}=await we(await i,t);return Ft(e,n)}export{C as Client,E as Formatter,U as GenericSQLVirtualServerModel,B as PerspectiveDebugPluginElement,H as PerspectiveViewerElement,P as ProxySession,z as Table,x as View,O as VirtualDataSlice,V as VirtualServer,Pt as css_gradient,zt as css_palette,Ot as date_format_modifiers,At as default,jt as formatter,Mt as getColumnConfigDefaults,qt as getPluginConfigDefaults,Dt as get_wasm_module,Lt as get_worker_url,Nt as has_date_format_shape,Wt as init,le as initSync,Ut as parse_css_color,Bt as parse_css_gradient,Ht as parse_css_palette,Vt as plugin_utils,$t as registerPlugin,Gt as setColumnConfigDefaults,Jt as setPluginConfigDefaults,Xt as source_column};\n';
var V3 = null;
async function Le2() {
  if (V3) return V3;
  let e2 = new Blob([Pe2], {
    type: "application/javascript"
  });
  return V3 = URL.createObjectURL(e2), V3;
}
var de2 = {};
k3(de2, {
  cell_style_boolean: () => De2,
  cell_style_datetime: () => Ke2,
  cell_style_numeric: () => Ye,
  cell_style_string: () => Qe2,
  css: () => zt,
  style_cell_flash: () => W3
});
var Ae2 = `/* \u250F\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2513
 * \u2503 \u2588\u2588\u2588\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588\u2588       \u2588      \u2588      \u2588      \u2588      \u2588 \u2588\u2584  \u2580\u2588\u2588\u2588 \u2588       \u2503
 * \u2503 \u2584\u2584\u2584\u2584\u2584\u2588 \u2588\u2584\u2584\u2584\u2584\u2584 \u2584\u2584\u2584\u2584\u2584\u2588  \u2580\u2580\u2580\u2580\u2580\u2588\u2580\u2580\u2580\u2580\u2580 \u2588 \u2580\u2580\u2580\u2580\u2580\u2588 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u258C\u2590\u2588\u2588\u2588 \u2588\u2588\u2588\u2584  \u2580\u2588 \u2588 \u2580\u2580\u2580\u2580\u2580 \u2503
 * \u2503 \u2588\u2580\u2580\u2580\u2580\u2580 \u2588\u2580\u2580\u2580\u2580\u2580 \u2588\u2580\u2588\u2588\u2580\u2580 \u2584\u2584\u2584\u2584\u2584 \u2588 \u2584\u2584\u2584\u2584\u2584\u2588 \u2584\u2584\u2584\u2584\u2584\u2588 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u258C\u2590\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588\u2584   \u2588 \u2584\u2584\u2584\u2584\u2584 \u2503
 * \u2503 \u2588      \u2588\u2588\u2588\u2588\u2588\u2588 \u2588  \u2580\u2588\u2584       \u2588 \u2588\u2588\u2588\u2588\u2588\u2588      \u2588      \u2588\u2588\u2588\u258C\u2590\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2584 \u2588       \u2503
 * \u2523\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u252B
 * \u2503 Copyright (c) 2017, the Perspective Authors.                              \u2503
 * \u2503 \u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C\u254C \u2503
 * \u2503 This file is part of the Perspective library, distributed under the terms \u2503
 * \u2503 of the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). \u2503
 * \u2517\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u251B
 */

@keyframes pulse_pos {
    0% {
        background-color: var(
            --pulse--background-color-start,
            rgba(0, 128, 255, 0.5)
        );
    }

    100% {
        background-color: var(
            --pulse--background-color-end,
            rgba(0, 128, 255, 0)
        );
    }
}

@keyframes pulse_pos2 {
    0% {
        background-color: var(
            --pulse--background-color-start,
            rgba(0, 128, 255, 0.5)
        );
    }

    100% {
        background-color: var(
            --pulse--background-color-end,
            rgba(0, 128, 255, 0)
        );
    }
}

@keyframes pulse_neg {
    0% {
        background-color: var(
            --pulse--background-color-start,
            rgba(255, 25, 0, 0.5)
        );
    }

    100% {
        background-color: var(
            --pulse--background-color-end,
            rgba(255, 25, 0, 0)
        );
    }
}

@keyframes pulse_neg2 {
    0% {
        background-color: var(
            --pulse--background-color-start,
            rgba(255, 25, 0, 0.5)
        );
    }

    100% {
        background-color: var(
            --pulse--background-color-end,
            rgba(255, 25, 0, 0)
        );
    }
}
`;
function De2(e2, t, n, r3) {
  if (r3._is_hidden_by_aggregate_depth)
    n.style.backgroundColor = "", n.style.color = "";
  else {
    let [_3] = r3.user === true ? e2._pos_fg_color : r3.user === false ? e2._neg_fg_color : ["", 0, 0, 0, ""];
    n.style.backgroundColor = "", n.style.color = _3;
  }
}
var se2 = {};
k3(se2, {
  blend: () => H2,
  hslToRgb: () => ie2,
  infer_foreground_from_background: () => C3,
  make_color_record: () => m3,
  mixRgb: () => Ge2,
  parseColor: () => h2,
  rgbToHex: () => w3,
  rgbToHsl: () => ze2,
  rgbaToRgb: () => E3,
  sampleGradientRgb: () => oe2
});
var Oe2 = /* @__PURE__ */ new Map();
var P3 = null;
function Ne2(e2) {
  let t = e2.startsWith("#") ? e2.slice(1) : e2;
  if (t.length === 3 || t.length === 4) {
    let n = parseInt(t[0] + t[0], 16), r3 = parseInt(t[1] + t[1], 16), _3 = parseInt(t[2] + t[2], 16);
    if (!isNaN(n) && !isNaN(r3) && !isNaN(_3))
      return [n, r3, _3];
  } else if (t.length === 6 || t.length === 8) {
    let n = parseInt(t.slice(0, 2), 16), r3 = parseInt(t.slice(2, 4), 16), _3 = parseInt(t.slice(4, 6), 16);
    if (!isNaN(n) && !isNaN(r3) && !isNaN(_3))
      return [n, r3, _3];
  }
  return null;
}
function Fe2(e2) {
  let t = e2.match(
    /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/i
  );
  return t ? [
    Math.round(parseFloat(t[1])),
    Math.round(parseFloat(t[2])),
    Math.round(parseFloat(t[3]))
  ] : null;
}
function kt(e2) {
  if (!P3) {
    let n = document.createElement("canvas");
    n.width = n.height = 1, P3 = n.getContext("2d");
  }
  if (!P3)
    return [0, 0, 0];
  P3.fillStyle = "#000", P3.fillStyle = e2;
  let t = P3.fillStyle;
  return Ne2(t) ?? Fe2(t) ?? [0, 0, 0];
}
function h2(e2) {
  let t = e2.trim(), n = Oe2.get(t);
  if (n)
    return n;
  let r3 = Ne2(t) ?? Fe2(t) ?? kt(t);
  return Oe2.set(t, r3), r3;
}
function _e3(e2) {
  return Math.max(0, Math.min(255, Math.round(e2))).toString(16).padStart(2, "0");
}
function w3([e2, t, n]) {
  return `#${_e3(e2)}${_e3(t)}${_e3(n)}`;
}
function oe2(e2, t) {
  if (e2.length === 0)
    return [0, 0, 0];
  if (t <= e2[0].offset)
    return e2[0].rgb;
  let n = e2[e2.length - 1];
  if (t >= n.offset)
    return n.rgb;
  for (let r3 = 0; r3 + 1 < e2.length; r3++) {
    let _3 = e2[r3], i7 = e2[r3 + 1];
    if (t > i7.offset)
      continue;
    let o2 = i7.offset - _3.offset, s = o2 > 0 ? (t - _3.offset) / o2 : 0;
    return [
      _3.rgb[0] + (i7.rgb[0] - _3.rgb[0]) * s,
      _3.rgb[1] + (i7.rgb[1] - _3.rgb[1]) * s,
      _3.rgb[2] + (i7.rgb[2] - _3.rgb[2]) * s
    ];
  }
  return n.rgb;
}
function ze2([e2, t, n]) {
  let r3 = e2 / 255, _3 = t / 255, i7 = n / 255, o2 = Math.max(r3, _3, i7), s = Math.min(r3, _3, i7), a = (o2 + s) / 2, u = o2 - s, g2 = 0, c2 = 0;
  return u !== 0 && (c2 = a > 0.5 ? u / (2 - o2 - s) : u / (o2 + s), o2 === r3 ? g2 = ((_3 - i7) / u + (_3 < i7 ? 6 : 0)) * 60 : o2 === _3 ? g2 = ((i7 - r3) / u + 2) * 60 : g2 = ((r3 - _3) / u + 4) * 60), [g2, c2, a];
}
function ie2([e2, t, n]) {
  let r3 = (e2 % 360 + 360) % 360 / 360;
  if (t === 0) {
    let s = Math.round(n * 255);
    return [s, s, s];
  }
  let _3 = n < 0.5 ? n * (1 + t) : n + t - n * t, i7 = 2 * n - _3, o2 = (s) => (s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? i7 + (_3 - i7) * 6 * s : s < 1 / 2 ? _3 : s < 2 / 3 ? i7 + (_3 - i7) * (2 / 3 - s) * 6 : i7);
  return [
    Math.round(o2(r3 + 1 / 3) * 255),
    Math.round(o2(r3) * 255),
    Math.round(o2(r3 - 1 / 3) * 255)
  ];
}
function Ge2(e2, t, n = 0.5) {
  return [
    Math.round(Math.sqrt(e2[0] * e2[0] * (1 - n) + t[0] * t[0] * n)),
    Math.round(Math.sqrt(e2[1] * e2[1] * (1 - n) + t[1] * t[1] * n)),
    Math.round(Math.sqrt(e2[2] * e2[2] * (1 - n) + t[2] * t[2] * n))
  ];
}
function H2(e2, t) {
  return w3(Ge2(h2(e2), [t[0], t[1], t[2]], 0.5));
}
function E3([e2, t, n, r3], _3 = [255, 255, 255]) {
  function i7(o2, s) {
    return ((1 - r3) * (_3[o2] / 255) + r3 * (s / 255)) * 255;
  }
  return [i7(0, e2), i7(1, t), i7(2, n)];
}
function C3([e2, t, n]) {
  return Math.sqrt(e2 * e2 * 0.299 + t * t * 0.587 + n * n * 0.114) > 130 ? "#161616" : "#ffffff";
}
function Rt(e2) {
  let [t, n, r3] = ze2(e2), [_3, i7, o2] = e2, [s, a, u] = ie2([t - 15, n, r3]), [g2, c2, l2] = ie2([t + 15, n, r3]);
  return `linear-gradient(to right top,rgb(${s},${a},${u}),rgb(${_3},${i7},${o2}) 50%,rgb(${g2},${c2},${l2}))`;
}
function m3(e2) {
  let t = h2(e2), n = Rt(t);
  return [
    e2,
    t[0],
    t[1],
    t[2],
    n,
    `rgba(${t[0]},${t[1]},${t[2]},1)`,
    `rgba(${t[0]},${t[1]},${t[2]},0)`
  ];
}
var le3 = {};
k3(le3, {
  DATETIME_MODES: () => ce2,
  NUMBER_BG_MODES: () => qe2,
  NUMBER_FG_MODES: () => We2,
  STRING_MODES: () => ae2,
  bg_modes_for: () => j3,
  fg_modes_for: () => $3,
  isMetaColumn: () => He2,
  parse_bg_mode: () => x3,
  parse_fg_mode: () => v2,
  resolve_column_style: () => Lt
});
var Tt = [
  "formatter",
  "source_column",
  "parse_css_color",
  "parse_css_gradient",
  "parse_css_palette",
  "css_gradient",
  "css_palette",
  "has_date_format_shape",
  "date_format_modifiers"
];
var Be2;
function Ue2(e2) {
  return Object.fromEntries(
    Tt.map((t) => [t, e2[t]])
  );
}
function Ve2(e2) {
  Be2 = e2;
}
function y3() {
  return Be2;
}
var Mt = /^__(?:ROW_PATH(?:_\d+)?|ID|GROUPING_ID)__$/;
function He2(e2) {
  return Mt.test(e2);
}
var We2 = [
  "disabled",
  "color",
  "bar",
  "label-bar"
];
var qe2 = [
  "disabled",
  "color",
  "gradient",
  "pulse"
];
var ae2 = ["disabled", "color", "series"];
var ce2 = ["disabled", "color"];
function $3(e2) {
  switch (e2) {
    case "integer":
    case "float":
      return We2;
    case "string":
      return ae2;
    case "date":
    case "datetime":
      return ce2;
    default:
      return [];
  }
}
function j3(e2) {
  switch (e2) {
    case "integer":
    case "float":
      return qe2;
    case "string":
      return ae2;
    case "date":
    case "datetime":
      return ce2;
    default:
      return [];
  }
}
function v2(e2, t) {
  return $3(e2).includes(t) ? t : void 0;
}
function x3(e2, t) {
  return j3(e2).includes(t) ? t : void 0;
}
function $e2(e2) {
  if (typeof e2 != "string")
    return {};
  let t = y3().parse_css_gradient(e2), n = y3().parse_css_palette(e2)?.map(w3);
  return {
    color: Pt(e2) ? m3(e2) : void 0,
    stops: t,
    palette: n
  };
}
function Pt(e2) {
  return !e2.trim().toLowerCase().startsWith("linear-gradient(");
}
function je2(e2) {
  return e2 ? [
    m3(w3(e2[0].rgb)),
    m3(w3(e2[e2.length - 1].rgb))
  ] : [void 0, void 0];
}
function Lt(e2) {
  let { fg_color: t, bg_color: n, ...r3 } = e2, _3 = $e2(t), i7 = $e2(n), [o2, s] = je2(_3.stops), [a, u] = je2(i7.stops);
  return {
    ...r3,
    fg_color: _3.color,
    bg_color: i7.color,
    fg_stops: _3.stops,
    bg_stops: i7.stops,
    pos_fg_color: s,
    neg_fg_color: o2,
    pos_bg_color: u,
    neg_bg_color: a,
    fg_palette: _3.palette,
    bg_palette: i7.palette
  };
}
function Ke2(e2, t, n, r3) {
  let _3 = v2("datetime", t?.fg_mode) ?? "disabled", i7 = x3("datetime", t?.bg_mode) ?? "disabled", o2 = "", s = "";
  if (
    // @ts-ignore
    !r3._is_hidden_by_aggregate_depth && r3.user !== null
  ) {
    if (i7 === "color") {
      let [a, u, g2, c2] = t?.bg_color ?? e2._color;
      if (s = a, _3 !== "color") {
        let l2 = e2._plugin_background;
        o2 = C3(
          E3([u, g2, c2, 1], l2)
        );
      }
    }
    _3 === "color" && (o2 = (t?.fg_color ?? e2._color)[0]);
  }
  n.style.color = o2, n.style.backgroundColor = s;
}
function W3(e2, t, n, [, , , , , r3, _3], [, , , , , i7, o2]) {
  let s = e2._ids?.[t.dy ?? 0]?.join("|"), a = e2._column_paths[t.x];
  if (e2.last_reverse_columns?.has(a) && e2.last_reverse_ids?.has(s)) {
    let u = e2.last_reverse_ids?.get(s), g2 = e2.last_reverse_columns.get(a);
    e2._is_old_viewport ? g2 !== void 0 && u !== void 0 && e2.last_meta?.[g2]?.[u] !== void 0 && e2.last_meta[g2][u] > (t.user ?? 0) ? (n.style.setProperty("--pulse--background-color-start", i7), n.style.setProperty("--pulse--background-color-end", o2), n.style.animationName === "pulse_neg" ? n.style.animation = "pulse_neg2 0.5s linear" : n.style.animation = "pulse_neg 0.5s linear") : g2 !== void 0 && u !== void 0 && e2.last_meta?.[g2]?.[u] !== void 0 && e2.last_meta[g2][u] < (t.user ?? 0) ? (n.style.setProperty("--pulse--background-color-start", r3), n.style.setProperty("--pulse--background-color-end", _3), n.style.animationName === "pulse_pos" ? n.style.animation = "pulse_pos2 0.5s linear" : n.style.animation = "pulse_pos 0.5s linear") : u !== t.dy && (n.style.animation = "") : n.style.animation = "";
  } else
    n.style.animation = "";
}
var ge3 = {};
k3(ge3, {
  format_raw: () => ue2,
  free_formatters: () => Ot2
});
var At = /* @__PURE__ */ new Map();
var q3 = /* @__PURE__ */ new WeakMap();
function Dt(e2, t) {
  if (e2 === "integer" || e2 === "float")
    return t.number_format;
  if (e2 === "date" || e2 === "datetime")
    return t.date_format;
}
function ue2(e2, t) {
  let n = Dt(e2, t), r3 = At;
  if (n !== void 0) {
    let _3 = q3.get(t);
    _3 === void 0 && (_3 = /* @__PURE__ */ new Map(), q3.set(t, _3)), r3 = _3;
  }
  return r3.has(e2) || r3.set(e2, y3().formatter(e2, n)), r3.get(e2);
}
function Ot2(e2) {
  for (let t of Object.values(e2)) {
    let n = q3.get(t);
    if (n !== void 0) {
      q3.delete(t);
      for (let r3 of n.values())
        r3?.free();
    }
  }
}
var Xe2 = 1;
function Nt(e2, t, n, r3, _3) {
  if (r3 == null) {
    e2.style.removeProperty("--psp-bar-size"), e2.removeAttribute("data-psp-label");
    return;
  }
  let i7 = Math.max(
    0,
    Math.min(
      Xe2,
      Math.abs(r3 / t.fg_gradient) * Xe2
    )
  ), o2 = Number.isFinite(i7) ? (i7 * 100).toFixed(2) : "100";
  if (e2.style.setProperty("--psp-bar-size", `${o2}%`), e2.style.setProperty("--psp-bar-anchor", r3 < 0 ? "100%" : "0%"), _3) {
    let s = ue2(n ?? "float", t);
    e2.setAttribute(
      "data-psp-label",
      s ? s.format(r3) : String(r3)
    );
  } else
    e2.removeAttribute("data-psp-label");
}
function Ze(e2) {
  return [
    "",
    e2._plugin_background[0],
    e2._plugin_background[1],
    e2._plugin_background[2],
    "",
    "",
    ""
  ];
}
function Ye(e2, t, n, r3, _3, i7) {
  let o2 = v2("float", t?.fg_mode) ?? "color", s = x3("float", t?.bg_mode) ?? "disabled", a = (_3.user ?? 0) > 0, u = (_3.user ?? 0) < 0, g2 = t?.pos_bg_color ?? e2._pos_bg_color, c2 = t?.neg_bg_color ?? e2._neg_bg_color, l2 = a ? g2 : u ? c2 : Ze(e2);
  if (r3.style.position = "", _3._is_hidden_by_aggregate_depth)
    r3.style.animation = "", r3.style.backgroundColor = "";
  else
    switch (s) {
      case "color":
        r3.style.animation = "", r3.style.backgroundColor = l2[0];
        break;
      case "gradient": {
        let S4 = t?.bg_stops ?? e2._default_bg_color_stops, X4 = 0.5 + 0.5 * Math.max(
          -1,
          Math.min(
            1,
            (_3.user ?? 0) / (t?.bg_gradient ?? 1)
          )
        ), D6 = oe2(S4, X4);
        r3.style.animation = "", r3.style.color = C3(D6), r3.style.backgroundColor = w3(D6);
        break;
      }
      case "pulse":
        W3(
          e2,
          _3,
          r3,
          g2,
          c2
        ), r3.style.backgroundColor = "";
        break;
      case "disabled":
        r3.style.animation = "", r3.style.backgroundColor = "";
        break;
    }
  let d3 = t?.pos_fg_color ?? e2._pos_fg_color, f2 = t?.neg_fg_color ?? e2._neg_fg_color, b4 = a ? d3 : u ? f2 : Ze(e2), [p2, , , , I3] = b4;
  if (_3._is_hidden_by_aggregate_depth) {
    r3.style.backgroundColor = "", r3.style.color = "", r3.style.removeProperty("--psp-bar-size"), r3.removeAttribute("data-psp-label");
    return;
  }
  switch (o2) {
    case "disabled":
      if (s === "color") {
        let S4 = e2._plugin_background;
        r3.style.color = C3(
          E3(
            [l2[1], l2[2], l2[3], 1],
            S4
          )
        );
      } else s !== "gradient" && (r3.style.color = "");
      break;
    case "bar":
    case "label-bar":
      r3.style.color = "", r3.style.setProperty("--psp-label-bar-color", I3), r3.style.setProperty("--psp-label-bar-bg", p2), Nt(
        r3,
        t,
        n,
        _3.user,
        o2 === "label-bar"
      );
      break;
    case "color":
      r3.style.color = p2;
      break;
  }
}
function Ft(e2, t, n) {
  e2._series_color_map.has(t) || (e2._series_color_map.set(t, /* @__PURE__ */ new Map()), e2._series_color_seed.set(t, 0));
  let r3 = e2._series_color_map.get(t);
  if (!r3.has(n)) {
    let _3 = e2._series_color_seed.get(t) ?? 0;
    r3.set(n, _3), e2._series_color_seed.set(t, _3 + 1);
  }
  return r3.get(n) ?? 0;
}
function Je(e2, t, n) {
  let r3 = t && t.length > 0 ? t : e2._series_palette;
  return r3[n % r3.length];
}
function Qe2(e2, t, n, r3) {
  let _3 = v2("string", t?.fg_mode) ?? "disabled", i7 = x3("string", t?.bg_mode) ?? "disabled", o2 = r3.column_header?.[e2._config.split_by.length], s = r3.user, a = "", u = "";
  if (!r3._is_hidden_by_aggregate_depth && s !== null && s !== void 0 && o2) {
    let g2 = _3 === "series" || i7 === "series" ? Ft(e2, o2, s) : 0, c2;
    if (i7 === "color") {
      let [l2, d3, f2, b4] = t?.bg_color ?? e2._color;
      u = l2, c2 = [d3, f2, b4];
    } else i7 === "series" && (u = Je(e2, t?.bg_palette, g2), c2 = h2(u));
    if (_3 === "color")
      a = (t?.fg_color ?? e2._color)[0];
    else if (_3 === "series")
      a = Je(e2, t?.fg_palette, g2);
    else if (c2 !== void 0) {
      let l2 = e2._plugin_background;
      a = C3(
        E3([...c2, 1], l2)
      );
    }
  }
  n.style.color = a, n.style.backgroundColor = u, t?.link === true && n.children[0] && (n.children[0].style.color = a);
}
var zt = Ae2;
var fe2 = {};
k3(fe2, {
  ALIGNS: () => Gt,
  GENERIC_FONT_FAMILIES: () => nt,
  color_group: () => Vt,
  css_font_family: () => Bt,
  format_fields: () => Ut
});
var Gt = [
  "top-left",
  "top",
  "top-right",
  "left",
  "center",
  "right",
  "bottom-left",
  "bottom",
  "bottom-right"
];
var nt = [
  "inherit",
  "monospace",
  "sans-serif",
  "serif",
  "system-ui"
];
function Bt(e2) {
  return nt.includes(e2) ? e2 : `"${e2.replace(/["\\]/g, "\\$&")}"`;
}
function Ut(e2) {
  return e2 === "integer" || e2 === "float" ? [{ kind: "NumberFormat" }] : e2 === "date" || e2 === "datetime" ? [{ kind: "DatetimeFormat" }] : [];
}
function Vt(e2, t, n) {
  let r3 = $3(e2), _3 = j3(e2);
  if (r3.length === 0 && _3.length === 0)
    return;
  let i7 = e2 === "integer" || e2 === "float" ? "color" : "disabled", o2 = v2(e2, t?.fg_mode) ?? i7, s = x3(e2, t?.bg_mode) ?? "disabled";
  return { kind: "Group", key: "color", fields: [
    et2("fg_mode", r3, i7),
    ...tt(e2, "fg", o2, n),
    et2("bg_mode", _3, "disabled"),
    ...tt(e2, "bg", s, n)
  ] };
}
var Ht = {
  disabled: "Disabled",
  color: "Color",
  bar: "Bar",
  "label-bar": "Gradient",
  gradient: "Gradient",
  pulse: "Pulse",
  series: "Series"
};
function et2(e2, t, n) {
  return {
    kind: "Enum",
    key: e2,
    default: n,
    variants: t.map((r3) => ({ value: r3, label: Ht[r3] }))
  };
}
function tt(e2, t, n, r3) {
  if (n === "disabled")
    return [];
  let _3 = r3(), i7 = `${t}_color`;
  if (e2 === "integer" || e2 === "float") {
    let o2 = _3[`_pos_${t}_color`][0], s = _3[`_neg_${t}_color`][0], a = n === "gradient" || n === "pulse" ? {
      kind: "GradientStops",
      key: i7,
      default: y3().css_gradient([
        { color: s, offset: 0 },
        {
          color: w3(
            _3._plugin_background
          ),
          offset: 0.5
        },
        { color: o2, offset: 1 }
      ])
    } : {
      kind: "GradientStops",
      key: i7,
      default: y3().css_gradient([
        { color: s, offset: 0 },
        { color: o2, offset: 1 }
      ]),
      discrete: true
    };
    return n === "bar" || n === "label-bar" || n === "gradient" ? [
      a,
      {
        kind: "Number",
        key: `${t}_gradient`,
        include: true,
        default: 0,
        default_stat: "abs_max"
      }
    ] : [a];
  } else return n === "series" ? [
    {
      kind: "Palette",
      key: i7,
      default: y3().css_palette(_3._series_palette)
    }
  ] : [{ kind: "Color", key: i7, default: _3._color[0] }];
}
var be3 = {};
k3(be3, {
  readThemeStyle: () => Wt
});
var $t = "rgba(0, 0, 0, 0)";
function L2(e2, t, n) {
  let r3 = window.getComputedStyle(e2).getPropertyValue(t).trim();
  return r3.length > 0 && r3 !== $t ? r3 : n;
}
function jt(e2, t) {
  let n = (i7) => {
    let o2 = [];
    for (let s = 1; ; s++) {
      let a = L2(e2, `${i7}${s}--color`, "");
      if (!a)
        break;
      o2.push(w3(h2(a)));
    }
    return o2;
  }, r3 = n("--psp-datagrid--series-");
  if (r3.length > 0)
    return r3;
  let _3 = n("--psp-charts--series-");
  return _3.length > 0 ? _3 : [w3(h2(t))];
}
function Wt(e2) {
  let t = L2(e2, "--psp-theme-name", ""), n = h2(
    L2(e2, "--psp--background-color", "#FFFFFF")
  ), r3 = m3(
    L2(e2, "--psp-datagrid--pos-cell--color", "#338DCD")
  ), _3 = m3(
    L2(e2, "--psp-datagrid--neg-cell--color", "#FF5942")
  ), i7 = m3(
    H2(r3[0], n)
  ), o2 = m3(
    H2(_3[0], n)
  ), s = m3(
    L2(e2, "--psp-active--color", "#ff0000")
  ), a = jt(e2, s[0]), u = [
    {
      rgb: [o2[1], o2[2], o2[3]],
      offset: 0
    },
    { rgb: n, offset: 0.5 },
    {
      rgb: [i7[1], i7[2], i7[3]],
      offset: 1
    }
  ];
  return {
    _theme: t,
    _plugin_background: n,
    _color: s,
    _pos_fg_color: r3,
    _neg_fg_color: _3,
    _pos_bg_color: i7,
    _neg_bg_color: o2,
    _default_bg_color_stops: u,
    _series_palette: a
  };
}
function rt(e2) {
  let t = Ue2(e2);
  return Ve2(t), Object.freeze({
    ...t,
    format: ge3,
    cell_style: de2,
    color: se2,
    column_style: le3,
    schema: fe2,
    theme_style: be3
  });
}
async function K3(e2, t) {
  await _e(e2, t);
}
var pe2;
be(async (e2) => {
  let t = await Le2(), [n, r3] = await Promise.all([
    pe2 === void 0 ? import(
      /* webpackIgnore: true */
      /* @vite-ignore */
      t
    ) : pe2,
    e2 instanceof WebAssembly.Module ? e2 : WebAssembly.compile(e2)
  ]);
  return await n.default({ module_or_path: r3 }), await n.init(r3, t, rt(n)), { glue: n, module: r3 };
});
function Xt(e2) {
  return typeof e2 == "object" && !(e2 instanceof Promise) && !(e2 instanceof Response) && !(e2 instanceof ArrayBuffer) && !ArrayBuffer.isView(e2);
}
async function me2(e2, t) {
  let n = Xt(e2) ? e2 : { viewer: e2 }, { viewer: r3, migrate: _3 } = n;
  if (r3 === void 0 && _3 === void 0)
    throw new Error(
      "init_client requires a wasm source or a {viewer, migrate} registration"
    );
  t !== void 0 && (pe2 = t), await K3({ viewer: r3, migrate: _3 });
}
async function he2() {
  return await ve();
}
async function ye3(e2, t, n) {
  return (await ve()).migrate(e2, t, n);
}
async function ve2(e2, t, n) {
  (await ve()).validate(e2, t, n);
}
var Kn = { create_validator: he2, init: K3, init_client: me2, migrate: ye3, validate: ve2 };

// ../../node_modules/.pnpm/regular-table@0.9.2/node_modules/regular-table/dist/esm/regular-table.js
var G4 = 0;
var k4 = 0;
var te4 = performance.now();
function ie3() {
  let w5 = performance.now(), e2 = w5 - te4, t = G4, i7 = k4 * 1e3 / e2, s = 1e3 / t, n = k4;
  return G4 = 0, k4 = 0, te4 = w5, { avg: t, real_fps: i7, virtual_fps: s, num_frames: n, elapsed: e2 };
}
function se3(w5) {
  G4 = (G4 * k4 + w5) / (k4 + 1), k4 += 1;
}
var D3 = /* @__PURE__ */ new Map();
async function ne3(w5) {
  return await new Promise(requestAnimationFrame), await D3.get(w5)?.promise;
}
async function $4(w5, e2) {
  if (D3.has(w5) && (await D3.get(w5)?.promise, D3.has(w5))) {
    await D3.get(w5)?.promise;
    return;
  }
  D3.set(w5, Promise.withResolvers());
  try {
    return await e2();
  } finally {
    let t = D3.get(w5);
    D3.delete(w5), t?.resolve(void 0);
  }
}
var ue3 = navigator.userAgent.toLowerCase().indexOf("firefox") > -1;
var re2 = ue3 ? 5e6 : 1e7;
var oe3 = ":host{position:absolute;top:0px;left:0px;right:0px;bottom:0px;overflow:scroll;overflow-anchor:none;overscroll-behavior:none;-webkit-overflow-scrolling:touch;}div.rt-virtual-panel{position:absolute;top:0;left:0;right:0;pointer-events:none;}div.rt-scroll-table-clip{position:sticky;contain:strict;overflow-anchor:none;width:100%;height:100%;}slot{position:absolute;overflow:hidden;overflow-anchor:none;}";
var fe3 = "--regular-table--clip-x";
var _e4 = "--regular-table--clip-y";
var be4 = "--regular-table--transform-x";
var pe3 = "--regular-table--transform-y";
var we3 = '<div class="rt-virtual-panel"></div><div class="rt-scroll-table-clip"><slot></slot></div>';
var ge4 = 1;
var q4 = class extends HTMLElement {
  a;
  i;
  r;
  X;
  G;
  f;
  _;
  b;
  q;
  s;
  e;
  t;
  it;
  st;
  table_model;
  n;
  C;
  U;
  h;
  o;
  async draw(e2 = {}) {
    return typeof e2.throttle < "u" && !e2.throttle ? await ae3.call(this, e2) : await $4(this, () => ae3.call(this, e2));
  }
  async flush() {
    do
      await ne3(this);
    while (this.C);
  }
  async predraw(e2, t, i7 = {}) {
    let { invalid_viewport: s = true, preserve_width: n = false, cache: r3 = false, scroll_left: o2 = this.scrollLeft, scroll_top: l2 = this.scrollTop, container_height: u = t, throttle: d3 } = i7, h3 = () => Object.assign(() => true, { inline: true }), a = async () => (await this.draw({ invalid_viewport: s, preserve_width: n, cache: r3, throttle: d3 }), h3());
    if (!this.t) return console.warn("data listener not configured"), h3();
    let { num_columns: _3, num_rows: p2 } = await this.Y(r3);
    if (!this.e.row_height) return await a();
    let c2 = p2 || 0, g2 = _3 || 0, f2 = this.j(() => e2, () => t, () => u);
    this.r = f2;
    let m5 = Math.round(this.A(c2)), v4 = Number.isFinite(f2.containerHeight) ? Math.min(l2, Math.max(0, m5 - f2.containerHeight)) : l2, b4, M4, R5 = false, z5 = false;
    for (let T5 = 0; T5 < 2; T5++) {
      let V5 = this.t.row_headers_length, H4 = this.K(c2, g2, v4, o2), A4 = this.Ce(H4, g2);
      if (A4 === void 0) return await a();
      if (H4.end_col = Math.min(g2, A4 + ge4), T5 === 0) {
        let { invalid_row: E5, invalid_column: x5 } = this.Z(H4);
        z5 = !!(this.b || x5), R5 = z5 || E5 || s;
      } else if (Math.floor(H4.start_col) === Math.floor(b4.start_col) && Math.ceil(H4.end_col) <= Math.ceil(b4.end_col)) {
        H4.end_col = b4.end_col, b4 = H4;
        break;
      }
      if (b4 = H4, !R5) break;
      M4 = await this.t.view(Math.floor(b4.start_col), Math.floor(b4.start_row), Math.ceil(b4.end_col), Math.ceil(b4.end_row));
      let C4 = M4.num_row_headers ?? M4.row_headers?.[0]?.length ?? 0;
      if (C4 === V5) break;
      this.t.row_headers_length = C4;
    }
    let y5 = this.t;
    return Object.assign(() => {
      if (this.r = f2, this.J(b4), this.Q(s, c2, g2, n), !R5 || M4 === void 0) return this.p(b4), true;
      let T5 = true, V5 = () => {
        T5 && (this.p(b4), T5 = false);
        for (let A4 of this.n) A4({ detail: this });
      }, H4 = this.table_model.draw_sync(f2, y5, this.q, n, b4, g2, M4, V5);
      return this.ee(b4, c2, g2, n, z5), y5 === this.t && (this.b = false), H4 || this.draw({ invalid_viewport: true }), H4;
    }, { inline: false });
  }
  async Y(e2) {
    e2 || this.table_model.Te();
    let t = await this.table_model.Ee(this.t);
    return this.U = t.num_columns || 0, this.e.row_height = t.row_height || this.e.row_height, t.num_row_headers !== void 0 && (this.t.row_headers_length = t.num_row_headers), t.num_column_headers !== void 0 && (this.t.column_headers_length = t.num_column_headers), t;
  }
  j(e2, t, i7) {
    let s = this.i === "none" || this.i === "horizontal";
    return { width: this.i === "none" || this.i === "vertical" ? 1 / 0 : e2(), height: s ? 1 / 0 : t(), containerHeight: s ? 1 / 0 : i7() };
  }
  Q(e2, t, i7, s) {
    this.te(t), s || this.ie(e2, i7);
  }
  ee(e2, t, i7, s, n) {
    this.p(e2);
    let r3 = this.e.row_height;
    this.table_model.header.reset_header_cache(), r3 !== this.e.row_height && this.te(t), s || this.ie(n, i7);
  }
  Ce(e2, t) {
    if (this.i === "none" || this.i === "vertical") return e2.end_col;
    let { indices: i7, override: s } = this.e, n = (h3) => s[h3] ?? i7[h3], r3 = this.t.row_headers_length, o2 = 0;
    for (let h3 = 0; h3 < r3; h3++) {
      let a = n(h3);
      if (a === void 0) return;
      o2 += a;
    }
    let l2 = Math.floor(e2.start_col), u = i7[r3 + l2] ?? 0, d3 = l2;
    for (; d3 < t && o2 - u <= this.r.width; ) {
      let h3 = n(r3 + d3);
      if (h3 === void 0) return;
      o2 += h3, d3++;
    }
    return d3;
  }
  Se() {
    if (this.f === void 0 || this._ === void 0 || !this.t || this.i === "none" || this.i === "vertical" || this._ >= (this.U ?? 0)) return;
    let { indices: e2, override: t } = this.e, i7 = this.t.row_headers_length, s = 0;
    for (let r3 = 0; r3 < i7; r3++) s += e2[r3] || 0;
    for (let r3 = this.f; r3 < this._; r3++) {
      let o2 = i7 + r3, l2 = t[o2] ?? e2[o2];
      if (l2 === void 0) return;
      s += l2;
    }
    let n = e2[i7 + this.f];
    s - (n ?? 0) <= this.r.width && this.draw({ invalid_viewport: true });
  }
  Le() {
    if (!this.o) {
      this.o = [document.createElement("table"), document.createElement("td")], this.o[0].style.visibility = "hidden", this.o[0].style.position = "absolute";
      let e2 = document.createElement("tbody"), t = document.createElement("tr");
      this.o[1].textContent = "X", t.appendChild(this.o[1]), e2.appendChild(t), this.o[0].appendChild(e2);
    }
    this.appendChild(this.o[0]), this.e.row_height = this.o[1].offsetHeight, this.o[0].remove();
  }
  xe() {
    if (this.attachShadow({ mode: "open" }), !this.shadowRoot) return;
    let e2 = new CSSStyleSheet();
    e2.replaceSync(oe3), this.shadowRoot.adoptedStyleSheets = [e2], this.shadowRoot.innerHTML = we3;
    let [t, i7] = this.shadowRoot.children;
    this.s = i7, this.a = t, this.se();
  }
  se() {
    this.s && (this.i === "both" || this.i === "vertical" ? this.s.style.top = "0px" : this.s.style.removeProperty("top"), this.i === "both" || this.i === "horizontal" ? this.s.style.left = "0px" : this.s.style.removeProperty("left"), this.i !== "both" ? this.s.style.contain = "none" : this.s.style.removeProperty("contain"));
  }
  K(e2, t, i7, s) {
    let { start_row: n, end_row: r3 } = this.He(e2, i7), { start_col: o2, end_col: l2 } = this.P(t, s);
    return { start_col: o2, end_col: l2, start_row: n, end_row: r3 };
  }
  Z({ start_col: e2, end_col: t, start_row: i7, end_row: s }) {
    i7 = Math.floor(i7), s = Math.ceil(s), e2 = Math.floor(e2), t = Math.ceil(t);
    let n = this.f !== e2, r3 = this.X !== i7 || this.G !== s || this._ !== t;
    return { invalid_column: n, invalid_row: r3 };
  }
  J({ start_col: e2, end_col: t, start_row: i7, end_row: s }) {
    this.f = Math.floor(e2), this._ = Math.ceil(t), this.X = Math.floor(i7), this.G = Math.ceil(s);
  }
  ie(e2, t) {
    if (e2) if (this.i === "vertical" || this.i === "none") {
      let i7 = 0;
      for (let s of this.e.indices) i7 += s || 0;
      this.a.style.width = i7.toPrecision(10) + "px";
    } else {
      let i7 = this.Re(t);
      if (i7 !== 0) {
        let s = this.r.width + i7 + 2;
        this.a.style.width = s.toPrecision(10) + "px";
      } else this.a.style.width = "1px";
    }
  }
  te(e2) {
    let t = this.A(e2);
    this.a.style.height = `${t.toPrecision(10)}px`;
  }
  A(e2) {
    let { row_height: t = 0 } = this.e, i7 = this.t.column_headers_length * t;
    return Math.min(re2, e2 * t + i7);
  }
  ne(e2, t) {
    let i7 = this.table_model.table.style;
    i7.setProperty(fe3, `${e2}px`), i7.setProperty(_e4, `${t}px`), i7.setProperty(be4, `${-e2}px`), i7.setProperty(pe3, `${-t}px`);
  }
  p(e2) {
    let t = (this.e.row_height || 0) * (e2.start_row % 1) || 0, i7 = (this.table_model.c || 0) + Math.floor(e2.start_col), s = (this.e.indices[i7] ?? this.table_model.Ae()) * (e2.start_col % 1) || 0;
    this.ne(s, t);
  }
  P(e2, t) {
    if (this.i === "none" || this.i === "vertical") return { start_col: 0, end_col: 1 / 0 };
    {
      let i7 = this.Pe(t), s = this.table_model.num_columns() || Math.min(e2, Math.ceil(this.r.width / 60)), n = i7 + s + 1;
      return { start_col: i7, end_col: n };
    }
  }
  He(e2, t) {
    let { height: i7, containerHeight: s } = this.r, n = this.e.row_height || 0, r3 = this.t.column_headers_length, o2 = Math.round(this.A(e2)), l2 = Math.max(1, o2 - s), u = Math.max(Math.ceil(t), 0) / l2, d3 = i7 / n - r3, _3 = Math.max(0, (e2 || 0) - d3) * u, p2 = Math.max(0, Math.min(_3 + d3, e2));
    return { start_row: _3, end_row: p2 };
  }
  Pe(e2) {
    let t = this.t.row_headers_length, i7 = 0, s = 0, n = 0;
    for (; s < e2; ) {
      let r3 = this.e.indices[i7 + t];
      n = e2 - s, i7 += 1, s += r3 !== void 0 ? r3 : 60;
    }
    return i7 += n / (this.e.indices[i7 + t - 1] || 60), Math.max(0, i7 - 1);
  }
  Ve(e2) {
    let t = 0;
    if (this.t.row_headers_length > 0) for (let n of this.e.indices.slice(0, this.t.row_headers_length)) t += n || 0;
    let i7 = this.t.row_headers_length, s = e2;
    for (; t < this.r.width && s >= 0; ) s--, t += this.e.indices[s + i7] || 60;
    return Math.min(e2 - 1, s + 1);
  }
  Re(e2) {
    let t = this.t.row_headers_length, i7 = this.Ve(e2), s = t, n = 0;
    for (; s < i7 + t; ) n += this.e.indices[s] || 60, s++;
    if (s < this.e.indices.length) {
      let r3 = 0, o2 = this.t.row_headers_length;
      for (let l2 = 0; l2 < o2 && l2 < this.e.indices.length; l2++) r3 += this.e.indices[l2] || 0;
      n += Math.max(0, (this.e.indices[s] || 0) - (this.r.width - (r3 || 0)) || 0);
    }
    return n;
  }
};
async function ae3(w5) {
  let e2 = performance.now(), { invalid_viewport: t = true, preserve_width: i7 = false } = w5, { num_columns: s, num_rows: n } = await this.Y(w5.cache);
  this.e.row_height || this.Le();
  let r3 = n || 0, o2 = s || 0;
  this.r = this.j(() => this.s.clientWidth, () => this.s.clientHeight, () => this.clientHeight), this.Q(t, r3, o2, i7);
  let l2 = this.K(r3, o2, this.scrollTop, this.scrollLeft), { invalid_row: u, invalid_column: d3 } = this.Z(l2);
  this.J(l2);
  let h3 = this.b || d3;
  if (h3 || u || t) {
    let a = true;
    await this.table_model.draw(this.r, this.t, this.q, i7, l2, o2, async () => {
      a && (this.p(l2), a = false);
      for (let _3 of this.n) await _3({ detail: this });
    }), this.ee(l2, r3, o2, i7, h3), this.b = false;
  } else this.p(l2);
  se3(performance.now() - e2);
}
var P4 = /* @__PURE__ */ new WeakMap();
var B4 = /* @__PURE__ */ new WeakMap();
var F4 = class {
  e;
  De;
  table;
  cells;
  rows;
  constructor(e2, t, i7) {
    this.e = e2, this.De = t, this.table = i7, this.cells = [], this.rows = [];
  }
  num_columns() {
    return this.T(Math.max(0, this.rows.length - 1)).row_container.length;
  }
  num_rows() {
    return this.cells.length;
  }
  nt(e2, t) {
    P4.set(e2, t);
  }
  V(e2, t) {
    let i7 = B4.get(e2);
    i7 !== t && (i7 !== void 0 && e2.classList.remove(`rt-col-${i7}`), e2.classList.add(`rt-col-${t}`), B4.set(e2, t));
  }
  w(e2) {
    let t = B4.get(e2);
    t !== void 0 && (e2.classList.remove(`rt-col-${t}`), B4.delete(e2));
  }
  g(e2) {
    if (!e2) return { value: void 0 };
    let t = P4.get(e2);
    return t || (t = { value: void 0 }, P4.set(e2, t)), t;
  }
  re(e2, t) {
    let { tr: i7, row_container: s } = this.T(e2), n = s[t];
    return n && (i7.removeChild(n), s.splice(t, 1, void 0)), n;
  }
  M(e2, t) {
    if (!(e2 < 0 || t < 0)) return this.cells[e2]?.[t];
  }
  T(e2) {
    let t = this.rows[e2];
    t || (t = this.rows[e2] = document.createElement("tr"), this.table.appendChild(t));
    let i7 = this.cells[e2];
    return i7 || (i7 = this.cells[e2] = []), { tr: t, row_container: i7 };
  }
  D(e2 = "TD", t, i7) {
    let { tr: s, row_container: n } = this.T(t), r3 = n[i7];
    if (!r3) if (i7 < n.length) {
      r3 = n[i7] = document.createElement(e2);
      let o2 = n.slice(i7 + 1).find((l2) => l2);
      s.insertBefore(r3, o2 || null);
    } else r3 = n[i7] = document.createElement(e2), s.appendChild(r3);
    if (r3.tagName !== e2) {
      let o2 = document.createElement(e2);
      s.replaceChild(o2, r3), this.cells[t].splice(i7, 1, o2), r3 = o2;
    }
    return r3;
  }
  oe(e2) {
    for (let t = 0; t < this.rows.length; t++) {
      let i7 = this.rows[t], s = this.cells[t];
      s.length = (Array.isArray(e2) ? e2[t] : e2) || 0;
      let n = this.cells[t].filter((o2) => o2 !== void 0).length, r3 = [];
      for (let o2 = n; o2 < i7.children.length; o2++) r3.push(i7.children[o2]);
      for (let o2 of r3) o2.remove();
    }
  }
  E(e2) {
    e2 = Math.min(e2, this.rows.length);
    let t = [];
    for (let i7 = e2; i7 < this.table.children.length; i7++) t.push(this.table.children[i7]);
    for (let i7 of t) i7.remove();
    this.rows.length = e2, this.cells.length = e2;
  }
};
var Me3 = false;
var U4 = class extends q4 {
  le;
  ae;
  he;
  de;
  S;
  z;
  ce;
  ue;
  register_listeners() {
    this.addEventListener("mousedown", this.ze.bind(this)), this.addEventListener("scroll", this.O.bind(this), { passive: true }), this.Oe();
  }
  async O(e2) {
    if (e2.stopPropagation(), this.ce = this.scrollLeft, this.ue = this.scrollTop, this.C) {
      this.z = true;
      return;
    }
    this.C = true;
    let t = this.s.clientWidth, i7 = this.s.clientHeight, s = this.clientHeight;
    try {
      await $4(this, async () => {
        do {
          this.z = false;
          let n = await this.predraw(t, i7, { invalid_viewport: false, cache: true, throttle: false, container_height: s, scroll_left: this.ce, scroll_top: this.ue });
          n.inline || (await new Promise(requestAnimationFrame), n());
        } while (this.z);
      });
    } finally {
      this.C = false;
    }
    this.dispatchEvent(new CustomEvent("regular-table-scroll"));
  }
  Oe() {
    this.addEventListener("mousewheel", this.We.bind(this), { passive: true }), Me3 && (this.addEventListener("touchmove", this.ke.bind(this)), this.addEventListener("touchstart", this.Be.bind(this), { passive: true }));
  }
  We(e2) {
    if (!window.hasOwnProperty("safari")) return;
    let t = e2, { clientWidth: i7, clientHeight: s, scrollTop: n, scrollLeft: r3 } = this;
    t.preventDefault(), t.returnValue = false;
    let o2 = Math.max(1, this.a.offsetHeight - s), l2 = Math.max(1, this.a.offsetWidth - i7);
    this.scrollTop = Math.max(0, Math.min(o2, n + t.deltaY)), this.scrollLeft = Math.max(0, Math.min(l2, r3 + t.deltaX)), this.O(t);
  }
  ke(e2) {
    e2.stopPropagation(), e2.preventDefault(), e2.returnValue = false;
    let { clientWidth: t, clientHeight: i7 } = this, s = Math.max(1, this.a.offsetHeight - i7), n = Math.max(1, this.a.offsetWidth - t);
    this.scrollTop = Math.min(s, (this.le || 0) + ((this.he || 0) - e2.touches[0].pageY)), this.scrollLeft = Math.min(n, (this.ae || 0) + ((this.de || 0) - e2.touches[0].pageX)), this.O(e2);
  }
  Be(e2) {
    this.he = e2.touches[0].pageY, this.de = e2.touches[0].pageX, this.le = this.scrollTop, this.ae = this.scrollLeft;
  }
  async Fe(e2) {
    let t = e2.target, i7 = t.classList.contains("rt-column-resize");
    for (; t.tagName !== "TD" && t.tagName !== "TH"; ) if (t = t.parentElement, !this.contains(t)) return;
    let s = P4.get(t);
    if (i7 && s) {
      e2.stopImmediatePropagation(), e2.shiftKey ? (this.e.override = {}, this.e.auto = [], this.e.indices = []) : (delete this.e.override[s.size_key], this.e.auto[s.size_key] = void 0, this.e.indices[s.size_key] = void 0), this.table_model.updateColumnWidthStyles({ start_row: 0, end_row: 0, ...this.P(0, this.scrollLeft) }, this.t.row_headers_length);
      for (let n of e2.shiftKey ? [this.table_model.header.cells[this.table_model.header.cells.length - 1], ...this.table_model.body.cells] : this.table_model.body.cells) for (let r3 of e2.shiftKey ? n : [n[s.virtual_x]]) r3 && (r3.classList.remove("rt-cell-clip"), this.h || this.table_model.body.w(r3));
      await this.draw({ cache: true });
    }
  }
  async $e(e2) {
    if (e2.button !== 0) return;
    let t = e2.target, i7 = t.classList.contains("rt-column-resize");
    for (; t.tagName !== "TD" && t.tagName !== "TH"; ) if (t = t.parentElement, !this.contains(t)) return;
    let s = P4.get(t);
    i7 && s && (this.Ne(e2, t, s), e2.stopImmediatePropagation());
  }
  async ze(e2) {
    let t = performance.now();
    this.S && t - this.S < 500 ? (this.S = t, await this.Fe(e2)) : (this.S = t, await this.$e(e2));
  }
  Ne(e2, t, i7) {
    let { virtual_x: s, size_key: n } = i7, r3 = e2.pageX, o2 = (s || 0) + t.colSpan - 1, l2 = this.table_model.header.get_column_header(o2), u = this.e.indices[n || 0] || 0, d3 = (a) => $4(this, async () => await this.Ie(a, l2, r3, u, n || 0, o2)), h3 = () => {
      document.removeEventListener("mousemove", d3), document.removeEventListener("mouseup", h3);
      let a = this.e.override[n || 0], _3 = this.e.indices[n || 0] !== a;
      this.e.indices[n || 0] = a, _3 && this.draw({ cache: true });
    };
    document.addEventListener("mousemove", d3), document.addEventListener("mouseup", h3);
  }
  async Ie(e2, t, i7, s, n, r3) {
    await new Promise(requestAnimationFrame);
    let o2 = e2.pageX - i7, l2 = Math.max(1, s + o2);
    if (this.e.override[n] = l2, o2 < 0) await this.draw({ preserve_width: true, throttle: false, cache: true });
    else {
      this.table_model.updateColumnWidthStyles({ start_row: 0, end_row: 0, ...this.P(0, this.scrollLeft) }, this.t.row_headers_length);
      let d3 = (this.e.auto[n] || 0) > l2;
      t.classList.toggle("rt-cell-clip", d3);
      for (let h3 of this.table_model.body.cells) {
        let a = h3[r3];
        a && (a.classList.toggle("rt-cell-clip", d3), this.h || (d3 ? this.table_model.body.V(a, n) : this.table_model.body.w(a)));
      }
    }
  }
};
var he3 = /* @__PURE__ */ new WeakMap();
var Y4 = class extends F4 {
  l;
  d;
  L;
  constructor(e2, t, i7, s) {
    super(e2, t, i7), this.l = [], this.d = [], this.L = s;
  }
  me(e2, t, i7) {
    let s = this.D("TH", t, e2[t] || 0);
    e2[t] += 1;
    let n = he3.get(s);
    if (n !== void 0 && n.value === i7 && s.lastChild === n.resize && s.firstChild === (i7 instanceof HTMLElement ? i7 : n.span)) return s;
    if (s.removeAttribute("colspan"), s.textContent = "", n === void 0) {
      let r3 = document.createElement("span");
      r3.className = "rt-column-resize", n = { value: void 0, span: document.createElement("span"), resize: r3 }, he3.set(s, n);
    }
    return i7 instanceof HTMLElement ? s.appendChild(i7) : (n.span.textContent = String(i7 ?? ""), s.appendChild(n.span)), s.appendChild(n.resize), n.value = i7, s;
  }
  Xe(e2, t, i7) {
    let s = this.g(i7);
    return this.w(i7), s.column_header = e2, s.value = t, s;
  }
  Ge(e2, t, i7, s) {
    let n = this.g(i7);
    if (n.column_header = e2, n.value = t, n.size_key = Array.isArray(s) ? s[0] : s, !Array.isArray(s) || s.length <= 1) {
      this.V(i7, n.size_key || 0), this.L?.(i7);
      let r3 = this.e.override[n.size_key || 0], o2 = this.e.auto[n.size_key || 0] || 0;
      i7.classList.toggle("rt-cell-clip", !!r3 && o2 > r3);
    } else this.w(i7);
    return n;
  }
  get_column_header(e2) {
    return this.D("TH", this.num_rows() - 1, e2);
  }
  draw(e2, t, i7, s, n, r3, o2, l2, u) {
    let d3 = t?.length;
    if (d3 === 0) return;
    let h3, a, _3, p2;
    l2 = typeof l2 > "u" ? d3 - 1 : l2;
    for (let c2 = 0; c2 < d3; c2++) {
      if (_3 = t[c2] ? t[c2] : "", this.d[c2] = this.d[c2] || 0, c2 < l2) u && this.l?.[c2]?.[0]?.value === _3 ? (h3 = this.l[c2][1], this.l[c2][2] += 1, i7 === 1 && (this.l[c2][0].row_header_x = Array.isArray(n) ? n[0] : n)) : (this.fe(c2), h3 = this.me(this.d, c2, _3), a = this.Xe(t, _3, h3), this.l[c2] = [a, h3, 1]);
      else {
        h3 = this.me(this.d, c2, _3), a = this.Ge(e2.length > 0 ? e2 : t, _3, h3, n), typeof p2 > "u" && (p2 = { th: h3, metadata: a });
        for (let [g2] of this.l) g2.size_key = a.size_key;
        h3.removeAttribute("colspan");
      }
      this.T(c2).tr.classList.toggle("rt-autosize", c2 === l2), h3.classList.toggle("rt-group-corner", s === void 0), a && (a.x = typeof s > "u" ? s : Math.floor(s), a.column_header_y = c2, a.x0 = Math.floor(r3), a.virtual_x = o2, i7 === 1 ? (a.type = "corner", a.row_header_x = Array.isArray(n) ? n[0] : n) : (a.type = "column_header", delete a.row_header_x));
    }
    return this.E(this.d.length), p2 = p2 || { th: h3, metadata: a }, p2;
  }
  fe(e2) {
    let t = this.l[e2];
    if (!t) return;
    let [, i7, s] = t;
    if (s > 1) {
      let n = String(s);
      i7.getAttribute("colspan") !== n && i7.setAttribute("colspan", n);
    } else i7.hasAttribute("colspan") && i7.removeAttribute("colspan");
  }
  flush_colspans() {
    for (let e2 = 0; e2 < this.l.length; e2++) this.fe(e2);
  }
  clean() {
    this.flush_colspans(), this.oe(this.d);
  }
  reset_header_cache() {
    this.d = [], this.l = [];
  }
};
var j4 = class extends F4 {
  h;
  _e(e2, t, i7, s, { column_name: n }, { ridx_offset: r3 }, o2) {
    let l2 = this.D(e2, t, s), u = this.g(l2);
    u.y = t + Math.floor(r3);
    let d3 = u.size_key = o2 || 0;
    e2 === "TD" && (u.column_header = n);
    let h3 = this.e.override[d3], a = !!h3 && (this.e.auto[d3] || 0) > h3;
    return l2.classList.toggle("rt-cell-clip", a), this.h || a ? this.V(l2, d3) : this.w(l2), u.value !== i7 && (i7 instanceof HTMLElement ? (l2.textContent = "", l2.appendChild(i7)) : l2.textContent = String(i7 ?? "")), u.value = i7, { td: l2, metadata: u };
  }
  draw(e2, t, i7, s = false, n, r3, o2, l2) {
    let { cidx: u, column_data: d3, row_headers: h3, column_data_listener_metadata: a } = t, { row_height: _3 } = i7, p2, c2 = [], g2 = [], f2 = 0, m5 = [], v4 = s ? i7.row_headers_length ?? 1 : 1, b4 = (i7.ridx_offset ?? 0) % 1 !== 0 ? 1 : 0, M4 = false, R5 = Math.floor(i7.ridx_offset), z5 = Math.ceil(i7.y1), y5 = Math.ceil(i7.x1), T5 = n === void 0 ? n : Math.floor(n), V5 = r3 === void 0 ? void 0 : Math.floor(r3), H4 = Math.floor((n ?? 0) - (r3 ?? 0));
    for (let C4 = 0; C4 < v4; C4++) {
      f2 = 0, M4 = false;
      let E5 = u + C4;
      for (let x5 of d3) {
        let S4;
        if (s) {
          let L5 = x5, N5 = L5[C4], Q3 = c2[C4] || 1, I3 = this.M(f2 - Q3, E5), de5 = this.g(I3), ee6 = m5[f2] || 1, X4 = this.M(f2, E5 - ee6), ce5 = this.g(X4);
          if (l2 && X4 && (ce5.value === N5 || N5 === void 0) && !X4.hasAttribute("rowspan")) {
            let O5 = m5[f2] = ee6 + 1;
            X4.setAttribute("colspan", String(O5)), this.re(f2, E5);
          } else if (l2 && I3 && de5.value === N5 && !I3.hasAttribute("colspan")) {
            let O5 = c2[C4] = Q3 + 1;
            I3.setAttribute("rowspan", String(O5)), this.re(f2, E5);
          } else {
            S4 = this._e("TH", f2, N5, E5, t, i7, C4);
            let O5 = S4.td, W5 = S4.metadata;
            O5.style.display = "", O5.removeAttribute("rowspan"), O5.removeAttribute("colspan"), W5.type = "row_header", W5.row_header = L5, W5.row_header_x = C4, W5.y0 = R5, W5.y1 = z5, W5.virtual_x = C4, V5 !== void 0 && (W5.x0 = V5), c2[C4] = 1, m5[f2] = 1, g2[C4] = S4;
          }
        } else {
          S4 = this._e("TD", f2, x5, u, t, i7, o2 ?? 0);
          let L5 = S4.metadata;
          a && (L5.user = a[f2]), L5.type = "body", L5.x = T5 || 0, L5.x1 = y5, L5.row_header = h3?.[f2] || [], L5.y0 = R5, L5.y1 = z5, L5.dx = H4, L5.dy = (L5.y ?? 0) - R5, L5.virtual_x = u, V5 !== void 0 && (L5.x0 = V5), g2[0] = S4;
        }
        if (f2++, p2 = S4 ? S4.metadata : p2, _3 = _3 || S4?.td.offsetHeight, (f2 - b4) * (_3 ?? 0) > e2) {
          M4 = true;
          break;
        }
      }
    }
    let A4 = M4 ? f2 : f2 + b4;
    if (A4 > f2) {
      let C4 = this.rows[f2], E5 = this.rows[f2 - 1];
      (!!l2 && (i7.row_headers_length ?? 0) > 0 || !C4 || !E5 || C4.children.length !== E5.children.length || C4.querySelector("[colspan],[rowspan]") !== null || E5.querySelector("[colspan],[rowspan]") !== null) && (A4 = f2);
    }
    return this.E(A4), { tds: g2, ridx: A4, drawn_ridx: f2, row_height: _3 };
  }
  clean({ ridx: e2, cidx: t, drawn_ridx: i7 = e2 }) {
    if (this.E(e2), this.oe(t), i7 < this.rows.length) {
      let s = this.rows[i7], n = this.rows[i7 - 1], r3 = (h3) => h3?.children[h3.children.length - 1], o2 = r3(s), l2 = r3(n), u = o2 && P4.get(o2), d3 = l2 && P4.get(l2);
      (!u || !d3 || u.x !== d3.x || s.children.length !== n.children.length) && this.E(i7);
    }
  }
};
var Z3 = class {
  e;
  c = 0;
  header;
  body;
  qe(e2, t) {
    let { start_row: i7 = 0, start_col: s = 0, end_col: n = 0, end_row: r3 = 0 } = e2, o2 = this.e.indices[(this.c || 0) + Math.floor(e2.start_col)] ?? 0;
    return { viewport_width: 0, selected_id: t, ridx_offset: i7, sub_cell_offset: o2, x0: s, x1: n, y1: r3, row_height: this.e.row_height, row_headers_length: this.c };
  }
  Ae() {
    let e2 = 0, t = 0;
    for (let i7 of this.e.indices) i7 && (e2 += i7, t++);
    return t ? e2 / t : 60;
  }
  Ue(e2, t, i7, s, n, r3, o2, l2, u, d3) {
    let h3 = [`${t}`], a = [], _3 = { column_name: h3, cidx: 0, column_data: e2, row_headers: e2, first_col: true }, p2 = Math.floor(o2), c2 = this.body.draw(s, _3, { ...n, x0: 0 }, true, void 0, void 0, p2, d3), g2 = [];
    for (let m5 = 0; m5 < t; m5++) {
      let v4 = this.header.draw(h3, Array(i7).fill(""), 1, void 0, m5, o2, m5, l2, u);
      v4 && g2.push(v4);
    }
    for (let m5 = 0; m5 < g2.length; m5++) {
      let { th: v4 } = g2[m5];
      n.viewport_width += this.e.indices[m5] || v4.offsetWidth;
    }
    n.row_height = n.row_height || c2.row_height;
    let f2 = t;
    if (!r3) for (let m5 = 0; m5 < t; m5++) {
      let { td: v4, metadata: b4 } = c2.tds[m5] || {}, { th: M4, metadata: R5 } = g2[m5] || {};
      (v4 || M4) && a.push([M4 || v4, R5 || b4]);
    }
    return { cont_body: c2, first_col: false, Ye: f2, last_cells: a };
  }
  je(e2, t, i7, s, n, r3) {
    let o2 = 0, l2 = 0;
    for (; this.e.indices.length > n + r3 + o2 + 1 && l2 + t.viewport_width < i7; ) o2++, l2 += this.e.indices[n + r3 + o2] || 0;
    if (l2 + t.viewport_width < i7) {
      let u = Math.min(s, e2.start_col + 5);
      e2.end_col = Math.max(1, Math.min(s, u));
    } else e2.end_col = Math.max(1, Math.min(s, e2.start_col + o2));
  }
  Ke(e2, t, i7, s, n, r3, o2, l2, u, d3) {
    let h3 = t.column_headers?.[e2] || [], a = t.data[e2], _3 = t.metadata?.[e2], p2 = { column_name: h3, cidx: i7, column_data: a, column_data_listener_metadata: _3, row_headers: t.row_headers, first_col: o2 }, c2 = e2 + s, g2 = i7 + Math.floor(s), f2 = this.header.draw(h3, h3, void 0, c2, g2, s, i7, l2, u), m5 = this.body.draw(n, p2, r3, false, c2, s, g2, d3);
    return { cont_head: f2, cont_body: m5 };
  }
  async Ze(e2, t, i7, s, n, r3, o2, l2, u) {
    let d3 = Math.max(s + Math.floor(u), 0), h3 = structuredClone(e2);
    h3.start_col = d3, this.je(h3, n, r3, o2, l2, u);
    let a = await t(Math.floor(h3.start_col), Math.floor(h3.start_row), Math.ceil(h3.end_col), Math.ceil(h3.end_row)), _3, p2;
    if (typeof a.column_header_merge_depth < "u" && (_3 = a.column_header_merge_depth), typeof a.merge_headers < "u" && (p2 = a.merge_headers), a.data.length === 0) return { column_header_merge_depth: _3, merge_headers: p2 };
    e2.end_col = h3.start_col + a.data.length;
    for (let c2 = 0; c2 < a.data.length; c2++) i7.data[s + c2] = a.data[c2], a.metadata && i7.metadata && (i7.metadata[s + c2] = a.metadata[c2]), i7.column_headers && a.column_headers?.[c2] && (i7.column_headers[s + c2] = a.column_headers[c2]);
    return { column_header_merge_depth: _3, merge_headers: p2 };
  }
  H(e2, t) {
    this.body.clean({ ridx: e2?.ridx || 0, cidx: t, drawn_ridx: e2?.drawn_ridx ?? e2?.ridx ?? 0 }), this.header.clean();
  }
};
var ve3 = 0;
var K4 = class extends Z3 {
  table;
  u;
  W = /* @__PURE__ */ new Map();
  R = /* @__PURE__ */ new Map();
  k;
  v;
  Je;
  m;
  be = /* @__PURE__ */ new WeakSet();
  pe = {};
  B = false;
  we;
  constructor(e2, t, i7) {
    super(), this.e = t, this.clear(i7);
    let [s] = i7.children, [n, r3] = s.children;
    this.table = s, this.k = `rt-scope-${ve3++}`, this.table.classList.add(this.k), this.m = new ResizeObserver(this.Qe.bind(this)), this.header = new Y4(t, e2, n, (o2) => this.L(o2)), this.body = new j4(t, e2, r3);
  }
  dispose() {
    this.m?.disconnect();
  }
  L(e2) {
    !this.m || this.be.has(e2) || (this.be.add(e2), this.m.observe(e2));
  }
  Qe(e2) {
    if (this.B) {
      for (let s of e2) this.m.unobserve(s.target), this.m.observe(s.target);
      return;
    }
    let t = this.table.currentCSSZoom ?? 1, i7 = [];
    for (let s of e2) {
      let n = B4.get(s.target);
      if (n === void 0 || this.e.override[n] !== void 0) continue;
      let r3 = s.target.getBoundingClientRect().width / t;
      r3 && this.e.indices[n] !== r3 && i7.push([n, r3]);
    }
    if (i7.length > 0) {
      this.ge();
      for (let [s, n] of i7) this.e.indices[s] = n, this.e.auto[s] = n, this.F(s);
      this.we?.();
    }
  }
  num_columns() {
    return this.header.num_columns();
  }
  clear(e2) {
    e2.innerHTML = '<table cellspacing="0"><thead></thead><tbody></tbody></table>';
  }
  $(e2) {
    for (let [, t] of e2) {
      let i7 = t?.size_key;
      if (i7 === void 0) return true;
      let s = this.e.override[i7];
      if (s !== void 0) {
        if (this.pe[i7] !== s) return true;
      } else if (!this.e.indices[i7]) return true;
    }
    return false;
  }
  autosize_cells(e2, t) {
    let i7 = this.table.currentCSSZoom ?? 1, s = [];
    for (let [n, r3] of e2) {
      let o2 = n.getBoundingClientRect();
      s.push({ cell: n, metadata: r3, box: o2 });
    }
    for (let { metadata: n, box: r3 } of s) if (this.e.row_height = t ?? Math.max(10, Math.min(this.e.row_height ?? r3.height / i7, r3.height / i7)), n?.size_key !== void 0) {
      this.e.indices[n.size_key] = r3.width / i7;
      let o2 = this.e.override[n.size_key];
      r3.width / i7 && o2 === void 0 && (this.e.auto[n.size_key] = r3.width / i7), o2 !== void 0 && (this.pe[n.size_key] = o2);
    }
  }
  updateColumnWidthStyles(e2, t) {
    if (!this.ge()) return;
    let i7;
    for (i7 = 0; i7 < t; i7++) this.F(i7);
    let s = Math.floor(e2.start_col);
    for (let n = i7; n < i7 + (Math.floor(e2.end_col) - s); n++) this.F(n + s);
  }
  F(e2) {
    let t = this.e.override[e2], i7 = this.e.auto[e2];
    t !== void 0 ? this.Me(e2, t, t) : i7 !== void 0 ? this.Me(e2, i7, void 0) : this.et(e2);
  }
  ge() {
    let e2 = this.table.getRootNode();
    if (!(!e2 || !e2.adoptedStyleSheets)) return this.u || (this.u = new CSSStyleSheet()), e2.adoptedStyleSheets.includes(this.u) || (e2.adoptedStyleSheets = [...e2.adoptedStyleSheets, this.u]), this.u;
  }
  tt(e2) {
    let t = this.W.get(e2);
    if (t) return t;
    let i7 = this.u;
    if (!i7) return;
    let s = i7.cssRules.length;
    return i7.insertRule(`.${this.k} .rt-col-${e2}{}`, s), t = i7.cssRules[s], this.W.set(e2, t), t;
  }
  Me(e2, t, i7) {
    let s = i7 === void 0 ? `${t}` : `${t}|${i7}`;
    if (this.R.get(e2) === s) return;
    let n = this.tt(e2);
    n && (n.style.minWidth = `${t}px`, i7 === void 0 ? n.style.removeProperty("max-width") : n.style.maxWidth = `${i7}px`, this.R.set(e2, s));
  }
  et(e2) {
    if (this.R.get(e2) === "") return;
    let t = this.W.get(e2);
    t && (t.style.removeProperty("min-width"), t.style.removeProperty("max-width")), this.R.set(e2, "");
  }
  async Ee(e2) {
    return this.v ? this.v : await e2.view(0, 0, 0, 0);
  }
  Te() {
    this.v = void 0, this.Je = void 0;
  }
  async draw(e2, t, i7, s, n, r3, o2) {
    let l2 = this.v = await t.view(Math.floor(n.start_col), Math.floor(n.start_row), Math.ceil(n.end_col), Math.ceil(n.end_row)), u = this.ve(e2, t, i7, s, n, r3, l2);
    this.B = true;
    try {
      let d3 = u.next();
      for (; !d3.done; ) await o2(), d3 = u.next(d3.value === "style" ? void 0 : await d3.value.fetch());
    } finally {
      this.B = false, u.return(false);
    }
  }
  draw_sync(e2, t, i7, s, n, r3, o2, l2) {
    this.v = o2;
    let u = this.ve(e2, t, i7, s, n, r3, o2), d3 = u.next();
    for (; !d3.done; ) d3.value === "style" && l2(), d3 = u.next();
    return d3.value;
  }
  *ve(e2, t, i7, s, n, r3, o2) {
    let { width: l2, height: u } = e2, { column_header_merge_depth: d3, merge_headers: h3 = "both" } = o2, a = h3 === "both" || h3 === "row", _3 = h3 === "both" || h3 === "column", p2 = n.start_col ?? 0;
    if (o2.row_headers) {
      let y5 = 0;
      for (let T5 of o2.row_headers) T5.length > y5 && (y5 = T5.length);
      this.c = o2.num_row_headers ?? y5;
      for (let T5 = 0; T5 < o2.row_headers.length; T5++) o2.row_headers[T5].length = this.c || 0;
    }
    t.row_headers_length = o2.num_row_headers ?? o2.row_headers?.[0]?.length ?? 0, t.column_headers_length = o2.num_column_headers ?? o2.column_headers?.[0]?.length ?? 0;
    let { view: c2, row_headers_length: g2, column_headers_length: f2 } = t, m5 = this.qe(n, i7), v4, b4 = 0, M4 = [], R5 = true;
    if (!!o2.row_headers && (o2.row_headers.length > 0 || g2 > 0)) {
      let y5 = this.Ue(o2.row_headers, g2, f2, u, m5, s, p2, d3, _3, a);
      v4 = y5.cont_body, R5 = y5.first_col, b4 = y5.Ye, M4 = y5.last_cells;
    }
    try {
      let y5 = 0, T5 = 0, V5 = r3 - n.start_col, H4 = this.e.indices.some(Boolean);
      for (; y5 < V5; ) {
        if (!o2.data[y5]) {
          this.header.flush_colspans(), this.updateColumnWidthStyles(n, t.row_headers_length);
          let x5 = yield { fetch: () => this.Ze(n, c2, o2, y5, m5, l2, r3, b4, p2) };
          if (x5?.column_header_merge_depth !== void 0 && (d3 = x5.column_header_merge_depth), x5?.merge_headers !== void 0 && (h3 = x5.merge_headers), !o2.data[y5]) return this.H(v4, b4), this.updateColumnWidthStyles(n, t.row_headers_length), yield "style", this.$(M4) && this.autosize_cells(M4, this.e.row_height), this.N(m5, l2);
        }
        let { cont_head: A4, cont_body: C4 } = this.Ke(y5, o2, b4, p2, u, m5, R5, d3, _3, a);
        if (v4 = C4, R5 = false, !s) for (let { td: x5, metadata: S4 } of v4.tds) M4.push([A4?.th || x5, A4?.metadata || S4]);
        let E5 = this.e.indices[b4 + Math.floor(p2)] || (H4 ? T5 : 0);
        if (!E5) {
          if (E5 = A4?.th?.offsetWidth || 0, !E5) for (let { td: x5 } of v4.tds) E5 += x5?.offsetWidth || 0;
          T5 = E5;
        }
        if (m5.viewport_width += E5, m5.row_height = m5.row_height || v4.row_height, b4++, y5++, this.N(m5, l2)) {
          if (this.H(v4, b4), this.updateColumnWidthStyles(n, t.row_headers_length), yield "style", s) return true;
          m5.viewport_width = 0, this.$(M4) && this.autosize_cells(M4, this.e.row_height), T5 = 0;
          let x5 = m5.row_headers_length || 0;
          for (let S4 = 0; S4 < M4.length; S4++) {
            let L5 = S4 < x5 ? S4 : Math.floor(p2) + S4;
            m5.viewport_width += this.e.indices[L5] || 0;
          }
          if (this.N(m5, l2)) return true;
        }
      }
      return this.H(v4, b4), this.updateColumnWidthStyles(n, t.row_headers_length), yield "style", this.$(M4) && this.autosize_cells(M4, this.e.row_height), true;
    } finally {
      this.H(v4, b4);
    }
  }
  N(e2, t) {
    return e2.viewport_width - e2.sub_cell_offset > t;
  }
};
var ye4 = ["both", "horizontal", "vertical", "none"];
var J4 = class extends U4 {
  I;
  constructor() {
    super(), this.e = { auto: [], override: {}, indices: [] }, this.n = [], this.I = false;
  }
  connectedCallback() {
    this.I || (this.xe(), this.register_listeners(), this.setAttribute("tabindex", "0"), this.I = true, this.ye());
  }
  ye() {
    this.table_model?.dispose(), this.table_model = new K4(this.s, this.e, this), this.table_model.we = () => this.Se(), this.table_model.body.h = this.h, this.ne(0, 0);
  }
  resetAutoSize(e2) {
    (!e2 || e2.auto) && (this.e.auto = []), (!e2 || e2.override) && (this.e.override = {}), (!e2 || e2.indices) && (this.e.indices = []), (!e2 || e2.row_height) && (this.e.row_height = void 0);
  }
  saveColumnSizes() {
    return structuredClone(this.e.override);
  }
  restoreColumnSizes(e2) {
    this.e.override = structuredClone(e2);
  }
  clear() {
    this.ye();
  }
  addStyleListener(e2) {
    this.n.push(e2);
    let t = true;
    return () => {
      if (!t) return;
      t = false, this.n = this.n.slice();
      let s = this.n.indexOf(e2);
      this.n.splice(s, 1);
    };
  }
  removeStyleListener(e2) {
    let t = this.n.length;
    this.n = this.n.filter((i7) => i7 !== e2), console.assert(this.n.length === t - 1, "No listener found");
  }
  getMeta(e2) {
    if (e2 !== void 0) {
      if (e2 instanceof HTMLElement) return P4.get(e2);
      if ("row_header_x" in e2 && e2.row_header_x && e2.row_header_x >= 0) {
        if (e2.row_header_x < this.t.row_headers_length) {
          let t = this.table_model.body.M(e2.y, e2.row_header_x);
          return this.getMeta(t);
        }
      } else if ("column_header_y" in e2 && e2.column_header_y >= 0) {
        if (e2.column_header_y < this.t.column_headers_length) {
          let t = this.table_model.header.M(e2.column_header_y, e2.x);
          return this.getMeta(t);
        }
      } else if ("dx" in e2) return this.getMeta(this.table_model.body.M(e2.dy, e2.dx + (this.table_model.c || 0)));
    }
  }
  getDrawFPS() {
    return ie3();
  }
  async scrollToCell(e2, t) {
    if (!this.t) {
      console.warn("data listener not configured");
      return;
    }
    let i7 = this.e.row_height || 0;
    this.scrollTop = Math.ceil(i7 * t);
    let s = 0;
    for (; e2 > 0; ) e2--, s += this.e.indices[e2 + this.t.row_headers_length] || 60;
    this.scrollLeft = Math.ceil(s), await new Promise(requestAnimationFrame), await this.flush();
  }
  setDataListener(e2, { virtual_mode: t = "both", preserve_state: i7 = false, column_classes: s = false } = {}) {
    console.assert(ye4.indexOf(t) > -1, `Unknown virtual_mode ${t};  valid options are "both" (default), "horizontal", "vertical" or "none"`);
    let n = this.i !== t;
    i7 ? (console.assert(!n, "preserve_state called with modified virtual_mode"), this.t.view = e2) : (this.i = t, this.h = s, this.table_model && (this.table_model.body.h = s), this.b = true, this.t = { view: e2, row_headers_length: 0, column_headers_length: 0 }, n && this.se());
  }
};
document.createElement("regular-table").constructor === HTMLElement && window.customElements.define("regular-table", J4);

// ../../rust/perspective-viewer/dist/esm/select-detail.js
var i6 = class {
  selected;
  row;
  column_names;
  removeConfigs;
  insertConfigs;
  panel;
  constructor(e2, t, n, r3, s, o2) {
    this.selected = e2, this.row = t, this.column_names = n, this.removeConfigs = r3, this.insertConfigs = s, this.panel = o2;
  }
  get removeFilters() {
    return this.removeConfigs.flatMap((e2) => e2.filter ?? []);
  }
  get insertFilters() {
    return this.insertConfigs.flatMap((e2) => e2.filter ?? []);
  }
};

// ../../packages/viewer-datagrid/dist/esm/perspective-viewer-datagrid.js
function J5(e2, t) {
  return t.type === "body" || t.type === "column_header" || t.type === "corner" ? e2._column_types[t.x] : e2._row_header_types[(t.row_header_x ?? 0) - 1];
}
var D4 = /* @__PURE__ */ Symbol("Perspective Column Config");
function F5(e2, t, o2 = false) {
  let n = e2._config.group_by.length === 0 && e2._config.split_by.length === 0, r3 = o2 || e2._edit_mode === "EDIT";
  return n && r3;
}
var st3;
function L3() {
  return st3 ??= customElements.get("perspective-viewer").plugin_utils, st3;
}
function ce3(e2, t, o2, n) {
  let r3 = t.saveColumnSizes();
  if (e2._config.split_by.length > 0) return r3;
  let s = e2._column_overrides, i7 = e2._projected, l2 = e2._num_row_headers, c2 = Math.min(n, e2._column_paths.length), p2 = false, a = (m5, d3) => {
    d3 === void 0 ? delete r3[m5] : r3[m5] = d3, p2 = true;
  };
  for (let m5 = o2; m5 < c2; m5++) {
    let d3 = e2._column_paths[m5];
    if (d3 === void 0) continue;
    let g2 = l2 + m5, u = r3[g2], _3 = i7.get(g2), v4 = s.get(d3);
    _3 !== void 0 && _3.path === d3 && u !== _3.px ? (u === void 0 ? s.delete(d3) : s.set(d3, u), e2._unpersisted_widths.add(d3), i7.set(g2, { path: d3, px: u })) : (v4 !== u && a(g2, v4), i7.set(g2, { path: d3, px: v4 }));
  }
  return p2 && t.restoreColumnSizes(r3), r3;
}
function Oe3(e2, t) {
  let o2 = {};
  for (let n of t) {
    let r3 = structuredClone(e2._columns_config[n] ?? {});
    delete r3.column_size_override;
    let s = e2._column_overrides.get(n);
    s !== void 0 && (r3.column_size_override = s), o2[n] = r3;
  }
  return o2;
}
function it3(e2, t, o2) {
  for (; e2.length < t.length; ) e2.push([]);
  e2.length = t.length;
  for (let n = 0; n < t.length; n++) {
    let r3 = t[n];
    for (let s = 0; s < r3.length; s++) e2[n][o2 + s] = r3[s];
  }
}
function lt3(e2, t, o2) {
  e2.length = 1, e2[0] ??= [];
  for (let n = 0; n < t.length; n++) e2[0][o2 + n] = t[n];
}
function He3(e2, t) {
  let o2 = e2._column_path_area, n = o2[o2.length - 1]?.[t];
  return n == null ? "" : String(n);
}
function _e5(e2, t) {
  let o2 = e2._column_path_area, n = 0;
  for (let r3 = 0; r3 + 1 < o2.length; r3++) o2[r3][t] !== null && o2[r3][t] !== void 0 && n++;
  return n;
}
function at3(e2, t) {
  let o2 = e2._column_path_area, n = [];
  for (let r3 = 0; r3 + 1 < o2.length; r3++) {
    let s = o2[r3][t];
    if (s == null) break;
    n.push(s);
  }
  return n;
}
function ge5(e2, t) {
  let o2 = e2._column_path_area;
  return o2[o2.length - 1]?.[t] !== void 0;
}
function ct3(e2, t, o2) {
  return o2 && e2._table_schema[t] || e2._schema[t] || e2._window_schema?.[t] || "string";
}
function pt3(e2, t, o2) {
  return (e2 === "integer" || e2 === "float") && !o2 && (t.fg_mode === "bar" || t.fg_mode === "label-bar");
}
function Z4(e2, t, o2 = {}, n = false) {
  if (t === null) return null;
  let r3 = ct3(this, e2, n), s = o2[e2] || {};
  if (pt3(r3, s, n)) return "";
  if (s?.link === true && r3 === "string") {
    let i7 = document.createElement("a");
    return i7.setAttribute("href", t), i7.setAttribute("target", "_blank"), i7.textContent = t, i7;
  } else {
    let i7 = L3().format.format_raw(r3, s);
    return i7 ? i7.format(t) : String(t);
  }
}
function dt3(e2, t, o2 = {}) {
  let n = ct3(this, e2, false), r3 = o2[e2] || {}, s = pt3(n, r3, false) ? void 0 : L3().format.format_raw(n, r3);
  if (s === void 0) return t.map((a) => Z4.call(this, e2, a, o2));
  let i7 = [];
  for (let a = 0; a < t.length; a++) t[a] !== null && i7.push(t[a]);
  let l2 = s.format_strings(new Float64Array(i7)), c2 = new Array(t.length), p2 = 0;
  for (let a = 0; a < t.length; a++) c2[a] = t[a] === null ? null : l2[p2++];
  return c2;
}
var ut3 = "__COMMANDS__";
var _t = "psp-command-cell";
var fe4 = "psp-command-button";
var ze3 = /* @__PURE__ */ Symbol("Perspective Command Context");
var mt2 = /* @__PURE__ */ Symbol("Perspective Command Specs");
function gt3(e2, t, o2, n, r3) {
  let s = Math.min(r3, e2._column_paths.length);
  return { start_row: n, start_col: o2, paths: e2._column_paths.slice(o2, s), column_paths: e2._column_path_area.map((i7) => i7.slice(o2, s).map((l2) => l2 ?? null)), data: t };
}
function Ne3(e2) {
  return e2.parentElement;
}
function Ve3(e2, t, o2, n) {
  let r3 = Ne3(e2);
  if (!(!r3?.queryCommands || n.length === 0)) try {
    return r3.queryCommands(e2, t, o2, n);
  } catch (s) {
    return console.error(`Failed to query "${t}" commands`, s), n.map(() => {
    });
  }
}
function pe4(e2, t) {
  let o2 = Ne3(e2);
  if (!o2?.queryCommands) return false;
  let n = { start_row: 0, start_col: 0, paths: [], column_paths: [], data: {} };
  try {
    return o2.queryCommands(e2, t, n, []) !== void 0;
  } catch (r3) {
    return console.error(`Failed to query "${t}" command scope`, r3), false;
  }
}
function ho(e2, t) {
  let o2 = document.createElement("button");
  return o2.className = fe4, o2.type = "button", o2.dataset.key = e2.key, o2.title = e2.kind === "Command" && e2.title || e2.label, o2.tabIndex = -1, o2[ze3] = t, o2.textContent = e2.label, e2.kind === "Command" && e2.icon && (o2.dataset.icon = e2.icon, o2.style.setProperty("--psp-command-button--mask-image", `var(--psp-icon--${e2.icon}--mask-image)`)), e2.kind === "Command" && e2.disabled && (o2.disabled = true), e2.kind === "Group" && (o2.dataset.group = ""), o2;
}
function ft3(e2, t) {
  let o2 = t ?? document.createElement("div");
  return o2.className = _t, bt3(o2, e2), o2;
}
function bo(e2, t) {
  let o2 = e2.querySelector(":scope > .psp-command-value");
  if (t instanceof HTMLElement) t.classList.add("psp-command-value"), o2 ? o2.replaceWith(t) : e2.prepend(t);
  else if (t) if (o2 instanceof HTMLSpanElement) o2.textContent !== String(t) && (o2.textContent = String(t));
  else {
    let n = document.createElement("span");
    n.className = "psp-command-value", n.textContent = String(t), o2?.remove(), e2.prepend(n);
  }
  else o2?.remove();
}
function ht2(e2, t, o2) {
  if (!t || t.commands.length === 0) return e2;
  let n = o2 ?? document.createElement("div");
  return n.className = _t, bo(n, e2), bt3(n, t), n;
}
function bt3(e2, t) {
  let o2 = JSON.stringify(t?.commands ?? []), n = Array.from(e2.querySelectorAll(`:scope > .${fe4}`));
  if (e2[mt2] === o2) {
    for (let r3 of n) r3[ze3] = t;
    return;
  }
  for (let r3 of n) r3.remove();
  for (let r3 of t?.commands ?? []) e2.appendChild(ho(r3, t));
  e2[mt2] = o2;
}
function vo(e2) {
  return !!e2.target?.closest?.(`.${fe4}`);
}
function vt2(e2, t) {
  let o2 = (n) => {
    vo(n) && (n.stopImmediatePropagation(), n.type === "mousedown" && n.preventDefault());
  };
  for (let n of ["pointerdown", "mousedown", "mouseup", "dblclick"]) t.addEventListener(n, o2, { capture: true });
  t.addEventListener("click", (n) => {
    let r3 = n.target?.closest?.(`.${fe4}`);
    if (!r3) return;
    n.stopImmediatePropagation();
    let s = r3[ze3], i7 = Ne3(e2);
    if (!s || !i7 || r3.disabled) return;
    let l2 = r3.dataset.key ?? "";
    if (r3.dataset.group !== void 0) {
      let c2 = s.commands.find((p2) => p2.kind === "Group" && p2.key === l2);
      if (c2?.kind === "Group") {
        let p2 = n;
        i7.showCommandMenu(s.context, c2.commands, { x: p2.clientX, y: p2.clientY });
      }
    } else i7.invokeCommand(l2, s.context);
  }, { capture: true });
}
function Ie2(e2) {
  return { row: e2._command_column !== "none" && pe4(e2, "datagrid-row"), cell: e2._command_cells && pe4(e2, "datagrid-cell") };
}
function yt2(e2) {
  let t = e2.model?._command_drawn;
  if (!t) return false;
  let o2 = Ie2(e2);
  return t.row !== o2.row || t.cell !== o2.cell;
}
var he4 = class {
  _view;
  _labels = /* @__PURE__ */ new Map();
  format(t, o2, n, r3) {
    let s = t._config.split_by[n], i7 = o2[n], l2 = i7 == null ? "" : String(i7), c2 = Z4.call(t, s, i7, r3, true);
    if (typeof c2 != "string") return l2;
    this._view !== t._view && (this._view = t._view, this._labels.clear());
    let p2 = JSON.stringify([o2.slice(0, n + 1), c2]), a = this._labels.get(p2);
    return a === void 0 && (a = { toString: () => c2 }, this._labels.set(p2, a)), a;
  }
};
function yo(e2) {
  return e2 instanceof HTMLElement || e2 === null ? e2 : { toString: () => String(e2) };
}
function* wt3(e2 = [], t, o2) {
  let n = o2[D4] || {};
  for (let r3 of e2) {
    let s = ["TOTAL", ...r3], i7 = s[s.length - 1], l2 = s.slice(0, s.length - 1).fill(""), c2 = Z4.call(this, t[l2.length - 1], i7, n, true);
    l2 = l2.concat(yo(c2)), l2.length = t.length + 1, yield l2;
  }
}
function* Et(e2 = [], t, o2) {
  let n = o2[D4] || {};
  for (let r3 of e2) yield r3.map((s, i7) => Z4.call(this, t[i7], s, n, true));
}
function* xt2(e2 = [], t, o2) {
  let n = o2[D4] || {};
  for (let r3 of e2) {
    let s = [""];
    for (let i7 in r3) s.push(Z4.call(this, t[i7], r3[i7], n, true));
    yield r3;
  }
}
function Ct(e2, t) {
  let o2, n, r3, s, i7, l2 = new he4();
  return async function(p2, a, m5, d3, g2) {
    let u = {}, _3 = { start_row: m5, start_col: a, end_row: g2, end_col: d3, id: true }, v4 = null, { row: w5, cell: E5 } = Ie2(t), S4 = w5 && this._command_column === "right";
    if (d3 - a > 0 && g2 - m5 > 0) {
      this._is_old_viewport = this._last_window?.start_row === m5 && this._last_window?.end_row === g2 && this._last_window?.start_col === a && this._last_window?.end_col === d3;
      let k6 = this._config.group_by.length > 0 && g2 < this._num_rows ? 1 : 0, [P6, I3] = await Promise.all([this._view.to_columns_string({ ..._3, end_row: g2 + k6 }), this._view.num_columns()]);
      v4 = I3, u = JSON.parse(P6);
      let B6 = this._config.group_rollup_mode === "flat";
      if (this._row_header_depths = { start_row: m5, depths: (u.__ROW_PATH__ ?? []).map((M4) => B6 ? M4.length : M4.length + 1) }, k6 > 0) for (let M4 of Object.keys(u)) u[M4] = u[M4]?.slice(0, g2 - m5);
      let X4 = Object.keys(u), { isMetaColumn: oe5 } = L3().column_style, j6 = X4.filter((M4) => !oe5(M4)), ae5 = false;
      for (let M4 = 0; M4 < j6.length; M4++) this._column_paths[_3.start_col + M4] !== j6[M4] && (ae5 = true, this._column_paths[_3.start_col + M4] = j6[M4]);
      if (ae5) {
        let M4 = this._config.split_by.length > 0, [G6, Q3, ne5] = await Promise.all([this._view.schema(), this._view.expression_schema(), M4 ? this._view.column_paths({ start_col: a, end_col: d3 }) : Promise.resolve(null)]);
        ne5 === null ? lt3(this._column_path_area, j6, _3.start_col) : it3(this._column_path_area, ne5, _3.start_col), this._schema = { ...G6, ...Q3 };
        for (let N5 = 0; N5 < j6.length; N5++) {
          let K6 = He3(this, N5 + _3.start_col);
          this._is_editable[N5 + _3.start_col] = !!this._table_schema[K6], this._column_types[N5 + _3.start_col] = this._schema[K6];
        }
      }
      this._last_window = _3, this._ids = u.__ID__ || Array(g2 - m5).fill(null).map((M4, G6) => [G6 + m5]), this._reverse_columns = this._column_paths.slice(a, d3).reduce((M4, G6, Q3) => (M4.set(G6, Q3), M4), /* @__PURE__ */ new Map()), this._reverse_ids = this._ids?.reduce((M4, G6, Q3) => (M4.set(G6?.join("|"), Q3), M4), /* @__PURE__ */ new Map());
    } else v4 = await this._view.num_columns();
    let C4 = [], R5 = [], h3 = [], b4 = [], A4 = this._column_menus && e2.hasAttribute("settings") && (this._panel === void 0 || e2.getActivePanel() === this._panel), T5 = d3 - a > 0 && g2 - m5 > 0, H4 = u.__ROW_PATH__ !== void 0, x5 = this._config.group_rollup_mode === "flat", O5 = T5 ? this._ids.length : 0, f2 = T5 ? gt3(this, u, a, m5, d3) : void 0, z5 = this._command_blocks ?? /* @__PURE__ */ new Map(), U6 = /* @__PURE__ */ new Map();
    f2 && (this._command_blocks = U6, this._command_drawn = { row: w5, cell: E5, column: this._command_column });
    let V5 = (k6, P6) => {
      let I3 = String(m5 + k6), B6 = ft3(P6, z5.get(I3));
      return U6.set(I3, B6), B6;
    }, W5 = Array.from({ length: O5 }, (k6, P6) => ({ y: m5 + P6 })), Y6 = f2 && w5 ? Ve3(t, "datagrid-row", f2, W5) : void 0, y5 = Array.from((H4 ? x5 ? Et : wt3 : xt2).call(this, u.__ROW_PATH__, this._config.group_by, p2)), te6 = w5 && this._command_column !== "right", q6 = this._command_column === "tree" && this._config.group_by.length > 0;
    if (this._command_header_x = void 0, te6 && Y6) {
      y5.length === 0 && (y5 = Array.from({ length: O5 }, () => []));
      for (let k6 = 0; k6 < O5; k6++) {
        let P6 = V5(k6, Y6[k6]);
        q6 ? y5[k6].push(P6) : y5[k6].unshift(P6);
      }
      this._command_header_x = q6 ? y5[0]?.length - 1 : 0, this._command_header_leaf = q6 || this._config.group_by.length === 0;
    }
    let Qe4 = T5 ? y5[0]?.length : Eo(this._config) + (te6 ? 1 : 0);
    this._num_row_headers = Qe4 ?? 0;
    let go = T5 ? ce3(this, p2, a, d3) : {}, Pe4 = p2[D4] || {}, Ze2 = Math.min(d3, this._column_paths.length), et4 = [];
    if (f2 && E5) for (let k6 = a; k6 < Ze2; ++k6) for (let P6 = 0; P6 < O5; P6++) et4.push({ y: m5 + P6, x: k6 });
    let tt3 = f2 && E5 ? Ve3(t, "datagrid-cell", f2, et4) : void 0;
    for (let k6 = a; k6 < Ze2; ++k6) {
      let P6 = this._column_paths[k6], I3 = He3(this, k6), B6 = at3(this, k6), X4 = B6.length, oe5 = B6.slice(0);
      if (X4 < this._config.split_by.length) {
        let N5 = "\u200B".repeat(X4 + 1);
        for (; oe5.length < this._config.split_by.length; ) oe5.push(N5);
      }
      oe5.push(I3);
      let j6 = u[P6] || new Array(g2 - m5).fill(null), ae5 = Pe4[I3], M4 = (ae5?.word_wrap ?? this._word_wrap) && go[k6 + this._num_row_headers] !== void 0, G6 = Math.min(ae5?.aggregate_depth || 0, this._config.group_by.length), Q3 = dt3.call(this, I3, j6, Pe4);
      C4.push(j6.map((N5, K6) => {
        if ((u?.__ROW_PATH__?.[K6]?.length ?? 0) < G6) return "";
        let nt3 = Q3[K6], De4 = M4 ? wo(nt3) : nt3;
        if (!tt3 || K6 >= O5) return De4;
        let fo = (k6 - a) * O5 + K6, rt3 = `${m5 + K6}|${P6}`, ue5 = ht2(De4, tt3[fo], z5.get(rt3));
        return ue5 !== De4 && ue5 instanceof HTMLElement && U6.set(rt3, ue5), ue5;
      })), R5.push(j6);
      let ne5 = oe5.slice();
      for (let N5 = 0; N5 < X4; N5++) ne5[N5] = l2.format(this, B6, N5, Pe4);
      A4 && ne5.push(""), h3.push(ne5), b4.push(P6);
    }
    if (S4 && v4 !== null) {
      v4 += 1;
      let k6 = v4 - 1;
      if (Y6 && d3 > k6) {
        C4.push(Y6.map((B6, X4) => V5(X4, B6))), R5.push([]);
        let P6 = "\u200B".repeat(this._config.split_by.length + 2), I3 = Array(this._config.split_by.length).fill(P6);
        I3.push(""), A4 && I3.push(""), h3.push(I3), b4.push(ut3);
      }
    }
    T5 && (this.last_column_paths = n, this.last_meta = o2, this.last_ids = r3, this.last_reverse_ids = s, this.last_reverse_columns = i7, n = b4, o2 = R5, r3 = this._ids, s = this._reverse_ids, i7 = this._reverse_columns);
    let ot4 = { num_column_headers: this._config.split_by.length + (A4 ? 2 : 1), num_row_headers: Qe4, num_rows: this._num_rows, num_columns: v4, row_headers: y5, column_headers: h3, data: C4, metadata: R5, column_header_merge_depth: Math.max(0, this._config.split_by.length) };
    return this._row_height !== void 0 && (ot4.row_height = this._row_height), ot4;
  };
}
function wo(e2) {
  if (!e2) return e2;
  let t = document.createElement("div");
  return t.className = "psp-wrap", e2 instanceof HTMLElement ? t.appendChild(e2) : t.textContent = e2, t;
}
function Eo(e2) {
  return e2.group_rollup_mode === "flat" ? e2.group_by.length : e2.group_rollup_mode === "total" || e2.group_by.length === 0 ? 0 : e2.group_by.length + 1;
}
var xo = /* @__PURE__ */ new Set(["sum", "avg", "stddev", "var", "diff", "rate", "ema"]);
function Co(e2, t, o2) {
  return e2 === "count" || e2 === "row_number" ? "integer" : xo.has(e2) ? "float" : o2[t] ?? "string";
}
function We3(e2, t) {
  if (e2.length !== t.length) return true;
  for (let o2 = 0; o2 < e2.length; o2++) if (e2[o2] !== t[o2]) return true;
  return false;
}
function kt2(e2, t) {
  if (e2.length !== t.length) return true;
  for (let o2 = 0; o2 < e2.length; o2++) {
    if (e2[o2].length !== t[o2].length) return true;
    for (let n = 0; n < e2[o2].length; n++) if (e2[o2][n] !== t[o2][n]) return true;
  }
  return false;
}
async function be5(e2, t, o2, n = {}) {
  let r3 = await o2.get_config(), s = L3().theme_style.readThemeStyle(e2);
  if (this?.model?._config) {
    let h3 = this.model._config, b4 = We3(h3.group_by, r3.group_by), A4 = (h3.group_by.length === 0 || r3.group_by.length === 0) && b4, T5 = We3(h3.split_by, r3.split_by), H4 = We3(h3.columns, r3.columns), x5 = kt2(h3.filter, r3.filter), O5 = kt2(h3.sort, r3.sort), f2 = h3.group_rollup_mode !== r3.group_rollup_mode, z5 = h3.split_rollup_mode !== r3.split_rollup_mode, U6 = this.model._theme !== s._theme;
    this._reset_scroll_top = b4, this._reset_scroll_left = T5, this._reset_select = b4 || T5 || x5 || O5 || H4, this._reset_column_size = f2 || z5 || T5 || b4 || H4 || U6 || A4;
  }
  let i7 = this.getAttribute("slot") ?? void 0, [l2, c2, p2, a, m5, d3] = await Promise.all([t.schema(), o2.num_rows(), o2.schema(), o2.expression_schema(), this.parentElement.getEditPort({ panel: i7 }), t.get_features()]), g2 = { ...p2, ...a }, u = { ...l2, ...a }, _3 = Object.fromEntries(Object.entries(r3.windows ?? {}).map(([h3, b4]) => [h3, Co(b4.aggregate, b4.column, u)])), v4 = [], w5 = Array.from({ length: r3.split_by.length + 1 }, () => []), E5 = [], S4 = [], C4 = this._edit_mode || "READ_ONLY";
  C4 === "EDIT" && !d3.update ? (C4 = "READ_ONLY", this._edit_mode = C4) : C4 === "SELECT_ROW_TREE" && r3.group_by.length === 0 ? (C4 = "READ_ONLY", this._edit_mode = C4) : C4 === "SELECT_ROW_TREE" && r3.group_rollup_mode === "flat" && (C4 = "SELECT_ROW", this._edit_mode = C4), this._edit_button !== void 0 && (this._edit_button.dataset.editMode = C4);
  let R5 = Object.assign(n, { _panel: i7, _edit_port: m5, _view: o2, _table: t, _expand_collapse: !!d3.expand_collapse, _update: !!d3.update, _table_schema: u, _config: r3, _num_rows: c2, _schema: g2, _window_schema: _3, _ids: [], ...s, _column_paths: v4, _column_path_area: w5, _column_types: S4, _is_editable: E5, _edit_mode: C4, _row_height: this?._row_height, _word_wrap: this?._word_wrap ?? false, _column_menus: this?._column_menus ?? false, _command_column: this?._command_column ?? "left", _command_cells: this?._command_cells ?? true, _align: this?._align, _column_overrides: this?._column_overrides ?? /* @__PURE__ */ new Map(), _projected: /* @__PURE__ */ new Map(), _num_row_headers: 0, _unpersisted_widths: /* @__PURE__ */ new Set(), _selection_state: { selected_areas: [], dirty: false }, _row_header_types: r3.group_by.map((h3) => u[h3] ?? _3[h3]), _series_color_map: /* @__PURE__ */ new Map(), _series_color_seed: /* @__PURE__ */ new Map() });
  return e2.setDataListener(Ct(this.parentElement, this).bind(R5, e2), { virtual_mode: window.getComputedStyle(e2).getPropertyValue("--datagrid-virtual-mode")?.trim() || "both", column_classes: true }), R5;
}
var re3 = ["READ_ONLY", "EDIT", "SELECT_ROW", "SELECT_COLUMN", "SELECT_REGION", "SELECT_ROW_TREE"];
function ko(e2) {
  return e2 ? e2._config.group_by.length > 0 && e2._config.group_rollup_mode !== "flat" : false;
}
function Mo(e2, t) {
  return e2 === "SELECT_ROW_TREE" ? ko(t) : e2 === "EDIT" ? t?._update ?? true : true;
}
function se4(e2, t = true) {
  if (typeof e2 > "u") {
    let n = re3.indexOf(this._edit_mode);
    do
      n = (n + 1) % re3.length;
    while (!Mo(re3[n], this.model));
    e2 = re3[n];
  } else e2 === "EDIT" && this.model?._update === false && (e2 = "READ_ONLY");
  let o2 = this.getAttribute("slot") ?? void 0;
  this.parentElement?.setSelection?.(void 0, { panel: o2 }), this._edit_mode = e2, this.model && (this.model._edit_mode = e2, this.model._tree_selection_id = void 0, this.model._selection_state = { selected_areas: [], dirty: true }), t && this.parentElement?.restore?.({ plugin_config: { edit_mode: e2 } }, { panel: o2 }), this._edit_button !== void 0 && (this._edit_button.dataset.editMode = e2);
}
function ve4(e2) {
  typeof e2 > "u" && (e2 = !this._is_scroll_lock), this._is_scroll_lock = e2, this.classList.toggle("sub-cell-scroll-disabled", e2), this._scroll_lock !== void 0 && this._scroll_lock.classList.toggle("lock-scroll", e2);
}
var ye5 = { top: "none", right: "none", bottom: "none", left: "none" };
function Ue3(e2, t, o2) {
  let n = [];
  for (let r3 = 0; r3 < t && r3 < e2.length; r3++) {
    let s = e2[r3][o2];
    if (s == null) break;
    n.push(s);
  }
  return n;
}
function Mt2(e2) {
  return e2[e2.length - 1]?.length ?? 0;
}
function Be3(e2, t) {
  return e2[e2.length - 1]?.[t] !== void 0;
}
function So(e2, t, o2) {
  if (!Be3(e2, o2)) return null;
  if (o2 + 1 >= Mt2(e2)) return 0;
  if (!Be3(e2, o2 + 1)) return null;
  let n = Ue3(e2, t, o2), r3 = Ue3(e2, t, o2 + 1), s = 0;
  for (; s < n.length && s < r3.length && n[s] === r3[s]; ) s++;
  return s === n.length && s === r3.length ? t : s;
}
function Lo(e2, t, o2, n) {
  return Be3(e2, o2) ? n < Ue3(e2, t, o2).length : false;
}
function we4(e2) {
  if (e2.single_header_row || e2.split_by_len === 0) return ye5;
  if (e2.is_corner) return e2.corner_needs_border ? { ...ye5, right: e2.y === 0 && e2.row_kind === "group" ? "miter-start" : e2.is_last_header_row ? "miter-end" : "full" } : ye5;
  if (e2.x === void 0) return ye5;
  let t = e2.x + e2.colspan - 1, o2 = So(e2.area, e2.split_by_len, t), n = t >= Mt2(e2.area) - 1, r3 = "none";
  o2 !== null && (e2.row_kind === "group" ? o2 <= e2.y && (r3 = o2 === e2.y ? "miter-start" : "full") : (o2 < e2.split_by_len || n) && (r3 = e2.is_last_header_row ? "miter-end" : "full"));
  let s = e2.row_kind === "group" && Lo(e2.area, e2.split_by_len, e2.x, e2.y) ? "miter-both" : "none";
  return { top: "none", right: r3, bottom: s, left: "none" };
}
var St = { top: { full: "psp-b-t", "miter-start": "psp-b-t-ml", "miter-end": "psp-b-t-mr", "miter-both": "psp-b-t-mlr" }, right: { full: "psp-b-r", "miter-start": "psp-b-r-mt", "miter-end": "psp-b-r-mb", "miter-both": "psp-b-r-mtb" }, bottom: { full: "psp-b-b", "miter-start": "psp-b-b-ml", "miter-end": "psp-b-b-mr", "miter-both": "psp-b-b-mlr" }, left: { full: "psp-b-l", "miter-start": "psp-b-l-mt", "miter-end": "psp-b-l-mb", "miter-both": "psp-b-l-mtb" } };
var Gn = Object.values(St).map((e2) => Object.values(e2)).flat();
function Ee3(e2, t) {
  for (let o2 of ["top", "right", "bottom", "left"]) {
    let n = t[o2];
    for (let [r3, s] of Object.entries(St[o2])) e2.classList.toggle(s, r3 === n);
  }
}
function Fe3(e2) {
  return e2._config.group_by.length - (e2._config.group_rollup_mode === "flat" ? 1 : 0);
}
function Lt2(e2, t, o2) {
  let n = e2._config.split_by.length, r3 = t.length <= 1, s = Fe3(e2);
  for (let i7 = 0; i7 < t.length; i7++) {
    let { cells: l2 } = t[i7], c2 = i7 < n;
    for (let p2 = 0; p2 < l2.length; p2++) {
      let { element: a, metadata: m5 } = l2[p2];
      if (!m5 || (a.style.backgroundColor = "", a.classList.toggle("psp-header-group", true), a.classList.toggle("psp-header-leaf", false), a.classList.toggle("psp-header-group-corner", m5.type === "corner"), a.classList.toggle("psp-color-mode-bar", false), a.classList.toggle("psp-color-mode-label-bar", false), a.classList.toggle("psp-header-sort-asc", false), a.classList.toggle("psp-header-sort-desc", false), a.classList.toggle("psp-header-sort-col-asc", false), a.classList.toggle("psp-header-sort-col-desc", false), a.classList.toggle("psp-header-sort-abs-asc", false), a.classList.toggle("psp-header-sort-abs-desc", false), a.classList.toggle("psp-header-sort-abs-col-asc", false), a.classList.toggle("psp-header-sort-abs-col-desc", false), a.classList.toggle("psp-sort-enabled", false), a.classList.toggle("psp-menu-enabled", false), a.classList.toggle("psp-menu-open", false), !c2)) continue;
      let d3 = m5.type === "corner", g2 = m5.type === "column_header" && m5.x >= 0, u = we4({ area: e2._column_path_area, split_by_len: n, x: g2 ? m5.x : void 0, colspan: a.colSpan || 1, y: i7, row_kind: "group", is_corner: d3, corner_needs_border: d3 && e2._config.group_by.length > 0 && m5.row_header_x === s, is_last_header_row: false, single_header_row: r3 });
      Ee3(a, u), a.classList.toggle("psp-header-border", u.right !== "none"), a.classList.toggle("psp-is-top", u.right === "miter-start");
    }
  }
}
function Tt2(e2, t, o2, n) {
  let r3 = Array.from(t.children[0].children[0].children), s = r3.length, i7 = o2.hasAttribute("settings"), l2 = e2._config.split_by.length, c2 = s === l2 + 2;
  if (s <= 1 ? r3[0]?.removeAttribute("id") : r3.forEach((p2, a) => {
    let m5 = a === l2 ? "psp-column-titles" : c2 && a === l2 + 1 ? "psp-column-edit-buttons" : null;
    m5 ? p2.setAttribute("id", m5) : p2.removeAttribute("id");
  }), o2.classList.toggle("psp-menu-open", !!n), i7 && l2 < s) {
    let p2 = Array.from(r3[l2].children), a = c2 ? Array.from(r3[l2 + 1].children) : [];
    r3.slice(0, l2).forEach((m5) => {
      Array.from(m5.children).forEach((d3) => {
        d3.classList.toggle("psp-menu-open", false);
      });
    });
    for (let m5 = 0; m5 < p2.length; m5++) {
      let d3 = p2[m5].textContent === n;
      p2[m5].classList.toggle("psp-menu-open", d3), a[m5]?.classList.toggle("psp-menu-open", d3);
    }
    if (e2._config.columns.length > 1) for (let m5 of t.querySelectorAll("td")) {
      let d3 = t.getMeta(m5);
      if (!d3?.column_header) continue;
      let g2 = d3.column_header[l2] === n;
      m5.classList.toggle("psp-menu-open", g2);
    }
  }
}
function je3(e2, t, o2, n, r3, s) {
  let i7 = Fe3(e2), l2 = e2._config.split_by.length, c2 = e2._column_settings_selected_column;
  for (let { element: p2, metadata: a } of t.cells) {
    if (!a || a.type === "body" || a.type === "row_header") continue;
    let m5 = a.column_header?.[e2._config.split_by.length], d3 = e2._config.sort.find((b4) => b4[0] === m5), g2 = typeof a.x > "u", u = we4({ area: e2._column_path_area, split_by_len: l2, x: g2 ? void 0 : a.x, colspan: p2.colSpan || 1, y: l2 + (n ? 1 : 0), row_kind: n ? "menu" : "name", is_corner: a.type === "corner", corner_needs_border: a.type === "corner" && e2._config.group_by.length > 0 && a.row_header_x === i7, is_last_header_row: r3, single_header_row: s });
    Ee3(p2, u), p2.classList.toggle("psp-header-border", u.right !== "none"), p2.classList.toggle("psp-header-group", false), p2.classList.toggle("psp-header-leaf", true);
    let _3 = g2 || !ge5(e2, a.x) ? void 0 : _e5(e2, a.x), v4 = e2._config.split_by.length > 0 && _3 !== void 0 && _3 < e2._config.split_by.length;
    p2.classList.toggle("psp-split-total", v4 && _3 === 0), p2.classList.toggle("psp-split-subtotal", v4 && _3 > 0), p2.classList.toggle("psp-is-top", false), p2.classList.toggle("psp-header-corner", g2), p2.classList.toggle("psp-header-sort-asc", !n && !!d3 && d3[1] === "asc"), p2.classList.toggle("psp-header-sort-desc", !n && !!d3 && d3[1] === "desc"), p2.classList.toggle("psp-header-sort-col-asc", !n && !!d3 && d3[1] === "col asc"), p2.classList.toggle("psp-header-sort-col-desc", !n && !!d3 && d3[1] === "col desc"), p2.classList.toggle("psp-header-sort-abs-asc", !n && !!d3 && d3[1] === "asc abs"), p2.classList.toggle("psp-header-sort-abs-desc", !n && !!d3 && d3[1] === "desc abs"), p2.classList.toggle("psp-header-sort-abs-col-asc", !n && !!d3 && d3[1] === "col asc abs"), p2.classList.toggle("psp-header-sort-abs-col-desc", !n && !!d3 && d3[1] === "col desc abs");
    let w5 = J5(e2, a), E5 = w5 === "integer" || w5 === "float", S4 = w5 === "string", C4 = w5 === "date", R5 = w5 === "datetime", h3 = !g2 && a.x !== void 0 && a.x >= e2._column_paths.length;
    if (p2.classList.toggle("psp-command-column", h3), p2.classList.toggle("psp-menu-enabled", (S4 || E5 || C4 || R5) && !g2 && !h3 && a.column_header_y === e2._config.split_by.length + 1), p2.classList.toggle("psp-sort-enabled", (S4 || E5 || C4 || R5) && !g2 && !h3 && a.column_header_y === e2._config.split_by.length), p2.classList.toggle("psp-is-width-override", o2.saveColumnSizes()[a.size_key] !== void 0), e2._config.columns.length > 1 && c2) {
      let b4 = a.column_header?.[l2] === c2;
      p2.classList.toggle("psp-menu-open", b4);
    }
  }
}
var To = { desc: "asc", asc: void 0, "desc abs": "asc abs", "asc abs": void 0 };
var Ro = { desc: "asc", asc: void 0, "desc abs": "asc abs", "asc abs": void 0 };
async function Rt2(e2, t, o2, n, r3) {
  let s = t.getMeta(r3);
  if (!s?.column_header) return;
  let i7 = s.column_header[e2._config.split_by.length], l2 = n.ctrlKey || n.metaKey || n.altKey ? Po : Do, c2 = n.shiftKey, p2 = l2(e2, `${i7}`, c2);
  await o2.restore({ sort: p2 }, { panel: e2._panel });
}
function Po(e2, t, o2) {
  let n = [], r3 = false;
  for (let s of e2._config.sort) {
    let [i7, l2] = s;
    if (i7 === t) {
      r3 = true;
      let c2 = Pt2(e2, t, l2, o2);
      c2 && n.push(c2);
    } else n.push(s);
  }
  return r3 || n.push([t, o2 ? "desc abs" : "desc"]), n;
}
function Do(e2, t, o2) {
  for (let [n, r3] of e2._config.sort) if (n === t) {
    let s = Pt2(e2, t, r3, o2);
    return s ? [s] : [];
  }
  return [[t, o2 ? "desc abs" : "desc"]];
}
function Pt2(e2, t, o2, n) {
  let s = e2._config.split_by.length > 0 ? Ro : To, i7 = o2 ? s[o2] : "desc";
  if (i7) return [t, i7];
}
async function Ge3(e2, t, o2) {
  let n = t.getMeta(o2.target);
  if (!n || n.type !== "row_header") return;
  if (!e2._expand_collapse) {
    console.warn("Expand/collapse not supported by this server");
    return;
  }
  let r3 = o2.target.classList.contains("psp-tree-label-collapse"), s = n.row_header.filter((i7, l2) => i7 !== void 0 && l2 !== e2._command_header_x).length;
  o2.shiftKey && r3 ? e2._view.set_depth(s - 2) : o2.shiftKey ? e2._view.set_depth(s - 1) : r3 ? e2._view.collapse(n.y) : e2._view.expand(n.y), e2._num_rows = await e2._view.num_rows(), e2._num_columns = await e2._view.num_columns(), t.draw();
}
function Dt2(e2, t, o2) {
  return async (n) => {
    let r3 = n;
    if (r3.which !== 1) return;
    let s = r3.target;
    if (s?.tagName !== "A") {
      for (; s && s.tagName !== "TD" && s.tagName !== "TH"; ) if (s = s.parentElement, !s || !t.contains(s)) return;
      if (s) {
        if (s.classList.contains("psp-tree-label")) {
          e2._edit_mode !== "SELECT_ROW_TREE" && Ge3(e2, t, r3);
          return;
        }
        if (s.classList.contains("psp-menu-enabled")) {
          let l2 = t.getMeta(s)?.column_header?.[e2._config.split_by.length];
          await o2.toggleColumnSettings(`${l2}`, { panel: e2._panel });
        } else s.classList.contains("psp-sort-enabled") && Rt2(e2, t, o2, r3, s);
      }
    }
  };
}
function At2(e2, t, o2) {
  return async (n) => {
    let r3 = n;
    if (r3.which !== 1) return;
    let s = r3.target;
    if (s?.tagName !== "A") {
      for (; s && s.tagName !== "TD" && s.tagName !== "TH"; ) if (s = s.parentElement, !s || !t.contains(s)) return;
      s && s.classList.contains("psp-tree-label") && e2._edit_mode === "SELECT_ROW_TREE" && Ge3(e2, t, r3);
    }
  };
}
function Ot3(e2) {
  return (t) => {
    let o2 = t;
    if (o2.which !== 1) return;
    let n = o2.target;
    for (; n && n.tagName !== "TD" && n.tagName !== "TH"; ) if (n = n.parentElement, !n || !e2.contains(n)) return;
    n && (n.classList.contains("psp-tree-label") && o2.offsetX < 26 || n.classList.contains("psp-header-leaf") && !n.classList.contains("psp-header-corner")) && o2.stopImmediatePropagation();
  };
}
function $e3(e2, t, o2) {
  let n = e2.getMeta(o2);
  if (!n) return false;
  let r3 = t._schema[t._column_paths[n.x]], s = o2.textContent || "", i7 = t._ids[n.y - n.y0][0];
  if (r3 === "float" || r3 === "integer") {
    let c2 = parseFloat(s.replace(/,/g, ""));
    if (isNaN(c2)) return false;
    s = c2;
  } else if (r3 === "date" || r3 === "datetime") {
    let c2 = Date.parse(s);
    if (isNaN(c2)) return false;
    s = c2;
  } else r3 === "boolean" && (s = s === "true" ? false : s === "false" ? true : null);
  let l2 = { __INDEX__: i7, [t._column_paths[n.x]]: s };
  return t._table.update([l2], { port_id: t._edit_port, format: null }), true;
}
function Ht2(e2, t, o2, n) {
  let r3 = t.getMeta(n.target);
  if (r3?.type === "body" || r3?.type === "column_header") {
    let s = e2._is_editable[r3.x], i7 = J5(e2, r3) === "boolean", l2 = n.target.classList.contains("psp-null");
    s && i7 && !l2 && $e3(t, e2, n.target);
  }
}
var xe3 = /* @__PURE__ */ new WeakMap();
function Ye2(e2, t) {
  return e2 !== "boolean" && !(e2 === "string" && t === true);
}
function zt2(e2, t, o2) {
  let n = t.getMeta(o2);
  if (n?.type !== "body" || !F5(e2, void 0) || !e2._is_editable[n.x]) return false;
  let r3 = J5(e2, n), s = t[D4] || {}, i7 = n.column_header?.[e2._config.split_by.length], l2 = i7 ? s[i7.toString()]?.link : void 0;
  return Ye2(r3, l2);
}
function Nt2(e2, t) {
  let o2 = xe3.get(e2);
  o2 !== t && (o2?.removeAttribute("contenteditable"), t.setAttribute("contenteditable", "true"), xe3.set(e2, t));
}
function Vt2(e2, t) {
  t.removeAttribute("contenteditable"), xe3.get(e2) === t && xe3.delete(e2);
}
function It(e2, t, o2) {
  return (n) => {
    let r3 = n.target;
    r3?.tagName === "TD" && zt2(e2, t, r3) && Nt2(t, r3);
  };
}
function de3(e2, t, o2) {
  zt2(e2, t, o2) && Nt2(t, o2);
}
function Wt2(e2, t, o2, n) {
  return (r3) => {
    let i7 = r3.target, l2 = false;
    if (F5(e2, o2) && n.has(t)) {
      i7.classList.remove("psp-error");
      let c2 = n.get(t);
      n.delete(t), c2.content !== i7.textContent && ($e3(t, e2, i7) || (i7.textContent = c2.content || "", i7.classList.add("psp-error"), i7.focus(), l2 = true));
    }
    !l2 && i7?.hasAttribute?.("contenteditable") && Vt2(t, i7);
  };
}
function Ut2(e2, t, o2, n) {
  return (r3) => {
    let i7 = r3.target;
    de3(e2, t, i7);
    let l2 = t.getMeta(i7);
    if (l2?.type === "body") {
      let c2 = { x: l2.x, y: l2.y, content: i7.textContent || void 0 };
      n.set(t, c2);
    }
  };
}
function Bt2(e2, t, o2, n) {
  let r3 = n.get(o2), s = o2.getRootNode();
  if (r3) {
    for (let { element: i7, metadata: l2 } of t) if (l2.type === "body" && l2.x === r3.x && l2.y === r3.y) {
      s.activeElement !== i7 && (de3(e2, o2, i7), i7.focus({ preventScroll: true }));
      return;
    }
    document.activeElement !== document.body && o2.contains(s.activeElement) && s.activeElement.blur();
  }
}
function Ft2(e2, t, o2) {
  let n = t.get(e2);
  if (!n) return false;
  let r3 = e2.getRootNode(), s = e2.children[0]?.children[1];
  if (s) for (let i7 of s.children) for (let l2 of i7.children) {
    let c2 = e2.getMeta(l2);
    if (c2?.type === "body" && c2.x === n.x && c2.y === n.y) return r3.activeElement !== l2 && (o2 && de3(o2, e2, l2), l2.focus({ preventScroll: true })), true;
  }
  return document.activeElement !== document.body && e2.contains(r3.activeElement) && r3.activeElement.blur(), false;
}
function Oo(e2) {
  let t;
  return async function(o2, n, r3, s, i7, l2) {
    if (t) {
      await t;
      return;
    }
    let c2;
    t = new Promise((a) => c2 = a);
    let p2 = await e2(o2, n, r3, s, i7, l2);
    return t = void 0, c2(), p2;
  };
}
function jt2(e2) {
  if (e2.isContentEditable) {
    let t = e2.getRootNode().getSelection()?.getRangeAt(0);
    if (!t) return 0;
    let o2 = t.cloneRange();
    return o2.selectNodeContents(e2), o2.setEnd(t.endContainer, t.endOffset), o2.toString().length;
  } else return e2.selectionStart || 0;
}
var ie4 = Oo(async function(e2, t, o2, n, r3, s) {
  let i7 = t.getMeta(n);
  if (!i7 || i7.type !== "body") return;
  let l2 = e2._column_paths.length, c2 = e2._num_rows, p2 = o2.get(t);
  if (!p2) return;
  i7.x + r3 < l2 && 0 <= i7.x + r3 && (p2.x = i7.x + r3), i7.y + s < c2 && 0 <= i7.y + s && (p2.y = i7.y + s);
  let a = Math.max(i7.x0 - 10, 0), m5 = Math.min(i7.x0 + 10, l2), d3 = Math.max(i7.y0 - 5, 0), g2 = Math.min(i7.y0 + 10, c2), u = i7.x0 + r3, _3 = i7.y0 + s;
  for (; !Ft2(t, o2, e2) && u >= a && u < m5 && _3 >= d3 && _3 < g2; ) await t.scrollToCell(u, _3), o2.set(t, p2), u += r3, _3 += s;
});
function Ho(e2, t, o2) {
  let n = t.getMeta(o2);
  return n?.type === "body" && n.y === e2._num_rows - 1;
}
function Gt2(e2, t, o2, n, r3) {
  let s = t.getRootNode().activeElement;
  switch (r3.target.classList.remove("psp-error"), r3.key) {
    case "Enter":
      r3.preventDefault(), Ho(e2, t, s) ? (s.blur(), n.delete(t)) : r3.shiftKey ? ie4(e2, t, n, s, 0, -1) : ie4(e2, t, n, s, 0, 1);
      break;
    case "ArrowLeft":
      jt2(s) === 0 && (r3.preventDefault(), ie4(e2, t, n, s, -1, 0));
      break;
    case "ArrowUp":
      r3.preventDefault(), ie4(e2, t, n, s, 0, -1);
      break;
    case "ArrowRight":
      jt2(s) === (s.textContent?.length || 0) && (r3.preventDefault(), ie4(e2, t, n, s, 1, 0));
      break;
    case "ArrowDown":
      r3.preventDefault(), ie4(e2, t, n, s, 0, 1);
      break;
    default:
  }
}
function $t2(e2, t, o2, n) {
  return (r3) => {
    let s = r3;
    if (e2._edit_mode === "EDIT") {
      if (!F5(e2, o2)) return;
      Gt2(e2, t, o2, n, s);
    }
  };
}
function Yt(e2, t, o2) {
  return (n) => {
    let r3 = n;
    if (e2._edit_mode === "EDIT") {
      if (!F5(e2, o2)) return;
      Ht2(e2, t, o2, r3);
    }
  };
}
function No(e2, t) {
  return t === null ? [e2, "is null", null] : [e2, "==", t];
}
async function me3({ _view: e2, _config: t }, o2, n) {
  let r3 = t.group_by, s = t.split_by, i7 = o2 >= 0 ? o2 : 0, l2 = i7 + 1, c2 = await e2.to_json({ start_row: i7, end_row: l2 }), a = c2.map((E5) => E5.__ROW_PATH__)[0] || [], m5 = a.map((E5, S4) => No(r3[S4], E5)), { isMetaColumn: d3 } = L3().column_style, g2 = Object.keys(c2[0]).filter((E5) => !d3(E5)), u = n === void 0 ? void 0 : g2[n], _3 = { row: c2[0], column_names: [], config: { filter: [] }, row_path: a, column_path: [] }, v4 = [];
  if (u && n !== void 0) {
    let E5 = await e2.column_paths({ start_col: n, end_col: n + 1 });
    _3.column_names = [String(E5[E5.length - 1]?.[0] ?? "")], _3.value = c2[0][u], _3.column_path = s.map((S4, C4) => E5[C4]?.[0] ?? null), v4 = s.map((S4, C4) => {
      let R5 = E5[C4]?.[0];
      return R5 == null ? void 0 : [S4, "==", R5];
    }).filter((S4) => S4 !== void 0);
  }
  let w5 = t.filter.concat(m5).concat(v4);
  return _3.config = { filter: w5 }, _3;
}
function qt(e2, t, o2, n) {
  return async (r3) => {
    let s = r3, i7 = t.getMeta(s.target);
    if (!i7 || i7.type !== "body" || e2._edit_mode === "SELECT_ROW_TREE") return;
    let { x: l2, y: c2 } = i7, { row: p2, column_names: a, config: m5 } = await me3(e2, c2, l2), d3 = n.getAttribute("slot") ?? void 0;
    o2.dispatchEvent(new CustomEvent("perspective-click", { bubbles: true, composed: true, detail: { row: p2, column_names: a, config: m5, panel: d3 } }));
  };
}
var Vo = "mouse-selected-area";
var Xt2 = (e2, t, { className: o2 = Vo, selected: n = [], onSelect: r3 } = {}) => (e2.model._selection_state = { selected_areas: n, dirty: true }, t.addEventListener("mousedown", Io(e2, t, o2)), t.addEventListener("mouseover", Wo(e2, t, o2)), t.addEventListener("mouseup", Uo(e2, t, o2, r3)), t.addStyleListener(() => ee4(e2, t, o2)), t);
function Ce3(e2) {
  return e2 === "SELECT_ROW_TREE";
}
var Io = (e2, t, o2) => (n) => {
  let r3 = n;
  if (r3.button === 0 && ke3(e2.model._edit_mode)) {
    if (Ce3(e2.model._edit_mode)) return;
    e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES = {};
    let s = t.getMeta(r3.target);
    if (s?.type === "body" && s.x !== void 0 && s.y !== void 0) {
      e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES = { x: s.x, y: s.y }, e2.model._selection_state.old_selected_areas = e2.model._selection_state.selected_areas, e2.model._selection_state.selected_areas = [];
      let i7 = { x0: s.x, x1: s.x, y0: s.y, y1: s.y };
      e2.model._selection_state.potential_selection = i7, ee4(e2, t, o2, e2.model._selection_state.selected_areas.concat([i7]));
      return;
    }
  }
  e2.model._selection_state.selected_areas = [];
};
var Wo = (e2, t, o2) => (n) => {
  let r3 = n, s = e2.model._edit_mode;
  if (ke3(s) && !Ce3(s) && e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES && e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x !== void 0) {
    let i7 = t.getMeta(r3.target);
    if (i7?.type === "body" && i7.x !== void 0 && i7.y !== void 0) {
      let l2 = { x0: Math.min(i7.x, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x), x1: Math.max(i7.x, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x), y0: Math.min(i7.y, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.y), y1: Math.max(i7.y, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.y) };
      e2.model._selection_state.potential_selection = l2, ee4(e2, t, o2, e2.model._selection_state.selected_areas.concat([l2]));
    }
  }
};
var Uo = (e2, t, o2, n) => (r3) => {
  let s = r3, i7 = e2.model._edit_mode;
  if (ke3(i7)) {
    let l2 = t.getMeta(s.target);
    if (!l2) return;
    if (Ce3(i7)) {
      if ((l2.type === "body" || l2.type === "row_header") && l2.y !== void 0 && l2.y >= 0) {
        let c2 = e2.model._selection_state.selected_areas;
        if (c2.length > 0 && c2[0].y0 === l2.y) e2.model._selection_state.selected_areas = [], e2.model._selection_state.dirty = true, ee4(e2, t, o2, []), n?.(c2[0], true);
        else {
          let a = { x0: 0, x1: 0, y0: l2.y, y1: l2.y };
          e2.model._selection_state.selected_areas = [a], e2.model._selection_state.dirty = true, ee4(e2, t, o2), n?.(a, false);
        }
      }
      e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES = {}, e2.model._selection_state.potential_selection = void 0;
      return;
    }
    if ((e2.model._selection_state.old_selected_areas?.length ?? 0) > 0) {
      let c2 = e2.model._selection_state.old_selected_areas[0];
      if (c2.x0 === c2.x1 && c2.y0 === c2.y1 && l2?.type === "body" && c2.x0 === l2.x && c2.y0 === l2.y) {
        e2.model._selection_state.selected_areas = [], e2.model._selection_state.old_selected_areas = [], e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES = {}, e2.model._selection_state.potential_selection = void 0, ee4(e2, t, o2, []);
        return;
      }
    }
    if (e2.model._selection_state.old_selected_areas = [], e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES && e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x !== void 0 && l2?.type === "body" && l2.x !== void 0 && l2.y !== void 0) {
      let c2 = { x0: Math.min(l2.x, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x), x1: Math.max(l2.x, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.x), y0: Math.min(l2.y, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.y), y1: Math.max(l2.y, e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES.y) };
      e2.model._selection_state.selected_areas.push(c2), ee4(e2, t, o2);
    }
    e2.model._selection_state.CURRENT_MOUSEDOWN_COORDINATES = {}, e2.model._selection_state.potential_selection = void 0;
  }
};
function Kt(e2) {
  return e2 === "SELECT_COLUMN" || e2 === "SELECT_REGION";
}
function Jt(e2) {
  return e2 === "SELECT_ROW" || e2 === "SELECT_REGION" || e2 === "SELECT_ROW_TREE";
}
function Bo(e2, t, { x0: o2, x1: n, y0: r3, y1: s }) {
  let i7 = {}, l2 = t.model._edit_mode;
  o2 !== void 0 && Kt(l2) && (i7.start_col = o2), n !== void 0 && Kt(l2) && (i7.end_col = n + 1), r3 !== void 0 && Jt(l2) && (i7.start_row = r3), s !== void 0 && Jt(l2) && (i7.end_row = s + 1), e2.setSelection(i7, { panel: t.model._panel });
}
var Fo = { SELECT_REGION: (e2, t) => t.x0 <= e2.x && e2.x <= t.x1 && t.y0 <= e2.y && e2.y <= t.y1, SELECT_ROW: (e2, t) => t.y0 <= e2.y && e2.y <= t.y1, SELECT_ROW_TREE: (e2, t) => t.y0 <= e2.y && e2.y <= t.y1, SELECT_COLUMN: (e2, t) => t.x0 <= e2.x && e2.x <= t.x1 };
function ke3(e2) {
  return e2 === "SELECT_REGION" || e2 === "SELECT_ROW" || e2 === "SELECT_COLUMN" || e2 === "SELECT_ROW_TREE";
}
var ee4 = (e2, t, o2, n) => {
  let r3 = e2.model._edit_mode;
  if (ke3(r3)) if (n = e2.model._selection_state.selected_areas.slice(0), e2.model._selection_state.potential_selection && n.push(e2.model._selection_state.potential_selection), n.length > 0) Bo(e2.parentElement, e2, n[0]), Ce3(r3) || jo(e2, t, n, o2);
  else {
    e2.parentElement.setSelection(void 0, { panel: e2.model._panel });
    let s = t.querySelectorAll("tbody td");
    for (let i7 of s) i7.classList.remove(o2);
  }
  else if (e2.model._selection_state.dirty) {
    e2.model._selection_state.dirty = false;
    let s = t.querySelectorAll("tbody td, tbody th");
    for (let i7 of s) i7.classList.remove(o2);
  }
};
var jo = (e2, t, o2, n) => {
  let r3 = Fo[e2.model._edit_mode];
  if (!r3 || o2.length === 0) return;
  let s = t.querySelectorAll("tbody td");
  for (let i7 of s) {
    let l2 = t.getMeta(i7);
    if (!l2 || l2.type !== "body") continue;
    let c2 = false;
    for (let p2 of o2) p2.x0 !== void 0 && p2.y0 !== void 0 && p2.x1 !== void 0 && p2.y1 !== void 0 && r3(l2, p2) && (c2 = true, e2.model._selection_state.dirty = true, i7.classList.add(n));
    c2 || i7.classList.remove(n);
  }
};
function Qt(e2, t, o2, n) {
  if (t.length === 0) return;
  let r3 = e2._column_settings_selected_column, s = t.length, i7 = n.hasAttribute("settings") && n.getActivePanel() === e2._panel, l2 = e2._config.split_by.length, c2 = s === l2 + 2;
  if (s <= 1 ? t[0]?.row.removeAttribute("id") : t.forEach(({ row: d3 }, g2) => {
    let u = g2 === l2 ? "psp-column-titles" : c2 && g2 === l2 + 1 ? "psp-column-edit-buttons" : null;
    u ? d3.setAttribute("id", u) : d3.removeAttribute("id");
  }), n.classList.toggle("psp-menu-open", !!r3), i7 && l2 < s) {
    let d3 = t[l2], g2 = c2 ? t[l2 + 1] : void 0;
    if (d3) {
      t.slice(0, l2).forEach(({ cells: u }) => {
        u.forEach(({ element: _3 }) => {
          _3.classList.toggle("psp-menu-open", false);
        });
      });
      for (let u = 0; u < d3.cells.length; u++) {
        let _3 = d3.cells[u]?.element;
        if (!_3) continue;
        let v4 = _3.textContent === r3;
        _3.classList.toggle("psp-menu-open", v4), g2?.cells[u]?.element.classList.toggle("psp-menu-open", v4);
      }
    }
  }
  let p2 = s <= 1, a = e2._config.split_by.length, m5 = e2._config.split_by.length + 1;
  if (a < t.length) {
    let d3 = t[a];
    d3 && je3(e2, d3, o2, false, m5 >= t.length, p2);
  }
  if (m5 < t.length) {
    let d3 = t[m5];
    d3 && je3(e2, d3, o2, true, true, p2);
  }
}
var Go = ["none", "left", "right", "tree"];
function Zt(e2) {
  return Go.includes(e2) ? e2 : "left";
}
var $o = 1.2;
function Me4(e2, t) {
  return Math.max(1, Math.floor((e2 - 1) / (t * $o)));
}
function $5(e2, t, o2) {
  let n = window.getComputedStyle(e2).getPropertyValue(t), r3 = parseFloat(n);
  return Number.isFinite(r3) && r3 > 0 ? Math.round(r3) : o2;
}
var Yo = "rgba(0, 0, 0, 0)";
function qo(e2) {
  let { mixRgb: t, parseColor: o2, rgbToHex: n } = L3().color, r3 = window.getComputedStyle(e2), s = (p2) => {
    let a = r3.getPropertyValue(p2).trim();
    return a === Yo ? "" : a;
  }, i7 = s("--psp-datagrid--zebra--color");
  if (i7) return n(o2(i7));
  let l2 = o2(s("--psp--background-color") || "#ffffff"), c2 = o2(s("--psp--color") || "#000000");
  return n(t(l2, c2, 0.06));
}
function Ko(e2, t) {
  return t && typeof t == "object" ? t : { zebra_rows: e2._zebra_rows };
}
function qe3(e2, t) {
  let o2 = Ko(this, t), n = [];
  n.push({ kind: "Enum", key: "edit_mode", default: "READ_ONLY", variants: [...this.model?._update === false ? [] : [{ value: "EDIT", label: "Edit" }], { value: "READ_ONLY", label: "Read-only" }, { value: "SELECT_ROW", label: "Row Select" }, { value: "SELECT_COLUMN", label: "Column Select" }, { value: "SELECT_REGION", label: "Region Select" }, { value: "SELECT_ROW_TREE", label: "Tree Select" }] }), n.push({ kind: "Bool", key: "scroll_lock", default: false }), n.push({ kind: "Bool", key: "column_menus", default: false }), pe4(this, "datagrid-row") && n.push({ kind: "Enum", key: "command_column", default: "left", variants: [{ value: "none", label: "None" }, { value: "left", label: "Left" }, { value: "tree", label: "After Tree" }, { value: "right", label: "Right" }] }), pe4(this, "datagrid-cell") && n.push({ kind: "Bool", key: "command_cells", default: true }), n.push({ kind: "Group", key: "font", fields: [{ kind: "Font", key: "font_family", default: "inherit", size: { key: "font_size", default: $5(this, "font-size", 12), min: 4, max: 96, step: 1 }, bold: { key: "bold", default: false }, italic: { key: "italic", default: false } }, { kind: "Alignment", key: "align" }, { kind: "Bool", key: "word_wrap", default: false }] });
  let r3 = [{ kind: "Number", key: "row_height", default: $5(this, "--psp-datagrid--row--height", 23), min: 8, max: 512, step: 1 }, { kind: "Number", key: "zebra_rows", default: 0, min: 0, step: 1 }];
  return (typeof o2.zebra_rows == "number" ? o2.zebra_rows : 0) >= 1 && r3.push({ kind: "Color", key: "zebra_color", default: qo(this) }), n.push({ kind: "Group", key: "rows", fields: r3 }), { fields: n };
}
function eo(e2, t, o2) {
  let n = o2.row_header_x ?? 0, r3 = e2._command_header_x, s = r3 !== void 0 && n === r3;
  if (t.classList.toggle("psp-command-header", s), t.classList.toggle("psp-command-header-leaf", s && !!e2._command_header_leaf), s) {
    for (let v4 of ["psp-tree-spacer", "psp-tree-label", "psp-tree-label-expand", "psp-tree-label-collapse", "psp-tree-leaf"]) t.classList.remove(v4);
    return;
  }
  let i7 = r3 !== void 0 && n > r3 ? n - 1 : n, l2 = r3 === void 0 ? o2.row_header : o2.row_header?.filter((v4, w5) => w5 !== r3), c2 = e2._config.group_rollup_mode === "flat", p2 = c2 ? i7 : Jo(l2), a = o2.value !== void 0 && i7 === p2, m5 = !c2 && i7 < p2, d3 = i7 >= e2._config.group_by.length, g2 = e2._row_header_depths, _3 = (g2?.depths[(o2.y ?? 0) - g2.start_row + 1] ?? 0) > i7 + 1;
  t.classList.toggle("psp-tree-spacer", m5), t.classList.toggle("psp-tree-label", a && !d3), t.classList.toggle("psp-tree-label-expand", a && !d3 && !_3), t.classList.toggle("psp-tree-label-collapse", a && !d3 && _3), t.classList.toggle("psp-tree-leaf", a && d3);
}
function Jo(e2) {
  if (!e2) return -1;
  for (let t = e2.length - 1; t >= 0; t--) if (e2[t] !== void 0) return t;
  return -1;
}
var to = /* @__PURE__ */ new WeakMap();
var Se3 = { left: "flex-start", top: "flex-start", center: "center", middle: "center", right: "flex-end", bottom: "flex-end" };
function Xo(e2) {
  return `text-align:${e2.text};--psp-label-justify:${Se3[e2.text]};--psp-label-align:${Se3[e2.vertical]}`;
}
function oo(e2, t) {
  let o2 = e2.getRootNode();
  if (!o2 || !o2.adoptedStyleSheets) return;
  let n = to.get(e2);
  n || (n = { table: void 0, scope: void 0, sheet: new CSSStyleSheet(), rules: /* @__PURE__ */ new Map() }, to.set(e2, n));
  let r3 = e2.children[0];
  if (r3 && (n.table !== r3 && (n.table = r3, n.scope = Array.from(r3.classList).find((s) => s.startsWith("rt-scope-")), n.sheet.replaceSync(""), n.rules.clear()), !!n.scope)) {
    o2.adoptedStyleSheets.includes(n.sheet) || (o2.adoptedStyleSheets = [...o2.adoptedStyleSheets, n.sheet]);
    for (let [s, i7] of t) {
      let l2 = n.rules.get(s);
      if (l2 === void 0) {
        let c2 = n.scope, p2 = n.sheet.cssRules.length;
        n.sheet.insertRule(`.${c2} td.rt-col-${s}, .${c2} th.rt-col-${s}{${Xo(i7)}}`, p2), n.sheet.insertRule(`.${c2} tbody td.rt-col-${s}, .${c2} tbody th.rt-col-${s}{vertical-align:${i7.vertical}}`, p2 + 1), l2 = { text: n.sheet.cssRules[p2], vertical: n.sheet.cssRules[p2 + 1], last: i7 }, n.rules.set(s, l2);
      } else l2.last.text !== i7.text && (l2.text.style.textAlign = i7.text, l2.text.style.setProperty("--psp-label-justify", Se3[i7.text])), l2.last.vertical !== i7.vertical && (l2.vertical.style.verticalAlign = i7.vertical, l2.text.style.setProperty("--psp-label-align", Se3[i7.vertical])), l2.last = i7;
    }
  }
}
var Qo = 1;
var Zo = 2;
var en = 4;
var tn = 8;
var on = 16;
var nn = 32;
var rn = 64;
var sn = { text: "left", vertical: "middle" };
function ln(e2) {
  return { text: e2.endsWith("left") ? "left" : e2.endsWith("right") ? "right" : "center", vertical: e2.startsWith("top") ? "top" : e2.startsWith("bottom") ? "bottom" : "middle" };
}
function an(e2, t) {
  return Array.isArray(e2) && Array.isArray(t) ? e2.length === t.length && e2.every((o2, n) => o2 === t[n]) : e2 === t;
}
function cn(e2, t) {
  if (!e2) return 0;
  let o2 = 0;
  for (let n = 0; n < e2.length; n++) e2[n] !== void 0 && n !== t && o2++;
  return o2;
}
function no(e2, t, o2, n, r3, s, i7) {
  let l2 = r3 ? e2._tree_selection_id : void 0;
  i7.classList.toggle("flat-group-rollup-mode", e2._config.group_rollup_mode === "flat");
  let { cell_style: { cell_style_boolean: c2, cell_style_datetime: p2, cell_style_numeric: a, cell_style_string: m5 }, schema: { css_font_family: d3 } } = L3(), g2 = e2._config.group_rollup_mode === "rollup", u = e2._config.split_by.length, _3 = e2._config.group_by.length, v4 = e2._pos_bg_color, w5 = e2._config.columns.length > 1 ? e2._column_settings_selected_column : void 0, E5 = /* @__PURE__ */ new Map(), S4, C4 = (h3, b4, A4, T5) => {
    let H4 = E5.get(h3);
    if (H4) return H4;
    let x5 = A4 ? o2[A4.toString()] : void 0, O5 = b4 === void 0 || !ge5(e2, b4) ? void 0 : _e5(e2, b4), f2 = u > 0 && O5 !== void 0 && O5 < u, z5 = T5 === "integer" || T5 === "float", U6 = z5 && (x5?.bg_mode === "gradient" || x5?.bg_mode === "pulse" || x5?.fg_mode === "bar" || x5?.fg_mode === "label-bar") || T5 === "string" && (x5?.fg_mode === "series" || x5?.bg_mode === "series" || x5?.link === true), V5 = s && !!e2._is_editable[b4 ?? -1], W5 = typeof x5?.font_size == "number" && x5.font_size > 0 ? x5.font_size : void 0;
    return W5 !== void 0 && (S4 ??= e2._row_height ?? $5(i7, "--psp-datagrid--row--height", 23)), H4 = { plugin: x5, type: T5, is_numeric: z5, is_rollup_col: f2, n_split_levels: O5, column_name: A4?.toString(), mods: (n ? 1 : 0) | (r3 ? 2 : 0) | (V5 ? 4 : 0) | (f2 ? 8 : 0) | (O5 === 0 ? 16 : 0) | (A4 === w5 ? 32 : 0) | (w5 ? 64 : 0) | (g2 ? 128 : 0) | (z5 && x5?.fg_mode === "bar" ? 256 : 0) | (z5 && x5?.fg_mode === "label-bar" ? 512 : 0), value_styled: U6, text_editable: V5 && Ye2(T5, x5?.link), boolean_editable: V5 && T5 === "boolean", font_family: x5?.font_family !== void 0 && x5.font_family !== "inherit" ? d3(x5.font_family) : void 0, font_size: W5 !== void 0 ? `${W5}px` : void 0, font_weight: x5?.bold === void 0 ? void 0 : x5.bold ? "bold" : "normal", font_style: x5?.italic === void 0 ? void 0 : x5.italic ? "italic" : "normal", wrap_lines: W5 !== void 0 ? String(Me4(S4, W5)) : void 0, align: x5?.align }, E5.set(h3, H4), H4;
  }, R5 = /* @__PURE__ */ new Map();
  for (let { element: h3, metadata: b4, isHeader: A4 } of t) {
    let T5 = b4.column_header?.[u]?.toString?.() ?? b4.column_header?.[u], H4 = b4.x, x5 = J5(e2, b4), O5 = H4 ?? -1 - (b4.row_header_x ?? 0), f2 = C4(O5, H4, T5, x5), z5 = b4.size_key;
    z5 !== void 0 && !R5.has(z5) && R5.set(z5, A4 ? sn : ln(f2.align ?? e2._align ?? (f2.is_numeric ? "right" : "left")));
    let U6 = g2 && ((y5) => y5 === 0 ? false : y5 - 1 < Math.min(_3, f2.plugin?.aggregate_depth || 0))(cn(b4.row_header, e2._command_header_x));
    b4._is_hidden_by_aggregate_depth = U6;
    let V5 = (b4.value === null ? Qo : 0) | (b4.user === null ? Zo : 0) | (U6 ? en : 0);
    if (f2.is_numeric || f2.type === "boolean") {
      let y5 = b4.user;
      V5 |= (y5 === true || y5 > 0 ? tn : 0) | (y5 === false || y5 < 0 ? on : 0);
    }
    let W5 = false, Y6 = false;
    if (r3 && l2) {
      let y5 = e2._ids[(b4.y ?? 0) - (b4.y0 ?? 0)], te6 = true;
      for (let q6 = 0; q6 < l2.length; q6++) if (!an(l2[q6], y5[q6])) {
        te6 = false;
        break;
      }
      W5 = y5.length === l2.length && te6, Y6 = y5.length !== l2.length && te6, V5 |= (W5 ? nn : 0) | (Y6 ? rn : 0);
    }
    if (!A4) {
      let y5 = b4.__psp_style_memo;
      if (y5 !== void 0 && y5.plugin === f2.plugin && y5.type === f2.type && y5.mods === f2.mods && y5.theme === v4 && y5.bits === V5 && (!f2.value_styled || y5.value === b4.user)) continue;
      y5 !== void 0 ? (y5.plugin = f2.plugin, y5.type = f2.type, y5.mods = f2.mods, y5.theme = v4, y5.bits = V5, y5.value = f2.value_styled ? b4.user : void 0) : b4.__psp_style_memo = { plugin: f2.plugin, type: f2.type, mods: f2.mods, theme: v4, bits: V5, value: f2.value_styled ? b4.user : void 0 };
    }
    h3.classList.toggle("psp-split-total", f2.is_rollup_col && f2.n_split_levels === 0), h3.classList.toggle("psp-split-subtotal", f2.is_rollup_col && f2.n_split_levels > 0), f2.is_numeric ? a(e2, f2.plugin, f2.type, h3, b4, n) : f2.type === "boolean" ? c2(e2, f2.plugin, h3, b4) : f2.type === "string" ? m5(e2, f2.plugin, h3, b4) : f2.type === "date" || f2.type === "datetime" ? p2(e2, f2.plugin, h3, b4) : (h3.style.backgroundColor = "", h3.style.color = ""), h3.classList.toggle("psp-bool-type", f2.type === "boolean" && b4.user !== null), h3.classList.toggle("psp-null", b4.value === null), h3.classList.toggle("psp-menu-open", !!w5 && T5 === w5), h3.classList.toggle("psp-color-mode-bar", f2.plugin?.fg_mode === "bar" && f2.is_numeric), h3.classList.toggle("psp-color-mode-label-bar", f2.plugin?.fg_mode === "label-bar" && f2.is_numeric), A4 && eo(e2, h3, b4), h3.classList.toggle("psp-select-region-inactive", false), r3 && (l2 ? A4 && b4.type === "row_header" && b4.row_header_x !== void 0 && b4.row_header_x < e2._ids[(b4.y ?? 0) - (b4.y0 ?? 0)].length ? h3.classList.toggle("psp-select-region", false) : (h3.classList.toggle("psp-select-region", W5), h3.classList.toggle("psp-select-region-inactive", Y6)) : h3.classList.toggle("psp-select-region", false)), !A4 && b4.type === "body" && (h3.style.fontFamily = f2.font_family ?? "", h3.style.fontSize = f2.font_size ?? "", h3.style.fontWeight = f2.font_weight ?? "", h3.style.fontStyle = f2.font_style ?? "", f2.wrap_lines !== void 0 ? h3.style.setProperty("--psp-datagrid--wrap-lines", f2.wrap_lines) : h3.style.removeProperty("--psp-datagrid--wrap-lines"), h3.classList.toggle("psp-editable", f2.text_editable), f2.text_editable ? h3.setAttribute("tabindex", "-1") : h3.hasAttribute("tabindex") && h3.removeAttribute("tabindex"), h3.classList.toggle("boolean-editable", f2.boolean_editable && b4.user !== null));
  }
  oo(i7, R5);
}
function ro(e2, t, o2, n, r3) {
  return function() {
    let i7 = o2[D4] || {}, l2 = n.hasAttribute("settings"), c2 = t._edit_mode === "SELECT_ROW_TREE", p2 = F5(t, n), a = F5(t, n, true);
    e2.classList.toggle("edit-mode-allowed", a);
    let m5 = [], d3 = [], g2 = e2._zebra_rows, u = o2.children[0]?.children[1];
    if (u) for (let v4 of u.children) {
      let w5;
      for (let E5 of v4.children) {
        let S4 = o2.getMeta(E5);
        if (S4 && (S4.type === "body" || S4.type === "row_header")) {
          w5 ??= S4.y;
          let C4 = E5.tagName === "TH";
          m5.push({ element: E5, metadata: S4, isHeader: C4 });
        }
      }
      v4.classList.toggle("psp-zebra", g2 >= 1 && w5 !== void 0 && Math.floor(w5 / g2) % 2 === 1);
    }
    let _3 = o2.children[0]?.children[0];
    if (_3) for (let v4 of _3.children) {
      let w5 = { row: v4, cells: [] };
      for (let E5 of v4.children) {
        let S4 = o2.getMeta(E5);
        w5.cells.push({ element: E5, metadata: S4 });
      }
      d3.push(w5);
    }
    no(t, m5, i7, l2, c2, p2, o2), Lt2(t, d3, o2), Qt(t, d3, o2, n), Bt2(t, m5, o2, r3);
  };
}
async function so(e2) {
  let t = this.parentElement, o2 = this.getAttribute("slot") ?? void 0, n = await t.getTable({ panel: o2 });
  if (this._initialized) await be5.call(this, this.regular_table, n, e2, this.model);
  else {
    if (this.innerHTML = "", this.shadowRoot.appendChild(this.regular_table), this.model = await be5.call(this, this.regular_table, n, e2), !this.model) return;
    let r3 = this.model, s = this.regular_table, i7 = async (c2, p2) => {
      if (r3._edit_mode !== "SELECT_ROW_TREE") return;
      if (p2) r3._tree_selection_id = void 0;
      else {
        let _3 = c2.y0 - (r3._last_window?.start_row ?? 0);
        _3 >= 0 && _3 < r3._ids.length && (r3._tree_selection_id = r3._ids[_3]);
      }
      let a = r3._config.group_by.length > 0 ? void 0 : 0, { row: m5, column_names: d3, config: g2 } = await me3(r3, c2.y0, a), u;
      if (p2) {
        if ((r3._last_insert_configs?.length || 0) > 0) u = new i6(false, m5, [], r3._last_insert_configs ?? [], []);
        else throw new Error("Suprious deselect");
        r3._last_insert_configs = void 0;
      } else u = new i6(true, m5, d3, r3._last_insert_configs ?? [], [g2]), r3._last_insert_configs = [g2];
      u.panel = this.getAttribute("slot") ?? void 0, await s.draw({ preserve_width: true }), t.dispatchEvent(new CustomEvent("perspective-global-filter", { bubbles: true, composed: true, detail: u }));
    };
    vt2(this, this.regular_table), Xt2(this, this.regular_table, { className: "psp-select-region", onSelect: i7 });
    let l2 = /* @__PURE__ */ new WeakMap();
    this.regular_table.addStyleListener(ro(this, this.model, this.regular_table, t, l2)), this.regular_table.addEventListener("click", Ot3(this.regular_table)), this.regular_table.addEventListener("click", qt(this.model, this.regular_table, t, this)), this.regular_table.addEventListener("mousedown", Dt2(this.model, this.regular_table, t)), this.regular_table.addEventListener("dblclick", At2(this.model, this.regular_table, t)), this.regular_table.addEventListener("click", Yt(this.model, this.regular_table, t)), this.regular_table.addEventListener("pointerdown", It(this.model, this.regular_table, t)), this.regular_table.addEventListener("focusin", Ut2(this.model, this.regular_table, t, l2)), this.regular_table.addEventListener("focusout", Wt2(this.model, this.regular_table, t, l2)), this.regular_table.addEventListener("keydown", $t2(this.model, this.regular_table, t, l2)), t.addEventListener("perspective-toggle-column-settings", (c2) => {
      let p2 = c2;
      if (!this.isConnected) return;
      let m5 = p2.detail.open && c2.target === this ? p2.detail.column_name ?? void 0 : void 0;
      Tt2(this.model, this.regular_table, t, m5), this.model._column_settings_selected_column = m5;
    }), this._initialized = true;
  }
}
function le4(e2) {
  return typeof e2 == "number" && Number.isFinite(e2) && e2 > 0 ? e2 : void 0;
}
function io(e2) {
  let t = "";
  for (let [o2, n] of Object.entries(e2)) {
    let r3 = le4(n.font_size);
    (n.font_family !== void 0 || r3 !== void 0) && (t += `${o2} ${n.font_family ?? ""} ${r3 ?? ""}`);
  }
  return t;
}
function Ke3() {
  let e2 = this._row_height ?? $5(this, "--psp-datagrid--row--height", 23), t = this._font_size ?? $5(this, "font-size", 12);
  this.regular_table.style.setProperty("--psp-datagrid--wrap-lines", String(Me4(e2, t)));
}
function Le3(e2, t, o2) {
  o2 ? e2.style.setProperty(t, o2, "important") : e2.style.removeProperty(t);
}
function pn(e2, t) {
  let { schema: o2 } = L3(), n = [this._font_family, this._font_size], r3 = this._row_height, s = io(this._columns_config), i7 = io(t);
  this._font_family = typeof e2.font_family == "string" && e2.font_family !== "inherit" ? e2.font_family : void 0, this._font_size = le4(e2.font_size), this._word_wrap = e2.word_wrap === true, this._column_menus = e2.column_menus === true;
  let l2 = this._command_column;
  this._command_column = Zt(e2.command_column), l2 !== this._command_column && this.model && (this.regular_table.resetAutoSize(), this.model._projected.clear(), this.model._command_blocks = void 0), this._command_cells = e2.command_cells !== false, this._bold = e2.bold === true, this._italic = e2.italic === true, this._align = o2.ALIGNS.includes(e2.align) ? e2.align : void 0, this._row_height = le4(e2.row_height), this._zebra_rows = Math.max(0, Math.floor(le4(e2.zebra_rows) ?? 0)), this._zebra_color = this._zebra_rows >= 1 && typeof e2.zebra_color == "string" ? e2.zebra_color : void 0;
  let c2 = this.regular_table;
  Le3(c2, "font-family", this._font_family ? o2.css_font_family(this._font_family) : void 0), Le3(c2, "font-size", this._font_size ? `${this._font_size}px` : void 0), Le3(c2, "font-weight", this._bold ? "bold" : void 0), Le3(c2, "font-style", this._italic ? "italic" : void 0), this._row_height ? c2.style.setProperty("--psp-datagrid--row--height", `${this._row_height}px`) : c2.style.removeProperty("--psp-datagrid--row--height"), this._zebra_color ? c2.style.setProperty("--psp-datagrid--zebra--color", this._zebra_color) : c2.style.removeProperty("--psp-datagrid--zebra--color"), this.model && (this.model._row_height = this._row_height, this.model._word_wrap = this._word_wrap, this.model._column_menus = this._column_menus, this.model._command_column = this._command_column, this.model._command_cells = this._command_cells, this.model._align = this._align), Ke3.call(this);
  let p2 = n[0] !== this._font_family || n[1] !== this._font_size || s !== i7;
  return r3 !== void 0 && this._row_height === void 0 || p2 && this._row_height === void 0;
}
function lo(e2, t) {
  e2 = JSON.parse(JSON.stringify(e2)), t = JSON.parse(JSON.stringify(t));
  let o2 = pn.call(this, e2, t);
  this._column_overrides.clear();
  for (let [s, i7] of Object.entries(t)) {
    let l2 = i7.column_size_override;
    l2 !== void 0 && (typeof l2 == "number" && Number.isFinite(l2) && l2 > 0 && this._column_overrides.set(s, l2), delete i7.column_size_override);
  }
  this._columns_config = structuredClone(t);
  let n = L3(), r3 = {};
  for (let [s, i7] of Object.entries(t)) r3[s] = n.column_style.resolve_column_style(i7);
  "edit_mode" in e2 ? re3.indexOf(e2.edit_mode) !== -1 ? se4.call(this, e2.edit_mode, false) : console.error("Unknown edit mode " + e2.edit_mode) : se4.call(this, "READ_ONLY", false), "scroll_lock" in e2 ? ve4.call(this, e2.scroll_lock) : ve4.call(this, false), o2 && this.regular_table.resetAutoSize({ auto: false, indices: false, override: false, row_height: true }), n.format.free_formatters(this.regular_table[D4] ?? {}), this.regular_table[D4] = r3;
}
function ao() {
  if (this.regular_table) {
    let e2 = { scroll_lock: !!this._is_scroll_lock, edit_mode: this._edit_mode, column_menus: this._column_menus ? true : void 0, command_column: this._command_column === "left" ? void 0 : this._command_column, font_family: this._font_family, font_size: this._font_size, word_wrap: this._word_wrap || void 0, bold: this._bold || void 0, italic: this._italic || void 0, align: this._align, row_height: this._row_height, zebra_rows: this._zebra_rows >= 1 ? this._zebra_rows : void 0, zebra_color: this._zebra_rows >= 1 ? this._zebra_color : void 0 };
    return JSON.parse(JSON.stringify(e2));
  }
  return {};
}
async function co(e2, t) {
  let o2 = this.model, n = this.shadowRoot?.elementFromPoint(e2, t)?.closest("td, th");
  if (!o2 || !n || !this.regular_table.contains(n)) return;
  let r3 = this.regular_table.getMeta(n), s = (i7) => i7 >= o2._column_paths.length;
  if (r3?.type === "body") {
    let i7 = s(r3.x) ? { y: r3.y } : { y: r3.y, x: r3.x };
    return { frame: Je2(o2, r3, i7), ref: i7 };
  } else if (r3?.type === "row_header") {
    let i7 = { y: r3.y };
    return { frame: Je2(o2, r3, i7), ref: i7 };
  } else if (r3?.type === "column_header" && !s(r3.x)) {
    let i7 = { x: r3.x };
    return { frame: Je2(o2, r3, i7), ref: i7 };
  }
}
function Je2(e2, t, o2) {
  let n = o2.x ?? 0, r3 = e2._column_paths[n], s = {};
  if (o2.y !== void 0) {
    let i7 = e2._ids[o2.y - t.y0];
    s.__ID__ = [i7], e2._config.group_by.length > 0 && (s.__ROW_PATH__ = [i7]), o2.x !== void 0 && r3 !== void 0 && (s[r3] = [t.user]);
  }
  return { start_row: o2.y ?? 0, start_col: n, paths: r3 === void 0 ? [] : [r3], column_paths: e2._column_path_area.map((i7) => [i7[n] ?? null]), data: s };
}
async function po(e2) {
  if (this.parentElement && await this.activate(e2), !this.isConnected || this.offsetParent == null || !this.model) return;
  let t = this.regular_table.draw({ invalid_columns: true });
  this._reset_scroll_top && (this.regular_table.scrollTop = 0, this._reset_scroll_top = false), this._reset_scroll_left && (this.regular_table.scrollLeft = 0, this._reset_scroll_left = false), this._reset_select && (this.regular_table.dispatchEvent(new CustomEvent("psp-deselect-all", { bubbles: false })), this._reset_select = false), this._reset_column_size && (this.regular_table.resetAutoSize(), this.model._projected.clear(), this._reset_column_size = false), await t, this._toolbar?.classList.toggle("aggregated", this.model._config.group_by.length > 0 || this.model._config.split_by.length > 0);
}
function Xe3(e2, t, o2, n, r3, s, i7) {
  let { schema: l2, theme_style: c2 } = L3();
  if (i7 === "group_by" || i7 === "split_by") return { fields: l2.format_fields(e2) };
  let p2 = s == null ? { font_family: this._font_family, font_size: this._font_size, bold: this._bold, italic: this._italic, align: this._align, word_wrap: this._word_wrap } : { font_family: typeof s.font_family == "string" ? s.font_family : void 0, font_size: le4(s.font_size), bold: s.bold === true, italic: s.italic === true, align: l2.ALIGNS.includes(s.align) ? s.align : void 0, word_wrap: s.word_wrap === true }, a = [], m5 = { kind: "Group", key: "column", fields: [] };
  a.push(m5), (r3?.split_by?.length ?? 0) === 0 && m5.fields.push({ kind: "Number", key: "column_size_override", default: 0, min: 1 });
  let d3 = r3?.group_by ?? [], g2 = (r3?.group_rollup_mode ?? "rollup") === "rollup";
  d3.length > 0 && g2 && m5.fields.push({ kind: "AggregateDepth" }), a.push({ kind: "Group", key: "font", fields: [{ kind: "Font", key: "font_family", default: p2.font_family ?? "inherit", size: { key: "font_size", default: p2.font_size ?? $5(this, "font-size", 12), min: 4, max: 96, step: 1 }, bold: { key: "bold", default: p2.bold }, italic: { key: "italic", default: p2.italic } }, { kind: "Alignment", key: "align", default: p2.align ?? (e2 === "integer" || e2 === "float" ? "right" : "left") }, { kind: "Bool", key: "word_wrap", default: p2.word_wrap }] });
  let u = l2.color_group(e2, n, () => this.model ?? c2.readThemeStyle(this.regular_table));
  return u !== void 0 && a.push(u), a.push(...l2.format_fields(e2)), e2 === "string" && a.push({ kind: "Bool", key: "link", default: false }), { fields: a };
}
var mo = 'regular-table{--psp-datagrid--hover--border-color:var(--psp-inactive--color,#c5c9d080);margin:12px 0 0 12px;padding:0;font-family:inherit;& div[tabindex]{outline:none}&>div{position:absolute;inset:0;overflow:hidden}& th{text-align:center}& thead tr:not(.rt-autosize) th{max-width:0;overflow:hidden}& thead tr:last-child .rt-float,& tbody .rt-float,& thead .rt-integer,& tbody .rt-integer{text-align:right}& tbody th{text-align:left}& span.rt-tree-container{align-items:center;height:100%;display:flex}& thead .rt-string,& tbody .rt-string,& thead .rt-date,& tbody .rt-date,& thead .rt-datetime,& tbody .rt-datetime{text-align:left}& thead tr:last-child th{border-bottom:1px solid #8b868045}& tbody tr:first-child td,& tbody tr:first-child th{border-top:1px solid #0000!important}& th{position:relative}& tr th span.rt-tree-group{border-left:1px solid #eee;height:100%;margin-left:5px;margin-right:15px}& td,& th{white-space:nowrap;height:var(--psp-datagrid--row--height,19px);padding:0 5px}& table *{box-sizing:border-box}& table{color:#666;outline:none;position:absolute}& span.rt-row-header-icon{color:#aaa;font-family:var(--psp-button--font-family);padding-right:4px}& span.rt-column-header-icon{width:10px;font-size:10px;font-family:var(--psp-button--font-family);padding-left:3px;display:inline-block}& span.rt-row-header-icon:hover{color:#1a7da1;text-shadow:0 0 3px #1a7da1}& .rt-selected td{background-color:#eee}& .rt-cell-clip{text-overflow:ellipsis;overflow:hidden}& td span.rt-group-name,& th span.rt-group-name{flex:1;height:100%;margin-right:-5px;padding-left:8px;padding-right:5px}& th span.rt-group-name{text-align:left}& td th span.rt-group-leaf,& th span.rt-group-leaf{height:100%;margin-left:16px}& .rt-column-resize{cursor:col-resize;width:10px;height:100%;position:absolute;top:0;right:0}& a{color:var(--psp-datagrid--pos-cell--color)}& a:visited{color:var(--psp-active--color)}& td.psp-null:after,& th.psp-null:after{content:var(--psp-label--null--content,"-");color:var(--psp-label--null--color,inherit);font-size:var(--psp-label--null--font-size,inherit)}}regular-table{--psp-mh-color:var(--psp-inactive--border-color,#8b868045);--psp-mh-gap:8px}regular-table thead th{box-shadow:var(--psp-miter-top,0 0 0 0 transparent), var(--psp-miter-right,0 0 0 0 transparent), var(--psp-miter-bottom,0 0 0 0 transparent), var(--psp-miter-left,0 0 0 0 transparent)}.psp-b-r{--psp-miter-right:1px 0px 0px 0px var(--psp-mh-color)}.psp-b-r-mt{--psp-miter-right:calc(var(--psp-mh-gap) / 2 + 1px) calc(var(--psp-mh-gap) / 2) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-r-mb{--psp-miter-right:calc(var(--psp-mh-gap) / 2 + 1px) calc(var(--psp-mh-gap) / -2) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-r-mtb{--psp-miter-right:calc(var(--psp-mh-gap) + 1px) 0px 0px calc(-1 * var(--psp-mh-gap)) var(--psp-mh-color)}.psp-b-l{--psp-miter-left:-1px 0px 0px 0px var(--psp-mh-color)}.psp-b-l-mt{--psp-miter-left:calc(var(--psp-mh-gap) / -2 - 1px) calc(var(--psp-mh-gap) / 2) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-l-mb{--psp-miter-left:calc(var(--psp-mh-gap) / -2 - 1px) calc(var(--psp-mh-gap) / -2) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-l-mtb{--psp-miter-left:calc(-1 * var(--psp-mh-gap) - 1px) 0px 0px calc(-1 * var(--psp-mh-gap)) var(--psp-mh-color)}.psp-b-b{--psp-miter-bottom:0px 1px 0px 0px var(--psp-mh-color)}.psp-b-b-ml{--psp-miter-bottom:calc(var(--psp-mh-gap) / 2) calc(var(--psp-mh-gap) / 2 + 1px) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-b-mr{--psp-miter-bottom:calc(var(--psp-mh-gap) / -2) calc(var(--psp-mh-gap) / 2 + 1px) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-b-mlr{--psp-miter-bottom:0px calc(var(--psp-mh-gap) + 1px) 0px calc(-1 * var(--psp-mh-gap)) var(--psp-mh-color)}.psp-b-t{--psp-miter-top:0px -1px 0px 0px var(--psp-mh-color)}.psp-b-t-ml{--psp-miter-top:calc(var(--psp-mh-gap) / 2) calc(var(--psp-mh-gap) / -2 - 1px) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-t-mr{--psp-miter-top:calc(var(--psp-mh-gap) / -2) calc(var(--psp-mh-gap) / -2 - 1px) 0px calc(var(--psp-mh-gap) / -2) var(--psp-mh-color)}.psp-b-t-mlr{--psp-miter-top:0px calc(-1 * var(--psp-mh-gap) - 1px) 0px calc(-1 * var(--psp-mh-gap)) var(--psp-mh-color)}regular-table{& tbody{& tr:hover th.psp-tree-leaf:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover th.psp-tree-label:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover th.psp-command-header-leaf:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover td:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover:after{box-shadow:0px 1px 0px var(--psp-datagrid--hover--border-color,#c5c9d080);border-color:var(--psp-datagrid--hover--border-color,#c5c9d080)!important;&.psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--color), inset 1px 0px 0px var(--psp--color), 0px 1px 0px var(--psp-datagrid--hover--border-color,#c5c9d080), 5px 0px 0px var(--psp-box-shadow--color)}}& tr:last-child:hover td:not(.psp-select-region):not(.psp-select-region-inactive).psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--color), inset 1px 0px 0px var(--psp--color), inset 0px -1px 0px var(--psp--color), 0px 1px 0px var(--psp-datagrid--hover--border-color,#c5c9d080), 5px 0px 0px var(--psp-box-shadow--color)}& tr:hover+tr th.psp-tree-leaf:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover+tr th.psp-tree-label:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover+tr th.psp-command-header-leaf:not(.psp-select-region):not(.psp-select-region-inactive),& tr:hover+tr td:not(.psp-select-region):not(.psp-select-region-inactive){border-top-color:#0000}& tr{& th:first-child:not(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)),& th:is(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)):first-child+th:not(.psp-tree-spacer),& th:is(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)):first-child~th.psp-tree-spacer+th:not(.psp-tree-spacer),& td:first-child{border-left-width:1px;border-left-color:#0000}& th:last-child,& td:last-child{border-right-width:0;border-right-color:#0000}}& tr:hover{color:inherit;& th:first-child:not(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)),& th:is(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)):first-child+th:not(.psp-tree-spacer),& th:is(.psp-tree-spacer,.psp-command-header:not(.psp-command-header-leaf)):first-child~th.psp-tree-spacer+th:not(.psp-tree-spacer),& td:first-child{border-left-color:var(--psp-datagrid--hover--border-color,#c5c9d080)!important}& th:last-child,& td:last-child{border-right-color:var(--psp-datagrid--hover--border-color,#c5c9d080)!important}}}}perspective-viewer-datagrid:not(.sub-cell-scroll-disabled) regular-table table,:host(:not(.sub-cell-scroll-disabled)) regular-table table{& tbody td,& thead th:not(.rt-group-corner){transform:translate(var(--regular-table--transform-x,0px))}& tbody{transform:translate(0, var(--regular-table--transform-y,0px))}& tbody tr:first-child{& td,& th,&:after{clip-path:polygon(0 var(--regular-table--clip-y,0), 0 200%, 200% 200%, 200% var(--regular-table--clip-y,0))}}& tbody tr td:first-of-type{clip-path:polygon(var(--regular-table--clip-x,0) 0, var(--regular-table--clip-x,0) 200%, 200% 200%, 200% 0)}& tbody tr:first-child td:first-of-type{clip-path:polygon(var(--regular-table--clip-x,0) var(--regular-table--clip-y,0), var(--regular-table--clip-x,0) 200%, 200% 200%, 200% var(--regular-table--clip-y,0))}& thead tr:last-child:after,& tbody tr:not(:first-child):after{transform:translate(var(--regular-table--transform-x,0px))}& tbody tr:hover:first-child:after{clip-path:polygon(0 var(--regular-table--clip-y,0), 0 200%, 200% 200%, 200% var(--regular-table--clip-y,0))}& thead tr th.rt-group-corner+th:not(.rt-group-corner){clip-path:polygon(var(--regular-table--clip-x,0) 0, var(--regular-table--clip-x,0) 200%, 200% 200%, 200% 0)}}regular-table{outline:none;&::-webkit-scrollbar,&::-webkit-scrollbar-corner{background-color:#0000;width:12px;height:12px}&::-webkit-scrollbar-thumb{background-clip:content-box;background:var(--psp--color);border:5.5px solid var(--psp--background-color);min-width:10%;max-width:50%;min-height:10%;max-height:50%}}perspective-viewer,:host{& .psp-menu-enabled{padding:0 6px;font-size:8px}& .psp-menu-enabled:hover,& tr:not(.rt-autosize) th.psp-menu-open{color:var(--psp--background-color);background-color:var(--psp--color);border-bottom-color:var(--psp--color);box-shadow:5px 0px 0px var(--psp-box-shadow--color);cursor:pointer}& tr:not([id]),& tr#psp-column-titles{& th.psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--color), inset 1px 0px 0px var(--psp--color), inset 0px 1px 0px var(--psp--color), 10px 5px 0px -5px var(--psp-box-shadow--color);border-radius:3px 3px 0 0}}& tr:not(.rt-autosize) th.psp-menu-open{&:before{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:10px;height:8px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--column-settings--mask-image);mask-image:var(--psp-icon--column-settings--mask-image);background-color:var(--psp--background-color);margin-right:4px;display:inline-block}}& td.psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--color), inset 1px 0px 0px var(--psp--color), 5px 0px 0px var(--psp-box-shadow--color)}& tr:first-child td.psp-menu-open{border-top-color:var(--psp--color)!important}& tr:last-child td.psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--color), inset 1px 0px 0px var(--psp--color), inset 0px -1px 0px var(--psp--color), 5px 0px 0px var(--psp-box-shadow--color)}& regular-table table tbody td,& regular-table table tbody th,& regular-table table thead th{line-height:min(1.2em, calc(var(--psp-datagrid--row--height,23px) - 5px));overflow:hidden}& regular-table table tbody td{padding:2px 5px}}regular-table table thead tr:last-child th{border-bottom-width:1px;border-bottom-color:var(--psp-inactive--border-color,#8b868045)}.psp-sort-enabled:hover{cursor:pointer}regular-table.flat-group-rollup-mode.vertical-row-headers th.psp-tree-label:not(:last-of-type){writing-mode:vertical-lr}.psp-select-region-inactive,:hover .psp-select-region-inactive,:hover th.psp-tree-leaf.psp-select-region-inactive,:hover th.psp-tree-label.psp-select-region-inactive{background-color:var(--psp-inactive--color)!important;color:var(--psp--background-color)!important;border-color:var(--psp--background-color)!important}.psp-error{color:red}td:focus{outline:1px dotted #666}.psp-header-border:last-child{border-right-width:0}.psp-header-sort-desc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-desc--mask-image);mask-image:var(--psp-icon--sort-desc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-asc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-asc--mask-image);mask-image:var(--psp-icon--sort-asc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-col-desc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-col-desc--mask-image);mask-image:var(--psp-icon--sort-col-desc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-col-asc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-col-asc--mask-image);mask-image:var(--psp-icon--sort-col-asc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-abs-desc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-abs-desc--mask-image);mask-image:var(--psp-icon--sort-abs-desc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-abs-asc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-abs-asc--mask-image);mask-image:var(--psp-icon--sort-abs-asc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-abs-col-desc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-abs-col-desc--mask-image);mask-image:var(--psp-icon--sort-abs-col-desc--mask-image);margin-left:4px;display:inline-block}.psp-header-sort-abs-col-asc:after{background-repeat:no-repeat;background-color:var(--psp--color);content:"";width:14px;height:11px;-webkit-mask-size:cover;mask-size:cover;-webkit-mask-image:var(--psp-icon--sort-abs-col-asc--mask-image);mask-image:var(--psp-icon--sort-abs-col-asc--mask-image);margin-left:4px;display:inline-block}:host(.shift-active) :is(.psp-header-sort-asc,.psp-header-sort-desc,.psp-header-sort-col-asc,.psp-header-sort-col-desc):after{background-color:var(--shift-active--color,var(--psp-datagrid--pos-cell--color,#1078d1))}:host(.shift-active) :is(.psp-tree-label-expand,.psp-tree-label-collapse):before{color:var(--shift-active--color,var(--psp-datagrid--pos-cell--color,#1078d1))}tbody th:last-of-type{border-right:1px solid var(--psp-inactive--border-color,#8b868045);text-overflow:ellipsis;overflow:hidden}tbody th.psp-tree-spacer{background-image:linear-gradient(to right, transparent 9px, var(--psp-inactive--border-color,#eee) 10px, transparent 11px);pointer-events:none;background-repeat:no-repeat;min-width:20px;max-width:20px}regular-table:not(.flat-group-rollup-mode){& .psp-tree-label{min-width:0;max-width:0}& .psp-tree-label:before{color:var(--psp--color);font-family:var(--psp-button--font-family,inherit);padding-right:11px}& .psp-tree-label-expand:before{content:var(--psp-label--tree-expand--content,"+")}& .psp-tree-label-collapse:before{content:var(--psp-label--tree-collapse--content,"-")}& .psp-tree-label-expand,& .psp-tree-label-collapse{cursor:pointer}& .psp-tree-label:hover:before{color:var(--psp-active--color);text-shadow:0px 0px 5px var(--psp-active--color)}}.psp-tree-leaf{padding-left:24px}.psp-align-right{text-align:right}.psp-color-mode-bar,.psp-color-mode-label-bar{background-image:var(--psp-label-bar-color);background-repeat:no-repeat;background-origin:padding-box;background-size:var(--psp-bar-size,0%) 80%;background-position-x:var(--psp-bar-anchor,0%);background-position-y:50%;padding:0 2px}.psp-color-mode-label-bar{isolation:isolate;position:relative}.psp-color-mode-label-bar:before{color:#0000;content:attr(data-psp-label);white-space:nowrap;height:0;padding:0 5px;display:block}.psp-color-mode-label-bar:after{color:var(--psp-label-bar-bg);content:attr(data-psp-label);mix-blend-mode:difference;justify-content:var(--psp-label-justify,flex-end);align-items:var(--psp-label-align,center);padding:0 5px;display:inline-flex;position:absolute;inset:0}.psp-align-left{text-align:left}.psp-positive:not(:focus){color:var(--psp-datagrid--pos-cell--color)}.psp-negative:not(:focus){color:var(--psp-datagrid--neg-cell--color)}:host(.shift-active) .psp-is-width-override .rt-column-resize{border:1px dashed var(--shift-active--color,var(--psp-datagrid--pos-cell--color,#1078d1));border-bottom-width:0;border-left-width:0}.psp-is-width-override .rt-column-resize,.rt-column-resize:hover{border:1px dashed var(--psp--color);border-bottom-width:0;border-left-width:0}.boolean-editable{cursor:pointer}regular-table table tbody td.psp-editable{user-select:text}regular-table table{user-select:none;color:inherit;border-collapse:separate;font-size:1em;& th{font-weight:400}& td,& th{border-color:var(--psp-inactive--border-color,#8b868045);height:var(--psp-datagrid--row--height,23px)}& .psp-header-group{text-overflow:ellipsis}& th.psp-header-leaf{border-bottom-width:0;& span{height:var(--psp-datagrid--row--height,23px);min-height:var(--psp-datagrid--row--height,23px)}}& td,& th.psp-tree-label,& th.psp-tree-label,& th.psp-tree-leaf,& th.psp-command-header-leaf,& tbody tr:first-child th{border-style:solid;border-width:1px 0 0}& tbody th.psp-tree-spacer{background-position:0 -10px}& td.psp-select-region,& th.psp-select-region{background-color:var(--psp--color)!important;color:var(--psp--background-color)!important;border-color:var(--psp--background-color)!important}}regular-table tbody tr:hover td.psp-select-region:not(.psp-select-region-inactive),regular-table tbody tr:hover+tr td.psp-select-region:not(.psp-select-region-inactive){border-color:var(--psp--background-color)!important}regular-table tbody tr:hover{& td.psp-select-region.psp-menu-open{&:not(.psp-select-region-inactive){box-shadow:inset -1px 0px 0px var(--psp--background-color), inset 1px 0px 0px var(--psp--background-color), 5px 0px 0px var(--psp-box-shadow--color)}}}:host([settings]) td.psp-select-region.psp-menu-open{box-shadow:inset -1px 0px 0px var(--psp--background-color), inset 1px 0px 0px var(--psp--background-color), 5px 0px 0px var(--psp-box-shadow--color)}:host(.active) regular-table #psp-column-edit-buttons th:not(.rt-group-corner) span:not(.rt-column-resize):before{content:var(--psp-datagrid--column-edit-button--content,var(--psp-missing))}:host(:not([settings])) regular-table #psp-column-edit-buttons:after{content:none}regular-table table thead tr:last-child:after{box-sizing:border-box;width:10000px;height:var(--psp-datagrid--row--height,23px);content:" ";border-bottom:1px solid var(--psp-inactive--border-color);display:block}regular-table table tbody tr:after{box-sizing:border-box;width:10000px;height:var(--psp-datagrid--row--height,23px);content:" ";border-top:1px solid #0000;display:block}regular-table table tbody tr:not(:first-child):after{border-top:1px solid var(--psp-inactive--border-color)}regular-table table tbody td .psp-wrap{-webkit-line-clamp:var(--psp-datagrid--wrap-lines,1);max-height:calc(var(--psp-datagrid--row--height,23px) - 5px);white-space:normal;overflow-wrap:break-word;-webkit-box-orient:vertical;line-height:1.2;display:-webkit-box;overflow:hidden}regular-table table tbody tr.psp-zebra td,regular-table table tbody tr.psp-zebra th:not(.psp-tree-spacer),regular-table table tbody tr.psp-zebra:after{background-color:var(--psp-datagrid--zebra--color,color-mix(in srgb, var(--psp--color,#000) 6%, transparent))}regular-table table tbody tr:hover:not(:first-child):after,regular-table table tbody tr:hover+tr:after{border-top:1px solid var(--psp-datagrid--hover--border-color)}regular-table .psp-command-cell{align-items:stretch;gap:4px;min-width:0;height:100%;display:flex}regular-table td .psp-command-cell{justify-content:space-between}regular-table .psp-command-cell>.psp-command-value{text-overflow:ellipsis;flex:auto;min-width:0;overflow:hidden}regular-table .psp-command-button{box-sizing:border-box;border:1px solid var(--psp-inactive--border-color,#ababab);background:var(--psp--background-color,transparent);min-width:0;color:var(--psp--color,inherit);font:inherit;text-align:start;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;user-select:none;border-radius:3px;flex:auto;margin:0;padding:0 4px;font-size:10px;line-height:1;display:block;overflow:hidden}regular-table .psp-command-button:hover:not(:disabled){border-color:var(--psp--color);color:var(--psp--background-color);background-color:var(--psp--color)}regular-table .psp-command-button:disabled{opacity:.5;cursor:default}regular-table .psp-command-button[data-icon]:before{content:"";vertical-align:top;width:10px;height:10px;-webkit-mask-image:var(--psp-command-button--mask-image);mask-image:var(--psp-command-button--mask-image);background-color:currentColor;margin-right:3px;display:inline-block;-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}regular-table th.psp-command-header{writing-mode:horizontal-tb;padding:0 4px}regular-table th.psp-command-header .psp-command-cell{gap:2px}';
var Te3 = class e extends HTMLElement {
  static _sheet;
  regular_table;
  model;
  _toolbar;
  _edit_button;
  _scroll_lock;
  _is_scroll_lock;
  _edit_mode;
  _font_family;
  _font_size;
  _bold = false;
  _italic = false;
  _word_wrap = false;
  _column_menus = false;
  _command_column = "left";
  _command_cells = true;
  _align;
  _row_height;
  _zebra_rows = 0;
  _zebra_color;
  _column_overrides = /* @__PURE__ */ new Map();
  _initialized;
  _reset_scroll_top;
  _reset_scroll_left;
  _reset_select;
  _reset_column_size;
  _columns_config = {};
  _persist_column_sizes = () => {
    let t = this.model;
    if (!t || t._config.split_by?.length > 0) return;
    let o2 = t._last_window;
    if (ce3(t, this.regular_table, o2?.start_col ?? 0, o2?.end_col ?? 0), t._unpersisted_widths.size === 0) return;
    let n = Oe3(this, t._unpersisted_widths);
    t._unpersisted_widths.clear(), this.parentElement?.restore?.({ columns_config: JSON.parse(JSON.stringify(n)) }, { panel: t._panel });
  };
  _on_column_resize = (t) => {
    t.composedPath().some((n) => n instanceof HTMLElement && n.classList.contains("rt-column-resize")) && document.addEventListener("mouseup", this._persist_column_sizes, { once: true });
  };
  constructor() {
    super(), this.regular_table = document.createElement("regular-table"), this.regular_table.part = "regular-table", this._is_scroll_lock = false, this._edit_mode = "READ_ONLY";
    let t = e;
    t._sheet || (t._sheet = new CSSStyleSheet(), t._sheet.replaceSync(L3().cell_style.css + mo)), this.attachShadow({ mode: "open" }).adoptedStyleSheets.push(t._sheet);
  }
  connectedCallback() {
    this.regular_table.addEventListener("mousedown", this._on_column_resize, { capture: true }), this._toolbar || (this._toolbar = document.createElement("perspective-viewer-datagrid-toolbar")), this.parentElement && this.insertAdjacentElement("afterend", this._toolbar);
  }
  disconnectedCallback() {
    this.regular_table.removeEventListener("mousedown", this._on_column_resize, { capture: true }), document.removeEventListener("mouseup", this._persist_column_sizes), this._toolbar?.parentElement?.removeChild?.(this._toolbar);
  }
  async activate(t) {
    return await so.call(this, t);
  }
  get_static_config() {
    return { name: "Datagrid", category: "Basic", select_mode: "toggle", config_column_names: ["Columns"], group_rollup_modes: ["rollup", "flat", "total"], split_rollup_modes: ["flat", "rollup"], priority: 1, can_render_column_styles: true, renders_text: true };
  }
  plugin_config_schema(t, o2) {
    return qe3.call(this, t, o2);
  }
  column_config_schema(t, o2, n, r3, s, i7, l2) {
    return Xe3.call(this, t, o2, n, r3, s, i7, l2);
  }
  async draw(t) {
    return await po.call(this, t);
  }
  async update(t) {
    if (this.model === void 0) {
      await this.draw(t);
      return;
    }
    if (yt2(this) && (this.regular_table.resetAutoSize(), this.model._projected.clear(), this.model._command_blocks = void 0), this.model._config.split_by?.length > 0) {
      let o2 = await t.dimensions();
      this.model._num_rows = o2.num_view_rows, await this.regular_table.draw();
    } else this.model._num_rows = await t.num_rows(), await this.regular_table.draw();
  }
  async render(t, o2) {
    let [n, r3] = await Promise.all([t.to_columns(o2), t.column_paths(o2)]), s = L3(), i7 = Object.keys(n).filter((u) => !s.column_style.isMetaColumn(u)), l2 = r3[r3.length - 1] ?? [], c2 = o2?.end_row !== void 0 && o2?.end_row !== null && o2?.start_row !== void 0 && o2?.start_row !== null ? o2.end_row - o2.start_row : await t.num_rows(), p2 = this.regular_table[D4], a = i7.map((u, _3) => {
      let v4 = String(l2[_3] ?? "");
      return s.format.format_raw(this.model._schema[v4], p2?.[v4] || {});
    }), m5 = i7.map((u) => n[u]), d3 = a.map((u, _3) => u && u.format_strings(new Float64Array(m5[_3]))), g2 = "";
    for (let u = 0; u < c2; u++) {
      for (let _3 = 0; _3 < i7.length; _3++) {
        let v4 = m5[_3], w5 = a[_3];
        w5 && u < v4.length ? g2 += d3[_3][u] + "	" : w5 ? g2 += w5.format(v4[u]) + "	" : g2 += v4[u] + "	";
      }
      g2 += `
`;
    }
    return g2.trim();
  }
  async resize(t) {
    !this.isConnected || this.offsetParent == null || this._initialized && await this.regular_table.draw();
  }
  async presize(t, o2) {
    if (!this.isConnected || this.offsetParent == null || !this._initialized) return;
    let n = this.getBoundingClientRect();
    return await this.regular_table.predraw(Math.max(0, this.regular_table.clientWidth + (t - n.width)), Math.max(0, this.regular_table.clientHeight + (o2 - n.height)));
  }
  async clear() {
    this.regular_table.resetAutoSize(), this.regular_table.clear();
  }
  save() {
    return ao.call(this);
  }
  restore(t, o2) {
    return lo.call(this, t, o2 ?? {});
  }
  async deselect() {
    let t = this.model;
    t?._selection_state && (t._selection_state.selected_areas = [], t._selection_state.old_selected_areas = [], t._selection_state.potential_selection = void 0, t._selection_state.CURRENT_MOUSEDOWN_COORDINATES = {}, t._selection_state.dirty = true, t._tree_selection_id = void 0, this._initialized && await this.regular_table.draw({ preserve_width: true }));
  }
  async hit_test(t, o2) {
    return await co.call(this, t, o2);
  }
  restyle() {
    !this.model || !this.isConnected || (Object.assign(this.model, L3().theme_style.readThemeStyle(this.regular_table)), Ke3.call(this));
  }
  delete() {
    L3().format.free_formatters(this.regular_table[D4] ?? {}), this.disconnectedCallback(), this._toolbar = void 0, this.regular_table.table_model && this.regular_table.resetAutoSize(), this.regular_table.clear();
  }
};
var uo = ':host{height:100%;display:block;position:relative}:host #container{flex-direction:column;justify-content:stretch;align-items:stretch;display:flex;position:absolute;inset:0}:host #toolbar{align-items:stretch;height:100%;display:flex}:host #toolbar .hover-target{cursor:pointer;align-items:center;margin:0;display:inline-flex;&:hover{box-shadow:-4px 0 0 var(--psp--color), 4px 0 0 var(--psp--color);background-color:var(--psp--color)}}:host #slot-container{flex:1;position:relative}#scroll_lock.lock-scroll:before{-webkit-mask-image:var(--psp-toolbar-scroll-lock-active--content);mask-image:var(--psp-toolbar-scroll-lock-active--content)}#scroll_lock:before{-webkit-mask-image:var(--psp-toolbar-scroll-lock--content);mask-image:var(--psp-toolbar-scroll-lock--content)}#select_mode:before{content:"highlight_alt"}#edit_mode:before{-webkit-mask-image:"";mask-image:""}#edit_mode[data-edit-mode=READ_ONLY]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-read-only--content);mask-image:var(--psp-toolbar-edit-mode-read-only--content)}#edit_mode[data-edit-mode=EDIT]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-edit--content);mask-image:var(--psp-toolbar-edit-mode-edit--content)}:host(.aggregated) #toolbar #edit_mode[data-edit-mode=EDIT]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-read-only--content);mask-image:var(--psp-toolbar-edit-mode-read-only--content)}#edit_mode[data-edit-mode=SELECT_ROW]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-select-row--content);mask-image:var(--psp-toolbar-edit-mode-select-row--content)}#edit_mode[data-edit-mode=SELECT_COLUMN]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-select-column--content);mask-image:var(--psp-toolbar-edit-mode-select-column--content)}#edit_mode[data-edit-mode=SELECT_REGION]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-select-region--content);mask-image:var(--psp-toolbar-edit-mode-select-region--content)}#edit_mode[data-edit-mode=SELECT_ROW_TREE]:before{-webkit-mask-image:var(--psp-toolbar-edit-mode-select-row-tree--content);mask-image:var(--psp-toolbar-edit-mode-select-row-tree--content)}#edit_mode[data-edit-mode=READ_ONLY] span:before{content:var(--psp-label--edit-mode-read-only--content,"Read Only")}#edit_mode[data-edit-mode=EDIT] span:before{content:var(--psp-label--edit-mode-edit--content,"Editable")}#edit_mode[data-edit-mode=SELECT_ROW] span:before{content:var(--psp-label--edit-mode-select-row--content,"Row Select")}#edit_mode[data-edit-mode=SELECT_COLUMN] span:before{content:var(--psp-label--edit-mode-select-column--content,"Column Select")}#edit_mode[data-edit-mode=SELECT_REGION] span:before{content:var(--psp-label--edit-mode-select-region--content,"Region Select")}#edit_mode[data-edit-mode=SELECT_ROW_TREE] span:before{content:var(--psp-label--edit-mode-select-row-tree--content,"Tree Select")}#scroll_lock span:before{content:var(--psp-label--scroll-lock-toggle--content,"Free Scroll")}#scroll_lock.lock-scroll span:before{content:var(--psp-label--scroll-lock-alt-toggle--content,"Align Scroll")}.button:before{content:"";background-color:var(--psp--color);width:21px;height:21px;-webkit-mask-size:cover;mask-size:cover}.button.editable:before,.button.lock-scroll:before{color:inherit}.button{user-select:none;box-sizing:border-box;font-size:var(--label--font-size,.75em);white-space:nowrap;border:1px solid #0000;border-radius:3px;justify-content:center;align-items:center;width:33px;height:22px;padding:0 5px;display:inline-flex}.button>span{margin:0;padding:0;display:none}.hover-target:focus-within .button,.hover-target:hover .button{background-color:var(--psp--color);color:var(--psp--background-color);opacity:1;cursor:pointer;align-items:center;display:flex;position:relative}.hover-target:focus-within .button:before,.hover-target:hover .button:before{background-color:var(--psp--background-color)}.hover-target:focus-within .button>span,.hover-target:hover .button>span{white-space:pre-wrap;background-color:var(--psp--color);text-align:center;border-radius:0 0 3px 3px;width:31px;height:auto;margin:0;padding:5px;font-size:9px;line-height:1;display:block;position:absolute;top:calc(100% + 3px);left:50%;translate:-50%}';
var _o = new CSSStyleSheet();
_o.replaceSync(uo);
var Re3 = class extends HTMLElement {
  _initialized = false;
  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;
    let t = this.previousElementSibling?.getAttribute("slot");
    this.setAttribute("slot", t ? `statusbar-extra-${t}` : "statusbar-extra"), this.attachShadow({ mode: "open" }), this.shadowRoot.adoptedStyleSheets.push(_o), this.shadowRoot.innerHTML = `
            <div id="toolbar">
                <span class="hover-target">
                    <span id="edit_mode" class="button" data-edit-mode="READ_ONLY">
                        <span></span>
                    </span>
                </span>
            </div>
        `;
    let o2 = this.parentElement, n = this.previousElementSibling, r3 = n?.tagName === "PERSPECTIVE-VIEWER-DATAGRID" ? n : o2.getPlugin("Datagrid");
    r3._edit_button = this.shadowRoot.querySelector("#edit_mode"), r3._edit_button.dataset.editMode = r3._edit_mode ?? "READ_ONLY", r3._edit_button.addEventListener("click", () => {
      se4.call(r3), r3.regular_table.draw();
    });
  }
};
async function un() {
  if (customElements.get("perspective-viewer-datagrid")) {
    console.warn('Custom element "perspective-viewer-datagrid" is already registered; skipping duplicate registration (Perspective was loaded more than once on this page).');
    return;
  }
  customElements.define("perspective-viewer-datagrid-toolbar", Re3), customElements.define("perspective-viewer-datagrid", Te3), await customElements.whenDefined("perspective-viewer"), customElements.get("perspective-viewer").registerPlugin("perspective-viewer-datagrid");
}
un();

// ../../packages/viewer-charts/dist/esm/perspective-viewer-charts.js
var T4 = "Series Charts";
var U5 = "Cartesian Charts";
var H3 = "Hierarchical Charts";
var ne4 = "Financial Charts";
var Y5 = "Map Charts";
var We4 = ["X Axis"];
var P5 = ["Y Axis"];
var x4 = "select";
var y4 = "toggle";
var b3 = [
  "legend_mode",
  "legend_size_mode",
  "legend_width_px",
  "legend_height_px",
  "legend_anchor",
  "legend_x",
  "legend_y",
  "legend_opacity"
];
var _2 = [
  "tooltip_max_column_px",
  "tooltip_opacity",
  "tooltip_commands"
];
var E4 = [
  "auto_alt_y_axis",
  "facet_mode",
  "series_zoom_mode",
  "include_zero",
  "domain_mode",
  "line_width_px",
  "point_size_px",
  "band_inner_frac",
  "bar_inner_pad",
  "group_pad",
  ...b3,
  ..._2
];
var F6 = { facet_mode: "overlay" };
var X3 = [
  "grid",
  "overlay"
];
var ce4 = [
  ...X3,
  "last_group_by_grid",
  "last_group_by_overlay"
];
var V4 = {
  ...F6,
  include_zero: true
};
var re4 = [
  "facet_mode",
  "facet_zoom_mode",
  "domain_mode",
  "line_width_px",
  "point_size_px",
  ...b3,
  ..._2
];
var le5 = [
  "facet_mode",
  "series_zoom_mode",
  "domain_mode",
  "band_inner_frac",
  "bar_inner_pad",
  "wick_width_px",
  "ohlc_line_width_px",
  ..._2
];
var oe4 = [
  ...b3,
  ..._2
];
var Ue4 = [
  "facet_zoom_mode",
  ...b3,
  ..._2
];
var j5 = [
  "facet_mode",
  "facet_zoom_mode",
  "domain_mode",
  "map_tile_provider",
  "map_tile_alpha",
  "numeric_axes",
  ...b3,
  ..._2
];
var He4 = [
  ...j5,
  "point_size_px"
];
var Ye3 = [
  ...j5,
  "line_width_px"
];
var Ve4 = [
  ...j5,
  "gradient_color_mode",
  "gradient_radius_px",
  "gradient_intensity",
  "gradient_heat_max"
];
var Ge4 = [
  "facet_mode",
  "facet_zoom_mode",
  "domain_mode",
  "gradient_color_mode",
  "gradient_radius_px",
  "gradient_intensity",
  "gradient_heat_max",
  ...b3,
  ..._2
];
function m4(r3, e2, t, i7, n, l2, o2, a) {
  return {
    name: r3,
    tag: e2,
    category: t,
    selectMode: i7,
    initial: { count: n, names: l2 },
    max_cells: a?.max_cells ?? 1e7,
    max_columns: a?.max_columns ?? 1e4,
    applicable_plugin_fields: o2,
    ...a?.default_chart_type ? { default_chart_type: a.default_chart_type } : {},
    ...a?.plugin_field_defaults ? { plugin_field_defaults: a.plugin_field_defaults } : {},
    ...a?.facet_modes ? { facet_modes: a.facet_modes } : {},
    ...a?.group_by_role ? { group_by_role: a.group_by_role } : {},
    ...a?.split_by_role ? { split_by_role: a.split_by_role } : {},
    ...a?.connects_row_order ? { connects_row_order: a.connects_row_order } : {}
  };
}
var se5 = ["Open", "Close", "High", "Low", "Tooltip"];
var ae4 = ["Size", "Color", "Tooltip"];
var B5 = {
  group_by_role: "X Axis",
  split_by_role: "Series",
  facet_modes: ce4
};
var $e4 = {
  group_by_role: "Y Axis",
  split_by_role: "Series",
  facet_modes: ce4
};
var G5 = {};
var ue4 = { group_by_role: "Hierarchy", split_by_role: "Facets" };
var Xe4 = { group_by_role: "X Axis", split_by_role: "Y Axis" };
var he5 = { group_by_role: "X Axis", split_by_role: "Series" };
var $6 = {};
var je4 = [
  m4("X Bar", "x-bar", T4, x4, 1, We4, E4, {
    ...$e4,
    default_chart_type: "bar",
    plugin_field_defaults: V4
  }),
  m4("Y Bar", "y-bar", T4, x4, 1, P5, E4, {
    ...B5,
    default_chart_type: "bar",
    plugin_field_defaults: V4
  }),
  m4("Y Line", "y-line", T4, x4, 1, P5, E4, {
    ...B5,
    default_chart_type: "line",
    plugin_field_defaults: F6
  }),
  m4("Y Scatter", "y-scatter", T4, x4, 1, P5, E4, {
    ...B5,
    default_chart_type: "scatter",
    plugin_field_defaults: F6
  }),
  m4("Y Area", "y-area", T4, x4, 1, P5, E4, {
    ...B5,
    default_chart_type: "area",
    plugin_field_defaults: V4
  }),
  m4(
    "X/Y Scatter",
    "scatter",
    U5,
    y4,
    2,
    ["X Axis", "Y Axis", "Color", "Size", "Label", "Tooltip"],
    re4,
    { ...G5 }
  ),
  m4(
    "X/Y Line",
    "line",
    U5,
    x4,
    2,
    ["X Axis", "Y Axis", "Tooltip"],
    re4,
    { ...G5, connects_row_order: true }
  ),
  m4(
    "Density",
    "density",
    U5,
    y4,
    2,
    ["X Axis", "Y Axis", "Color", "Tooltip"],
    Ge4,
    { ...G5 }
  ),
  m4("Treemap", "treemap", H3, y4, 1, ae4, oe4, {
    ...ue4,
    plugin_field_defaults: { legend_mode: "sidebar" }
  }),
  m4("Sunburst", "sunburst", H3, y4, 1, ae4, oe4, {
    ...ue4
  }),
  m4("Heatmap", "heatmap", H3, x4, 1, ["Color"], Ue4, {
    ...Xe4,
    plugin_field_defaults: { legend_mode: "sidebar" }
  }),
  m4("Candlestick", "candlestick", ne4, y4, 1, se5, le5, {
    ...he5,
    default_chart_type: "candlestick",
    plugin_field_defaults: F6
  }),
  m4("OHLC", "ohlc", ne4, y4, 1, se5, le5, {
    ...he5,
    default_chart_type: "ohlc",
    plugin_field_defaults: F6
  }),
  m4(
    "Map Scatter",
    "map-scatter",
    Y5,
    y4,
    2,
    ["Longitude", "Latitude", "Color", "Size", "Label", "Tooltip"],
    He4,
    { ...$6 }
  ),
  m4(
    "Map Line",
    "map-line",
    Y5,
    x4,
    2,
    ["Longitude", "Latitude", "Tooltip"],
    Ye3,
    { ...$6, connects_row_order: true }
  ),
  m4(
    "Map Density",
    "map-density",
    Y5,
    y4,
    2,
    ["Longitude", "Latitude", "Color", "Tooltip"],
    Ve4,
    { ...$6 }
  )
];
var q5 = je4;
function L4(r3) {
  let e2 = r3.trim();
  if (e2.startsWith("#")) {
    let i7 = e2.slice(1);
    return i7.length === 3 && (i7 = i7[0] + i7[0] + i7[1] + i7[1] + i7[2] + i7[2]), [
      parseInt(i7.slice(0, 2), 16) / 255,
      parseInt(i7.slice(2, 4), 16) / 255,
      parseInt(i7.slice(4, 6), 16) / 255
    ];
  }
  let t = e2.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  return t ? [+t[1] / 255, +t[2] / 255, +t[3] / 255] : [0.5, 0.5, 0.5];
}
function R4(r3) {
  let e2 = (t) => Math.round(Math.max(0, Math.min(1, t)) * 255).toString(16).padStart(2, "0");
  return `#${e2(r3[0])}${e2(r3[1])}${e2(r3[2])}`;
}
var fe5;
function Z5() {
  return fe5 ??= customElements.get("perspective-viewer").plugin_utils, fe5;
}
var w4 = [
  { offset: 0, color: [3 / 255, 102 / 255, 214 / 255, 1] },
  { offset: 1, color: [255 / 255, 127 / 255, 14 / 255, 1] }
];
function de4(r3) {
  if (!r3)
    return w4.slice();
  let e2 = r3.trim();
  if (!e2)
    return w4.slice();
  let t = e2.indexOf("(");
  if (t < 0 || !/^linear-gradient\s*\(/i.test(e2))
    return w4.slice();
  let i7 = e2.lastIndexOf(")");
  if (i7 <= t)
    return w4.slice();
  let n = e2.substring(t + 1, i7), l2 = [], o2 = 0, a = 0;
  for (let u = 0; u < n.length; u++) {
    let f2 = n[u];
    f2 === "(" ? o2++ : f2 === ")" ? o2-- : f2 === "," && o2 === 0 && (l2.push(n.substring(a, u)), a = u + 1);
  }
  l2.push(n.substring(a));
  let s = [], h3 = 0;
  if (l2.length > 0) {
    let u = l2[0].trim().toLowerCase();
    (u.startsWith("to ") || /^[-\d.]+(deg|rad|grad|turn)/.test(u)) && (h3 = 1);
  }
  for (let u = h3; u < l2.length; u++) {
    let f2 = l2[u].trim();
    if (!f2)
      continue;
    let p2 = f2.match(/\s([\-\d.]+)%\s*$/), A4 = p2 ? f2.substring(0, p2.index).trim() : f2, M4 = p2 ? parseFloat(p2[1]) / 100 : null;
    try {
      let C4 = L4(A4);
      s.push({ color: C4, offset: M4 });
    } catch {
    }
  }
  if (s.length === 0)
    return w4.slice();
  if (s.length === 1) {
    let [u, f2, p2] = s[0].color;
    return [
      { offset: 0, color: [u, f2, p2, 1] },
      { offset: 1, color: [u, f2, p2, 1] }
    ];
  }
  s[0].offset === null && (s[0].offset = 0), s[s.length - 1].offset === null && (s[s.length - 1].offset = 1);
  for (let u = 1; u < s.length - 1; u++) {
    if (s[u].offset !== null)
      continue;
    let f2 = u + 1;
    for (; f2 < s.length && s[f2].offset === null; )
      f2++;
    let p2 = s[u - 1].offset, A4 = s[f2].offset, M4 = f2 - (u - 1);
    for (let C4 = u; C4 < f2; C4++)
      s[C4].offset = p2 + (C4 - (u - 1)) / M4 * (A4 - p2);
    u = f2 - 1;
  }
  let c2 = 0;
  return s.map((u) => {
    let f2 = Math.max(c2, Math.min(1, u.offset));
    return c2 = f2, {
      offset: f2,
      color: [u.color[0], u.color[1], u.color[2], 1]
    };
  });
}
function me4(r3) {
  return Z5().css_gradient(
    r3.map((e2) => ({
      color: R4([
        e2.color[0],
        e2.color[1],
        e2.color[2]
      ]),
      offset: e2.offset
    }))
  );
}
function pe5(r3) {
  return Z5().css_palette(r3.map(R4));
}
function ge6(r3, e2) {
  if (r3.length === 0)
    return [0, 0, 0, 1];
  if (e2 <= r3[0].offset)
    return r3[0].color.slice();
  let t = r3[r3.length - 1];
  if (e2 >= t.offset)
    return t.color.slice();
  let i7 = 0, n = r3.length - 1;
  for (; n - i7 > 1; ) {
    let h3 = i7 + n >> 1;
    r3[h3].offset <= e2 ? i7 = h3 : n = h3;
  }
  let l2 = r3[i7], o2 = r3[n], a = o2.offset - l2.offset, s = a > 0 ? (e2 - l2.offset) / a : 0;
  return [
    l2.color[0] + (o2.color[0] - l2.color[0]) * s,
    l2.color[1] + (o2.color[1] - l2.color[1]) * s,
    l2.color[2] + (o2.color[2] - l2.color[2]) * s,
    l2.color[3] + (o2.color[3] - l2.color[3]) * s
  ];
}
var _e6 = ':host{--psp-charts--tooltip--color:var(--psp--color);--psp-charts--tooltip--background:var(--psp--background-color);--psp-charts--tooltip--border-color:var(--psp-inactive--border-color);width:100%;height:100%;font-family:inherit;display:block;position:relative;overflow:hidden}.webgl-container{position:absolute;inset:6px}.webgl-canvas{width:100%;height:100%;position:absolute;top:0;left:0}.webgl-gridlines,.webgl-chrome{pointer-events:none;width:100%;height:100%;position:absolute;top:0;left:0}.zoom-controls{z-index:2;pointer-events:auto;display:none;position:absolute;top:8px;left:50%;transform:translate(-50%)}.zoom-controls.visible{gap:6px;display:flex}.zoom-reset{background:var(--psp-charts--tooltip--background);color:var(--psp-charts--tooltip--color);border:1px solid var(--psp-charts--tooltip--border-color);font:11px var(--psp-charts--font-family);cursor:pointer;opacity:.7;border-radius:4px;padding:4px 12px;transition:opacity .15s}.zoom-reset:hover{opacity:1}.webgl-tooltip{pointer-events:auto;font:11px var(--psp-charts--font-family);background:var(--psp-charts--tooltip--background);color:var(--psp-charts--tooltip--color);border:1px solid var(--psp-charts--tooltip--border-color);z-index:10;border-radius:3px;padding:3px;line-height:16px;position:absolute;overflow-y:auto}.webgl-tooltip-commands{border-top:1px solid var(--psp-charts--tooltip--border-color);flex-wrap:wrap;gap:4px;margin-top:4px;padding-top:4px;display:flex}.webgl-tooltip .psp-command-button{box-sizing:border-box;border:1px solid var(--psp-charts--tooltip--border-color);min-width:18px;max-width:100%;height:18px;color:inherit;font:inherit;text-align:center;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;background:0 0;border-radius:3px;margin:0;padding:0 6px;line-height:1;display:inline-block;overflow:hidden}.webgl-tooltip .psp-command-button:hover:not(:disabled){border-color:var(--psp--color);color:var(--psp--background-color);background-color:var(--psp--color)}.webgl-tooltip .psp-command-button:disabled{opacity:.5;cursor:default}.webgl-tooltip .psp-command-button[data-icon]:before{content:"";vertical-align:middle;width:12px;height:12px;-webkit-mask-image:var(--psp-command-button--mask-image);mask-image:var(--psp-command-button--mask-image);background-color:currentColor;margin-right:4px;display:inline-block;-webkit-mask-position:50%;mask-position:50%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}';
var xe4 = [
  {
    id: "osm",
    label: "OpenStreetMap",
    template: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: "\xA9 OpenStreetMap contributors",
    tile_size: 256,
    max_zoom: 19
  },
  {
    id: "versatiles-satellite",
    label: "Satellite (VersaTiles)",
    template: "https://tiles.versatiles.org/tiles/satellite/{z}/{x}/{y}",
    attribution: "\xA9 VersaTiles (versatiles.org/sources)",
    tile_size: 256,
    max_zoom: 12
  }
];
var K5 = class {
  constructor(e2, t, i7, n = 256, l2 = 19, o2 = []) {
    this.id = e2;
    this.template = t;
    this.attribution = i7;
    this.tileSize = n;
    this.maxZoom = l2;
    this.subdomains = o2;
  }
  id;
  template;
  attribution;
  tileSize;
  maxZoom;
  subdomains;
  urlFor(e2, t, i7) {
    let n = this.template.replace("{z}", String(e2)).replace("{x}", String(t)).replace("{y}", String(i7));
    if (this.subdomains.length > 0) {
      let l2 = (t + i7) % this.subdomains.length;
      n = n.replace("{s}", this.subdomains[l2]);
    }
    return n;
  }
};
function ye6(r3) {
  if (typeof r3 != "object" || r3 === null)
    throw new TypeError("TileSourceSpec must be an object");
  let e2 = r3, t = (c2) => {
    let d3 = e2[c2];
    if (typeof d3 != "string" || d3.length === 0)
      throw new TypeError(
        `TileSourceSpec.${c2} must be a non-empty string`
      );
    return d3;
  }, i7 = t("id"), n = t("label"), l2 = t("template"), o2 = t("attribution");
  for (let c2 of ["{z}", "{x}", "{y}"])
    if (!l2.includes(c2))
      throw new TypeError(
        `TileSourceSpec.template must contain "${c2}"`
      );
  let a = e2.subdomains ?? [];
  if (!Array.isArray(a) || a.some((c2) => typeof c2 != "string" || c2.length === 0))
    throw new TypeError(
      "TileSourceSpec.subdomains must be an array of non-empty strings"
    );
  let s = Object.freeze([...a]);
  if (l2.includes("{s}") && s.length === 0)
    throw new TypeError(
      'TileSourceSpec.template uses "{s}" but no subdomains were given'
    );
  let h3 = (c2, d3) => {
    let u = e2[c2];
    if (u === void 0)
      return d3;
    if (typeof u != "number" || !Number.isFinite(u) || u <= 0)
      throw new TypeError(
        `TileSourceSpec.${c2} must be a positive number`
      );
    return u;
  };
  return Object.freeze({
    id: i7,
    label: n,
    template: l2,
    subdomains: s,
    attribution: o2,
    tile_size: h3("tile_size", 256),
    max_zoom: h3("max_zoom", 19)
  });
}
function Ke4(r3) {
  let e2 = 2166136261;
  for (let t = 0; t < r3.length; t++)
    e2 ^= r3.charCodeAt(t), e2 = Math.imul(e2, 16777619);
  return (e2 >>> 0).toString(16);
}
var J6 = class {
  _specs = /* @__PURE__ */ new Map();
  constructor(e2) {
    for (let t of e2) {
      let i7 = ye6(t);
      this._specs.set(i7.id, i7);
    }
  }
  /**
   * Add (or replace, by id) a provider. Validates via
   * {@link parseTileSourceSpec} and returns the normalized spec.
   * Replacement is safe for live charts: the cache identity below is
   * content-derived, so a changed template yields a new cache key
   * and the tile layer drops its stale textures on next bind.
   */
  register(e2) {
    let t = ye6(e2);
    return this._specs.set(t.id, t), t;
  }
  /** Every known spec, bundled first, in insertion order. */
  list() {
    return [...this._specs.values()];
  }
  /** The spec registered under `id`, or `undefined` if unknown. */
  specFor(e2) {
    return this._specs.get(e2);
  }
  /**
   * Resolve a `map_tile_provider` id to a concrete `TileSource`.
   * Unknown ids fall back to the first bundled entry so a
   * misconfigured `plugin_config` never produces a blank map — and
   * so a config restored *before* its custom source is registered
   * degrades to the default basemap until the next config forward
   * carries the registered spec.
   */
  sourceFor(e2) {
    let t = this._specs.get(e2) ?? this._specs.values().next().value, i7 = Ke4(
      `${t.template}\0${t.subdomains.join(",")}`
    );
    return new K5(
      `${t.id}@${i7}`,
      t.template,
      t.attribution,
      t.tile_size,
      t.max_zoom,
      t.subdomains
    );
  }
};
var g = new J6(xe4);
function be6(r3) {
  return r3 === "overlay" || r3 === "last_group_by_overlay" ? "overlay" : "grid";
}
var ve5 = {
  facet_mode: "grid",
  shared_x_axis: true,
  shared_y_axis: true,
  coordinated_tooltip: false,
  zoom_mode: "shared",
  facet_padding: 6
};
var Ce4 = {
  auto_alt_y_axis: false,
  facet_mode: "grid",
  facet_zoom_mode: "shared",
  series_zoom_mode: "dynamic",
  include_zero: false,
  domain_mode: "expand",
  line_width_px: 2,
  point_size_px: 8,
  band_inner_frac: 0.5,
  bar_inner_pad: 0.1,
  group_pad: 0,
  wick_width_px: 1,
  ohlc_line_width_px: 1,
  gradient_radius_px: 32,
  gradient_intensity: 0.6,
  gradient_heat_max: 4,
  gradient_color_mode: "mean",
  map_tile_provider: g.list()[0].id,
  map_tile_alpha: 1,
  numeric_axes: true,
  legend_mode: "auto",
  legend_size_mode: "auto",
  legend_width_px: 0,
  legend_height_px: 160,
  legend_anchor: "top-right",
  legend_x: 0,
  legend_y: 0,
  legend_opacity: 0.8,
  tooltip_max_column_px: 160,
  tooltip_opacity: 0.8,
  tooltip_commands: true
};
var we5 = {
  notation: "compact",
  compactDisplay: "short",
  minimumFractionDigits: 0,
  maximumFractionDigits: 1
};
var Ae3 = {
  dateStyle: "medium"
};
var Me5 = {
  dateStyle: "medium"
};
var k5 = class {
  _element = null;
  _emit = null;
  _pointerId = null;
  _onWheel = null;
  _onPointerDown = null;
  _onPointerMove = null;
  _onPointerUp = null;
  _onPointerLeave = null;
  _onClick = null;
  _onDblClick = null;
  attach(e2, t) {
    this.detach(), this._element = e2, this._emit = t, this._onWheel = (i7) => {
      let n = e2.getBoundingClientRect(), l2 = i7.clientX - n.left, o2 = i7.clientY - n.top;
      i7.preventDefault(), t({ type: "wheel", mx: l2, my: o2, deltaY: i7.deltaY });
    }, this._onPointerDown = (i7) => {
      if (i7.button !== 0)
        return;
      let n = e2.getBoundingClientRect(), l2 = i7.clientX - n.left, o2 = i7.clientY - n.top;
      e2.setPointerCapture(i7.pointerId), this._pointerId = i7.pointerId, t({ type: "pointerdown", mx: l2, my: o2, pointerId: i7.pointerId });
    }, this._onPointerMove = (i7) => {
      let n = e2.getBoundingClientRect(), l2 = i7.clientX - n.left, o2 = i7.clientY - n.top;
      t({ type: "pointermove", mx: l2, my: o2 });
    }, this._onPointerUp = (i7) => {
      if (this._pointerId !== null) {
        try {
          e2.releasePointerCapture(this._pointerId);
        } catch {
        }
        this._pointerId = null;
      }
      t({ type: "pointerup" });
    }, this._onPointerLeave = () => {
      t({ type: "pointerleave" });
    }, this._onClick = (i7) => {
      let n = e2.getBoundingClientRect();
      t({
        type: "click",
        mx: i7.clientX - n.left,
        my: i7.clientY - n.top
      });
    }, this._onDblClick = (i7) => {
      let n = e2.getBoundingClientRect();
      t({
        type: "dblclick",
        mx: i7.clientX - n.left,
        my: i7.clientY - n.top
      });
    }, e2.addEventListener("wheel", this._onWheel, { passive: false }), e2.addEventListener("pointerdown", this._onPointerDown), e2.addEventListener("pointermove", this._onPointerMove), e2.addEventListener("pointerup", this._onPointerUp), e2.addEventListener("pointerleave", this._onPointerLeave), e2.addEventListener("click", this._onClick), e2.addEventListener("dblclick", this._onDblClick);
  }
  detach() {
    this._element && (this._onWheel && this._element.removeEventListener("wheel", this._onWheel), this._onPointerDown && this._element.removeEventListener(
      "pointerdown",
      this._onPointerDown
    ), this._onPointerMove && this._element.removeEventListener(
      "pointermove",
      this._onPointerMove
    ), this._onPointerUp && this._element.removeEventListener(
      "pointerup",
      this._onPointerUp
    ), this._onPointerLeave && this._element.removeEventListener(
      "pointerleave",
      this._onPointerLeave
    ), this._onClick && this._element.removeEventListener("click", this._onClick), this._onDblClick && this._element.removeEventListener("dblclick", this._onDblClick)), this._element = null, this._emit = null, this._pointerId = null, this._onPointerLeave = null, this._onClick = null, this._onDblClick = null;
  }
};
var Qe3 = [
  "--psp-charts--font-family",
  "font-family",
  "--psp--background-color",
  "--psp-charts--axis-ticks--color",
  "--psp--color",
  "--psp-charts--axis-lines--color",
  "--psp-charts--gridline--color",
  "--psp-charts--gradient--background",
  "--psp-charts--full-gradient--background",
  "--psp-charts--legend--color",
  "--psp-charts--legend-border--color",
  "--psp-charts--tooltip--background",
  "--psp-charts--tooltip--color",
  "--psp-charts--tooltip--border-color",
  "--psp-charts--area--opacity",
  "--psp-charts--heatmap-gap--px",
  "--psp-charts--sunburst-gap--px"
];
var et3 = "rgba(0, 0, 0, 0)";
function S3(r3) {
  let e2 = getComputedStyle(r3), t = (n) => {
    let l2 = e2.getPropertyValue(n).trim();
    return l2 === et3 ? "" : l2;
  }, i7 = {};
  for (let n of Qe3) {
    let l2 = t(n);
    l2 && (i7[n] = l2);
  }
  for (let n = 1; ; n++) {
    let l2 = `--psp-charts--series-${n}--color`, o2 = t(l2);
    if (!o2)
      break;
    i7[l2] = o2;
  }
  return i7;
}
function Te4() {
  let r3 = [];
  for (let e2 of Array.from(document.styleSheets)) {
    let t;
    try {
      t = e2.cssRules;
    } catch {
      continue;
    }
    let i7 = e2.href ?? document.baseURI;
    for (let n of Array.from(t)) {
      if (!(n instanceof CSSFontFaceRule))
        continue;
      let l2 = n.style, o2 = l2.getPropertyValue("font-family").trim(), a = l2.getPropertyValue("src").trim();
      !o2 || !a || r3.push({
        // CSSOM serializes multi-word family names with their
        // CSS quotes preserved (e.g. `"Roboto Mono"`). The
        // `FontFace` constructor *doesn't* unquote on parse —
        // Chromium stores the literal input and re-quotes /
        // escapes on `face.family` getter access, yielding
        // `"\"Roboto Mono\""` and a name that no `ctx.font`
        // lookup can match. Strip one layer of matching outer
        // quotes here so the worker's font set keys align
        // with how Canvas2D resolves family names.
        family: tt2(o2),
        src: it4(a, i7),
        style: v3(l2, "font-style"),
        weight: v3(l2, "font-weight"),
        stretch: v3(l2, "font-stretch"),
        unicodeRange: v3(l2, "unicode-range"),
        variant: v3(l2, "font-variant"),
        featureSettings: v3(l2, "font-feature-settings"),
        display: v3(l2, "font-display")
      });
    }
  }
  return r3;
}
function v3(r3, e2) {
  return r3.getPropertyValue(e2).trim() || void 0;
}
function tt2(r3) {
  if (r3.length >= 2) {
    let e2 = r3.charCodeAt(0), t = r3.charCodeAt(r3.length - 1);
    if (e2 === t && (e2 === 34 || e2 === 39))
      return r3.slice(1, -1);
  }
  return r3;
}
function it4(r3, e2) {
  return r3.replace(
    /url\(\s*(['"]?)([^'")]+)\1\s*\)/g,
    (t, i7, n) => {
      try {
        return `url(${new URL(n, e2).href})`;
      } catch {
        return t;
      }
    }
  );
}
var Ee4 = {
  opacity: 1,
  maxColumnPx: 160
};
var Fe4 = /^[-+−]?[$€£¥]?\s?\d[\d.,  \s]*(?:[eE][-+]?\d+|[KMB%])?$/;
var Re4 = 8;
var D5 = class {
  _glCanvas;
  _parent;
  _div = null;
  _hit = null;
  /** `plugin_config.tooltip_commands`: whether pins carry command buttons. */
  commandsEnabled = true;
  constructor(e2, t) {
    this._glCanvas = e2, this._parent = t;
  }
  /** The plugin element hosting the canvas, which identifies its panel. */
  _plugin() {
    let e2 = this._glCanvas.getRootNode();
    return e2 instanceof ShadowRoot ? e2.host : null;
  }
  _viewer() {
    return this._plugin()?.parentElement ?? null;
  }
  /**
   * The app's commands for the pinned mark, or `undefined` when the
   * `"chart-tooltip"` scope is off or the host is too old to ask.
   */
  _queryCommands(e2) {
    let t = this._plugin(), i7 = this._viewer();
    if (!(!t || !i7?.queryCommands))
      return i7.queryCommands(t, "chart-tooltip", e2.frame, [
        e2.ref
      ])?.[0];
  }
  _renderCommands(e2, t) {
    let i7 = e2.querySelector(
      `:scope > .${ee5}`
    ), n = t && this.commandsEnabled ? this._queryCommands(t) : void 0;
    if (!n || n.commands.length === 0) {
      i7?.remove();
      return;
    }
    let l2 = JSON.stringify(n.commands);
    if (i7 && i7[Se4] === l2) {
      for (let a of Array.from(i7.children))
        a[te5] = n;
      return;
    }
    let o2 = this._viewer();
    i7 || (i7 = document.createElement("div"), i7.className = ee5, i7.style.gridColumn = "1 / -1", e2.appendChild(i7)), i7.replaceChildren();
    for (let a of n.commands)
      i7.appendChild(rt2(a, n, o2));
    i7[Se4] = l2;
  }
  /** Re-query and swap the pinned tooltip's buttons, with no redraw. */
  refreshCommands() {
    this._div && this._renderCommands(this._div, this._hit);
  }
  pin(e2, t, i7, n = Ee4, l2) {
    let o2 = this._div ?? document.createElement("div"), a = o2.querySelector(`:scope > .${ee5}`);
    for (let u of Array.from(o2.children))
      u !== a && u.remove();
    o2.className = "webgl-tooltip", o2.style.maxHeight = `${Math.round(i7.cssHeight * 0.6)}px`, nt2(o2, e2, n, a), this._hit = l2 ?? null, this._renderCommands(o2, this._hit), getComputedStyle(this._parent).position === "static" && (this._parent.style.position = "relative"), o2.style.left = "-9999px", o2.style.top = "0px", this._div || (this._parent.appendChild(o2), this._div = o2);
    let s = o2.getBoundingClientRect().width, h3 = o2.getBoundingClientRect().height, c2 = t.px + 12, d3 = t.py - h3 - 8;
    c2 + s > i7.cssWidth && (c2 = t.px - s - 12), c2 < 0 && (c2 = 4), d3 < 0 && (d3 = t.py + 12), d3 + h3 > i7.cssHeight && (d3 = i7.cssHeight - h3 - 4), o2.style.left = `${c2}px`, o2.style.top = `${d3}px`;
  }
  dismiss() {
    this._div && (this._div.remove(), this._div = null), this._hit = null;
  }
  setCursor(e2) {
    this._glCanvas.style.cursor = e2;
  }
};
function nt2(r3, e2, t, i7 = null) {
  let n = e2.reduce((o2, a) => Math.max(o2, a.length), 0);
  if (r3.style.display = "grid", r3.style.gridTemplateColumns = `repeat(${Math.max(1, n)}, minmax(0, max-content))`, r3.style.columnGap = `${Re4}px`, t.opacity < 1) {
    let o2 = Math.max(0, Math.round(t.opacity * 100));
    r3.style.background = `color-mix(in srgb, var(--psp-charts--tooltip--background) ${o2}%, transparent)`;
  }
  let l2 = [];
  for (let o2 of e2)
    if (!(o2.length <= 1))
      for (let a = 1; a < o2.length; a++) {
        if (o2[a] === "")
          continue;
        let s = Fe4.test(o2[a]);
        l2[a] = (l2[a] === void 0 || l2[a]) && s;
      }
  for (let o2 of e2) {
    let a = o2.length <= 1;
    for (let s = 0; s < Math.max(1, o2.length); s++) {
      let h3 = document.createElement("div");
      if (h3.textContent = o2[s] ?? "", h3.style.maxWidth = `${t.maxColumnPx * (a ? 2 : 1)}px`, h3.style.overflow = "hidden", h3.style.textOverflow = "ellipsis", h3.style.whiteSpace = "nowrap", a ? h3.style.gridColumn = "1 / -1" : l2[s] && (h3.style.textAlign = "right"), r3.insertBefore(h3, i7), a)
        break;
    }
  }
}
var ee5 = "webgl-tooltip-commands";
var Se4 = /* @__PURE__ */ Symbol("Perspective Command Specs");
var te5 = /* @__PURE__ */ Symbol("Perspective Command Result");
function rt2(r3, e2, t) {
  let i7 = document.createElement("button");
  i7[te5] = e2, i7.className = "psp-command-button", i7.type = "button", i7.dataset.key = r3.key, i7.title = r3.kind === "Command" && r3.title || r3.label, i7.textContent = r3.label, r3.kind === "Command" && r3.icon && (i7.dataset.icon = r3.icon, i7.style.setProperty(
    "--psp-command-button--mask-image",
    `var(--psp-icon--${r3.icon}--mask-image)`
  )), r3.kind === "Command" && r3.disabled && (i7.disabled = true), i7.addEventListener("click", (n) => {
    n.stopPropagation();
    let l2 = (i7[te5] ?? e2).context;
    r3.kind === "Group" ? t.showCommandMenu(l2, r3.commands, {
      x: n.clientX,
      y: n.clientY
    }) : t.invokeCommand(r3.key, l2);
  });
  for (let n of ["pointerdown", "mousedown", "mouseup", "dblclick"])
    i7.addEventListener(n, (l2) => l2.stopPropagation());
  return i7;
}
var Ie3 = 'var al=Object.defineProperty;var Em=(e,t,n)=>t in e?al(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var U=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Bm=(e,t)=>{for(var n in t)al(e,n,{get:t[n],enumerable:!0})};var d=(e,t,n)=>Em(e,typeof t!="symbol"?t+"":t,n);var fi,Do=U(()=>{fi="attribute vec2 a_start;attribute vec2 a_end;attribute float a_color_start;attribute float a_color_end;attribute float a_corner;uniform mat4 u_projection;uniform vec2 u_resolution;uniform float u_line_width;uniform vec2 u_color_range;uniform sampler2D u_gradient_lut;varying float v_edge_dist;varying vec3 v_color;float A(float B,float C,float D){if(D<=C){return 0.5;}else if(C<0.&&D>0.){float E=max(-C,D);return clamp(0.5+0.5*(B/E),0.,1.);}return clamp((B-C)/(D-C),0.,1.);}void main(){float C=u_color_range.x;float D=u_color_range.y;float F=0.5*(a_color_start+a_color_end);float G=A(F,C,D);v_color=texture2D(u_gradient_lut,vec2(G,0.5)).rgb;vec4 H=u_projection*vec4(a_start,0.,1.);vec4 I=u_projection*vec4(a_end,0.,1.);vec2 J=H.xy*u_resolution*0.5;vec2 K=I.xy*u_resolution*0.5;vec2 L=K-J;float M=length(L);L=M>0.001?L/M:vec2(1.,0.);vec2 N=vec2(-L.y,L.x);float O=step(1.5,a_corner);float P=1.-mod(a_corner,2.)*2.;vec4 Q=mix(H,I,O);float R=(u_line_width+1.5)*0.5;vec2 S=(N*P*R)/(u_resolution*0.5);gl_Position=Q+vec4(S,0.,0.);v_edge_dist=P;}"});var ci,Po=U(()=>{ci="precision highp float;uniform float u_line_width;varying float v_edge_dist;varying vec3 v_color;void main(){float A=abs(v_edge_dist);float B=u_line_width/(u_line_width+1.5);float C=1.-smoothstep(B,1.,A);gl_FragColor=vec4(v_color,C);}"});var di,Eo=U(()=>{di="attribute vec2 a_position;attribute float a_color_value;attribute float a_size_value;uniform mat4 u_projection;uniform float u_point_size;uniform vec2 u_color_range;uniform vec2 u_size_range;uniform vec2 u_point_size_range;varying float v_color_t;varying float v_point_size;void main(){gl_Position=u_projection*vec4(a_position,0.,1.);float A=u_size_range.y-u_size_range.x;if(A>0.){float B=clamp((a_size_value-u_size_range.x)/A,0.,1.);gl_PointSize=mix(u_point_size_range.x,u_point_size_range.y,B);}else{gl_PointSize=u_point_size;}v_point_size=gl_PointSize;float C=u_color_range.x;float D=u_color_range.y;if(D<=C){v_color_t=0.5;}else if(C<0.&&D>0.){float E=max(-C,D);v_color_t=clamp(0.5+0.5*(a_color_value/E),0.,1.);}else{v_color_t=clamp((a_color_value-C)/(D-C),0.,1.);}}"});var pi,Bo=U(()=>{pi="precision highp float;varying float v_color_t;varying float v_point_size;uniform sampler2D u_gradient_lut;void main(){vec2 A=gl_PointCoord-vec2(0.5);float B=length(A);if(B>0.5){discard;}float C=1.5/max(v_point_size,1.);float D=1.-smoothstep(0.5-C,0.5,B);vec4 E=texture2D(u_gradient_lut,vec2(clamp(v_color_t,0.,1.),0.5));gl_FragColor=vec4(E.rgb,E.a*D);}"});var Ht,Go=U(()=>{Ht="attribute vec2 a_corner;attribute vec2 a_position;attribute float a_color_value;uniform vec2 u_radius_ndc;uniform mat4 u_projection;uniform vec2 u_color_range;varying vec2 v_uv;varying float v_color_t;void main(){vec4 A=u_projection*vec4(a_position,0.,1.);gl_Position=A+vec4(a_corner*u_radius_ndc*A.w,0.,0.);v_uv=a_corner;float B=u_color_range.x;float C=u_color_range.y;if(C<=B){v_color_t=0.5;}else if(B<0.&&C>0.){float D=max(-B,C);v_color_t=clamp(0.5+0.5*(a_color_value/D),0.,1.);}else{v_color_t=clamp((a_color_value-B)/(C-B),0.,1.);}}"});var wi,ko=U(()=>{wi="precision highp float;uniform float u_intensity;varying vec2 v_uv;varying float v_color_t;void main(){float A=length(v_uv);float B=max(0.,1.-A);B=B*B*u_intensity;if(B<=0.){discard;}gl_FragColor=vec4(B,B*v_color_t,0.,0.);}"});var Ri,Wo=U(()=>{Ri="precision highp float;varying vec2 v_uv;varying float v_color_t;void main(){float A=length(v_uv);if(A>=1.){discard;}float B=(v_color_t-0.5)*2.;gl_FragColor=vec4(max(0.,B),max(0.,-B),0.,0.);}"});var Fi,No=U(()=>{Fi="attribute vec2 a_corner;varying vec2 v_uv;void main(){v_uv=a_corner*0.5+0.5;gl_Position=vec4(a_corner,0.,1.);}"});var Si,Oo=U(()=>{Si="precision highp float;uniform sampler2D u_heat;uniform sampler2D u_extreme;uniform sampler2D u_gradient_lut;uniform float u_heat_max;uniform int u_color_mode;varying vec2 v_uv;void main(){vec4 A=texture2D(u_heat,v_uv);float B=A.r;float C=A.g;if(B<=0.){discard;}float D;float E;float F=clamp(B/max(u_heat_max,1e-4),0.,1.);if(u_color_mode==0){D=pow(F,0.6);E=clamp(B,0.,1.);}else if(u_color_mode==2){vec4 G=texture2D(u_extreme,v_uv);float H=G.r;float I=G.g;float J=max(H,I);if(J<=0.){D=0.5;}else if(H>=I){D=clamp(0.5+H*0.5,0.5,1.);}else{D=clamp(0.5-I*0.5,0.,0.5);}E=F;}else if(u_color_mode==3){float K=C-0.5*B;float L=clamp(abs(K)/max(u_heat_max,1e-4),0.,1.);float M=K>=0.?1.:-1.;D=clamp(0.5+0.5*M*L,0.,1.);E=L;}else{D=clamp(C/B,0.,1.);E=F;}vec4 N=texture2D(u_gradient_lut,vec2(D,0.5));gl_FragColor=vec4(N.rgb,N.a*E);}"});var Ii,Uo=U(()=>{Ii="attribute vec2 a_corner;uniform mat4 u_projection;uniform vec2 u_extent_min;uniform vec2 u_extent_max;uniform vec2 u_uv_min;uniform vec2 u_uv_max;varying vec2 v_uv;void main(){vec2 A=mix(u_extent_min,u_extent_max,a_corner);vec2 B=mix(u_uv_min,u_uv_max,vec2(a_corner.x,1.-a_corner.y));v_uv=B;gl_Position=u_projection*vec4(A,0.,1.);}"});var Di,Ho=U(()=>{Di="precision highp float;varying vec2 v_uv;uniform sampler2D u_tile;uniform float u_alpha;void main(){vec4 A=texture2D(u_tile,v_uv);gl_FragColor=vec4(A.rgb,A.a*u_alpha);}"});function cf(e,t){if(t.width<=0||t.height<=0)return e;let n=e.xMax-e.xMin,i=e.yMax-e.yMin;if(n<=0||i<=0)return e;let r=t.width/t.height;if(n/i<r){let s=(e.xMin+e.xMax)/2,l=i*r/2;return{xMin:s-l,xMax:s+l,yMin:e.yMin,yMax:e.yMax}}else{let s=(e.yMin+e.yMax)/2,l=n/r/2;return{xMin:e.xMin,xMax:e.xMax,yMin:s-l,yMax:s+l}}}var Vt,Ei=U(()=>{"use strict";Vt=class{constructor(){d(this,"Ae",1);d(this,"Le",1);d(this,"Ue",0);d(this,"He",0);d(this,"Dt",0);d(this,"Pt",1);d(this,"Et",0);d(this,"Bt",1);d(this,"Qe",null);d(this,"zr",!1);d(this,"Qi",!1);d(this,"er",!1);d(this,"Gt",null);d(this,"kt",null);d(this,"ci",null);d(this,"tr",!1);d(this,"nr",0);d(this,"ir",0);d(this,"nn",null);d(this,"rn",null);d(this,"on",null);d(this,"sn",null)}get lockedAxis(){return this.Qe}get scaleX(){return this.Ae}get scaleY(){return this.Le}set scaleX(t){this.Ae=t}set scaleY(t){this.Le=t}get normTranslateX(){return this.Ue}get normTranslateY(){return this.He}set normTranslateX(t){this.Ue=t}set normTranslateY(t){this.He=t}get baseXRange(){return this.Pt-this.Dt}get baseYRange(){return this.Bt-this.Et}setBaseDomain(t,n,i,r){let o=n-t;if(this.isXDefault()||!this.Qi)this.Dt=t,this.Pt=n;else{let l=this.Pt-this.Dt,a=(this.Dt+this.Pt)/2+this.Ue*l;this.Dt=t,this.Pt=n,this.Ue=o>0?(a-(t+n)/2)/o:0}let s=r-i;if(this.isYDefault()||!this.er)this.Et=i,this.Bt=r;else{let l=this.Bt-this.Et,a=(this.Et+this.Bt)/2+this.He*l;this.Et=i,this.Bt=r,this.He=s>0?(a-(i+r)/2)/s:0}}pinAxis(t){t==="x"?this.Qi=!0:this.er=!0}unpinAxis(t){t==="x"?this.Qi=!1:this.er=!1}configure(t){this.Qe=t.lockAxis??null,this.zr=t.lockAspect??!1,this.Qe==="x"?(this.Ae=1,this.Ue=0):this.Qe==="y"&&(this.Le=1,this.He=0)}isXDefault(){return this.Ae===1&&this.Ue===0}isYDefault(){return this.Le===1&&this.He===0}isDefault(){return this.isXDefault()&&this.isYDefault()}getVisibleDomain(){let t=this.Pt-this.Dt,n=this.Bt-this.Et,i=t/this.Ae,r=n/this.Le,o=(this.Dt+this.Pt)/2+this.Ue*t,s=(this.Et+this.Bt)/2+this.He*n,l={xMin:o-i/2,xMax:o+i/2,yMin:s-r/2,yMax:s+r/2};return this.zr&&this.kt?cf(l,this.kt.e):l}attach(t,n,i){this.detach(),this.Gt=t,this.kt=n,this.ci=i,this.nn=r=>{r.preventDefault();let o=t.getBoundingClientRect(),s=r.clientX-o.left,l=r.clientY-o.top,a=this.kt.e;if(s<a.x||s>a.x+a.width||l<a.y||l>a.y+a.height)return;let u=(s-a.x)/a.width,m=(l-a.y)/a.height,f=this.Ae,c=this.Le,p=Math.pow(1.1,-r.deltaY/100);this.Qe!=="x"&&(this.Ae=Math.max(1,Math.min(1e5,this.Ae*p))),this.Qe!=="y"&&(this.Le=Math.max(1,Math.min(1e5,this.Le*p))),this.Qe!=="x"&&f!==this.Ae&&(this.Ue+=(u-.5)*(1/f-1/this.Ae)),this.Qe!=="y"&&c!==this.Le&&(this.He+=(.5-m)*(1/c-1/this.Le)),this.ci()},this.rn=r=>{if(r.button!==0)return;let o=t.getBoundingClientRect(),s=r.clientX-o.left,l=r.clientY-o.top,a=this.kt.e;s>=a.x&&s<=a.x+a.width&&l>=a.y&&l<=a.y+a.height&&(this.tr=!0,this.nr=r.clientX,this.ir=r.clientY,t.setPointerCapture(r.pointerId))},this.on=r=>{if(!this.tr)return;let o=r.clientX-this.nr,s=r.clientY-this.ir;this.nr=r.clientX,this.ir=r.clientY;let l=this.kt.e;this.Qe!=="x"&&l.width>0&&(this.Ue-=o/(l.width*this.Ae)),this.Qe!=="y"&&l.height>0&&(this.He+=s/(l.height*this.Le)),this.ci()},this.sn=()=>{this.tr=!1},t.addEventListener("wheel",this.nn,{passive:!1}),t.addEventListener("pointerdown",this.rn),t.addEventListener("pointermove",this.on),t.addEventListener("pointerup",this.sn)}updateLayout(t){this.kt=t}detach(){this.Gt&&(this.nn&&this.Gt.removeEventListener("wheel",this.nn),this.rn&&this.Gt.removeEventListener("pointerdown",this.rn),this.on&&this.Gt.removeEventListener("pointermove",this.on),this.sn&&this.Gt.removeEventListener("pointerup",this.sn)),this.Gt=null,this.ci=null}reset(){this.Ae=1,this.Le=1,this.Ue=0,this.He=0}serialize(){return{scaleX:this.Ae,scaleY:this.Le,normTranslateX:this.Ue,normTranslateY:this.He}}restore(t){this.Ae=t.scaleX,this.Le=t.scaleY,this.Ue=t.normTranslateX,this.He=t.normTranslateY}}});function ie(e){return{opacity:e.tooltip_opacity,maxColumnPx:e.tooltip_max_column_px}}function Bi(e,t,n){let i=n*2+zo,r=[],o=[],s=[],l=0;for(let m of t){if(m.length<=1){let c=dl(e,m[0]??"",i);s.push([c]),l=Math.max(l,e.measureText(c).width);continue}let f=[];for(let c=0;c<m.length;c++){let p=m[c]??"",b=dl(e,p,n);if(f.push(b),r[c]=Math.max(r[c]??0,e.measureText(b).width),c>=1&&p!==""){let g=df.test(p);o[c]=(o[c]===void 0||o[c])&&g}}s.push(f)}let a=0;for(let m=0;m<r.length;m++)a+=r[m]+(m>0?zo:0);let u=Math.max(l,a);return{rows:s,colWidths:r,colRightAlign:r.map((m,f)=>(o[f]??!1)&&f>=1),boxW:u+Tn*2,boxH:t.length*pl+Tn*2-4}}function Gi(e,t,n,i,r,o){let{rows:s,colWidths:l,colRightAlign:a,boxW:u,boxH:m}=t;e.globalAlpha=Math.min(1,Math.max(0,o)),e.fillStyle=r.di,e.strokeStyle=r.Yr,e.lineWidth=1,e.beginPath(),e.rect(n,i,u,m),e.fill(),e.stroke(),e.globalAlpha=1,e.fillStyle=r.Xr,e.textBaseline="top";for(let f=0;f<s.length;f++){let c=s[f],p=i+Tn+f*pl;if(c.length<=1){e.textAlign="left",e.fillText(c[0],n+Tn,p);continue}let b=n+Tn;for(let g=0;g<c.length;g++){let h=l[g]??0;a[g]?(e.textAlign="right",e.fillText(c[g],b+h,p)):(e.textAlign="left",e.fillText(c[g],b,p)),b+=h+zo}}e.textAlign="left"}function dl(e,t,n){if(e.measureText(t).width<=n)return t;let i=0,r=t.length;for(;i<r;){let o=i+r+1>>1;e.measureText(t.slice(0,o)+"\\u2026").width<=n?i=o:r=o-1}return t.slice(0,i)+"\\u2026"}var et,df,pl,Tn,zo,he=U(()=>{"use strict";et={opacity:1,maxColumnPx:160};df=/^[-+\u2212]?[$\u20AC\xA3\xA5]?\\s?\\d[\\d.,\xA0\u202F\\s]*(?:[eE][-+]?\\d+|[KMB%])?$/,pl=16,Tn=8,zo=8});var bl=U(()=>{"use strict"});function _t(e){let t=[...e.splitByValues,e.columnName].map(r=>r==null?"":String(r)).join("|"),n=e.rowIdx!=null&&e.rowIdx>=0?e.rowIdx:void 0,i={};return n!==void 0&&(i.__ROW_PATH__=[e.groupByValues]),{frame:{start_row:n??0,start_col:0,paths:[t],column_paths:[...e.splitByValues.map(r=>[r]),[e.columnName]],data:i},ref:n===void 0?{x:0}:{y:n,x:0}}}var Wi=U(()=>{"use strict";bl()});function gl(e){Yo=e}function ce(){return Yo??=customElements.get("perspective-viewer").plugin_utils,Yo}var Yo,Mn=U(()=>{"use strict"});var Ni,hl=U(()=>{"use strict";Ni=class{constructor(t,n=128){d(this,"an");d(this,"h",new Map);d(this,"De",new Map);d(this,"$r");this.an=t,this.$r=n}async fetchRow(t){if(!this.an)throw new Error("LazyRowFetcher disposed");let n=this.h.get(t);if(n)return this.h.delete(t),this.h.set(t,n),n;let i=this.De.get(t);if(i)return i;let r=this.Bo(t);this.De.set(t,r);try{let o=await r;if(!this.an)return o;if(this.h.set(t,o),this.h.size>this.$r){let s=this.h.keys().next().value;s!==void 0&&this.h.delete(s)}return o}finally{this.De.delete(t)}}async Bo(t){let n=this.an;if(!n)throw new Error("LazyRowFetcher disposed");let i=new Map;return await n.with_typed_arrays({start_row:t,end_row:t+1,float32:!0},(r,o,s,l)=>{for(let a=0;a<r.length;a++){let u=r[a];if(u.startsWith("__"))continue;let m=o[a],f=s[a],c=l[a];(f?!(f[0]>>0&1):!1)?i.set(u,null):c?i.set(u,c[m[0]]):i.set(u,m[0])}}),i}dispose(){this.an=null,this.h.clear(),this.De.clear()}get isDisposed(){return this.an===null}}});var Xo,Oi,yl,xl=U(()=>{"use strict";Xo={notation:"compact",compactDisplay:"short",minimumFractionDigits:0,maximumFractionDigits:1},Oi={dateStyle:"medium"},yl={dateStyle:"medium"}});var Cl,_l=U(()=>{Cl=[{id:"osm",label:"OpenStreetMap",template:"https://tile.openstreetmap.org/{z}/{x}/{y}.png",attribution:"\\xA9 OpenStreetMap contributors",tile_size:256,max_zoom:19},{id:"versatiles-satellite",label:"Satellite (VersaTiles)",template:"https://tiles.versatiles.org/tiles/satellite/{z}/{x}/{y}",attribution:"\\xA9 VersaTiles (versatiles.org/sources)",tile_size:256,max_zoom:12}]});function vl(e){if(typeof e!="object"||e===null)throw new TypeError("TileSourceSpec must be an object");let t=e,n=m=>{let f=t[m];if(typeof f!="string"||f.length===0)throw new TypeError(`TileSourceSpec.${m} must be a non-empty string`);return f},i=n("id"),r=n("label"),o=n("template"),s=n("attribution");for(let m of["{z}","{x}","{y}"])if(!o.includes(m))throw new TypeError(`TileSourceSpec.template must contain "${m}"`);let l=t.subdomains??[];if(!Array.isArray(l)||l.some(m=>typeof m!="string"||m.length===0))throw new TypeError("TileSourceSpec.subdomains must be an array of non-empty strings");let a=Object.freeze([...l]);if(o.includes("{s}")&&a.length===0)throw new TypeError(\'TileSourceSpec.template uses "{s}" but no subdomains were given\');let u=(m,f)=>{let c=t[m];if(c===void 0)return f;if(typeof c!="number"||!Number.isFinite(c)||c<=0)throw new TypeError(`TileSourceSpec.${m} must be a positive number`);return c};return Object.freeze({id:i,label:r,template:o,subdomains:a,attribution:s,tile_size:u("tile_size",256),max_zoom:u("max_zoom",19)})}function bf(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16)}var $o,jo,tt,Ui=U(()=>{"use strict";_l();$o=class{constructor(t,n,i,r=256,o=19,s=[]){d(this,"id",t);d(this,"template",n);d(this,"attribution",i);d(this,"tileSize",r);d(this,"maxZoom",o);d(this,"subdomains",s)}urlFor(t,n,i){let r=this.template.replace("{z}",String(t)).replace("{x}",String(n)).replace("{y}",String(i));if(this.subdomains.length>0){let o=(n+i)%this.subdomains.length;r=r.replace("{s}",this.subdomains[o])}return r}};jo=class{constructor(t){d(this,"un",new Map);for(let n of t){let i=vl(n);this.un.set(i.id,i)}}register(t){let n=vl(t);return this.un.set(n.id,n),n}list(){return[...this.un.values()]}specFor(t){return this.un.get(t)}sourceFor(t){let n=this.un.get(t)??this.un.values().next().value,i=bf(`${n.template}\\0${n.subdomains.join(",")}`);return new $o(`${n.id}@${i}`,n.template,n.attribution,n.tile_size,n.max_zoom,n.subdomains)}},tt=new jo(Cl)});function Al(e){return e==="overlay"||e==="last_group_by_overlay"?"overlay":"grid"}var Ll,Ue,Zo=U(()=>{"use strict";Ui();Ll={facet_mode:"grid",shared_x_axis:!0,shared_y_axis:!0,coordinated_tooltip:!1,zoom_mode:"shared",facet_padding:6},Ue={auto_alt_y_axis:!1,facet_mode:"grid",facet_zoom_mode:"shared",series_zoom_mode:"dynamic",include_zero:!1,domain_mode:"expand",line_width_px:2,point_size_px:8,band_inner_frac:.5,bar_inner_pad:.1,group_pad:0,wick_width_px:1,ohlc_line_width_px:1,gradient_radius_px:32,gradient_intensity:.6,gradient_heat_max:4,gradient_color_mode:"mean",map_tile_provider:tt.list()[0].id,map_tile_alpha:1,numeric_axes:!0,legend_mode:"auto",legend_size_mode:"auto",legend_width_px:0,legend_height_px:160,legend_anchor:"top-right",legend_x:0,legend_y:0,legend_opacity:.8,tooltip_max_column_px:160,tooltip_opacity:.8,tooltip_commands:!0}});function He(e,t,n,i,r,o,s={}){if(!e)return;let l=e.getContext("2d");if(!l)return;l.save(),l.setTransform(1,0,0,1,0,0),l.scale(o,o),l.font=`11px ${r.fontFamily}`;let a=Bi(l,n,s.maxColumnPx??et.maxColumnPx),{boxW:u,boxH:m}=a,f=t.px+12,c=t.py-m-8;f+u>i.cssWidth&&(f=t.px-u-12),c<0&&(c=t.py+12),c+m>i.cssHeight&&(c=i.cssHeight-m-4),s.crosshair&&(l.strokeStyle=r.vt,l.globalAlpha=.3,l.lineWidth=1,l.setLineDash([4,4]),l.beginPath(),l.moveTo(t.px,i.e.y),l.lineTo(t.px,i.e.y+i.e.height),l.moveTo(i.e.x,t.py),l.lineTo(i.e.x+i.e.width,t.py),l.stroke(),l.setLineDash([]),l.globalAlpha=1),s.highlightRadius&&s.highlightRadius>0&&(l.strokeStyle=r.vt,l.globalAlpha=.8,l.lineWidth=2,l.beginPath(),l.arc(t.px,t.py,s.highlightRadius,0,Math.PI*2),l.stroke(),l.globalAlpha=1),n.length>0&&Gi(l,a,f,c,r,s.opacity??et.opacity),l.restore()}var Hi,zt=U(()=>{"use strict";he();Hi=class{constructor(){d(this,"Pe",null);d(this,"mn",0);d(this,"fn",null);d(this,"Rn",null);d(this,"rt",!1);d(this,"hitAt",null);d(this,"jr",null);d(this,"Fn",null)}get isPinned(){return this.rt}setHost(t){this.rt&&(this.Rn?.dismiss(),this.rt=!1),this.Rn=t}setCursor(t){this.Rn?.setCursor(t)}attach(t){this.detach(),this.Pe=t}detach(){this.mn&&(cancelAnimationFrame(this.mn),this.mn=0),this.fn!==null&&(clearTimeout(this.fn),this.fn=null),this.Pe=null}dispatchHover(t,n){if(this.Fn={mx:t,my:n},this.rt||!this.Pe||this.mn||this.fn!==null)return;let i=()=>{this.mn=0,this.fn=null,this.Pe?.onHover(t,n)};typeof requestAnimationFrame=="function"?this.mn=requestAnimationFrame(i):this.fn=setTimeout(i,16)}dispatchLeave(){this.Fn=null,!(this.rt||!this.Pe)&&this.Pe.onLeave()}rehover(){this.rt||!this.Pe||!this.Fn||this.Pe.onHover(this.Fn.mx,this.Fn.my)}dispatchClick(t,n){if(this.Pe&&!this.Pe.onClickPre?.(t,n)){if(this.rt){let i=this.Pe;this.dismiss(),i.onUnpin?.();return}this.jr=this.hitAt?.(t,n)??null,this.Pe.onPin?.(t,n)}}dispatchDblClick(t,n){this.Pe?.onDblClick?.(t,n)}pin(t,n,i,r=et,o=this.jr??void 0){t.length!==0&&(this.Rn?.pin(t,n,i,r,o),this.rt=!0)}dismiss(){this.Rn?.dismiss(),this.rt=!1}}});function Ae(e,t,n){return Math.min(n,Math.max(t,e))}function qo(e){return Number.isFinite(e)?Ae(e,0,1):0}function Ml(e,t){if(t<=0)return 0;let n=Math.round(e);return n<=0?0:n>=Math.round(t)?1:qo(n/t)}function wl(e){return e==="top-right"||e==="bottom-right"}function Rl(e){return e==="bottom-left"||e==="bottom-right"}function we(e,t){return e.legend_width_px>0?Ae(e.legend_width_px,vt,zi):t}function le(e,t){return e.legend_mode!=="auto"?e.legend_mode:t<=Cf?"floating":"sidebar"}function it(e,t,n=80,i=0){return!t||le(e,i)!=="sidebar"?16:we(e,n)}function $i(e,t,n,i=0){return!t||le(e,i)!=="sidebar"?0:we(e,n)}function Yt(e){return Math.round(e*1e4)/1e4}var vt,zi,Vi,gf,hf,nt,wn,Fl,Ko,Xi,Jo,Sl,yf,Ct,Tl,xf,_f,Cf,vf,Yi,Ve=U(()=>{"use strict";Zo();vt=48,zi=512,Vi=48,gf=160,hf=160,nt=18,wn=18,Fl=8,Ko=12,Xi=8,Jo=16,Sl=16,yf=10,Ct=5,Tl=12,xf=10,_f=3;Cf=7;vf=["legend_mode","legend_size_mode","legend_width_px","legend_height_px","legend_anchor","legend_x","legend_y","legend_opacity"],Yi=class e{constructor(){d(this,"Te",null);d(this,"Wt",0);d(this,"je",null);d(this,"cn",!1);d(this,"rr",!1);d(this,"Zr","")}clampScroll(t,n){return this.Wt=Ae(this.Wt,0,Math.max(0,n-t)),this.Wt}setPainted(t){this.Te=t}clearPainted(){this.Te=null}floatingBox(t,n,i,r){let o=t.legend_size_mode!=="fixed",s=o?r?.boxWidth?.()??0:0,l=o?r?.entryCount??0:0,a=s>0?s:t.legend_width_px>0&&!o?t.legend_width_px:gf,u=l>0?nt+Xi+l*wn:t.legend_height_px>0&&!o?t.legend_height_px:hf,m=Ae(u,Vi,Math.max(Vi,i-8)),f=m<u,c=Ae(a+(f&&s>0?yf:0),vt,Math.max(vt,Math.floor(n/2))),p=Math.max(0,n-c),b=Math.max(0,i-m),g=qo(t.legend_x)*p,h=qo(t.legend_y)*b;return{x:Math.round(wl(t.legend_anchor)?p-g:g),y:Math.round(Rl(t.legend_anchor)?b-h:h),width:c,height:m}}reconcileConfig(t,n){if(this.je){for(let i of vf)if(t[i]!==n[i]){this.je=null;return}}}cancelGesture(){this.je=null,this.cn=!1}handleEvent(t,n){switch(t.type){case"wheel":return this.nn(t.mx,t.my,t.deltaY,n);case"pointerdown":return this.rn(t.mx,t.my,n);case"pointermove":return this.on(t.mx,t.my,n);case"pointerup":return this.sn(n);case"click":return this.Go(t.mx,t.my,n);case"dblclick":return this.ko(t.mx,t.my,n);case"pointerleave":return this.rr=!1,this.pi("",n),!1}}hitTest(t,n){let i=this.Te;if(!i)return"none";let r=i.box;if(i.mode==="floating"){let s=t>=r.x-Ct&&t<=r.x+r.width+Ct,l=n>=r.y-Ct&&n<=r.y+r.height+Ct;if(!s||!l)return"none";let a=Math.abs(t-r.x)<=Ct,u=Math.abs(t-(r.x+r.width))<=Ct,m=Math.abs(n-(r.y+r.height))<=Ct;return u&&n>=r.y+r.height-Tl||m&&t>=r.x+r.width-Tl?"resize-se":u?"resize-e":a?"resize-w":m?"resize-s":this.qr(t,n)?"scrollbar":n<=r.y+nt?"move":"body"}let o=n>=r.y&&n<=r.y+r.height;return o&&t>=r.x-14&&t<=r.x+2?"resize-w":o&&t>=r.x&&t<=r.x+r.width?this.qr(t,n)?"scrollbar":"body":"none"}Kr(){let t=this.Te;return!!t&&t.contentHeight>t.content.height+.5}qr(t,n){let i=this.Te;if(!i||!this.Kr())return!1;let r=i.content;return t>=r.x+r.width-xf&&t<=r.x+r.width&&n>=r.y&&n<=r.y+r.height}nn(t,n,i,r){return this.je?!0:this.hitTest(t,n)==="none"?!1:(this.Kr()&&this.Jr(this.Wt+i,r),!0)}rn(t,n,i){let r=this.hitTest(t,n);if(r==="none")return!1;let o=this.Te;if(this.cn=!1,r==="scrollbar")return this.je={kind:"scrollbar",startMy:n,startScroll:this.Wt},!0;let s={legend_size_mode:i.cfg.legend_size_mode,legend_width_px:i.cfg.legend_width_px,legend_height_px:i.cfg.legend_height_px,legend_x:i.cfg.legend_x,legend_y:i.cfg.legend_y};return r==="resize-w"||r==="resize-e"||r==="resize-s"||r==="resize-se"?(this.je={kind:r,startMx:t,startMy:n,startBox:{...o.box},startGutter:o.sidebarGutter??o.box.width,snapshot:s},this.pi(r==="resize-s"?"ns-resize":r==="resize-se"?"nwse-resize":"ew-resize",i),!0):(o.mode==="floating"&&(this.je={kind:"move",startMx:t,startMy:n,startBox:{...o.box},moved:!1,snapshot:s}),!0)}on(t,n,i){if(this.je)return this.Wo(t,n,i),!0;let r=this.hitTest(t,n),o=r!=="none";return o&&!this.rr&&i.dispatchLeave(),this.rr=o,this.pi(e.No(r),i),o&&this.Te.mode==="floating"}sn(t){let n=this.je;if(!n)return!1;if(this.je=null,n.kind==="scrollbar")return this.cn=!0,!0;if(n.kind==="move"&&!n.moved)return!0;this.cn=!0;let i={},r=t.cfg;return r.legend_size_mode!==n.snapshot.legend_size_mode&&(i.legend_size_mode=r.legend_size_mode),r.legend_width_px!==n.snapshot.legend_width_px&&(i.legend_width_px=Math.round(r.legend_width_px)),r.legend_height_px!==n.snapshot.legend_height_px&&(i.legend_height_px=Math.round(r.legend_height_px)),Yt(r.legend_x)!==Yt(n.snapshot.legend_x)&&(i.legend_x=Yt(r.legend_x)),Yt(r.legend_y)!==Yt(n.snapshot.legend_y)&&(i.legend_y=Yt(r.legend_y)),Object.keys(i).length>0&&t.postDelta(i),!0}ko(t,n,i){let r=this.hitTest(t,n);if(r==="none")return!1;let o=r==="resize-w"||r==="resize-e"||r==="resize-se",s=r==="resize-s"||r==="resize-se";if(!o&&!s)return this.Te.mode==="floating";let l=i.cfg,a={};return this.Te.mode==="floating"&&l.legend_size_mode!==Ue.legend_size_mode&&(l.legend_size_mode=Ue.legend_size_mode,a.legend_size_mode=l.legend_size_mode),o&&l.legend_width_px!==Ue.legend_width_px&&(l.legend_width_px=Ue.legend_width_px,a.legend_width_px=l.legend_width_px),s&&l.legend_height_px!==Ue.legend_height_px&&(l.legend_height_px=Ue.legend_height_px,a.legend_height_px=l.legend_height_px),Object.keys(a).length>0&&(i.repaint(this.Te.mode==="sidebar"),i.postDelta(a)),!0}Go(t,n,i){if(this.cn)return this.cn=!1,!0;let r=this.hitTest(t,n);if(r==="none")return!1;if(r==="scrollbar")return!0;if(this.Te.mode==="floating"){for(let o of i.legendRects){let s=o.rect;if(t>=s.x&&t<=s.x+s.width&&n>=s.y&&n<=s.y+s.height)return!1}return!0}return!1}Wo(t,n,i){let r=this.je,o=i.cfg,{cssWidth:s,cssHeight:l}=i,a=Math.max(vt,Math.floor(s/2));switch(r.kind){case"scrollbar":{let u=this.Te;if(!u||u.content.height<=0)return;let m=u.contentHeight/u.content.height;this.Jr(r.startScroll+(n-r.startMy)*m,i);return}case"move":{if(!r.moved){if(Math.hypot(t-r.startMx,n-r.startMy)<_f)return;r.moved=!0,this.pi("grabbing",i)}let u=r.startBox.width,m=r.startBox.height,f=Ae(r.startBox.x+(t-r.startMx),0,Math.max(0,s-u)),c=Ae(r.startBox.y+(n-r.startMy),0,Math.max(0,l-m));this.bi(i,f,c,u,m),i.repaint(!1);return}case"resize-w":{if(this.Te?.mode==="sidebar"){o.legend_width_px=Ae(Math.round(r.startGutter+(r.startMx-t)),vt,Math.min(zi,a)),i.repaint(!0);return}this.or(i,r.startBox);let u=r.startBox.x+r.startBox.width,m=Ae(Math.round(r.startBox.width+(r.startMx-t)),vt,Math.min(zi,a));o.legend_width_px=m,this.bi(i,u-m,r.startBox.y,m,r.startBox.height),i.repaint(!1);return}case"resize-e":case"resize-se":{this.or(i,r.startBox);let u=Ae(Math.round(r.startBox.width+(t-r.startMx)),vt,Math.min(zi,a));o.legend_width_px=u;let m=r.kind==="resize-se"?this.Qr(r.startBox,r.startMy,n,i):r.startBox.height;this.bi(i,r.startBox.x,r.startBox.y,u,m),i.repaint(!1);return}case"resize-s":{this.or(i,r.startBox);let u=this.Qr(r.startBox,r.startMy,n,i);this.bi(i,r.startBox.x,r.startBox.y,r.startBox.width,u),i.repaint(!1);return}}}or(t,n){t.cfg.legend_size_mode!=="fixed"&&(t.cfg.legend_size_mode="fixed",t.cfg.legend_width_px=Math.round(n.width),t.cfg.legend_height_px=Math.round(n.height))}Qr(t,n,i,r){let o=Ae(Math.round(t.height+(i-n)),Vi,Math.max(Vi,r.cssHeight-8));return r.cfg.legend_height_px=o,o}bi(t,n,i,r,o){let s=Math.max(0,t.cssWidth-r),l=Math.max(0,t.cssHeight-o),a=t.cfg.legend_anchor;t.cfg.legend_x=Ml(wl(a)?s-n:n,s),t.cfg.legend_y=Ml(Rl(a)?l-i:i,l)}Jr(t,n){let i=this.Te;if(!i)return;let r=Ae(t,0,Math.max(0,i.contentHeight-i.content.height));r!==this.Wt&&(this.Wt=r,n.repaint(!1))}static No(t){switch(t){case"resize-w":case"resize-e":return"ew-resize";case"resize-s":return"ns-resize";case"resize-se":return"nwse-resize";case"move":return"grab";default:return""}}pi(t,n){t!==this.Zr&&(this.Zr=t,n.setCursor(t))}}});function ji(e){let t=e.trim();if(t.startsWith("#")){let i=t.slice(1);return i.length===3&&(i=i[0]+i[0]+i[1]+i[1]+i[2]+i[2]),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}let n=t.match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)/);return n?[+n[1]/255,+n[2]/255,+n[3]/255]:[.5,.5,.5]}var Qo=U(()=>{"use strict"});function Il(e){if(!e)return At.slice();let t=e.trim();if(!t)return At.slice();let n=t.indexOf("(");if(n<0||!/^linear-gradient\\s*\\(/i.test(t))return At.slice();let i=t.lastIndexOf(")");if(i<=n)return At.slice();let r=t.substring(n+1,i),o=[],s=0,l=0;for(let c=0;c<r.length;c++){let p=r[c];p==="("?s++:p===")"?s--:p===","&&s===0&&(o.push(r.substring(l,c)),l=c+1)}o.push(r.substring(l));let a=[],u=0;if(o.length>0){let c=o[0].trim().toLowerCase();(c.startsWith("to ")||/^[-\\d.]+(deg|rad|grad|turn)/.test(c))&&(u=1)}for(let c=u;c<o.length;c++){let p=o[c].trim();if(!p)continue;let b=p.match(/\\s([\\-\\d.]+)%\\s*$/),g=b?p.substring(0,b.index).trim():p,h=b?parseFloat(b[1])/100:null;try{let y=ji(g);a.push({color:y,offset:h})}catch{}}if(a.length===0)return At.slice();if(a.length===1){let[c,p,b]=a[0].color;return[{offset:0,color:[c,p,b,1]},{offset:1,color:[c,p,b,1]}]}a[0].offset===null&&(a[0].offset=0),a[a.length-1].offset===null&&(a[a.length-1].offset=1);for(let c=1;c<a.length-1;c++){if(a[c].offset!==null)continue;let p=c+1;for(;p<a.length&&a[p].offset===null;)p++;let b=a[c-1].offset,g=a[p].offset,h=p-(c-1);for(let y=c;y<p;y++)a[y].offset=b+(y-(c-1))/h*(g-b);c=p-1}let m=0;return a.map(c=>{let p=Math.max(m,Math.min(1,c.offset));return m=p,{offset:p,color:[c.color[0],c.color[1],c.color[2],1]}})}function Dl(e){let t=ce().parse_css_color(e);return t===void 0?null:[t[0]/255,t[1]/255,t[2]/255]}function Pl(e){return ce().parse_css_gradient(e)?.map(({rgb:n,offset:i})=>({offset:i,color:[n[0]/255,n[1]/255,n[2]/255,1]}))??null}function Zi(e){return ce().parse_css_palette(e)?.map(n=>[n[0]/255,n[1]/255,n[2]/255])??null}function Ee(e,t){if(e.length===0)return[0,0,0,1];if(t<=e[0].offset)return e[0].color.slice();let n=e[e.length-1];if(t>=n.offset)return n.color.slice();let i=0,r=e.length-1;for(;r-i>1;){let u=i+r>>1;e[u].offset<=t?i=u:r=u}let o=e[i],s=e[r],l=s.offset-o.offset,a=l>0?(t-o.offset)/l:0;return[o.color[0]+(s.color[0]-o.color[0])*a,o.color[1]+(s.color[1]-o.color[1])*a,o.color[2]+(s.color[2]-o.color[2])*a,o.color[3]+(s.color[3]-o.color[3])*a]}function Lt(e,t,n){if(!isFinite(e)||t===n)return .5;let i;if(t>=0?i=n:n<=0?i=-t:i=Math.max(-t,n),i<=0)return .5;let r=.5+.5*(e/i);return r<0?0:r>1?1:r}function qi(e,t){if(!isFinite(e)||!isFinite(t)||e>=t)return[0,0];let n;return e>=0?n=t:t<=0?n=-e:n=Math.max(-e,t),n<=0?[0,0]:[-n,n]}function El(e){if(e.length===0)return At.slice();if(e.length===1){let[n,i,r]=e[0];return[{offset:0,color:[n,i,r,1]},{offset:1,color:[n,i,r,1]}]}let t=e.length-1;return e.map(([n,i,r],o)=>({offset:o/t,color:[n,i,r,1]}))}function Bl(e,t=256){let n=new Uint8Array(t*4);for(let i=0;i<t;i++){let r=t===1?0:i/(t-1),o=Ee(e,r);n[i*4]=Math.round(o[0]*255),n[i*4+1]=Math.round(o[1]*255),n[i*4+2]=Math.round(o[2]*255),n[i*4+3]=Math.round(o[3]*255)}return n}var At,ye=U(()=>{"use strict";Qo();Mn();At=[{offset:0,color:[3/255,102/255,214/255,1]},{offset:1,color:[255/255,127/255,14/255,1]}]});function Af(e){return isFinite(e)?e<0?0:e>1?1:e:.5}function Gl(e){return!isFinite(e)||e<0?1:e}function kl(e){let t=(o,s)=>e[o]||s,n=e["--psp-charts--gradient--background"]||e["--psp-charts--full-gradient--background"]||"linear-gradient(#0366d6 0%, #ff7f0e 100%)",i=Il(n),r=[];for(let o=1;;o++){let s=e[`--psp-charts--series-${o}--color`];if(!s)break;r.push(ji(s))}return{fontFamily:t("--psp-charts--font-family",t("font-family","monospace")),backgroundColor:t("--psp--background-color","rgba(255, 255, 255, 1)"),vt:t("--psp-charts--axis-ticks--color","rgba(160, 0, 0, 0.8)"),Ee:t("--psp--color","rgba(180, 0, 0, 0.9)"),gi:t("--psp-charts--axis-lines--color","rgba(160, 0, 0, 0.4)"),Sn:t("--psp-charts--gridline--color","rgba(255, 0, 0, 1)"),O:i,dn:t("--psp-charts--legend--color","rgba(180, 180, 180, 0.9)"),sr:t("--psp-charts--legend-border--color","rgba(128,128,128,0.3)"),di:t("--psp-charts--tooltip--background","rgba(155,155,155,0.8)"),Xr:t("--psp-charts--tooltip--color","#161616"),Yr:t("--psp-charts--tooltip--border-color","#fff"),yi:Af(parseFloat(t("--psp-charts--area--opacity","0.85"))),eo:Gl(parseFloat(t("--psp-charts--heatmap-gap--px","0"))),to:Gl(parseFloat(t("--psp-charts--sunburst-gap--px","1"))),Ve:r}}var Wl=U(()=>{"use strict";Qo();ye()});function Nl(e,t,n){if(!n)return e;let i=t?.[n];if(!i)return e;let r=e,o=Tf(i.gradient);o&&(r={...r,O:o});let s=Lf(i.palette);return s&&(r={...r,Ve:s}),r}function Lf(e){return typeof e!="string"?null:Zi(e)}function Tf(e){return typeof e!="string"?null:Pl(e)}var Ol=U(()=>{"use strict";ye()});function Hl(e,t,n){let i=Tt.get(e);i?(i.fullRender=t,i.render2D=n):(i={glManager:e,fullRender:t,render2D:n,waiters:[]},Tt.set(e,i));let r=Promise.withResolvers();return i.waiters.push(r),Ki||(Ki=Xl(Yl)),r.promise}function Vl(e,t){if(!Ji.has(e)){t();return}let n=Rn.get(e);n||(n=[],Rn.set(e,n)),n.push(t)}function zl(e){let t=Tt.get(e);if(t){Tt.delete(e);for(let n of t.waiters)n.resolve()}Rn.delete(e),Ji.delete(e)}async function Yl(){let e=Array.from(Tt.values());Tt.clear();let t=new Map;for(let n of e){if(n.glManager.isContextLost()){for(let o of n.waiters)o.resolve();continue}let i=n.glManager.backendId,r=t.get(i);r?r.push(n):t.set(i,[n])}await Promise.all(Array.from(t.values()).map(Mf)),Ki=0,Tt.size>0&&(Ki=Xl(Yl))}async function Mf(e){for(let t of e)await wf(t)}async function wf(e){Ji.add(e.glManager);try{e.glManager.beginFrame(),e.fullRender()}catch(t){console.error("scheduler: fullRender threw",t);for(let n of e.waiters)n.reject(t);Ul(e.glManager);return}try{await e.glManager.awaitGpuFence(),e.render2D(),await e.glManager.endFrame();for(let t of e.waiters)t.resolve()}catch(t){console.error("scheduler: present failed",t);try{await e.glManager.endFrame()}catch{}for(let n of e.waiters)n.reject(t)}finally{Ul(e.glManager)}}function Ul(e){Ji.delete(e);let t=Rn.get(e);if(t){Rn.delete(e);for(let n of t)try{n()}catch(i){console.error("scheduler: deferred op threw",i)}}}function Xl(e){return typeof requestAnimationFrame=="function"?requestAnimationFrame(e):setTimeout(e,16)}var Tt,Ki,Ji,Rn,es=U(()=>{"use strict";Tt=new Map,Ki=0,Ji=new Set,Rn=new Map});function Rf(){if(ts===void 0){let e=ce().formatter("float",void 0,Xo);ts=t=>e.format(t)}return ts}function Ff(){if(ns===void 0){let e=ce().formatter("datetime",void 0,Oi);ns=t=>e.format(t)}return ns}var ts,ns,Be,Fn=U(()=>{"use strict";Mn();hl();xl();Ei();Zo();zt();Ve();Wi();Wl();Ol();es();Be=class{constructor(){d(this,"i",null);d(this,"ne",null);d(this,"l",null);d(this,"no",null);d(this,"In",[]);d(this,"io",{});d(this,"_",null);d(this,"Dn",[]);d(this,"T",[]);d(this,"p",[]);d(this,"E",[]);d(this,"ot",{});d(this,"xi",!1);d(this,"_i",!1);d(this,"st",{});d(this,"Pn",{});d(this,"lr",new Map);d(this,"At",new Map);d(this,"ar",new Map);d(this,"Ci");d(this,"W",{...Ll});d(this,"t",{...Ue});d(this,"I",new Yi);d(this,"v",(()=>{let t=new Hi;return t.hitAt=(n,i)=>{let r=this.clickTargetAt(n,i);return r?_t(r):null},t})());d(this,"vi",null);d(this,"Ai",Promise.resolve());d(this,"pn",null);d(this,"ro",null);d(this,"ze",null)}setGridlineCanvas(t){this.ne=t}setChromeCanvas(t){this.l=t}setOverlayPresenter(t){this.no=t}presentOverlay(){this.no?.()}setTheme(t){this.io=t,this.pn=null}setZoomController(t){this._=t,t.configure(this.getZoomConfig())}getZoomControllerForFacet(t){if(this.W.zoom_mode==="shared")return this._;if(!this._)return null;let n=this.Dn[t];return n||(n=new Vt,n.configure(this.getZoomConfig()),this.Dn[t]=n),n}computeEffectiveFacetFlags(){let t=this.W.zoom_mode==="independent",n=!t&&this.W.shared_x_axis,i=!t&&this.W.shared_y_axis;return this.xi=n,this._i=i,{independentZoom:t,effectiveSharedX:n,effectiveSharedY:i}}syncFacetZoomLayouts(t){let n=this.W.zoom_mode==="independent";for(let i=0;i<t.length;i++)if(this.getZoomControllerForFacet(i)?.updateLayout(t[i].layout),!n)return}setZoomBaseDomain(t,n,i,r){this._&&this._.setBaseDomain(t,n,i,r);for(let o of this.Dn)o&&o.setBaseDomain(t,n,i,r)}getZoomConfig(){return{}}setColumnSlots(t){this.T=t}setViewPivots(t,n){this.p=t,this.E=n}setColumnTypes(t){this.ot=t,this.ur()}resetExpandedDomain(){}setGroupByTypes(t){this.st=t,this.ur()}setColumnsConfig(t){this.Pn=t??{},this.ur(),this.pn=null}ur(){let t=ce();this.lr=new Map,this.At=new Map,this.ar=new Map;for(let[n,i]of Object.entries(this.Pn)){let r=this.ot[n]??this.st[n],o=this.Oo(r,i);o&&this.lr.set(n,o);let s=i?.date_format,l=t.date_format_modifiers(s);if(r==="datetime"&&l&&!o){this.At.set(n,l);let a=t.formatter("datetime",s,Oi);this.ar.set(n,u=>a.format(u))}}}Oo(t,n){if(!t||!n)return;let i=ce();if(t==="integer"||t==="float"){let r=n.number_format;if(!r)return;let o=i.formatter(t,r,Xo);return s=>o.format(s)}if(t==="datetime"){let r=n.date_format;if(!i.has_date_format_shape(r))return;let o=i.formatter("datetime",r,Oi);return s=>o.format(s)}if(t==="date"){let r=n.date_format;if(!i.has_date_format_shape(r))return;let o=i.formatter("date",r,yl);return s=>o.format(s)}}getColumnFormatter(t,n="value"){if(t){let s=this.lr.get(ce().source_column(t));if(s)return s}if(n==="tick")return;let i=t?this.ar.get(ce().source_column(t)):void 0;if(i)return i;let r=t?ce().source_column(t):void 0,o=r?this.ot[r]??this.st[r]:void 0;return o==="date"||o==="datetime"?Ff():Rf()}getDateModifiers(t){return t?this.At.get(ce().source_column(t)):void 0}setDefaultChartType(t){this.Ci=t}setFacetConfig(t){this.W={...t}}setPluginConfig(t){this.I.reconcileConfig(this.t,t),this.t={...t},this.W={...this.W,facet_mode:Al(t.facet_mode),zoom_mode:t.facet_zoom_mode},this.Li=t.series_zoom_mode==="dynamic"}colorScaleColumn(){return null}A(){let t=this.colorScaleColumn();return(!this.pn||this.ro!==t)&&(this.ro=t,this.pn=Nl(kl(this.io),this.Pn,t)),this.pn}invalidateTheme(){this.pn=null}setView(t){this.ze&&this.ze.dispose(),this.ze=new Ni(t);let n=this.v.isPinned;this.v.dismiss(),n&&this.emitUnselect()}refreshInteraction(){this.v.isPinned&&!this.repin()&&(this.v.dismiss(),this.emitUnselect())}repin(){return!1}deselect(){this.v.dismiss()}tooltipCallbacks(){return{onHover:()=>{},onLeave:()=>{}}}attachTooltip(t){this.v.attach(this.tooltipCallbacks()),this.v.setHost(t),this.vi=t}async buildClickDetail(t){let n={};if(t.rowIdx!=null&&t.rowIdx>=0&&this.ze)try{let r=await this.ze.fetchRow(t.rowIdx);n=Object.fromEntries(r)}catch{n={}}let i=[];for(let r=0;r<this.p.length;r++){let o=t.groupByValues[r];o!=null&&o!==""&&i.push([this.p[r],"==",o])}for(let r=0;r<this.E.length;r++){let o=t.splitByValues[r];o!=null&&o!==""&&i.push([this.E[r],"==",o])}return{row:n,column_names:[t.columnName],config:{filter:i}}}clickTargetAt(t,n){return null}async resolveHit(t,n){let i=this.clickTargetAt(t,n);return i?_t(i):null}emitUserClick(t){let n={row:t.row,column_names:t.column_names,config:t.config};this.vi?.emitUserClick?.(n)}emitUserSelect(t){let n={selected:t.selected,row:t.row,column_names:t.column_names,insertConfig:t.insertConfig};this.vi?.emitUserSelect?.(n)}emitClickAndSelect(t){let n=this.Ai.then(async()=>{let i=await this.buildClickDetail(t);this.emitUserClick(i),this.emitUserSelect({selected:!0,row:i.row,column_names:i.column_names,insertConfig:i.config})});return this.Ai=n.catch(i=>{console.error("emitClickAndSelect failed",i)}),n}emitUnselect(t={}){let n=this.Ai.then(()=>{this.emitUserSelect({selected:!1,row:t.row??{},column_names:t.column_names??[],insertConfig:{filter:[]}})});this.Ai=n.catch(i=>{console.error("emitUnselect failed",i)})}requestRender(t){return Hl(t,()=>{this.In=[],this.Nt(t)},()=>this.oo())}Me(t){this.In.push(t)}oo(){let t=this.In;this.In=[];for(let n of t)n()}renderFrameSync(t){this.In=[],this.Nt(t),this.oo()}destroy(){this.v.detach(),this.v.dismiss(),this.ze&&(this.ze.dispose(),this.ze=null),this.destroyInternal()}}});var Qi,$l=U(()=>{"use strict";Qi=class{constructor(t,n,i,r,o){d(this,"lt",new Map);d(this,"we");d(this,"Be");d(this,"Ot");d(this,"so");this.we=t,this.Be=i,this.Ot=o,this.so=Math.max(1,Math.ceil((n-t)/o))}ao(t,n){return n*this.so+t}insert(t,n,i){let r=Math.floor((n-this.we)/this.Ot),o=Math.floor((i-this.Be)/this.Ot),s=this.ao(r,o),l=this.lt.get(s);l||(l=[],this.lt.set(s,l)),l.push(t)}query(t,n,i,r,o,s,l){let a=Math.ceil(i/r/this.Ot),u=Math.ceil(i/o/this.Ot),m=Math.floor((t-this.we)/this.Ot),f=Math.floor((n-this.Be)/this.Ot),c=-1,p=i*i;for(let b=f-u;b<=f+u;b++)for(let g=m-a;g<=m+a;g++){let h=this.lt.get(this.ao(g,b));if(h)for(let y of h){let _=(s[y]-t)*r,C=(l[y]-n)*o,x=_*_+C*C;x<p&&(p=x,c=y)}}return c}}});var er,jl=U(()=>{"use strict";$l();er=class{constructor(){d(this,"En",null);d(this,"Bn",!0)}markDirty(){this.Bn=!0}get isDirty(){return this.Bn}rebuild(t,n,i){if(n===0){this.En=null,this.Bn=!1;return}let r=t.xMax-t.xMin||1,o=t.yMax-t.yMin||1,l=(r+o)/2/Math.max(1,Math.sqrt(n)),a=new Qi(t.xMin,t.xMax,t.yMin,t.yMax,l);i((u,m,f)=>a.insert(u,m,f)),this.En=a,this.Bn=!1}query(t,n,i,r,o,s,l){return!this.En||!s||!l?-1:this.En.query(t,n,i,r,o,s,l)}clear(){this.En=null,this.Bn=!0}}});function rt(e,t,n=[]){let i=new Map;for(let o of e.keys()){if(o.startsWith("__"))continue;let s=o.lastIndexOf("|");if(s===-1)continue;let l=o.substring(0,s);i.has(l)||i.set(l,new Set),i.get(l).add(o)}let r=[];for(let[o,s]of i){let l=new Map,a=!0;for(let u of t){if(!u)continue;let m=`${o}|${u}`,f=e.get(m);if(!s.has(m)||!f?.values){a=!1;break}l.set(u,m)}if(a){for(let u of n){if(!u)continue;let m=`${o}|${u}`;s.has(m)&&e.get(m)?.values&&l.set(u,m)}r.push({prefix:o,colNames:l})}}return r}var Sn=U(()=>{"use strict"});var tr,Zl=U(()=>{"use strict";tr=class{constructor(t){d(this,"data");d(this,"dictionary",[]);d(this,"dictMap",new Map);this.data=new Int32Array(t),this.data.fill(-1)}set(t,n){let i=this.dictMap.get(n);return i===void 0&&(i=this.dictionary.length,this.dictionary.push(n),this.dictMap.set(n,i)),this.data[t]=i,i}get(t){let n=this.data[t];return n<0?null:this.dictionary[n]}}});function ql(e,t,n,i){let r;if(!e)r="(null)";else{let s=e.valid;if(!(s?!!(s[t>>3]>>(t&7)&1):!0))r="(null)";else if(e.indices&&e.dictionary)r=e.dictionary[e.indices[t]]??"(null)";else if(e.values){let a=e.values[t];r=a==null?"(null)":String(a)}else r="(null)"}let o=i.get(r);return o===void 0&&(o=n.length,n.push(r),i.set(r,o)),o}function Sf(e,t,n,i,r,o){let s=t?[t,n]:[n],l=[];return i&&l.push(i),r&&l.push(r),o&&l.push(o),rt(e,s,l).map(a=>({prefix:a.prefix,xColName:t?a.colNames.get(t):"",yColName:a.colNames.get(n),colorColName:i?`${a.prefix}|${i}`:"",sizeColName:r?`${a.prefix}|${r}`:"",labelColName:o?`${a.prefix}|${o}`:""}))}function Kl(e,t,n,i){e.glyph.ensureProgram(e,t);let r=e.s,o=e.N;e.t.domain_mode==="expand"?(e.we=e.Gn,e.at=e.kn,e.Be=e.Wn,e.ut=e.Nn,e.b=e.Ti,e.c=e.Mi,e.mt=e.wi,e.ft=e.Ri):(e.we=1/0,e.at=-1/0,e.Be=1/0,e.ut=-1/0,e.b=1/0,e.c=-1/0,e.mt=1/0,e.ft=-1/0,e.Gn=1/0,e.kn=-1/0,e.Wn=1/0,e.Nn=-1/0,e.Ti=1/0,e.Mi=-1/0,e.wi=1/0,e.Ri=-1/0),e.D=NaN,e.P=NaN,e.ct=0,e.bn.clear(),e.mr=0;let l=e.T,a=l[0]||"",u=l[1]||"",m=l[2]||"",f=l[3]||"",c=l[4]||"";e.et=a,e.Ze=u,e.uo=!a,e.Ye=!!a&&e.ot[a]==="string",e.Re=!!u&&e.ot[u]==="string",e.gn=[],e.hn=[],e.mo=new Map,e.fo=new Map,e.dt=null,e.pt=null,e.Ye&&(e.D=0,e.we=0,e.at=0,e.Gn=1/0,e.kn=-1/0),e.Re&&(e.P=0,e.Be=0,e.ut=0,e.Wn=1/0,e.Nn=-1/0);let p=t.L.totalCapacity||i;if(e.E.length>0){if(e.w=Sf(n,a,u,m,f,c),e.w.length===0){e.F=0,e.U=[];return}if(e.Xe=e.w[0].xColName,e.Ge=e.w[0].yColName,e.s=m,e.ue=f,e.Fi=c,e.N=!1,m){let h=n.get(e.w[0].colorColName);e.N=h?.type==="string"}t.ensureBufferCapacity(p*e.w.length)}else if(e.w=[],e.Xe=a,e.Ge=u,e.s=m,e.ue=f,e.Fi=c,e.N=!1,e.s){let h=n.get(e.s);e.N=h?.type==="string"}(e.s!==r||e.N!==o)&&(e.u=new Map);let b=Math.max(1,e.w.length);e.F=p,e.U=new Array(b).fill(0);let g=b*p;e.Z=new Float32Array(g),e.q=new Float32Array(g),e.Lt=new Float32Array(g),e.Ut=new Int32Array(g),e.Ht=c?new tr(g):null}function Jl(e,t,n,i,r,o){if(!e.Ge)return;let s=r;if(s===0||e.F===0)return;let l=e.w.length>0,a=[];if(l)for(let b of e.w){let g=b.xColName?n.get(b.xColName):null,h=n.get(b.yColName);if(!h||!e.Re&&!h.values)continue;let y=b.sizeColName?n.get(b.sizeColName):null,_=b.colorColName?n.get(b.colorColName)??null:null,C=b.labelColName?n.get(b.labelColName)??null:null;a.push({xCol:g?.values??null,yCol:h.values??null,xColData:g??null,yColData:h,xValid:g?.valid,yValid:h.valid,colorCol:_,sizeCol:y?.values??null,labelCol:C})}else{let b=e.Xe?n.get(e.Xe):null,g=e.Ge?n.get(e.Ge):null;if(!g||!e.Re&&!g.values)return;let h=e.s?n.get(e.s)??null:null,y=e.Fi?n.get(e.Fi)??null:null;a.push({xCol:b?.values??null,yCol:g.values??null,xColData:b??null,yColData:g,xValid:b?.valid,yValid:g?.valid,colorCol:h,sizeCol:null,labelCol:y})}if(a.length===0)return;e.co<s&&(e.fr=new Float32Array(s*2),e.cr=new Float32Array(s),e.dr=new Float32Array(s),e.co=s);let u=e.fr,m=e.cr,f=e.dr,c=!l&&e.ue?n.get(e.ue)?.values??null:null;if(e.N&&e.s){for(let b of a){let g=b.colorCol?.dictionary;if(g)for(let h=0;h<g.length;h++){let y=g[h];e.u.has(y)||e.u.set(y,e.u.size)}}e.u.size>0&&(e.b=0,e.c=e.u.size-1)}!e.s&&e.w.length>1&&(e.b=0,e.c=e.w.length-1);for(let b=0;b<a.length;b++){let g=a[b],h=e.U[b]??0,y=b*e.F,_=e.F-h;if(_<=0)continue;let C=g.colorCol?.valid,x=0;for(let T=0;T<s&&x<_;T++){let L=T;if(!e.Re&&g.yValid&&!(g.yValid[L>>3]>>(L&7)&1)||!e.Ye&&g.xCol&&g.xValid&&!(g.xValid[L>>3]>>(L&7)&1))continue;let D=C!==void 0&&!(C[L>>3]>>(L&7)&1),M;if(e.Re)M=ql(g.yColData,L,e.hn,e.fo);else if(g.yCol){if(M=g.yCol[L],isNaN(M))continue}else continue;let E;if(e.Ye)E=ql(g.xColData,L,e.gn,e.mo);else if(g.xCol){if(E=g.xCol[L],isNaN(E))continue}else E=i+L;let[w,I]=e.projectPoint(E,M);if(isNaN(w)||isNaN(I))continue;w<e.we&&(e.we=w),w>e.at&&(e.at=w),I<e.Be&&(e.Be=I),I>e.ut&&(e.ut=I),isNaN(e.D)&&(e.D=w),isNaN(e.P)&&(e.P=I);let G=w-e.D,P=I-e.P,S=y+h+x;e.Z[S]=G,e.q[S]=P,e.Ut[S]=i+L,u[x*2]=G,u[x*2+1]=P;let k=g.colorCol;if(D)m[x]=.5,e.Lt[S]=.5;else if(k&&!e.N&&k.values){let B=k.values[L];m[x]=B,e.Lt[S]=B,B<e.b&&(e.b=B),B>e.c&&(e.c=B)}else if(k&&e.N&&k.indices&&k.dictionary){let B=k.dictionary[k.indices[L]];e.u.has(B)||(e.u.set(B,e.u.size),e.c=e.u.size-1);let V=e.u.get(B);m[x]=V,e.Lt[S]=V}else m[x]=b,e.Lt[S]=b;if(e.Ht&&g.labelCol){let B=g.labelCol,V=B.valid;!(V!==void 0&&!(V[L>>3]>>(L&7)&1))&&B.indices&&B.dictionary&&e.Ht.set(S,B.dictionary[B.indices[L]])}if(g.sizeCol){let B=g.sizeCol[L];f[x]=B,B<e.mt&&(e.mt=B),B>e.ft&&(e.ft=B)}else if(c){let B=c[L];f[x]=B,B<e.mt&&(e.mt=B),B>e.ft&&(e.ft=B)}else f[x]=0;x++}if(x===0)continue;let v=(y+h)*2*Float32Array.BYTES_PER_ELEMENT;t.L.upload("a_position",u.subarray(0,x*2),v,2);let A=(y+h)*Float32Array.BYTES_PER_ELEMENT;t.L.upload("a_color_value",m.subarray(0,x),A),t.L.upload("a_size_value",f.subarray(0,x),A),e.U[b]=h+x,e.U[b]>e.mr&&(e.mr=e.U[b])}let p=0;for(let b of e.U)p+=b;e.ct=p,t.uploadedCount=p,e.bn.markDirty(),isFinite(e.we)&&e.setZoomBaseDomain(e.we,e.at,e.Be,e.ut)}var Ql=U(()=>{"use strict";Sn();Zl()});function Xt(e,t,n,i,r){let o=e.getContext("2d");o&&(o.save(),o.setTransform(1,0,0,1,0,0),o.scale(r,r),o.font=`11px ${i.fontFamily}`,o.fillStyle=i.Ee,o.textAlign="center",o.textBaseline="middle",o.fillText(t,n.x+n.width/2,n.y+n.height/2),o.restore())}var nr=U(()=>{"use strict"});var re,ot=U(()=>{"use strict";re=class{constructor(t,n,i){d(this,"margins");d(this,"e");d(this,"cssWidth");d(this,"cssHeight");d(this,"H",0);d(this,"K",1);d(this,"J",0);d(this,"ie",1);this.cssWidth=t,this.cssHeight=n;let o=(i.leftExtra??55)+(i.hasYLabel?16:0),l=(i.bottomExtra??24)+(i.hasXLabel?18:0),a=0,u=i.rightExtra??(i.hasLegend?80:16),m=i.originX??0,f=i.originY??0,c=i.cellWidth??t,p=i.cellHeight??n,b=m+o,g=f+a,h=Math.max(1,c-o-u),y=Math.max(1,p-a-l),_=t-(b+h),C=n-(g+y);this.margins={top:g,right:_,bottom:C,left:b},this.e={x:b,y:g,width:h,height:y}}buildProjectionMatrix(t,n,i,r,o,s,l=.02,a=0,u=0){let m=n-t,f=r-i;m===0&&(m=1),f===0&&(f=1);let c=m*l,p=f*l,b=s&&o==="y"&&i>=0,g=s&&o==="y"&&r<=0,h=s&&o==="x"&&t>=0,y=s&&o==="x"&&n<=0;t-=c,n+=c,i-=p,r+=p,b?(i=0,r+=p):g&&(r=0,i-=p),h?(t=0,n+=c):y&&(n=0,t-=c),this.H=t,this.K=n,this.J=i,this.ie=r;let _=2*this.margins.left/this.cssWidth-1,C=1-2*this.margins.right/this.cssWidth,x=2*this.margins.bottom/this.cssHeight-1,v=1-2*this.margins.top/this.cssHeight,A=(C-_)/(n-t),T=(v-x)/(r-i),L=_-A*(t-a),D=x-T*(i-u);return new Float32Array([A,0,0,0,0,T,0,0,0,0,-1,0,L,D,0,1])}R(t,n){let{x:i,y:r,width:o,height:s}=this.e,l=(t-this.H)/(this.K-this.H),a=(n-this.J)/(this.ie-this.J);return{px:i+l*o,py:r+(1-a)*s}}}});function In(e){return e.cells.filter(t=>t.isBottomEdge).map(t=>t.layout)}function Dn(e){return e.cells.filter(t=>t.isLeftEdge).map(t=>t.layout)}function kf(e,t,n,i){if(e<=1)return{cols:1,rows:1};let r=1,o=e,s=1/0,l=e;for(let a=1;a<=e;a++){let u=Math.ceil(e/a),m=Math.max(1,(t-(a-1)*i)/a),f=Math.max(1,(n-(u-1)*i)/u),c=m/f,p=Math.max(c,1/c),b=a*u;(p<s||p===s&&b<l)&&(r=a,o=u,s=p,l=b)}return{cols:r,rows:o}}function Ge(e,t){let n=e.length,{cssWidth:i,cssHeight:r}=t;if(n<=0||i<=0||r<=0)return{cells:[]};let o=t.titleBand??Bf,s=t.hasLegend?t.legendWidth??Gf:0,l=t.xAxis??"cell",a=t.yAxis??"cell",u=l==="none"&&a==="none",m=a==="outer"?If+(t.hasYLabel?Pf:0):0,f=l==="outer"?Df+(t.hasXLabel?Ef:0):0,c=0,p=s,b=m,g=c,h=Math.max(1,i-m-p),y=Math.max(1,r-c-f),_=Math.max(0,t.gap??0),{cols:C,rows:x}=kf(n,h,y,_),v=Math.max(0,C-1)*_,A=Math.max(0,x-1)*_,T=Math.max(1,(h-v)/C),L=Math.max(1,(y-A)/x),D=[];for(let I=0;I<n;I++){let G=Math.floor(I/C),P=I-G*C,S=G===x-1||I+C>=n,k=P===0,B=b+P*(T+_),V=g+G*(L+_),N=V+o,H=B,z=T,K=Math.max(1,L-o),ue=new re(i,r,{hasXLabel:l==="cell"&&t.hasXLabel===!0,hasYLabel:a==="cell"&&t.hasYLabel===!0,hasLegend:!1,leftExtra:a==="cell"?void 0:0,bottomExtra:l==="cell"?void 0:0,rightExtra:u?0:void 0,originX:H,originY:N,cellWidth:z,cellHeight:K}),Se=o>0?{x:H,y:V,width:z,height:o}:void 0;D.push({index:I,label:e[I],layout:ue,titleRect:Se,isLeftEdge:k,isBottomEdge:S})}let M=t.hasLegend?{x:b+h,y:c,width:s,height:y}:void 0,E=l==="outer"?{x:b,y:g+y,width:h,height:f}:void 0;return{cells:D,legendRect:M,outerXAxisRect:E,outerYAxisRect:a==="outer"?{x:0,y:g,width:m,height:y}:void 0}}var If,Df,Pf,Ef,Bf,Gf,$t=U(()=>{"use strict";ot();If=55,Df=24,Pf=16,Ef=18,Bf=18,Gf=96});function Wf(e,t){if(t<=0)return[];let n=new Array(t);for(let i=0;i<t;i++){let r=t===1?.5:i/(t-1),o=Ee(e,r);n[i]=[o[0],o[1],o[2]]}return n}function xe(e,t,n){if(e.length>0){if(e.length>=n)return e.slice(0,n);let i=new Array(n);for(let r=0;r<n;r++)i[r]=e[r%e.length];return i}return Wf(t,n)}var Pn=U(()=>{"use strict";ye()});function Mt(e){e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}function wt(e,t,n,i){e.enable(e.SCISSOR_TEST),e.scissor(Math.round(t.margins.left*n),Math.round(t.margins.bottom*n),Math.round(t.e.width*n),Math.round(t.e.height*n));try{i()}finally{e.disable(e.SCISSOR_TEST)}}function st(e,t,n,i){Mt(e),wt(e,t,n,i)}var En=U(()=>{"use strict"});function Bn(e,t,n){let i=e.gl,r;if(t?.texture){if(r=t.texture,t.lastStops===n)return t}else r=i.createTexture();let o=Bl(n,ea);return i.bindTexture(i.TEXTURE_2D,r),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,ea,1,0,i.RGBA,i.UNSIGNED_BYTE,o),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),{texture:r,lastStops:n}}function ze(e,t,n,i=0){let r=e.gl;r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,t),r.uniform1i(n,i)}var ea,jt=U(()=>{"use strict";ye();ea=256});function Ye(e,t,n,i,r,o=1){if(!e||r.length===0)return;let s=e.getContext("2d");if(!s)return;let l=t.e;s.save(),s.setTransform(1,0,0,1,0,0),s.scale(i,i),s.font=`11px ${n.fontFamily}`;for(let a of r)a.px<l.x||a.px>l.x+l.width||a.py<l.y||a.py>l.y+l.height||(Nf(s,a,l,n),Of(s,a,t,n,o));s.restore()}function Nf(e,t,n,i){e.strokeStyle=i.vt,e.lineWidth=1,e.setLineDash([4,4]),e.beginPath(),e.moveTo(t.px,t.py),t.side==="bottom"?e.lineTo(t.px,n.y+n.height):t.side==="left"?e.lineTo(n.x,t.py):e.lineTo(n.x+n.width,t.py),e.stroke(),e.setLineDash([])}function Of(e,t,n,i,r){let o=n.e,s=e.measureText(t.text).width+8,l=17,a,u;t.side==="bottom"?(a=t.px-s/2,u=o.y+o.height+4):t.side==="left"?(a=o.x-4-s,u=t.py-l/2):(a=o.x+o.width+4,u=t.py-l/2),a=Math.min(Math.max(a,0),Math.max(0,n.cssWidth-s)),u=Math.min(Math.max(u,0),Math.max(0,n.cssHeight-l)),e.globalAlpha=Math.min(1,Math.max(0,r)),e.fillStyle=i.di,e.strokeStyle=i.Yr,e.lineWidth=1,e.beginPath(),e.rect(a,u,s,l),e.fill(),e.stroke(),e.globalAlpha=1,e.fillStyle=i.Xr,e.textAlign="left",e.textBaseline="middle",e.fillText(t.text,a+4,u+l/2+1)}var Gn=U(()=>{"use strict"});function ta(e,t){let n=Math.floor(Math.log10(e)),i=e/Math.pow(10,n),r;return t?i<1.5?r=1:i<3?r=2:i<7?r=5:r=10:i<=1?r=1:i<=2?r=2:i<=5?r=5:r=10,r*Math.pow(10,n)}function J(e,t,n){n<1&&(n=1);let i=ta(t-e,!1),r=ta(i/n,!0),o=Math.ceil(e/r)*r,s=Math.floor(t/r)*r,l=[];for(let a=o;a<=s+r*.001;a+=r)l.push(a);return l}function de(e,t,n){if(!e)return lt;let i=t&&t.length>1?t[1]-t[0]:0;return r=>ir(r,i,n)}function lt(e){if(!Number.isFinite(e))return"-";let t=Math.abs(e);return t===0?"0":t>=1e9?(e/1e9).toFixed(1)+"B":t>=1e6?(e/1e6).toFixed(1)+"M":t>=1e3?(e/1e3).toFixed(1)+"K":Number.isInteger(e)?e.toString():t>=1?e.toFixed(1):e.toFixed(2)}function Zt(e,t,n){let i=`${e}|${n?.timeZone??""}|${n?.hour12??""}`,r=na.get(i);return r||(r=ce().formatter("datetime",{...t,...n}),na.set(i,r)),r}function ia(e,t){return e!==void 0&&e>0?e>=864e5*28?Zt("ym",{year:"numeric",month:"short"},t):e>=864e5?Zt("md",{month:"short",day:"numeric"},t):e>=36e5?Zt("mdh",{month:"short",day:"numeric",hour:"numeric"},t):e>=6e4?Zt("hm",{hour:"numeric",minute:"2-digit"},t):Zt("hms",{hour:"numeric",minute:"2-digit",second:"2-digit"},t):Zt("ymd",{year:"numeric",month:"short",day:"numeric"},t)}function ir(e,t,n){return isNaN(new Date(e).getTime())?lt(e):ia(t,n).format(e)}function ra(e,t,n){let i=ia(t,n).format_strings(new Float64Array(e));for(let r=0;r<e.length;r++)isNaN(new Date(e[r]).getTime())&&(i[r]=lt(e[r]));return i}var na,Re=U(()=>{"use strict";Mn();na=new Map});function pe(e,t,n){e.width=Math.round(t.cssWidth*n),e.height=Math.round(t.cssHeight*n);let i=e.getContext("2d");return i?(i.scale(n,n),i.clearRect(0,0,t.cssWidth,t.cssHeight),i):null}function ae(e,t){let n=e.getContext("2d");return n?(n.setTransform(t,0,0,t,0,0),n):null}var Rt=U(()=>{"use strict"});function rr(e,t,n,i,r,o,s){let l=r==="bottom"?1:-1;e.textAlign="center",e.textBaseline=r==="bottom"?"top":"bottom";let a=l*8;for(let u of n){let m=o(u);m<t.x-1||m>t.x+t.width+1||(e.beginPath(),e.moveTo(m,i),e.lineTo(m,i+l*5),e.stroke(),e.fillText(s(u),m,i+a))}}function or(e,t,n,i,r,o,s){let l=r==="left"?-1:1;e.textAlign=r==="left"?"right":"left",e.textBaseline="middle";let a=l*8;for(let u of n){let m=o(u);m<t.y-1||m>t.y+t.height+1||(e.beginPath(),e.moveTo(i,m),e.lineTo(i+l*5,m),e.stroke(),e.fillText(s(u),i+a,m))}}function qt(e,t,n,i){for(let r of n){let o=Math.round(i(r))+.5;o<t.x||o>t.x+t.width||(e.beginPath(),e.moveTo(o,t.y),e.lineTo(o,t.y+t.height),e.stroke())}}function Kt(e,t,n,i){for(let r of n){let o=Math.round(i(r))+.5;o<t.y||o>t.y+t.height||(e.beginPath(),e.moveTo(t.x,o),e.lineTo(t.x+t.width,o),e.stroke())}}var sr=U(()=>{"use strict"});function Jt(e,t,n){let{e:i}=n,r=Math.max(2,Math.floor(i.width/90)),o=Math.max(2,Math.floor(i.height/60));return{xTicks:J(e.min,e.max,r),yTicks:J(t.min,t.max,o)}}function is(e,t,n,i,r,o){let s=ae(e,o);if(!s)return;let{e:l}=t;s.strokeStyle=r.Sn,s.lineWidth=1,qt(s,l,n,a=>t.R(a,0).px),Kt(s,l,i,a=>t.R(0,a).py)}function oa(e,t,n){return n||de(e.isDate,t,e.dateModifiers)}function sa(e,t,n,i,r,o,s,l,a){let{vt:u,Ee:m,gi:f,fontFamily:c}=s,p=oa(t,n,a);e.strokeStyle=f,e.lineWidth=1,e.beginPath(),e.moveTo(o.x,r),e.lineTo(o.x+o.width,r),e.stroke(),e.fillStyle=u,e.strokeStyle=u,e.font=`11px ${c}`;for(let b of i)rr(e,b.e,n,r,"bottom",g=>b.R(g,0).px,p);l&&t.label&&(e.fillStyle=m,e.font=`13px ${c}`,e.textAlign="center",e.textBaseline="bottom",e.fillText(t.label,l.cx,l.baselineY))}function la(e,t,n,i,r,o,s,l,a){let{vt:u,Ee:m,gi:f,fontFamily:c}=s,p=oa(t,n,a);e.strokeStyle=f,e.lineWidth=1,e.beginPath(),e.moveTo(r,o.y),e.lineTo(r,o.y+o.height),e.stroke(),e.fillStyle=u,e.strokeStyle=u,e.font=`11px ${c}`;for(let b of i)or(e,b.e,n,r,"left",g=>b.R(0,g).py,p);l&&t.label&&(e.fillStyle=m,e.font=`13px ${c}`,e.save(),e.translate(14,l.pivotY),e.rotate(-Math.PI/2),e.textAlign="center",e.textBaseline="bottom",e.fillText(t.label,0,0),e.restore())}function lr(e,t,n,i,r,o,s,l){let a=ae(e,s);if(!a)return;let{e:u}=n;sa(a,t,i,[n],u.y+u.height,u,r,o?{cx:u.x+u.width/2,baselineY:n.cssHeight-2}:null,l)}function ar(e,t,n,i,r,o,s,l){let a=ae(e,s);if(!a)return;let{e:u}=n;la(a,t,i,[n],u.x,u,r,o?{pivotY:u.y+u.height/2}:null,l)}function kn(e,t,n,i,r,o,s,l,a){let u=ae(e,l);u&&sa(u,n,i,r,t.y,t,o,s?{cx:t.x+t.width/2,baselineY:t.y+t.height-2}:null,a)}function Wn(e,t,n,i,r,o,s,l,a){let u=ae(e,l);u&&la(u,n,i,r,t.x+t.width,t,o,s?{pivotY:t.y+t.height/2}:null,a)}var rs=U(()=>{"use strict";Re();Rt();sr()});function ur(e,t){if(t>Nn||t<-Nn)return[NaN,NaN];let n=e*Math.PI*6378137/180,i=t*Math.PI/180,r=6378137*Math.log(Math.tan(Math.PI/4+i/2));return[n,r]}function Qt(e,t){let n=e*180/(Math.PI*6378137),i=Math.atan(Math.exp(t/6378137))*360/Math.PI-90;return[n,i]}function aa(e,t,n){let i=1<<e,r=2*Le/i,o=-Le+t*r,s=o+r,l=Le-n*r,a=l-r;return{xMin:o,yMin:a,xMax:s,yMax:l}}function ua(e,t=256,n=19){if(!isFinite(e)||e<=0)return 0;let i=Math.log2(2*Le/(t*e));return Math.max(0,Math.min(n,Math.floor(i)))}function ma(e,t){let n=1<<t,i=2*Le/n,r=Math.floor((e.xMin+Le)/i),o=Math.floor((e.xMax+Le)/i),s=Math.floor((Le-e.yMax)/i),l=Math.floor((Le-e.yMin)/i),a=[];for(let u=s;u<=l;u++)if(!(u<0||u>=n))for(let m=r;m<=o;m++)m<0||m>=n||a.push({z:t,x:m,y:u});return a}var Le,Nn,On=U(()=>{"use strict";Le=Math.PI*6378137,Nn=85.0511287798066});function Un(e){let t=e.e,n=Math.max(2,Math.floor(t.width/90)),i=Math.max(2,Math.floor(t.height/60)),r=os(e.H),o=os(e.K),s=fa(Qt(0,e.J)[1]),l=fa(Qt(0,e.ie)[1]),a=ca(r,o,n),u=ca(s,l,i),m=da(a),f=da(u);return{xTicks:a.map(c=>c/180*Le),yTicks:u.map(c=>ur(0,c)[1]),formatX:c=>pa(os(c),m,"E","W"),formatY:c=>pa(Qt(0,c)[1],f,"N","S")}}function os(e){return e/Le*180}function fa(e){return Math.max(-Nn,Math.min(Nn,e))}function ca(e,t,n){return!isFinite(e)||!isFinite(t)||t<=e?[]:J(e,t,n)}function da(e){return e.length>1?Math.abs(e[1]-e[0]):1}function pa(e,t,n,i){let r=t>=1?0:Math.min(6,Math.ceil(-Math.log10(t)+1e-9)),o=String(parseFloat(Math.abs(e).toFixed(r)));return parseFloat(o)===0?"0\\xB0":`${o}\\xB0${e>0?n:i}`}var ba=U(()=>{"use strict";Re();On()});function ss(e,t,n,i,r){if(r===0)return{x:e-n/2,y:t,width:n,height:i};if(r===90)return{x:e-i/2,y:t,width:i,height:n};let o=(n+i)/Math.SQRT2;return{x:e-o,y:t,width:o,height:o}}function ls(e,t){return e.x<=t.x+t.width&&t.x<=e.x+e.width&&e.y<=t.y+t.height&&t.y<=e.y+e.height}function ga(e,t){return e.x+e.width+14>t.x+t.width}function as(e,t){return e.x>=t.x&&e.x+e.width<=t.x+t.width&&e.y>=t.y&&e.y+e.height<=t.y+t.height}function Ft(e,t,n){if(n<=0)return"";if(e.measureText(t).width<=n)return t;let i=0,r=t.length;for(;i<r;){let o=i+r+1>>1,s=t.slice(0,o)+"\\u2026";e.measureText(s).width<=n?i=o:r=o-1}return i===0?"":t.slice(0,i)+"\\u2026"}function ha(e,t,n,i){if(i<=0||n<=0)return[];if(e.measureText(t).width<=n)return[t];let r=[],o=t;for(;o.length>0&&r.length<i;){let s=r.length===i-1,l=o.length;for(;l>0&&e.measureText(o.slice(0,l)).width>n;)l--;if(l===0&&(l=1),l===o.length){r.push(o);break}let a=l,u=o.lastIndexOf(" ",l);if(u>0&&(a=u),s){r.push(Ft(e,o,n));break}r.push(o.slice(0,a)),o=o.slice(a).trimStart()}return r.length===1&&r[0].length<=2?[]:r}var mr=U(()=>{"use strict"});function fr(e,t,n,i){let r=[];if(i<=n)return r;let o=n,s=e[n];for(let l=n+1;l<i;l++){let a=e[l];a!==s&&(r.push({startIdx:o,endIdx:l-1,label:t[s]??""}),o=l,s=a)}return r.push({startIdx:o,endIdx:i-1,label:t[s]??""}),r}function Hn(e,t,n){if(n<t)return[];let i=[];for(let r of e){if(r.endIdx<t||r.startIdx>n)continue;let o=r.startIdx<t?t:r.startIdx,s=r.endIdx>n?n:r.endIdx;o===r.startIdx&&s===r.endIdx?i.push(r):i.push({startIdx:o,endIdx:s,label:r.label})}return i}function en(e,t,n,i){let r=0,o=t;for(;r<o;){let l=r+o>>>1;e[l]<n?r=l+1:o=l}let s=r;for(o=t;r<o;){let l=r+o>>>1;e[l]<=i?r=l+1:o=l}return[s,r-1]}function ya(e,t,n){if(t===0)return-1;let i=0,r=t;for(;i<r;){let o=i+r>>>1;e[o]<n?i=o+1:r=o}return i===0?0:i===t?t-1:n-e[i-1]<=e[i]-n?i-1:i}var St=U(()=>{"use strict"});function dr(e,t){return e?e[t]:t}function xa(e,t,n){return e.R(dr(t,n),0).px}function _a(e,t,n){return e.R(0,dr(t,n)).py}function Xf(e,t,n){let i=Math.max(0,n-100);return e*16>i?{size:t*6.62+10,rotation:90}:e*(t*6+10)>i?{size:t*4+20,rotation:45}:{size:Uf,rotation:0}}function Ca(e,t){let n=e.levels.length,i=[];for(let r=0;r<n;r++){let o=e.levels[r];r===n-1?i.push(Xf(e.numRows,o.maxLabelChars,t)):i.push({size:Hf,rotation:0})}return i}function va(e){let t=e.levels.length,n=[],i=6.2;for(let r=0;r<t;r++)if(r===t-1){let o=e.levels[r].maxLabelChars;n.push(Math.max(Vf,o*i+Yf))}else n.push(zf);return n}function Aa(e){let t=0;for(let n of e)t+=n;return t}function Xe(e,t){return e.numRows===0||e.levels.length===0?24:Aa(Ca(e,t).map(n=>n.size))}function nn(e){return e.numRows===0||e.levels.length===0?55:Aa(va(e))}function $f(e,t,n,i){let r=t-e+1;if(r<=0)return[];let o=Math.max(1,Math.floor(n/i));if(r<=o){let a=[];for(let u=e;u<=t;u++)a.push(u);return a}let s=Math.ceil(r/o),l=[];for(let a=e;a<=t;a+=s)l.push(a);return l}function La(e,t){return e.labels[t]??""}function Ta(e,t,n,i,r){let o=i?Math.min(t,n):t,s=i?Math.max(t,n):n;if(r){let[u,m]=en(r,e,o,s);return m<u?null:[u,m]}let l=Math.max(0,Math.ceil(o)),a=Math.min(e-1,Math.floor(s));return a<l?null:[l,a]}function Ma(e,t,n,i,r){let o=[];for(let s of e){let l=n(dr(t,s.startIdx)-.5),a=n(dr(t,s.endIdx)+.5),u=Math.max(i,Math.min(l,a)),m=Math.min(r,Math.max(l,a));m>u&&o.push({run:s,nearEdge:l,farEdge:a,nearClip:u,farClip:m})}return o}function _e(e,t,n,i){if(n.numRows===0||n.levels.length===0)return;let{vt:r,Ee:o,fontFamily:s}=i,{e:l}=t,a=l.y+l.height;e.strokeStyle=r,e.fillStyle=r,e.lineWidth=1,e.font=`${tn}px ${s}`;let u=Ca(n,l.width),m=Ta(n.numRows,t.H,t.K,!1,n.positions);if(!m)return;let[f,c]=m,p=n.levels.length,b=a;for(let h=p-1;h>=0;h--){let y=n.levels[h],_=u[h],C=b;b+=_.size,h===p-1?jf(e,t,y,n.positions,f,c,C,_,s,r):Zf(e,t,y,n.positions,f,c,C,s,r)}let g=n.levelLabels.filter(h=>!!h).join(" / ");g&&(e.fillStyle=o,e.font=`13px ${s}`,e.textAlign="center",e.textBaseline="bottom",e.fillText(g,l.x+l.width/2,t.cssHeight-2))}function jf(e,t,n,i,r,o,s,l,a,u){let{e:m}=t,c=Math.max(40,Math.min(n.maxLabelChars*6.2+8,m.width/2)),p=l.rotation===0?$f(r,o,m.width,c):qf(r,o);e.strokeStyle=u,e.fillStyle=u,e.beginPath();for(let y of p){let _=xa(t,i,y);_<m.x-1||_>m.x+m.width+1||(e.moveTo(_,s),e.lineTo(_,s+cr))}e.stroke(),e.font=`${tn}px ${a}`;let b=s+cr+3,g={x:m.x,width:m.width,y:s,height:9999},h=[];for(let y of p){let _=xa(t,i,y);if(_<m.x-1||_>m.x+m.width+1)continue;let C=La(n,y);if(!C)continue;let x=e.measureText(C).width,v=ss(_,b,x,us,l.rotation);if(as(v,g)){if(l.rotation===0){if(h.some(A=>ls(A,v)))continue}else if(h.some(A=>ga(A,v)))continue;h.push(v),wa(e,C,_,b,l.rotation,"center")}}}function Zf(e,t,n,i,r,o,s,l,a){let{e:u}=t,m=Hn(n.runs,r,o);if(m.length===0)return;let f=Ma(m,i,g=>t.R(g,0).px,u.x,u.x+u.width);if(f.length===0)return;e.strokeStyle=a,e.fillStyle=a,e.beginPath();for(let g of f)e.moveTo(g.nearClip,s+3),e.lineTo(g.farClip,s+3),e.moveTo(g.nearEdge,s),e.lineTo(g.nearEdge,s+3),e.moveTo(g.farEdge,s),e.lineTo(g.farEdge,s+3);e.stroke(),e.font=`${tn}px ${l}`;let c=s+3+4,p=[],b={x:u.x,width:u.width,y:s,height:9999};for(let g of f){let h=(g.nearClip+g.farClip)/2,y=g.run.label;if(!y)continue;let _=g.farClip-g.nearClip-4,C=Ft(e,y,_);if(!C)continue;let x=e.measureText(C).width,v=ss(h,c,x,us,0);as(v,b)&&(p.some(A=>ls(A,v))||(p.push(v),wa(e,C,h,c,0,"center")))}}function qf(e,t){let n=[];for(let i=e;i<=t;i++)n.push(i);return n}function ke(e,t,n,i){if(n.numRows===0||n.levels.length===0)return;let{vt:r,Ee:o,fontFamily:s}=i,{e:l}=t,a=l.x;e.strokeStyle=r,e.fillStyle=r,e.lineWidth=1,e.font=`${tn}px ${s}`;let u=va(n),m=Ta(n.numRows,t.J,t.ie,!0,n.positions);if(!m)return;let[f,c]=m,p=n.levels.length,b=a;for(let h=p-1;h>=0;h--){let y=n.levels[h],_=u[h],C=b;b-=_,h===p-1?Kf(e,t,y,n.positions,f,c,C,s,r):Jf(e,t,y,n.positions,f,c,C,_,s,r)}let g=n.levelLabels.filter(h=>!!h).join(" / ");g&&(e.fillStyle=o,e.font=`13px ${s}`,e.save(),e.translate(14,l.y+l.height/2),e.rotate(-Math.PI/2),e.textAlign="center",e.textBaseline="bottom",e.fillText(g,0,0),e.restore())}function Kf(e,t,n,i,r,o,s,l,a){let{e:u}=t,m=us+4,f=o-r+1,c=Math.max(1,Math.floor(u.height/m)),p=f<=c?1:Math.ceil(f/c);e.strokeStyle=a,e.fillStyle=a,e.beginPath();for(let b=r;b<=o;b+=p){let g=_a(t,i,b);g<u.y-1||g>u.y+u.height+1||(e.moveTo(s-cr,g),e.lineTo(s,g))}e.stroke(),e.font=`${tn}px ${l}`,e.textAlign="right",e.textBaseline="middle";for(let b=r;b<=o;b+=p){let g=_a(t,i,b);if(g<u.y-1||g>u.y+u.height+1)continue;let h=La(n,b);h&&e.fillText(h,s-cr-3,g)}}function Jf(e,t,n,i,r,o,s,l,a,u){let{e:m}=t,f=Hn(n.runs,r,o);if(f.length===0)return;let c=Ma(f,i,b=>t.R(0,b).py,m.y,m.y+m.height);if(c.length===0)return;e.strokeStyle=u,e.fillStyle=u;let p=s-3;e.beginPath();for(let b of c)e.moveTo(p,b.nearClip),e.lineTo(p,b.farClip),e.moveTo(p,b.nearEdge),e.lineTo(s,b.nearEdge),e.moveTo(p,b.farEdge),e.lineTo(s,b.farEdge);e.stroke(),e.font=`${tn}px ${a}`,e.textAlign="right",e.textBaseline="middle";for(let b of c){let g=(b.nearClip+b.farClip)/2,h=b.run.label;if(!h)continue;let y=l-6,_=Ft(e,h,y);_&&e.fillText(_,p-3,g)}}function wa(e,t,n,i,r,o){if(r===0){e.textAlign=o==="end"?"right":"center",e.textBaseline="top",e.fillText(t,n,i);return}e.save(),e.translate(n,i),e.rotate(-r*Math.PI/180),e.textAlign="right",e.textBaseline="middle",e.fillText(t,-2,0),e.restore()}var Uf,Hf,cr,tn,us,Vf,zf,Yf,rn=U(()=>{"use strict";mr();St();Uf=25,Hf=22,cr=5,tn=11,us=14,Vf=55,zf=60,Yf=10});function Qf(e){return`rgb(${Math.round(e[0]*255)},${Math.round(e[1]*255)},${Math.round(e[2]*255)})`}function at(e,t,n,i,r={}){return{entryCount:n,boxWidth:()=>{let o=e?.getContext("2d");if(!o)return 0;o.save();let s=0,l=0;o.font=`${r.fontPx??11}px ${t.fontFamily}`;for(let m of i())if(s=Math.max(s,o.measureText(m).width),++l>=ec)break;let a=0;r.title&&(o.font=`bold 10px ${t.fontFamily}`,a=o.measureText(r.title).width+Jo),o.restore();let u=r.leading??Sl;return Math.ceil(Math.max(a,u+s+Ko))}}}function Dt(e,t,n,i=lt,r){return at(e,t,0,()=>[i(n.max),i((n.min+n.max)/2),i(n.min)],{title:r,leading:Ra+Fa,fontPx:10})}function br(e,t,n,i,r=1){return e.save(),e.fillStyle=n.backgroundColor,e.strokeStyle=n.sr,e.lineWidth=1,e.beginPath(),e.rect(t.x+.5,t.y+.5,t.width-1,t.height-1),e.globalAlpha=Math.min(1,Math.max(0,r)),e.fill(),e.globalAlpha=1,e.stroke(),e.beginPath(),e.moveTo(t.x+.5,t.y+nt+.5),e.lineTo(t.x+t.width-.5,t.y+nt+.5),e.stroke(),i&&(e.fillStyle=n.dn,e.font=`bold 10px ${n.fontFamily}`,e.textAlign="left",e.textBaseline="middle",e.fillText(It(e,i,Math.max(0,t.width-Jo)),t.x+8,t.y+nt/2+.5)),e.restore(),{x:t.x+Fl,y:t.y+nt+Xi/2,width:Math.max(0,t.width-Ko),height:Math.max(0,t.height-nt-Xi)}}function ms(e,t,n,i,r){if(i<=t.height)return;let o=t.x+t.width-pr,s=Math.max(20,t.height/i*t.height),l=t.height-s,a=i-t.height,u=t.y+(a>0?n/a*l:0);e.save(),e.fillStyle=r.sr,e.fillRect(o,t.y,pr,t.height),e.fillStyle=r.dn,e.fillRect(o,u,pr,s),e.restore()}function It(e,t,n){if(n<=0)return"";if(e.measureText(t).width<=n)return t;let i=0,r=t.length;for(;i<r;){let o=Math.ceil((i+r)/2);e.measureText(t.slice(0,o)+"\\u2026").width<=n?i=o:r=o-1}return i>0?t.slice(0,i)+"\\u2026":"\\u2026"}function on(e,t,n,i,r,o,s){let l={x:t.e.x+t.e.width+12,y:t.margins.top+20,width:Math.max(1,t.cssWidth-t.e.x-t.e.width-12),height:Math.max(1,t.e.height)};$e(e,l,n,i,r,o,s&&{...s,sidebarGutter:t.margins.right})}function $e(e,t,n,i,r,o=lt,s){let l=e.getContext("2d");if(!l)return;let a=r.dn,u=r.sr,m=r.fontFamily,f=s?.mode==="floating",c,p,b,g=t,h=Ra;f?(g=br(l,t,r,n.label,s?.opacity),c=g.x,p=g.y+4,b=Math.max(8,g.height-12)):(c=t.x,p=t.y,b=Math.min(120,t.height*.4),l.fillStyle=a,l.font=`9px ${m}`,l.textAlign="left",l.textBaseline="bottom",l.fillText(n.label,c,p-4));let y=n.max,_=n.min,C=l.createLinearGradient(0,p,0,p+b),x=16;for(let T=0;T<=x;T++){let L=T/x,D=y+L*(_-y),M=Lt(D,n.min,n.max),E=Ee(i,M);C.addColorStop(L,Qf(E))}l.fillStyle=C,l.fillRect(c,p,h,b),l.strokeStyle=u,l.lineWidth=1,l.strokeRect(c,p,h,b),l.fillStyle=a,l.font=`10px ${m}`,l.textAlign="left",l.textBaseline="middle";let v=c+h+Fa,A=Math.max(0,g.x+g.width-v);if(l.fillText(It(l,o(n.max),A),v,p+2),l.fillText(It(l,o((n.min+n.max)/2),A),v,p+b/2),l.fillText(It(l,o(n.min),A),v,p+b-2),n.min<0&&n.max>0){let T=(n.max-0)/(n.max-n.min),L=p+T*b;l.strokeStyle=a,l.lineWidth=1,l.beginPath(),l.moveTo(c+h,L),l.lineTo(c+h+4,L),l.stroke(),l.fillStyle=a,l.fillText("0",v,L)}s&&s.legend.setPainted({mode:s.mode,box:t,content:g,contentHeight:Math.min(g.height,b+8),sidebarGutter:s.sidebarGutter})}function gr(e,t,n,i,r,o){let s={x:t.e.x+t.e.width+12,y:t.margins.top+10,width:Math.max(1,t.cssWidth-t.e.x-t.e.width-12),height:Math.max(1,t.e.height)};Pt(e,s,n,i,r,o&&{...o,sidebarGutter:t.margins.right})}function Pt(e,t,n,i,r,o){let s=e.getContext("2d");if(!s)return;if(n.size===0){o?.legend.clearPainted();return}let l=r.dn,a=r.fontFamily,u=o?.mode==="floating",m=t;u&&(m=br(s,t,r,o?.title??"Legend",o?.opacity));let f=10,c=wn,p=n.size*c,b=o?o.legend.clampScroll(m.height,p):0,g=p>m.height,h=Math.max(0,m.width-f-6-(g?pr+4:0));s.save(),s.beginPath(),s.rect(m.x,m.y,m.width,m.height),s.clip(),s.font=`11px ${a}`,s.textAlign="left",s.textBaseline="middle";let y=Math.floor(b/c),_=m.x,C=0,x=m.y+c/2+y*c-b;for(let[v,A]of n){if(C<y){C++;continue}if(x-c/2>=m.y+m.height)break;let T=i[A]??i[A%i.length]??[0,0,0];s.fillStyle=`rgb(${Math.round(T[0]*255)},${Math.round(T[1]*255)},${Math.round(T[2]*255)})`,s.fillRect(_,x-f/2,f,f),s.fillStyle=l,s.fillText(It(s,v,h),_+f+6,x),x+=c,C++}s.restore(),ms(s,m,b,p,r),o&&o.legend.setPainted({mode:o.mode,box:t,content:m,contentHeight:p,sidebarGutter:o.sidebarGutter})}var pr,Ra,Fa,ec,Vn=U(()=>{"use strict";Re();Ve();ye();pr=4,Ra=16,Fa=5;ec=64});function ut(e){return isNaN(e)?0:e}function zn(e){return e.N?e.u.size:0}function Sa(e,t){let n=e.s??void 0;return e.N?at(e.l,t,e.u.size,()=>e.u.keys(),{title:n}):Dt(e.l,t,{min:e.b,max:e.c},e.s?e.getColumnFormatter(e.s,"value"):void 0,n)}function Ia(e,t){let n=t.gl,i=t.dpr,r=n.canvas.width/i,o=n.canvas.height/i;if(r<=0||o<=0)return;let s=e.w.length>0,l=e.W.facet_mode,a=s&&l==="grid";e.computeEffectiveFacetFlags();let u=e.s!==""&&e.b<e.c,m=a&&e.W.zoom_mode==="independent",f;if(e._&&!m?f=e._.getVisibleDomain():f={xMin:e.we,xMax:e.at,yMin:e.Be,yMax:e.ut},!isFinite(f.xMin)||!isFinite(f.yMin))return;let c=e.A(),p=c.Ve,b=e.ot[e.et]||"",g=e.ot[e.Ze]||"",h=b==="date"||b==="datetime",y=g==="date"||g==="datetime",_=e.N,C=!_&&!e.s,x=c.O;if(_||C){let v=C?Math.max(1,e.w.length):Math.max(1,e.u.size);if(e.Si&&e.pr===p&&e.br===v)x=e.Si;else{let A=xe(p,c.O,v);x=El(A),e.Si=x,e.pr=p,e.br=v}}else e.Si=null,e.pr=null,e.br=-1;e.me=Bn(t,e.me,x),a?ic(e,t,f,c,{xIsDate:h,yIsDate:y,cssWidth:r,cssHeight:o}):(e.g=null,nc(e,t,f,c,{xIsDate:h,yIsDate:y,cssWidth:r,cssHeight:o,hasColorCol:u})),e.Me(()=>je(e))}function hr(e,t,n,i){return{min:t,max:n,label:e.et||(e.uo?"Row":e.Xe||""),isDate:i,dateModifiers:i?e.getDateModifiers(e.Xe):void 0}}function yr(e,t,n,i){return{min:t,max:n,label:e.Ze||e.Ge,isDate:i,dateModifiers:i?e.getDateModifiers(e.Ge):void 0}}function xr(e,t){let n=0;for(let r of e)r.length>n&&(n=r.length);return{levels:[{labels:e.slice(),runs:[],maxLabelChars:n}],numRows:e.length,levelLabels:[t]}}function tc(e,t,n,i,r,o,s,l,a){if(e.Ye&&e.dt){let u=ae(t,a);u&&_e(u,n,e.dt,l)}else lr(t,i,n,o,l,!0,a,e.getColumnFormatter(e.Xe,"tick"));if(e.Re&&e.pt){let u=ae(t,a);u&&ke(u,n,e.pt,l)}else ar(t,r,n,s,l,!0,a,e.getColumnFormatter(e.Ge,"tick"))}function nc(e,t,n,i,r){let o=t.gl,{cssWidth:s,cssHeight:l,xIsDate:a,yIsDate:u,hasColorCol:m}=r;e.dt=e.Ye&&e.gn.length>0?xr(e.gn,e.et||e.Xe||""):null,e.pt=e.Re&&e.hn.length>0?xr(e.hn,e.Ze||e.Ge||""):null;let f=it(e.t,m,80,zn(e)),c=55+(e.Ze?16:0),p=Math.max(1,s-c-f),b=e.pt?nn(e.pt):void 0,g=e.dt?Xe(e.dt,p):void 0,h=e.Vt==="map",y=h&&!e.t.numeric_axes,_=new re(s,l,y?{hasXLabel:!1,hasYLabel:!1,hasLegend:m,leftExtra:0,bottomExtra:0,rightExtra:m&&le(e.t,zn(e))==="sidebar"?we(e.t,80):0}:{hasXLabel:!!e.et,hasYLabel:!!e.Ze,hasLegend:m,leftExtra:b,bottomExtra:g,rightExtra:f});e.f=_,e._&&e._.updateLayout(_);let C=_.buildProjectionMatrix(n.xMin,n.xMax,n.yMin,n.yMax,void 0,void 0,void 0,ut(e.D),ut(e.P)),x=hr(e,n.xMin,n.xMax,a),v=yr(e,n.yMin,n.yMax,u),A=Jt(x,v,_),T=e.Ye?[]:A.xTicks,L=e.Re?[]:A.yTicks,D=t.dpr,M=e.ne;M&&!h?e.Me(()=>{pe(M,_,D),is(M,_,T,L,i,D)}):M&&h&&e.Me(()=>pe(M,_,D)),st(o,_,t.dpr,()=>{h&&e.renderBackground(t,_,C,n,ut(e.D),ut(e.P)),e.glyph.draw(e,t,C)}),e.oe=x,e.Q=v,e.On=T,e.fe=L,e.Ii=i.O,e.Di=m}function ic(e,t,n,i,r){let o=t.gl,{cssWidth:s,cssHeight:l,xIsDate:a,yIsDate:u}=r;e.dt=e.Ye&&e.gn.length>0?xr(e.gn,e.et||e.Xe||""):null,e.pt=e.Re&&e.hn.length>0?xr(e.hn,e.Ze||e.Ge||""):null;let m=e.w.map(M=>M.prefix),f=e.N&&e.u.size>1,c=!!e.s&&!e.N&&e.b<e.c,p=f||c,b=e.Vt==="map",g=b&&!e.t.numeric_axes,h=Ge(m,{cssWidth:s,cssHeight:l,xAxis:g?"none":e.xi?"outer":"cell",yAxis:g?"none":e._i?"outer":"cell",hasLegend:p&&le(e.t,zn(e))==="sidebar",legendWidth:we(e.t,96),hasXLabel:!g&&!!e.et,hasYLabel:!g&&!!e.Ze,gap:e.W.facet_padding});if(e.g=h,h.cells.length>1){let M=h.cells[0].layout.e;for(let E=1;E<h.cells.length;E++){let w=h.cells[E].layout.e;if(w.width!==M.width||w.height!==M.height){console.warn(`facet-grid: cell ${E} size (${w.width}\\xD7${w.height}) differs from cell 0 (${M.width}\\xD7${M.height})`);break}}}e.f=h.cells[0]?.layout??null,e.syncFacetZoomLayouts(h.cells);let y=e.W.zoom_mode==="independent",_=hr(e,n.xMin,n.xMax,a),C=yr(e,n.yMin,n.yMax,u),x=h.cells[0]?.layout,v=x?Jt(_,C,x):{xTicks:[],yTicks:[]},A=e.Ye?[]:v.xTicks,T=e.Re?[]:v.yTicks,L=t.dpr,D=e.ne;D&&x&&e.Me(()=>pe(D,x,L)),Mt(o);for(let M=0;M<h.cells.length;M++){let E=h.cells[M],w=e.getZoomControllerForFacet(M),I=y&&w?w.getVisibleDomain():n,G=E.layout.buildProjectionMatrix(I.xMin,I.xMax,I.yMin,I.yMax,void 0,void 0,void 0,ut(e.D),ut(e.P));D&&!b&&e.Me(()=>{let P=y?Jt(hr(e,I.xMin,I.xMax,a),yr(e,I.yMin,I.yMax,u),E.layout).xTicks:A,S=y?Jt(hr(e,I.xMin,I.xMax,a),yr(e,I.yMin,I.yMax,u),E.layout).yTicks:T;is(D,E.layout,P,S,i,L)}),wt(o,E.layout,t.dpr,()=>{b&&e.renderBackground(t,E.layout,G,I,ut(e.D),ut(e.P)),e.glyph.drawSeries(e,t,G,M)})}e.oe=_,e.Q=C,e.On=A,e.fe=T,e.Ii=i.O,e.Di=p}function je(e){rc(e),e.presentOverlay()}function rc(e){!e.l||!e.f||!e.oe||!e.Q||!e.i||(pe(e.l,e.f,e.i.dpr),e.g?sc(e):oc(e))}function oc(e){let t=e.f,n=e.A(),i=e.i?.dpr??1;if(e.Vt==="map"){if(e.t.numeric_axes){let l=Un(t);lr(e.l,e.oe,t,l.xTicks,n,!!e.et,i,l.formatX),ar(e.l,e.Q,t,l.yTicks,n,!!e.Ze,i,l.formatY)}e.renderMapChrome(e.l,t,n,i)}else tc(e,e.l,t,e.oe,e.Q,e.On,e.fe,n,i);let o=le(e.t,zn(e)),s=!1;if(e.Di&&o!=="none"){let l=e.Ii??n.O,a=o==="floating",u={mode:a?"floating":"sidebar",legend:e.I,title:e.s??void 0,opacity:e.t.legend_opacity},m=a?e.I.floatingBox(e.t,t.cssWidth,t.cssHeight,Sa(e,n)):null;if(e.N&&e.u.size>0){let f=xe(n.Ve,l,e.u.size);m?Pt(e.l,m,e.u,f,n,u):gr(e.l,t,e.u,f,n,u),s=!0}else if(e.s){let f={min:e.b,max:e.c,label:e.s},c=e.getColumnFormatter(e.s,"value");m?$e(e.l,m,f,l,n,c,u):on(e.l,t,f,l,n,c,u),s=!0}}s||e.I.clearPainted(),Da(e,e.l,t,0,1),e.se>=0&&e.Z&&e.q&&uc(e,e.l,t)}function sc(e){let t=e.g,n=e.l,i=e.A(),r=e.i?.dpr??1,o=e.On,s=e.fe,l=e.oe,a=e.Q,u=e.Vt==="map",m=e.xi&&!e.Ye,f=e._i&&!e.Re,c=e.W.zoom_mode==="independent",p=u&&e.t.numeric_axes,b=p&&t.cells.length>0?Un(t.cells[0].layout):null;u&&e.renderMapChrome(n,e.f,i,r),(!u||b)&&m&&t.outerXAxisRect&&kn(n,t.outerXAxisRect,l,b?b.xTicks:o,In(t),i,!!e.et,r,b?b.formatX:e.getColumnFormatter(e.Xe,"tick")),(!u||b)&&f&&t.outerYAxisRect&&Wn(n,t.outerYAxisRect,a,b?b.yTicks:s,Dn(t),i,!!e.Ze,r,b?b.formatY:e.getColumnFormatter(e.Ge,"tick"));for(let C=0;C<t.cells.length;C++){let x=t.cells[C],v=c?e.getZoomControllerForFacet(C):null,A=v?v.getVisibleDomain():null,T=A?{...l,min:A.xMin,max:A.xMax}:l,L=A?{...a,min:A.yMin,max:A.yMax}:a,D=p?Un(x.layout):null,M=D||(c?Jt(T,L,x.layout):{xTicks:o,yTicks:s});if((!u||D)&&!m)if(e.Ye&&e.dt){let E=ae(n,r);E&&_e(E,x.layout,e.dt,i)}else lr(n,T,x.layout,M.xTicks,i,!!e.et,r,D?D.formatX:e.getColumnFormatter(e.Xe,"tick"));if((!u||D)&&!f)if(e.Re&&e.pt){let E=ae(n,r);E&&ke(E,x.layout,e.pt,i)}else ar(n,L,x.layout,M.yTicks,i,!!e.Ze,r,D?D.formatY:e.getColumnFormatter(e.Ge,"tick"));x.titleRect&&Xt(n,x.label,x.titleRect,i,r),Da(e,n,x.layout,C,C+1)}let g=le(e.t,zn(e)),h=g==="floating",y=h?e.I.floatingBox(e.t,e.f.cssWidth,e.f.cssHeight,Sa(e,i)):t.legendRect,_=!1;if(e.Di&&g!=="none"&&y){let C=e.Ii??i.O,x={mode:h?"floating":"sidebar",legend:e.I,title:e.s??void 0,sidebarGutter:h?void 0:t.legendRect?.width,opacity:e.t.legend_opacity};if(e.N&&e.u.size>0){let v=xe(i.Ve,C,Math.max(1,e.u.size));Pt(n,y,e.u,v,i,x),_=!0}else e.s&&($e(n,h?y:{x:y.x,y:y.y+20,width:y.width,height:y.height-20},{min:e.b,max:e.c,label:e.s},C,i,e.getColumnFormatter(e.s,"value"),x),_=!0)}if(_||e.I.clearPainted(),e.se>=0&&e.Z&&e.q){let C=isNaN(e.D)?0:e.D,x=isNaN(e.P)?0:e.P,v=e.Z[e.se]+C,A=e.q[e.se]+x,T=lc(e,e.se),L=e.glyph.tooltipOptions(),D=Pa(e,L),M=ie(e.t),E=e.V.grid??[];for(let w=0;w<t.cells.length;w++){let I=t.cells[w],G=w===T,P=I.layout.R(v,A),S=I.layout.e;if(P.px<S.x||P.px>S.x+S.width||P.py<S.y||P.py>S.y+S.height)continue;G&&D&&Ye(n,I.layout,i,r,Ea(e,I.layout,P,v,A),M.opacity);let k=e.W.coordinated_tooltip;He(n,P,G||k?E:[],I.layout,i,r,{...M,crosshair:L.crosshair&&(!G||!D),highlightRadius:G?L.highlightRadius:0})}}}function lc(e,t){return e.F<=0?0:Math.floor(t/e.F)}function Da(e,t,n,i,r){if(!e.Ht||!e.Z||!e.q)return;let o=e.Ht.dictionary,s=e.Ht.data,l=e.Z,a=e.q,u=isNaN(e.D)?0:e.D,m=isNaN(e.P)?0:e.P,f=e.F;if(f<=0)return;let c=0;for(let _=i;_<r;_++)c+=e.U[_]??0;if(c===0)return;let p=e.i?.dpr??1,b=ae(t,p);if(!b)return;let g=e.A(),h=n.e,y=Math.max(1,Math.ceil(c/ac));b.save(),b.font=`11px ${g.fontFamily}`,b.fillStyle=g.Ee,b.textAlign="left",b.textBaseline="middle";for(let _=i;_<r;_++){let C=e.U[_]??0,x=_*f;for(let v=0;v<C;v+=y){let A=x+v,T=s[A];if(T<0)continue;let{px:L,py:D}=n.R(l[A]+u,a[A]+m);L<h.x||L>h.x+h.width||D<h.y||D>h.y+h.height||b.fillText(o[T],L+8,D-4)}}b.restore()}function uc(e,t,n){let i=e.se;if(i<0||!e.Z||!e.q)return;let r=isNaN(e.D)?0:e.D,o=isNaN(e.P)?0:e.P,s=e.Z[i]+r,l=e.q[i]+o,a=n.R(s,l),u=e.V.grid??[],m=e.A(),f=e.i?.dpr??1,c=e.glyph.tooltipOptions(),p=Pa(e,c);p&&Ye(t,n,m,f,Ea(e,n,a,s,l),e.t.tooltip_opacity),He(t,a,u,n,m,f,{...ie(e.t),crosshair:c.crosshair&&!p,highlightRadius:c.highlightRadius})}function Pa(e,t){return t.axisIndicators&&(e.Vt!=="map"||!!e.t.numeric_axes)}function Ea(e,t,n,i,r){let o,s,l=e.getColumnFormatter(e.Xe,"tick"),a=e.getColumnFormatter(e.Ge,"tick");if(e.Vt==="map"){let u=Un(t),[m,f]=Qt(i,r);o=l?l(m):u.formatX(i),s=a?a(f):u.formatY(r)}else{let u=l??de(e.oe?.isDate,e.On,e.oe?.dateModifiers),m=a??de(e.Q?.isDate,e.fe,e.Q?.dateModifiers);o=u(i),s=m(r)}return[{side:"bottom",px:n.px,py:n.py,text:o},{side:"left",px:n.px,py:n.py,text:s}]}var ac,fs=U(()=>{"use strict";nr();ot();$t();Pn();ye();En();jt();zt();he();Gn();rs();Rt();ba();On();Re();rn();Vn();Ve();ac=5e3});function mc(e){if(!e.bn.isDirty||!e.Z||!e.q)return;let t=e.Z,n=e.q,i=Math.max(1,e.w.length),r=e.F,o=isNaN(e.D)?0:e.D,s=isNaN(e.P)?0:e.P;e.bn.rebuild({xMin:e.we-o,xMax:e.at-o,yMin:e.Be-s,yMax:e.ut-s},e.ct,l=>{for(let a=0;a<i;a++){let u=e.U[a]??0,m=a*r;for(let f=0;f<u;f++)l(m+f,t[m+f],n[m+f])}})}function _r(e,t,n){if(!e.Z||!e.q)return;let{layout:i,facetIdx:r}=fc(e,t,n);if(!i){Ba(e);return}let o=i.e;if(t<o.x||t>o.x+o.width||n<o.y||n>o.y+o.height){Ba(e);return}let s=i.H,l=i.K,a=i.J,u=i.ie,m=s+(t-o.x)/o.width*(l-s),f=u-(n-o.y)/o.height*(u-a),c=o.width/(l-s),p=o.height/(u-a),b=isNaN(e.D)?0:e.D,g=isNaN(e.P)?0:e.P,h=m-b,y=f-g,_=r<0?cc(e,h,y,c,p):dc(e,r,h,y,c,p);if(_!==e.se||r!==e.Un){if(e.se=_,e.Un=r,_>=0){let C=e.V.beginHover(_);e.glyph.buildTooltipLines(e,_).then(x=>{e.V.commitHover(C,x)&&je(e)})}else e.V.clearHover();je(e)}}function Ba(e){(e.se!==-1||e.Un!==-1)&&(e.se=-1,e.Un=-1,je(e))}function fc(e,t,n){if(e.g){let i=e.g.cells;for(let r=0;r<i.length;r++){let o=i[r].layout.e;if(t>=o.x&&t<=o.x+o.width&&n>=o.y&&n<=o.y+o.height)return{layout:i[r].layout,facetIdx:r}}return{layout:null,facetIdx:-1}}return{layout:e.f,facetIdx:-1}}function cc(e,t,n,i,r){mc(e);let o=e.bn.query(t,n,Yn,i,r,e.Z,e.q);if(o>=0)return o;let s=Yn*Yn,l=Math.max(1,e.w.length),a=e.F,u=e.Z,m=e.q;for(let f=0;f<l;f++){let c=e.U[f]??0,p=f*a;for(let b=0;b<c;b++){let g=p+b,h=(u[g]-t)*i,y=(m[g]-n)*r,_=h*h+y*y;_<s&&(s=_,o=g)}}return o}function dc(e,t,n,i,r,o){let s=e.U[t]??0;if(s===0)return-1;let l=e.F,a=t*l,u=e.Z,m=e.q,f=Yn*Yn,c=-1;for(let p=0;p<s;p++){let b=a+p,g=(u[b]-n)*r,h=(m[b]-i)*o,y=g*g+h*h;y<f&&(f=y,c=b)}return c}function cs(e,t,n){if(e.Hn!==t&&e.v.dismiss(),e.Hn=t,t<0||!e.Z||!e.q)return;let i=pc(e,t);if(!i)return;let r=isNaN(e.D)?0:e.D,o=isNaN(e.P)?0:e.P,s=i.R(e.Z[t]+r,e.q[t]+o),l=e.V.beginPin();e.glyph.buildTooltipLines(e,t).then(a=>{e.V.isPinFresh(l)&&e.Hn===t&&a.length!==0&&e.v.pin(a,s,i,ie(e.t),n)}),e.se=-1,e.Un=-1,je(e)}function pc(e,t){if(e.g&&e.F>0){let n=Math.floor(t/e.F),i=e.g.cells[n];if(i)return i.layout}return e.f}function Ga(e,t){if(t<0||!e.Z||!e.q)return!1;if(e.F>0){let n=Math.floor(t/e.F);return t%e.F<(e.U[n]??0)}return t<e.ct}function ka(e){e.v.dismiss(),e.Hn=-1}var Yn,Wa=U(()=>{"use strict";fs();he();Yn=24});var sn,ds=U(()=>{"use strict";sn=class{constructor(){d(this,"grid",null);d(this,"hoveredTarget",null);d(this,"gr",0);d(this,"hr",0)}beginHover(t){return this.grid=null,this.hoveredTarget=t,++this.gr}commitHover(t,n){return t!==this.gr?!1:(this.grid=n,!0)}clearHover(){this.grid=null,this.hoveredTarget=null,this.gr++}beginPin(){return++this.hr}isPinFresh(t){return t===this.hr}invalidatePin(){this.hr++}}});function Z(e,t,n,i,r,o){let s=e.shaders.getOrCreate(t,n,i),l=e.gl,a={program:s};for(let u of r)a[u]=l.getUniformLocation(s,u);for(let u of o)a[u]=l.getAttribLocation(s,u);return a}var be=U(()=>{"use strict"});async function ln(e,t){let n=[];if(!e.Ut||!e.ze)return n;let i=e.Ut[t];if(i<0)return n;if(e.w.length>0&&e.F>0){let s=Math.floor(t/e.F),l=e.w[s];l?.prefix&&n.push([l.prefix])}let r=await e.ze.fetchRow(i),o=e.w.length>0&&e.F>0?e.w[Math.floor(t/e.F)]?.prefix??null:null;for(let[s,l]of r){if(l==null)continue;let a=s;if(o!==null){let u=`${o}|`;if(!s.startsWith(u))continue;a=s.substring(u.length)}else if(s.includes("|"))continue;if(typeof l=="number"){let u=e.getColumnFormatter(s,"value")(l);n.push([a,u])}else n.push([a,String(l)])}return n}var Cr=U(()=>{"use strict"});function bc(e,t,n,i,r){if(t.uniformMatrix4fv(e.u_projection,!1,n),t.uniform1f(e.u_point_size,i.t.point_size_px*r),i.b>=i.c)t.uniform2f(e.u_color_range,0,0);else if(i.s&&!i.N){let[s,l]=qi(i.b,i.c);t.uniform2f(e.u_color_range,s,l)}else t.uniform2f(e.u_color_range,i.b,i.c);i.mt<i.ft?t.uniform2f(e.u_size_range,i.mt,i.ft):t.uniform2f(e.u_size_range,0,0);let o=Math.min(i.t.point_size_px,3);t.uniform2f(e.u_point_size_range,Math.max(2*r,i.t.point_size_px/o*r),i.t.point_size_px*o*r)}function Na(e,t,n,i){let r=n.gl;if(!t.me)return!1;r.useProgram(e.program),bc(e,r,i,t,n.dpr),ze(n,t.me.texture,e.u_gradient_lut,0);let o=n.L.peek("a_position"),s=n.L.peek("a_color_value"),l=n.L.peek("a_size_value");return!o||!s||!l?!1:(r.bindBuffer(r.ARRAY_BUFFER,o.buffer),r.enableVertexAttribArray(e.a_position),r.vertexAttribPointer(e.a_position,2,r.FLOAT,!1,0,0),r.bindBuffer(r.ARRAY_BUFFER,s.buffer),r.enableVertexAttribArray(e.a_color_value),r.vertexAttribPointer(e.a_color_value,1,r.FLOAT,!1,0,0),r.bindBuffer(r.ARRAY_BUFFER,l.buffer),r.enableVertexAttribArray(e.a_size_value),r.vertexAttribPointer(e.a_size_value,1,r.FLOAT,!1,0,0),!0)}var an,ps=U(()=>{"use strict";jt();ye();be();Cr();Eo();Bo();an=class{constructor(){d(this,"name","point");d(this,"h",null)}ensureProgram(t,n){this.h||(this.h=Z(n,"scatter",di,pi,["u_projection","u_point_size","u_color_range","u_gradient_lut","u_size_range","u_point_size_range"],["a_position","a_color_value","a_size_value"]))}draw(t,n,i){let r=this.h;if(!r||!Na(r,t,n,i))return;let o=n.gl,s=Math.max(1,t.w.length),l=t.F;for(let a=0;a<s;a++){let u=t.U[a]??0;u<=0||o.drawArrays(o.POINTS,a*l,u)}}drawSeries(t,n,i,r){let o=this.h;if(!o||!Na(o,t,n,i))return;let s=t.U[r]??0;if(s<=0)return;let l=n.gl,a=t.F;l.drawArrays(l.POINTS,r*a,s)}buildTooltipLines(t,n){return ln(t,n)}tooltipOptions(){return{crosshair:!0,highlightRadius:6,axisIndicators:!0}}destroy(t){this.h=null}}});function ee(e){let t=e.gl;if(e.isWebGL2){let i=t;return{setDivisor(r,o){r<0||i.vertexAttribDivisor(r,o)},drawArraysInstanced(r,o,s,l){i.drawArraysInstanced(r,o,s,l)}}}let n=t.getExtension("ANGLE_instanced_arrays");return{setDivisor(i,r){i<0||n?.vertexAttribDivisorANGLE(i,r)},drawArraysInstanced(i,r,o,s){n?.drawArraysInstancedANGLE(i,r,o,s)}}}function mt(e){let t=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,1,2,3]),e.STATIC_DRAW),t}function vr(e){let t=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),t}function ft(e,t,n,i,r,o=0){if(n<0)return!0;let s=e.L.peek(i);if(!s)return!1;let l=e.gl;return l.bindBuffer(l.ARRAY_BUFFER,s.buffer),l.enableVertexAttribArray(n),l.vertexAttribPointer(n,r,l.FLOAT,!1,0,o*r*Float32Array.BYTES_PER_ELEMENT),t.setDivisor(n,1),!0}var We=U(()=>{"use strict"});function Oa(e,t,n,i){let r=n.gl;if(!t.me)return!1;let o=n.dpr;if(r.useProgram(e.program),r.uniformMatrix4fv(e.u_projection,!1,i),r.uniform2f(e.u_resolution,r.canvas.width,r.canvas.height),r.uniform1f(e.u_line_width,t.t.line_width_px*o),t.b>=t.c)r.uniform2f(e.u_color_range,0,0);else if(t.s&&!t.N){let[a,u]=qi(t.b,t.c);r.uniform2f(e.u_color_range,a,u)}else r.uniform2f(e.u_color_range,t.b,t.c);ze(n,t.me.texture,e.u_gradient_lut,0);let s=ee(n),{setDivisor:l}=s;return r.bindBuffer(r.ARRAY_BUFFER,e.cornerBuffer),r.enableVertexAttribArray(e.a_corner),r.vertexAttribPointer(e.a_corner,1,r.FLOAT,!1,0,0),l(e.a_corner,0),r.enableVertexAttribArray(e.a_start),l(e.a_start,1),r.enableVertexAttribArray(e.a_end),l(e.a_end,1),r.enableVertexAttribArray(e.a_color_start),l(e.a_color_start,1),r.enableVertexAttribArray(e.a_color_end),l(e.a_color_end,1),!0}function Ua(e,t,n,i){let r=t.U[i]??0;if(r<2)return;let o=n.gl,s=t.F,l=2*Float32Array.BYTES_PER_ELEMENT,a=Float32Array.BYTES_PER_ELEMENT,u=n.L.peek("a_position"),m=n.L.peek("a_color_value");if(!u||!m)return;let f=i*s*l;o.bindBuffer(o.ARRAY_BUFFER,u.buffer),o.vertexAttribPointer(e.a_start,2,o.FLOAT,!1,l,f),o.vertexAttribPointer(e.a_end,2,o.FLOAT,!1,l,f+l);let c=i*s*a;o.bindBuffer(o.ARRAY_BUFFER,m.buffer),o.vertexAttribPointer(e.a_color_start,1,o.FLOAT,!1,a,c),o.vertexAttribPointer(e.a_color_end,1,o.FLOAT,!1,a,c+a),ee(n).drawArraysInstanced(o.TRIANGLE_STRIP,0,4,r-1)}function Ha(e,t){let{setDivisor:n}=ee(t);n(e.a_start,0),n(e.a_end,0),n(e.a_color_start,0),n(e.a_color_end,0)}var un,bs=U(()=>{"use strict";jt();We();be();ye();Cr();Do();Po();un=class{constructor(){d(this,"name","line");d(this,"h",null)}ensureProgram(t,n){if(this.h)return;let i=Z(n,"line",fi,ci,["u_projection","u_resolution","u_line_width","u_color_range","u_gradient_lut"],["a_start","a_end","a_color_start","a_color_end","a_corner"]);this.h={...i,cornerBuffer:mt(n.gl)}}draw(t,n,i){let r=this.h;if(!r||!Oa(r,t,n,i))return;let s=Math.max(1,t.w.length);for(let l=0;l<s;l++)Ua(r,t,n,l);Ha(r,n)}drawSeries(t,n,i,r){let o=this.h;o&&Oa(o,t,n,i)&&(Ua(o,t,n,r),Ha(o,n))}buildTooltipLines(t,n){return ln(t,n)}tooltipOptions(){return{crosshair:!0,highlightRadius:5,axisIndicators:!0}}destroy(t){let n=this.h;n?.cornerBuffer&&t.i&&t.i.gl.deleteBuffer(n.cornerBuffer),this.h=null}}});var za,Va=U(()=>{za=`#version 300 es\nin vec2 a_corner;in vec2 a_position;in float a_color_value;uniform mat4 u_projection;uniform vec2 u_radius_ndc;uniform vec2 u_color_range;out vec2 v_uv;out float v_color_t;void main(){vec4 A=u_projection*vec4(a_position,0.,1.);gl_Position=A+vec4(a_corner*u_radius_ndc*A.w,0.,0.);v_uv=a_corner;float B=u_color_range.x;float C=u_color_range.y;if(C<=B){v_color_t=0.5;}else if(B<0.&&C>0.){float D=max(-B,C);v_color_t=clamp(0.5+0.5*(a_color_value/D),0.,1.);}else{v_color_t=clamp((a_color_value-B)/(C-B),0.,1.);}}`});var Xa,Ya=U(()=>{Xa=`#version 300 es\nprecision highp float;uniform float u_intensity;in vec2 v_uv;in float v_color_t;layout(location=0)out vec4 A;layout(location=1)out vec4 B;void main(){float C=length(v_uv);float D=max(0.0f,1.0f-C);D=D*D*u_intensity;if(D<=0.0f){discard;}A=vec4(D,D*v_color_t,0.0f,0.0f);float E=(v_color_t-0.5f)*2.0f;B=vec4(max(0.0f,E),max(0.0f,-E),0.0f,0.0f);}`});function vc(e){switch(e){case"density":return yc;case"extreme":return _c;case"signed":return Cc;default:return xc}}function $a(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}function gs(e,t,n,i){return Z(e,t,n,i,["u_projection","u_radius_ndc","u_intensity","u_color_range"],["a_corner","a_position","a_color_value"])}function Ac(e){let t=e.gl;if(e.isWebGL2){let n=t;if(n.getExtension("EXT_color_buffer_float"))return{internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,isFloat:!0}}return{internalFormat:t.RGBA,format:t.RGBA,type:t.UNSIGNED_BYTE,isFloat:!1}}function ja(e){let t=e.L.peek("a_position"),n=e.L.peek("a_color_value");return!!t&&!!n}function Tc(e,t){if(!e.s||e.N)return t.robustBounds=null,null;let n=t.robustBounds;if(n&&n.dataCount===e.ct&&n.colorName===e.s&&n.colorIsString===e.N)return{lo:n.lo,hi:n.hi};let i=Mc(e);return i?(t.robustBounds={lo:i.lo,hi:i.hi,dataCount:e.ct,colorName:e.s,colorIsString:e.N},i):(t.robustBounds=null,null)}function Mc(e){if(!e.Lt||e.ct<2)return null;let t=e.F,n=Math.max(1,e.w.length),i=Math.max(1,Math.ceil(e.ct/Lc)),r=[],o=e.Lt;for(let m=0;m<n;m++){let f=e.U[m]??0,c=m*t;for(let p=0;p<f;p+=i){let b=o[c+p];Number.isFinite(b)&&r.push(b)}}if(r.length<2)return null;r.sort((m,f)=>m-f);let s=Math.floor(r.length*.05),l=Math.min(r.length-1,Math.ceil(r.length*.95)),a=r[s],u=r[l];return u>a?{lo:a,hi:u}:e.c>e.b?{lo:e.b,hi:e.c}:null}var yc,xc,_c,Cc,mn,Lc,hs=U(()=>{"use strict";jt();We();be();Cr();Go();ko();Wo();Va();Ya();No();Oo();yc=0,xc=1,_c=2,Cc=3,mn=class{constructor(){d(this,"name","density");d(this,"h",null)}ensureProgram(t,n){if(this.h){this.ensureHeatTarget(t,n);return}let i=n.gl,r=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW);let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW);let{internalFormat:s,format:l,type:a,isFloat:u}=Ac(n),m=$a(i),f=i.createFramebuffer();this.h={splat:gs(n,"density-splat",Ht,wi),extremeSplat:null,mrtSplat:null,resolve:Z(n,"density-resolve",Fi,Si,["u_heat","u_extreme","u_gradient_lut","u_heat_max","u_color_mode"],["a_corner"]),quadCornerBuffer:r,tripleCornerBuffer:o,heatTexture:m,heatFramebuffer:f,extremeTexture:null,extremeFramebuffer:null,mrtFramebuffer:null,heatWidth:0,heatHeight:0,heatType:a,heatInternalFormat:s,heatFormat:l,floatFbo:u,indexedBlend:null,signedDowngradeWarned:!1,robustBounds:null},this.ensureHeatTarget(t,n)}draw(t,n,i){let r=this.h;if(!r||!ja(n))return;let o=Math.max(1,t.w.length),s=t.F,l=0;for(let a=0;a<o;a++)l+=t.U[a]??0;l!==0&&this.runSplatAndResolve(t,n,r,i,a=>{for(let u=0;u<o;u++){let m=t.U[u]??0;m<=0||a(u*s,m)}})}drawSeries(t,n,i,r){let o=this.h;if(!o||!ja(n))return;let s=t.U[r]??0;if(s<=0)return;let l=t.F;this.runSplatAndResolve(t,n,o,i,a=>a(r*l,s))}buildTooltipLines(t,n){return ln(t,n)}tooltipOptions(){return{crosshair:!0,highlightRadius:0,axisIndicators:!0}}destroy(t){let n=this.h;if(!n||!t.i){this.h=null;return}let i=t.i.gl;i.deleteBuffer(n.quadCornerBuffer),i.deleteBuffer(n.tripleCornerBuffer),i.deleteTexture(n.heatTexture),i.deleteFramebuffer(n.heatFramebuffer),n.extremeTexture&&i.deleteTexture(n.extremeTexture),n.extremeFramebuffer&&i.deleteFramebuffer(n.extremeFramebuffer),n.mrtFramebuffer&&i.deleteFramebuffer(n.mrtFramebuffer),this.h=null}ensureHeatTarget(t,n){let i=this.h;if(!i)return;let r=n.gl,o=r.canvas.width,s=r.canvas.height;if(!(o===i.heatWidth&&s===i.heatHeight)&&!(o<=0||s<=0)){if(this.allocAccumTexture(r,i,i.heatTexture,o,s),r.bindFramebuffer(r.FRAMEBUFFER,i.heatFramebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.heatTexture,0),i.extremeTexture&&(this.allocAccumTexture(r,i,i.extremeTexture,o,s),i.extremeFramebuffer&&(r.bindFramebuffer(r.FRAMEBUFFER,i.extremeFramebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.extremeTexture,0)),i.mrtFramebuffer)){let l=r;l.bindFramebuffer(l.FRAMEBUFFER,i.mrtFramebuffer),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,i.heatTexture,0),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT1,l.TEXTURE_2D,i.extremeTexture,0)}r.bindFramebuffer(r.FRAMEBUFFER,null),i.heatWidth=o,i.heatHeight=s}}allocAccumTexture(t,n,i,r,o){t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,n.heatInternalFormat,r,o,0,n.heatFormat,n.heatType,null)}ensureExtremeTarget(t,n){let i=t.gl;if(n.extremeTexture)return;let r=$a(i);if(n.extremeTexture=r,n.extremeFramebuffer=i.createFramebuffer(),this.allocAccumTexture(i,n,r,n.heatWidth,n.heatHeight),i.bindFramebuffer(i.FRAMEBUFFER,n.extremeFramebuffer),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0),n.indexedBlend===null){let o=t.isWebGL2?i.getExtension("OES_draw_buffers_indexed"):null;n.indexedBlend=o??!1}if(n.indexedBlend){let o=i;n.mrtFramebuffer=o.createFramebuffer(),o.bindFramebuffer(o.FRAMEBUFFER,n.mrtFramebuffer),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,n.heatTexture,0),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT1,o.TEXTURE_2D,r,0)}i.bindFramebuffer(i.FRAMEBUFFER,null)}ensureExtremeSplatProgram(t,n){return n.extremeSplat||(n.extremeSplat=gs(t,"density-extreme",Ht,Ri)),n.extremeSplat}ensureMrtSplatProgram(t,n){return n.mrtSplat||(n.mrtSplat=gs(t,"density-mrt",za,Xa)),n.mrtSplat}activeMode(t,n,i){let r=n.t.gradient_color_mode;return r==="signed"&&!i.floatFbo?(this.warnDowngradeOnce(i,"signed mode requires a float framebuffer (EXT_color_buffer_float); falling back to mean."),"mean"):r==="extreme"&&!t.isWebGL2?(this.warnDowngradeOnce(i,"extreme mode requires WebGL2 (for MAX blend and a second color attachment); falling back to mean."),"mean"):r}warnDowngradeOnce(t,n){t.signedDowngradeWarned||(t.signedDowngradeWarned=!0,console.warn(`Density: ${n}`))}runSplatAndResolve(t,n,i,r,o){if(this.ensureHeatTarget(t,n),i.heatWidth===0||i.heatHeight===0||!t.me)return;let s=this.activeMode(n,t,i),l=t.b<t.c&&(!!t.s||t.w.length>1),a=0,u=0;if(s!=="density"&&l&&(a=t.b,u=t.c,!t.N&&(s==="mean"||s==="extreme"))){let f=Tc(t,i);f&&(a=f.lo,u=f.hi)}s==="extreme"&&this.ensureExtremeTarget(n,i),s==="extreme"&&i.indexedBlend?this.runMrtExtremePass(n,i,r,t.t.gradient_intensity,n.dpr*t.t.gradient_radius_px,a,u,o):(this.runHeatPass(n,i,r,t.t.gradient_intensity,n.dpr*t.t.gradient_radius_px,a,u,o),s==="extreme"&&this.runExtremePass(n,i,r,t.t.gradient_intensity,n.dpr*t.t.gradient_radius_px,a,u,o)),this.runResolvePass(n,i,t,s)}runHeatPass(t,n,i,r,o,s,l,a){let u=t.gl,m=!!u.getParameter(u.SCISSOR_TEST);u.bindFramebuffer(u.FRAMEBUFFER,n.heatFramebuffer),u.viewport(0,0,n.heatWidth,n.heatHeight),this.clearTarget(u,m),u.blendFunc(u.ONE,u.ONE),u.blendEquation(u.FUNC_ADD),this.bindSplatProgram(u,n.splat,i,r,o,n.heatWidth,n.heatHeight,s,l),this.bindAndDispatchInstanced(t,n,n.splat,a),this.unbindSplatInstancing(t,n.splat)}runExtremePass(t,n,i,r,o,s,l,a){let u=t.gl,m=!!u.getParameter(u.SCISSOR_TEST),f=this.ensureExtremeSplatProgram(t,n);u.bindFramebuffer(u.FRAMEBUFFER,n.extremeFramebuffer),u.viewport(0,0,n.heatWidth,n.heatHeight),this.clearTarget(u,m),u.blendFunc(u.ONE,u.ONE);let c=u;c.blendEquation(c.MAX),this.bindSplatProgram(u,f,i,r,o,n.heatWidth,n.heatHeight,s,l),this.bindAndDispatchInstanced(t,n,f,a),this.unbindSplatInstancing(t,f),u.blendEquation(u.FUNC_ADD)}runMrtExtremePass(t,n,i,r,o,s,l,a){let u=t.gl,m=n.indexedBlend,f=!!u.getParameter(u.SCISSOR_TEST),c=this.ensureMrtSplatProgram(t,n);u.bindFramebuffer(u.FRAMEBUFFER,n.mrtFramebuffer),u.viewport(0,0,n.heatWidth,n.heatHeight),u.drawBuffers([u.COLOR_ATTACHMENT0,u.COLOR_ATTACHMENT1]),this.clearTarget(u,f),m.enableiOES(u.BLEND,0),m.enableiOES(u.BLEND,1),m.blendEquationiOES(0,u.FUNC_ADD),m.blendFunciOES(0,u.ONE,u.ONE),m.blendEquationiOES(1,u.MAX),m.blendFunciOES(1,u.ONE,u.ONE),this.bindSplatProgram(u,c,i,r,o,n.heatWidth,n.heatHeight,s,l),this.bindAndDispatchInstanced(t,n,c,a),this.unbindSplatInstancing(t,c),m.blendEquationiOES(0,u.FUNC_ADD),m.blendEquationiOES(1,u.FUNC_ADD),m.blendFunciOES(0,u.SRC_ALPHA,u.ONE_MINUS_SRC_ALPHA),m.blendFunciOES(1,u.SRC_ALPHA,u.ONE_MINUS_SRC_ALPHA),u.drawBuffers([u.COLOR_ATTACHMENT0])}clearTarget(t,n){n&&t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),n&&t.enable(t.SCISSOR_TEST)}bindSplatProgram(t,n,i,r,o,s,l,a,u){t.useProgram(n.program),t.uniformMatrix4fv(n.u_projection,!1,i),t.uniform1f(n.u_intensity,r);let m=2*o/Math.max(1,s),f=2*o/Math.max(1,l);t.uniform2f(n.u_radius_ndc,m,f),t.uniform2f(n.u_color_range,a,u)}bindAndDispatchInstanced(t,n,i,r){let o=t.gl;o.bindBuffer(o.ARRAY_BUFFER,n.quadCornerBuffer),o.enableVertexAttribArray(i.a_corner),o.vertexAttribPointer(i.a_corner,2,o.FLOAT,!1,0,0);let s=ee(t);s.setDivisor(i.a_corner,0),s.setDivisor(i.a_position,1),s.setDivisor(i.a_color_value,1);let l=t.L.peek("a_position"),a=t.L.peek("a_color_value");r((u,m)=>{let f=2*Float32Array.BYTES_PER_ELEMENT,c=Float32Array.BYTES_PER_ELEMENT;o.bindBuffer(o.ARRAY_BUFFER,l.buffer),o.enableVertexAttribArray(i.a_position),o.vertexAttribPointer(i.a_position,2,o.FLOAT,!1,f,u*f),o.bindBuffer(o.ARRAY_BUFFER,a.buffer),o.enableVertexAttribArray(i.a_color_value),o.vertexAttribPointer(i.a_color_value,1,o.FLOAT,!1,c,u*c),s.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,m)})}unbindSplatInstancing(t,n){let i=ee(t);i.setDivisor(n.a_position,0),i.setDivisor(n.a_color_value,0)}runResolvePass(t,n,i,r){let o=t.gl;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,o.canvas.width,o.canvas.height),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA);let s=n.resolve;o.useProgram(s.program),o.uniform1f(s.u_heat_max,i.t.gradient_heat_max),o.uniform1i(s.u_color_mode,vc(r)),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,n.heatTexture),o.uniform1i(s.u_heat,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,n.extremeTexture??n.heatTexture),o.uniform1i(s.u_extreme,1),ze(t,i.me.texture,s.u_gradient_lut,2),o.bindBuffer(o.ARRAY_BUFFER,n.tripleCornerBuffer),o.enableVertexAttribArray(s.a_corner),o.vertexAttribPointer(s.a_corner,2,o.FLOAT,!1,0,0),o.drawArrays(o.TRIANGLES,0,3)}};Lc=5e4});var Et,Ar,Lr,Tr,ys=U(()=>{"use strict";Wi();Fn();jl();Ql();fs();Wa();ds();ps();bs();hs();Et=class extends Be{constructor(n){super();d(this,"glyph");d(this,"Vt","cartesian");d(this,"me",null);d(this,"Xe","");d(this,"Ge","");d(this,"et","");d(this,"Ze","");d(this,"uo",!1);d(this,"s","");d(this,"ue","");d(this,"Fi","");d(this,"N",!1);d(this,"Ye",!1);d(this,"Re",!1);d(this,"gn",[]);d(this,"hn",[]);d(this,"mo",new Map);d(this,"fo",new Map);d(this,"dt",null);d(this,"pt",null);d(this,"w",[]);d(this,"we",1/0);d(this,"at",-1/0);d(this,"Be",1/0);d(this,"ut",-1/0);d(this,"D",NaN);d(this,"P",NaN);d(this,"b",1/0);d(this,"c",-1/0);d(this,"mt",1/0);d(this,"ft",-1/0);d(this,"Gn",1/0);d(this,"kn",-1/0);d(this,"Wn",1/0);d(this,"Nn",-1/0);d(this,"Ti",1/0);d(this,"Mi",-1/0);d(this,"wi",1/0);d(this,"Ri",-1/0);d(this,"F",0);d(this,"U",[]);d(this,"mr",0);d(this,"Z",null);d(this,"q",null);d(this,"Lt",null);d(this,"Ut",null);d(this,"Ht",null);d(this,"ct",0);d(this,"u",new Map);d(this,"V",new sn);d(this,"fr",null);d(this,"cr",null);d(this,"dr",null);d(this,"co",0);d(this,"bn",new er);d(this,"f",null);d(this,"se",-1);d(this,"Hn",-1);d(this,"Un",-1);d(this,"g",null);d(this,"oe",null);d(this,"Q",null);d(this,"On",null);d(this,"fe",null);d(this,"Ii",null);d(this,"Di",!1);d(this,"Si",null);d(this,"pr",null);d(this,"br",-1);this.glyph=n}colorScaleColumn(){return this.s||null}repaintChrome(){je(this)}projectPoint(n,i){return[n,i]}renderBackground(n,i,r,o,s,l){}renderMapChrome(n,i,r,o){}tooltipCallbacks(){return{onHover:(n,i)=>_r(this,n,i),onLeave:()=>{this.se!==-1&&(this.se=-1,je(this))},onPin:(n,i)=>{if(_r(this,n,i),this.se>=0){let r=this.se;cs(this,r),this.Uo(r)}},onUnpin:()=>{this.emitUnselect()}}}repin(){let n=this.Hn;if(!Ga(this,n))return!1;let i=this.yr(n);return cs(this,n,i?_t(i):void 0),!0}async Uo(n){let i=this.yr(n);i&&await this.emitClickAndSelect(i)}clickTargetAt(n,i){return _r(this,n,i),this.se>=0?this.yr(this.se):null}yr(n){if(!this.Ut)return null;let i=this.Ut[n],r=this.T[1]||this.T[0]||"",o=[];if(this.w.length>0&&this.F>0){let s=Math.floor(n/this.F),l=this.w[s];l?.prefix&&this.E.length>0&&(o=l.prefix.split("|"))}return{rowIdx:i!=null&&i>=0?i:null,columnName:r,groupByValues:[],splitByValues:o}}async uploadAndRender(n,i,r,o){let s=o-r;this.i=n,r===0&&Kl(this,n,i,o),s!==0&&(Jl(this,n,i,r,s,o),this.t.domain_mode==="expand"&&(this.Ye||(this.Gn=this.we,this.kn=this.at),this.Re||(this.Wn=this.Be,this.Nn=this.ut),this.Ti=this.b,this.Mi=this.c,this.wi=this.mt,this.Ri=this.ft),await this.requestRender(n))}resetExpandedDomain(){this.Gn=1/0,this.kn=-1/0,this.Wn=1/0,this.Nn=-1/0,this.Ti=1/0,this.Mi=-1/0,this.wi=1/0,this.Ri=-1/0}Nt(n){n.uploadedCount===0&&this.ct===0||(this.i=n,Ia(this,n))}destroyInternal(){this.glyph.destroy(this),this.me=null,this.Z=null,this.q=null,this.Lt=null,this.Ut=null,this.Ht=null,this.V.clearHover(),this.u.clear(),this.bn.clear(),this.fr=null,this.cr=null,this.dr=null,this.w=[],this.U=[],ka(this)}},Ar=class extends Et{constructor(){super(new an)}},Lr=class extends Et{constructor(){super(new un)}},Tr=class extends Et{constructor(){super(new mn)}}});var vo,hm=U(()=>{"use strict";vo=class{constructor(t=256){d(this,"Ie",new Map);d(this,"Mo");this.Mo=t}get(t){let n=this.Ie.get(t);return n!==void 0&&(this.Ie.delete(t),this.Ie.set(t,n)),n}set(t,n,i){if(this.Ie.has(n)){let r=this.Ie.get(n);t.deleteTexture(r),this.Ie.delete(n)}for(this.Ie.set(n,i);this.Ie.size>this.Mo;){let r=this.Ie.keys().next().value;if(r===void 0)break;let o=this.Ie.get(r);t.deleteTexture(o),this.Ie.delete(r)}}has(t){return this.Ie.has(t)}dispose(t){for(let n of this.Ie.values())t.deleteTexture(n);this.Ie.clear()}}});function xn(e,t,n,i){return`${e}/${t}/${n}/${i}`}var Ao,ym=U(()=>{"use strict";Ao=class{constructor(){d(this,"De",new Map);d(this,"wo",()=>{})}setOnLoad(t){this.wo=t}load(t,n,i,r){let o=xn(t.id,n,i,r),s=this.De.get(o);if(s)return s.promise;let l=new AbortController,a=t.urlFor(n,i,r),u=this.Yo(a,l.signal).then(m=>(this.De.delete(o),m&&this.wo(),m)).catch(()=>(this.De.delete(o),null));return this.De.set(o,{promise:u,abort:l}),u}cancelAll(){for(let t of this.De.values())t.abort.abort();this.De.clear()}cancelExcept(t){for(let[n,i]of this.De)t.has(n)||(i.abort.abort(),this.De.delete(n))}async Yo(t,n){let i=self.origin?.startsWith("http")?`${self.origin}/`:void 0,r=await fetch(t,{signal:n,referrer:i});if(!r.ok)return null;let o=await r.blob();return await createImageBitmap(o)}}});var Lo,xm=U(()=>{"use strict";On();hm();ym();Uo();Ho();be();Lo=class{constructor(){d(this,"r",null);d(this,"Y",null);d(this,"h",new vo);d(this,"ri",new Ao);d(this,"oi",null);d(this,"Ro",1);d(this,"Fo",()=>{})}setOnTileLoad(t){this.Fo=t,this.ri.setOnLoad(t)}setSource(t,n){this.oi?.id!==n.id&&(this.h.dispose(t),this.ri.cancelAll(),this.oi=n)}setAlpha(t){this.Ro=Math.max(0,Math.min(1,t))}get source(){return this.oi}render(t,n,i,r,o,s){let l=this.oi;if(!l)return;this.Xo(t);let a=this.r,u=this.Y;if(!a||!u)return;let m=t.gl,f=t.dpr,c=Math.max(1,n.e.width*f),p=r.xMax-r.xMin;if(!isFinite(p)||p<=0)return;let b=p/c,g=ua(b,l.tileSize,l.maxZoom),h=ma(r,g),y=new Set;for(let C of h)y.add(xn(l.id,C.z,C.x,C.y));this.ri.cancelExcept(y),m.useProgram(a.program),m.uniformMatrix4fv(a.u_projection,!1,i),m.uniform1f(a.u_alpha,this.Ro),m.bindBuffer(m.ARRAY_BUFFER,u),m.enableVertexAttribArray(a.a_corner),m.vertexAttribPointer(a.a_corner,2,m.FLOAT,!1,0,0),m.activeTexture(m.TEXTURE0),m.uniform1i(a.u_tile,0);let _=m.isEnabled(m.BLEND);m.enable(m.BLEND),m.blendFunc(m.SRC_ALPHA,m.ONE_MINUS_SRC_ALPHA);for(let C of h)this.$o(m,a,l,C,o,s);_||m.disable(m.BLEND)}destroy(t){this.ri.cancelAll(),this.h.dispose(t),this.Y&&(t.deleteBuffer(this.Y),this.Y=null),this.r=null}$o(t,n,i,r,o,s){let l=aa(r.z,r.x,r.y),a={xMin:l.xMin-o,xMax:l.xMax-o,yMin:l.yMin-s,yMax:l.yMax-s},u=xn(i.id,r.z,r.x,r.y),m=this.h.get(u);if(m){this.So(t,n,m,a,[0,0],[1,1]);return}this.jo(t,i,r);for(let f=1;f<=6;f++){let c=r.z-f;if(c<0)return;let p=r.x>>f,b=r.y>>f,g=xn(i.id,c,p,b),h=this.h.get(g);if(!h)continue;let y=1<<f,_=r.x-p*y,C=r.y-b*y,x=1/y,v=[_*x,C*x],A=[v[0]+x,v[1]+x];this.So(t,n,h,a,v,A);return}}So(t,n,i,r,o,s){t.bindTexture(t.TEXTURE_2D,i),t.uniform2f(n.u_extent_min,r.xMin,r.yMin),t.uniform2f(n.u_extent_max,r.xMax,r.yMax),t.uniform2f(n.u_uv_min,o[0],o[1]),t.uniform2f(n.u_uv_max,s[0],s[1]),t.drawArrays(t.TRIANGLE_STRIP,0,4)}jo(t,n,i){let r=xn(n.id,i.z,i.x,i.y);this.h.has(r)||this.ri.load(n,i.z,i.x,i.y).then(o=>{if(!o)return;if(this.oi?.id!==n.id){o.close();return}let s=t.createTexture();if(!s){o.close();return}t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,o),this.h.set(t,r,s),this.Fo()})}Xo(t){if(this.r&&this.Y)return;let n=t.gl;this.r=Z(t,"map-tile",Ii,Di,["u_projection","u_extent_min","u_extent_max","u_uv_min","u_uv_max","u_tile","u_alpha"],["a_corner"]);let i=n.createBuffer();i&&(n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),n.STATIC_DRAW),this.Y=i)}}});var To={};Bm(To,{MapChart:()=>_n,MapDensityChart:()=>nl,MapLineChart:()=>tl,MapScatterChart:()=>el});var _n,el,tl,nl,Mo=U(()=>{"use strict";ys();ps();bs();hs();xm();Ui();On();Rt();_n=class extends Et{constructor(n){super(n);d(this,"Vt","map");d(this,"it");this.it=new Lo,this.it.setOnTileLoad(()=>{this.i&&this.requestRender(this.i)})}projectPoint(n,i){return ur(n,i)}getZoomConfig(){return{lockAspect:!0}}setPluginConfig(n){super.setPluginConfig(n),this.i&&this.it.setSource(this.i.gl,tt.sourceFor(n.map_tile_provider)),this.it.setAlpha(n.map_tile_alpha)}renderBackground(n,i,r,o,s,l){this.it.source||(this.it.setSource(n.gl,tt.sourceFor(this.t.map_tile_provider)),this.it.setAlpha(this.t.map_tile_alpha)),this.it.render(n,i,r,o,s,l)}renderMapChrome(n,i,r,o){if(!n)return;let s=ae(n,o);if(!s)return;let l=this.it.source?.attribution??"";if(!l)return;let a=i.e;s.save(),s.font=`10px ${r.fontFamily}`,s.textAlign="right",s.textBaseline="bottom";let u=4,f=s.measureText(l).width,c=12,p=a.x+a.width-4,b=a.y+a.height-4;s.fillStyle="rgba(255, 255, 255, 0.75)",s.fillRect(p-f-u*2,b-c-u,f+u*2,c+u),s.fillStyle=r.Ee,s.fillText(l,p-u,b-u/2),s.restore()}destroyInternal(){this.i&&this.it.destroy(this.i.gl),super.destroyInternal()}},el=class extends _n{constructor(){super(new an)}},tl=class extends _n{constructor(){super(new un)}},nl=class extends _n{constructor(){super(new mn)}}});typeof window>"u"&&(globalThis.window={});var vn=class{constructor(t){d(this,"xt");d(this,"o",new Map);d(this,"Mn",0);d(this,"si",0);this.xt=t}get totalCapacity(){return this.Mn}get maxCapacity(){return this.si}set maxCapacity(t){this.si=t}ensureCapacity(t){this.Mn=this.si>0?Math.min(t,this.si):t}peek(t){return this.o.get(t)}getOrCreate(t,n,i){let r=this.Mn*n*i,o=this.o.get(t);if(o&&o.byteCapacity>=r)return o;let s=this.xt;o&&s.deleteBuffer(o.buffer);let l=s.createBuffer();return s.bindBuffer(s.ARRAY_BUFFER,l),s.bufferData(s.ARRAY_BUFFER,r,s.DYNAMIC_DRAW),o={buffer:l,byteCapacity:r},this.o.set(t,o),o}upload(t,n,i,r=1){let o=this.xt,s=this.getOrCreate(t,r,n.BYTES_PER_ELEMENT);if(!1){let l=i+n.byteLength;if(l>s.byteCapacity)throw new Error(`BufferPool.upload("${t}"): write ${i}..${l} exceeds capacity ${s.byteCapacity} (_totalCapacity=${this.Mn}, components=${r}, bytes=${n.BYTES_PER_ELEMENT}). Did you pass the full scratch buffer instead of a subarray(0, n)?`)}return o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,i,n),s.buffer}releaseAll(){for(let t of this.o.values())this.xt.deleteBuffer(t.buffer);this.o.clear(),this.Mn=0}};var An=class{constructor(t){d(this,"xt");d(this,"li",new Map);this.xt=t}precompile(t){for(let n of t)this.getOrCreate(n.name,n.vert,n.frag)}getOrCreate(t,n,i){let r=this.li.get(t);if(r)return r;let o=this.xt,s=o.createShader(o.VERTEX_SHADER);if(o.shaderSource(s,n),o.compileShader(s),!o.getShaderParameter(s,o.COMPILE_STATUS)){let a=o.getShaderInfoLog(s);throw o.deleteShader(s),new Error(`Vertex shader compile error [${t}]: ${a}`)}let l=o.createShader(o.FRAGMENT_SHADER);if(o.shaderSource(l,i),o.compileShader(l),!o.getShaderParameter(l,o.COMPILE_STATUS)){let a=o.getShaderInfoLog(l);throw o.deleteShader(s),o.deleteShader(l),new Error(`Fragment shader compile error [${t}]: ${a}`)}if(r=o.createProgram(),o.attachShader(r,s),o.attachShader(r,l),o.linkProgram(r),!o.getProgramParameter(r,o.LINK_STATUS)){let a=o.getProgramInfoLog(r);throw o.deleteProgram(r),o.deleteShader(s),o.deleteShader(l),new Error(`Shader link error [${t}]: ${a}`)}return o.deleteShader(s),o.deleteShader(l),this.li.set(t,r),r}releaseAll(){for(let t of this.li.values())this.xt.deleteProgram(t);this.li.clear()}};var ui="attribute vec2 a_corner;attribute float a_x_center;attribute float a_half_width;attribute float a_y0;attribute float a_y1;attribute vec3 a_color;attribute float a_series_id;attribute float a_axis;uniform mat4 u_proj_left;uniform mat4 u_proj_right;uniform float u_hover_series;uniform float u_horizontal;varying vec3 v_color;varying float v_hover;varying vec2 v_local;void main(){vec2 A;if(u_horizontal>0.5){A=vec2(mix(a_y0,a_y1,a_corner.x),a_x_center+(a_corner.y-0.5)*2.*a_half_width);}else{A=vec2(a_x_center+(a_corner.x-0.5)*2.*a_half_width,mix(a_y0,a_y1,a_corner.y));}mat4 B=a_axis<0.5?u_proj_left:u_proj_right;gl_Position=B*vec4(A,0.,1.);v_color=a_color;v_hover=abs(a_series_id-u_hover_series)<0.5?1.:0.;v_local=a_corner;}";var mi="precision highp float;varying vec3 v_color;varying float v_hover;varying vec2 v_local;void main(){vec3 A=v_color;if(v_hover>0.5){A=mix(A,vec3(1.),0.25);}gl_FragColor=vec4(A,1.);}";Do();Po();Eo();Bo();var bi="attribute vec2 a_position;uniform mat4 u_projection;void main(){gl_Position=u_projection*vec4(a_position,0.,1.);}";var gi="precision highp float;uniform vec3 u_color;uniform float u_opacity;void main(){gl_FragColor=vec4(u_color,u_opacity);}";var Je="attribute vec2 a_start;attribute vec2 a_end;attribute float a_corner;attribute float a_real_start;attribute float a_real_end;uniform mat4 u_projection;uniform vec2 u_resolution;uniform float u_line_width;uniform float u_interp_alpha;varying float v_edge_dist;varying float v_seg_alpha;void main(){vec4 A=u_projection*vec4(a_start,0.,1.);vec4 B=u_projection*vec4(a_end,0.,1.);vec2 C=A.xy*u_resolution*0.5;vec2 D=B.xy*u_resolution*0.5;vec2 E=D-C;float F=length(E);E=F>0.001?E/F:vec2(1.,0.);vec2 G=vec2(-E.y,E.x);float H=step(1.5,a_corner);float I=1.-mod(a_corner,2.)*2.;vec4 J=mix(A,B,H);float K=(u_line_width+1.5)*0.5;vec2 L=(G*I*K)/(u_resolution*0.5);gl_Position=J+vec4(L,0.,0.);v_edge_dist=I;float M=a_real_start*a_real_end;v_seg_alpha=mix(u_interp_alpha,1.,step(0.5,M));}";var Qe="precision highp float;uniform vec4 u_color;uniform float u_line_width;varying float v_edge_dist;varying float v_seg_alpha;void main(){float A=abs(v_edge_dist);float B=u_line_width/(u_line_width+1.5);float C=1.-smoothstep(B,1.,A);gl_FragColor=vec4(u_color.rgb,u_color.a*C*v_seg_alpha);}";var hi="attribute vec2 a_position;attribute vec3 a_color;uniform mat4 u_projection;uniform float u_point_size;varying vec3 v_color;varying float v_point_size;void main(){gl_Position=u_projection*vec4(a_position,0.,1.);gl_PointSize=u_point_size;v_point_size=u_point_size;v_color=a_color;}";var yi="precision highp float;varying vec3 v_color;varying float v_point_size;void main(){vec2 A=gl_PointCoord-vec2(0.5);float B=length(A);if(B>0.5)discard;float C=1.5/max(v_point_size,1.);float D=1.-smoothstep(0.5-C,0.5,B);gl_FragColor=vec4(v_color,D);}";var xi="attribute vec2 a_corner;attribute float a_x_center;attribute float a_half_width;attribute float a_y0;attribute float a_y1;attribute vec3 a_color;uniform mat4 u_projection;varying vec3 v_color;void main(){float A=a_x_center+(a_corner.x-0.5)*2.*a_half_width;float B=mix(a_y0,a_y1,a_corner.y);gl_Position=u_projection*vec4(A,B,0.,1.);v_color=a_color;}";var _i="precision highp float;varying vec3 v_color;void main(){gl_FragColor=vec4(v_color,1.);}";var Ci="attribute vec2 a_corner;attribute vec2 a_cell;attribute float a_color_t;uniform mat4 u_projection;uniform vec2 u_cell_inset;uniform vec2 u_cell_size;varying float v_color_t;void main(){vec2 A=0.5*u_cell_size;vec2 B=u_cell_size-2.*u_cell_inset;float C=a_cell.x-A.x+u_cell_inset.x+a_corner.x*B.x;float D=a_cell.y-A.y+u_cell_inset.y+a_corner.y*B.y;gl_Position=u_projection*vec4(C,D,0.,1.);v_color_t=a_color_t;}";var vi="precision highp float;uniform sampler2D u_gradient_lut;varying float v_color_t;void main(){float A=clamp(v_color_t,0.,1.);vec4 B=texture2D(u_gradient_lut,vec2(A,0.5));gl_FragColor=vec4(B.rgb,1.);}";var Ai="attribute float a_strip_t;attribute float a_side;attribute vec2 a_angles;attribute vec2 a_radii;attribute vec4 a_color;uniform vec2 u_center;uniform vec2 u_resolution;uniform float u_border_px;varying vec4 v_color;varying vec2 v_edge;void main(){float A=u_border_px*0.5;float B=a_radii.x+A;float C=a_radii.y-A;if(C<=B){gl_Position=vec4(2.,2.,2.,1.);v_color=vec4(0.);v_edge=vec2(0.);return;}float D=mix(B,C,a_side);float E=A/max(D,1.);float F=a_angles.y-a_angles.x;E=min(E,F*0.5);float G=mix(a_angles.x+E,a_angles.y-E,a_strip_t);vec2 H=u_center+vec2(cos(G),sin(G))*D;vec2 I=(H/u_resolution)*2.-1.;gl_Position=vec4(I.x,-I.y,0.,1.);v_color=a_color;v_edge=vec2(a_strip_t,a_side);}";var Li="precision highp float;varying vec4 v_color;void main(){gl_FragColor=v_color;}";var Ti="attribute vec2 a_position;attribute vec4 a_color;uniform vec2 u_resolution;varying vec4 v_color;void main(){vec2 A=(a_position/u_resolution)*2.-1.;A.y=-A.y;gl_Position=vec4(A,0.,1.);v_color=a_color;}";var Mi="precision highp float;varying vec4 v_color;void main(){gl_FragColor=v_color;}";Go();ko();Wo();No();Oo();Uo();Ho();var Vo=[{name:"bar",vert:ui,frag:mi},{name:"line",vert:fi,frag:ci},{name:"scatter",vert:di,frag:pi},{name:"bar-area",vert:bi,frag:gi},{name:"bar-scatter",vert:hi,frag:yi},{name:"line-uniform",vert:Je,frag:Qe},{name:"candlestick-body",vert:xi,frag:_i},{name:"heatmap",vert:Ci,frag:vi},{name:"sunburst-arc",vert:Ai,frag:Li},{name:"treemap",vert:Ti,frag:Mi},{name:"density-splat",vert:Ht,frag:wi},{name:"density-extreme",vert:Ht,frag:Ri},{name:"density-resolve",vert:Fi,frag:Si},{name:"map-tile",vert:Ii,frag:Di}];var ff=1,xt=class{constructor(t,n={}){d(this,"id");d(this,"canvas");d(this,"gl");d(this,"isWebGL2");d(this,"shaders");d(this,"Wr");d(this,"Nr",null);d(this,"Qt");d(this,"_t",!1);d(this,"ai",new Set);this.id=ff++,this.canvas=t,this.Qt=n.precompile??!1;let i=t.getContext("webgl2",{antialias:!0,alpha:!0,premultipliedAlpha:!1});if(i)this.gl=i,this.isWebGL2=!0;else{let r=t.getContext("webgl",{antialias:!0,alpha:!0,premultipliedAlpha:!1});if(!r)throw new Error("WebGL is not supported");this.gl=r,this.isWebGL2=!1}this.shaders=new An(this.gl),this.Qt&&this.shaders.precompile(Vo),this.Wr=this.gl.getParameter(this.gl.MAX_VERTEX_ATTRIBS),this.isWebGL2||(this.Nr=this.gl.getExtension("ANGLE_instanced_arrays")),t.addEventListener("webglcontextlost",r=>{this._t||r.preventDefault()}),t.addEventListener("webglcontextrestored",()=>{this.shaders.releaseAll(),this.shaders=new An(this.gl),this.Qt&&this.shaders.precompile(Vo);for(let r of this.ai)r()})}resetVertexArrayState(){let t=this.gl;for(let n=0;n<this.Wr;n++)t.disableVertexAttribArray(n),this.isWebGL2?t.vertexAttribDivisor(n,0):this.Nr?.vertexAttribDivisorANGLE(n,0)}onRestore(t){return this.ai.add(t),()=>this.ai.delete(t)}isContextLost(){return this._t||this.gl.isContextLost()}get destroyed(){return this._t}destroy(){this._t=!0,this.ai.clear(),this.shaders.releaseAll();let t=this.gl.getExtension("WEBGL_lose_context");t&&t.loseContext()}};var Ln=class{constructor(t,n={}){d(this,"G");d(this,"ui");d(this,"Or");d(this,"o");d(this,"mi",0);d(this,"qi",0);d(this,"Ki",0);d(this,"Ji",1);d(this,"_t",!1);d(this,"fi",null);d(this,"Ct",null);d(this,"wn",null);d(this,"en",null);t instanceof xt?(this.G=t,this.ui=!1):(this.G=new xt(t,{precompile:n.precompile??!1}),this.ui=!0),this.o=new vn(this.G.gl),this.Or=this.G.onRestore(()=>{this.o.releaseAll(),this.o=new vn(this.G.gl),this.mi=0})}get gl(){return this.G.gl}get backendId(){return this.G.id}isContextLost(){return this._t||this.G.isContextLost()}get isWebGL2(){return this.G.isWebGL2}get shaders(){return this.G.shaders}get L(){return this.o}get uploadedCount(){return this.mi}set uploadedCount(t){this.mi=t}resize(t,n,i){this.qi=t,this.Ki=n,this.Ji=i;let r=Math.max(1,Math.round(t*i)),o=Math.max(1,Math.round(n*i)),s=this.G.canvas;(s.width!==r||s.height!==o)&&(s.width=r,s.height=o,this.G.gl.viewport(0,0,r,o))}requestResize(t,n,i){this.en={cssWidth:t,cssHeight:n,dpr:i}}applyPendingResize(){if(!this.en)return!1;let{cssWidth:t,cssHeight:n,dpr:i}=this.en;return this.en=null,this.resize(t,n,i),!0}beginFrame(){if(this.ui){this.applyPendingResize();return}let t=this.en;this.en=null,t?this.resize(t.cssWidth,t.cssHeight,t.dpr):this.resize(this.qi,this.Ki,this.Ji);let n=this.G.gl,i=this.G.canvas;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,i.width,i.height),n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),this.G.resetVertexArrayState()}get cssWidth(){return this.qi}get cssHeight(){return this.Ki}get dpr(){return this.Ji}clear(){this.G.gl.clearColor(0,0,0,0),this.G.gl.clear(this.G.gl.COLOR_BUFFER_BIT|this.G.gl.DEPTH_BUFFER_BIT),this.mi=0}setFrameCallback(t){this.fi=t}async endFrame(){if(!this.fi||this.isContextLost())return;let t=this.G.canvas;if(typeof t.transferToImageBitmap!="function")return;let n=await createImageBitmap(t);this.fi(n)}async awaitGpuFence(){if(!this.G.isWebGL2){this.G.gl.finish();return}let t=this.G.gl,n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n){t.finish();return}try{for(;;){let i=t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0);if(i===t.ALREADY_SIGNALED||i===t.CONDITION_SATISFIED)return;if(i===t.WAIT_FAILED){t.finish();return}if(await this.Eo(),this._t)return}}finally{t.deleteSync(n)}}ensureBufferCapacity(t){this.o.ensureCapacity(t)}Eo(){return this.Ct||(this.Ct=new MessageChannel,this.Ct.port1.start()),new Promise(t=>{let n=this.Ct;this.wn=t,n.port1.addEventListener("message",()=>{this.wn=null,t()},{once:!0}),n.port2.postMessage(null)})}destroy(){if(this._t=!0,this.fi=null,this.Or(),this.o.releaseAll(),this.wn){let t=this.wn;this.wn=null,t()}this.Ct&&(this.Ct.port1.close(),this.Ct.port2.close(),this.Ct=null),this.ui&&this.G.destroy()}};var Pi=class{constructor(t,n={}){d(this,"Ur");d(this,"Qt");d(this,"tn",[]);d(this,"Hr",0);this.Ur=Math.max(1,t),this.Qt=n.precompile??!1}acquire(){let t;if(this.tn.length<this.Ur)t=this.Vr(),this.tn.push(t);else{let n=this.Hr%this.tn.length;this.Hr++,this.tn[n].isContextLost()&&(this.tn[n]=this.Vr()),t=this.tn[n]}return t}Vr(){let t=new OffscreenCanvas(1,1);return new xt(t,{precompile:this.Qt})}};Ei();Ei();function fl(e,t,n,i){let{controller:r,layout:o}=e,s=o.e,l=r.getVisibleDomain(),a=l.xMin+(t-s.x)/s.width*(l.xMax-l.xMin),u=l.yMax-(n-s.y)/s.height*(l.yMax-l.yMin),m=Math.pow(1.1,-i/100),f=r.lockedAxis;f!=="x"&&(r.scaleX=Math.max(1,Math.min(1e5,r.scaleX*m))),f!=="y"&&(r.scaleY=Math.max(1,Math.min(1e5,r.scaleY*m)));let c=r.getVisibleDomain(),p=c.xMin+(t-s.x)/s.width*(c.xMax-c.xMin),b=c.yMax-(n-s.y)/s.height*(c.yMax-c.yMin),g=r.baseXRange,h=r.baseYRange;f!=="x"&&g>0&&(r.normTranslateX+=(a-p)/g),f!=="y"&&h>0&&(r.normTranslateY+=(u-b)/h)}function cl(e,t,n){let{controller:i,layout:r}=e,o=i.getVisibleDomain(),s=r.e,l=(o.xMax-o.xMin)/s.width,a=(o.yMax-o.yMin)/s.height,u=i.lockedAxis,m=i.baseXRange,f=i.baseYRange;u!=="x"&&m>0&&(i.normTranslateX-=t*l/m),u!=="y"&&f>0&&(i.normTranslateY+=n*a/f)}he();var ki=class{constructor(t){d(this,"ln");this.ln=t}pin(t,n,i,r=et,o){this.ln({kind:"pinTooltip",grid:t,style:r,pos:n,bounds:i,hit:o})}dismiss(){this.ln({kind:"dismissTooltip"})}setCursor(t){this.ln({kind:"setCursor",cursor:t})}emitUserClick(t){this.ln({kind:"userClick",detail:t})}emitUserSelect(t){this.ln({kind:"userSelect",selected:t.selected,row:t.row,column_names:t.column_names,insertConfig:t.insertConfig})}};ys();Fn();var Mr=class{constructor(t=1024){d(this,"size");d(this,"value");d(this,"colorValue");d(this,"sizeSign");d(this,"x0");d(this,"y0");d(this,"x1");d(this,"y1");d(this,"a0");d(this,"a1");d(this,"r0");d(this,"r1");d(this,"depth");d(this,"parent");d(this,"firstChild");d(this,"nextSibling");d(this,"lastChild");d(this,"childCount");d(this,"leafRowIdx");d(this,"name");d(this,"colorLabel");d(this,"count",0);d(this,"capacity",0);this.po(t)}reset(){this.count>0&&(this.x0.fill(0,0,this.count),this.y0.fill(0,0,this.count),this.x1.fill(0,0,this.count),this.y1.fill(0,0,this.count),this.a0.fill(0,0,this.count),this.a1.fill(0,0,this.count),this.r0.fill(0,0,this.count),this.r1.fill(0,0,this.count)),this.count=0}allocate(){this.count===this.capacity&&this.po(this.capacity*2);let t=this.count++;return this.firstChild[t]=-1,this.nextSibling[t]=-1,this.lastChild[t]=-1,this.childCount[t]=0,this.leafRowIdx[t]=-1,this.size[t]=0,this.value[t]=0,this.colorValue[t]=NaN,this.sizeSign[t]=1,this.name[t]="",this.colorLabel[t]="",t}appendChild(t,n){this.parent[n]=t,this.depth[n]=this.depth[t]+1,this.nextSibling[n]=-1;let i=this.lastChild[t];i===-1?this.firstChild[t]=n:this.nextSibling[i]=n,this.lastChild[t]=n,this.childCount[t]++}isLeaf(t){return this.firstChild[t]===-1}po(t){let n=Math.max(t,1024),i=(r,o)=>{let s=new o(n);return r&&r.length>0&&s.set(r),s};this.size=i(this.size,Float32Array),this.value=i(this.value,Float32Array),this.colorValue=i(this.colorValue,Float32Array),this.sizeSign=i(this.sizeSign,Int8Array),this.x0=i(this.x0,Float32Array),this.y0=i(this.y0,Float32Array),this.x1=i(this.x1,Float32Array),this.y1=i(this.y1,Float32Array),this.a0=i(this.a0,Float32Array),this.a1=i(this.a1,Float32Array),this.r0=i(this.r0,Float32Array),this.r1=i(this.r1,Float32Array),this.depth=i(this.depth,Int32Array),this.parent=i(this.parent,Int32Array),this.firstChild=i(this.firstChild,Int32Array),this.nextSibling=i(this.nextSibling,Int32Array),this.lastChild=i(this.lastChild,Int32Array),this.childCount=i(this.childCount,Int32Array),this.leafRowIdx=i(this.leafRowIdx,Int32Array),this.name?this.name.length=n:this.name=new Array(n),this.colorLabel?this.colorLabel.length=n:this.colorLabel=new Array(n),this.capacity=n}};function Za(e,t){let n=[],i=t;for(;e.parent[i]!==-1;)n.push(e.name[i]),i=e.parent[i];return n.reverse()}ds();function wr(e){for(let t of e.keys())if(!t.startsWith("__"))return t;return""}var fn=class extends Be{constructor(){super(...arguments);d(this,"ue","");d(this,"s","");d(this,"ce","empty");d(this,"m",new Mr);d(this,"$",-1);d(this,"C",-1);d(this,"he",[]);d(this,"zt",new Map);d(this,"Pi",0);d(this,"b",1/0);d(this,"c",-1/0);d(this,"u",new Map);d(this,"ee",null);d(this,"de",0);d(this,"V",new sn)}colorScaleColumn(){return this.T[1]||null}};Sn();St();Re();function Bt(e,t,n,i,r,o){if(!e||t<=0)return null;let s=new Float64Array(t),l=1/0,a=-1/0;for(let m=0;m<t;m++){let f=e[m+n];s[m]=f,f<l&&(l=f),f>a&&(a=f)}let u=1/0;for(let m=1;m<t;m++){let f=Math.abs(s[m]-s[m-1]);f>0&&f<u&&(u=f)}return(!isFinite(u)||u===0)&&(u=Math.max(1,a-l)),{categoryPositions:s,numericCategoryDomain:{min:l-u/2,max:a+u/2,isDate:r,label:i,bandWidth:u,dateModifiers:r?o:void 0}}}function qa(e,t,n){if(!(n>0)||e.length<2||t===0)return null;let i=new Float64Array(t);for(let o=0;o<e.length-1;o++)for(let s of e[o].runs)s.startIdx>0&&s.startIdx<t&&(i[s.startIdx]+=n);let r=0;for(let o=0;o<t;o++)r+=i[o],i[o]=o+r;return i}function cn(e,t){if(e.length!==1)return{mode:"category"};let n=t[e[0]];return n==="date"||n==="datetime"||n==="integer"||n==="float"?{mode:"numeric",numericType:n}:{mode:"category"}}function xs(e,t,n,i){return!t||e==null||Number.isNaN(e)?"":n==="boolean"?e?"true":"false":n==="date"?ir(e):n==="datetime"?ir(e,void 0,i):n==="integer"?String(e|0):n==="float"?lt(e):String(e)}function wc(e,t,n){if(t!=="date"&&t!=="datetime")return e.map(s=>xs(s,!0,t,n));let i=e.map(s=>s!=null&&!Number.isNaN(s)),r=ra(e.filter((s,l)=>i[l]),void 0,t==="datetime"?n:void 0),o=0;return i.map(s=>s?r[o++]:"")}function _s(e,t,n,i){let r=e.values,o=e.valid,s=new Int32Array(t),l=[""],a=new Map;a.set("",0);let u=new Map,m=[];for(let p=0;p<t;p++){if(!(o?!!(o[p>>3]>>(p&7)&1):!0)){s[p]=-1;continue}let g=r[p],h=u.get(g);h===void 0&&(h=m.length,m.push(g),u.set(g,h)),s[p]=h}let c=wc(m,n,i).map(p=>{let b=a.get(p);return b===void 0&&(b=l.length,l.push(p),a.set(p,b)),b});for(let p=0;p<t;p++)s[p]=s[p]<0?0:c[s[p]];return{indices:s,dictionary:l}}function dn(e,t,n,i=[],r,o=[]){if(r?.mode==="numeric"){let f=e.get("__ROW_PATH_0__");if(f&&f.type!=="string"&&f.values){let c=0,p=f.values,b=f.valid;for(;c<t;){let g=b?!!(b[c>>3]>>(c&7)&1):!0,h=p[c];if(g&&h!=null&&!Number.isNaN(h))break;c++}return{rowPaths:[],numCategories:Math.max(0,t-c),rowOffset:c}}}let s=[];for(let f=0;;f++){let c=e.get(`__ROW_PATH_${f}__`);if(!c)break;if(c.type==="string"&&c.indices&&c.dictionary)s.push({indices:c.indices,dictionary:c.dictionary});else if(c.values){let p=i[f]??"string";s.push(_s(c,t,p,o[f]))}else break}let l=0;if(n>0&&s.length>0)for(;l<t;){let f=!1;for(let c of s){let p=c.dictionary[c.indices[l]];if(p!=null&&p!==""){f=!0;break}}if(f)break;l++}let a=Math.max(0,t-l),u=s.length;return{rowPaths:n>0&&u>0?s.map((f,c)=>{let p=new Array(a),b=0;for(let h=0;h<a;h++){let y=f.dictionary[f.indices[h+l]]??"";p[h]=y,y.length>b&&(b=y.length)}let g=c===u-1?[]:fr(f.indices,f.dictionary,l,l+a).map(h=>({startIdx:h.startIdx-l,endIdx:h.endIdx-l,label:h.label}));return{labels:p,runs:g,maxLabelChars:b}}):[],numCategories:a,rowOffset:l}}function Cs(e,t,n,i){if(e.length===0)return null;for(let c of e)if(c.type!=="string")return null;let r=Math.max(0,t-n),o=[],s=new Map,l=e.map(()=>new Int32Array(r)),a=c=>{let p=s.get(c);return p===void 0&&(p=o.length,o.push(c),s.set(c,p)),p};for(let c=0;c<e.length;c++){let p=e[c].data,b=l[c];for(let g=0;g<r;g++){let h=g+n,y;if(!p)y="(null)";else{let _=p.valid;if(!(_?!!(_[h>>3]>>(h&7)&1):!0))y="(null)";else if(p.indices&&p.dictionary)y=p.dictionary[p.indices[h]]??"(null)";else if(p.values){let x=p.values[h];y=x==null?"(null)":String(x)}else y="(null)"}b[g]=a(y)}}let u=0;for(let c of o)c.length>u&&(u=c.length);return{domain:{levels:[{labels:o.slice(),runs:[],maxLabelChars:u}],numRows:o.length,levelLabels:[i]},perColumnSlots:l}}function Xn(e){e.m.reset(),e.zt.clear();let t=e.m.allocate();e.m.name[t]="Total",e.m.depth[t]=0,e.m.parent[t]=-1,e.zt.set(t,new Map),e.$=t,e.C=t,e.he=[t],e.Pi=0,e.b=1/0,e.c=-1/0,e.u.clear(),e.ee=null,e.de=0}function Rc(e,t,n){let i=e.zt.get(t);i||(i=new Map,e.zt.set(t,i));let r=i.get(n);if(r!==void 0)return r;let o=e.m.allocate();return e.m.name[o]=n,e.m.appendChild(t,o),i.set(n,o),o}function Rr(e,t,n,i,r,o,s){let l=e.$,a=t.length;for(let u=0;u<a;u++){let m=Rc(e,l,t[u]);u===a-1&&((s===0||a===s)&&(e.m.size[m]=Math.abs(n),e.m.sizeSign[m]=n<0?-1:1,e.m.leafRowIdx[m]=o),isNaN(i)||(e.m.colorValue[m]=i,i<e.b&&(e.b=i),i>e.c&&(e.c=i)),r&&(e.m.colorLabel[m]=r,e.u.has(r)||e.u.set(r,e.u.size))),l=m}}function Ja(e,t){let n=e.valid;return!n||!!(n[t>>3]>>(t&7)&1)}function Fr(e,t){return e?.values?Ja(e,t)?e.values[t]:0:1}function Sr(e,t,n){let i=NaN,r="";return!t||!Ja(t,n)?{colorValue:i,colorLabel:r}:(e.ce==="numeric"&&t.values?i=t.values[n]:e.ce==="series"&&t.indices&&t.dictionary&&(r=t.dictionary[t.indices[n]]),{colorValue:i,colorLabel:r})}function Ka(e,t){if(e.ce!=="series"||!t?.dictionary)return;let n=t.dictionary;for(let i=0;i<n.length;i++){let r=n[i];e.u.has(r)||e.u.set(r,e.u.size)}}function Fc(e,t){if(e.E.length===0)return null;let n=e.ue?[e.ue]:[],i=e.s?[e.s]:[],r=rt(t,n,i);return r.length===0?null:r.map(o=>({prefix:o.prefix,sizeCol:e.ue?t.get(`${o.prefix}|${e.ue}`)??null:null,colorCol:e.s?t.get(`${o.prefix}|${e.s}`)??null:null}))}function $n(e,t){let n=[];for(let g=0;;g++){let h=t.get(`__ROW_PATH_${g}__`);if(!h)break;if(h.type==="string"&&h.indices&&h.dictionary)n.push({indices:h.indices,dictionary:h.dictionary,valid:h.valid});else if(h.values){let y=e.p[g],_=e.st[y]??"string";n.push(_s(h,h.values.length,_,e.getDateModifiers(y)))}else break}let i=n.length>0,r=e.p.length,o=Fc(e,t),s=o!==null,l=e.ue?t.get(e.ue):null,a=e.s?t.get(e.s):null,u=s?o[0].sizeCol:l,m=i?n[0].indices.length:u?.values?.length??0;if(m===0)return;if(s)for(let g of o)Ka(e,g.colorCol);else Ka(e,a);let f=e.Pi,c=s&&i?r+1:r;if(!i){let g;for(let[y,_]of t){if(y.startsWith("__")||s&&y.includes("|"))continue;let C=y.lastIndexOf("|"),x=C===-1?y:y.substring(C+1);if(!(x===e.ue||x===e.s)&&_.type==="string"&&_.indices&&_.dictionary){g=_;break}}let h=s?o:null;for(let y=0;y<m;y++){let _=g?.indices&&g?.dictionary?g.dictionary[g.indices[y]]:`Row ${f+y}`;if(h)for(let C of h){let x=Fr(C.sizeCol,y),{colorValue:v,colorLabel:A}=Sr(e,C.colorCol,y);Rr(e,[C.prefix,_],x,v,A,f+y,c)}else{let C=Fr(l,y),{colorValue:x,colorLabel:v}=Sr(e,a,y);Rr(e,[_],C,x,v,f+y,c)}}e.Pi=f+m;return}let p=s?1:0,b=new Array(n.length+p);for(let g=0;g<m;g++){let h=0;for(let y=0;y<n.length;y++){let _=n[y];if(_.valid&&!(_.valid[g>>3]>>(g&7)&1))break;let C=_.dictionary[_.indices[g]];if(!C&&C!=="0")break;b[p+h++]=C}if(h!==0)if(s)for(let y of o){b[0]=y.prefix;let _=b.slice(0,h+1),C=Fr(y.sizeCol,g),{colorValue:x,colorLabel:v}=Sr(e,y.colorCol,g);Rr(e,_,C,x,v,f+g,c)}else{let y=b.slice(0,h),_=Fr(l,g),{colorValue:C,colorLabel:x}=Sr(e,a,g);Rr(e,y,_,C,x,f+g,c)}}e.Pi=f+m}function jn(e){let t=e.m,n=t.value,i=t.size,r=t.firstChild,o=t.nextSibling,s=new Int32Array(128);s[0]=e.$,s[1]=0;let l=1;for(let a=0;a<t.count;a++)n[a]=0;for(;l>0;){l--;let a=s[l*2];if(s[l*2+1]===0){s[l*2+1]=1,l++;for(let m=r[a];m!==-1;m=o[m]){if((l+1)*2>s.length){let f=new Int32Array(s.length*2);f.set(s),s=f}s[l*2]=m,s[l*2+1]=0,l++}}else if(r[a]===-1){let m=i[a];n[a]=m>0?m:0}else{let m=0;for(let f=r[a];f!==-1;f=o[f])m+=n[f];n[a]=m}}if(e.he.length>1){let a=[];for(let f=1;f<e.he.length;f++)a.push(t.name[e.he[f]]);let u=e.$,m=!0;for(let f of a){let p=e.zt.get(u)?.get(f);if(p===void 0){m=!1;break}u=p}if(m&&t.firstChild[u]!==-1){e.C=u,Ir(e,u);return}}e.C=e.$,e.he=[e.$]}function Ir(e,t){let n=[],i=t;for(;i!==-1;)n.unshift(i),i=e.m.parent[i];e.he=n}var Sc=1,vs=14,Qa=1,eu=4;function Dr(e,t,n,i,r,o,s,l,a){if(e.x0[t]=Math.round(n),e.y0[t]=Math.round(i),e.x1[t]=Math.round(r),e.y1[t]=Math.round(o),e.firstChild[t]===-1||(r-n)*(o-i)<eu)return;let m=e.depth[t]-s,f=a&&m===1&&e.firstChild[t]!==-1,c=f?vs:Qa,p=f?Sc:Qa,b=e.x0[t]+p,g=e.y0[t]+c,h=e.x1[t]-p,y=e.y1[t]-p;if(h<=b||y<=g)return;let _=0;for(let C=e.firstChild[t];C!==-1;C=e.nextSibling[C])e.value[C]>0&&(l[_++]=C);_!==0&&Zn(e,l,0,_,b,g,h,y,s,l.subarray(_),a)}function Zn(e,t,n,i,r,o,s,l,a,u,m){let f=i-n;if(f===0)return;if(f===1){Dr(e,t[n],r,o,s,l,a,u,m);return}let c=0;for(let v=n;v<i;v++)c+=e.value[t[v]];let p=c/2,b=0,g=n+1,h=1/0;for(let v=n;v<i-1;v++){b+=e.value[t[v]];let A=Math.abs(b-p);A<h&&(h=A,g=v+1)}let y=0;for(let v=n;v<g;v++)y+=e.value[t[v]];let _=y/c,C=s-r,x=l-o;if(C>=x){let v=Math.round(r+C*_);Zn(e,t,n,g,r,o,v,l,a,u,m),Zn(e,t,g,i,v,o,s,l,a,u,m)}else{let v=Math.round(o+x*_);Zn(e,t,n,g,r,o,s,v,a,u,m),Zn(e,t,g,i,r,v,s,l,a,u,m)}}function tu(e,t,n,i){e.de=As(e,t,n,i,0)}function As(e,t,n,i,r){let o=e.m,s=o.x0,l=o.y0,a=o.x1,u=o.y1,m=o.depth,f=o.firstChild,c=o.nextSibling,p=o.value;(!e.ee||e.ee.length<o.count)&&(e.ee=new Int32Array(o.count));let b=e.ee,g=r,h=new Int32Array(128);h[0]=t;let y=1;for(;y>0;){y--;let _=h[y];if(p[_]<=0||(m[_]>=i&&(b[g++]=_),m[_]-i>=n))continue;let C=a[_]-s[_],x=u[_]-l[_];if(!(C*x<eu))for(let v=f[_];v!==-1;v=c[v]){if(y>=h.length){let A=new Int32Array(h.length*2);A.set(h),h=A}h[y++]=v}}return g}Pn();$t();Ve();ye();function Pr(e,t,n){return .299*e+.587*t+.114*n}function Ic(e,t){let n=Ee(e,t);return[n[0],n[1],n[2]]}function qn(e,t,n,i){let r=e.m,o=r.colorValue[t];if(e.ce==="numeric"&&!isNaN(o)&&e.c>e.b)return Ic(n,Lt(o,e.b,e.c));let s=e.u.get(r.colorLabel[t])??0;return i[s%i.length]??[0,0,0]}function Er(e,t,n,i,r){let o=qn(e,t,n,i),s=e.m.sizeSign[t]<0?r:1;return[o[0],o[1],o[2],s]}be();function Br(e,t,n,i,r,o,s){let l=Math.round(i*n),a=Math.round(r*n);(t.width!==l||t.height!==a)&&(t.width=l,t.height=a,e.Tt=!0);let u=t.getContext("2d");if(u){if(e.Tt){e.ye?.close(),e.ye=null,e.Tt=!1;let m=++e.Vn;o(u),createImageBitmap(t).then(f=>{e.Vn===m?(e.ye?.close(),e.ye=f):f.close()})}else e.ye&&(u.clearRect(0,0,t.width,t.height),u.drawImage(e.ye,0,0));s&&(u.save(),u.scale(n,n),s(u),u.restore())}}mr();ot();Vn();Ve();he();function nu(e,t,n,i,r,o,s,l,a=et){if(n.length===0)return;e.font=`11px ${l}`;let u=Bi(e,n,a.maxColumnPx),{boxW:m,boxH:f}=u,c=i+12,p=r-f-8;c+m>o&&(c=i-m-12),c<0&&(c=4),p<0&&(p=r+12),p+f>s&&(p=s-f-4),Gi(e,u,c,p,t,a.opacity)}he();var iu=24,Dc=8,ru=12,ou=2,su=" \\u203A ";function Gr(e,t,n,i,r){e.ke=[];let o=e.A().di;t.fillStyle=o,t.fillRect(0,0,n,iu),t.font=`11px ${i}`,t.textAlign="left",t.textBaseline="middle";let s=Dc,l=e.m;for(let a=0;a<e.he.length;a++){let u=e.he[a],m=a===e.he.length-1,f=l.name[u];t.fillStyle=r;let c=t.measureText(f).width;t.fillText(f,s,ru),e.ke.push({nodeId:u,x0:s-ou,y0:0,x1:s+c+ou,y1:iu}),s+=c,m||(t.fillText(su,s,ru),s+=t.measureText(su).width)}}function kr(e,t,n,i,r,o,s,l){let a=e.V.hoveredTarget===n?e.V.grid??[]:[];a.length!==0&&nu(t,e.A(),a,i,r,o,s,l,ie(e.t))}function Wr(e,t,n,i,r,o,s,l=null){let a=e.t,u=e.ce==="series"&&e.u.size>1,m=e.ce==="numeric"&&e.b<e.c,f=le(a,u?e.u.size:0);if(f==="none"||!u&&!m){e.I.clearPainted();return}let c=f==="floating",p={mode:c?"floating":"sidebar",legend:e.I,title:e.s||"Legend",opacity:a.legend_opacity},b=c?e.I.floatingBox(a,o,s,u?at(t,r,e.u.size,()=>e.u.keys(),{title:p.title}):Dt(t,r,{min:e.b,max:e.c},void 0,p.title)):null;if(u)b?Pt(t,b,e.u,n,r,p):l?Pt(t,l,e.u,n,r,{...p,sidebarGutter:l.width}):gr(t,lu(o,s,a),e.u,n,r,p);else{let g={min:e.b,max:e.c,label:e.s},h=e.getColumnFormatter(e.s,"value");b?$e(t,b,g,i,r,h,p):on(t,lu(o,s,a),g,i,r,h,p)}}function lu(e,t,n){return new re(e,t,{hasXLabel:!1,hasYLabel:!1,hasLegend:!0,rightExtra:we(n,80)})}function au(e,t){if(e.C===-1)return;let n=t.gl,i=t.cssWidth,r=t.cssHeight;if(i<=0||r<=0)return;let o=e.m,s=e.E.length>0&&e.W.facet_mode==="grid",l=e.he.length>1?28:0,a=e.ce==="series"?e.u.size>1:e.ce==="numeric"&&e.b<e.c,u=$i(e.t,a,90,e.ce==="series"?e.u.size:0),m=new Int32Array(Math.max(o.count,64));if(s)Pc(e,m,i,r,l,u);else{e.g=null;let b=o.depth[e.C];Dr(o,e.C,0,l,i-u,r,b,m,e.Ei),tu(e,e.C,100,b),Ts(e);let g=e.$e,h=e.qe;for(let y=0;y<e.de;y++)g[y]=b,h[y]=e.C}if(!e.r){let b=Z(t,"treemap",Ti,Mi,["u_resolution"],["a_position","a_color"]);e.r=b.program,e.B=b}let f=e.A(),c=f.O,p=xe(f.Ve,c,Math.max(1,e.u.size));if(e.ne){let b=e.ne.getContext("2d");b&&b.clearRect(0,0,e.ne.width,e.ne.height)}e.Tt=!0,Ec(e,n,c,p,f.yi),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.useProgram(e.r),n.uniform2f(e.B.u_resolution,i,r),n.bindBuffer(n.ARRAY_BUFFER,e.Yt),n.enableVertexAttribArray(e.B.a_position),n.vertexAttribPointer(e.B.a_position,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,e.Xt),n.enableVertexAttribArray(e.B.a_color),n.vertexAttribPointer(e.B.a_color,4,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLES,0,e.xr),e.Me(()=>pn(e))}function Pc(e,t,n,i,r,o){let s=e.m,l=[],a=[];for(let b=s.firstChild[e.$];b!==-1;b=s.nextSibling[b])s.value[b]<=0||(l.push(b),a.push(s.name[b]));let u=Math.max(1,i-r),m=Math.max(1,n-o),f=Ge(a,{cssWidth:m,cssHeight:u,hasLegend:!1,xAxis:"none",yAxis:"none",gap:e.W.facet_padding});e.g=f,Ts(e);let c=e.$e,p=0;for(let b=0;b<l.length;b++){let g=l[b],h=f.cells[b];if(!h)continue;let y=s.name[g],_=e.bt.get(y)??g,C=s.depth[_],x=h.layout.e;Dr(s,_,x.x,x.y+r,x.x+x.width,x.y+r+x.height,C,t,e.Ei);let v=As(e,_,100,C,p);c.length<v&&Ts(e);let A=e.$e,T=e.qe;for(let L=p;L<v;L++)A[L]=C,T[L]=_;p=v}e.de=p}function Ts(e){let t=e.ee?.length??e.m.count;(!e.$e||e.$e.length<t)&&(e.$e=new Int32Array(t)),(!e.qe||e.qe.length<t)&&(e.qe=new Int32Array(t))}function Ec(e,t,n,i,r){let o=e.m,s=e.ee,l=e.de,a=e.$e,u=e.qe,m=h=>a?a[h]:o.depth[e.C],f=h=>u?u[h]:e.C,c=0;for(let h=0;h<l;h++){let y=s[h];if(y===f(h))continue;let _=o.x1[y]-o.x0[y],C=o.y1[y]-o.y0[y];_<1||C<1||(o.firstChild[y]===-1?c++:o.depth[y]-m(h)===1&&(c+=2))}let p=new Float32Array(c*6*2),b=new Float32Array(c*6*4),g=0;for(let h=0;h<l;h++){let y=s[h];if(y===f(h))continue;let _=o.x0[y],C=o.y0[y],x=o.x1[y],v=o.y1[y],A=x-_,T=v-C;if(!(A<1||T<1)){if(o.firstChild[y]===-1){let L=Er(e,y,n,i,r);g=Ls(p,b,g,_,C,x-1,v-1,L)}else if(o.depth[y]-m(h)===1){let D=[.25,.25,.25,1];g=Ls(p,b,g,_,v-1,x,v,D),g=Ls(p,b,g,x-1,C,x,v,D)}}}e.xr=g,e.Yt||(e.Yt=t.createBuffer()),t.bindBuffer(t.ARRAY_BUFFER,e.Yt),t.bufferData(t.ARRAY_BUFFER,p.subarray(0,g*2),t.DYNAMIC_DRAW),e.Xt||(e.Xt=t.createBuffer()),t.bindBuffer(t.ARRAY_BUFFER,e.Xt),t.bufferData(t.ARRAY_BUFFER,b.subarray(0,g*4),t.DYNAMIC_DRAW)}function Ls(e,t,n,i,r,o,s,l){let a=n*2,u=n*4;e[a+0]=i,e[a+1]=r,e[a+2]=o,e[a+3]=r,e[a+4]=i,e[a+5]=s,e[a+6]=o,e[a+7]=r,e[a+8]=o,e[a+9]=s,e[a+10]=i,e[a+11]=s;for(let m=0;m<6;m++)t[u+m*4+0]=l[0],t[u+m*4+1]=l[1],t[u+m*4+2]=l[2],t[u+m*4+3]=l[3];return n+6}function pn(e){Bc(e),e.presentOverlay()}function Bc(e){if(!e.l||e.C===-1)return;let t=e.i;if(!t)return;let{dpr:n,cssWidth:i,cssHeight:r}=t,o=e.pe!==-1?e.pe:e.k;Br(e,e.l,n,i,r,s=>Gc(e,s,n,i,r),o!==-1?s=>{let l=e.A(),{fontFamily:a}=l,u=e.m;kc(s,u,o);let m=e.ee,f=e.de,c=e.$e,p=e.qe;for(let b=0;b<f;b++){let g=m[b],h=p?p[b]:e.C;if(g===h||u.firstChild[g]===-1)continue;let y=u.x1[g]-u.x0[g],_=u.y1[g]-u.y0[g],C=c?c[b]:u.depth[e.C],x=u.depth[g]-C;x===1?Nr(s,u,g,y,_,l,!e.Ei):x===2&&Nr(s,u,g,y,_,l,!0)}if(u.firstChild[o]===-1){let b=l.O,g=xe(l.Ve,b,Math.max(1,e.u.size)),h=u.x1[o]-u.x0[o],y=u.y1[o]-u.y0[o];uu(e,s,o,h,y,a,b,g,!0)}e.pe===-1&&e.k!==-1&&Wc(e,s,e.k,i,r,a)}:null)}function Gc(e,t,n,i,r){let o=e.l;t.clearRect(0,0,o.width,o.height),t.save(),t.scale(n,n);let s=e.A(),{fontFamily:l,Ee:a}=s,u=s.O,m=xe(s.Ve,u,Math.max(1,e.u.size)),f=e.m,c=e.ee,p=e.de,b=e.$e,g=e.qe;for(let h=0;h<p;h++){let y=c[h],_=g?g[h]:e.C;if(y===_||f.firstChild[y]!==-1)continue;let C=f.x1[y]-f.x0[y],x=f.y1[y]-f.y0[y];uu(e,t,y,C,x,l,u,m)}for(let h=0;h<p;h++){let y=c[h],_=g?g[h]:e.C;if(y===_||f.firstChild[y]===-1)continue;let C=f.x1[y]-f.x0[y],x=f.y1[y]-f.y0[y],v=b?b[h]:f.depth[e.C],A=f.depth[y]-v;A===1?Nr(t,f,y,C,x,s,!e.Ei):A===2&&Nr(t,f,y,C,x,s,!0)}if(e.he.length>1&&Gr(e,t,i,l,a),Wr(e,o,m,u,s,i,r),e.g){t.font=`11px ${l}`,t.fillStyle=a,t.textAlign="center",t.textBaseline="top";for(let h of e.g.cells){let y=h.layout.e;t.fillText(h.label,y.x+y.width/2,y.y-14)}}t.restore()}function uu(e,t,n,i,r,o,s,l,a=!1){if(i<30||r<14)return;let c=e.m,p=qn(e,n,s,l),b=Pr(p[0],p[1],p[2]),g=a?b>.5?"rgba(0,0,0,0.85)":"rgba(255,255,255,0.9)":b>.5?"rgba(0,0,0,0.5)":"rgba(255,255,255,0.55)",h=Math.min(11,Math.floor(r/2));if(h<7)return;t.font=`${h}px ${o}`;let y=i-8,_=h*1.3,C=Math.max(1,Math.floor((r-8)/_)),x=ha(t,c.name[n],y,C);if(x.length===0)return;let v=x.length*_,A=c.y0[n]+(r-v)/2+_/2;t.fillStyle=g,t.textAlign="center",t.textBaseline="middle";let T=c.x0[n]+i/2;for(let L=0;L<x.length;L++)t.fillText(x[L],T,A+L*_)}function Nr(e,t,n,i,r,{fontFamily:o,Ee:s,backgroundColor:l},a){let u=t.x0[n],m=t.y0[n],f=t.name[n];if(a){if(i<60||r<30)return;let c=12;e.font=`${c}px ${o}`;let p=f,b=i-16;if(e.measureText(p).width>b){for(;p.length>1;)if(p=p.slice(0,-1),e.measureText(p+"\\u2026").width<=b){p+="\\u2026";break}}if(p.length<=3)return;e.save(),e.beginPath(),e.rect(u,m,i,r),e.clip();let h=u+i/2,y=m+r/2;e.textAlign="center",e.textBaseline="middle",e.lineWidth=2,e.strokeStyle=s,e.lineJoin="round",e.strokeText(p,h,y),e.fillStyle=l,e.fillText(p,h,y),e.restore()}else{if(i<40||r<22)return;let c=11;e.font=`${c}px ${o}`;let p=f,b=i-10;if(e.measureText(p).width>b){for(;p.length>1;)if(p=p.slice(0,-1),e.measureText(p+"\\u2026").width<=b){p+="\\u2026";break}}e.fillStyle=s,e.globalAlpha=.85,e.textAlign="left",e.textBaseline="top",e.fillText(p,u+5,m+4),e.globalAlpha=1}}function kc(e,t,n){e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=2,e.strokeRect(t.x0[n],t.y0[n],t.x1[n]-t.x0[n],t.y1[n]-t.y0[n])}function Wc(e,t,n,i,r,o){let s=e.m,l=(s.x0[n]+s.x1[n])/2,a=(s.y0[n]+s.y1[n])/2;kr(e,t,n,l,a,i,r,o)}he();async function Ze(e,t,n){await e.emitClickAndSelect(Gt(e,t,n))}function Gt(e,t,n){let i=e.m,r=Za(i,t),o=e.E.length>0&&e.W.facet_mode==="grid",s=o?r.slice(0,e.E.length):[],l=o?r.slice(e.E.length,e.E.length+e.p.length):r.slice(0,e.p.length),a=n==="leaf"?i.leafRowIdx[t]??null:null;return{rowIdx:a!=null&&a>=0?a:null,columnName:e.ue,groupByValues:l,splitByValues:s}}async function kt(e,t){let n=e.m,i=[],r=[],o=t;for(;n.parent[o]!==-1;)r.push(n.name[o]),o=n.parent[o];r.reverse(),r.length>0?i.push([r.join(" \\u203A ")]):i.push([n.name[t]]);let s=e.getColumnFormatter(e.ue,"value");if(i.push(["Value",s(n.value[t])]),e.s&&!isNaN(n.colorValue[t])){let u=e.getColumnFormatter(e.s,"value");i.push([e.s,u(n.colorValue[t])])}let l=n.leafRowIdx[t];if(n.firstChild[t]===-1&&l!==-1&&e.ze){let u=await e.ze.fetchRow(l);for(let[m,f]of u)f!=null&&(m===e.s&&!isNaN(n.colorValue[t])||(typeof f=="number"?i.push([m,e.getColumnFormatter(m,"value")(f)]):i.push([m,String(f)])))}return n.firstChild[t]!==-1&&i.push(["Children",String(n.childCount[t])]),i}function Or(e,t,n,i){e.v.dismiss(),e.pe=t;let r=e.i?.cssWidth??0,o=e.i?.cssHeight??0;kt(e,t).then(s=>{e.pe===t&&s.length!==0&&e.v.pin(s,{px:n.cx,py:n.cy},{cssWidth:r,cssHeight:o},ie(e.t))}),e.k=-1,i()}function Ur(e){e.v.dismiss(),e.pe=-1}function Hr(e,t,n){let i=e.m;if(e.E.length>0&&e.W.facet_mode==="grid"){let r=t;for(;r!==-1&&i.parent[r]!==e.$;)r=i.parent[r];r!==-1&&e.bt.set(i.name[r],t),e.k=-1,n();return}e.C=t,Ir(e,t),e.k=-1,n()}function zr(e,t,n){let i=e.m,r=i.x0,o=i.y0,s=i.x1,l=i.y1,a=i.depth,u=i.firstChild,m=e.ee,f=e.de,c=e.$e,p=e.qe,b=-1,g=1/0,h=-1,y=1/0,_=-1;if(!m)return{leafId:-1,branchId:-1,inHeader:!1};for(let C=0;C<f;C++){let x=m[C],v=p?p[C]:e.C;if(x===v||!(t>=r[x]&&t<=s[x]&&n>=o[x]&&n<=l[x]))continue;let A=(s[x]-r[x])*(l[x]-o[x]);if(u[x]!==-1){A<y&&(y=A,h=x);let T=c?c[C]:a[e.C],L=a[x]-T;if(L===1&&n<=o[x]+vs&&(_=x),L===2){let D=s[x]-r[x],M=l[x]-o[x];if(D>=60&&M>=30){let E=o[x]+M/2,w=r[x]+D/2;Math.abs(n-E)<10&&Math.abs(t-w)<D*.4&&(_=x)}}}else A<g&&(g=A,b=x)}return _!==-1?{leafId:-1,branchId:_,inHeader:!0}:{leafId:b,branchId:h,inHeader:!1}}function mu(e,t,n){if(e.pe!==-1)return;for(let l of e.ke)if(t>=l.x0&&t<=l.x1&&n>=l.y0&&n<=l.y1){e.v.setCursor("pointer"),e.k=-1,pn(e);return}let{leafId:i,branchId:r,inHeader:o}=zr(e,t,n),s=o?r:i!==-1?i:r;if(s!==e.k){if(e.k=s,e.v.setCursor(r!==-1?"pointer":"default"),s!==-1){let l=e.V.beginHover(s);kt(e,s).then(a=>{e.V.commitHover(l,a)&&pn(e)})}else e.V.clearHover();pn(e)}}function fu(e,t,n){if(e.ke.some(l=>t>=l.x0&&t<=l.x1&&n>=l.y0&&n<=l.y1))return null;let{leafId:r,branchId:o,inHeader:s}=zr(e,t,n);return o!==-1&&s?Gt(e,o,"branch"):r!==-1?Gt(e,r,"leaf"):o!==-1?Gt(e,o,"branch"):null}function cu(e,t,n){if(e.pe!==-1){Kn(e),e.emitUnselect();return}for(let s of e.ke)if(t>=s.x0&&t<=s.x1&&n>=s.y0&&n<=s.y1){s.nodeId!==e.C&&(Vr(e,s.nodeId),e.emitUnselect());return}let{leafId:i,branchId:r,inHeader:o}=zr(e,t,n);r!==-1&&o?(Vr(e,r),Ze(e,r,"branch")):i!==-1?(pu(e,i),Ze(e,i,"leaf")):r!==-1&&(Vr(e,r),Ze(e,r,"branch"))}function du(e,t,n){let i=e.pe!==-1;Kn(e),i&&e.emitUnselect();let{leafId:r,branchId:o}=zr(e,t,n),s=e.m,l=o;if(l===-1&&r!==-1){let a=s.parent[r];a!==e.C&&a!==-1&&(l=a)}l!==-1&&l!==e.C&&s.firstChild[l]!==-1&&(Vr(e,l),Ze(e,l,"branch"),r!==-1&&s.firstChild[r]===-1&&(pu(e,r),Ze(e,r,"leaf")))}function Vr(e,t){Hr(e,t,()=>{e.i&&e.requestRender(e.i)})}function pu(e,t){let n=e.m,i=(n.x0[t]+n.x1[t])/2,r=(n.y0[t]+n.y1[t])/2;Or(e,t,{cx:i,cy:r},()=>pn(e))}function Kn(e){Ur(e)}var Yr=class extends fn{constructor(){super(...arguments);d(this,"r",null);d(this,"B",null);d(this,"Yt",null);d(this,"Xt",null);d(this,"xr",0);d(this,"k",-1);d(this,"pe",-1);d(this,"ke",[]);d(this,"ye",null);d(this,"Tt",!0);d(this,"Vn",0);d(this,"bt",new Map);d(this,"g",null);d(this,"Ei",!1);d(this,"$e",null);d(this,"qe",null)}tooltipCallbacks(){return{onHover:(n,i)=>mu(this,n,i),onLeave:()=>{this.k!==-1&&this.pe===-1&&(this.k=-1,this.i&&this.requestRender(this.i))},onClickPre:(n,i)=>(cu(this,n,i),!0),onDblClick:(n,i)=>du(this,n,i)}}clickTargetAt(n,i){return fu(this,n,i)}async uploadAndRender(n,i,r,o){if(this.i=n,r===0){let s=this.T;if(this.ue=s[0]||wr(i)||"",this.s=s[1]||"",!this.s)this.ce="empty";else{let l=this.ot[this.s],a=l==="float"||l==="integer"||l==="date"||l==="datetime";this.ce=a?"numeric":"series"}this.k=-1,this.pe=-1,this.ke=[],this.bt.clear(),this.g=null,this.$e=null,this.qe=null,this.xr=0,this.V.clearHover(),this.V.invalidatePin(),Kn(this),this.ye?.close(),this.ye=null,this.Tt=!0,this.Vn++,Xn(this)}$n(this,i),jn(this),this.$!==-1&&await this.requestRender(n)}Nt(n){this.$!==-1&&(this.i=n,au(this,n))}destroyInternal(){Kn(this),this.ye?.close(),this.ye=null;let n=this.i?.gl;n&&(this.Yt&&n.deleteBuffer(this.Yt),this.Xt&&n.deleteBuffer(this.Xt)),this.Yt=null,this.Xt=null,this.r=null,this.B=null,this.$=-1,this.C=-1,this.he=[],this.zt.clear(),this.ee=null,this.de=0,this.ke=[],this.bt.clear(),this.g=null,this.$e=null,this.qe=null}};Pn();We();be();var bu=4,Jn=30;function Nc(e,t){let n=0,i=e.depth[t],r=new Int32Array(128);r[0]=t;let o=1;for(;o>0;){o--;let s=r[o],l=e.depth[s]-i;l>n&&(n=l);for(let a=e.firstChild[s];a!==-1;a=e.nextSibling[a]){if(o>=r.length){let u=new Int32Array(r.length*2);u.set(r),r=u}r[o++]=a}}return n}function Ms(e,t,n){let i=e.depth[t],r=Math.max(1,Nc(e,t)),s=Math.max(0,n-Jn)/r;e.a0[t]=0,e.a1[t]=2*Math.PI,e.r0[t]=0,e.r1[t]=Jn,gu(e,t,0,2*Math.PI,Jn,s,i)}function gu(e,t,n,i,r,o,s){let l=e.value[t];if(l<=0)return;let a=i-n,u=n;for(let m=e.firstChild[t];m!==-1;m=e.nextSibling[m]){let f=e.value[m];if(f<=0)continue;let c=f/l,p=u,b=u+a*c;u=b;let g=r,h=r+o;e.a0[m]=p,e.a1[m]=b,e.r0[m]=g,e.r1[m]=h;let y=b-p,_=(g+h)/2;y*_*o<bu||e.firstChild[m]!==-1&&gu(e,m,p,b,h,o,s)}}function hu(e,t){e.de=ws(e,t,0)}function ws(e,t,n){let i=e.m,r=i.a0,o=i.a1,s=i.r0,l=i.r1,a=i.firstChild,u=i.nextSibling,m=i.value;(!e.ee||e.ee.length<i.count)&&(e.ee=new Int32Array(i.count));let f=e.ee,c=n,p=new Int32Array(128);p[0]=t;let b=1;for(;b>0;){b--;let g=p[b];if(m[g]<=0)continue;f[c++]=g;let h=o[g]-r[g],y=(s[g]+l[g])/2,_=h*y,C=l[g]-s[g];if(!(_*C<bu))for(let x=a[g];x!==-1;x=u[x]){if(b>=p.length){let v=new Int32Array(p.length*2);v.set(p),p=v}p[b++]=x}}return c}$t();Ve();var Xr=32,Oc=28,Uc=90;function $r(e,t){if(e.d.length===0)return{centerX:e.gt,centerY:e.ht};let n=e.m;for(let i of e.d){let r=t;for(;r!==-1;){if(r===i.drillRoot)return{centerX:i.centerX,centerY:i.centerY};r=n.parent[r]}}return{centerX:e.gt,centerY:e.ht}}function _u(e,t){if(e.C===-1)return;let n=t.gl,i=t.cssWidth,r=t.cssHeight;if(i<=0||r<=0)return;let o=e.E.length>0&&e.W.facet_mode==="grid",s=e.ce==="series"?e.u.size>1:e.ce==="numeric"&&e.b<e.c,l=!o&&e.he.length>1?Oc:0,a=$i(e.t,s,Uc,e.ce==="series"?e.u.size:0);if(o)Hc(e,i,r,a);else{e.g=null,e.d=[];let b=i-a,g=r-l;e.gt=b/2,e.ht=l+g/2,e._r=Math.max(0,Math.min(b,g)/2-4),Ms(e.m,e.C,e._r),hu(e,e.C)}Vc(e,t);let u=e.A(),m=u.O,f=xe(u.Ve,m,Math.max(1,e.u.size));if(e.ne){let b=e.ne.getContext("2d");b&&b.clearRect(0,0,e.ne.width,e.ne.height)}let c=t.dpr;e.Tt=!0,zc(e,n,m,f,u.yi,c),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.useProgram(e.r);let p=e.B;if(n.uniform2f(p.u_resolution,n.canvas.width,n.canvas.height),n.uniform1f(p.u_border_px,u.to*c),e.d.length>0)for(let b of e.d)b.instanceCount!==0&&(n.uniform2f(p.u_center,b.centerX*c,b.centerY*c),yu(e,n,t,b.instanceStart,b.instanceCount));else n.uniform2f(p.u_center,e.gt*c,e.ht*c),yu(e,n,t,0,e.Cr);e.Me(()=>ct(e))}function Hc(e,t,n,i){let r=e.m,o=[],s=[];for(let f=r.firstChild[e.$];f!==-1;f=r.nextSibling[f])r.value[f]<=0||(o.push(f),s.push(r.name[f]));let l=Math.max(1,t-i),a=Ge(s,{cssWidth:l,cssHeight:n,hasLegend:!1,xAxis:"none",yAxis:"none",gap:e.W.facet_padding});e.g=a;let u=[],m=0;for(let f=0;f<o.length;f++){let c=o[f],p=a.cells[f];if(!p)continue;let b=r.name[c],g=e.bt.get(b)??c,h=p.layout.e,y=h.x+h.width/2,_=h.y+h.height/2,C=Math.max(0,Math.min(h.width,h.height)/2-4);Ms(r,g,C);let x=ws(e,g,m),v=m,A=x-m;u.push({label:b,centerX:y,centerY:_,maxRadius:C,drillRoot:g,instanceStart:v,instanceCount:A,nodeStart:v,nodeCount:A}),m=x}e.de=m,e.d=u,u.length>0&&(e.gt=u[0].centerX,e.ht=u[0].centerY,e._r=u[0].maxRadius)}function Vc(e,t){if(e.r)return;let n=t.gl,i=Z(t,"sunburst-arc",Ai,Li,["u_center","u_resolution","u_border_px"],["a_strip_t","a_side","a_angles","a_radii","a_color"]);e.r=i.program,e.B=i;let r=new Float32Array((Xr+1)*2*2);for(let o=0;o<=Xr;o++){let s=o/Xr,l=o*4;r[l+0]=s,r[l+1]=0,r[l+2]=s,r[l+3]=1}e.yn=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,e.yn),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW),e.xn=n.createBuffer()}function zc(e,t,n,i,r,o){let s=e.m,l=e.ee,a=e.d.length>0,u=a?e.d.reduce((p,b)=>p+b.instanceCount,0):e.de,m=new Float32Array(u*8),f=0,c=(p,b,g)=>{let h=f;for(let y=p;y<b;y++){let _=l[y];if(_===g)continue;let C=s.a0[_],x=s.a1[_],v=s.r0[_],A=s.r1[_];if(x<=C||A<=v)continue;let T=Er(e,_,n,i,r),L=f*8;m[L+0]=C,m[L+1]=x,m[L+2]=v*o,m[L+3]=A*o,m[L+4]=T[0],m[L+5]=T[1],m[L+6]=T[2],m[L+7]=T[3],f++}return{rangeStart:h,rangeCount:f-h}};if(a)for(let p of e.d){let b=p.instanceStart,g=b+p.instanceCount,{rangeStart:h,rangeCount:y}=c(b,g,p.drillRoot);p.instanceStart=h,p.instanceCount=y}else c(0,e.de,e.C);e.Cr=f,t.bindBuffer(t.ARRAY_BUFFER,e.xn),t.bufferData(t.ARRAY_BUFFER,m.subarray(0,f*8),t.DYNAMIC_DRAW)}function yu(e,t,n,i,r){if(r===0)return;let o=e.B;t.bindBuffer(t.ARRAY_BUFFER,e.yn);let s=2*Float32Array.BYTES_PER_ELEMENT;t.enableVertexAttribArray(o.a_strip_t),t.vertexAttribPointer(o.a_strip_t,1,t.FLOAT,!1,s,0),t.enableVertexAttribArray(o.a_side),t.vertexAttribPointer(o.a_side,1,t.FLOAT,!1,s,Float32Array.BYTES_PER_ELEMENT);let l=ee(n),{setDivisor:a}=l;a(o.a_strip_t,0),a(o.a_side,0),t.bindBuffer(t.ARRAY_BUFFER,e.xn);let u=8*Float32Array.BYTES_PER_ELEMENT,m=Float32Array.BYTES_PER_ELEMENT,f=i*u;t.enableVertexAttribArray(o.a_angles),t.vertexAttribPointer(o.a_angles,2,t.FLOAT,!1,u,f),a(o.a_angles,1),t.enableVertexAttribArray(o.a_radii),t.vertexAttribPointer(o.a_radii,2,t.FLOAT,!1,u,f+2*m),a(o.a_radii,1),t.enableVertexAttribArray(o.a_color),t.vertexAttribPointer(o.a_color,4,t.FLOAT,!1,u,f+4*m),a(o.a_color,1),l.drawArraysInstanced(t.TRIANGLE_STRIP,0,2*(Xr+1),r),a(o.a_angles,0),a(o.a_radii,0),a(o.a_color,0)}function ct(e){Yc(e),e.presentOverlay()}function Yc(e){if(!e.l||e.C===-1)return;let t=e.i;if(!t)return;let{dpr:n,cssWidth:i,cssHeight:r}=t;Br(e,e.l,n,i,r,o=>Xc(e,o,n,i,r),e.k!==-1?o=>{$c(o,e,e.k),jc(e,o,e.k,i,r,e.A().fontFamily)}:null)}function Xc(e,t,n,i,r){let o=e.l;t.clearRect(0,0,o.width,o.height),t.save(),t.scale(n,n);let s=e.A(),{fontFamily:l,Ee:a,di:u}=s,m=s.O,f=xe(s.Ve,m,Math.max(1,e.u.size)),c=e.m,p=e.ee,b=e.de,g=e.d.length>0;if(g)for(let y of e.d){let _=y.nodeStart+y.nodeCount;for(let C=y.nodeStart;C<_;C++){let x=p[C];x!==y.drillRoot&&xu(e,t,x,l,m,f,y.centerX,y.centerY)}}else for(let y=0;y<b;y++){let _=p[y];_!==e.C&&xu(e,t,_,l,m,f,e.gt,e.ht)}let h=Math.max(0,Jn-s.to*.5);if(t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",g){for(let y of e.d)if(t.beginPath(),t.fillStyle=u,t.arc(y.centerX,y.centerY,h,0,2*Math.PI),t.fill(),t.fillStyle=a,t.font=`11px ${l}`,t.fillText(c.name[y.drillRoot],y.centerX,y.centerY),e.g){let _=e.g.cells.find(C=>C.label===y.label);_?.titleRect&&(t.fillStyle=a,t.font=`11px ${l}`,t.textBaseline="middle",t.fillText(y.label,_.titleRect.x+_.titleRect.width/2,_.titleRect.y+_.titleRect.height/2))}}else t.beginPath(),t.arc(e.gt,e.ht,h,0,2*Math.PI),t.fill(),t.fillStyle=a,t.font=`11px ${l}`,t.fillText(c.name[e.C],e.gt,e.ht);!g&&e.he.length>1&&Gr(e,t,i,l,a),Wr(e,o,f,m,s,i,r,g?e.g?.legendRect??null:null),t.restore()}function xu(e,t,n,i,r,o,s,l){let a=e.m,u=a.a0[n],m=a.a1[n],f=a.r0[n],c=a.r1[n],p=c-f,b=(f+c)/2,h=(m-u)*b;if(p<16||h<8)return;let y=Math.min(11,Math.floor(h*.7));if(y<7)return;t.font=`${y}px ${i}`;let _=a.name[n],C=p-4,x=_;if(t.measureText(x).width>C){for(;x.length>1;)if(x=x.slice(0,-1),t.measureText(x+"\\u2026").width<=C){x+="\\u2026";break}}if(x.length<2)return;let v=(u+m)/2;t.save(),t.translate(s,l);let A=v,T=v>Math.PI/2&&v<3*Math.PI/2;e.bo==="upright"&&T&&(A+=Math.PI),t.rotate(A);let L=qn(e,n,r,o),D=Pr(L[0],L[1],L[2]);t.fillStyle=D>.5?"rgba(0,0,0,0.85)":"rgba(255,255,255,0.9)",t.textAlign="center",t.textBaseline="middle";let M=e.bo==="upright"&&T?-b:b;t.fillText(x,M,0),t.restore()}function $c(e,t,n){let i=t.m,r=i.a0[n],o=i.a1[n],s=i.r0[n],l=i.r1[n],{centerX:a,centerY:u}=$r(t,n);e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=2,e.beginPath(),e.arc(a,u,l,r,o),e.arc(a,u,s,o,r,!0),e.closePath(),e.stroke()}function jc(e,t,n,i,r,o){let s=e.m,l=(s.a0[n]+s.a1[n])/2,a=(s.r0[n]+s.r1[n])/2,{centerX:u,centerY:m}=$r(e,n),f=u+Math.cos(l)*a,c=m+Math.sin(l)*a;kr(e,t,n,f,c,i,r,o)}function Fs(e,t,n){if(e.d.length===0)return{centerX:e.gt,centerY:e.ht,drillRoot:e.C};for(let i of e.d){let r=t-i.centerX,o=n-i.centerY;if(!(Math.sqrt(r*r+o*o)>i.maxRadius+4))return{centerX:i.centerX,centerY:i.centerY,drillRoot:i.drillRoot}}return null}function Zc(e,t,n){let i=e.m,r=t;for(;r!==-1;){if(r===n)return!0;r=i.parent[r]}return!1}function Ss(e,t,n){let i=Fs(e,t,n);if(!i)return-1;let r=e.m,o=e.ee,s=e.de;if(!o)return-1;let l=t-i.centerX,a=n-i.centerY,u=Math.sqrt(l*l+a*a),m=Math.atan2(a,l);if(m<0&&(m+=2*Math.PI),u<r.r1[e.$]+.001&&i.drillRoot!==e.$)return i.drillRoot;let f=e.d.length>0;for(let c=0;c<s;c++){let p=o[c];if(p===i.drillRoot||f&&!Zc(e,p,i.drillRoot))continue;let b=r.a0[p],g=r.a1[p],h=r.r0[p],y=r.r1[p];if(!(u<h||u>y)&&!(m<b||m>g))return p}return-1}function Cu(e,t,n){if(e.pe!==-1)return;for(let o of e.ke)if(t>=o.x0&&t<=o.x1&&n>=o.y0&&n<=o.y1){e.v.setCursor("pointer"),e.k!==-1&&(e.k=-1,ct(e));return}let i=Ss(e,t,n),r=e.m;if(e.v.setCursor(i!==-1&&r.firstChild[i]!==-1?"pointer":"default"),i!==e.k){if(e.k=i,i!==-1){let o=e.V.beginHover(i);kt(e,i).then(s=>{e.V.commitHover(o,s)&&ct(e)})}else e.V.clearHover();ct(e)}}function vu(e,t,n){if(e.ke.some(a=>t>=a.x0&&t<=a.x1&&n>=a.y0&&n<=a.y1))return null;let r=e.m,o=Fs(e,t,n);if(o&&Math.hypot(t-o.centerX,n-o.centerY)<r.r1[e.$]+.001)return null;let s=Ss(e,t,n);if(s===-1)return null;let l=r.firstChild[s]!==-1?"branch":"leaf";return Gt(e,s,l)}function Au(e,t,n){if(e.pe!==-1){jr(e),e.emitUnselect();return}for(let s of e.ke)if(t>=s.x0&&t<=s.x1&&n>=s.y0&&n<=s.y1){s.nodeId!==e.C&&(Rs(e,s.nodeId),e.emitUnselect());return}let i=e.m,r=Fs(e,t,n);if(r){let s=t-r.centerX,l=n-r.centerY;if(Math.sqrt(s*s+l*l)<i.r1[e.$]+.001){let u=i.parent[r.drillRoot];if(u!==-1&&u!==e.$)Rs(e,u),e.emitUnselect();else if(e.d.length>0){let m=e.d.find(f=>f.drillRoot===r.drillRoot);m&&(e.bt.delete(m.label),e.emitUnselect()),e.i&&e.requestRender(e.i)}return}}let o=Ss(e,t,n);o!==-1&&(i.firstChild[o]!==-1?(Rs(e,o),Ze(e,o,"branch")):(qc(e,o),Ze(e,o,"leaf")))}function Rs(e,t){Hr(e,t,()=>{e.i&&e.requestRender(e.i)})}function qc(e,t){let n=e.m,i=(n.a0[t]+n.a1[t])/2,r=(n.r0[t]+n.r1[t])/2,{centerX:o,centerY:s}=$r(e,t),l=o+Math.cos(i)*r,a=s+Math.sin(i)*r;Or(e,t,{cx:l,cy:a},()=>ct(e))}function jr(e){Ur(e)}var Zr=class extends fn{constructor(){super(...arguments);d(this,"r",null);d(this,"B",null);d(this,"yn",null);d(this,"xn",null);d(this,"Cr",0);d(this,"bo","upright");d(this,"gt",0);d(this,"ht",0);d(this,"_r",0);d(this,"k",-1);d(this,"pe",-1);d(this,"ke",[]);d(this,"ye",null);d(this,"Tt",!0);d(this,"Vn",0);d(this,"g",null);d(this,"bt",new Map);d(this,"d",[])}tooltipCallbacks(){return{onHover:(n,i)=>Cu(this,n,i),onLeave:()=>{this.k!==-1&&this.pe===-1&&(this.k=-1,ct(this))},onClickPre:(n,i)=>(Au(this,n,i),!0)}}clickTargetAt(n,i){return vu(this,n,i)}async uploadAndRender(n,i,r,o){if(this.i=n,r===0){let s=this.T;if(this.ue=s[0]||wr(i)||"",this.s=s[1]||"",!this.s)this.ce="empty";else{let l=this.ot[this.s],a=l==="float"||l==="integer"||l==="date"||l==="datetime";this.ce=a?"numeric":"series"}this.k=-1,this.pe=-1,this.ke=[],this.bt.clear(),this.g=null,this.d=[],this.Cr=0,this.V.clearHover(),this.V.invalidatePin(),jr(this),this.ye?.close(),this.ye=null,this.Tt=!0,this.Vn++,Xn(this)}$n(this,i),jn(this),this.$!==-1&&await this.requestRender(n)}Nt(n){this.$!==-1&&(this.i=n,_u(this,n))}destroyInternal(){jr(this),this.ye?.close(),this.ye=null;let n=this.i?.gl;n&&(this.yn&&n.deleteBuffer(this.yn),this.xn&&n.deleteBuffer(this.xn)),this.yn=null,this.xn=null,this.r=null,this.B=null,this.$=-1,this.C=-1,this.he=[],this.zt.clear(),this.ee=null,this.de=0,this.ke=[],this.g=null,this.bt.clear(),this.d=[]}};Wi();Fn();var bn=class extends Be{constructor(){super(...arguments);d(this,"Fe",[]);d(this,"j",0);d(this,"tt",0);d(this,"r",null);d(this,"Y",null);d(this,"f",null);d(this,"oe",null);d(this,"Q",null);d(this,"fe",null);d(this,"Li",!0)}getZoomConfig(){return{lockAxis:"y"}}};Sn();function qr(e,t=.5,n=.1){let i=t/Math.max(1,e),r=i*(1-n)/2;return{slotWidth:i,halfWidth:r}}ye();function Lu(e,t,n="bar"){let i=t?.[e]?.chart_type?.toLowerCase?.();return i==="bar"||i==="line"||i==="scatter"||i==="area"?i:n}function Tu(e,t,n){let i=n?.[e]?.stack;return typeof i=="boolean"?i:t==="bar"||t==="area"}function Is(e,t){return t?.[e]?.alt_axis===!0}function Mu(e,t,n){let i=n?.[e.aggName];if(!i)return null;let r=typeof i.palette=="string"?Kc(i.palette):null;if(r&&r.length>0){let o=t?0:e.splitIdx%r.length;return r[o]}return typeof i.color=="string"?Dl(i.color)??null:null}var Kr=new Map;function Kc(e){let t=Kr.get(e);return t===void 0&&(t=Zi(e),Kr.size>256&&Kr.clear(),Kr.set(e,t)),t}function wu(e,t,n){if(t!=="line"&&t!=="area")return"skip";let i=n?.[e]?.interpolate;return i===void 0||t==="area"?"solid":i}var Ru=50,Wt=0,Jr=1;function Qr(){return{count:0,catIdx:new Int32Array(0),seriesId:new Int32Array(0),axis:new Uint8Array(0),chartType:new Uint8Array(0),xCenter:new Float64Array(0),halfWidth:new Float64Array(0),y0:new Float64Array(0),y1:new Float64Array(0)}}function Jc(e,t){return e&&e.catIdx.length>=t?(e.count=0,e):{count:0,catIdx:new Int32Array(t),seriesId:new Int32Array(t),axis:new Uint8Array(t),chartType:new Uint8Array(t),xCenter:new Float64Array(t),halfWidth:new Float64Array(t),y0:new Float64Array(t),y1:new Float64Array(t)}}function Nt(e,t,n,i,r){let o=e.seriesId[t],s=e.catIdx[t];return{catIdx:s,aggIdx:Math.floor(o/n),splitIdx:o%n,seriesId:o,xCenter:e.xCenter[t],halfWidth:e.halfWidth[t],y0:e.y0[t],y1:e.y1[t],value:i[s*r+o],axis:e.axis[t],chartType:e.chartType[t]===Wt?"bar":"area"}}function Fu(e,t){return e&&e.length>=t?e:new Float64Array(Math.max(t,e?.length??0))}function Su(e,t){e[t>>3]|=1<<(t&7)}function Iu(e){let{columns:t,numRows:n,columnSlots:i,groupBy:r,splitBy:o,groupByTypes:s,dateModifiers:l,columnsConfig:a,defaultChartType:u,autoAltYAxis:m,bandInnerFrac:f,barInnerPad:c,groupPad:p,includeZero:b,facetSplits:g,scratchBars:h,scratchPosStack:y,scratchNegStack:_}=e,C=cn(r,s),x={aggregates:[],splitPrefixes:[],rowPaths:[],numCategories:0,rowOffset:0,axisMode:C,numericCategoryDomain:null,categoryPositions:null,series:[],bars:Qr(),posStack:y??null,negStack:_??null,samples:new Float32Array(0),sampleValid:new Uint8Array(0),leftDomain:{min:0,max:0},rightDomain:null,hasRightAxis:!1,leftValueAxisMode:"numeric",rightValueAxisMode:null,leftValueCategoryDomain:null,rightValueCategoryDomain:null},v=i.filter(F=>!!F);if(v.length===0)return x;let A=[];if(o.length>0){for(let F of rt(t,[],v))F.colNames.size>0&&A.push(F.prefix);A.length===0&&A.push("")}else A.push("");let T=r.map(F=>s[F]??"string"),{rowPaths:L,numCategories:D,rowOffset:M}=dn(t,n,r.length,T,C,r.map(F=>l?.get(F)));if(D===0)return{...x,rowPaths:L,rowOffset:M};let E=[],w=v.length,I=A.length;for(let F=0;F<w;F++)for(let W=0;W<I;W++){let O=v[F],Y=A[W],$=Y===""?O:`${Y}${w>1?` | ${O}`:""}`,X=Lu(O,a,u),q=Tu(O,X,a),ve=wu(O,X,a);E.push({seriesId:F*I+W,aggIdx:F,splitIdx:W,aggName:O,splitKey:Y,label:$,color:[.5,.5,.5],axis:0,chartType:X,stack:q,start:-1,end:-1,interpolateMode:ve})}let G=[];for(let F=0;F<w;F++)G.push(b?{min:0,max:0}:{min:1/0,max:-1/0});let P=D,S=E.length,k=g?P*w*I:P*w,B=Fu(y??null,k),V=Fu(_??null,k);B.fill(0,0,k),V.fill(0,0,k);let N=new Float32Array(P*S),H=new Uint8Array(P*S+7>>3),z=null,K=null,ue=1;if(C.mode==="numeric"&&P>0){let F=t.get("__ROW_PATH_0__"),W=Bt(F?.values,P,M,r[0]??"",C.numericType==="date"||C.numericType==="datetime",C.numericType==="datetime"?l?.get(r[0]):void 0);W&&(z=W.categoryPositions,K=W.numericCategoryDomain,ue=W.numericCategoryDomain.bandWidth)}else C.mode==="category"&&(z=qa(L,P,p));let Se=qr(w,f,c),gt=Se.slotWidth*ue,Ie=Se.halfWidth*ue,Ke=new Float64Array(w),si=(w-1)/2;for(let F=0;F<w;F++)Ke[F]=(F-si)*gt;let Cn=new Array(w*I),li=new Array(w*I);for(let F=0;F<w;F++){let W=v[F];for(let O=0;O<I;O++){let Y=A[O],$=Y===""?W:`${Y}|${W}`,X=t.get($),q=F*I+O;Cn[q]=X?.values??null,li[q]=X?.valid??null}}let Ce=new Array(w),me=new Array(w),se=!1;for(let F=0;F<w;F++){let W=v[F],O=A[0],Y=O===""?W:`${O}|${W}`;Ce[F]=t.get(Y)?.type==="string",me[F]=Is(W,a)?1:0,Ce[F]&&(se=!0)}let oe=[],De=[],Ne=[],ai=[];for(let F=0;F<w;F++){let W=v[F];for(let O=0;O<I;O++){let Y=A[O],$=Y===""?W:`${Y}|${W}`,X=F*I+O,q={name:$,type:Ce[F]?"string":"numeric",data:t.get($)};me[F]===0?(oe.push(q),Ne.push(X)):(De.push(q),ai.push(X))}}let Fo=oe.map(F=>F.name).filter((F,W,O)=>O.indexOf(F)===W).join(", "),So=De.map(F=>F.name).filter((F,W,O)=>O.indexOf(F)===W).join(", "),Q=oe.length>0?Cs(oe,n,M,Fo):null,Pe=De.length>0?Cs(De,n,M,So):null,Io=new Array(w*I).fill(null);if(Q)for(let F=0;F<Ne.length;F++)Io[Ne[F]]=Q.perColumnSlots[F];if(Pe)for(let F=0;F<ai.length;F++)Io[ai[F]]=Pe.perColumnSlots[F];let Mm=P*w*I,j=Jc(h??null,Mm),te=0;for(let F=0;F<P;F++){let W=F+M;for(let O=0;O<w;O++)for(let Y=0;Y<I;Y++){let $=O*I+Y,X=Io[$];if(X){let fe=O*I+Y,Te=F*S+fe;N[Te]=X[F],Su(H,Te);continue}let q=Cn[$];if(!q)continue;let ve=li[$];if(ve&&!(ve[W>>3]>>(W&7)&1))continue;let ne=q[W];if(!isFinite(ne))continue;let Ut=O*I+Y,yt=F*S+Ut;N[yt]=ne,Su(H,yt)}}for(let F=0;F<S;F++){let W=-1,O=-1;for(let Y=0;Y<P;Y++){let $=Y*S+F;H[$>>3]>>($&7)&1&&(W===-1&&(W=Y),O=Y)}E[F].start=W,E[F].end=O}for(let F=0;F<S;F++){let W=E[F];if(!(W.start<0)&&W.interpolateMode!=="skip"){if(W.chartType==="line"){let O=W.start;for(let Y=W.start+1;Y<=W.end;Y++){let $=Y*S+F;if(H[$>>3]>>($&7)&1){if(Y-O>1){let q=O*S+F,ve=N[q],ne=N[$],Ut=z?z[O]:O,fe=(z?z[Y]:Y)-Ut;for(let Te=1;Te<Y-O;Te++){let ge=O+Te,Me=z?z[ge]:ge,Pm=fe===0?0:(Me-Ut)/fe;N[ge*S+F]=ve+(ne-ve)*Pm}}O=Y}}}else if(W.chartType==="area"){for(let O=0;O<W.start;O++)N[O*S+F]=0;for(let O=W.end+1;O<P;O++)N[O*S+F]=0;W.start=0,W.end=P-1}}}for(let F=0;F<P;F++){let W=z?z[F]:F;for(let O=0;O<w;O++){let Y=Ke[O],$=W+Y,X=G[O];for(let q=0;q<I;q++){let ve=O*I+q,ne=E[ve];if(F<ne.start||F>ne.end)continue;let Ut=ne.chartType==="line"||ne.chartType==="area"&&ne.interpolateMode!=="skip",yt=F*S+ve;if(!Ut&&!(H[yt>>3]>>(yt&7)&1))continue;let fe=N[yt];if((ne.chartType==="bar"||ne.chartType==="area")&&ne.stack){if(fe===0&&(ne.chartType!=="area"||ne.interpolateMode==="skip"))continue;let Te=g?(F*w+O)*I+q:F*w+O,ge,Me;fe>=0?(ge=B[Te],Me=ge+fe,B[Te]=Me):(ge=V[Te],Me=ge+fe,V[Te]=Me),ge<X.min&&(X.min=ge),Me<X.min&&(X.min=Me),ge>X.max&&(X.max=ge),Me>X.max&&(X.max=Me),j.catIdx[te]=F,j.seriesId[te]=ve,j.axis[te]=0,j.chartType[te]=ne.chartType==="bar"?Wt:Jr,j.xCenter[te]=$,j.halfWidth[te]=Ie,j.y0[te]=ge,j.y1[te]=Me,te++}else if(fe<X.min&&(X.min=fe),fe>X.max&&(X.max=fe),b&&(0<X.min&&(X.min=0),0>X.max&&(X.max=0)),ne.chartType==="bar"||ne.chartType==="area"){if(fe===0)continue;j.catIdx[te]=F,j.seriesId[te]=ve,j.axis[te]=0,j.chartType[te]=ne.chartType==="bar"?Wt:Jr,j.xCenter[te]=$,j.halfWidth[te]=Ie,j.y0[te]=0,j.y1[te]=fe,te++}}}}j.count=te;let Ot=!1;if(m&&w>=2&&!se){let F=new Array(w),W=0,O=1/0;for(let Y=0;Y<w;Y++){let $=G[Y],X=Math.max(Math.abs($.min),Math.abs($.max),1e-12);F[Y]=X,X>W&&(W=X),X<O&&(O=X)}if(W/O>Ru){let Y=W/Math.sqrt(Ru);for(let $=0;$<w;$++)if(F[$]<Y)for(let q of E)q.aggIdx===$&&(q.axis=1);for(let $=0;$<j.count;$++)j.axis[$]=E[j.seriesId[$]].axis;Ot=E.some($=>$.axis===1)}}let ll=!1;for(let F=0;F<w;F++)if(Is(v[F],a))for(let W of E)W.aggIdx===F&&(W.axis=1,ll=!0);if(ll){for(let F=0;F<j.count;F++)j.axis[F]=E[j.seriesId[F]].axis;Ot=!0}let Oe=b?{min:0,max:0}:{min:1/0,max:-1/0},ht=b?{min:0,max:0}:{min:1/0,max:-1/0};for(let F=0;F<j.count;F++){let W=j.axis[F]===0?Oe:ht,O=j.y0[F],Y=j.y1[F];O<W.min&&(W.min=O),Y<W.min&&(W.min=Y),O>W.max&&(W.max=O),Y>W.max&&(W.max=Y)}for(let F=0;F<S;F++){let W=E[F];if(W.stack&&(W.chartType==="bar"||W.chartType==="area")||W.start<0)continue;let O=W.chartType==="line"||W.chartType==="area"&&W.interpolateMode!=="skip",Y=W.axis===0?Oe:ht;for(let $=W.start;$<=W.end;$++){let X=$*S+F;if(!O&&!(H[X>>3]>>(X&7)&1))continue;let q=N[X];q<Y.min&&(Y.min=q),q>Y.max&&(Y.max=q)}}(!isFinite(Oe.min)||!isFinite(Oe.max)||Oe.min===0&&Oe.max===0)&&(Oe.min=0,Oe.max=1);let wm=!isFinite(ht.min)||!isFinite(ht.max)||ht.min===0&&ht.max===0,Rm=Ot?wm?{min:0,max:1}:ht:null,Fm=Q?"category":"numeric",Sm=Ot?Pe?"category":"numeric":null,Im=Q&&Q.domain.numRows>0?{min:0,max:Math.max(0,Q.domain.numRows-1)}:Oe,Dm=Pe&&Pe.domain.numRows>0&&Ot?{min:0,max:Math.max(0,Pe.domain.numRows-1)}:Rm;return{aggregates:v,splitPrefixes:A,rowPaths:L,numCategories:D,rowOffset:M,axisMode:C,numericCategoryDomain:K,categoryPositions:z,series:E,bars:j,posStack:B,negStack:V,samples:N,sampleValid:H,leftDomain:Im,rightDomain:Dm,hasRightAxis:Ot,leftValueAxisMode:Fm,rightValueAxisMode:Sm,leftValueCategoryDomain:Q?.domain??null,rightValueCategoryDomain:Pe?.domain??null}}ot();En();zt();he();Gn();We();var Ds=Wt;function Du(e,t,n,i){let r=i?.start??0,o=i?.count??e.zn;if(e.zn===0||o===0)return;let s=e.B,l=ee(n),{setDivisor:a}=l;t.bindBuffer(t.ARRAY_BUFFER,e.Y),t.enableVertexAttribArray(s.a_corner),t.vertexAttribPointer(s.a_corner,2,t.FLOAT,!1,0,0),a(s.a_corner,0),ft(n,l,s.a_x_center,"bar_x",1,r)&&ft(n,l,s.a_half_width,"bar_hw",1,r)&&ft(n,l,s.a_y0,"bar_y0",1,r)&&ft(n,l,s.a_y1,"bar_y1",1,r)&&ft(n,l,s.a_color,"bar_color",3,r)&&ft(n,l,s.a_series_id,"bar_sid",1,r)&&ft(n,l,s.a_axis,"bar_axis",1,r)&&l.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,o),a(s.a_x_center,0),a(s.a_half_width,0),a(s.a_y0,0),a(s.a_y1,0),a(s.a_color,0),a(s.a_series_id,0),a(s.a_axis,0)}he();St();var Ps=10;function gn(e){return e.xe>=0?Nt(e.be,e.xe,e.le.length,e.We,e.a.length):e._e}function eo(e,t,n){if(!e.f)return;let i=e.f,r;if(e.g){let x=e.g.cells,v=-1;for(let A=0;A<x.length;A++){let T=x[A].layout.e;if(t>=T.x&&t<=T.x+T.width&&n>=T.y&&n<=T.y+T.height){v=A;break}}if(v<0){Pu(e);return}i=x[v].layout,r=v}let o=i.e;if(t<o.x||t>o.x+o.width||n<o.y||n>o.y+o.height){Pu(e);return}let s=i.H,l=i.K,a=i.J,u=i.ie,m,f,c,p;if(e.Ne){let x=s,v=l,A=Math.min(a,u),T=Math.max(a,u),L=x+(t-o.x)/o.width*(v-x);m=A+(n-o.y)/o.height*(T-A),f=L,c=o.height/(T-A),p=o.width/(v-x)}else m=s+(t-o.x)/o.width*(l-s),f=u-(n-o.y)/o.height*(u-a),c=o.width/(l-s),p=o.height/(u-a);let b=e._n&&e.ae&&!e.Ne?e.ae.max-(n-o.y)/o.height*(e.ae.max-e.ae.min):f,g=e._n&&e.ae&&!e.Ne?o.height/(e.ae.max-e.ae.min):p,h=-1,y=null,_=e.$t,C=_.length<=1;for(let x=_.length-1;x>=0;x--){let v=_[x],A=C?void 0:{start:v.aggStart,end:v.aggEnd};switch(v.chartType){case"scatter":case"line":y=ed(e,v.chartType,m,f,b,c,p,g,r,A);break;case"bar":h=Qc(e,m,f,b,r,A);break;case"area":{let T=td(e,m,f,b,r,A);T&&(T.idx>=0?h=T.idx:y=T.bar);break}}if(h>=0||y)break}nd(e,h,y)}function Qc(e,t,n,i,r,o){let s=e.be,l=s.chartType,a=s.seriesId,u=s.xCenter,m=s.halfWidth,f=s.y0,c=s.y1,p=s.axis,b=e.re,g=Math.max(1,e.le.length);for(let h=0;h<s.count;h++){if(l[h]!==Wt||b.has(a[h])||r!==void 0&&a[h]%g!==r)continue;if(o!==void 0){let L=Math.floor(a[h]/g);if(L<o.start||L>o.end)continue}let y=u[h],_=m[h];if(t<y-_||t>y+_)continue;let C=p[h]===0?n:i,x=f[h],v=c[h],A=x<v?x:v,T=x<v?v:x;if(C>=A&&C<=T)return h}return-1}function ed(e,t,n,i,r,o,s,l,a,u){let m=e.j,f=e.a.length;if(m===0||f===0)return null;let c=e.We,p=e.Mt,g=Ps*Ps,h=null,y=e.S,_=Ps/o,C,x;y?e.te==="category"?[C,x]=en(y,m,n-_,n+_):(C=0,x=m-1):(C=Math.max(0,Math.floor(n-_)),x=Math.min(m-1,Math.ceil(n+_)));for(let v of e.a){if(v.chartType!==t||e.re.has(v.seriesId)||a!==void 0&&v.splitIdx!==a||u!==void 0&&(v.aggIdx<u.start||v.aggIdx>u.end))continue;let A=v.axis===1?r:i,T=v.axis===1?l:s;for(let L=C;L<=x;L++){let D=L*f+v.seriesId;if(!(p[D>>3]>>(D&7)&1))continue;let M=c[D],E=y?y[L]:L,w=(E-n)*o,I=(M-A)*T,G=w*w+I*I;G<g&&(g=G,h={catIdx:L,aggIdx:v.aggIdx,splitIdx:v.splitIdx,seriesId:v.seriesId,xCenter:E,halfWidth:0,y0:0,y1:M,value:M,axis:v.axis,chartType:"bar"})}}return h}function td(e,t,n,i,r,o){let s=e.te==="category"?e.S:null,l=s?ya(s,e.j,t):Math.round(t);if(l<0||l>=e.j)return null;let a=s?s[l]:l;if(Math.abs(t-a)>.5)return null;let u=e.a.length,m=e.We,f=e.Mt,c=e.be,p=c.chartType,b=c.catIdx,g=c.seriesId,h=c.axis,y=c.y0,_=c.y1,C=e.le.length;for(let x=0;x<c.count;x++){if(p[x]!==Jr||b[x]!==l||e.re.has(g[x])||r!==void 0&&g[x]%C!==r)continue;if(o!==void 0){let M=Math.floor(g[x]/Math.max(1,C));if(M<o.start||M>o.end)continue}let v=h[x]===0?n:i,A=y[x],T=_[x],L=A<T?A:T,D=A<T?T:A;if(v>=L&&v<=D)return{idx:x,bar:null}}for(let x of e.a){if(x.chartType!=="area"||x.stack||e.re.has(x.seriesId)||r!==void 0&&x.splitIdx!==r||o!==void 0&&(x.aggIdx<o.start||x.aggIdx>o.end))continue;let v=l*u+x.seriesId;if(!(f[v>>3]>>(v&7)&1))continue;let A=m[v],T=x.axis===1?i:n,L=Math.min(0,A),D=Math.max(0,A);if(T>=L&&T<=D)return{idx:-1,bar:{catIdx:l,aggIdx:x.aggIdx,splitIdx:x.splitIdx,seriesId:x.seriesId,xCenter:a,halfWidth:.5,y0:0,y1:A,value:A,axis:x.axis,chartType:"area"}}}return null}function Pu(e){(e.xe!==-1||e._e!==null)&&(e.xe=-1,e._e=null,e.i&&e.requestRender(e.i))}function nd(e,t,n){let i=e.xe===t,r=(e._e?.seriesId??-1)===(n?.seriesId??-1)&&(e._e?.catIdx??-1)===(n?.catIdx??-1);i&&r||(e.xe=t,e._e=n,e.i&&e.requestRender(e.i))}function Eu(e,t,n){if(e.Cn.length===0)return!1;for(let i of e.Cn){let r=i.rect;if(t>=r.x&&t<=r.x+r.width&&n>=r.y&&n<=r.y+r.height){let o=i.seriesIds.some(s=>!e.re.has(s));for(let s of i.seriesIds)o?e.re.add(s):e.re.delete(s);return e.wt=null,e.go=!1,e.Bi=null,e.i&&(to(e,e.i),no(e,e.i),e.requestRender(e.i)),!0}}return!1}function Es(e,t){let n=[],i=e.a[t.seriesId],r=Bs(e,t.catIdx);r&&n.push([r]);let o=e.getColumnFormatter(i.aggName,"value");n.push([i.aggName,o(t.value)]);let s=e.Gi,l=s?.prefixes.get(i.splitKey);return s&&l?(n.push([e.p[e.p.length-1],s.values[l.value]]),l.facet!==""&&n.push(["Split",l.facet])):i.splitKey&&n.push(["Split",i.splitKey]),t.y0!==0&&(n.push(["Base",o(t.y0)]),n.push(["Top",o(t.y1)])),n}function Bs(e,t){if(e.te==="numeric"&&e.S){let i=e.S[t];if(i==null)return"";let r=e.p[0];return e.getColumnFormatter(r,"value")(i)}if(e.Fe.length===0)return"";let n=[];for(let i of e.Fe){let r=i.labels[t];r!=null&&r!==""&&n.push(r)}return n.join(" / ")}function Gs(e,t,n){t<0||t>=e.be.count||(e.vr=t,ku(e,Nt(e.be,t,e.le.length,e.We,e.a.length),n))}function ks(e,t,n){e.vr=-1,ku(e,t,n)}function Bu(e,t){return e.te==="numeric"&&e.S?[e.S[t]??null]:e.Fe.map(n=>n.labels[t]??null)}function id(e,t){let n=e.a[t.seriesId];return n?{category:Bu(e,t.catIdx),aggName:n.aggName,splitKey:n.splitKey}:null}function Gu(e,t){let n=e.a.find(u=>u.aggName===t.aggName&&u.splitKey===t.splitKey);if(!n)return null;let i=-1;for(let u=0;u<e.j;u++){let m=Bu(e,u);if(m.length===t.category.length&&m.every((f,c)=>f===t.category[c])){i=u;break}}if(i<0)return null;let r=e.be;for(let u=0;u<r.count;u++)if(r.catIdx[u]===i&&r.seriesId[u]===n.seriesId)return{barIdx:u,rec:Nt(r,u,e.le.length,e.We,e.a.length)};let o=e.a.length,s=i*o+n.seriesId;if(!(e.Mt[s>>3]>>(s&7)&1))return null;let l=e.te==="category"?e.S:null,a=e.We[s];return{barIdx:-1,rec:{catIdx:i,aggIdx:n.aggIdx,splitIdx:n.splitIdx,seriesId:n.seriesId,xCenter:l?l[i]:i,halfWidth:.5,y0:0,y1:a,value:a,axis:n.axis,chartType:"area"}}}function ku(e,t,n){if(e.ki=id(e,t),!e.f)return;let i=Ws(e,t);if(!i)return;let o=(e.a[t.seriesId]?.chartType??"bar")==="bar"?(t.y0+t.y1)/2:t.y1,s=t.axis===0?e.Ne?i.R(o,t.xCenter):i.R(t.xCenter,o):io(e,t.xCenter,o,i),l=Es(e,t);l.length!==0&&(e.v.pin(l,s,i,ie(e.t),n),e.xe=-1,e._e=null,e.i&&e.requestRender(e.i))}Re();rs();Re();Rt();rn();sr();function Wu(e,t,n){return n||de(e.isDate,t,e.dateModifiers)}function Ns(e,t,n,i,r,o,s){let{Ee:l,fontFamily:a}=o,{e:u}=t,m=r==="bottom"?u.y+u.height:u.y;e.fillStyle=l,e.font=`11px ${a}`,e.lineWidth=1,rr(e,u,i,m,r,f=>t.R(f,0).px,Wu(n,i,s)),e.font=`13px ${a}`,e.textAlign="center",e.textBaseline="bottom",e.fillText(n.label,u.x+u.width/2,r==="bottom"?t.cssHeight-2:10)}function Os(e,t,n,i,r,o,s){let{Ee:l,fontFamily:a}=o,{e:u}=t,m=r==="left"?u.x:u.x+u.width;e.fillStyle=l,e.font=`11px ${a}`,e.lineWidth=1,or(e,u,i,m,r,f=>t.R(0,f).py,Wu(n,i,s)),e.font=`13px ${a}`,e.save(),r==="left"?(e.translate(14,u.y+u.height/2),e.rotate(-Math.PI/2)):(e.translate(t.cssWidth-10,u.y+u.height/2),e.rotate(Math.PI/2)),e.textAlign="center",e.textBaseline="bottom",e.fillText(n.label,0,0),e.restore()}function ro(e,t,n,i,r,o){Ns(e,t,n,i,"bottom",r,o)}function oo(e,t,n,i,r,o){Os(e,t,n,i,"left",r,o)}function so(e,t,n,i,r,o,s,l=!1,a={}){let u=pe(e,i,o);if(!u)return;let{e:m}=i;if(u.strokeStyle=r.gi,u.lineWidth=1,u.beginPath(),u.moveTo(m.x,m.y),u.lineTo(m.x,m.y+m.height),u.lineTo(m.x+m.width,m.y+m.height),s&&(l?(u.moveTo(m.x,m.y),u.lineTo(m.x+m.width,m.y)):(u.moveTo(m.x+m.width,m.y),u.lineTo(m.x+m.width,m.y+m.height))),u.stroke(),l){if(t.mode==="category"?ke(u,i,t.domain,r):oo(u,i,t.domain,t.ticks,r,a.category),n.mode==="category"?_e(u,i,n.domain,r):Ns(u,i,n.domain,n.ticks,"bottom",r,a.value),s)if(s.mode==="category")_e(u,i,s.domain,r);else{let f=i.H,c=i.K;i.H=s.domain.min,i.K=s.domain.max,Ns(u,i,s.domain,s.ticks,"top",r,a.alt),i.H=f,i.K=c}}else if(t.mode==="category"?_e(u,i,t.domain,r):ro(u,i,t.domain,t.ticks,r,a.category),n.mode==="category"?ke(u,i,n.domain,r):Os(u,i,n.domain,n.ticks,"left",r,a.value),s)if(s.mode==="category")ke(u,i,s.domain,r);else{let f=i.J,c=i.ie;i.J=s.domain.min,i.ie=s.domain.max,Os(u,i,s.domain,s.ticks,"right",r,a.alt),i.J=f,i.ie=c}}function lo(e,t,n,i,r,o=!1){let s=pe(e,t,r);s&&(s.strokeStyle=i.Sn,s.lineWidth=1,o?qt(s,t.e,n,l=>t.R(l,0).px):Kt(s,t.e,n,l=>t.R(0,l).py))}rn();St();$t();nr();Rt();sr();Vn();Ve();var dt=null;function Nu(e){if(dt&&dt.xCenters.length>=e&&dt.colors.length>=e*3)return dt;let t=Math.max(e,dt?.xCenters.length??0);return dt={xCenters:new Float32Array(t),halfWidths:new Float32Array(t),y0s:new Float32Array(t),y1s:new Float32Array(t),seriesIds:new Float32Array(t),axes:new Float32Array(t),colors:new Float32Array(t*3)},dt}function to(e,t){let n=e.be,i=n.count,r=e.le.length,o=e.jt&&r>0,s=0;if(e.Wi=null,e.Yn=null,e.Xn=null,i>0){let a=Nu(i);(!e.$n||e.$n.length<i)&&(e.$n=new Int32Array(i));let u=e.$n,m=e.ge,f=e.a,c=e.re,p=n.chartType,b=n.seriesId,g=n.xCenter,h=n.halfWidth,y=n.y0,_=n.y1,C=n.axis,x=Math.max(1,e.Ke.length),v=o?w=>w%r*x+Math.floor(w/r):w=>r>0?Math.floor(w/r):w,A=o?r*x:x,T=new Array(A).fill(0);for(let w=0;w<i;w++)p[w]!==Ds||c.has(b[w])||T[v(b[w])]++;let L=[],D=new Int32Array(A),M=0;for(let w=0;w<A;w++)L.push({start:M,count:T[w]}),D[w]=M,M+=T[w];o?(e.Xn=null,e.Yn=Array.from({length:r},(w,I)=>L.slice(I*x,(I+1)*x)),e.Wi=Array.from({length:r},(w,I)=>{let G=L[I*x],P=L[(I+1)*x-1];return{start:G.start,count:P.start+P.count-G.start}})):(e.Xn=L,e.Yn=null);let E=w=>D[v(w)]++;for(let w=0;w<i;w++){if(p[w]!==Ds)continue;let I=b[w];if(c.has(I))continue;let G=E(I);a.xCenters[G]=g[w]-m,a.halfWidths[G]=h[w],a.y0s[G]=y[w],a.y1s[G]=_[w],a.seriesIds[G]=I,a.axes[G]=C[w];let P=f[I].color;a.colors[G*3]=P[0],a.colors[G*3+1]=P[1],a.colors[G*3+2]=P[2],u[G]=w,s++}}else o&&(e.Wi=Array.from({length:r},()=>({start:0,count:0})));if(e.zn=s,s===0){e.Je=null;return}let l=dt;t.L.ensureCapacity(s),t.L.upload("bar_x",l.xCenters.subarray(0,s),0,1),t.L.upload("bar_hw",l.halfWidths.subarray(0,s),0,1),t.L.upload("bar_y0",l.y0s.subarray(0,s),0,1),t.L.upload("bar_y1",l.y1s.subarray(0,s),0,1),t.L.upload("bar_sid",l.seriesIds.subarray(0,s),0,1),t.L.upload("bar_axis",l.axes.subarray(0,s),0,1),t.L.upload("bar_color",l.colors.subarray(0,s*3),0,3),(!e.Je||e.Je.length<s*3)&&(e.Je=new Float32Array(Math.max(s*3,e.Je?.length??0))),e.Je.set(l.colors.subarray(0,s*3))}function rd(e,t){let n=e.zn;if(n===0)return;let i=e.$n,r=e.a,o=e.be.seriesId,s=Nu(n);for(let a=0;a<n;a++){let u=r[o[i[a]]].color;s.colors[a*3]=u[0],s.colors[a*3+1]=u[1],s.colors[a*3+2]=u[2]}let l=e.Je;if(l&&l.length>=n*3){let a=!0;for(let u=0;u<n*3;u++)if(l[u]!==s.colors[u]){a=!1;break}if(a)return}t.L.upload("bar_color",s.colors.subarray(0,n*3),0,3),(!l||l.length<n*3)&&(e.Je=new Float32Array(n*3)),e.Je.set(s.colors.subarray(0,n*3))}function Ou(e){e.X.lines.invalidateBuffers(e),e.X.scatter.invalidateBuffers(e),e.X.areas.invalidateBuffers(e)}function no(e,t){e.X.lines.rebuildBuffers(e,t),e.X.scatter.rebuildBuffers(e,t),e.X.areas.rebuildBuffers(e,t)}function Uu(e,t){let n=t.gl,i=t.dpr,r=n.canvas.width/i,o=n.canvas.height/i;if(r<=0||o<=0||e.j===0)return;let s=e.A();Us(e)&&e.zn>0&&rd(e,t);let l=e.Ne,a=e.te==="numeric",u=e.S,m=a?e.M.min:u?u[0]-.5:-.5,f=a?e.M.max:u?u[e.j-1]+.5:e.j-.5,c=e.Ar.min,p=e.Ar.max;e._&&(l?e._.setBaseDomain(c,p,m,f):e._.setBaseDomain(m,f,c,p));let b=m,g=f,h=c,y=p,_=e.ae?.min??0,C=e.ae?.max??1;if(e._){let N=e._.getVisibleDomain();l?(h=N.xMin,y=N.xMax,b=N.yMin,g=N.yMax):(b=N.xMin,g=N.xMax,h=N.yMin,y=N.yMax)}let x=l?!e._?.isYDefault():!e._?.isXDefault();if(e.Li&&e._&&x){let N=dd(e,b,g);N.hasLeft&&(h=N.leftMin,y=N.leftMax),e.ae&&N.hasRight&&(_=N.rightMin,C=N.rightMax)}if(e.t.include_zero&&(h>0&&(h=0),y<0&&(y=0),e.ae&&(_>0&&(_=0),C<0&&(C=0))),e.jt&&e.le.length>1){sd(e,t,{horizontal:l,numericCat:a,cssWidth:r,cssHeight:o,visCatMin:b,visCatMax:g,visValMin:h,visValMax:y,visRightMin:_,visRightMax:C});return}e.g=null;let v=e.a.length>1,A=e.Zt.length>0,T={levels:e.Fe,numRows:e.j,levelLabels:e.Zt.slice(),positions:Yu(e)},L=e.vn,D=e.jn==="category"&&L!==null&&L.numRows>0,M;if(l){let N=a?55:nn(T),H=N+(A?16:0),z=it(e.t,v,80,e.a.length),K=Math.max(1,r-H-z),ue=D?Xe(L,K):void 0;M=new re(r,o,{hasXLabel:!0,hasYLabel:A,hasLegend:v,leftExtra:N,bottomExtra:ue,rightExtra:z})}else if(a){let N=D?nn(L):void 0;M=new re(r,o,{hasXLabel:A,hasYLabel:!0,hasLegend:v,bottomExtra:24,leftExtra:N,rightExtra:it(e.t,v,80,e.a.length)})}else{let N=D?nn(L):55,H=N+16,z=it(e.t,v,80,e.a.length),K=Math.max(1,r-H-z),ue=Xe(T,K);M=new re(r,o,{hasXLabel:A,hasYLabel:!0,hasLegend:v,bottomExtra:ue,leftExtra:D?N:void 0,rightExtra:z})}e.f=M,e._&&e._.updateLayout(M);let E=e.t.include_zero,w=l?M.buildProjectionMatrix(h,y,g,b,"x",E,void 0,0,e.ge):M.buildProjectionMatrix(b,g,h,y,"y",E,void 0,e.ge,0),I;if(e._n&&e.ae&&!l){let N=M.H,H=M.K,z=M.J,K=M.ie;I=M.buildProjectionMatrix(b,g,_,C,"y",E,void 0,e.ge,0),M.H=N,M.K=H,M.J=z,M.ie=K}else I=w;let G=J(h,y,6),P=e._n&&e.ae&&!l?J(_,C,6):null,S=T,k={min:h,max:y,label:e.Lr},B=e.ae&&!l?{min:_,max:C,label:e.ho}:null;e.ne&&lo(e.ne,M,G,s,t.dpr,l);let V=e.a.length>1?gn(e):null;st(n,M,t.dpr,()=>{Hu(e,n,t,w,I,s.yi,l,V?V.seriesId:-1)}),e.oe=S,e.Q=k,e.fe=G,e.Zn=B,e.qn=P,e.Oe=a?J(b,g,6):null,e.Me(()=>ao(e))}function Hu(e,t,n,i,r,o,s,l,a){let u=e.$t,m=u.length<=1;for(let f of u){let c=m?void 0:{start:f.aggStart,end:f.aggEnd};switch(f.chartType){case"area":s||e.X.areas.draw(e,t,n,i,r,o,a,c);break;case"bar":{t.useProgram(e.r);let p=e.B;t.uniformMatrix4fv(p.u_proj_left,!1,i),t.uniformMatrix4fv(p.u_proj_right,!1,r),t.uniform1f(p.u_horizontal,s?1:0),t.uniform1f(p.u_hover_series,l),Du(e,t,n,od(e,f,a));break}case"line":s||e.X.lines.draw(e,t,n,i,r,a,c);break;case"scatter":s||e.X.scatter.draw(e,t,n,i,r,a,c);break}}}function od(e,t,n){let i=n!==void 0?e.Yn?.[n]:e.Xn;if(!i)return n!==void 0?{start:0,count:0}:void 0;let r=i[t.aggStart],o=i[t.aggEnd];return{start:r.start,count:o.start+o.count-r.start}}function sd(e,t,n){let i=t.gl,r=t.dpr,o=e.A(),{horizontal:s,numericCat:l,cssWidth:a,cssHeight:u,visCatMin:m,visCatMax:f,visValMin:c,visValMax:p,visRightMin:b,visRightMax:g}=n,h=e.Zt.length>0,y=e.vn,_=e.jn==="category"&&y!==null&&y.numRows>0,C=e.Ke.length>1,x=l?"outer":"cell",v=_?"cell":"outer",A=Ge(e.le,{cssWidth:a,cssHeight:u,xAxis:s?v:x,yAxis:s?x:v,hasLegend:C&&le(e.t,e.Ke.length)==="sidebar",legendWidth:we(e.t,96),hasXLabel:s?!0:h,hasYLabel:s?h:!0,gap:e.W.facet_padding});if(e.g=A,e.f=A.cells[0]?.layout??null,A.cells.length===0||!e.f)return;e.syncFacetZoomLayouts(A.cells);let T=J(c,p,6),L=l?J(m,f,6):null,D=A.cells[0].layout,M=e.ne;M&&e.Me(()=>pe(M,D,r));let E=e.t.include_zero,w=e.a.length>1?gn(e):null,I=e._n&&e.ae!==null&&!s;Mt(i);for(let G=0;G<A.cells.length;G++){let S=A.cells[G].layout,k=s?S.buildProjectionMatrix(c,p,f,m,"x",E,void 0,0,e.ge):S.buildProjectionMatrix(m,f,c,p,"y",E,void 0,e.ge,0),B=k;if(I){let V=S.H,N=S.K,H=S.J,z=S.ie;B=S.buildProjectionMatrix(m,f,b,g,"y",E,void 0,e.ge,0),S.H=V,S.K=N,S.J=H,S.ie=z}M&&e.Me(()=>ld(M,S,T,o,r,s)),wt(i,S,r,()=>{Hu(e,i,t,k,B,o.yi,s,w&&w.splitIdx===G?w.seriesId:-1,G)})}e.oe={levels:e.Fe,numRows:e.j,levelLabels:e.Zt.slice(),positions:Yu(e)},e.Q={min:c,max:p,label:e.Lr},e.fe=T,e.Zn=null,e.qn=null,e.Oe=L,e.Me(()=>ao(e))}function ld(e,t,n,i,r,o){let s=ae(e,r);s&&(s.strokeStyle=i.Sn,s.lineWidth=1,o?qt(s,t.e,n,l=>t.R(l,0).px):Kt(s,t.e,n,l=>t.R(0,l).py))}function Ws(e,t){return e.g?e.g.cells[t.splitIdx]?.layout??null:e.f}function ao(e){ad(e),e.presentOverlay()}function ad(e){if(!e.l||!e.f||!e.Q||!e.fe)return;if(e.g){ud(e);return}let t=e.A(),n;if(e.te==="numeric"&&e.M&&e.Oe)n={mode:"numeric",domain:{min:e.M.min,max:e.M.max,isDate:e.M.isDate,label:e.M.label,dateModifiers:e.M.dateModifiers},ticks:e.Oe};else if(e.oe)n={mode:"category",domain:e.oe};else return;let i=e.a.find(a=>a.axis===0),r=e.a.find(a=>a.axis===1),o=e.p[0],s=e.jn==="category"&&e.vn?{mode:"category",domain:e.vn}:{mode:"numeric",domain:e.Q,ticks:e.fe},l;e.Zn&&e.qn&&(l=e.yo==="category"&&e.Tr?{mode:"category",domain:e.Tr}:{mode:"numeric",domain:e.Zn,ticks:e.qn}),so(e.l,n,s,e.f,t,e.i?.dpr??1,l,e.Ne,{value:e.getColumnFormatter(i?.aggName??null,"tick"),alt:e.getColumnFormatter(r?.aggName??null,"tick"),category:e.getColumnFormatter(o,"tick")}),fd(e),gn(e)&&zu(e)}function ud(e){let t=e.g,n=e.l,i=e.A(),r=e.i?.dpr??1,o=e.Ne,s=e.Zt.length>0,l=e.te==="numeric"&&e.M!==null&&e.Oe!==null;if(!pe(n,e.f,r))return;let a=e.oe,u=e.Q,m=e.fe,f=e.vn,c=e.jn==="category"&&f!==null&&f.numRows>0,p=e.a.find(y=>y.axis===0),b=e.getColumnFormatter(p?.aggName??null,"tick"),g=e.getColumnFormatter(e.p[0],"tick");for(let y of t.cells){let _=y.layout,C=_.e,x=ae(n,r);x&&(x.strokeStyle=i.gi,x.lineWidth=1,x.beginPath(),x.moveTo(C.x,C.y),x.lineTo(C.x,C.y+C.height),x.lineTo(C.x+C.width,C.y+C.height),x.stroke(),o?(!l&&a&&ke(x,_,a,i),c&&_e(x,_,f,i)):(!l&&a&&_e(x,_,a,i),c&&ke(x,_,f,i)),y.titleRect&&Xt(n,y.label,y.titleRect,i,r))}let h=l?{min:e.M.min,max:e.M.max,isDate:e.M.isDate,label:e.M.label,dateModifiers:e.M.dateModifiers}:null;o?(h&&t.outerYAxisRect&&Wn(n,t.outerYAxisRect,h,e.Oe,Dn(t),i,s,r,g),!c&&t.outerXAxisRect&&kn(n,t.outerXAxisRect,u,m,In(t),i,!0,r,b)):(h&&t.outerXAxisRect&&kn(n,t.outerXAxisRect,h,e.Oe,In(t),i,s,r,g),!c&&t.outerYAxisRect&&Wn(n,t.outerYAxisRect,u,m,Dn(t),i,!0,r,b)),md(e,t),gn(e)&&zu(e)}function Vu(e,t,n,i,r){let o=e.l.getContext("2d");if(!o)return;o.save();let s=e.A(),l=t;n.mode==="floating"&&(l=br(o,t,s,n.title,n.opacity));let a=10,u=wn,m=i*u,f=e.I.clampScroll(l.height,m),c=m>l.height,p=Math.max(0,l.width-a-6-(c?10:0));o.beginPath(),o.rect(l.x,l.y,l.width,l.height),o.clip(),o.font=`11px ${s.fontFamily}`,o.textAlign="left",o.textBaseline="middle";let b=l.x,g=Math.floor(f/u),h=l.y+u/2+g*u-f;for(let y=g;y<i&&h-u/2<l.y+l.height;y++){let _=r(y),C=Math.round(_.color[0]*255),x=Math.round(_.color[1]*255),v=Math.round(_.color[2]*255);o.globalAlpha=_.hidden?.3:1,o.fillStyle=`rgb(${C},${x},${v})`,o.fillRect(b,h-a/2,a,a);let A=It(o,_.label,p),T=o.measureText(A).width;o.fillStyle=s.dn,o.fillText(A,b+a+6,h),_.hidden&&(o.strokeStyle=s.dn,o.lineWidth=1,o.beginPath(),o.moveTo(b+a+6,h),o.lineTo(b+a+6+T,h),o.stroke()),o.globalAlpha=1,e.Cn.push({seriesIds:_.seriesIds,rect:{x:b-2,y:h-u/2,width:Math.min(a+6+T+4,Math.max(1,l.width)),height:u}}),h+=u}o.restore(),ms(o,l,f,m,s),e.I.setPainted({mode:n.mode,box:t,content:l,contentHeight:m,sidebarGutter:n.sidebarGutter})}function md(e,t){if(e.Cn=[],!e.l||!e.f)return;let n=e.t,i=e.Ke.length,r=le(n,i),o=r==="floating";if(i<=1||r==="none"||!o&&!t.legendRect){e.I.clearPainted();return}let s=Array.from({length:i},()=>[]),l=Array.from({length:i},()=>[.5,.5,.5]);for(let m of e.a)m.aggIdx>=0&&m.aggIdx<i&&(s[m.aggIdx].push(m.seriesId),l[m.aggIdx]=m.color);let a=e.f,u=o?e.I.floatingBox(n,a.cssWidth,a.cssHeight,at(e.l,e.A(),i,()=>e.Ke.slice(0,i),{title:"Legend"})):{x:t.legendRect.x+12,y:t.legendRect.y+10,width:Math.max(1,t.legendRect.width-16),height:Math.max(1,t.legendRect.height-20)};Vu(e,u,{mode:o?"floating":"sidebar",legend:e.I,title:"Legend",sidebarGutter:o?void 0:t.legendRect.width,opacity:n.legend_opacity},i,m=>({label:e.Ke[m],color:l[m],seriesIds:s[m],hidden:s[m].every(f=>e.re.has(f))}))}function fd(e){if(e.Cn=[],!e.l||!e.f)return;let t=e.t,n=e.a,i=le(t,n.length);if(n.length<=1||i==="none"){e.I.clearPainted();return}let r=e.f,o=i==="floating",s=cd(e),l=o?e.I.floatingBox(t,r.cssWidth,r.cssHeight,at(e.l,e.A(),n.length,function*(){for(let a of n)yield a.label},{title:s})):{x:r.e.x+r.e.width+12,y:r.margins.top+10,width:Math.max(1,r.cssWidth-r.e.x-r.e.width-16),height:Math.max(1,r.e.height-10)};Vu(e,l,{mode:o?"floating":"sidebar",legend:e.I,title:s,sidebarGutter:o?void 0:r.margins.right,opacity:t.legend_opacity},n.length,a=>({label:n[a].label,color:n[a].color,seriesIds:[n[a].seriesId],hidden:e.re.has(n[a].seriesId)}))}function cd(e){return(e.Gi?[...e.E,e.p[e.p.length-1]]:e.E).join(" / ")||"Legend"}function zu(e){if(!e.l||!e.f)return;let t=gn(e);if(!t)return;let n=Ws(e,t);if(!n)return;let r=(e.a[t.seriesId]?.chartType??"bar")==="bar"?(t.y0+t.y1)/2:t.y1,o=t.axis===0?e.Ne?n.R(r,t.xCenter):n.R(t.xCenter,r):io(e,t.xCenter,r,n),s=Es(e,t),l=e.A(),a=e.i?.dpr??1,u=t.axis===0?e.Ne?n.R(t.y1,t.xCenter):n.R(t.xCenter,t.y1):io(e,t.xCenter,t.y1,n),m=[],f;e.te==="numeric"&&e.S&&e.S[t.catIdx]!=null?f=(e.getColumnFormatter(e.p[0],"tick")??de(e.M?.isDate,e.Oe,e.M?.dateModifiers))(e.S[t.catIdx]):f=Bs(e,t.catIdx),f!==""&&m.push({side:e.Ne?"left":"bottom",px:u.px,py:u.py,text:f});let c=t.axis===1?e.Zn:e.Q,p=t.axis===1?e.qn:e.fe,b=e.getColumnFormatter(e.a[t.seriesId]?.aggName,"tick")??de(c?.isDate,p);m.push({side:e.Ne?"bottom":t.axis===1?"right":"left",px:u.px,py:u.py,text:b(t.y1)}),Ye(e.l,n,l,a,m,e.t.tooltip_opacity),He(e.l,o,s,n,l,a,ie(e.t))}function io(e,t,n,i){let r=i??e.f,{x:o,y:s,width:l,height:a}=r.e,u=(t-r.H)/(r.K-r.H),m=e.ae,f=(n-m.min)/(m.max-m.min);return{px:o+u*l,py:s+(1-f)*a}}function dd(e,t,n){let i=e.wt;if(i&&i.catMin===t&&i.catMax===n&&i.hidden===e.re)return i;let r=gd(e),o=1/0,s=-1/0,l=!1,a=1/0,u=-1/0,m=!1;if(r.n>0){let c=e.S,p,b;if(c){let v=pd(c,r.n,t,n);p=v.lo,b=v.hi}else p=Math.max(0,Math.floor(t)),b=Math.min(r.n-1,Math.ceil(n));let g=r.leftMin,h=r.leftMax,y=r.rightMin,_=r.rightMax,C=r.hasLeft,x=r.hasRight;for(let v=p;v<=b;v++)C[v]&&(g[v]<o&&(o=g[v]),h[v]>s&&(s=h[v]),l=!0),x[v]&&(y[v]<a&&(a=y[v]),_[v]>u&&(u=_[v]),m=!0)}let f=i??bd();return f.catMin=t,f.catMax=n,f.hidden=e.re,f.leftMin=o,f.leftMax=s,f.hasLeft=l,f.rightMin=a,f.rightMax=u,f.hasRight=m,e.wt=f,f}function pd(e,t,n,i){if(t===0||n>i)return{lo:0,hi:-1};let[r,o]=en(e,t,n,i);return{lo:Math.max(0,r-1),hi:Math.min(t-1,o+1)}}function Yu(e){return e.te==="category"?e.S??void 0:void 0}function bd(){return{catMin:0,catMax:0,hidden:new Set,leftMin:0,leftMax:0,hasLeft:!1,rightMin:0,rightMax:0,hasRight:!1}}function gd(e){let t=e.j,n=e.xo,i=n&&n.leftMin.length>=t;if(n&&i&&e.Bi===e.re)return n;!n||!i?(n={leftMin:new Float64Array(t),leftMax:new Float64Array(t),rightMin:new Float64Array(t),rightMax:new Float64Array(t),hasLeft:new Uint8Array(t),hasRight:new Uint8Array(t),n:t},e.xo=n):n.n=t;for(let g=0;g<t;g++)n.leftMin[g]=1/0,n.leftMax[g]=-1/0,n.rightMin[g]=1/0,n.rightMax[g]=-1/0,n.hasLeft[g]=0,n.hasRight[g]=0;let r=e.be,o=e.re,s=r.catIdx,l=r.seriesId,a=r.y0,u=r.y1,m=r.axis;for(let g=0;g<r.count;g++){if(o.has(l[g]))continue;let h=s[g];if(h<0||h>=t)continue;let y=a[g],_=u[g],C=y<_?y:_,x=y<_?_:y;m[g]===1?(C<n.rightMin[h]&&(n.rightMin[h]=C),x>n.rightMax[h]&&(n.rightMax[h]=x),n.hasRight[h]=1):(C<n.leftMin[h]&&(n.leftMin[h]=C),x>n.leftMax[h]&&(n.leftMax[h]=x),n.hasLeft[h]=1)}let f=[e.Kn,e.Jn],c=e.We,p=e.Mt,b=e.a.length;for(let g of f)for(let h of g){if(o.has(h.seriesId))continue;let y=h.axis===1,_=h.seriesId;for(let C=0;C<t;C++){let x=C*b+_;if(!(p[x>>3]>>(x&7)&1))continue;let v=c[x];y?(v<n.rightMin[C]&&(n.rightMin[C]=v),v>n.rightMax[C]&&(n.rightMax[C]=v),n.hasRight[C]=1):(v<n.leftMin[C]&&(n.leftMin[C]=v),v>n.leftMax[C]&&(n.leftMax[C]=v),n.hasLeft[C]=1)}}return e.Bi=o,n}Pn();We();be();var Qn=new Float32Array(0),ei=new Uint8Array(0);function hd(e){return Qn.length>=e||(Qn=new Float32Array(Math.max(e,Qn.length*2))),Qn}function yd(e){return ei.length>=e||(ei=new Uint8Array(Math.max(e,ei.length*2))),ei}function xd(e){return e==="solid"?1:e==="transparent"?.5:0}var uo=class{constructor(){d(this,"r",null);d(this,"o",null)}ensureProgram(t){if(this.r)return this.r;let n=mt(t.gl),i=Z(t,"bar-line",Je,Qe,["u_projection","u_color","u_resolution","u_line_width","u_interp_alpha"],["a_start","a_end","a_corner","a_real_start","a_real_end"]);return this.r={...i,cornerBuffer:n},this.r}invalidateBuffers(t){let n=this.o;if(!n||!t.i){this.o=null;return}let i=t.i.gl;for(let r of n.series)i.deleteBuffer(r.gpuBuffer),i.deleteBuffer(r.gpuRealBuffer);this.o=null}rebuildBuffers(t,n){let i=t.Kn;if(i.length===0){this.o=null;return}if(t.j===0){this.o=null;return}this.ensureProgram(n);let o=n.gl,s=t.We,l=t.Mt,a=t.ge,u=t.S,m=t.a.length,f=[];for(let c of i){let p=t.a[c.seriesId],b=p.start,g=p.end;if(b<0||g<b)continue;let h=g-b+1;if(h<2)continue;let y=hd(h*2),_=yd(h),C=0;for(let A=b;A<=g;A++){let T=u?u[A]-a:A,L=A*m+c.seriesId;y[C*2]=T,y[C*2+1]=s[L],_[C]=l[L>>3]>>(L&7)&1,C++}let x=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,x),o.bufferData(o.ARRAY_BUFFER,y.subarray(0,C*2),o.STATIC_DRAW);let v=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,v),o.bufferData(o.ARRAY_BUFFER,_.subarray(0,C),o.STATIC_DRAW),f.push({seriesId:c.seriesId,axis:c.axis,color:[c.color[0],c.color[1],c.color[2]],gpuBuffer:x,gpuRealBuffer:v,count:h,interpolateMode:p.interpolateMode})}this.o={series:f}}draw(t,n,i,r,o,s,l){let a=this.o,u=this.r;if(!a||!u||a.series.length===0)return;let m=i.dpr;n.useProgram(u.program),n.uniform2f(u.u_resolution,n.canvas.width,n.canvas.height),n.uniform1f(u.u_line_width,t.t.line_width_px*m);let f=ee(i),{setDivisor:c,drawArraysInstanced:p}=f;n.bindBuffer(n.ARRAY_BUFFER,u.cornerBuffer),n.enableVertexAttribArray(u.a_corner),n.vertexAttribPointer(u.a_corner,1,n.FLOAT,!1,0,0),c(u.a_corner,0);let b=2*Float32Array.BYTES_PER_ELEMENT,g=Uint8Array.BYTES_PER_ELEMENT,h=t.re;for(let y of a.series){if(h.has(y.seriesId)||s!==void 0&&t.a[y.seriesId].splitIdx!==s)continue;let _=t.a[y.seriesId].aggIdx;if(l!==void 0&&(_<l.start||_>l.end))continue;n.uniformMatrix4fv(u.u_projection,!1,y.axis===1?o:r);let C=t.a[y.seriesId].color;n.uniform4f(u.u_color,C[0],C[1],C[2],1),n.uniform1f(u.u_interp_alpha,xd(y.interpolateMode)),n.enableVertexAttribArray(u.a_start),c(u.a_start,1),n.enableVertexAttribArray(u.a_end),c(u.a_end,1),n.enableVertexAttribArray(u.a_real_start),c(u.a_real_start,1),n.enableVertexAttribArray(u.a_real_end),c(u.a_real_end,1),n.bindBuffer(n.ARRAY_BUFFER,y.gpuBuffer),n.vertexAttribPointer(u.a_start,2,n.FLOAT,!1,b,0),n.vertexAttribPointer(u.a_end,2,n.FLOAT,!1,b,b),n.bindBuffer(n.ARRAY_BUFFER,y.gpuRealBuffer),n.vertexAttribPointer(u.a_real_start,1,n.UNSIGNED_BYTE,!1,g,0),n.vertexAttribPointer(u.a_real_end,1,n.UNSIGNED_BYTE,!1,g,g),p(n.TRIANGLE_STRIP,0,4,y.count-1)}c(u.a_start,0),c(u.a_end,0),c(u.a_real_start,0),c(u.a_real_end,0)}destroy(t){let n=t.i?.gl;if(n){this.invalidateBuffers(t);let i=this.r;i&&n.deleteBuffer(i.cornerBuffer)}this.r=null,this.o=null}};be();var qe=new Float32Array(0),Fe=new Float32Array(0);function _d(e){qe.length<e*2&&(qe=new Float32Array(Math.max(e*2,qe.length*2))),Fe.length<e*3&&(Fe=new Float32Array(Math.max(e*3,Fe.length*2)))}var mo=class{constructor(){d(this,"r",null);d(this,"o",null)}ensureProgram(t){if(this.r)return this.r;let n=t.gl,i=Z(t,"bar-scatter",hi,yi,["u_projection","u_point_size"],["a_position","a_color"]);return this.r={...i,posLeftBuffer:n.createBuffer(),posRightBuffer:n.createBuffer(),colorLeftBuffer:n.createBuffer(),colorRightBuffer:n.createBuffer()},this.r}invalidateBuffers(t){this.o=null}rebuildBuffers(t,n){let i=t.Jn;if(i.length===0){this.o=null;return}let r=t.j,o=t.a.length;if(r===0||o===0){this.o=null;return}let s=this.ensureProgram(n),l=n.gl,a=t.We,u=t.Mt,m=t.S,f=t.ge,c=t.re,p=0,b=0;for(let C of i)if(!c.has(C.seriesId))for(let x=0;x<r;x++){let v=x*o+C.seriesId;u[v>>3]>>(v&7)&1&&(C.axis===1?b++:p++)}let g=p+b;if(g===0){this.o=null;return}_d(g);let h=[],y=0,_=p;for(let C of i){if(c.has(C.seriesId))continue;let x=C.axis===1?_-p:y,v=C.color[0],A=C.color[1],T=C.color[2];for(let D=0;D<r;D++){let M=D*o+C.seriesId;if(!(u[M>>3]>>(M&7)&1))continue;let E=m?m[D]-f:D,w=a[M];C.axis===1?(qe[_*2]=E,qe[_*2+1]=w,Fe[_*3]=v,Fe[_*3+1]=A,Fe[_*3+2]=T,_++):(qe[y*2]=E,qe[y*2+1]=w,Fe[y*3]=v,Fe[y*3+1]=A,Fe[y*3+2]=T,y++)}let L=C.axis===1?_-p:y;L>x&&h.push({seriesId:C.seriesId,axis:C.axis,first:x,count:L-x})}p>0&&(l.bindBuffer(l.ARRAY_BUFFER,s.posLeftBuffer),l.bufferData(l.ARRAY_BUFFER,qe.subarray(0,p*2),l.STATIC_DRAW),l.bindBuffer(l.ARRAY_BUFFER,s.colorLeftBuffer),l.bufferData(l.ARRAY_BUFFER,Fe.subarray(0,p*3),l.STATIC_DRAW)),b>0&&(l.bindBuffer(l.ARRAY_BUFFER,s.posRightBuffer),l.bufferData(l.ARRAY_BUFFER,qe.subarray(p*2,g*2),l.STATIC_DRAW),l.bindBuffer(l.ARRAY_BUFFER,s.colorRightBuffer),l.bufferData(l.ARRAY_BUFFER,Fe.subarray(p*3,g*3),l.STATIC_DRAW)),this.o={leftCount:p,rightCount:b,seriesRanges:h}}draw(t,n,i,r,o,s,l){let a=this.o,u=this.r;if(!a||!u||a.leftCount===0&&a.rightCount===0)return;let m=i.dpr;if(n.useProgram(u.program),n.uniform1f(u.u_point_size,t.t.point_size_px*m),s!==void 0||l!==void 0){for(let f of a.seriesRanges){if(s!==void 0&&t.a[f.seriesId].splitIdx!==s)continue;let c=t.a[f.seriesId].aggIdx;l!==void 0&&(c<l.start||c>l.end)||Hs(n,u,f.axis===1?u.posRightBuffer:u.posLeftBuffer,f.axis===1?u.colorRightBuffer:u.colorLeftBuffer,f.count,f.axis===1?o:r,f.first)}return}Hs(n,u,u.posLeftBuffer,u.colorLeftBuffer,a.leftCount,r),Hs(n,u,u.posRightBuffer,u.colorRightBuffer,a.rightCount,o)}destroy(t){let n=t.i?.gl;if(n){let i=this.r;i&&(n.deleteBuffer(i.posLeftBuffer),n.deleteBuffer(i.posRightBuffer),n.deleteBuffer(i.colorLeftBuffer),n.deleteBuffer(i.colorRightBuffer))}this.r=null,this.o=null}};function Hs(e,t,n,i,r,o,s=0){r!==0&&(e.uniformMatrix4fv(t.u_projection,!1,o),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(t.a_position),e.vertexAttribPointer(t.a_position,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(t.a_color),e.vertexAttribPointer(t.a_color,3,e.FLOAT,!1,0,0),e.drawArrays(e.POINTS,s,r))}be();var ti=new Float32Array(0);function Cd(e){return ti.length>=e||(ti=new Float32Array(Math.max(e,ti.length*2))),ti}var fo=class{constructor(){d(this,"r",null);d(this,"o",null)}ensureProgram(t){return this.r?this.r:(this.r=Z(t,"bar-area",bi,gi,["u_projection","u_color","u_opacity"],["a_position"]),this.r)}invalidateBuffers(t){let n=this.o;if(!n||!t.i){this.o=null;return}let i=t.i.gl;for(let r of n.series)i.deleteBuffer(r.gpuBuffer);this.o=null}rebuildBuffers(t,n){let i=t.Ni;if(i.length===0){this.o=null;return}let r=t.j,o=t.a.length;if(r===0||o===0){this.o=null;return}this.ensureProgram(n);let s=n.gl,l=t.We,a=t.Mt,u=t.S,m=t.ge,f=t.Mr,c=t.be,p=[];for(let b of i){let g=t.a[b.seriesId],h=vd(b,r,o,l,a,f,c.y0,c.y1,u,m,g.start,g.end,g.interpolateMode);if(h.totalVertices===0)continue;let y=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,y),s.bufferData(s.ARRAY_BUFFER,h.scratch.subarray(0,h.totalVertices*2),s.STATIC_DRAW),p.push({seriesId:b.seriesId,axis:b.axis,color:[b.color[0],b.color[1],b.color[2]],gpuBuffer:y,strips:h.descriptors})}this.o={series:p}}draw(t,n,i,r,o,s,l,a){let u=this.o,m=this.r;if(!u||!m||u.series.length===0)return;n.useProgram(m.program),n.uniform1f(m.u_opacity,s);let f=t.re;for(let c of u.series){if(f.has(c.seriesId)||l!==void 0&&t.a[c.seriesId].splitIdx!==l)continue;let p=t.a[c.seriesId].aggIdx;if(a!==void 0&&(p<a.start||p>a.end))continue;n.uniformMatrix4fv(m.u_projection,!1,c.axis===1?o:r);let b=t.a[c.seriesId].color;n.uniform3f(m.u_color,b[0],b[1],b[2]),n.bindBuffer(n.ARRAY_BUFFER,c.gpuBuffer),n.enableVertexAttribArray(m.a_position),n.vertexAttribPointer(m.a_position,2,n.FLOAT,!1,0,0);for(let g of c.strips)n.bindBuffer(n.ARRAY_BUFFER,c.gpuBuffer),n.vertexAttribPointer(m.a_position,2,n.FLOAT,!1,0,g.offsetBytes),n.drawArrays(n.TRIANGLE_STRIP,0,g.vertexCount)}}destroy(t){this.invalidateBuffers(t),this.r=null}};function vd(e,t,n,i,r,o,s,l,a,u,m,f,c){let p=Cd(t*4),b=[],g=e.seriesId*1e9,h=c!=="skip",y=0,_=0;for(let C=0;C<t;C++){let x=0,v=0,A=!1;if(e.stack){let T=o?.get(g+C);T!==void 0&&(x=s[T],v=l[T],A=!0)}else{let T=C*n+e.seriesId;h?C>=m&&C<=f&&(v=i[T],A=!0):r[T>>3]>>(T&7)&1&&(v=i[T],A=!0)}if(A){let T=a?a[C]-u:C;p[y++]=T,p[y++]=x,p[y++]=T,p[y++]=v}else if(y>_){let T=(y-_)/2;T>=4&&b.push({offsetBytes:_*4,vertexCount:T}),_=y}}if(y>_){let C=(y-_)/2;C>=4&&b.push({offsetBytes:_*4,vertexCount:C})}return{descriptors:b,totalVertices:y/2,scratch:p}}We();be();function ni(e,t){return e&&(t.min=Math.min(e.min,t.min),t.max=Math.max(e.max,t.max)),{min:t.min,max:t.max}}function ju(){return{categoryOf:new Int32Array(0),valueOf:new Int32Array(0),firstRowOf:new Int32Array(0),sourceRow:new Int32Array(0),slots:[]}}function Zu(e,t,n,i,r,o){let s=n.length;if(s<2)return null;let l=e.get(`__ROW_PATH_${s-1}__`);if(!l)return null;let a=[];for(let P=0;P<s-1;P++){let S=e.get(`__ROW_PATH_${P}__`);if(!S)return null;a.push(S)}let u=o.categoryOf=co(o.categoryOf,t),m=o.firstRowOf=co(o.firstRowOf,t),f=new Map,c=0;for(let P=0;P<t;P++){if(P>0&&Ad(a,P,P-1)){u[P]=u[P-1];continue}let S=Ld(a,P),k=f.get(S);k===void 0&&(k=c++,f.set(S,k),m[k]=P),u[P]=k}let p=o.valueOf=co(o.valueOf,t),b=[],g=[],h=i[s-1]??"string",y=-1,_=()=>(y===-1&&(y=b.length,b.push(""),g.push(l.type==="string"?"":Number.NEGATIVE_INFINITY)),y);if(l.type==="string"&&l.indices&&l.dictionary){let P=l.indices,S=l.dictionary,k=new Int32Array(S.length).fill(-1);for(let B=0;B<t;B++){if(!hn(l,B)){p[B]=_();continue}let V=P[B],N=k[V];if(N===-1){N=b.length,k[V]=N;let H=S[V]??"";b.push(H),g.push(H)}p[B]=N}}else{let P=l.values,S=new Map,k=new Map;for(let B=0;B<t;B++){if(!hn(l,B)){p[B]=_();continue}let V=P[B],N=S.get(V);if(N===void 0){let H=xs(V,!0,h,r);N=k.get(H),N===void 0&&(N=b.length,k.set(H,N),b.push(H),g.push(V)),S.set(V,N)}p[B]=N}}let C=b.map((P,S)=>S).sort((P,S)=>{let k=g[P],B=g[S];return typeof k=="number"&&typeof B=="number"?k-B:k<B?-1:k>B?1:0}),x=new Int32Array(C.length);for(let P=0;P<C.length;P++)x[C[P]]=P;let v=C.map(P=>b[P]),A=v.length,T=o.sourceRow=co(o.sourceRow,c*A);T.fill(-1,0,c*A);for(let P=0;P<t;P++){let S=x[p[P]];p[P]=S;let k=u[P]*A+S;T[k]===-1&&(T[k]=P)}let L=[];for(let[P,S]of e)P.startsWith("__")||L.push({name:P,col:S});let D=new Map,M=new Map,E=c+7>>3,w=0;for(let P=0;P<s-1;P++){let S=a[P],k=Xu(o,w++,S,c),B=po(S);for(let V=0;V<c;V++){let N=m[V];k.data[V]=B[N],hn(S,N)&&(k.valid[V>>3]|=1<<(V&7))}D.set(`__ROW_PATH_${P}__`,$u(S,k,c,E))}let I=w,G=[];for(let P=0;P<L.length;P++){let{name:S,col:k}=L[P],B=S.lastIndexOf("|"),V=B===-1?"":S.substring(0,B),N=B===-1?S:S.substring(B+1);for(let H=0;H<A;H++){let z=Xu(o,I+P*A+H,k,c);G.push(z);let K=V===""?v[H]:`${V}|${v[H]}`;D.set(`${K}|${N}`,$u(k,z,c,E)),M.set(K,{value:H,facet:V})}}for(let P=0;P<L.length;P++){let S=L[P].col,k=po(S),B=S.valid;for(let V=0;V<t;V++){let N=u[V],H=p[V];if(T[N*A+H]!==V)continue;let z=G[P*A+H];z.data[N]=k[V],(!B||B[V>>3]>>(V&7)&1)&&(z.valid[N>>3]|=1<<(N&7))}}return{columns:D,numRows:c,groupBy:n.slice(0,s-1),values:v,sourceRow:T,prefixes:M}}function hn(e,t){let n=e.valid;return!n||(n[t>>3]>>(t&7)&1)===1}function po(e){return e.type==="string"?e.indices:e.values}function Ad(e,t,n){for(let i of e){let r=hn(i,t);if(r!==hn(i,n))return!1;if(r){let o=po(i);if(o[t]!==o[n])return!1}}return!0}function Ld(e,t){let n="";for(let i of e)n+=hn(i,t)?`${po(i)[t]}\\0`:"";return n}function co(e,t){return e.length>=t?e:new Int32Array(t)}function Xu(e,t,n,i){let r=n.type==="float64"?Float64Array:n.type==="float32"?Float32Array:Int32Array,o=e.slots[t];return!o||!(o.data instanceof r)||o.data.length<i?(o={data:new r(i),valid:new Uint8Array(i+7>>3)},e.slots[t]=o):o.valid.length<i+7>>3&&(o.valid=new Uint8Array(i+7>>3)),o.data.fill(0,0,i),o.valid.fill(0,0,i+7>>3),o}function $u(e,t,n,i){let r=t.valid.subarray(0,i);return e.type==="string"?{type:"string",indices:t.data.subarray(0,n),dictionary:e.dictionary,valid:r}:{type:e.type,values:t.data.subarray(0,n),valid:r}}var pt=class extends bn{constructor(n="vertical"){super();d(this,"Ne");d(this,"B",null);d(this,"Ke",[]);d(this,"le",[]);d(this,"a",[]);d(this,"Zt",[]);d(this,"Gi",null);d(this,"Ho",ju());d(this,"jt",!1);d(this,"g",null);d(this,"Wi",null);d(this,"$t",[]);d(this,"Xn",null);d(this,"Yn",null);d(this,"be",Qr());d(this,"wr",[]);d(this,"Kn",[]);d(this,"Jn",[]);d(this,"Ni",[]);d(this,"Lr","");d(this,"ho","");d(this,"jn","numeric");d(this,"yo",null);d(this,"vn",null);d(this,"Tr",null);d(this,"Mr",null);d(this,"Je",null);d(this,"Oi",null);d(this,"Ui",null);d(this,"Rr",null);d(this,"Fr",null);d(this,"Ar",{min:0,max:1});d(this,"ae",null);d(this,"_n",!1);d(this,"Qn",null);d(this,"ei",null);d(this,"Hi",null);d(this,"te","category");d(this,"M",null);d(this,"ge",0);d(this,"Oe",null);d(this,"S",null);d(this,"re",new Set);d(this,"xe",-1);d(this,"vr",-1);d(this,"ki",null);d(this,"_e",null);d(this,"We",new Float32Array(0));d(this,"Mt",new Uint8Array(0));d(this,"X",{lines:new uo,scatter:new mo,areas:new fo});d(this,"Zn",null);d(this,"qn",null);d(this,"zn",0);d(this,"$n",new Int32Array(0));d(this,"Cn",[]);d(this,"go",!1);d(this,"wt",null);d(this,"xo",null);d(this,"Bi",null);this.Ne=n==="horizontal"}getZoomConfig(){return{lockAxis:this.Ne?"x":"y"}}repaintChrome(){ao(this)}tooltipCallbacks(){return{onHover:(n,i)=>eo(this,n,i),onLeave:()=>{(this.xe!==-1||this._e)&&(this.xe=-1,this._e=null,this.i&&this.requestRender(this.i))},onClickPre:(n,i)=>Eu(this,n,i),onPin:(n,i)=>{if(eo(this,n,i),this.xe>=0){let r=this.xe;Gs(this,r);let o=Nt(this.be,r,this.le.length,this.We,this.a.length);this._o(o)}else if(this._e){let r=this._e;ks(this,r),this._o(r)}},onUnpin:()=>{this.emitUnselect()}}}repin(){if(!this.ki)return!1;let n=Gu(this,this.ki);if(!n)return!1;let i=this.Vi(n.rec),r=i?_t(i):void 0;return n.barIdx>=0?Gs(this,n.barIdx,r):ks(this,n.rec,r),!0}async _o(n){let i=this.Vi(n);i&&await this.emitClickAndSelect(i)}clickTargetAt(n,i){if(eo(this,n,i),this.xe>=0){let r=Nt(this.be,this.xe,this.le.length,this.We,this.a.length);return this.Vi(r)}return this._e?this.Vi(this._e):null}Vi(n){if(!this.Ke[n.aggIdx])return null;let i=this.te==="numeric"&&this.S?[this.S[n.catIdx]??null]:this.Fe.map(l=>l.labels[n.catIdx]??null),r=this.le[n.splitIdx]??"",o=this.Gi;if(o){let l=o.prefixes.get(r),a=o.values.length,u=l?o.sourceRow[(n.catIdx+this.tt)*a+l.value]:-1;return i.push(l?o.values[l.value]:null),{rowIdx:u>=0?u:null,columnName:this.Ke[n.aggIdx],groupByValues:i,splitByValues:l&&l.facet!==""?l.facet.split("|"):[]}}let s=this.E.length>0&&r!==""?r.split("|"):[];return{rowIdx:n.catIdx+this.tt,columnName:this.Ke[n.aggIdx],groupByValues:i,splitByValues:s}}async uploadAndRender(n,i,r,o){this.i=n;let s=n.gl;if(r!==0)return;if(!this.r){let c=Z(n,"bar",ui,mi,["u_proj_left","u_proj_right","u_hover_series","u_horizontal"],["a_corner","a_x_center","a_half_width","a_y0","a_y1","a_color","a_series_id","a_axis"]);this.r=c.program,this.B=c,this.Y=vr(s)}let l=this.p.map(c=>this.st[c]??"string"),a=this.t.facet_mode==="last_group_by_grid"||this.t.facet_mode==="last_group_by_overlay"?Zu(i,o,this.p,l,this.At.get(this.p[this.p.length-1]),this.Ho):null;this.Gi=a,this.Zt=a?.groupBy??this.p;let u=a?[...this.E,this.p[this.p.length-1]]:this.E,m=u.length>0&&this.W.facet_mode==="grid",f=Iu({columns:a?.columns??i,numRows:a?.numRows??o,columnSlots:this.T,groupBy:this.Zt,splitBy:u,groupByTypes:this.st,dateModifiers:this.At,columnsConfig:this.Pn,defaultChartType:this.Ci,autoAltYAxis:this.t.auto_alt_y_axis,bandInnerFrac:this.t.band_inner_frac,barInnerPad:this.t.bar_inner_pad,groupPad:this.t.group_pad,includeZero:this.t.include_zero,facetSplits:m,scratchBars:this.be,scratchPosStack:this.Rr,scratchNegStack:this.Fr});if(this.t.domain_mode==="expand"){let c=Md(f);this.Hi!==c&&(this.Qn=null,this.ei=null,this.Hi=c),this.Qn=ni(this.Qn,f.leftDomain),f.rightDomain&&(this.ei=ni(this.ei,f.rightDomain))}else this.Qn=null,this.ei=null,this.Hi=null;this.Ke=f.aggregates,this.le=f.splitPrefixes,this.jt=m&&f.splitPrefixes.length>1,this.Fe=f.rowPaths,this.j=f.numCategories,this.tt=f.rowOffset,this.te=f.axisMode.mode,this.M=f.numericCategoryDomain,this.S=f.categoryPositions,this.ge=f.numericCategoryDomain?.min??0,this.a=f.series,this.be=f.bars,this.Rr=f.posStack,this.Fr=f.negStack,this.We=f.samples,this.wr.length=0,this.Kn.length=0,this.Jn.length=0,this.Ni.length=0;for(let c of f.series)switch(c.chartType){case"bar":this.wr.push(c);break;case"line":this.Kn.push(c);break;case"scatter":this.Jn.push(c);break;case"area":this.Ni.push(c);break}this.Lr=qu(f.series,0),this.ho=qu(f.series,1),this.$t.length=0;{let c=Math.max(1,f.splitPrefixes.length);for(let p=0;p<f.aggregates.length;p++){let b=f.series[p*c].chartType,g=this.$t[this.$t.length-1];g&&g.chartType===b?g.aggEnd=p:this.$t.push({chartType:b,aggStart:p,aggEnd:p})}}this.Mr=Td(this.be),this.wt=null,this.go=!1,this.Oi=null,this.Ui=null,this.Bi=null,this.Je=null,this.xe=-1,this._e=null,this.Mt=f.sampleValid,this.Ar=f.leftDomain,this.ae=f.rightDomain,this._n=f.hasRightAxis,this.jn=f.leftValueAxisMode,this.yo=f.rightValueAxisMode,this.vn=f.leftValueCategoryDomain,this.Tr=f.rightValueCategoryDomain,Us(this),to(this,n),Ou(this),no(this,n),this.v.rehover(),await this.requestRender(n)}Nt(n){this.r&&(this.i=n,Uu(this,n))}setPluginConfig(n){n.facet_mode!==this.t.facet_mode&&this.resetExpandedDomain(),super.setPluginConfig(n)}resetExpandedDomain(){this.Qn=null,this.ei=null,this.Hi=null}destroyInternal(){if(this.i){let n=this.i.gl;this.Y&&n.deleteBuffer(this.Y),Rd(this)}this.r=null,this.B=null,this.Y=null,this.jt=!1,this.g=null,this.Wi=null,this.Yn=null,this.Xn=null,this.$t.length=0,this.be=Qr(),this.a=[],this.wr=[],this.Kn=[],this.Jn=[],this.Ni=[],this.Mr=null,this.Oi=null,this.Ui=null,this.Je=null,this.Rr=null,this.Fr=null,this.Fe=[],this.j=0,this.re.clear(),this.xe=-1,this._e=null}};function Td(e){let t=new Map;for(let n=0;n<e.count;n++)e.chartType[n]===1&&t.set(e.seriesId[n]*1e9+e.catIdx[n],n);return t}function qu(e,t){let n=new Set,i=[];for(let r of e)r.axis===t&&(n.has(r.aggName)||(n.add(r.aggName),i.push(r.aggName)));return i.join(", ")}function Md(e){let t=Math.max(1,e.splitPrefixes.length),n=[];for(let i=0;i<e.aggregates.length;i++)n.push(`${e.aggregates[i]}:${e.series[i*t].axis}`);return n.join("\\0")}function Us(e){let t=e.A(),n=t.Ve,i=t.O,r=e.Pn,o=e.jt?Math.max(1,e.Ke.length):e.a.length,s=e.Ui;if(e.Oi&&s&&s.Ve===n&&s.O===i&&s.seriesLength===o&&s.columnsConfig===r)return!1;let l=wd(n,i,o);e.Oi=l,e.Ui={Ve:n,O:i,seriesLength:o,columnsConfig:r};for(let a=0;a<e.a.length;a++){let u=e.a[a],m=e.jt?l[u.aggIdx]:l[a];u.color=Mu(u,e.jt,r)??m}return!0}function wd(e,t,n){return xe(e,t,n)}function Rd(e){e.X.lines.destroy(e),e.X.scatter.destroy(e),e.X.areas.destroy(e)}var bo=class extends pt{constructor(){super("horizontal")}};Fn();ot();St();function Vs(e){let{columns:t,numRows:n,groupBy:i,splitBy:r,groupByTypes:o,dateModifiers:s}=e,l=cn(i,o),a={xLevels:[],yColumnNames:[],yLevels:[],numX:0,numY:0,rowOffset:0,cells:[],cells2D:[],colorMin:0,colorMax:1,xAxisMode:l,yAxisMode:{mode:"category"},xPositions:null,yPositions:null,xNumericDomain:null,yNumericDomain:null},u=i.map(M=>o[M]??"string"),{rowPaths:m,numCategories:f,rowOffset:c}=dn(t,n,i.length,u,l,i.map(M=>s?.get(M))),p=null,b=null;if(l.mode==="numeric"&&f>0){let M=t.get("__ROW_PATH_0__"),E=Bt(M?.values,f,c,i[0]??"",l.numericType==="date"||l.numericType==="datetime",l.numericType==="datetime"?s?.get(i[0]):void 0);E&&(p=E.categoryPositions,b=E.numericCategoryDomain)}let g=[];for(let M of t.keys())M.startsWith("__")||!t.get(M)?.values||g.push(M);let h=g.length;if(f===0||h===0)return{...a,xLevels:m,rowOffset:c};let y=Id(g),_=Fd(r,o),C={mode:"category"},x=null,v=null;if(_.mode==="numeric"){let M=Sd(g,_.numericType);if(M){let E=Bt(M,h,0,r[0]??"",_.numericType==="date"||_.numericType==="datetime",_.numericType==="datetime"?s?.get(r[0]):void 0);E&&(C=_,x=E.categoryPositions,v=E.numericCategoryDomain)}}let A=[],T=new Array(f*h).fill(null),L=1/0,D=-1/0;for(let M=0;M<h;M++){let E=t.get(g[M]),w=E.values,I=E.valid;for(let G=0;G<f;G++){let P=G+c;if(I&&!(I[P>>3]>>(P&7)&1))continue;let S=w[P];if(!isFinite(S))continue;let k={xIdx:G,yIdx:M,value:S};A.push(k),T[M*f+G]=k,S<L&&(L=S),S>D&&(D=S)}}return!isFinite(L)||!isFinite(D)?(L=0,D=1):L===D&&(D=L+1),{xLevels:m,yColumnNames:g,yLevels:y,numX:f,numY:h,rowOffset:c,cells:A,cells2D:T,colorMin:L,colorMax:D,xAxisMode:l,yAxisMode:C,xPositions:p,yPositions:x,xNumericDomain:b,yNumericDomain:v}}function Fd(e,t){if(e.length!==1)return{mode:"category"};let n=t[e[0]];return n==="date"||n==="datetime"||n==="integer"||n==="float"?{mode:"numeric",numericType:n}:{mode:"category"}}function Sd(e,t){let n=new Float64Array(e.length);for(let i=0;i<e.length;i++){let r=e[i],o=r.indexOf("|"),s=o===-1?r:r.slice(0,o),l;if(t==="date"||t==="datetime"?(l=Date.parse(s),isFinite(l)||(l=Date.parse(s.replace(" ","T")))):l=Number(s),!isFinite(l))return null;n[i]=l}return n}function Ku(e,t){return t.map(n=>{let i=new Map;for(let[r,o]of e){if(r.startsWith("__ROW_PATH_")||r==="__GROUPING_ID__"){i.set(r,o);continue}let s=r.lastIndexOf("|");(s===-1?r:r.slice(s+1))===n&&i.set(r,o)}return{label:n,columns:i}})}function Id(e){if(e.length===0)return[];let t=0,n=e.map(r=>r.split("|"));for(let r of n)r.length>t&&(t=r.length);if(t===0)return[];let i=[];for(let r=0;r<t;r++){let o=[],s=new Map,l=new Int32Array(e.length),a=new Array(e.length),u=0;for(let c=0;c<e.length;c++){let p=n[c][r]??"",b=s.get(p);b===void 0&&(b=o.length,o.push(p),s.set(p,b)),l[c]=b,a[c]=p,p.length>u&&(u=p.length)}let f=r===t-1?[]:fr(l,o,0,e.length);i.push({labels:a,runs:f,maxLabelChars:u})}return i}ot();nr();En();We();be();Rt();$t();rn();St();mr();function Ys(e,t){return t?.skipLeafLevel&&e.length>0?e.slice(0,-1):e}var Dd=80,Pd=20,zs=5,Xs=11;function yn(e,t){return e.R(0,t).py}function Ju(e,t){let n=Ys(e.levels,t),i=n.length,r=[];for(let o=0;o<i;o++){let s=n[o].maxLabelChars;if(o===i-1){let l=Math.max(Dd,s*6.5+16);r.push({size:l})}else{let l=Math.max(Pd,s*6.5+16);r.push({size:l})}}return r}function Qu(e,t){let n=Ys(e.levels,t);if(e.numRows===0||n.length===0)return 55;let i=Ju(e,t),r=0;for(let o of i)r+=o.size;return r}function Ed(e,t){return e.labels[t]??""}function $s(e,t,n,i,r){let o=Ys(n.levels,r);if(n.numRows===0||o.length===0)return;let{vt:s,Ee:l,fontFamily:a}=i,{e:u}=t;e.strokeStyle=s,e.fillStyle=s,e.lineWidth=1,e.font=`${Xs}px ${a}`;let m=Ju(n,r),f=Math.max(0,Math.ceil(t.J)),c=Math.min(n.numRows-1,Math.floor(t.ie));if(c<f)return;let p=o.length,b=u.x;for(let h=p-1;h>=0;h--){let y=o[h],_=m[h],C=b,x=b-_.size;b=x,h===p-1?Bd(e,t,y,f,c,C,x,a,s):Gd(e,t,y,f,c,x,C,a,s)}let g=n.levelLabels.filter(h=>!!h).join(" / ");g&&(e.fillStyle=l,e.font=`13px ${a}`,e.save(),e.translate(14,u.y+u.height/2),e.rotate(-Math.PI/2),e.textAlign="center",e.textBaseline="top",e.fillText(g,0,0),e.restore())}function Bd(e,t,n,i,r,o,s,l,a){let u=t.e;e.strokeStyle=a,e.fillStyle=a,e.beginPath();for(let f=i;f<=r;f++){let c=yn(t,f);c<u.y-1||c>u.y+u.height+1||(e.moveTo(o,c),e.lineTo(o-zs,c))}e.stroke(),e.font=`${Xs}px ${l}`,e.textAlign="right",e.textBaseline="middle";let m=o-zs-4-s-4;for(let f=i;f<=r;f++){let c=yn(t,f);if(c<u.y-1||c>u.y+u.height+1)continue;let p=Ed(n,f);if(!p)continue;let b=Ft(e,p,m);b&&e.fillText(b,o-zs-4,c)}}function Gd(e,t,n,i,r,o,s,l,a){let u=t.e,m=Hn(n.runs,i,r);if(m.length===0)return;e.strokeStyle=a,e.fillStyle=a;let f=s-3;e.beginPath();for(let c of m){let p=yn(t,c.endIdx+.5),b=yn(t,c.startIdx-.5),g=Math.min(p,b),h=Math.max(p,b),y=Math.max(u.y,g),_=Math.min(u.y+u.height,h);_<=y||(e.moveTo(f,y),e.lineTo(f,_),e.moveTo(f,y),e.lineTo(f+3,y),e.moveTo(f,_),e.lineTo(f+3,_))}e.stroke(),e.font=`${Xs}px ${l}`;for(let c of m){let p=yn(t,c.endIdx+.5),b=yn(t,c.startIdx-.5),g=Math.min(p,b),h=Math.max(p,b),y=Math.max(u.y,g),_=Math.min(u.y+u.height,h);if(_<=y)continue;let C=(y+_)/2,x=o+(s-o-3)/2,v=c.label;if(!v)continue;let A=_-y-4,T=Ft(e,v,Math.max(0,A));T&&(e.save(),e.translate(x,C),e.rotate(-Math.PI/2),e.textAlign="center",e.textBaseline="middle",e.fillText(T,0,0),e.restore())}}Re();Vn();Ve();ye();jt();zt();Gn();Re();he();function go(e,t,n){if(e.Co=t,e.vo=n,e.d.length>0){for(let r=0;r<e.d.length;r++){let o=e.d[r],s=o.layout.e;if(t<s.x||t>s.x+s.width||n<s.y||n>s.y+s.height)continue;let l=tm(o.layout,o.pipeline.numX,o.pipeline.numY,o.pipeline.cells2D,o.pipeline.xPositions,o.pipeline.yPositions,o.pipeline.xNumericDomain?.bandWidth??1,o.pipeline.yNumericDomain?.bandWidth??1,t,n);js(e,l,r);return}js(e,null,-1);return}if(!e.f)return;let i=tm(e.f,e.Rt,e.Ft,e.zi,e.St,e.An,e.nt?.bandWidth??1,e.yt?.bandWidth??1,t,n);js(e,i,-1)}function em(e,t,n){if(e.length===0)return-1;let i=0,r=e.length-1;for(;i<r;){let s=i+r>>1;e[s]<t?i=s+1:r=s}let o=i;return o>0&&Math.abs(e[o-1]-t)<Math.abs(e[o]-t)&&(o-=1),Math.abs(e[o]-t)>n*.5?-1:o}function tm(e,t,n,i,r,o,s,l,a,u){let m=e.e;if(a<m.x||a>m.x+m.width||u<m.y||u>m.y+m.height)return null;let f=e.H,c=e.K,p=e.J,b=e.ie,g=f+(a-m.x)/m.width*(c-f),h=b-(u-m.y)/m.height*(b-p),y=r?em(r,g,s):Math.round(g),_=o?em(o,h,l):Math.round(h);return y<0||y>=t||_<0||_>=n?null:i[_*t+y]??null}function js(e,t,n){let i=e.Ce;(i?.xIdx??-1)===(t?.xIdx??-1)&&(i?.yIdx??-1)===(t?.yIdx??-1)&&e.ti===n||(e.Ce=t,e.ti=n,e.i&&e.Sr&&e.Sr())}function nm(e,t){let n=[];for(let i of e){let r=i.labels[t];r!=null&&r!==""&&n.push(r)}return n.join(" / ")}function Zs(e){if(!e.l||!e.Ce)return;let t,n,i,r,o,s,l=null;if(e.ti>=0){let C=e.d[e.ti];if(!C)return;t=C.layout,n=C.pipeline.xLevels,i=C.pipeline.yLevels,r=C.pipeline.xPositions,o=C.pipeline.yPositions,s=C.pipeline.xNumericDomain,l=C.label}else{if(!e.f)return;t=e.f,n=e.qt,i=e.Kt,r=e.St,o=e.An,s=e.nt}let a=e.Ce,u={px:e.Co,py:e.vo},m=[];l&&m.push([l]);let f=e.It.mode==="numeric"&&r?e.getColumnFormatter(e.p[0],"value")(r[a.xIdx]):nm(n,a.xIdx),c=nm(i,a.yIdx);f&&m.push([f]),c&&m.push([c]);let p=e.getColumnFormatter(e.T[0],"value");m.push(["Value",p(a.value)]);let b=e.A(),g=e.i?.dpr??1,h=t.R(r?r[a.xIdx]:a.xIdx,o?o[a.yIdx]:a.yIdx),y=e.It.mode==="numeric"&&r?(e.getColumnFormatter(e.p[0],"tick")??de(s?.isDate,J(t.H,t.K,6),s?.dateModifiers))(r[a.xIdx]):f,_=[];y&&_.push({side:"bottom",px:h.px,py:h.py,text:y}),c&&_.push({side:"left",px:h.px,py:h.py,text:c}),Ye(e.l,t,b,g,_,e.t.tooltip_opacity),He(e.l,u,m,t,b,g,ie(e.t))}var qs={skipLeafLevel:!0};function im(e,t){let n=t.gl,i=t.dpr,r=n.canvas.width/i,o=n.canvas.height/i;if(r<=0||o<=0)return;if(e.d.length>0){Wd(e,t,r,o);return}if(e.Rt===0||e.Ft===0)return;let s=e.A(),l={levels:e.qt,numRows:e.Rt,levelLabels:e.p.slice()},a={levels:e.Kt,numRows:e.Ft,levelLabels:[]},u=e.It.mode==="numeric",m=e.ni.mode==="numeric",f=it(e.t,!0,80,0),c=m?55:Qu(a,qs),p=u?24:Xe(l,Math.max(1,r-c-30-f)),b=new re(r,o,{hasXLabel:e.p.length>0,hasYLabel:!1,hasLegend:!0,bottomExtra:p,leftExtra:c,rightExtra:f});e.f=b,e._&&e._.updateLayout(b);let g=u?e.nt.min:-.5,h=u?e.nt.max:e.Rt-.5,y=m?e.yt.min:-.5,_=m?e.yt.max:e.Ft-.5;e._&&e._.setBaseDomain(g,h,y,_);let C=e._?e._.getVisibleDomain():{xMin:g,xMax:h,yMin:y,yMax:_},x=b.buildProjectionMatrix(C.xMin,C.xMax,C.yMin,C.yMax,void 0,void 0,0,e.D,e.P),v=b.e,A=v.width/(C.xMax-C.xMin),T=v.height/(C.yMax-C.yMin),L=s.eo*.5,D=u?e.nt.bandWidth:1,M=m?e.yt.bandWidth:1,E=Math.min(D*.5,A>0?L/A:0),w=Math.min(M*.5,T>0?L/T:0);if(e.ne){let I=pe(e.ne,b,t.dpr)}rm(e,t),om(e,t),e.me=Bn(t,e.me,s.O),st(n,b,t.dpr,()=>{n.useProgram(e.r);let I=e.B;n.uniformMatrix4fv(I.u_projection,!1,x),n.uniform2f(I.u_cell_inset,E,w),n.uniform2f(I.u_cell_size,D,M),ze(t,e.me.texture,I.u_gradient_lut,0),sm(e,n,t,0,e.Ao)}),e.Me(()=>ho(e))}function rm(e,t){if(e.r)return;let n=t.gl,i=Z(t,"heatmap",Ci,vi,["u_projection","u_cell_inset","u_cell_size","u_gradient_lut"],["a_corner","a_cell","a_color_t"]);e.r=i.program,e.B=i;let r=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,r),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),n.STATIC_DRAW),e.Y=r}function om(e,t){let n=e.lt.length;if(e.Ao=n,n===0)return;let i=new Float32Array(n*2),r=new Float32Array(n);if(e.d.length>0){let o=0;for(let s of e.d){let l=s.pipeline.xPositions,a=s.pipeline.yPositions,u=s.xOrigin,m=s.yOrigin;for(let f of s.pipeline.cells)i[o*2]=l?l[f.xIdx]-u:f.xIdx,i[o*2+1]=a?a[f.yIdx]-m:f.yIdx,r[o]=Lt(f.value,e.b,e.c),o++}}else{let o=e.St,s=e.An,l=e.D,a=e.P;for(let u=0;u<n;u++){let m=e.lt[u];i[u*2]=o?o[m.xIdx]-l:m.xIdx,i[u*2+1]=s?s[m.yIdx]-a:m.yIdx,r[u]=Lt(m.value,e.b,e.c)}}t.L.ensureCapacity(n),t.L.upload("heatmap_cell",i,0,2),t.L.upload("heatmap_t",r,0,1)}function sm(e,t,n,i,r){if(r===0)return;let o=e.B,s=ee(n),{setDivisor:l}=s,a=Float32Array.BYTES_PER_ELEMENT;t.bindBuffer(t.ARRAY_BUFFER,e.Y),t.enableVertexAttribArray(o.a_corner),t.vertexAttribPointer(o.a_corner,2,t.FLOAT,!1,0,0),l(o.a_corner,0);let u=n.L.peek("heatmap_cell"),m=n.L.peek("heatmap_t");!u||!m||(t.bindBuffer(t.ARRAY_BUFFER,u.buffer),t.enableVertexAttribArray(o.a_cell),t.vertexAttribPointer(o.a_cell,2,t.FLOAT,!1,0,i*2*a),l(o.a_cell,1),t.bindBuffer(t.ARRAY_BUFFER,m.buffer),t.enableVertexAttribArray(o.a_color_t),t.vertexAttribPointer(o.a_color_t,1,t.FLOAT,!1,0,i*a),l(o.a_color_t,1),s.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,r),l(o.a_cell,0),l(o.a_color_t,0))}function ho(e){kd(e),e.presentOverlay()}function kd(e){if(!e.l)return;if(e.d.length>0){Nd(e);return}if(!e.f)return;let t=e.f,n=e.A(),i=e.i?.dpr??1,r=pe(e.l,t,i);if(!r)return;r.strokeStyle=n.Sn,r.lineWidth=1,r.beginPath(),r.moveTo(t.e.x,t.e.y),r.lineTo(t.e.x,t.e.y+t.e.height),r.lineTo(t.e.x+t.e.width,t.e.y+t.e.height),r.stroke();let o={levels:e.qt,numRows:e.Rt,levelLabels:e.p.slice()},s={levels:e.Kt,numRows:e.Ft,levelLabels:[]},l=e.p[0],a=e.p[1]??e.E[0];if(e.It.mode==="numeric"&&e.nt){let m=J(t.H,t.K,6);ro(r,t,e.nt,m,n,e.getColumnFormatter(l,"tick"))}else _e(r,t,o,n);if(e.ni.mode==="numeric"&&e.yt){let m=J(t.J,t.ie,6);oo(r,t,e.yt,m,n,e.getColumnFormatter(a,"tick"))}else $s(r,t,s,n,qs);let u=le(e.t,0);if(u==="none")e.I.clearPainted();else{let m={min:e.b,max:e.c,label:e.Jt},f=e.getColumnFormatter(e.T[0],"value"),c={mode:u==="floating"?"floating":"sidebar",legend:e.I,title:e.Jt,opacity:e.t.legend_opacity};u==="floating"?$e(e.l,e.I.floatingBox(e.t,t.cssWidth,t.cssHeight,Dt(e.l,n,m,f,e.Jt)),m,n.O,n,f,c):on(e.l,t,m,n.O,n,f,c)}e.Ce&&Zs(e)}function Wd(e,t,n,i){let r=t.gl,o=e.A(),{effectiveSharedX:s,effectiveSharedY:l}=e.computeEffectiveFacetFlags(),a=Ge(e.d.map(m=>m.label),{cssWidth:n,cssHeight:i,xAxis:s?"outer":"cell",yAxis:l?"outer":"cell",hasLegend:le(e.t,0)==="sidebar",legendWidth:we(e.t,96),hasXLabel:e.p.length>0,hasYLabel:!1,gap:8});e.g=a;for(let m=0;m<e.d.length;m++){let f=a.cells[m];f&&(e.d[m].layout=f.layout)}e.syncFacetZoomLayouts(a.cells),rm(e,t),om(e,t),e.me=Bn(t,e.me,o.O),r.useProgram(e.r);let u=e.B;ze(t,e.me.texture,u.u_gradient_lut,0),Mt(r);for(let m=0;m<e.d.length;m++){let f=e.d[m];if(f.instanceCount===0)continue;let{numX:c,numY:p}=f.pipeline;if(c===0||p===0)continue;let b=f.layout,g=f.pipeline.xAxisMode.mode==="numeric",h=f.pipeline.yAxisMode.mode==="numeric",y=g?f.pipeline.xNumericDomain.min:-.5,_=g?f.pipeline.xNumericDomain.max:c-.5,C=h?f.pipeline.yNumericDomain.min:-.5,x=h?f.pipeline.yNumericDomain.max:p-.5,v=e.getZoomControllerForFacet(m);v&&v.setBaseDomain(y,_,C,x);let A=v?v.getVisibleDomain():{xMin:y,xMax:_,yMin:C,yMax:x},T=b.buildProjectionMatrix(A.xMin,A.xMax,A.yMin,A.yMax,void 0,void 0,0,f.xOrigin,f.yOrigin),L=b.e,D=L.width/(A.xMax-A.xMin),M=L.height/(A.yMax-A.yMin),E=o.eo*.5,w=g?f.pipeline.xNumericDomain.bandWidth:1,I=h?f.pipeline.yNumericDomain.bandWidth:1,G=Math.min(w*.5,D>0?E/D:0),P=Math.min(I*.5,M>0?E/M:0);wt(r,b,t.dpr,()=>{r.uniformMatrix4fv(u.u_projection,!1,T),r.uniform2f(u.u_cell_inset,G,P),r.uniform2f(u.u_cell_size,w,I),sm(e,r,t,f.instanceStart,f.instanceCount)})}e.Me(()=>ho(e))}function Nd(e){if(!e.l||!e.g)return;let t=e.A(),n=e.i?.dpr??1,i=pe(e.l,e.d[0].layout,n);if(!i)return;let r=e.xi,o=e._i,s=e.g;for(let f=0;f<e.d.length;f++){let c=e.d[f],p=s.cells[f],b=c.layout,g=b.e;i.strokeStyle=t.Sn,i.lineWidth=1,i.beginPath(),i.moveTo(g.x,g.y),i.lineTo(g.x,g.y+g.height),i.lineTo(g.x+g.width,g.y+g.height),i.stroke();let h={levels:c.pipeline.xLevels,numRows:c.pipeline.numX,levelLabels:e.p.slice()},y={levels:c.pipeline.yLevels,numRows:c.pipeline.numY,levelLabels:[]},_=e.p[0],C=e.p[1]??e.E[0];if(!r||p.isBottomEdge)if(c.pipeline.xAxisMode.mode==="numeric"&&c.pipeline.xNumericDomain){let x=J(b.H,b.K,6);ro(i,b,c.pipeline.xNumericDomain,x,t,e.getColumnFormatter(_,"tick"))}else _e(i,b,h,t);if(!o||p.isLeftEdge)if(c.pipeline.yAxisMode.mode==="numeric"&&c.pipeline.yNumericDomain){let x=J(b.J,b.ie,6);oo(i,b,c.pipeline.yNumericDomain,x,t,e.getColumnFormatter(C,"tick"))}else $s(i,b,y,t,qs)}for(let f=0;f<s.cells.length;f++){let c=s.cells[f],p=e.d[f];!p||!c.titleRect||Xt(e.l,p.label,c.titleRect,t,n)}let l=le(e.t,0),a=l==="floating",u=e.d[0].layout,m=a?e.I.floatingBox(e.t,u.cssWidth,u.cssHeight,Dt(e.l,t,{min:e.b,max:e.c},e.getColumnFormatter(e.T[0],"value"),e.Jt)):s.legendRect;l!=="none"&&m?$e(e.l,a?m:{x:m.x,y:m.y+20,width:m.width,height:Math.max(1,m.height-20)},{min:e.b,max:e.c,label:""},t.O,t,e.getColumnFormatter(e.T[0],"value"),{mode:a?"floating":"sidebar",legend:e.I,title:e.Jt,sidebarGutter:a?void 0:s.legendRect?.width,opacity:e.t.legend_opacity}):e.I.clearPainted(),e.Ce&&Zs(e)}var yo=class extends Be{constructor(){super(...arguments);d(this,"r",null);d(this,"B",null);d(this,"Y",null);d(this,"me",null);d(this,"qt",[]);d(this,"Kt",[]);d(this,"Ir",[]);d(this,"Rt",0);d(this,"Ft",0);d(this,"tt",0);d(this,"It",{mode:"category"});d(this,"ni",{mode:"category"});d(this,"St",null);d(this,"An",null);d(this,"nt",null);d(this,"yt",null);d(this,"D",0);d(this,"P",0);d(this,"lt",[]);d(this,"zi",[]);d(this,"Ao",0);d(this,"b",0);d(this,"c",1);d(this,"Jt","");d(this,"Ce",null);d(this,"f",null);d(this,"Co",0);d(this,"vo",0);d(this,"d",[]);d(this,"g",null);d(this,"ti",-1);d(this,"Sr",()=>ho(this))}colorScaleColumn(){return this.T[0]||null}tooltipCallbacks(){return{onHover:(n,i)=>go(this,n,i),onLeave:()=>{this.Ce&&(this.Ce=null,this.Sr())},onPin:(n,i)=>{go(this,n,i),this.Ce&&this.Vo(this.Ce.xIdx,this.Ce.yIdx)},onUnpin:()=>{this.emitUnselect()}}}async Vo(n,i){await this.emitClickAndSelect(this.Lo(n,i))}clickTargetAt(n,i){return go(this,n,i),this.Ce?this.Lo(this.Ce.xIdx,this.Ce.yIdx):null}Lo(n,i){let r=this.It.mode==="numeric"&&this.St?[this.St[n]??null]:this.qt.map(l=>l.labels[n]??null),o=this.Kt.slice(0,this.E.length).map(l=>l.labels[i]??null),s=this.T[0]??"";return{rowIdx:n+this.tt,columnName:s,groupByValues:r,splitByValues:o}}async uploadAndRender(n,i,r,o){if(this.i=n,r!==0)return;let s=this.T.filter(l=>!!l);if(s.length>1){let l=Ku(i,s),a=[],u=[],m=1/0,f=-1/0;for(let c of l){let p=Vs({columns:c.columns,numRows:o,groupBy:this.p,splitBy:this.E,groupByTypes:this.st,dateModifiers:this.At}),b=u.length;for(let g of p.cells)u.push({xIdx:g.xIdx,yIdx:g.yIdx,value:g.value});a.push({label:c.label,pipeline:p,layout:new re(1,1,{hasXLabel:!1,hasYLabel:!1,hasLegend:!1}),instanceStart:b,instanceCount:p.cells.length,xOrigin:p.xNumericDomain?.min??0,yOrigin:p.yNumericDomain?.min??0}),isFinite(p.colorMin)&&p.colorMin<m&&(m=p.colorMin),isFinite(p.colorMax)&&p.colorMax>f&&(f=p.colorMax)}!isFinite(m)||!isFinite(f)?(m=0,f=1):m===f&&(f=m+1),this.qt=[],this.Kt=[],this.Ir=[],this.Rt=0,this.Ft=0,this.tt=0,this.zi=[],this.f=null,this.It={mode:"category"},this.ni={mode:"category"},this.St=null,this.An=null,this.nt=null,this.yt=null,this.D=0,this.P=0,this.d=a,this.lt=u,this.b=m,this.c=f,this.Jt=s.join(", ")}else{let l=Vs({columns:i,numRows:o,groupBy:this.p,splitBy:this.E,groupByTypes:this.st,dateModifiers:this.At});this.d=[],this.g=null,this.qt=l.xLevels,this.Kt=l.yLevels,this.Ir=l.yColumnNames,this.Rt=l.numX,this.Ft=l.numY,this.tt=l.rowOffset,this.lt=l.cells,this.zi=l.cells2D,this.b=l.colorMin,this.c=l.colorMax,this.Jt=s[0]??"Color",this.It=l.xAxisMode,this.ni=l.yAxisMode,this.St=l.xPositions,this.An=l.yPositions,this.nt=l.xNumericDomain,this.yt=l.yNumericDomain,this.D=l.xNumericDomain?.min??0,this.P=l.yNumericDomain?.min??0}await this.requestRender(n)}Nt(n){this.i=n;let i=this.Rt>0&&this.Ft>0,r=this.d.length>0;!i&&!r||im(this,n)}destroyInternal(){this.Y&&this.i&&this.i.gl.deleteBuffer(this.Y),this.r=null,this.B=null,this.Y=null,this.qt=[],this.Kt=[],this.Ir=[],this.lt=[],this.zi=[],this.Ce=null,this.d=[],this.g=null,this.ti=-1,this.It={mode:"category"},this.ni={mode:"category"},this.St=null,this.An=null,this.nt=null,this.yt=null}};Sn();function ii(){return{count:0,catIdx:new Int32Array(0),splitIdx:new Int32Array(0),seriesId:new Int32Array(0),xCenter:new Float64Array(0),halfWidth:new Float64Array(0),open:new Float64Array(0),close:new Float64Array(0),high:new Float64Array(0),low:new Float64Array(0),isUp:new Uint8Array(0)}}function Od(e,t){return e&&e.catIdx.length>=t?(e.count=0,e):{count:0,catIdx:new Int32Array(t),splitIdx:new Int32Array(t),seriesId:new Int32Array(t),xCenter:new Float64Array(t),halfWidth:new Float64Array(t),open:new Float64Array(t),close:new Float64Array(t),high:new Float64Array(t),low:new Float64Array(t),isUp:new Uint8Array(t)}}var lm={splitPrefixes:[],rowPaths:[],numCategories:0,rowOffset:0,axisMode:{mode:"category"},numericCategoryDomain:null,categoryPositions:null,series:[],yDomain:{min:0,max:1}};function am(e){let{columns:t,numRows:n,columnSlots:i,groupBy:r,splitBy:o,groupByTypes:s,dateModifiers:l,bandInnerFrac:a,barInnerPad:u,scratchCandles:m}=e,f=cn(r,s),c=i[0]||"";if(!c)return{...lm,candles:ii()};let p=i[1]||"",b=i[2]||"",g=i[3]||"",h=[];if(o.length>0){let H=[c];p&&H.push(p),b&&H.push(b),g&&H.push(g);for(let z of rt(t,[c],H))z.colNames.has(c)&&h.push(z.prefix);h.length===0&&h.push("")}else h.push("");let y=r.map(H=>s[H]??"string"),{rowPaths:_,numCategories:C,rowOffset:x}=dn(t,n,r.length,y,f,r.map(H=>l?.get(H)));if(C===0)return{...lm,axisMode:f,splitPrefixes:h,rowPaths:_,rowOffset:x,candles:ii()};let v=h.length,A=[];for(let H=0;H<v;H++){let z=h[H];A.push({seriesId:H,splitIdx:H,splitKey:z,label:z===""?c:z})}let T=null,L=null,D=1;if(f.mode==="numeric"&&C>0){let H=t.get("__ROW_PATH_0__"),z=Bt(H?.values,C,x,r[0]??"",f.numericType==="date"||f.numericType==="datetime",f.numericType==="datetime"?l?.get(r[0]):void 0);z&&(T=z.categoryPositions,L=z.numericCategoryDomain,D=z.numericCategoryDomain.bandWidth)}let M=qr(v,a,u),E=M.slotWidth*D,w=M.halfWidth*D,I=(v-1)/2,G=[];for(let H=0;H<v;H++){let z=h[H],K=Ke=>z===""?Ke:`${z}|${Ke}`,ue=t.get(K(c));if(!ue?.values){G.push({openCol:null,closeCol:null,highCol:null,lowCol:null,openValid:null,closeValid:null,highValid:null,lowValid:null});continue}let Se=p?t.get(K(p)):null,gt=b?t.get(K(b)):null,Ie=g?t.get(K(g)):null;G.push({openCol:ue.values,closeCol:Se?.values??null,highCol:gt?.values??null,lowCol:Ie?.values??null,openValid:ue.valid??null,closeValid:Se?.valid??null,highValid:gt?.valid??null,lowValid:Ie?.valid??null})}let P=C*v,S=Od(m??null,P),k=0,B=1/0,V=-1/0,N=C;for(let H=0;H<v;H++){let z=G[H],K=z.openCol;if(!K)continue;let ue=z.closeCol,Se=z.highCol,gt=z.lowCol,Ie=z.openValid,Ke=z.closeValid,si=z.highValid,Cn=z.lowValid,li=(H-I)*E;for(let Ce=0;Ce<N;Ce++){let me=Ce+x;if(Ie&&!(Ie[me>>3]>>(me&7)&1))continue;let se=K[me];if(!isFinite(se))continue;let oe;if(ue&&(!Ke||(Ke[me>>3]>>(me&7)&1)!==0)){let Q=ue[me];oe=isFinite(Q)?Q:se}else{let Q=Ce<N-1?Ce+1+x:me;if(!Ie||(Ie[Q>>3]>>(Q&7)&1)!==0){let Pe=K[Q];oe=isFinite(Pe)?Pe:se}else oe=se}let De;if(Se&&(!si||(si[me>>3]>>(me&7)&1)!==0)){let Q=Se[me];De=isFinite(Q)?Q:se>oe?se:oe}else De=se>oe?se:oe;let Ne;if(gt&&(!Cn||(Cn[me>>3]>>(me&7)&1)!==0)){let Q=gt[me];Ne=isFinite(Q)?Q:se<oe?se:oe}else Ne=se<oe?se:oe;let Fo=(T?T[Ce]:Ce)+li,So=oe>=se?1:0;S.catIdx[k]=Ce,S.splitIdx[k]=H,S.seriesId[k]=H,S.xCenter[k]=Fo,S.halfWidth[k]=w,S.open[k]=se,S.close[k]=oe,S.high[k]=De,S.low[k]=Ne,S.isUp[k]=So,k++,Ne<B&&(B=Ne),De>V&&(V=De)}}if(S.count=k,!isFinite(B)||!isFinite(V))B=0,V=1;else if(B===V){let H=Math.max(Math.abs(B),1)*.05;B-=H,V+=H}return{splitPrefixes:h,rowPaths:_,numCategories:C,rowOffset:x,axisMode:f,numericCategoryDomain:L,categoryPositions:T,series:A,candles:S,yDomain:{min:B,max:V}}}ot();ye();En();zt();he();Gn();Re();rn();he();var Ud=3;function um(e,t,n){let i=0,r=t;for(;i<r;){let o=i+r>>>1;e[o]<n?i=o+1:r=o}return i}function xo(e,t,n){if(e.Dr!==-1)return;let i=e.f;if(!i)return;let r=e.Se;if(r.count===0){e.ve!==-1&&(e.ve=-1,bt(e));return}let o=i.e,s=i.H,l=i.K,a=i.J,u=i.ie;if(t<o.x||t>o.x+o.width||n<o.y||n>o.y+o.height){e.ve!==-1&&(e.ve=-1,bt(e));return}let m=s+(t-o.x)/o.width*(l-s),f=u-(n-o.y)/o.height*(u-a),c=o.width/(l-s),p=Ud/c,b=r.xCenter,g=r.halfWidth,h=r.open,y=r.close,_=r.high,C=r.low,x=r.count>0?g[0]:0,v=Math.max(x,p),A=um(b,r.count,m-v),T=um(b,r.count,m+v+1e-12),L=-1;for(let D=T-1;D>=A;D--){let M=b[D],E=g[D],w=m>=M-E&&m<=M+E,I=Math.abs(m-M)<=p;if(!w&&!I)continue;let G=h[D],P=y[D],S=G<P?G:P,k=G<P?P:G,B=w&&f>=S&&f<=k,V=f>=C[D]&&f<=_[D];if(B||V){L=D;break}}L!==e.ve&&(e.ve=L,bt(e))}function mm(e,t){e.v.dismiss(),e.Dr=t;let n=e.Se;if(t<0||t>=n.count||!e.f)return;let i=Ks(e,t);if(i.length===0)return;let r=n.xCenter[t],o=(n.high[t]+n.low[t])/2,s=e.f.R(r,o),l=e.f.cssWidth,a=e.f.cssHeight;e.v.pin(i,s,{cssWidth:l,cssHeight:a},ie(e.t)),e.ve=-1,bt(e)}function Ks(e,t){let n=[],i=e.Se;if(t<0||t>=i.count)return n;let r=i.catIdx[t],o=i.splitIdx[t],s=i.open[t],l=i.close[t],a=i.high[t],u=i.low[t],m=Js(e,r);if(m!==""&&n.push([m]),o>=0&&e.le.length>1){let g=e.le[o];g&&n.push([g])}let f=e.getColumnFormatter(e.T[0],"value"),c=e.getColumnFormatter(e.T[1],"value"),p=e.getColumnFormatter(e.T[2],"value"),b=e.getColumnFormatter(e.T[3],"value");return n.push(["Open",f(s)]),n.push(["Close",c(l)]),n.push(["High",p(a)]),n.push(["Low",b(u)]),n}function Js(e,t){if(e.te==="numeric"&&e.M&&e.S){let n=e.S[t],i=e.p[0];return e.getColumnFormatter(i,"value")(n)}if(e.Fe.length>0){let n=[];for(let i of e.Fe){let r=i.labels[t]??"";r&&n.push(r)}return n.join(" \\u203A ")}return`Row ${t+e.tt}`}function fm(e,t,n,i,r){let o=1/0,s=-1/0,l={cat:0,lo:0,hi:0,skip:!1};for(let u=0;u<e.length;u++)l.skip=!1,i(e[u],l),!l.skip&&(l.cat<t||l.cat>n||(l.lo<o&&(o=l.lo),l.hi>s&&(s=l.hi)));let a=isFinite(o)&&isFinite(s);if(a&&o===s){let u=Math.abs(o)||1;o-=u,s+=u}return r.min=o,r.max=s,r.hasFit=a,r}function Qs(e){let n=e.A().O;if(e.Yi===n)return;let i=Ee(n,1),r=Ee(n,0);e.Xi=[i[0],i[1],i[2]],e.$i=[r[0],r[1],r[2]],e.Yi=n}function cm(e){e.X.bodyWick.invalidateBuffers(e),e.X.ohlc.invalidateBuffers(e)}function dm(e,t){e.X.bodyWick.rebuildBuffers(e,t),e.X.ohlc.rebuildBuffers(e,t)}function pm(e,t){let n=t.gl,i=t.dpr,r=n.canvas.width/i,o=n.canvas.height/i;if(r<=0||o<=0||e.j===0)return;let s=e.A();Qs(e);let l=e.te==="numeric",a=l?e.M.min:-.5,u=l?e.M.max:e.j-.5;e._&&e._.setBaseDomain(a,u,e.ii.min,e.ii.max);let m=e._?e._.getVisibleDomain():{xMin:a,xMax:u,yMin:e.ii.min,yMax:e.ii.max};if(e.Li&&e._&&!e._.isXDefault()){let C=zd(e,m.xMin,m.xMax);C.hasFit&&(m.yMin=C.min,m.yMax=C.max)}let f=e.p.length>0,c={levels:e.Fe,numRows:e.j,levelLabels:e.p.slice()},p;if(l)p=new re(r,o,{hasXLabel:f,hasYLabel:!0,hasLegend:!1,bottomExtra:24});else{let v=Math.max(1,r-71-16),A=Xe(c,v);p=new re(r,o,{hasXLabel:f,hasYLabel:!0,hasLegend:!1,bottomExtra:A})}e.f=p,e._&&e._.updateLayout(p);let b=p.buildProjectionMatrix(m.xMin,m.xMax,m.yMin,m.yMax,"y",void 0,void 0,e.ge,0),g=J(m.yMin,m.yMax,6),h=e.T[0]||"",y=c,_={min:m.yMin,max:m.yMax,label:h};e.ne&&lo(e.ne,p,g,s,t.dpr),st(n,p,t.dpr,()=>{e.Ci==="ohlc"?e.X.ohlc.draw(e,n,t,b):e.X.bodyWick.draw(e,n,t,b)}),e.oe=y,e.Q=_,e.fe=g,e.Oe=l?J(m.xMin,m.xMax,6):null,e.Me(()=>bt(e))}function bt(e){Hd(e),e.presentOverlay()}function Hd(e){if(!e.l||!e.f||!e.Q||!e.fe)return;let t=e.A(),n;if(e.te==="numeric"&&e.M&&e.Oe)n={mode:"numeric",domain:{min:e.M.min,max:e.M.max,isDate:e.M.isDate,label:e.M.label,dateModifiers:e.M.dateModifiers},ticks:e.Oe};else if(e.oe)n={mode:"category",domain:e.oe};else return;let i=e.T[0]??e.T[1]??e.T[2]??e.T[3],r=e.p[0];so(e.l,n,{mode:"numeric",domain:e.Q,ticks:e.fe},e.f,t,e.i?.dpr??1,void 0,!1,{value:e.getColumnFormatter(i,"tick"),category:e.getColumnFormatter(r,"tick")}),e.ve>=0&&e.ve<e.Se.count&&Vd(e)}function Vd(e){if(!e.l||!e.f)return;let t=e.ve,n=e.Se;if(t<0||t>=n.count)return;let i=e.f,r=n.xCenter[t],o=(n.high[t]+n.low[t])/2,s=i.R(r,o),l=Ks(e,t),a=e.A(),u=e.i?.dpr??1,m=e.T[1],f=n.close[t];(m==null||!Number.isFinite(f))&&(m=e.T[0]??e.T[2]??e.T[3],f=n.open[t]);let c=i.R(r,f),p=[],b;if(e.te==="numeric"&&e.M&&e.S?b=(e.getColumnFormatter(e.p[0],"tick")??de(e.M.isDate,e.Oe,e.M.dateModifiers))(e.S[n.catIdx[t]]):b=Js(e,n.catIdx[t]),b!==""&&p.push({side:"bottom",px:c.px,py:c.py,text:b}),Number.isFinite(f)){let g=e.getColumnFormatter(m,"tick")??de(e.Q?.isDate,e.fe);p.push({side:"left",px:c.px,py:c.py,text:g(f)})}Ye(e.l,i,a,u,p,e.t.tooltip_opacity),He(e.l,s,l,i,a,u,{...ie(e.t),crosshair:!1,highlightRadius:0})}function zd(e,t,n){let i=e.wt;if(i&&i.xMin===t&&i.xMax===n)return i;let r=i??Yd();r.xMin=t,r.xMax=n;let o=e.Se,s=1/0,l=-1/0,a=!1,u=o.xCenter,m=o.low,f=o.high;for(let c=0;c<o.count;c++){let p=u[c];p<t||p>n||(m[c]<s&&(s=m[c]),f[c]>l&&(l=f[c]),a=!0)}return r.min=a?s:0,r.max=a?l:1,r.hasFit=a,e.wt=r,r}function Yd(){return{xMin:0,xMax:0,min:0,max:1,hasFit:!1}}We();be();var _o=class{constructor(){d(this,"r",null);d(this,"o",null)}ensureProgram(t){if(this.r)return this.r;let n=t.gl,i=vr(n),o={...Z(t,"candlestick-body",xi,_i,["u_projection"],["a_corner","a_x_center","a_half_width","a_y0","a_y1","a_color"]),quadBuffer:i,instanceBuffer:n.createBuffer()},s=mt(n),a={...Z(t,"line-uniform",Je,Qe,["u_projection","u_color","u_resolution","u_line_width","u_interp_alpha"],["a_corner","a_start","a_end","a_real_start","a_real_end"]),cornerBuffer:s,segmentBuffer:n.createBuffer()};return this.r={body:o,wick:a},this.r}invalidateBuffers(t){let n=this.o;if(!n||!t.i){this.o=null;return}let i=t.i.gl;i.deleteBuffer(n.upWickBuffer),i.deleteBuffer(n.downWickBuffer),this.o=null}rebuildBuffers(t,n){let i=t.Se,r=this.ensureProgram(n),o=n.gl,s=t.ge;if(i.count===0){let M=o.createBuffer(),E=o.createBuffer();this.o={bodyCount:0,upWickCount:0,downWickCount:0,upWickBuffer:M,downWickBuffer:E};return}let l=new Float32Array(i.count*7),a=0,u=0,m=i.xCenter,f=i.halfWidth,c=i.open,p=i.close,b=i.isUp,g=t.Xi,h=t.$i;for(let M=0;M<i.count;M++){let E=c[M],w=p[M],I=E<w?E:w,G=E<w?w:E,P=b[M]!==0,S=P?g:h,k=M*7;l[k+0]=m[M]-s,l[k+1]=f[M]*.7,l[k+2]=I,l[k+3]=G,l[k+4]=S[0],l[k+5]=S[1],l[k+6]=S[2],P?a++:u++}o.bindBuffer(o.ARRAY_BUFFER,r.body.instanceBuffer),o.bufferData(o.ARRAY_BUFFER,l,o.STATIC_DRAW);let y=new Float32Array(a*4),_=new Float32Array(u*4),C=0,x=0,v=i.low,A=i.high;for(let M=0;M<i.count;M++){let E=m[M]-s,w=v[M],I=A[M];b[M]!==0?(y[C+0]=E,y[C+1]=w,y[C+2]=E,y[C+3]=I,C+=4):(_[x+0]=E,_[x+1]=w,_[x+2]=E,_[x+3]=I,x+=4)}let T=this.o,L=T?.upWickBuffer??o.createBuffer(),D=T?.downWickBuffer??o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,L),o.bufferData(o.ARRAY_BUFFER,y,o.STATIC_DRAW),o.bindBuffer(o.ARRAY_BUFFER,D),o.bufferData(o.ARRAY_BUFFER,_,o.STATIC_DRAW),this.o={bodyCount:i.count,upWickCount:a,downWickCount:u,upWickBuffer:L,downWickBuffer:D}}draw(t,n,i,r){let o=this.o;if(!o||o.bodyCount===0)return;let s=this.ensureProgram(i);Xd(n,i,s.body,o.bodyCount,r),$d(t,n,i,s.wick,o,r)}destroy(t){let n=t.i?.gl;if(n){this.invalidateBuffers(t);let i=this.r;i&&(n.deleteBuffer(i.body.quadBuffer),n.deleteBuffer(i.body.instanceBuffer),n.deleteBuffer(i.wick.cornerBuffer),n.deleteBuffer(i.wick.segmentBuffer))}this.r=null,this.o=null}};function Xd(e,t,n,i,r){if(i===0)return;let o=7*Float32Array.BYTES_PER_ELEMENT;e.useProgram(n.program),e.uniformMatrix4fv(n.u_projection,!1,r);let s=ee(t),{setDivisor:l}=s;e.bindBuffer(e.ARRAY_BUFFER,n.quadBuffer),e.enableVertexAttribArray(n.a_corner),e.vertexAttribPointer(n.a_corner,2,e.FLOAT,!1,0,0),l(n.a_corner,0),e.bindBuffer(e.ARRAY_BUFFER,n.instanceBuffer);let a=Float32Array.BYTES_PER_ELEMENT,u=(m,f,c)=>{e.enableVertexAttribArray(m),e.vertexAttribPointer(m,f,e.FLOAT,!1,o,c),l(m,1)};u(n.a_x_center,1,0),u(n.a_half_width,1,1*a),u(n.a_y0,1,2*a),u(n.a_y1,1,3*a),u(n.a_color,3,4*a),s.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i),l(n.a_x_center,0),l(n.a_half_width,0),l(n.a_y0,0),l(n.a_y1,0),l(n.a_color,0)}function $d(e,t,n,i,r,o){if(r.upWickCount===0&&r.downWickCount===0)return;let s=n.dpr;t.useProgram(i.program),t.uniformMatrix4fv(i.u_projection,!1,o),t.uniform2f(i.u_resolution,t.canvas.width,t.canvas.height),t.uniform1f(i.u_line_width,e.t.wick_width_px*s),t.disableVertexAttribArray(i.a_real_start),t.disableVertexAttribArray(i.a_real_end),t.vertexAttrib1f(i.a_real_start,1),t.vertexAttrib1f(i.a_real_end,1),t.uniform1f(i.u_interp_alpha,1);let l=ee(n),{setDivisor:a}=l;t.bindBuffer(t.ARRAY_BUFFER,i.cornerBuffer),t.enableVertexAttribArray(i.a_corner),t.vertexAttribPointer(i.a_corner,1,t.FLOAT,!1,0,0),a(i.a_corner,0),bm(t,l,i,r.upWickBuffer,r.upWickCount,e.Xi),bm(t,l,i,r.downWickBuffer,r.downWickCount,e.$i),a(i.a_start,0),a(i.a_end,0)}function bm(e,t,n,i,r,o){if(r===0)return;let s=2*Float32Array.BYTES_PER_ELEMENT,{setDivisor:l}=t;e.uniform4f(n.u_color,o[0],o[1],o[2],1),e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(n.a_start),e.vertexAttribPointer(n.a_start,2,e.FLOAT,!1,2*s,0),l(n.a_start,1),e.enableVertexAttribArray(n.a_end),e.vertexAttribPointer(n.a_end,2,e.FLOAT,!1,2*s,s),l(n.a_end,1),t.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r)}We();be();var Co=class{constructor(){d(this,"r",null);d(this,"o",null)}ensureProgram(t){if(this.r)return this.r;let n=t.gl,i=mt(n),r=Z(t,"line-uniform",Je,Qe,["u_projection","u_color","u_resolution","u_line_width","u_interp_alpha"],["a_corner","a_start","a_end","a_real_start","a_real_end"]);return this.r={...r,cornerBuffer:i,segmentBuffer:n.createBuffer()},this.r}invalidateBuffers(t){let n=this.o;if(!n||!t.i){this.o=null;return}let i=t.i.gl;i.deleteBuffer(n.upBuffer),i.deleteBuffer(n.downBuffer),this.o=null}rebuildBuffers(t,n){if(t.Ci!=="ohlc")return;let i=t.Se,r=n.gl;this.ensureProgram(n);let o=t.ge,s=i.xCenter,l=i.halfWidth,a=i.open,u=i.close,m=i.high,f=i.low,c=i.isUp,p=0,b=0;for(let A=0;A<i.count;A++)c[A]!==0?p++:b++;let g=new Float32Array(p*3*4),h=new Float32Array(b*3*4),y=0,_=0;for(let A=0;A<i.count;A++){let T=s[A]-o,L=a[A],D=u[A],M=f[A],E=m[A],w=l[A],I=c[A]!==0?g:h,G=c[A]!==0?y:_;I[G++]=T,I[G++]=M,I[G++]=T,I[G++]=E,I[G++]=T-w,I[G++]=L,I[G++]=T,I[G++]=L,I[G++]=T,I[G++]=D,I[G++]=T+w,I[G++]=D,c[A]!==0?y=G:_=G}let C=this.o,x=C?.upBuffer??r.createBuffer(),v=C?.downBuffer??r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,x),r.bufferData(r.ARRAY_BUFFER,g,r.STATIC_DRAW),r.bindBuffer(r.ARRAY_BUFFER,v),r.bufferData(r.ARRAY_BUFFER,h,r.STATIC_DRAW),this.o={upBuffer:x,downBuffer:v,upInstanceCount:p*3,downInstanceCount:b*3}}draw(t,n,i,r){let o=this.o;if(!o||o.upInstanceCount===0&&o.downInstanceCount===0)return;let s=this.ensureProgram(i),l=i.dpr;n.useProgram(s.program),n.uniformMatrix4fv(s.u_projection,!1,r),n.uniform2f(s.u_resolution,n.canvas.width,n.canvas.height),n.uniform1f(s.u_line_width,t.t.ohlc_line_width_px*l),n.disableVertexAttribArray(s.a_real_start),n.disableVertexAttribArray(s.a_real_end),n.vertexAttrib1f(s.a_real_start,1),n.vertexAttrib1f(s.a_real_end,1),n.uniform1f(s.u_interp_alpha,1);let a=ee(i),{setDivisor:u}=a;n.bindBuffer(n.ARRAY_BUFFER,s.cornerBuffer),n.enableVertexAttribArray(s.a_corner),n.vertexAttribPointer(s.a_corner,1,n.FLOAT,!1,0,0),u(s.a_corner,0),gm(n,a,s,o.upBuffer,o.upInstanceCount,t.Xi),gm(n,a,s,o.downBuffer,o.downInstanceCount,t.$i),u(s.a_start,0),u(s.a_end,0)}destroy(t){let n=t.i?.gl;if(n){this.invalidateBuffers(t);let i=this.r;i&&(n.deleteBuffer(i.cornerBuffer),n.deleteBuffer(i.segmentBuffer))}this.r=null,this.o=null}};function gm(e,t,n,i,r,o){if(r===0)return;let s=4*Float32Array.BYTES_PER_ELEMENT,l=2*Float32Array.BYTES_PER_ELEMENT,{setDivisor:a}=t;e.uniform4f(n.u_color,o[0],o[1],o[2],1),e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(n.a_start),e.vertexAttribPointer(n.a_start,2,e.FLOAT,!1,s,0),a(n.a_start,1),e.enableVertexAttribArray(n.a_end),e.vertexAttribPointer(n.a_end,2,e.FLOAT,!1,s,l),a(n.a_end,1),t.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r)}var ri=class extends bn{constructor(){super(...arguments);d(this,"B",null);d(this,"le",[]);d(this,"a",[]);d(this,"Se",ii());d(this,"ii",{min:0,max:1});d(this,"ji",null);d(this,"te","category");d(this,"M",null);d(this,"S",null);d(this,"Oe",null);d(this,"ge",0);d(this,"Xi",[0,.8,.4]);d(this,"$i",[.8,.2,.2]);d(this,"Yi",null);d(this,"ve",-1);d(this,"Dr",-1);d(this,"X",{bodyWick:new _o,ohlc:new Co});d(this,"Li",!0);d(this,"wt",null)}tooltipCallbacks(){return{onHover:(n,i)=>xo(this,n,i),onLeave:()=>{this.ve!==-1&&(this.ve=-1,bt(this))},onPin:(n,i)=>{if(xo(this,n,i),this.ve>=0){let r=this.ve;mm(this,r),this.zo(r)}},onUnpin:()=>{this.emitUnselect()}}}async zo(n){let i=this.To(n);i&&await this.emitClickAndSelect(i)}clickTargetAt(n,i){return xo(this,n,i),this.To(this.ve)}To(n){if(n<0||n>=this.Se.count)return null;let i=this.Se.catIdx[n],r=this.Se.splitIdx[n],o=this.te==="numeric"&&this.S?[this.S[i]??null]:this.Fe.map(u=>u.labels[i]??null),s=this.le[r]??"",l=this.E.length>0&&s!==""?s.split("|"):[],a=this.T[1]||this.T.find(u=>!!u)||"";return{rowIdx:i+this.tt,columnName:a,groupByValues:o,splitByValues:l}}invalidateTheme(){super.invalidateTheme(),this.Yi=null}async uploadAndRender(n,i,r,o){if(this.i=n,r!==0)return;let s=am({columns:i,numRows:o,columnSlots:this.T,groupBy:this.p,splitBy:this.E,groupByTypes:this.st,dateModifiers:this.At,bandInnerFrac:this.t.band_inner_frac,barInnerPad:this.t.bar_inner_pad,scratchCandles:this.Se});this.t.domain_mode==="expand"?this.ji=ni(this.ji,s.yDomain):this.ji=null,this.Fe=s.rowPaths,this.j=s.numCategories,this.tt=s.rowOffset,this.le=s.splitPrefixes,this.a=s.series,this.Se=s.candles,this.ii=s.yDomain,this.te=s.axisMode.mode,this.M=s.numericCategoryDomain,this.S=s.categoryPositions,this.ge=s.numericCategoryDomain?.min??0,this.wt=null,Qs(this),cm(this),dm(this,n),await this.requestRender(n)}Nt(n){this.i=n,pm(this,n)}resetExpandedDomain(){this.ji=null}destroyInternal(){if(this.i){let n=this.i.gl;this.Y&&n.deleteBuffer(this.Y),this.X.bodyWick.destroy(this),this.X.ohlc.destroy(this)}this.r=null,this.B=null,this.Y=null,this.Se=ii(),this.a=[],this.Fe=[],this.j=0,this.Yi=null}};var _m={scatter:async()=>Ar,line:async()=>Lr,density:async()=>Tr,treemap:async()=>Yr,sunburst:async()=>Zr,heatmap:async()=>yo,"y-bar":async()=>pt,"y-line":async()=>pt,"y-scatter":async()=>pt,"y-area":async()=>pt,"x-bar":async()=>bo,candlestick:async()=>ri,ohlc:async()=>ri,"map-scatter":async()=>(await Promise.resolve().then(()=>(Mo(),To))).MapScatterChart,"map-line":async()=>(await Promise.resolve().then(()=>(Mo(),To))).MapLineChart,"map-density":async()=>(await Promise.resolve().then(()=>(Mo(),To))).MapDensityChart};async function Cm(e,t,n){let i=new Map;await e.with_typed_arrays(n??{},async(r,o,s,l)=>{for(let u=0;u<r.length;u++){let m=r[u],f=o[u],c=s[u]??void 0,p=l[u];p!==null?i.set(m,{type:"string",indices:f,dictionary:p,valid:c}):f instanceof Float32Array?i.set(m,{type:"float32",values:f,valid:c}):f instanceof Int32Array?i.set(m,{type:"int32",values:f,valid:c}):f instanceof Float64Array?i.set(m,{type:"float64",values:f,valid:c}):i.set(m,{type:"float32",values:new Float32Array(f),valid:c})}let a=0;if(i.size>0){a=1/0;for(let u of i.values()){let m=u.indices?.length??u.values?.length??0;m<a&&(a=m)}}await t(i,a)})}Ui();var vm=new Map;async function Am(e){let t=[e.family,e.src,e.weight??"",e.style??""].join("|"),n=vm.get(t);if(n){await n;return}n=(async()=>{try{let i={};e.style&&(i.style=e.style),e.weight&&(i.weight=e.weight),e.stretch&&(i.stretch=e.stretch);let r=new FontFace(e.family,e.src,i);await r.load(),self.fonts.add(r)}catch(i){console.warn(`Failed to load font ${e.family}:`,i)}})(),vm.set(t,n),await n}function wo(e,t){switch(t.kind){case"setViewByName":e.setViewByName(t.name);break;case"setColumnsConfig":e.chartImpl.setColumnsConfig?.(t.cfg);break;case"setPluginConfig":e.setPluginConfig(t.cfg,t.tileSource),e.redraw();break;case"setBufferMaxCapacity":e.glManager.L.maxCapacity=t.n;break;case"loadAndRender":e.loadAndRender(t);break;case"redraw":e.redraw();break;case"deselect":e.chartImpl.deselect?.();break;case"resize":e.resize(t.cssWidth,t.cssHeight,t.dpr),e.redrawAck(t.msgId);break;case"clear":e.clear();break;case"invalidateTheme":e.chartImpl.setTheme?.(t.themeVars),e.chartImpl.invalidateTheme?.(),e.resize(e.cssWidth,e.cssHeight,e.dpr);break;case"restoreZoom":e.restoreZoom(t.state);break;case"resetAllZooms":e.resetAllZooms(),e.redraw(),e.post({kind:"zoomChanged",isDefault:e.allZoomsDefault()});break;case"resetExpandedDomain":e.resetExpandedDomain();break;case"interaction":e.onInteraction(t.event);break;case"saveZoom":e.post({kind:"saveZoomReply",requestId:t.requestId,state:e.saveZoom()});break;case"hitTest":{let n=t.requestId,i=e.chartImpl.resolveHit?.(t.mx,t.my);Promise.resolve(i??null).then(r=>{e.post({kind:"hitTestReply",requestId:n,hit:r})}).catch(r=>{e.post({kind:"hitTestReply",requestId:n,hit:null,error:String(r)})});break}case"destroy":e.destroy();break;case"init":break;case"snapshotPng":{let n=t.requestId;e.snapshotPng().then(i=>{e.post({kind:"snapshotPngReply",requestId:n,blob:i})}).catch(i=>{e.post({kind:"snapshotPngReply",requestId:n,error:String(i)})});break}}}var oi=new Map,il=new Set;function rl(e,t,n){let i={sessionId:e,msg:t};n&&n.length>0?self.postMessage(i,n):self.postMessage(i)}function jd(e){return{postMessage:(t,n)=>rl(e,t,n),addEventListener:()=>{},removeEventListener:()=>{},start:()=>{},close:()=>{},dispatchEvent:()=>!1,onmessage:null,onmessageerror:null}}function Lm(e){self.addEventListener("message",function(t){let n=t.data,{sessionId:i,msg:r}=n;if(r.kind==="init"){if(oi.has(i)){rl(i,{kind:"error",message:`sessionId ${i} already initialized`});return}e(r,jd(i)).then(s=>{if(il.delete(i)){wo(s,{kind:"destroy"});return}oi.set(i,s)}).catch(s=>{il.delete(i),rl(i,{kind:"error",message:String(s)})});return}if(r.kind==="destroy"){let s=oi.get(i);s?(wo(s,r),oi.delete(i)):il.add(i);return}let o=oi.get(i);o&&wo(o,r)})}Mn();es();var Ro=class extends Error{constructor(){super("StaleGenerationError")}};async function Zd(e){let t=_m[e];if(!t)throw new Error(`Unknown chart tag: ${e}`);return await t()}var ol=null;function qd(e){return ol||(ol=new Pi(4,{precompile:e})),ol}var sl=class{constructor(t,n,i,r,o,s){d(this,"chartImpl");d(this,"glManager");d(this,"zoomController",null);d(this,"gridlines");d(this,"chrome");d(this,"cssWidth");d(this,"cssHeight");d(this,"dpr");d(this,"Zi",null);d(this,"Io",null);d(this,"Ln",null);d(this,"Pr",0);d(this,"Er",!1);d(this,"client");d(this,"view");d(this,"table");d(this,"controlPort");d(this,"Br",0);d(this,"Tn",null);d(this,"Gr",0);d(this,"kr",0);if(this.client=n,this.view=i,this.table=r,this.controlPort=o,this.chartImpl=new s,t.tileSource&&tt.register(t.tileSource),t.renderMode==="blit"&&!t.glCanvas&&!0)this.glManager=new Ln(qd(t.precompileShaders??!1).acquire());else{let m=t.glCanvas??new OffscreenCanvas(Math.max(1,Math.round(t.cssWidth*t.dpr)),Math.max(1,Math.round(t.cssHeight*t.dpr)));this.glManager=new Ln(m,{precompile:t.precompileShaders??!1})}let a=Math.max(1,Math.round(t.cssWidth*t.dpr)),u=Math.max(1,Math.round(t.cssHeight*t.dpr));this.gridlines=t.gridlinesCanvas??new OffscreenCanvas(a,u),this.chrome=t.chromeCanvas??new OffscreenCanvas(a,u),t.renderMode==="blit"&&(this.glManager.setFrameCallback(m=>{this.Pr+=1;let f=this.Do(m);this.post({kind:"frameBitmap",bitmap:f},[f])}),this.chartImpl.setOverlayPresenter?.(()=>this.Zo())),this.cssWidth=t.cssWidth,this.cssHeight=t.cssHeight,this.dpr=t.dpr,this.chartImpl.setGridlineCanvas?.(this.gridlines),this.chartImpl.setChromeCanvas?.(this.chrome),this.chartImpl.setTheme?.(t.themeVars),t.defaultChartType&&this.chartImpl.setDefaultChartType?.(t.defaultChartType),this.chartImpl.setFacetConfig?.(t.facetConfig),this.chartImpl.setPluginConfig?.(t.pluginConfig),t.columnsConfig&&this.chartImpl.setColumnsConfig?.(t.columnsConfig),this.chartImpl.setZoomController&&(this.zoomController=new Vt,this.chartImpl.setZoomController(this.zoomController)),this.chartImpl.setView?.(i),this.glManager.L.maxCapacity=t.bufferMaxCapacity,this.glManager.resize(t.cssWidth,t.cssHeight,t.dpr),this.chartImpl.attachTooltip?.(new ki(m=>this.post(m)))}setViewByName(t){this.view=this.client.__unsafe_open_view(t),this.chartImpl.setView?.(this.view)}setPluginConfig(t,n){n&&tt.register(n),this.chartImpl.setPluginConfig?.(t)}async loadAndRender(t){let n=++this.Br,i;try{let[r,o,s,l]=await Promise.all([this.view.num_rows(),this.view.schema(),this.view.expression_schema(),this.table?.schema()??Promise.resolve({})]);if(this.Br!==n)return;this.chartImpl.setViewPivots?.(t.viewerConfig.group_by,t.viewerConfig.split_by),this.chartImpl.setColumnTypes?.(o),this.chartImpl.setGroupByTypes?.({...l,...s}),this.chartImpl.setColumnSlots?.(t.viewerConfig.columns);let a=Object.keys(o).length||1,u=Math.floor(this.glManager.L.maxCapacity/a),m=Math.min(r,u);this.glManager.ensureBufferCapacity(m);try{await Cm(this.view,async(f,c)=>{if(this.Br!==n)throw new Ro;await this.chartImpl.uploadAndRender(this.glManager,f,0,Math.min(m,c)),this.chartImpl.refreshInteraction?.()},{end_row:m,float32:t.options.float32})}catch(f){if(!(f instanceof Ro))throw f}}catch(r){(r+"").indexOf("View not found")===-1&&(console.error("loadAndRender failed",r),i=String(r))}finally{this.post({kind:"loadAndRenderAck",msgId:t.msgId,error:i})}}redraw(){this.chartImpl.requestRender(this.glManager)}redrawAck(t){this.chartImpl.requestRender(this.glManager).catch(()=>{}).finally(()=>this.post({kind:"resizeAck",msgId:t}))}resize(t,n,i){this.cssWidth=t,this.cssHeight=n,this.dpr=i,this.glManager.requestResize(t,n,i),this.chartImpl.requestRender(this.glManager)}clear(){Vl(this.glManager,()=>{this.glManager.clear(),this.gridlines.getContext("2d")?.clearRect(0,0,this.gridlines.width,this.gridlines.height)})}saveZoom(){return this.zoomController?.serialize()}restoreZoom(t){t&&this.zoomController?.restore(t)}allZoomsDefault(){if(this.zoomController&&!this.zoomController.isDefault())return!1;let t=this.chartImpl?.Dn;if(t){for(let n of t)if(n&&!n.isDefault())return!1}return!0}resetAllZooms(){this.zoomController?.reset();let t=this.chartImpl?.Dn;if(t)for(let n of t)n?.reset();this.resetExpandedDomain()}resetExpandedDomain(){this.chartImpl.resetExpandedDomain?.()}Po(t,n){let i=this.chartImpl,r=i?.g;if(r){for(let l=0;l<r.cells.length;l++){let a=r.cells[l],u=a.layout.e;if(t>=u.x&&t<=u.x+u.width&&n>=u.y&&n<=u.y+u.height){let m=i.getZoomControllerForFacet?.(l)??this.zoomController;return m?{controller:m,layout:a.layout}:null}}return null}if(!this.zoomController)return null;let o=i?.f;if(!o)return null;let s=o.e;return t<s.x||t>s.x+s.width||n<s.y||n>s.y+s.height?null:{controller:this.zoomController,layout:o}}qo(t){let n=this.chartImpl,i=n?.I,r=n?.t;return!i||!r?!1:i.handleEvent(t,{cfg:r,cssWidth:this.cssWidth,cssHeight:this.cssHeight,legendRects:n.Cn??[],repaint:o=>{!o&&typeof n.repaintChrome=="function"?n.repaintChrome():this.chartImpl.requestRender(this.glManager)},postDelta:o=>this.post({kind:"pluginConfigDelta",fields:o}),setCursor:o=>n.vi?.setCursor?.(o),dispatchLeave:()=>this.v()?.dispatchLeave()})}onInteraction(t){try{this.Ko(t)}catch(n){this.Tn=null,this.chartImpl?.I?.cancelGesture?.(),console.error("interaction dispatch failed",n)}}Ko(t){if(!(!(this.Tn!==null&&(t.type==="pointermove"||t.type==="pointerup"))&&this.qo(t)))switch(t.type){case"wheel":{let i=this.Po(t.mx,t.my);if(!i)return;fl(i,t.mx,t.my,t.deltaY),this.chartImpl.requestRender(this.glManager),this.post({kind:"zoomChanged",isDefault:this.allZoomsDefault()});break}case"pointerdown":{let i=this.Po(t.mx,t.my);if(!i)return;this.Tn=i,this.Gr=t.mx,this.kr=t.my;break}case"pointermove":{if(this.Tn){let i=t.mx-this.Gr,r=t.my-this.kr;this.Gr=t.mx,this.kr=t.my,cl(this.Tn,i,r),this.chartImpl.requestRender(this.glManager),this.post({kind:"zoomChanged",isDefault:this.allZoomsDefault()})}else this.v()?.dispatchHover(t.mx,t.my);break}case"pointerup":{this.Tn=null;break}case"pointerleave":{this.v()?.dispatchLeave();break}case"click":{this.v()?.dispatchClick(t.mx,t.my);break}case"dblclick":{this.v()?.dispatchDblClick(t.mx,t.my);break}}}v(){return this.chartImpl?.v??null}Do(t){let n=t.width,i=t.height;this.Zi||(this.Zi=new OffscreenCanvas(n,i),this.Io=this.Zi.getContext("2d"));let r=this.Zi,o=this.Io;return o?(r.width!==n||r.height!==i?(r.width=n,r.height=i):o.clearRect(0,0,n,i),this.gridlines.width===n&&this.gridlines.height===i&&o.drawImage(this.gridlines,0,0),o.drawImage(t,0,0),this.Ln!==t&&(this.Ln?.close(),this.Ln=t),this.chrome.width===n&&this.chrome.height===i&&o.drawImage(this.chrome,0,0),r.transferToImageBitmap()):t}Zo(){if(this.Er)return;this.Er=!0;let t=this.Pr;queueMicrotask(()=>{this.Er=!1;let n=this.Ln;if(this.Pr!==t||!n)return;let i=Math.max(1,Math.round(this.cssWidth*this.dpr)),r=Math.max(1,Math.round(this.cssHeight*this.dpr));if(n.width!==i||n.height!==r)return;let o=this.Do(n);o!==n&&this.post({kind:"frameBitmap",bitmap:o},[o])})}async snapshotPng(){this.glManager.beginFrame(),this.chartImpl.renderFrameSync(this.glManager);let t=this.glManager.gl,n=t.canvas,i=n.width,r=n.height,o=new Uint8ClampedArray(i*r*4);t.readPixels(0,0,i,r,t.RGBA,t.UNSIGNED_BYTE,o);let s=new OffscreenCanvas(i,r),l=s.getContext("2d");if(!l)throw new Error("snapshotPng: 2D context unavailable");let u=this.chartImpl.A?.()?.backgroundColor??"transparent";u!=="transparent"&&(l.fillStyle=u,l.fillRect(0,0,i,r)),l.drawImage(this.gridlines,0,0);let m=new OffscreenCanvas(i,r),f=m.getContext("2d");if(!f)throw new Error("snapshotPng: 2D context unavailable for GL blit");return f.putImageData(new ImageData(o,i,r),0,0),l.save(),l.scale(1,-1),l.drawImage(m,0,-r),l.restore(),l.drawImage(this.chrome,0,0),await s.convertToBlob({type:"image/png"})}destroy(){zl(this.glManager),this.Ln?.close(),this.Ln=null,this.chartImpl.destroy(),this.glManager.destroy()}post(t,n){n&&n.length>0?this.controlPort.postMessage(t,n):this.controlPort.postMessage(t)}};async function Kd(e,t){let n=await import(e.clientWorkerURL.toString());await n.initSync({module:e.clientWasm}),gl(n),e.fontFaces?.length&&await Promise.all(e.fontFaces.map(Am));let i=e.proxyPort,r=new n.Client(async u=>{let m=u.slice().buffer;i.postMessage(m,[m])},async()=>i.close());i.addEventListener("message",u=>{r.handle_response(new Uint8Array(u.data))}),i.start();let o=r.__unsafe_open_view(e.viewName),s=e.tableName?await r.open_table(e.tableName):null,l=await Zd(e.chartTag),a=new sl(e,r,o,s,t,l);return a.post({kind:"ready"}),a}Lm(Kd);export{sl as WorkerRenderer};\n';
var N4 = null;
async function ot3() {
  if (N4) return N4;
  let r3 = new Blob([Ie3], {
    type: "application/javascript"
  });
  return N4 = URL.createObjectURL(r3), N4;
}
var Pe3 = ot3;
var I2 = null;
var O4 = /* @__PURE__ */ new Map();
var st4 = 0;
async function at4() {
  return I2 || (I2 = (async () => {
    let r3 = await Pe3(), e2 = new Worker(r3, { type: "module", name: "viewer-charts" });
    e2.addEventListener("message", (i7) => {
      let n = i7.data;
      O4.get(n.sessionId)?.(n.msg);
    });
    let t = false;
    return e2.addEventListener("error", (i7) => {
      if (t)
        return;
      t = true, I2 = null;
      let l2 = `perspective-viewer-charts renderer worker error: ${i7.message || `failed to load ${r3}`}`;
      console.error(l2, i7.error ?? "");
      let o2 = { kind: "error", message: l2 };
      for (let a of O4.values())
        a(o2);
    }), e2;
  })(), I2);
}
var z4 = class {
  _handle = null;
  /**
   * Set by {@link destroy}. Requests allocated after teardown settle
   * immediately in `_allocPending` — `_post` is already a no-op once
   * `_handle` is null, so a late request would otherwise never
   * receive its reply and pend forever.
   */
  _destroyed = false;
  _proxyChannel = null;
  _proxySession = null;
  _client;
  _view;
  /** The name of the view the worker currently holds, from `init` or `setViewByName`. */
  _postedViewName = null;
  _tableName;
  /** Source panel `slot`, tagged onto dispatched interaction events so the
   * host can route them (master/detail, global filter) to the right panel. */
  _panel;
  _clientWorkerURL;
  _clientWasm;
  _chartTag;
  _maxCells;
  _precompileShaders;
  _ready;
  _resolveReady;
  _rejectReady;
  /**
   * Pending request/reply promises across all worker round-trips —
   * `saveZoom`, `uploadChunk` ACKs, and `snapshotPng`. Each entry
   * carries its `kind` so `destroy()` can apply per-kind teardown
   * semantics (uploadChunk resolves silently, the rest reject with
   * a teardown error).
   *
   * Keyed by a single monotonic counter; the worker's reply messages
   * carry that id back verbatim. One counter for all kinds is safe
   * because the host's switch already keys on `msg.kind` before
   * resolving.
   */
  _pending = /* @__PURE__ */ new Map();
  _pendingCounter = 0;
  _onZoomChanged = null;
  _onPluginConfigDelta = null;
  /**
   * Cached zoom-default flag pushed by the renderer after each zoom
   * mutation. Surfaced sync via `allZoomsDefault()`; updates between
   * calls are best-effort.
   */
  _allZoomsDefault = true;
  _hostGlCanvas = null;
  /**
   * Blit-mode only: the visible `.webgl-canvas`'s 2D context. The
   * worker emits each completed GL frame as a `FrameBitmapMsg`; on
   * receipt we `drawImage` the bitmap into this context and `close()`
   * it to release the GPU surface. Null in direct mode (the visible
   * canvas's drawing buffer is the worker's transferred GL canvas).
   */
  _displayCtx = null;
  /**
   * Present-hold state for the staged-present presize protocol
   * ({@link presize}). While holding, inbound `frameBitmap`s are
   * STAGED (latest wins) instead of blitted, so the on-screen frame
   * — old dimensions in the old, unchanged box — stays put until the
   * host invokes the present closure `presize` resolved to, in the
   * same task as its layout commit. Entered only by `presize`;
   * exited by the present closure, by `presize`'s rejection path, or
   * by `destroy` — every settle path releases the hold or hands the
   * caller the release.
   */
  /**
   * The last `(cssWidth, cssHeight, dpr)` posted to the worker — at init
   * or any resize — i.e. the dimensions the worker has already rendered
   * (or has an in-flight render for). {@link resize} short-circuits when
   * its measurement matches (±0.5px, the presize protocol's own
   * threshold): reactive resizes fan in from several host paths per
   * layout transition (the post-commit fan-out, activation nudges, the
   * fresh-restore tail), and every worker resize is an unconditional
   * full re-render.
   */
  _lastPostedSize = null;
  _holdPresent = false;
  _stagedFrame = null;
  /**
   * Host-side sink for tooltip + cursor side-effects. The chart
   * inside the renderer calls into a `MessageHostSink` that posts
   * `pinTooltip` / `dismissTooltip` / `setCursor` over the control
   * channel; this sink applies them to the DOM. Initialized lazily
   * on first signal so we don't pay for the parent-style lookup
   * unless a user interacts.
   */
  _hostSink = null;
  /** `plugin_config.tooltip_commands`, applied to the host sink. */
  _tooltipCommands = true;
  /**
   * Last `insertConfig` accepted by a `userSelect { selected: true }`
   * message. Used to populate `removeConfigs` on the next
   * `selected: false` (unpin / drill-up / view-change) — mirrors
   * datagrid's `model._last_insert_configs` so coordinated-filter
   * consumers can roll back the previous select when a new one
   * supplants it.
   */
  _lastInsertConfig = void 0;
  constructor(e2) {
    this._client = e2.client, this._view = e2.view, this._tableName = e2.tableName, this._panel = e2.panel, this._clientWorkerURL = e2.clientWorkerURL, this._clientWasm = e2.clientWasm, this._chartTag = e2.chartTag, this._maxCells = e2.maxCells, this._precompileShaders = e2.precompileShaders ?? false, this._onZoomChanged = e2.onZoomChanged ?? null, this._onPluginConfigDelta = e2.onPluginConfigDelta ?? null, this._ready = new Promise((t, i7) => {
      this._resolveReady = t, this._rejectReady = i7;
    });
  }
  async init(e2) {
    this._hostGlCanvas = e2.gl;
    let t = new MessageChannel();
    this._proxyChannel = t, this._proxySession = this._client.new_proxy_session(
      (u) => {
        let f2 = u.slice().buffer;
        t.port1.postMessage(f2, [f2]);
      }
    ), t.port1.addEventListener("message", (u) => {
      this._proxySession.handle_request(new Uint8Array(u.data));
    }), t.port1.start();
    let i7, n, l2;
    e2.renderBlitMode === "blit" ? this._displayCtx = e2.gl.getContext("2d") : (i7 = e2.gl.transferControlToOffscreen(), n = e2.gridlines.transferControlToOffscreen(), l2 = e2.chrome.transferControlToOffscreen());
    let o2 = e2.gl.getBoundingClientRect(), a = window.devicePixelRatio || 1, s = S3(e2.gl), h3 = Te4(), c2 = {
      kind: "init",
      renderMode: e2.renderBlitMode,
      glCanvas: i7,
      gridlinesCanvas: n,
      chromeCanvas: l2,
      proxyPort: t.port2,
      clientWorkerURL: this._clientWorkerURL,
      clientWasm: this._clientWasm,
      chartTag: this._chartTag,
      viewName: this._view.__unsafe_get_name(),
      tableName: this._tableName,
      facetConfig: e2.facetConfig,
      pluginConfig: e2.pluginConfig,
      columnsConfig: e2.columnsConfig,
      defaultChartType: e2.defaultChartType,
      tileSource: g.specFor(
        e2.pluginConfig.map_tile_provider
      ),
      themeVars: s,
      fontFaces: h3,
      cssWidth: o2.width,
      cssHeight: o2.height,
      dpr: a,
      bufferMaxCapacity: 0,
      precompileShaders: this._precompileShaders
    };
    this._postedViewName = c2.viewName, this._lastPostedSize = {
      cssWidth: o2.width,
      cssHeight: o2.height,
      dpr: a
    }, this._handle = await this._createHandle(), this._handle.addMessageListener(
      (u) => this._handleRendererMsg(u)
    );
    let d3 = [t.port2];
    l2 && d3.unshift(l2), n && d3.unshift(n), i7 && d3.unshift(i7), this._handle.post(c2, d3), await this._ready;
  }
  /**
   * Opens a session on the module-shared renderer `Worker`.
   */
  async _createHandle() {
    let e2 = await at4(), t = ++st4;
    return {
      post: (i7, n) => e2.postMessage({ sessionId: t, msg: i7 }, n),
      addMessageListener: (i7) => {
        O4.set(t, i7);
      },
      terminate: () => {
        O4.delete(t);
      }
    };
  }
  setView(e2) {
    this._view = e2;
    let t = e2.__unsafe_get_name();
    t !== this._postedViewName && (this._postedViewName = t, this._post({ kind: "setViewByName", name: t }));
  }
  setColumnsConfig(e2) {
    this._post({ kind: "setColumnsConfig", cfg: e2 });
  }
  setPluginConfig(e2) {
    this._tooltipCommands = e2.tooltip_commands !== false, this._hostSink && (this._hostSink.commandsEnabled = this._tooltipCommands, this._hostSink.refreshCommands()), this._post({
      kind: "setPluginConfig",
      cfg: e2,
      tileSource: g.specFor(e2.map_tile_provider)
    });
  }
  setBufferMaxCapacity(e2) {
    this._post({ kind: "setBufferMaxCapacity", n: e2 });
  }
  /**
   * Trigger a worker-side data fetch + render cycle. The worker
   * resolves all schema / row-count metadata against its own `View`
   * and `Table`, runs `view.with_typed_arrays`, and pipes the
   * resulting `ColumnDataMap` directly into `chartImpl.uploadAndRender`
   * — no host-side `Client`/`Table`/`View` await, no `postMessage` of
   * column buffers.
   *
   * The returned promise resolves when the worker replies with
   * `loadAndRenderAck`. Per the worker's "resolve on stale"
   * contract, a mid-flight cancellation (a newer `loadAndRender`
   * superseding this one) still acks — the host's awaiter just
   * resolves quietly. Calls issued after `destroy()` resolve
   * immediately (see `_allocPending`).
   */
  loadAndRender(e2) {
    let { id: t, promise: i7 } = this._allocPending("loadAndRender"), n = {
      kind: "loadAndRender",
      msgId: t,
      viewerConfig: e2.viewerConfig,
      options: { float32: e2.options?.float32 ?? true }
    };
    return this._post(n), i7;
  }
  redraw() {
    this._post({ kind: "redraw" });
  }
  /**
   * Silently clear the worker chart's selection state (pinned tooltip) —
   * no selection events are emitted; the worker echoes `dismissTooltip`
   * to drop the host-side pinned artifact. See `DeselectMsg`.
   */
  deselect() {
    this._post({ kind: "deselect" });
  }
  /**
   * Resize the chart to the GL canvas's CURRENT CSS box and resolve
   * once the resized frame has PRESENTED (the worker's `resizeAck`) —
   * not at message-post, which would let callers proceed while the
   * old-dimensions bitmap is still on screen. Reactive geometry
   * changes only; anticipated ones go through {@link presize}.
   *
   * A measurement matching {@link _lastPostedSize} resolves immediately
   * WITHOUT a worker round trip: the worker has already rendered (or is
   * presenting) that exact frame, and re-posting would be a full
   * re-render of an identical bitmap.
   */
  resize() {
    if (!this._hostGlCanvas)
      return Promise.resolve();
    let e2 = this._hostGlCanvas.getBoundingClientRect(), t = window.devicePixelRatio || 1, i7 = this._lastPostedSize;
    return i7 && Math.abs(i7.cssWidth - e2.width) <= 0.5 && Math.abs(i7.cssHeight - e2.height) <= 0.5 && i7.dpr === t ? Promise.resolve() : this._postResize(e2.width, e2.height);
  }
  /**
   * Staged-present variant of {@link resize}: render at the given
   * TARGET canvas CSS box (no measurement — the caller supplies the
   * box the pending layout commit will produce), HOLDING the
   * resulting frame (and any others that arrive meanwhile) offscreen
   * instead of blitting, so nothing on screen changes. Resolves,
   * once the resized frame is staged, to a present closure: calling
   * it blits the latest staged frame and exits the hold — the host
   * runs it in the same task as its layout commit so geometry and
   * pixels land in one paint. On rejection (teardown) the hold is
   * released here, so every settle path either frees the display or
   * hands the caller the release.
   */
  presize(e2, t) {
    if (!this._hostGlCanvas)
      return Promise.resolve();
    let i7 = window.devicePixelRatio || 1, n = this._lastPostedSize;
    return n && Math.abs(n.cssWidth - e2) <= 0.5 && Math.abs(n.cssHeight - t) <= 0.5 && n.dpr === i7 ? Promise.resolve() : (this._holdPresent = true, this._postResize(e2, t).then(
      () => () => this._presentStaged(),
      (l2) => {
        throw this._presentStaged(), l2;
      }
    ));
  }
  _postResize(e2, t) {
    let i7 = window.devicePixelRatio || 1, { id: n, promise: l2 } = this._allocPending("resize");
    return this._lastPostedSize = { cssWidth: e2, cssHeight: t, dpr: i7 }, this._post({
      kind: "resize",
      msgId: n,
      cssWidth: e2,
      cssHeight: t,
      dpr: i7
    }), l2;
  }
  _presentStaged() {
    this._holdPresent = false;
    let e2 = this._stagedFrame;
    this._stagedFrame = null, e2 && this._drawFrameBitmap(e2);
  }
  clear() {
    this._post({ kind: "clear" });
  }
  invalidateTheme() {
    if (!this._hostGlCanvas)
      return;
    let e2 = S3(this._hostGlCanvas);
    this._post({ kind: "invalidateTheme", themeVars: e2 });
  }
  async saveZoom() {
    let { id: e2 } = this._allocPending("saveZoom");
    this._post({ kind: "saveZoom", requestId: e2 });
  }
  /**
   * Allocate a pending request slot of the given `kind`. Returns the
   * id (encoded into the outgoing `ControlMsg`) and a promise that
   * resolves / rejects when the matching reply arrives or
   * `destroy()` drains the table. Requests issued *after* `destroy()`
   * settle immediately with the same per-kind semantics as the drain.
   */
  _allocPending(e2) {
    if (this._destroyed) {
      if (e2 === "loadAndRender")
        return {
          id: -1,
          promise: Promise.resolve(void 0)
        };
      let n = Promise.reject(
        new Error("RendererTransport destroyed")
      );
      return n.catch(() => {
      }), { id: -1, promise: n };
    }
    let t = ++this._pendingCounter, i7 = new Promise((n, l2) => {
      this._pending.set(t, { kind: e2, resolve: n, reject: l2 });
    });
    return { id: t, promise: i7 };
  }
  restoreZoom(e2) {
    this._post({ kind: "restoreZoom", state: e2 });
  }
  allZoomsDefault() {
    return this._allZoomsDefault;
  }
  resetAllZooms() {
    this._post({ kind: "resetAllZooms" });
  }
  resetExpandedDomain() {
    this._post({ kind: "resetExpandedDomain" });
  }
  /**
   * Request a PNG snapshot of the current frame. The worker flushes a
   * synchronous render across the GL + gridlines + chrome layers,
   * composites them into a single `OffscreenCanvas`, fills the theme
   * background, and replies with the `convertToBlob` result.
   */
  snapshotPng() {
    let { id: e2, promise: t } = this._allocPending("snapshotPng");
    return this._post({ kind: "snapshotPng", requestId: e2 }), t;
  }
  /**
   * The `{ frame, ref }` of the mark at canvas-relative `(mx, my)`, or
   * `null` over nothing.
   */
  hitTest(e2, t) {
    let { id: i7, promise: n } = this._allocPending("hitTest");
    return this._post({ kind: "hitTest", requestId: i7, mx: e2, my: t }), n;
  }
  forwardInteraction(e2) {
    this._post({ kind: "interaction", event: e2 });
  }
  destroy() {
    this._destroyed = true, this._post({ kind: "destroy" }), this._proxySession && this._proxySession.close().catch(() => {
    }), this._proxyChannel && (this._proxyChannel.port1.close(), this._proxyChannel = null), this._handle && (this._handle.terminate(), this._handle = null), this._hostSink?.dismiss(), this._hostSink = null, this._hostGlCanvas = null, this._displayCtx = null, this._holdPresent = false, this._stagedFrame?.close(), this._stagedFrame = null;
    let e2 = new Error("RendererTransport destroyed");
    for (let t of this._pending.values())
      t.kind === "loadAndRender" ? t.resolve(void 0) : t.reject(e2);
    this._pending.clear();
  }
  _post(e2) {
    this._postRaw(e2, []);
  }
  _postRaw(e2, t) {
    this._handle && this._handle.post(e2, t);
  }
  _handleRendererMsg(e2) {
    switch (e2.kind) {
      case "ready":
        this._resolveReady();
        break;
      case "zoomChanged":
        this._allZoomsDefault = e2.isDefault, this._onZoomChanged?.(e2.isDefault);
        break;
      case "saveZoomReply":
        this._resolvePending(e2.requestId, "saveZoom", e2.state);
        break;
      case "pinTooltip":
        this._ensureHostSink()?.pin(
          e2.grid,
          e2.pos,
          e2.bounds,
          e2.style,
          e2.hit
        );
        break;
      case "dismissTooltip":
        this._hostSink?.dismiss();
        break;
      case "setCursor":
        this._ensureHostSink()?.setCursor(e2.cursor);
        break;
      case "pluginConfigDelta":
        this._onPluginConfigDelta?.(e2.fields);
        break;
      case "userClick":
        this._dispatchOnViewer(
          new CustomEvent(
            "perspective-click",
            {
              bubbles: true,
              composed: true,
              // Tag with the source panel so a multi-panel host
              // can attribute the click to the right panel.
              detail: { ...e2.detail, panel: this._panel }
            }
          )
        );
        break;
      case "userSelect": {
        let t = this._lastInsertConfig ? [this._lastInsertConfig] : [], i7 = e2.selected ? [e2.insertConfig] : [];
        this._lastInsertConfig = e2.selected ? e2.insertConfig : void 0;
        let n = new i6(
          e2.selected,
          e2.row,
          e2.column_names,
          // `Partial<ViewConfig>` (what the chart emits) is
          // structurally a `ViewConfigUpdate` for the
          // `filter`-only patches we ship; the only
          // incompatible field (`group_by_depth: number |
          // null`) is never set by our emitters.
          t,
          i7
        );
        n.panel = this._panel, this._dispatchOnViewer(
          new CustomEvent(
            "perspective-global-filter",
            {
              bubbles: true,
              composed: true,
              detail: n
            }
          )
        );
        break;
      }
      case "frameBitmap":
        this._holdPresent ? (this._stagedFrame?.close(), this._stagedFrame = e2.bitmap) : this._drawFrameBitmap(e2.bitmap);
        break;
      case "error":
        this._rejectReady(new Error(e2.message));
        break;
      case "loadAndRenderAck":
        e2.error !== void 0 ? this._rejectPending(
          e2.msgId,
          "loadAndRender",
          new Error(e2.error)
        ) : this._resolvePending(e2.msgId, "loadAndRender", void 0);
        break;
      case "resizeAck":
        this._resolvePending(e2.msgId, "resize", void 0);
        break;
      case "hitTestReply":
        e2.error !== void 0 ? this._rejectPending(
          e2.requestId,
          "hitTest",
          new Error(e2.error)
        ) : this._resolvePending(e2.requestId, "hitTest", e2.hit);
        break;
      case "snapshotPngReply":
        e2.error !== void 0 ? this._rejectPending(
          e2.requestId,
          "snapshotPng",
          new Error(e2.error)
        ) : this._resolvePending(
          e2.requestId,
          "snapshotPng",
          e2.blob
        );
        break;
    }
  }
  /**
   * Look up a pending request by id, verify the recorded kind
   * matches the inbound reply, resolve, and remove. Mismatches are
   * silently dropped — they would only fire if the worker echoed
   * the wrong kind for a given id, which would itself be a bug
   * worth catching at the worker side.
   */
  _resolvePending(e2, t, i7) {
    let n = this._pending.get(e2);
    !n || n.kind !== t || (this._pending.delete(e2), n.resolve(i7));
  }
  _rejectPending(e2, t, i7) {
    let n = this._pending.get(e2);
    !n || n.kind !== t || (this._pending.delete(e2), n.reject(i7));
  }
  /**
   * Blit-mode handler: draw a renderer-emitted frame into the
   * visible 2D-context display canvas, then close the bitmap so its
   * GPU-backed surface is released. Resizes the visible canvas's
   * drawing buffer to the bitmap dimensions on first frame and
   * after any worker-side resize — the host doesn't directly
   * control GL canvas size in blit mode, so we follow whatever the
   * renderer emits.
   */
  _drawFrameBitmap(e2) {
    if (this._displayCtx && this._hostGlCanvas) {
      let t = e2.width, i7 = e2.height;
      this._hostGlCanvas.width !== t && (this._hostGlCanvas.width = t), this._hostGlCanvas.height !== i7 && (this._hostGlCanvas.height = i7), this._displayCtx.globalCompositeOperation = "copy", this._displayCtx.drawImage(e2, 0, 0);
    }
    e2.close();
  }
  /**
   * Dispatch a `CustomEvent` on the `<perspective-viewer>` ancestor
   * of this transport's GL canvas. Walks the parent chain so the
   * event bubbles from the viewer (matching where datagrid
   * dispatches its `perspective-click` / `perspective-global-filter`
   * events). No-op when the canvas is detached or no viewer ancestor
   * exists (test harnesses, snapshot mode).
   */
  _dispatchOnViewer(e2) {
    if (!this._hostGlCanvas)
      return;
    let t = this._hostGlCanvas;
    for (; t; ) {
      if (t instanceof HTMLElement && t.tagName === "PERSPECTIVE-VIEWER") {
        t.dispatchEvent(e2);
        return;
      }
      t = t.host ?? t.parentNode ?? null;
    }
  }
  /**
   * Lazily construct a `DomHostSink` rooted at the host GL canvas
   * (cursor mutations) and its parent (pinned-tooltip `<div>`).
   * Returns `null` if the canvas has been detached.
   */
  _ensureHostSink() {
    if (this._hostSink)
      return this._hostSink;
    let e2 = this._hostGlCanvas?.parentElement;
    return !e2 || !this._hostGlCanvas ? null : (this._hostSink = new D5(this._hostGlCanvas, e2), this._hostSink.commandsEnabled = this._tooltipCommands, this._hostSink);
  }
};
var Be4 = "blit";
function ut4(r3) {
  return isFinite(r3) ? r3 < 0 ? 0 : r3 > 1 ? 1 : r3 : 0.5;
}
function Le4(r3) {
  return !isFinite(r3) || r3 < 0 ? 1 : r3;
}
function ke4(r3) {
  let e2 = (l2, o2) => r3[l2] || o2, t = r3["--psp-charts--gradient--background"] || r3["--psp-charts--full-gradient--background"] || "linear-gradient(#0366d6 0%, #ff7f0e 100%)", i7 = de4(t), n = [];
  for (let l2 = 1; ; l2++) {
    let o2 = r3[`--psp-charts--series-${l2}--color`];
    if (!o2)
      break;
    n.push(L4(o2));
  }
  return {
    fontFamily: e2(
      "--psp-charts--font-family",
      e2("font-family", "monospace")
    ),
    backgroundColor: e2(
      "--psp--background-color",
      "rgba(255, 255, 255, 1)"
    ),
    tickColor: e2(
      "--psp-charts--axis-ticks--color",
      "rgba(160, 0, 0, 0.8)"
    ),
    labelColor: e2("--psp--color", "rgba(180, 0, 0, 0.9)"),
    axisLineColor: e2(
      "--psp-charts--axis-lines--color",
      "rgba(160, 0, 0, 0.4)"
    ),
    gridlineColor: e2(
      "--psp-charts--gridline--color",
      "rgba(255, 0, 0, 1)"
    ),
    gradientStops: i7,
    legendText: e2(
      "--psp-charts--legend--color",
      "rgba(180, 180, 180, 0.9)"
    ),
    legendBorder: e2(
      "--psp-charts--legend-border--color",
      "rgba(128,128,128,0.3)"
    ),
    tooltipBg: e2(
      "--psp-charts--tooltip--background",
      "rgba(155,155,155,0.8)"
    ),
    tooltipText: e2("--psp-charts--tooltip--color", "#161616"),
    tooltipBorder: e2("--psp-charts--tooltip--border-color", "#fff"),
    areaOpacity: ut4(
      parseFloat(e2("--psp-charts--area--opacity", "0.85"))
    ),
    heatmapGapPx: Le4(
      parseFloat(e2("--psp-charts--heatmap-gap--px", "0"))
    ),
    sunburstGapPx: Le4(
      parseFloat(e2("--psp-charts--sunburst-gap--px", "1"))
    ),
    seriesPalette: n
  };
}
function ht3(r3, e2) {
  if (e2 <= 0)
    return [];
  let t = new Array(e2);
  for (let i7 = 0; i7 < e2; i7++) {
    let n = e2 === 1 ? 0.5 : i7 / (e2 - 1), l2 = ge6(r3, n);
    t[i7] = [l2[0], l2[1], l2[2]];
  }
  return t;
}
function ie5(r3, e2, t) {
  if (r3.length > 0) {
    if (r3.length >= t)
      return r3.slice(0, t);
    let i7 = new Array(t);
    for (let n = 0; n < t; n++)
      i7[n] = r3[n % r3.length];
    return i7;
  }
  return ht3(e2, t);
}
var ct4 = { ...ve5 };
function ze4(r3) {
  return g.register(r3);
}
var ft4 = {
  auto_alt_y_axis: { kind: "Bool" },
  include_zero: { kind: "Bool" },
  domain_mode: {
    kind: "Enum",
    variants: [
      { value: "fit", label: "Fit" },
      { value: "expand", label: "Expand" }
    ]
  },
  facet_mode: {
    kind: "Enum",
    variants: [
      { value: "grid", label: "Grid" },
      { value: "overlay", label: "Overlay" },
      { value: "last_group_by_grid", label: "Last Group By Grid" },
      {
        value: "last_group_by_overlay",
        label: "Last Group By Overlay"
      }
    ]
  },
  facet_zoom_mode: {
    kind: "Enum",
    variants: [
      { value: "shared", label: "Shared" },
      { value: "independent", label: "Independent" }
    ]
  },
  series_zoom_mode: {
    kind: "Enum",
    variants: [
      { value: "dynamic", label: "Dynamic" },
      { value: "fixed", label: "Fixed" }
    ]
  },
  line_width_px: { kind: "Number", min: 0.5, step: 0.5, max: 16 },
  point_size_px: { kind: "Number", min: 1, max: 32 },
  band_inner_frac: { kind: "Number", min: 0.1, max: 1, step: 0.01 },
  bar_inner_pad: { kind: "Number", min: 0, max: 0.9, step: 0.01 },
  group_pad: { kind: "Number", min: 0, max: 2, step: 0.01 },
  wick_width_px: { kind: "Number", min: 0.5, step: 0.5, max: 8 },
  ohlc_line_width_px: { kind: "Number", min: 0.5, step: 0.5, max: 8 },
  gradient_radius_px: { kind: "Number", min: 2, step: 1, max: 256 },
  gradient_intensity: { kind: "Number", min: 0.05, step: 0.05, max: 4 },
  gradient_heat_max: { kind: "Number", min: 0.1, step: 0.1, max: 64 },
  gradient_color_mode: {
    kind: "Enum",
    variants: [
      { value: "mean", label: "Mean (density-weighted)" },
      { value: "density", label: "Density only" },
      { value: "extreme", label: "Extremes" },
      { value: "signed", label: "Signed sum" }
    ]
  },
  map_tile_provider: () => ({
    kind: "Enum",
    variants: g.list().map((r3) => ({
      value: r3.id,
      label: r3.label
    }))
  }),
  map_tile_alpha: { kind: "Number", min: 0, max: 1, step: 0.05 },
  numeric_axes: { kind: "Bool" },
  legend_mode: {
    kind: "Enum",
    variants: [
      { value: "auto", label: "Auto" },
      { value: "sidebar", label: "Sidebar" },
      { value: "none", label: "None" },
      { value: "floating", label: "Floating" }
    ]
  },
  legend_size_mode: {
    kind: "Enum",
    variants: [
      { value: "auto", label: "Auto" },
      { value: "fixed", label: "Fixed" }
    ]
  },
  // 0 = auto (the chart family's historical gutter width).
  legend_width_px: { kind: "Number", min: 0, max: 512, step: 1 },
  legend_height_px: { kind: "Number", min: 48, max: 1024, step: 1 },
  legend_anchor: { kind: "Alignment", corners: true },
  legend_x: { kind: "Number", min: 0, max: 1, step: 0.01 },
  legend_y: { kind: "Number", min: 0, max: 1, step: 0.01 },
  legend_opacity: { kind: "Number", min: 0, max: 1, step: 0.05 },
  tooltip_max_column_px: { kind: "Number", min: 40, max: 512, step: 1 },
  tooltip_opacity: { kind: "Number", min: 0, max: 1, step: 0.05 },
  tooltip_commands: { kind: "Bool" }
};
function De3(r3, e2, t) {
  let i7 = ft4[r3], n = typeof i7 == "function" ? i7() : i7;
  if (r3 === "facet_mode" && n.kind === "Enum") {
    let l2 = t.facet_modes ?? X3;
    return {
      ...n,
      variants: n.variants.filter((o2) => l2.includes(o2.value)),
      key: r3,
      default: e2[r3]
    };
  }
  return { ...n, key: r3, default: e2[r3] };
}
var dt4 = [
  {
    key: "axes",
    fields: [
      "auto_alt_y_axis",
      "include_zero",
      "domain_mode",
      "numeric_axes"
    ]
  },
  {
    key: "facets",
    fields: ["facet_mode", "facet_zoom_mode", "series_zoom_mode"]
  },
  {
    key: "glyph",
    fields: [
      "line_width_px",
      "point_size_px",
      "band_inner_frac",
      "bar_inner_pad",
      "group_pad",
      "wick_width_px",
      "ohlc_line_width_px"
    ]
  },
  {
    key: "density",
    fields: [
      "gradient_color_mode",
      "gradient_radius_px",
      "gradient_intensity",
      "gradient_heat_max"
    ]
  },
  { key: "basemap", fields: ["map_tile_provider", "map_tile_alpha"] },
  { key: "legend", fields: b3 },
  { key: "tooltip", fields: _2 }
];
var mt3 = (() => {
  let r3 = new CSSStyleSheet();
  return r3.replaceSync(_e6), [r3];
})();
var Ne4 = Be4;
function Oe4(r3) {
  return r3 === "integer" || r3 === "float" ? [{ kind: "NumberFormat", default: we5 }] : r3 === "datetime" ? [{ kind: "DatetimeFormat", default: Ae3 }] : r3 === "date" ? [{ kind: "DatetimeFormat", default: Me5 }] : [];
}
var W4 = class r2 extends HTMLElement {
  _initialized = false;
  _glCanvas;
  _gridlineCanvas;
  _chromeCanvas;
  _renderer = null;
  _rendererPromise = null;
  _rawEventForwarder = null;
  _resetClickAbort = null;
  /**
   * Plugin-scoped global config. Seeded lazily from
   * `_effectiveDefaults()` (which folds
   * `_chartType.plugin_field_defaults` over `DEFAULT_PLUGIN_CONFIG`)
   * because base-class field initializers run before the subclass
   * `_chartType` assignment. `restore({ plugin_config })` merges
   * incoming values on top of the same effective defaults so fields
   * the host omits fall back to the chart-type default
   * (`include_zero = true` for Y Bar / Y Area / X Bar, `false`
   * elsewhere). Held on the element (not just inside the worker) so
   * a `_buildRenderer` triggered after a `restore` ships the
   * resolved values in the `InitMsg`.
   */
  _pluginConfigStore = null;
  /**
   * Per-column config (`alt_axis`, `chart_type`, formats, …), held on
   * the element for the same reason as `_pluginConfigStore`: the host
   * calls `restore()` BEFORE the first draw builds the renderer, so
   * forwarding only to a live renderer silently drops the initial
   * `columns_config` — `_buildRenderer` ships it in the `InitMsg`
   * instead.
   */
  _columnsConfig = {};
  get _pluginConfig() {
    return this._pluginConfigStore || (this._pluginConfigStore = this._effectiveDefaults()), this._pluginConfigStore;
  }
  set _pluginConfig(e2) {
    this._pluginConfigStore = e2;
  }
  _effectiveDefaults() {
    return {
      ...Ce4,
      ...this._chartType.plugin_field_defaults ?? {}
    };
  }
  connectedCallback() {
    if (!this._initialized) {
      this.attachShadow({ mode: "open" });
      for (let e2 of mt3)
        this.shadowRoot.adoptedStyleSheets.push(e2);
      this.shadowRoot.innerHTML = '<div class="webgl-container"><div class="zoom-controls"><button class="zoom-reset">Reset Zoom</button></div></div>', this._initialized = true;
    }
    this._glCanvas?.isConnected || this._buildCanvasStack();
  }
  _buildCanvasStack() {
    let e2 = this.shadowRoot.querySelector(".webgl-container");
    e2.insertAdjacentHTML(
      "afterbegin",
      '<canvas class="webgl-gridlines"></canvas><canvas class="webgl-canvas"></canvas><canvas class="webgl-chrome"></canvas>'
    ), this._glCanvas = e2.querySelector(".webgl-canvas"), this._gridlineCanvas = e2.querySelector(".webgl-gridlines"), this._chromeCanvas = e2.querySelector(".webgl-chrome");
  }
  _clearCanvasStack() {
    let e2 = this.shadowRoot?.querySelector(".webgl-container");
    if (e2)
      for (let t of Array.from(e2.querySelectorAll("canvas")))
        t.remove();
    this._glCanvas = null, this._gridlineCanvas = null, this._chromeCanvas = null;
  }
  /**
   * Fires when the host (`<perspective-viewer>`) removes this plugin
   * from the DOM on chart-type switch — see
   * `renderer/activate.rs::remove_inactive_plugin`. Without this,
   * inactive plugin instances retain their `RendererTransport`
   * (worker + WebGL context + compiled shader programs) until the
   * entire viewer is torn down, so a user cycling all 12 chart kinds
   * holds 12 GL contexts per viewer and routinely exceeds the
   * browser's per-page context cap (~16) in workspaces.
   */
  disconnectedCallback() {
    this.delete(), this._clearCanvasStack();
  }
  /**
   * Lazy renderer construction. Memoizes the in-flight `init()`
   * promise so concurrent `draw()` calls during async setup await
   * the same initialization rather than racing.
   */
  _ensureRenderer(e2) {
    if (this._initialized || this.connectedCallback(), this._rendererPromise)
      return this._rendererPromise;
    let t = this._buildRenderer(e2).then(
      (i7) => {
        if (this._rendererPromise !== t)
          throw i7.destroy(), new Error("renderer disposed during init");
        return this._renderer = i7, this._setupInteraction(i7), i7;
      }
    );
    return t.catch(() => {
    }), this._rendererPromise = t, t;
  }
  /**
   * Capture raw DOM events on the GL canvas with `RawEventForwarder`
   * and post them over the control channel. The renderer dispatches
   * them through its own resolver + `applyWheel` / `applyPan` for
   * zoom/pan, and through `TooltipController` virtual dispatch for
   * hover/click; `zoomChanged` updates push back so the reset-zoom
   * button visibility tracks the renderer-side state.
   *
   * The `zoomChanged` callback was wired at `RendererTransport`
   * construction time; here we just attach the event forwarder and
   * the reset-button click handler.
   */
  _setupInteraction(e2) {
    if (this._rawEventForwarder)
      return;
    let t = this.shadowRoot.querySelector(
      ".zoom-controls"
    );
    this._rawEventForwarder = new k5(), this._rawEventForwarder.attach(this._glCanvas, (n) => {
      e2.forwardInteraction(n);
    });
    let i7 = this.shadowRoot.querySelector(".zoom-reset");
    i7 && (this._resetClickAbort = new AbortController(), i7.addEventListener(
      "click",
      () => {
        e2.resetAllZooms(), t && t.classList.remove("visible");
      },
      { signal: this._resetClickAbort.signal }
    ));
  }
  async _buildRenderer(e2) {
    let t = this.parentElement, i7 = this.getAttribute("slot") ?? void 0, n = await t.getClient({ panel: i7 }), l2 = customElements.get("perspective-viewer"), o2 = l2.get_wasm_module(), a = l2.get_worker_url(), s = await t?.getTable?.({ panel: i7 }), h3 = s ? await s.get_name() : void 0, c2 = this.shadowRoot.querySelector(
      ".zoom-controls"
    ), d3 = new z4({
      client: n,
      view: e2,
      tableName: h3,
      panel: i7,
      clientWorkerURL: a,
      clientWasm: o2,
      chartTag: this._chartType.tag,
      maxCells: this._chartType.max_cells,
      precompileShaders: true,
      onZoomChanged: (u) => {
        c2 && c2.classList.toggle("visible", !u);
      },
      onPluginConfigDelta: (u) => {
        this._pluginConfig = { ...this._pluginConfig, ...u }, this.parentElement?.restore(
          { plugin_config: u },
          i7 ? { panel: i7 } : void 0
        )?.catch((p2) => {
          console.error("legend config persistence failed", p2);
        });
      }
    });
    return await d3.init({
      gl: this._glCanvas,
      gridlines: this._gridlineCanvas,
      chrome: this._chromeCanvas,
      facetConfig: {
        ...ct4,
        facet_mode: be6(this._pluginConfig.facet_mode),
        zoom_mode: this._pluginConfig.facet_zoom_mode
      },
      pluginConfig: this._pluginConfig,
      columnsConfig: this._columnsConfig,
      defaultChartType: this._chartType.default_chart_type,
      renderBlitMode: Ne4
    }), d3;
  }
  /**
   * Select the GL presentation strategy for *all* chart-type plugins
   * in this renderer. Static + process-global: the value is shared by
   * every per-chart-type subclass, so it must be set once before the
   * charts that should use it build their renderers (a renderer reads
   * {@link BLIT_MODE} at construction in `_buildRenderer`; charts
   * already built keep their mode until torn down and rebuilt).
   *
   * - `"direct"` — each chart owns a GL context 1:1 with its visible
   *   canvas (lowest latency; bounded by the browser's ~16-context
   *   cap).
   * - `"blit"` — charts render off-screen and share a pool of GL
   *   contexts ([webgl/context-pool.ts]), so a page can exceed the cap.
   */
  static setBlitMode(e2) {
    Ne4 = e2;
  }
  static registerTileSource(e2) {
    return ze4(e2);
  }
  static tileSources() {
    return g.list();
  }
  get_static_config() {
    return {
      name: this._chartType.name,
      category: this._chartType.category,
      select_mode: this._chartType.selectMode,
      min_config_columns: this._chartType.initial.count,
      config_column_names: this._chartType.initial.names,
      max_cells: this._chartType.max_cells,
      max_columns: this._chartType.max_columns,
      group_rollup_modes: ["flat"],
      split_rollup_modes: ["flat"],
      group_by_role: this._chartType.group_by_role,
      split_by_role: this._chartType.split_by_role,
      connects_row_order: !!this._chartType.connects_row_order,
      priority: 0,
      can_render_column_styles: !!this._chartType.default_chart_type || this._chartType.category === "Cartesian Charts" || this._chartType.category === "Hierarchical Charts" || this._chartType.category === "Map Charts"
    };
  }
  column_config_schema(e2, t, i7, n, l2, o2, a) {
    let s = [];
    if (a === "group_by" || a === "split_by")
      return { fields: Oe4(e2) };
    t === "Color" && ((this._chartType.category === "Hierarchical Charts" ? e2 === "integer" || e2 === "float" || e2 === "date" || e2 === "datetime" : e2 !== "string") ? s.push({
      kind: "GradientStops",
      key: "gradient",
      default: this._themeGradientStopsSpec()
    }) : s.push({
      kind: "Palette",
      key: "palette",
      default: this._themeSeriesPaletteHex()
    }));
    let h3 = this._chartType.default_chart_type;
    if (h3 && (e2 === "integer" || e2 === "float")) {
      let c2 = h3 === "bar" || h3 === "line" || h3 === "scatter" || h3 === "area";
      if (c2)
        if ((l2?.split_by?.length ?? 0) > 0)
          s.push({
            kind: "Palette",
            key: "palette",
            default: this._themeSeriesPaletteHex()
          });
        else {
          let A4 = (l2?.columns ?? []).filter((M4) => !!M4).indexOf(i7);
          s.push({
            kind: "Color",
            key: "color",
            default: this._themeSeriesColorHex(Math.max(0, A4))
          });
        }
      s.push({
        kind: "Enum",
        key: "chart_type",
        default: h3,
        variants: [
          { value: "bar", label: "Bar" },
          { value: "line", label: "Line" },
          { value: "scatter", label: "Scatter" },
          { value: "area", label: "Area" }
        ]
      });
      let d3 = n?.chart_type ?? h3, u = d3 === "bar" || d3 === "area";
      if (u && s.push({
        kind: "Bool",
        key: "stack",
        default: u
      }), c2 && s.push({
        kind: "Bool",
        key: "alt_axis",
        default: false
      }), d3 === "line" || d3 === "area") {
        let p2 = d3 === "area" ? [
          { value: "skip", label: "Skip" },
          { value: "solid", label: "Solid" }
        ] : [
          { value: "skip", label: "Skip" },
          { value: "solid", label: "Solid" },
          { value: "transparent", label: "Transparent" }
        ];
        s.push({
          kind: "Enum",
          key: "interpolate",
          default: "solid",
          variants: p2
        });
      }
    }
    return s.push(...Oe4(e2)), { fields: s };
  }
  plugin_config_schema(e2) {
    let t = this._effectiveDefaults(), i7 = this._chartType.applicable_plugin_fields.filter(
      (s) => s !== "tooltip_commands" || this._hasTooltipCommandScope()
    ), n = new Set(i7), l2 = /* @__PURE__ */ new Set(), o2 = [];
    for (let s of dt4) {
      let h3 = s.fields.filter((c2) => n.has(c2));
      if (h3.length >= 1) {
        for (let c2 of h3)
          l2.add(c2);
        o2.push({
          kind: "Group",
          key: s.key,
          fields: h3.map(
            (c2) => De3(c2, t, this._chartType)
          )
        });
      }
    }
    return { fields: [...i7.filter((s) => !l2.has(s)).map((s) => De3(s, t, this._chartType)), ...o2] };
  }
  /**
   * Whether the host's command schema is scoped to `"chart-tooltip"`,
   * asked with an empty frame so no schema call runs.
   */
  _hasTooltipCommandScope() {
    let e2 = this.parentElement;
    if (!e2?.queryCommands)
      return false;
    let t = {
      start_row: 0,
      start_col: 0,
      paths: [],
      column_paths: [],
      data: {}
    };
    return e2.queryCommands(this, "chart-tooltip", t, []) !== void 0;
  }
  _resolvedTheme() {
    return ke4(S3(this));
  }
  static GRADIENT_PALETTE_FALLBACK_COUNT = 6;
  _themeSeriesPaletteHex() {
    let e2 = this._resolvedTheme(), t = e2.seriesPalette.length || r2.GRADIENT_PALETTE_FALLBACK_COUNT;
    return pe5(
      ie5(e2.seriesPalette, e2.gradientStops, t)
    );
  }
  _themeSeriesColorHex(e2) {
    let t = this._resolvedTheme(), i7 = Math.max(t.seriesPalette.length, e2 + 1);
    return R4(
      ie5(t.seriesPalette, t.gradientStops, i7)[e2]
    );
  }
  _themeGradientStopsSpec() {
    return me4(this._resolvedTheme().gradientStops);
  }
  async draw(e2) {
    return this._renderer?.resetExpandedDomain(), this._renderer?.resetAllZooms(), this._drawImpl(e2);
  }
  async update(e2) {
    return this._drawImpl(e2);
  }
  /**
   * Shared body of `draw` / `update`. No re-entrancy guard: the host
   * serializes every rendering call (`draw`, `update`, `render`,
   * `resize`) and `delete` on its per-renderer draw lock, so this
   * method never overlaps itself or a teardown. The one exception —
   * an external DOM disconnect `delete()`ing the element mid-draw —
   * is absorbed by `RendererTransport`, whose post-`destroy()`
   * requests settle immediately instead of pending forever.
   */
  async _drawImpl(e2) {
    let t;
    try {
      t = await this._ensureRenderer(e2);
    } catch {
      return;
    }
    t.setView(e2), t.setBufferMaxCapacity(this._chartType.max_cells);
    let i7 = this.getAttribute("slot") ?? void 0, n = this.parentElement;
    if (n === null)
      return;
    let l2 = await n.getViewConfig({ panel: i7 });
    await t.loadAndRender({
      viewerConfig: {
        group_by: l2?.group_by ?? [],
        split_by: l2?.split_by ?? [],
        columns: l2?.columns ?? []
      },
      options: { float32: true }
    });
  }
  async clear() {
    this._renderer?.clear();
  }
  async resize() {
    !this.isConnected || this.offsetParent == null || await this._renderer?.resize();
  }
  /**
   * OPTIONAL host presize protocol: render at the TARGET element box
   * `(width, height)` — the box the host's pending layout commit will
   * produce — holding the resulting frame offscreen, so nothing on
   * screen changes during the round-trip. Resolves, once the resized
   * frame is staged, to a present closure; the host calls it in the
   * same task as the layout commit, landing geometry and pixels in
   * one paint. Plugins without this method get the host's held
   * style-override presize path instead.
   */
  async presize(e2, t) {
    if (!this.isConnected || this.offsetParent == null || !this._renderer || !this._glCanvas)
      return;
    let i7 = this.getBoundingClientRect(), n = this._glCanvas.getBoundingClientRect();
    return await this._renderer.presize(
      Math.max(0, n.width + (e2 - i7.width)),
      Math.max(0, n.height + (t - i7.height))
    );
  }
  restyle() {
    this._renderer?.invalidateTheme();
  }
  /**
   * Clear any active selection state (pinned tooltip) WITHOUT emitting
   * selection events — the host calls this when a global filter
   * contributed by this panel's selection is removed from the global
   * filter bar, so the pin can't outlive the filter it produced. The
   * transport's `_lastInsertConfig` (remove-set memory) is deliberately
   * RETAINED so a subsequent selection still replaces any leftover
   * clauses rather than accumulating.
   */
  async deselect() {
    this._renderer?.deselect();
  }
  async hit_test(e2, t) {
    let i7 = this._glCanvas?.getBoundingClientRect(), n = i7 !== void 0 && e2 >= i7.left && e2 <= i7.right && t >= i7.top && t <= i7.bottom;
    return !this._renderer || !n ? void 0 : await this._renderer.hitTest(e2 - i7.left, t - i7.top) ?? void 0;
  }
  async render(e2) {
    return await this._ensureRenderer(e2), await this.draw(e2), this._renderer.snapshotPng();
  }
  restore(e2, t) {
    this._pluginConfig = {
      ...this._effectiveDefaults(),
      ...e2
    }, this._columnsConfig = t ?? {}, this._renderer?.setPluginConfig(this._pluginConfig), this._renderer?.setColumnsConfig(this._columnsConfig);
  }
  delete() {
    this._rawEventForwarder && (this._rawEventForwarder.detach(), this._rawEventForwarder = null), this._resetClickAbort && (this._resetClickAbort.abort(), this._resetClickAbort = null), this._renderer && (this._renderer.destroy(), this._renderer = null), this._rendererPromise = null;
  }
};
function pt4(...r3) {
  let e2 = new Set(
    r3.length > 0 ? r3 : q5.map((i7) => i7.name)
  ), t = [];
  q5.forEach((i7) => {
    if (e2.has(i7.name)) {
      let n = `perspective-viewer-charts-${i7.tag}`;
      if (customElements.get(n)) {
        t.push(n);
        return;
      }
      customElements.define(
        n,
        class extends W4 {
          _chartType = i7;
          static _chartType = i7;
        }
      ), customElements.whenDefined("perspective-viewer").then(async () => {
        await customElements.get("perspective-viewer").registerPlugin(n);
      });
    }
  }), t.length > 0 && console.warn(
    `viewer-charts plugins already registered (${t.length}); skipping duplicate registration (Perspective was loaded more than once on this page).`
  );
}
pt4();

// src/layout.json
var layout_default = {
  version: "5.10.0",
  active: "scatter",
  layout: {
    type: "split-layout",
    children: [
      {
        type: "tab-layout",
        tabs: [
          "securities"
        ],
        selected: 0
      },
      {
        type: "split-layout",
        children: [
          {
            type: "tab-layout",
            tabs: [
              "sectors"
            ],
            selected: 0
          },
          {
            type: "tab-layout",
            tabs: [
              "scatter"
            ],
            selected: 0
          }
        ],
        sizes: [
          0.5,
          0.5
        ],
        orientation: "vertical"
      }
    ],
    sizes: [
      0.4507144856995175,
      0.5492855143004824
    ],
    orientation: "horizontal"
  },
  panels: {
    scatter: {
      version: "5.10.0",
      columns_config: {},
      plugin: "X/Y Scatter",
      plugin_config: {},
      table: "securities",
      theme: "Pro",
      title: "Price vs Change",
      group_by: [
        "symbol"
      ],
      split_by: [],
      sort: [],
      filter: [],
      group_rollup_mode: "flat",
      split_rollup_mode: "flat",
      expressions: {},
      columns: [
        "change",
        "price",
        null,
        null,
        "symbol",
        null
      ],
      aggregates: {
        change: "avg",
        symbol: "dominant",
        price: "avg"
      }
    },
    sectors: {
      version: "5.10.0",
      columns_config: {},
      plugin: "Y Bar",
      plugin_config: {
        band_inner_frac: 1,
        group_pad: 0.63
      },
      table: "securities",
      theme: "Pro",
      title: "Volume by Sector",
      group_by: [
        "exchange",
        "sector"
      ],
      split_by: [
        "exchange"
      ],
      sort: [],
      filter: [],
      group_rollup_mode: "flat",
      split_rollup_mode: "flat",
      expressions: {},
      columns: [
        "volume"
      ],
      aggregates: {}
    },
    securities: {
      version: "5.10.0",
      columns_config: {},
      plugin: "Datagrid",
      plugin_config: {},
      table: "securities",
      theme: "Pro",
      title: "Securities",
      group_by: [
        "sector",
        "symbol"
      ],
      split_by: [],
      sort: [],
      filter: [],
      group_rollup_mode: "rollup",
      split_rollup_mode: "flat",
      expressions: {},
      columns: [
        "price",
        "change",
        "bid",
        "ask",
        "volume",
        "last_updated"
      ],
      aggregates: {
        last_updated: "last",
        bid: "avg",
        volume: "sum",
        ask: "avg",
        change: "avg",
        price: "avg"
      }
    }
  }
};

// ../../rust/perspective-server/dist/wasm/perspective-server.wasm
var perspective_server_default = "./perspective-server.wasm";

// ../../rust/perspective-viewer/dist/wasm/perspective-viewer.wasm
var perspective_viewer_default = "./perspective-viewer.wasm";

// src/symbols.json
var symbols_default = [
  {
    symbol: "PRSP",
    name: "Prospective Co",
    sector: "Technology",
    exchange: "NASDAQ",
    open: 142.1
  },
  {
    symbol: "HLX",
    name: "Helix Compute",
    sector: "Technology",
    exchange: "NASDAQ",
    open: 61.45
  },
  {
    symbol: "QBIT",
    name: "Qubit Fabrication",
    sector: "Technology",
    exchange: "NASDAQ",
    open: 310.9
  },
  {
    symbol: "ARRW",
    name: "Arrowhead Data",
    sector: "Technology",
    exchange: "NYSE",
    open: 27.3
  },
  {
    symbol: "LMNT",
    name: "Lumen Optics",
    sector: "Technology",
    exchange: "LSE",
    open: 88.7
  },
  {
    symbol: "VCTR",
    name: "Vector Semiconductor",
    sector: "Technology",
    exchange: "NASDAQ",
    open: 199.2
  },
  {
    symbol: "NODE",
    name: "Nodal Networks",
    sector: "Technology",
    exchange: "NYSE",
    open: 44.05
  },
  {
    symbol: "MRDN",
    name: "Meridian Bancorp",
    sector: "Financials",
    exchange: "NYSE",
    open: 73.8
  },
  {
    symbol: "CSTL",
    name: "Castle Reinsurance",
    sector: "Financials",
    exchange: "NYSE",
    open: 128.6
  },
  {
    symbol: "LDGR",
    name: "Ledger Trust",
    sector: "Financials",
    exchange: "LSE",
    open: 19.95
  },
  {
    symbol: "ANCH",
    name: "Anchor Capital",
    sector: "Financials",
    exchange: "NYSE",
    open: 56.2
  },
  {
    symbol: "PNNY",
    name: "Penny Exchange Group",
    sector: "Financials",
    exchange: "NASDAQ",
    open: 212.4
  },
  {
    symbol: "SFHR",
    name: "Safe Harbor Insurance",
    sector: "Financials",
    exchange: "NYSE",
    open: 91.15
  },
  {
    symbol: "BRDG",
    name: "Bridgewater Lending",
    sector: "Financials",
    exchange: "LSE",
    open: 33.6
  },
  {
    symbol: "DRLL",
    name: "Deepwater Drilling",
    sector: "Energy",
    exchange: "NYSE",
    open: 48.9
  },
  {
    symbol: "SOLR",
    name: "Solaris Power",
    sector: "Energy",
    exchange: "NASDAQ",
    open: 112.3
  },
  {
    symbol: "WNDR",
    name: "Windrow Renewables",
    sector: "Energy",
    exchange: "LSE",
    open: 24.75
  },
  {
    symbol: "PIPE",
    name: "Pipeline Midstream",
    sector: "Energy",
    exchange: "NYSE",
    open: 67.4
  },
  {
    symbol: "CRUD",
    name: "Crude Holdings",
    sector: "Energy",
    exchange: "NYSE",
    open: 81.05
  },
  {
    symbol: "GRID",
    name: "Gridline Transmission",
    sector: "Energy",
    exchange: "NASDAQ",
    open: 39.8
  },
  {
    symbol: "HYDR",
    name: "Hydra Fuel Cells",
    sector: "Energy",
    exchange: "NASDAQ",
    open: 15.2
  },
  {
    symbol: "GNOM",
    name: "Genome Therapeutics",
    sector: "Healthcare",
    exchange: "NASDAQ",
    open: 254.7
  },
  {
    symbol: "CRDX",
    name: "Cardex Devices",
    sector: "Healthcare",
    exchange: "NYSE",
    open: 97.3
  },
  {
    symbol: "VITA",
    name: "Vita Pharmaceuticals",
    sector: "Healthcare",
    exchange: "LSE",
    open: 41.6
  },
  {
    symbol: "NRVE",
    name: "Nerve Diagnostics",
    sector: "Healthcare",
    exchange: "NASDAQ",
    open: 72.85
  },
  {
    symbol: "SRGN",
    name: "Surgeon Robotics",
    sector: "Healthcare",
    exchange: "NYSE",
    open: 388.1
  },
  {
    symbol: "CLNC",
    name: "Clinic Networks",
    sector: "Healthcare",
    exchange: "NYSE",
    open: 29.4
  },
  {
    symbol: "BIOM",
    name: "Biome Labs",
    sector: "Healthcare",
    exchange: "NASDAQ",
    open: 18.65
  },
  {
    symbol: "ORCH",
    name: "Orchard Grocers",
    sector: "Consumer",
    exchange: "NYSE",
    open: 52.3
  },
  {
    symbol: "STCH",
    name: "Stitch Apparel",
    sector: "Consumer",
    exchange: "NASDAQ",
    open: 34.9
  },
  {
    symbol: "BREW",
    name: "Brewhouse Beverages",
    sector: "Consumer",
    exchange: "LSE",
    open: 63.15
  },
  {
    symbol: "NEST",
    name: "Nest Home Goods",
    sector: "Consumer",
    exchange: "NYSE",
    open: 121.8
  },
  {
    symbol: "TRVL",
    name: "Traveller Resorts",
    sector: "Consumer",
    exchange: "NYSE",
    open: 76.5
  },
  {
    symbol: "PLAY",
    name: "Playfield Games",
    sector: "Consumer",
    exchange: "NASDAQ",
    open: 45.2
  },
  {
    symbol: "FRSH",
    name: "Fresh Meal Kits",
    sector: "Consumer",
    exchange: "NASDAQ",
    open: 12.4
  },
  {
    symbol: "FRGE",
    name: "Forge Steelworks",
    sector: "Industrials",
    exchange: "NYSE",
    open: 84.6
  },
  {
    symbol: "RAIL",
    name: "Railhead Logistics",
    sector: "Industrials",
    exchange: "NYSE",
    open: 158.9
  },
  {
    symbol: "CRNE",
    name: "Crane & Hoist",
    sector: "Industrials",
    exchange: "LSE",
    open: 37.25
  },
  {
    symbol: "AERO",
    name: "Aerofoil Dynamics",
    sector: "Industrials",
    exchange: "NYSE",
    open: 203.3
  },
  {
    symbol: "BOLT",
    name: "Bolt Fasteners",
    sector: "Industrials",
    exchange: "NASDAQ",
    open: 22.1
  },
  {
    symbol: "CNVY",
    name: "Conveyor Automation",
    sector: "Industrials",
    exchange: "NASDAQ",
    open: 69.75
  },
  {
    symbol: "PAVE",
    name: "Pavement Infrastructure",
    sector: "Industrials",
    exchange: "NYSE",
    open: 58.4
  }
];

// src/market.js
var UNIVERSE_ATTRIBUTES = ["symbol", "name", "sector", "exchange"];
var SCHEMA = {
  symbol: "string",
  name: "string",
  sector: "string",
  exchange: "string",
  price: "float",
  open: "float",
  change: "float",
  bid: "float",
  ask: "float",
  volume: "integer",
  last_updated: "datetime"
};
function gaussian() {
  const u = 1 - Math.random();
  const v4 = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v4);
}
function round(value, places) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}
function quote(security, price2, volume, now) {
  const spread = Math.max(0.01, round(price2 * 6e-4, 2));
  return {
    symbol: security.symbol,
    name: security.name,
    sector: security.sector,
    exchange: security.exchange,
    price: round(price2, 2),
    open: security.open,
    change: round(price2 - security.open, 2),
    bid: round(price2 - spread / 2, 2),
    ask: round(price2 + spread / 2, 2),
    volume,
    last_updated: now
  };
}
function opening_rows(now = /* @__PURE__ */ new Date()) {
  return symbols_default.map(
    (security) => quote(
      security,
      security.open,
      Math.floor(1e4 + Math.random() * 9e4),
      now
    )
  );
}
function start_market(table2, { interval = 500, fraction = 0.7 } = {}) {
  const state = new Map(
    opening_rows().map((row) => [row.symbol, { ...row }])
  );
  let timer = setInterval(async () => {
    const now = /* @__PURE__ */ new Date();
    const rows = [];
    for (const security of symbols_default) {
      if (Math.random() > fraction) {
        continue;
      }
      const last = state.get(security.symbol);
      const price2 = Math.max(0.5, last.price * (1 + gaussian() * 4e-3));
      const volume = last.volume + Math.floor(Math.random() * 5e3);
      const row = quote(security, price2, volume, now);
      state.set(security.symbol, row);
      rows.push(row);
    }
    if (rows.length > 0) {
      try {
        await table2.update(rows);
      } catch (e2) {
        clearInterval(timer);
      }
    }
  }, interval);
  return () => clearInterval(timer);
}

// src/orders.js
var ORDER_QUANTITY = 100;
var SIDES = {
  buy: "Buy",
  sell: "Sell"
};
function parse_restricted(text) {
  return new Set(
    text.split(",").map((symbol) => symbol.trim().toUpperCase()).filter((symbol) => symbol.length > 0)
  );
}
function group_members(group_by, row_path) {
  const levels = group_by.slice(0, row_path.length);
  if (!levels.every((level) => UNIVERSE_ATTRIBUTES.includes(level))) {
    return void 0;
  }
  return symbols_default.filter(
    (security) => levels.every(
      (level, i7) => String(security[level]) === String(row_path[i7])
    )
  ).map((security) => security.symbol);
}
function resolve_target(context) {
  const hit = context.hit;
  if (hit === void 0 || hit.kind === "column") {
    return void 0;
  }
  const group_by = context.view_config?.group_by ?? [];
  if (group_by.length === 0) {
    const symbol = hit.id?.[0];
    return typeof symbol === "string" ? { kind: "security", symbol, label: symbol } : void 0;
  }
  const depth = group_by.indexOf("symbol");
  if (depth >= 0 && depth < hit.row_path.length) {
    const symbol = String(hit.row_path[depth]);
    return { kind: "security", symbol, label: symbol };
  }
  return {
    kind: "group",
    label: hit.row_path.length === 0 ? "All securities" : hit.row_path.map(String).join(" / "),
    members: group_members(group_by, hit.row_path)
  };
}
function order_command(side, target, tradable) {
  const verb = SIDES[side];
  if (target.kind === "security") {
    return {
      label: verb,
      title: `${verb} ${ORDER_QUANTITY} ${target.symbol}`
    };
  }
  if (tradable === void 0) {
    return {
      label: `${verb} all`,
      title: `${verb} every security in ${target.label}`
    };
  }
  return {
    label: `${verb} (${tradable.length})`,
    title: `${verb} ${tradable.length} securities in ${target.label}`
  };
}
function create_command_schema(restricted2) {
  return (context) => {
    const target = resolve_target(context);
    if (target === void 0) {
      return { commands: [] };
    }
    const tradable = target.kind === "security" ? restricted2.has(target.symbol) ? [] : [target.symbol] : target.members?.filter((symbol) => !restricted2.has(symbol));
    const disabled = tradable !== void 0 && tradable.length === 0;
    const commands = Object.keys(SIDES).map((side) => ({
      kind: "Command",
      key: side,
      icon: side,
      disabled,
      ...order_command(side, target, tradable)
    }));
    if (context.location === "context-menu" && target.kind === "security") {
      const is_restricted = restricted2.has(target.symbol);
      commands.push({
        kind: "Command",
        key: is_restricted ? "unrestrict" : "restrict",
        label: `${is_restricted ? "Unrestrict" : "Restrict"} ${target.symbol}`
      });
    }
    return { commands };
  };
}
async function build_ticket(viewer2, side, context, restricted2) {
  const target = resolve_target(context);
  const table2 = await viewer2.getTable({ panel: context.panel });
  const view = await table2.view({
    ...context.hit.config,
    columns: ["symbol", "name", "price"],
    sort: [["symbol", "asc"]]
  });
  const rows = await view.to_json();
  await view.delete();
  const legs = rows.filter((row) => !restricted2.has(row.symbol)).map((row) => ({
    symbol: row.symbol,
    name: row.name,
    quantity: ORDER_QUANTITY,
    price: row.price
  }));
  return {
    side,
    target: target.label,
    bulk: target.kind === "group",
    legs,
    excluded: rows.filter((row) => restricted2.has(row.symbol)).map((row) => row.symbol),
    notional: legs.reduce((sum, leg) => sum + leg.quantity * leg.price, 0),
    source: `${context.plugin ?? "viewer"} \xB7 ${context.location}`,
    time: /* @__PURE__ */ new Date()
  };
}

// src/index.js
var TABLE_NAME = "securities";
var money = new Intl.NumberFormat(void 0, {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});
var price = new Intl.NumberFormat(void 0, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
var time = new Intl.DateTimeFormat(void 0, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== void 0) {
    node.textContent = text;
  }
  return node;
}
function render_ticket(ticket) {
  const item = element("li", `ticket ${ticket.side}`);
  const head = element("div", "ticket-head");
  head.append(
    element("span", "ticket-side", ticket.side.toUpperCase()),
    element("span", "ticket-target", ticket.target),
    element("span", "ticket-time", time.format(ticket.time))
  );
  const legs = ticket.legs.length;
  const summary = ticket.bulk ? `Bulk order \xB7 ${legs} ${legs === 1 ? "security" : "securities"} \xB7 ${money.format(ticket.notional)}` : `${ticket.legs[0]?.quantity ?? 0} shares @ ${price.format(ticket.legs[0]?.price ?? 0)} \xB7 ${money.format(ticket.notional)}`;
  item.append(
    head,
    element("div", "ticket-summary", `${summary} \xB7 ${ticket.source}`)
  );
  if (ticket.excluded.length > 0) {
    item.append(
      element(
        "div",
        "ticket-excluded",
        `Restricted, not ordered: ${ticket.excluded.join(", ")}`
      )
    );
  }
  if (ticket.bulk && legs > 0) {
    const details = element("details", "ticket-legs");
    details.append(element("summary", void 0, "Legs"));
    const table2 = element("table");
    for (const leg of ticket.legs) {
      const row = element("tr");
      row.append(
        element("td", void 0, leg.symbol),
        element("td", void 0, String(leg.quantity)),
        element("td", void 0, price.format(leg.price))
      );
      table2.append(row);
    }
    details.append(table2);
    item.append(details);
  }
  return item;
}
await Kn.init({
  server: fetch(perspective_server_default),
  viewer: fetch(perspective_viewer_default)
});
var viewer = document.getElementById("viewer");
var restricted_input = document.getElementById("restricted");
var tickets = document.getElementById("tickets");
var ticket_count = document.getElementById("ticket-count");
var restricted = parse_restricted(restricted_input.value);
var worker = await Ot.worker();
var table = await worker.table(SCHEMA, {
  index: "symbol",
  name: TABLE_NAME
});
await table.update(opening_rows());
await viewer.load(worker);
await viewer.setCommandSchema(create_command_schema(restricted), {
  scopes: ["context-menu", "datagrid-row", "chart-tooltip"]
});
await viewer.restoreWorkspace(await layout_default);
function apply_restricted(symbols) {
  restricted.clear();
  for (const symbol of symbols) {
    restricted.add(symbol);
  }
  return viewer.invalidate();
}
restricted_input.addEventListener("input", () => {
  apply_restricted(parse_restricted(restricted_input.value));
});
document.getElementById("clear-tickets").addEventListener("click", () => {
  tickets.replaceChildren();
  ticket_count.textContent = "0";
});
viewer.addEventListener("perspective-command", async (event) => {
  const { key, context } = event.detail;
  switch (key) {
    case "buy":
    case "sell": {
      const ticket = await build_ticket(viewer, key, context, restricted);
      tickets.prepend(render_ticket(ticket));
      ticket_count.textContent = String(tickets.children.length);
      break;
    }
    case "restrict":
    case "unrestrict": {
      const { symbol } = resolve_target(context);
      const symbols = [...restricted].filter((s) => s !== symbol);
      if (key === "restrict") {
        symbols.push(symbol);
      }
      restricted_input.value = symbols.join(", ");
      await apply_restricted(symbols);
      break;
    }
  }
});
start_market(table);
