(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
/**
* @vue/shared v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray$1 = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const cacheStringFunction = (fn) => {
  const cache = /* @__PURE__ */ Object.create(null);
  return ((str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn(str));
  });
};
const camelizeRE = /-\w/g;
const camelize = cacheStringFunction(
  (str) => {
    return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
  }
);
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = cacheStringFunction(
  (str) => {
    const s = str ? `on${capitalize(str)}` : ``;
    return s;
  }
);
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, ...arg) => {
  for (let i = 0; i < fns.length; i++) {
    fns[i](...arg);
  }
};
const def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
const looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function normalizeStyle(value) {
  if (isArray$1(value)) {
    const res = {};
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value) || isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray$1(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
const specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a, b) {
  if (a.length !== b.length) return false;
  let equal = true;
  for (let i = 0; equal && i < a.length; i++) {
    equal = looseEqual(a[i], b[i]);
  }
  return equal;
}
function looseEqual(a, b) {
  if (a === b) return true;
  let aValidType = isDate(a);
  let bValidType = isDate(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a.getTime() === b.getTime() : false;
  }
  aValidType = isSymbol(a);
  bValidType = isSymbol(b);
  if (aValidType || bValidType) {
    return a === b;
  }
  aValidType = isArray$1(a);
  bValidType = isArray$1(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareArrays(a, b) : false;
  }
  aValidType = isObject(a);
  bValidType = isObject(b);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    const aKeysCount = Object.keys(a).length;
    const bKeysCount = Object.keys(b).length;
    if (aKeysCount !== bKeysCount) {
      return false;
    }
    for (const key in a) {
      const aHasKey = a.hasOwnProperty(key);
      const bHasKey = b.hasOwnProperty(key);
      if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) {
        return false;
      }
    }
  }
  return String(a) === String(b);
}
function looseIndexOf(arr, val) {
  return arr.findIndex((item) => looseEqual(item, val));
}
const isRef$1 = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray$1(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (isRef$1(val)) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i) => {
          entries[stringifySymbol(key, i) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray$1(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v, i = "") => {
  var _a;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v
  );
};
/**
* @vue/reactivity v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let activeEffectScope;
class EffectScope {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this.__v_skip = true;
    this.parent = activeEffectScope;
    if (!detached && activeEffectScope) {
      this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
        this
      ) - 1;
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l;
      if (this.scopes) {
        for (i = 0, l = this.scopes.length; i < l; i++) {
          this.scopes[i].pause();
        }
      }
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l;
        if (this.scopes) {
          for (i = 0, l = this.scopes.length; i < l; i++) {
            this.scopes[i].resume();
          }
        }
        for (i = 0, l = this.effects.length; i < l; i++) {
          this.effects[i].resume();
        }
      }
    }
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        for (i = 0, l = this.scopes.length; i < l; i++) {
          this.scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
}
function getCurrentScope() {
  return activeEffectScope;
}
let activeSub;
const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
class ReactiveEffect {
  constructor(fn) {
    this.fn = fn;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope && activeEffectScope.active) {
      activeEffectScope.effects.push(this);
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
}
let batchDepth = 0;
let batchedSub;
let batchedComputed;
function batch(sub, isComputed = false) {
  sub.flags |= 8;
  if (isComputed) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e = batchedComputed;
    batchedComputed = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      e = next;
    }
  }
  let error;
  while (batchedSub) {
    let e = batchedSub;
    batchedSub = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      if (e.flags & 1) {
        try {
          ;
          e.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed2) {
  if (computed2.flags & 4 && !(computed2.flags & 16)) {
    return;
  }
  computed2.flags &= -17;
  if (computed2.globalVersion === globalVersion) {
    return;
  }
  computed2.globalVersion = globalVersion;
  if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
    return;
  }
  computed2.flags |= 2;
  const dep = computed2.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed2;
  shouldTrack = true;
  try {
    prepareDeps(computed2);
    const value = computed2.fn(computed2._value);
    if (dep.version === 0 || hasChanged(value, computed2._value)) {
      computed2.flags |= 128;
      computed2._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed2);
    computed2.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        removeSub(l, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
  const { cleanup } = e;
  e.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
let globalVersion = 0;
class Link {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Dep {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed2) {
    this.computed = computed2;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) ;
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
}
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed2 = link.dep.computed;
    if (computed2 && !link.dep.subs) {
      computed2.flags |= 4 | 16;
      for (let l = computed2.deps; l; l = l.nextDep) {
        addSub(l);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    link.dep.subs = link;
  }
}
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray$1(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  return /* @__PURE__ */ isShallow(array) ? raw : raw.map(toReactive);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
function toWrapped(target, item) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
  }
  return toReactive(item);
}
const arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray$1(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    return iterator(this, "entries", (value) => {
      value[1] = toWrapped(this, value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, void 0, arguments);
  },
  filter(fn, thisArg) {
    return apply(
      this,
      "filter",
      fn,
      thisArg,
      (v) => v.map((item) => toWrapped(this, item)),
      arguments
    );
  },
  find(fn, thisArg) {
    return apply(
      this,
      "find",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, void 0, arguments);
  },
  findLast(fn, thisArg) {
    return apply(
      this,
      "findLast",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", (item) => toWrapped(this, item));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const iter = arr[method]();
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    iter._next = iter.next;
    iter.next = () => {
      const result = iter._next();
      if (!result.done) {
        result.value = wrapValue(result.value);
      }
      return result;
    };
  }
  return iter;
}
const arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap) {
      wrappedFn = function(item, index) {
        return fn.call(this, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 2) {
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = toWrapped(self2, acc);
        }
        return fn.call(this, acc, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? toWrapped(self2, result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray$1(target);
    if (!isReadonly2) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key])) {
        return fn;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray$1(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver)) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray$1(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    return true;
  }
  deleteProperty(target, key) {
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function getTargetType(value) {
  return value["__v_skip"] || !Object.isExtensible(value) ? 0 : targetTypeMap(toRawType(value));
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  const targetType = getTargetType(target);
  if (targetType === 0) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
const toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
// @__NO_SIDE_EFFECTS__
function shallowRef(value) {
  return createRef(value, true);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      {
        this.dep.trigger();
      }
    }
  }
}
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
class ComputedRefImpl {
  constructor(fn, setter, isSSR) {
    this.fn = fn;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    }
  }
  get value() {
    const link = this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    }
  }
}
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  return cRef;
}
const INITIAL_WATCHER_VALUE = {};
const cleanupMap = /* @__PURE__ */ new WeakMap();
let activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  }
}
function watch$1(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call } = options;
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray$1(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
    getter = () => source.map((s) => {
      if (/* @__PURE__ */ isRef(s)) {
        return s.value;
      } else if (/* @__PURE__ */ isReactive(s)) {
        return reactiveGetter(s);
      } else if (isFunction(s)) {
        return call ? call(s, 2) : s();
      } else ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      _cb(...args);
      watchHandle();
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (!(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        if (cleanup) {
          cleanup();
        }
        const currentWatcher = activeWatcher;
        activeWatcher = effect2;
        try {
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray$1(value)) {
    for (let i = 0; i < value.length; i++) {
      traverse(value[i], depth, seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    for (const key of Object.getOwnPropertySymbols(value)) {
      if (Object.prototype.propertyIsEnumerable.call(value, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}
/**
* @vue/runtime-core v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const stack = [];
let isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a) => {
          var _a, _b;
          return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i) => {
    logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (/* @__PURE__ */ isRef(value)) {
    value = formatProp(key, /* @__PURE__ */ toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = /* @__PURE__ */ toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type);
      });
    }
    return res;
  }
  if (isArray$1(fn)) {
    const values = [];
    for (let i = 0; i < fn.length; i++) {
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    }
    return values;
  }
}
function handleError(err, instance, type, throwInDev = true) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
const queue = [];
let flushIndex = -1;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
}
function findInsertionIndex$1(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex$1(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray$1(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    pendingPostFlushCbs.push(...cb);
  }
  queueFlush();
}
function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
  for (; i < queue.length; i++) {
    const cb = queue[i];
    if (cb && cb.flags & 2) {
      if (instance && cb.id !== instance.uid) {
        continue;
      }
      queue.splice(i, 1);
      i--;
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      cb();
      if (!(cb.flags & 4)) {
        cb.flags &= -2;
      }
    }
  }
}
function flushPostFlushCbs(seen) {
  if (pendingPostFlushCbs.length) {
    const deduped = [...new Set(pendingPostFlushCbs)].sort(
      (a, b) => getId(a) - getId(b)
    );
    pendingPostFlushCbs.length = 0;
    if (activePostFlushCbs) {
      activePostFlushCbs.push(...deduped);
      return;
    }
    activePostFlushCbs = deduped;
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) ;
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs();
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx) return fn;
  if (fn._n) {
    return fn;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    let res;
    try {
      res = fn(...args);
    } finally {
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function withDirectives(vnode, directives) {
  if (currentRenderingInstance === null) {
    return vnode;
  }
  const instance = getComponentPublicInstance(currentRenderingInstance);
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i = 0; i < directives.length; i++) {
    let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  const bindings = vnode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0; i < bindings.length; i++) {
    const binding = bindings[i];
    if (oldBindings) {
      binding.oldValue = oldBindings[i].value;
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        vnode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
function provide(key, value) {
  if (currentInstance) {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else ;
  }
}
const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  const baseWatchOptions = extend({}, options);
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  const instance = currentInstance;
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch$1(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i = 0; i < segments.length && cur; i++) {
      cur = cur[segments[i]];
    }
    return cur;
  };
}
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    setTransitionHooks(vnode.component.subTree, hooks);
  } else if (vnode.shapeFlag & 128) {
    vnode.ssContent.transition = hooks.clone(vnode.ssContent);
    vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
  } else {
    vnode.transition = hooks;
  }
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
  return isFunction(options) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
  ) : options;
}
function markAsyncBoundary(instance) {
  instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(refs, key) {
  let desc;
  return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray$1(rawRef)) {
    rawRef.forEach(
      (r, i) => setRef(
        r,
        oldRawRef && (isArray$1(oldRawRef) ? oldRawRef[i] : oldRawRef),
        parentSuspense,
        vnode,
        isUnmount
      )
    );
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
      setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
    }
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref3 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  const rawSetupState = /* @__PURE__ */ toRaw(setupState);
  const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
    if (isTemplateRefKey(refs, key)) {
      return false;
    }
    return hasOwn(rawSetupState, key);
  };
  const canSetRef = (ref22, key) => {
    if (key && isTemplateRefKey(refs, key)) {
      return false;
    }
    return true;
  };
  if (oldRef != null && oldRef !== ref3) {
    invalidatePendingSetRef(oldRawRef);
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (canSetSetupRef(oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (/* @__PURE__ */ isRef(oldRef)) {
      const oldRawRefAtom = oldRawRef;
      if (canSetRef(oldRef, oldRawRefAtom.k)) {
        oldRef.value = null;
      }
      if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
    }
  }
  if (isFunction(ref3)) {
    callWithErrorHandling(ref3, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref3);
    const _isRef = /* @__PURE__ */ isRef(ref3);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
          if (isUnmount) {
            isArray$1(existing) && remove(existing, refValue);
          } else {
            if (!isArray$1(existing)) {
              if (_isString) {
                refs[ref3] = [refValue];
                if (canSetSetupRef(ref3)) {
                  setupState[ref3] = refs[ref3];
                }
              } else {
                const newVal = [refValue];
                if (canSetRef(ref3, rawRef.k)) {
                  ref3.value = newVal;
                }
                if (rawRef.k) refs[rawRef.k] = newVal;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref3] = value;
          if (canSetSetupRef(ref3)) {
            setupState[ref3] = value;
          }
        } else if (_isRef) {
          if (canSetRef(ref3, rawRef.k)) {
            ref3.value = value;
          }
          if (rawRef.k) refs[rawRef.k] = value;
        } else ;
      };
      if (value) {
        const job = () => {
          doSet();
          pendingSetRefMap.delete(rawRef);
        };
        job.id = -1;
        pendingSetRefMap.set(rawRef, job);
        queuePostRenderEffect(job, parentSuspense);
      } else {
        invalidatePendingSetRef(rawRef);
        doSet();
      }
    }
  }
}
function invalidatePendingSetRef(rawRef) {
  const pendingSetRef = pendingSetRefMap.get(rawRef);
  if (pendingSetRef) {
    pendingSetRef.flags |= 8;
    pendingSetRefMap.delete(rawRef);
  }
}
getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  onUnmounted(() => {
    remove(keepAliveRoot[type], injected);
  }, target);
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
const onBeforeMount = createHook("bm");
const onMounted = createHook("m");
const onBeforeUpdate = createHook(
  "bu"
);
const onUpdated = createHook("u");
const onBeforeUnmount = createHook(
  "bum"
);
const onUnmounted = createHook("um");
const onServerPrefetch = createHook(
  "sp"
);
const onRenderTriggered = createHook("rtg");
const onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
const COMPONENTS = "components";
function resolveComponent(name, maybeSelfReference) {
  return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
}
const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
  const instance = currentRenderingInstance || currentInstance;
  if (instance) {
    const Component = instance.type;
    {
      const selfName = getComponentName(
        Component,
        false
      );
      if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
        return Component;
      }
    }
    const res = (
      // local registration
      // check instance[type] first which is resolved for options API
      resolve(instance[type] || Component[type], name) || // global registration
      resolve(instance.appContext[type], name)
    );
    if (!res && maybeSelfReference) {
      return Component;
    }
    return res;
  }
}
function resolve(registry, name) {
  return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache;
  const sourceIsArray = isArray$1(source);
  if (sourceIsArray || isString(source)) {
    const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
    let needsWrap = false;
    let isReadonlySource = false;
    if (sourceIsReactiveArray) {
      needsWrap = !/* @__PURE__ */ isShallow(source);
      isReadonlySource = /* @__PURE__ */ isReadonly(source);
      source = shallowReadArray(source);
    }
    ret = new Array(source.length);
    for (let i = 0, l = source.length; i < l; i++) {
      ret[i] = renderItem(
        needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i],
        i,
        void 0,
        cached
      );
    }
  } else if (typeof source === "number") {
    {
      ret = new Array(source);
      for (let i = 0; i < source; i++) {
        ret[i] = renderItem(i + 1, i, void 0, cached);
      }
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(
        source,
        (item, i) => renderItem(item, i, void 0, cached)
      );
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i];
        ret[i] = renderItem(source[key], key, i, cached);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
const getPublicInstance = (i) => {
  if (!i) return null;
  if (isStatefulComponent(i)) return getComponentPublicInstance(i);
  return getPublicInstance(i.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => i.props,
    $attrs: (i) => i.attrs,
    $slots: (i) => i.slots,
    $refs: (i) => i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $host: (i) => i.ce,
    $emit: (i) => i.emit,
    $options: (i) => resolveMergedOptions(i),
    $forceUpdate: (i) => i.f || (i.f = () => {
      queueJob(i.update);
    }),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => instanceWatch.bind(i)
  })
);
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
function normalizePropsOrEmits(props) {
  return isArray$1(props) ? props.reduce(
    (normalized, p2) => (normalized[p2] = null, normalized),
    {}
  ) : props;
}
let shouldCacheAccess = true;
function applyOptions(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook(options.beforeCreate, instance, "bc");
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = null;
  if (injectOptions) {
    resolveInjections(injectOptions, ctx, checkDuplicateProperties);
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction(methodHandler)) {
        {
          ctx[key] = methodHandler.bind(publicThis);
        }
      }
    }
  }
  if (dataOptions) {
    const data = dataOptions.call(publicThis, publicThis);
    if (!isObject(data)) ;
    else {
      instance.data = /* @__PURE__ */ reactive(data);
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
      const c = computed({
        get,
        set
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c.value,
        set: (v) => c.value = v
      });
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  if (provideOptions) {
    const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
    Reflect.ownKeys(provides).forEach((key) => {
      provide(key, provides[key]);
    });
  }
  if (created) {
    callHook(created, instance, "c");
  }
  function registerLifecycleHook(register, hook) {
    if (isArray$1(hook)) {
      hook.forEach((_hook) => register(_hook.bind(publicThis)));
    } else if (hook) {
      register(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray$1(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val,
          enumerable: true
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render && instance.render === NOOP) {
    instance.render = render;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components) instance.components = components;
  if (directives) instance.directives = directives;
  if (serverPrefetch) {
    markAsyncBoundary(instance);
  }
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
  if (isArray$1(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (/* @__PURE__ */ isRef(injected)) {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => injected.value,
        set: (v) => injected.value = v
      });
    } else {
      ctx[key] = injected;
    }
  }
}
function callHook(hook, instance, type) {
  callWithAsyncErrorHandling(
    isArray$1(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
    instance,
    type
  );
}
function createWatcher(raw, ctx, publicThis, key) {
  let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString(raw)) {
    const handler = ctx[raw];
    if (isFunction(handler)) {
      {
        watch(getter, handler);
      }
    }
  } else if (isFunction(raw)) {
    {
      watch(getter, raw.bind(publicThis));
    }
  } else if (isObject(raw)) {
    if (isArray$1(raw)) {
      raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
    } else {
      const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction(handler)) {
        watch(getter, handler, raw);
      }
    }
  } else ;
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    {
      resolved = base;
    }
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m) => mergeOptions$1(resolved, m, optionMergeStrategies, true)
      );
    }
    mergeOptions$1(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions$1(to, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions$1(to, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m) => mergeOptions$1(to, m, strats, true)
    );
  }
  for (const key in from) {
    if (asMixin && key === "expose") ;
    else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to[key] = strat ? strat(to[key], from[key]) : from[key];
    }
  }
  return to;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to, from) {
  if (!from) {
    return to;
  }
  if (!to) {
    return from;
  }
  return function mergedDataFn() {
    return extend(
      isFunction(to) ? to.call(this, this) : to,
      isFunction(from) ? from.call(this, this) : from
    );
  };
}
function mergeInject(to, from) {
  return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray$1(raw)) {
    const res = {};
    for (let i = 0; i < raw.length; i++) {
      res[raw[i]] = raw[i];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to, from) {
  return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
  return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
}
function mergeEmitsOrPropsOptions(to, from) {
  if (to) {
    if (isArray$1(to) && isArray$1(from)) {
      return [.../* @__PURE__ */ new Set([...to, ...from])];
    }
    return extend(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to),
      normalizePropsOrEmits(from != null ? from : {})
    );
  } else {
    return from;
  }
}
function mergeWatchOptions(to, from) {
  if (!to) return from;
  if (!from) return to;
  const merged = extend(/* @__PURE__ */ Object.create(null), to);
  for (const key in from) {
    merged[key] = mergeAsArray(to[key], from[key]);
  }
  return merged;
}
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = extend({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const pluginCleanupFns = [];
    let isMounted = false;
    const app = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin)) ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app, ...options);
        } else ;
        return app;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          }
        }
        return app;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (namespace === true) {
            namespace = "svg";
          } else if (namespace === false) {
            namespace = void 0;
          }
          {
            render(vnode, rootContainer, namespace);
          }
          isMounted = true;
          app._container = rootContainer;
          rootContainer.__vue_app__ = app;
          return getComponentPublicInstance(vnode.component);
        }
      },
      onUnmount(cleanupFn) {
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(
            pluginCleanupFns,
            app._instance,
            16
          );
          render(null, app._container);
          delete app._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app;
      },
      runWithContext(fn) {
        const lastApp = currentApp;
        currentApp = app;
        try {
          return fn();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app;
  };
}
let currentApp = null;
const getModelModifiers = (props, modelName) => {
  return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted) return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
  if (modifiers) {
    if (modifiers.trim) {
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    }
    if (modifiers.number) {
      args = rawArgs.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
const mixinEmitsCache = /* @__PURE__ */ new WeakMap();
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray$1(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2).replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const {
    type: Component,
    vnode,
    proxy,
    withProxy,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render,
    renderCache,
    props,
    data,
    setupState,
    ctx,
    inheritAttrs
  } = instance;
  const prev = setCurrentRenderingInstance(instance);
  let result;
  let fallthroughAttrs;
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      const thisProxy = false ? new Proxy(proxyToUse, {
        get(target, key, receiver) {
          warn$1(
            `Property '${String(
              key
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          );
          return Reflect.get(target, key, receiver);
        }
      }) : proxyToUse;
      result = normalizeVNode(
        render.call(
          thisProxy,
          proxyToUse,
          renderCache,
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          setupState,
          data,
          ctx
        )
      );
      fallthroughAttrs = attrs;
    } else {
      const render2 = Component;
      if (false) ;
      result = normalizeVNode(
        render2.length > 1 ? render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          false ? {
            get attrs() {
              markAttrsAccessed();
              return /* @__PURE__ */ shallowReadonly(attrs);
            },
            slots,
            emit: emit2
          } : { attrs, slots, emit: emit2 }
        ) : render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          null
        )
      );
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(err, instance, 1);
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(
            fallthroughAttrs,
            propsOptions
          );
        }
        root = cloneVNode(root, fallthroughAttrs, false, true);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root, null, false, true);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    setTransitionHooks(root, vnode.transition);
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i = 0; i < dynamicProps.length; i++) {
        const key = dynamicProps[i];
        if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i = 0; i < nextKeys.length; i++) {
    const key = nextKeys[i];
    if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
  const nextProp = nextProps[key];
  const prevProp = prevProps[key];
  if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
    return !looseEqual(nextProp, prevProp);
  }
  return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
  while (parent) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el;
      parent = parent.parent;
    } else {
      break;
    }
  }
  if (suspense && suspense.activeBranch === vnode) {
    suspense.vnode.el = el;
  }
}
const internalObjectProto = {};
const createInternalObject = () => Object.create(internalObjectProto);
const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = createInternalObject();
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = /* @__PURE__ */ toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16)
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i = 0; i < propsToUpdate.length; i++) {
        let key = propsToUpdate[i];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance.attrs, "set", "");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i = 0; i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      props[key] = resolvePropValue(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
      if (instance.ce) {
        instance.ce._setProp(key, value);
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
const mixinPropsCache = /* @__PURE__ */ new WeakMap();
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinPropsCache : appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys] = normalizePropsOptions(raw2, appContext, true);
      extend(normalized, props);
      if (keys) needCastKeys.push(...keys);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray$1(raw)) {
    for (let i = 0; i < raw.length; i++) {
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray$1(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray$1(propType)) {
          for (let index = 0; index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String") {
              shouldCastTrue = false;
            }
          }
        } else {
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        }
        prop[
          0
          /* shouldCast */
        ] = shouldCast;
        prop[
          1
          /* shouldCastTrue */
        ] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default")) {
          needCastKeys.push(normalizedKey);
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  }
  return false;
}
const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
const normalizeSlotValue = (value) => isArray$1(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot$1 = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false) ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key)) continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot$1(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const assignSlots = (slots, children, optimized) => {
  for (const key in children) {
    if (optimized || !isInternalKey(key)) {
      slots[key] = children[key];
    }
  }
};
const initSlots = (instance, children, optimized) => {
  const slots = instance.slots = createInternalObject();
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      assignSlots(slots, children, optimized);
      if (optimized) {
        def(slots, "_", type, true);
      }
    } else {
      normalizeObjectSlots(children, slots);
    }
  } else if (children) {
    normalizeVNodeSlots(instance, children);
  }
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        assignSlots(slots, children, optimized);
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
        delete slots[key];
      }
    }
  }
};
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const {
    insert: hostInsert,
    remove: hostRemove,
    patchProp: hostPatchProp,
    createElement: hostCreateElement,
    createText: hostCreateText,
    createComment: hostCreateComment,
    setText: hostSetText,
    setElementText: hostSetElementText,
    parentNode: hostParentNode,
    nextSibling: hostNextSibling,
    setScopeId: hostSetScopeId = NOOP,
    insertStaticContent: hostInsertStaticContent
  } = options;
  const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
    if (n1 === n2) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n2)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n2.patchFlag === -2) {
      optimized = false;
      n2.dynamicChildren = null;
    }
    const { type, ref: ref3, shapeFlag } = n2;
    switch (type) {
      case Text:
        processText(n1, n2, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n2, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n2, container, anchor, namespace);
        }
        break;
      case Fragment:
        processFragment(
          n1,
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        break;
      default:
        if (shapeFlag & 1) {
          processElement(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 6) {
          processComponent(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 64) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else if (shapeFlag & 128) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else ;
    }
    if (ref3 != null && parentComponent) {
      setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
    } else if (ref3 == null && n1 && n1.ref != null) {
      setRef(n1.ref, null, parentSuspense, n1, true);
    }
  };
  const processText = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateText(n2.children),
        container,
        anchor
      );
    } else {
      const el = n2.el = n1.el;
      if (n2.children !== n1.children) {
        hostSetText(el, n2.children);
      }
    }
  };
  const processCommentNode = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateComment(n2.children || ""),
        container,
        anchor
      );
    } else {
      n2.el = n1.el;
    }
  };
  const mountStaticNode = (n2, container, anchor, namespace) => {
    [n2.el, n2.anchor] = hostInsertStaticContent(
      n2.children,
      container,
      anchor,
      namespace,
      n2.el,
      n2.anchor
    );
  };
  const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostInsert(el, container, nextSibling);
      el = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el, anchor }) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostRemove(el);
      el = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    if (n2.type === "svg") {
      namespace = "svg";
    } else if (n2.type === "math") {
      namespace = "mathml";
    }
    if (n1 == null) {
      mountElement(
        n2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
      try {
        if (customElement) {
          customElement._beginPatch();
        }
        patchElement(
          n1,
          n2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } finally {
        if (customElement) {
          customElement._endPatch();
        }
      }
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let el;
    let vnodeHook;
    const { props, shapeFlag, transition, dirs } = vnode;
    el = vnode.el = hostCreateElement(
      vnode.type,
      namespace,
      props && props.is,
      props
    );
    if (shapeFlag & 8) {
      hostSetElementText(el, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(
        vnode.children,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(vnode, namespace),
        slotScopeIds,
        optimized
      );
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el, key, null, props[key], namespace, parentComponent);
        }
      }
      if ("value" in props) {
        hostPatchProp(el, "value", null, props.value, namespace);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = needTransition(parentSuspense, transition);
    if (needCallTransitionHooks) {
      transition.beforeEnter(el);
    }
    hostInsert(el, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        try {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        } finally {
        }
      }, parentSuspense);
    }
  };
  const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el, scopeId);
    }
    if (slotScopeIds) {
      for (let i = 0; i < slotScopeIds.length; i++) {
        hostSetScopeId(el, slotScopeIds[i]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
        const parentVNode = parentComponent.vnode;
        setScopeId(
          el,
          parentVNode,
          parentVNode.scopeId,
          parentVNode.slotScopeIds,
          parentComponent.parent
        );
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
    for (let i = start; i < children.length; i++) {
      const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
      patch(
        null,
        child,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
  };
  const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const el = n2.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n2;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n2.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
      hostSetElementText(el, "");
    }
    if (dynamicChildren) {
      patchBlockChildren(
        n1.dynamicChildren,
        dynamicChildren,
        el,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds
      );
    } else if (!optimized) {
      patchChildren(
        n1,
        n2,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds,
        false
      );
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el, "class", null, newProps.class, namespace);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n2.dynamicProps;
          for (let i = 0; i < propsToUpdate.length; i++) {
            const key = propsToUpdate[i];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el, key, prev, next, namespace, parentComponent);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n2.children) {
          hostSetElementText(el, n2.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el, oldProps, newProps, parentComponent, namespace);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
        dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
    for (let i = 0; i < newChildren.length; i++) {
      const oldVNode = oldChildren[i];
      const newVNode = newChildren[i];
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldVNode.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldVNode.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(
        oldVNode,
        newVNode,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        true
      );
    }
  };
  const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(
              el,
              key,
              oldProps[key],
              null,
              namespace,
              parentComponent
            );
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key)) continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el, key, prev, next, namespace, parentComponent);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
      }
    }
  };
  const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(
        // #10007
        // such fragment like `<></>` will be compiled into
        // a fragment which doesn't have a children.
        // In this case fallback to an empty array
        n2.children || [],
        container,
        fragmentEndAnchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          container,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n2.key != null || parentComponent && n2 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n2,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(
          n1,
          n2,
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    }
  };
  const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    n2.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n2.shapeFlag & 512) {
        parentComponent.ctx.activate(
          n2,
          container,
          anchor,
          namespace,
          optimized
        );
      } else {
        mountComponent(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          optimized
        );
      }
    } else {
      updateComponent(n1, n2, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
    const instance = initialVNode.component = createComponentInstance(
      initialVNode,
      parentComponent,
      parentSuspense
    );
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance, false, optimized);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
        initialVNode.placeholder = placeholder.el;
      }
    } else {
      setupRenderEffect(
        instance,
        initialVNode,
        container,
        anchor,
        parentSuspense,
        namespace,
        optimized
      );
    }
  };
  const updateComponent = (n1, n2, optimized) => {
    const instance = n2.component = n1.component;
    if (shouldUpdateComponent(n1, n2, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        updateComponentPreRender(instance, n2, optimized);
        return;
      } else {
        instance.next = n2;
        instance.update();
      }
    } else {
      n2.el = n1.el;
      instance.vnode = n2;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el, props } = initialVNode;
        const { bm, m, parent, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
        }
        toggleRecurse(instance, true);
        {
          if (root.ce && root.ce._hasShadowRoot()) {
            root.ce._injectChildStyle(
              type,
              instance.parent ? instance.parent.type : void 0
            );
          }
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(
            null,
            subTree,
            container,
            anchor,
            instance,
            parentSuspense,
            namespace
          );
          initialVNode.el = subTree.el;
        }
        if (m) {
          queuePostRenderEffect(m, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u, parent, vnode } = instance;
        {
          const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
          if (nonHydratedAsyncRoot) {
            if (next) {
              next.el = vnode.el;
              updateComponentPreRender(instance, next, optimized);
            }
            nonHydratedAsyncRoot.asyncDep.then(() => {
              queuePostRenderEffect(() => {
                if (!instance.isUnmounted) update();
              }, parentSuspense);
            });
            return;
          }
        }
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport
          hostParentNode(prevTree.el),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          namespace
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u) {
          queuePostRenderEffect(u, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, next, vnode),
            parentSuspense
          );
        }
      }
    };
    instance.scope.on();
    const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
    instance.scope.off();
    const update = instance.update = effect2.run.bind(effect2);
    const job = instance.job = effect2.runIfDirty.bind(effect2);
    job.i = instance;
    job.id = instance.uid;
    effect2.scheduler = () => queueJob(job);
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs(instance);
    resetTracking();
  };
  const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c2 = n2.children;
    const { patchFlag, shapeFlag } = n2;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c2 !== c1) {
        hostSetElementText(container, c2);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c2 = c2 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c2.length;
    const commonLength = Math.min(oldLength, newLength);
    let i;
    for (i = 0; i < commonLength; i++) {
      const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      patch(
        c1[i],
        nextChild,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
    if (oldLength > newLength) {
      unmountChildren(
        c1,
        parentComponent,
        parentSuspense,
        true,
        false,
        commonLength
      );
    } else {
      mountChildren(
        c2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized,
        commonLength
      );
    }
  };
  const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let i = 0;
    const l2 = c2.length;
    let e1 = c1.length - 1;
    let e2 = l2 - 1;
    while (i <= e1 && i <= e2) {
      const n1 = c1[i];
      const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      i++;
    }
    while (i <= e1 && i <= e2) {
      const n1 = c1[e1];
      const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      e1--;
      e2--;
    }
    if (i > e1) {
      if (i <= e2) {
        const nextPos = e2 + 1;
        const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
        while (i <= e2) {
          patch(
            null,
            c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          i++;
        }
      }
    } else if (i > e2) {
      while (i <= e1) {
        unmount(c1[i], parentComponent, parentSuspense, true);
        i++;
      }
    } else {
      const s1 = i;
      const s2 = i;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i = s2; i <= e2; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i);
        }
      }
      let j;
      let patched = 0;
      const toBePatched = e2 - s2 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
      for (i = s1; i <= e1; i++) {
        const prevChild = c1[i];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j = s2; j <= e2; j++) {
            if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
              newIndex = j;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s2] = i + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(
            prevChild,
            c2[newIndex],
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j = increasingNewIndexSequence.length - 1;
      for (i = toBePatched - 1; i >= 0; i--) {
        const nextIndex = s2 + i;
        const nextChild = c2[nextIndex];
        const anchorVNode = c2[nextIndex + 1];
        const anchor = nextIndex + 1 < l2 ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
        ) : parentAnchor;
        if (newIndexToOldIndexMap[i] === 0) {
          patch(
            null,
            nextChild,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (moved) {
          if (j < 0 || i !== increasingNewIndexSequence[j]) {
            move(nextChild, container, anchor, 2);
          } else {
            j--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el, container, anchor);
      for (let i = 0; i < children.length; i++) {
        move(children[i], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition2) {
      if (moveType === 0) {
        transition.beforeEnter(el);
        hostInsert(el, container, anchor);
        queuePostRenderEffect(() => transition.enter(el), parentSuspense);
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove22 = () => {
          if (vnode.ctx.isUnmounted) {
            hostRemove(el);
          } else {
            hostInsert(el, container, anchor);
          }
        };
        const performLeave = () => {
          if (el._isLeaving) {
            el[leaveCbKey](
              true
              /* cancelled */
            );
          }
          leave(el, () => {
            remove22();
            afterLeave && afterLeave();
          });
        };
        if (delayLeave) {
          delayLeave(el, remove22, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const {
      type,
      props,
      ref: ref3,
      children,
      dynamicChildren,
      shapeFlag,
      patchFlag,
      dirs,
      cacheIndex,
      memo
    } = vnode;
    if (patchFlag === -2) {
      optimized = false;
    }
    if (ref3 != null) {
      pauseTracking();
      setRef(ref3, null, parentSuspense, vnode, true);
      resetTracking();
    }
    if (cacheIndex != null) {
      parentComponent.renderCache[cacheIndex] = void 0;
    }
    if (shapeFlag & 256) {
      parentComponent.ctx.deactivate(vnode);
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(
          vnode,
          parentComponent,
          parentSuspense,
          internals,
          doRemove
        );
      } else if (dynamicChildren && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(
          dynamicChildren,
          parentComponent,
          parentSuspense,
          false,
          true
        );
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    const shouldInvalidateMemo = memo != null && cacheIndex == null;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        if (shouldInvalidateMemo) {
          vnode.el = null;
        }
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el, anchor, transition } = vnode;
    if (type === Fragment) {
      {
        removeFragment(el, anchor);
      }
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      return;
    }
    const performRemove = () => {
      hostRemove(el);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const performLeave = () => leave(el, performRemove);
      if (delayLeave) {
        delayLeave(vnode.el, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, job, subTree, um, m, a } = instance;
    invalidateMount(m);
    invalidateMount(a);
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (job) {
      job.flags |= 8;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    queuePostRenderEffect(() => {
      instance.isUnmounted = true;
    }, parentSuspense);
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
    for (let i = start; i < children.length; i++) {
      unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    const el = hostNextSibling(vnode.anchor || vnode.el);
    const teleportEnd = el && el[TeleportEndKey];
    return teleportEnd ? hostNextSibling(teleportEnd) : el;
  };
  let isFlushing = false;
  const render = (vnode, container, namespace) => {
    let instance;
    if (vnode == null) {
      if (container._vnode) {
        unmount(container._vnode, null, null, true);
        instance = container._vnode.component;
      }
    } else {
      patch(
        container._vnode || null,
        vnode,
        container,
        null,
        null,
        null,
        namespace
      );
    }
    container._vnode = vnode;
    if (!isFlushing) {
      isFlushing = true;
      flushPreFlushCbs(instance);
      flushPostFlushCbs();
      isFlushing = false;
    }
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  return {
    render,
    hydrate,
    createApp: createAppAPI(render)
  };
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
  return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect: effect2, job }, allowed) {
  if (allowed) {
    effect2.flags |= 32;
    job.flags |= 4;
  } else {
    effect2.flags &= -33;
    job.flags &= -5;
  }
}
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n2.children;
  if (isArray$1(ch1) && isArray$1(ch2)) {
    for (let i = 0; i < ch1.length; i++) {
      const c1 = ch1[i];
      let c2 = ch2[i];
      if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
        if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
          c2 = ch2[i] = cloneIfMounted(ch2[i]);
          c2.el = c1.el;
        }
        if (!shallow && c2.patchFlag !== -2)
          traverseStaticChildren(c1, c2);
      }
      if (c2.type === Text) {
        if (c2.patchFlag === -1) {
          c2 = ch2[i] = cloneIfMounted(c2);
        }
        c2.el = c1.el;
      }
      if (c2.type === Comment && !c2.el) {
        c2.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p2 = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0; i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p2[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI) {
          u = c + 1;
        } else {
          v = c;
        }
      }
      if (arrI < arr[result[u]]) {
        if (u > 0) {
          p2[i] = result[u - 1];
        }
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p2[v];
  }
  return result;
}
function locateNonHydratedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateNonHydratedAsyncRoot(subComponent);
    }
  }
}
function invalidateMount(hooks) {
  if (hooks) {
    for (let i = 0; i < hooks.length; i++)
      hooks[i].flags |= 8;
  }
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
  if (anchorVnode.placeholder) {
    return anchorVnode.placeholder;
  }
  const instance = anchorVnode.component;
  if (instance) {
    return resolveAsyncComponentPlaceholder(instance.subTree);
  }
  return null;
}
const isSuspense = (type) => type.__isSuspense;
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray$1(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
const Text = /* @__PURE__ */ Symbol.for("v-txt");
const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
const Static = /* @__PURE__ */ Symbol.for("v-stc");
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce) {
    currentBlock.hasOnce = true;
  }
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(
    createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      true
    )
  );
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(
    createVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      true
    )
  );
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  return n1.type === n2.type && n1.key === n2.key;
}
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({
  ref: ref3,
  ref_key,
  ref_for
}) => {
  if (typeof ref3 === "number") {
    ref3 = "" + ref3;
  }
  return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      if (cloned.shapeFlag & 6) {
        currentBlock[currentBlock.indexOf(type)] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (/* @__PURE__ */ isProxy(style) && !isArray$1(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    isBlockNode,
    true
  );
}
function guardReactiveProps(props) {
  if (!props) return null;
  return /* @__PURE__ */ isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref: ref3, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref3 ? isArray$1(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref3,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce
  };
  if (transition && cloneTransition) {
    setTransitionHooks(
      cloned,
      transition.clone(cloned)
    );
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
  const vnode = createVNode(Static, null, content);
  vnode.staticCount = numberOfNodes;
  return vnode;
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray$1(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (isVNode(child)) {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray$1(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0; i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray$1(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !isModelListener(key)) {
          ret[key] = incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = createAppContext();
let uid = 0;
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    ids: parent ? parent.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
  isSSR && setInSSRSetupState(isSSR);
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children, optimized || isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
  const { setup } = Component;
  if (setup) {
    pauseTracking();
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        instance.props,
        setupContext
      ]
    );
    const isAsyncSetup = isPromise(setupResult);
    resetTracking();
    reset();
    if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
      markAsyncBoundary(instance);
    }
    if (isAsyncSetup) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          handleSetupResult(instance, resolvedResult);
        }).catch((e) => {
          handleError(e, instance, 0);
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult);
    }
  } else {
    finishComponentSetup(instance);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else ;
  finishComponentSetup(instance);
}
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    instance.render = Component.render || NOOP;
  }
  {
    const reset = setCurrentInstance(instance);
    pauseTracking();
    try {
      applyOptions(instance);
    } finally {
      resetTracking();
      reset();
    }
  }
}
const attrsProxyHandlers = {
  get(target, key) {
    track(target, "get", "");
    return target[key];
  }
};
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  {
    return {
      attrs: new Proxy(instance.attrs, attrsProxyHandlers),
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
const classifyRE = /(?:^|[-_])\w/g;
const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  const c = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c;
};
function h(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l = arguments.length;
    if (l === 2) {
      if (isObject(propsOrChildren) && !isArray$1(propsOrChildren)) {
        if (isVNode(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l === 3 && isVNode(children)) {
        children = [children];
      }
      return createVNode(type, propsOrChildren, children);
    }
  } finally {
    setBlockTracking(1);
  }
}
const version = "3.5.33";
/**
* @vue/runtime-dom v3.5.33
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let policy = void 0;
const tt = typeof window !== "undefined" && window.trustedTypes;
if (tt) {
  try {
    policy = /* @__PURE__ */ tt.createPolicy("vue", {
      createHTML: (val) => val
    });
  } catch (e) {
  }
}
const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
const svgNS = "http://www.w3.org/2000/svg";
const mathmlNS = "http://www.w3.org/1998/Math/MathML";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
    }
  },
  createElement: (tag, namespace, is, props) => {
    const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
    if (tag === "select" && props && props.multiple != null) {
      el.setAttribute("multiple", props.multiple);
    }
    return el;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el, text) => {
    el.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el, id) {
    el.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent, anchor, namespace, start, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent.insertBefore(start.cloneNode(true), anchor);
        if (start === end || !(start = start.nextSibling)) break;
      }
    } else {
      templateContainer.innerHTML = unsafeToTrustedHTML(
        namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
      );
      const template = templateContainer.content;
      if (namespace === "svg" || namespace === "mathml") {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
    ];
  }
};
const vtcKey = /* @__PURE__ */ Symbol("_vtc");
function patchClass(el, value, isSVG) {
  const transitionClasses = el[vtcKey];
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el.removeAttribute("class");
  } else if (isSVG) {
    el.setAttribute("class", value);
  } else {
    el.className = value;
  }
}
const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
const displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev) {
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      } else {
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      }
    }
    for (const key in next) {
      if (key === "display") {
        hasControlledDisplay = true;
      }
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(
          el,
          key,
          !isString(prev) && prev ? prev[key] : void 0,
          value
        )) {
          setStyle(style, key, value);
        }
      } else {
        setStyle(style, key, "");
      }
    }
  } else {
    if (isCssString) {
      if (prev !== next) {
        const cssVarText = style[CSS_VAR_TEXT];
        if (cssVarText) {
          next += ";" + cssVarText;
        }
        style.cssText = next;
        hasControlledDisplay = displayRE.test(next);
      }
    } else if (prev) {
      el.removeAttribute("style");
    }
  }
  if (vShowOriginalDisplay in el) {
    el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    if (el[vShowHidden]) {
      style.display = "none";
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray$1(val)) {
    val.forEach((v) => setStyle(style, name, v));
  } else {
    if (val == null) val = "";
    if (name.startsWith("--")) {
      style.setProperty(name, val);
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(
          hyphenate(prefixed),
          val.replace(importantRE, ""),
          "important"
        );
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i = 0; i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
  return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(
        key,
        isBoolean ? "" : isSymbol(value) ? String(value) : value
      );
    }
  }
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
  if (key === "innerHTML" || key === "textContent") {
    if (value != null) {
      el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
    }
    return;
  }
  const tag = el.tagName;
  if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
  !tag.includes("-")) {
    const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
    const newValue = value == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      el.type === "checkbox" ? "on" : ""
    ) : String(value);
    if (oldValue !== newValue || !("_value" in el)) {
      el.value = newValue;
    }
    if (value == null) {
      el.removeAttribute(key);
    }
    el._value = value;
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e) {
  }
  needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
  el.removeEventListener(event, handler, options);
}
const veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
  const invokers = el[veiKey] || (el[veiKey] = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(
        nextValue,
        instance
      );
      addEventListener(el, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  if (optionsModifierRE.test(name)) {
    options = {};
    let m;
    while (m = name.match(optionsModifierRE)) {
      name = name.slice(0, name.length - m[0].length);
      options[m[0].toLowerCase()] = true;
    }
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e) => {
    if (!e._vts) {
      e._vts = Date.now();
    } else if (e._vts <= invoker.attached) {
      return;
    }
    callWithAsyncErrorHandling(
      patchStopImmediatePropagation(e, invoker.value),
      instance,
      5,
      [e]
    );
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
function patchStopImmediatePropagation(e, value) {
  if (isArray$1(value)) {
    const originalStop = e.stopImmediatePropagation;
    e.stopImmediatePropagation = () => {
      originalStop.call(e);
      e._stopped = true;
    };
    return value.map(
      (fn) => (e2) => !e2._stopped && fn && fn(e2)
    );
  } else {
    return value;
  }
}
const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
  const isSVG = namespace === "svg";
  if (key === "class") {
    patchClass(el, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
    patchDOMProp(el, key, nextValue);
    if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
      patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
    }
  } else if (
    // #11081 force set props for possible async custom element
    el._isVueCE && // #12408 check if it's declared prop or it's async custom element
    (shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
    el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
  ) {
    patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
  } else {
    if (key === "true-value") {
      el._trueValue = nextValue;
    } else if (key === "false-value") {
      el._falseValue = nextValue;
    }
    patchAttr(el, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el && isNativeOn(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
    return false;
  }
  if (key === "sandbox" && el.tagName === "IFRAME") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el.tagName === "TEXTAREA") {
    return false;
  }
  if (key === "width" || key === "height") {
    const tag = el.tagName;
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
      return false;
    }
  }
  if (isNativeOn(key) && isString(value)) {
    return false;
  }
  return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
  const props = (
    // @ts-expect-error _def is private
    el._def.props
  );
  if (!props) {
    return false;
  }
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
const getModelAssigner = (vnode) => {
  const fn = vnode.props["onUpdate:modelValue"] || false;
  return isArray$1(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
  e.target.composing = true;
}
function onCompositionEnd(e) {
  const target = e.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
const assignKey = /* @__PURE__ */ Symbol("_assign");
function castValue(value, trim, number) {
  if (trim) value = value.trim();
  if (number) value = looseToNumber(value);
  return value;
}
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    const castToNumber = number || vnode.props && vnode.props.type === "number";
    addEventListener(el, lazy ? "change" : "input", (e) => {
      if (e.target.composing) return;
      el[assignKey](castValue(el.value, trim, castToNumber));
    });
    if (trim || castToNumber) {
      addEventListener(el, "change", () => {
        el.value = castValue(el.value, trim, castToNumber);
      });
    }
    if (!lazy) {
      addEventListener(el, "compositionstart", onCompositionStart);
      addEventListener(el, "compositionend", onCompositionEnd);
      addEventListener(el, "change", onCompositionEnd);
    }
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(el, { value }) {
    el.value = value == null ? "" : value;
  },
  beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    if (el.composing) return;
    const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
    const newValue = value == null ? "" : value;
    if (elValue === newValue) {
      return;
    }
    const rootNode = el.getRootNode();
    if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
      if (lazy && value === oldValue) {
        return;
      }
      if (trim && el.value.trim() === newValue) {
        return;
      }
    }
    el.value = newValue;
  }
};
const vModelCheckbox = {
  // #4096 array checkboxes need to be deep traversed
  deep: true,
  created(el, _, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      const modelValue = el._modelValue;
      const elementValue = getValue(el);
      const checked = el.checked;
      const assign2 = el[assignKey];
      if (isArray$1(modelValue)) {
        const index = looseIndexOf(modelValue, elementValue);
        const found = index !== -1;
        if (checked && !found) {
          assign2(modelValue.concat(elementValue));
        } else if (!checked && found) {
          const filtered = [...modelValue];
          filtered.splice(index, 1);
          assign2(filtered);
        }
      } else if (isSet(modelValue)) {
        const cloned = new Set(modelValue);
        if (checked) {
          cloned.add(elementValue);
        } else {
          cloned.delete(elementValue);
        }
        assign2(cloned);
      } else {
        assign2(getCheckboxValue(el, checked));
      }
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: setChecked,
  beforeUpdate(el, binding, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    setChecked(el, binding, vnode);
  }
};
function setChecked(el, { value, oldValue }, vnode) {
  el._modelValue = value;
  let checked;
  if (isArray$1(value)) {
    checked = looseIndexOf(value, vnode.props.value) > -1;
  } else if (isSet(value)) {
    checked = value.has(vnode.props.value);
  } else {
    if (value === oldValue) return;
    checked = looseEqual(value, getCheckboxValue(el, true));
  }
  if (el.checked !== checked) {
    el.checked = checked;
  }
}
const vModelSelect = {
  // <select multiple> value need to be deep traversed
  deep: true,
  created(el, { value, modifiers: { number } }, vnode) {
    const isSetModel = isSet(value);
    addEventListener(el, "change", () => {
      const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map(
        (o) => number ? looseToNumber(getValue(o)) : getValue(o)
      );
      el[assignKey](
        el.multiple ? isSetModel ? new Set(selectedVal) : selectedVal : selectedVal[0]
      );
      el._assigning = true;
      nextTick(() => {
        el._assigning = false;
      });
    });
    el[assignKey] = getModelAssigner(vnode);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(el, { value }) {
    setSelected(el, value);
  },
  beforeUpdate(el, _binding, vnode) {
    el[assignKey] = getModelAssigner(vnode);
  },
  updated(el, { value }) {
    if (!el._assigning) {
      setSelected(el, value);
    }
  }
};
function setSelected(el, value) {
  const isMultiple = el.multiple;
  const isArrayValue = isArray$1(value);
  if (isMultiple && !isArrayValue && !isSet(value)) {
    return;
  }
  for (let i = 0, l = el.options.length; i < l; i++) {
    const option = el.options[i];
    const optionValue = getValue(option);
    if (isMultiple) {
      if (isArrayValue) {
        const optionType = typeof optionValue;
        if (optionType === "string" || optionType === "number") {
          option.selected = value.some((v) => String(v) === String(optionValue));
        } else {
          option.selected = looseIndexOf(value, optionValue) > -1;
        }
      } else {
        option.selected = value.has(optionValue);
      }
    } else if (looseEqual(getValue(option), value)) {
      if (el.selectedIndex !== i) el.selectedIndex = i;
      return;
    }
  }
  if (!isMultiple && el.selectedIndex !== -1) {
    el.selectedIndex = -1;
  }
}
function getValue(el) {
  return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
  const key = checked ? "_trueValue" : "_falseValue";
  return key in el ? el[key] : checked;
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
};
const withModifiers = (fn, modifiers) => {
  if (!fn) return fn;
  const cache = fn._withMods || (fn._withMods = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
    for (let i = 0; i < modifiers.length; i++) {
      const guard = modifierGuards[modifiers[i]];
      if (guard && guard(event, modifiers)) return;
    }
    return fn(event, ...args);
  }));
};
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const createApp = ((...args) => {
  const app = ensureRenderer().createApp(...args);
  const { mount } = app;
  app.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container) return;
    const component = app._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    if (container.nodeType === 1) {
      container.textContent = "";
    }
    const proxy = mount(container, false, resolveRootNamespace(container));
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app;
});
function resolveRootNamespace(container) {
  if (container instanceof SVGElement) {
    return "svg";
  }
  if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
    return "mathml";
  }
}
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
async function llamar(metodo, url, datos) {
  const opciones = {
    method: metodo,
    credentials: "include",
    headers: { "Content-Type": "application/json" }
  };
  if (datos !== void 0) {
    opciones.body = JSON.stringify(datos);
  }
  const r = await fetch(url, opciones);
  let body = null;
  const tipo = r.headers.get("content-type") || "";
  if (tipo.includes("application/json")) {
    body = await r.json();
  } else if (r.status !== 204) {
    body = await r.text();
  }
  if (!r.ok) {
    const err = new Error((body == null ? void 0 : body.error) || `Error ${r.status}`);
    err.status = r.status;
    err.detalles = body == null ? void 0 : body.detalles;
    throw err;
  }
  return body;
}
const api = {
  get: (url) => llamar("GET", url),
  post: (url, datos) => llamar("POST", url, datos),
  put: (url, datos) => llamar("PUT", url, datos),
  del: (url) => llamar("DELETE", url)
};
const estado = /* @__PURE__ */ reactive({
  usuario: null,
  cargandoUsuario: true,
  toasts: []
});
let proximoIdToast = 1;
function notificar(mensaje, tipo = "info", duracion = 4e3) {
  const id = proximoIdToast++;
  estado.toasts.push({ id, mensaje, tipo });
  if (duracion > 0) {
    setTimeout(() => quitarToast(id), duracion);
  }
}
function notificarError(err) {
  const mensaje = (err == null ? void 0 : err.message) || "Error inesperado";
  notificar(mensaje, "error", 5e3);
}
function quitarToast(id) {
  const i = estado.toasts.findIndex((t) => t.id === id);
  if (i !== -1) estado.toasts.splice(i, 1);
}
async function cargarUsuarioActual() {
  try {
    const data = await api.get("/api/auth/yo");
    estado.usuario = data.usuario;
  } catch (err) {
    estado.usuario = null;
  } finally {
    estado.cargandoUsuario = false;
  }
}
async function iniciarSesion(email, password) {
  const data = await api.post("/api/auth/login", { email, password });
  estado.usuario = data.usuario;
  return data.usuario;
}
async function cerrarSesion() {
  try {
    await api.post("/api/auth/logout");
  } finally {
    estado.usuario = null;
  }
}
function esAdmin() {
  var _a;
  return ((_a = estado.usuario) == null ? void 0 : _a.rol) === "admin";
}
function esGestor() {
  var _a, _b;
  return ((_a = estado.usuario) == null ? void 0 : _a.rol) === "gestor" || ((_b = estado.usuario) == null ? void 0 : _b.rol) === "admin";
}
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _hoisted_1$l = { class: "toasts" };
const _hoisted_2$k = ["onClick"];
const _sfc_main$m = {
  __name: "Toasts",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$l, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(estado).toasts, (t) => {
          return openBlock(), createElementBlock("div", {
            key: t.id,
            class: normalizeClass(["toast", "toast-" + t.tipo])
          }, [
            createBaseVNode("span", null, toDisplayString(t.mensaje), 1),
            createBaseVNode("button", {
              class: "cerrar",
              onClick: ($event) => unref(quitarToast)(t.id),
              "aria-label": "Cerrar"
            }, "×", 8, _hoisted_2$k)
          ], 2);
        }), 128))
      ]);
    };
  }
};
const Toasts = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-25d88c69"]]);
const _sfc_main$l = {
  __name: "App",
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(_component_router_view),
        createVNode(Toasts)
      ], 64);
    };
  }
};
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const isBrowser = typeof document !== "undefined";
function isRouteComponent(component) {
  return typeof component === "object" || "displayName" in component || "props" in component || "__vccOpts" in component;
}
function isESModule(obj) {
  return obj.__esModule || obj[Symbol.toStringTag] === "Module" || obj.default && isRouteComponent(obj.default);
}
const assign = Object.assign;
function applyToParams(fn, params) {
  const newParams = {};
  for (const key in params) {
    const value = params[key];
    newParams[key] = isArray(value) ? value.map(fn) : fn(value);
  }
  return newParams;
}
const noop = () => {
};
const isArray = Array.isArray;
function mergeOptions(defaults, partialOptions) {
  const options = {};
  for (const key in defaults) options[key] = key in partialOptions ? partialOptions[key] : defaults[key];
  return options;
}
const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_CARET_RE = /%5E/g;
const ENC_BACKTICK_RE = /%60/g;
const ENC_CURLY_OPEN_RE = /%7B/g;
const ENC_PIPE_RE = /%7C/g;
const ENC_CURLY_CLOSE_RE = /%7D/g;
const ENC_SPACE_RE = /%20/g;
function commonEncode(text) {
  return text == null ? "" : encodeURI("" + text).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]");
}
function encodeHash(text) {
  return commonEncode(text).replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryValue(text) {
  return commonEncode(text).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return commonEncode(text).replace(HASH_RE, "%23").replace(IM_RE, "%3F");
}
function encodeParam(text) {
  return encodePath(text).replace(SLASH_RE, "%2F");
}
function decode(text) {
  if (text == null) return null;
  try {
    return decodeURIComponent("" + text);
  } catch (err) {
  }
  return "" + text;
}
const TRAILING_SLASH_RE = /\/$/;
const removeTrailingSlash = (path) => path.replace(TRAILING_SLASH_RE, "");
function parseURL(parseQuery$1, location2, currentLocation = "/") {
  let path, query = {}, searchString = "", hash = "";
  const hashPos = location2.indexOf("#");
  let searchPos = location2.indexOf("?");
  searchPos = hashPos >= 0 && searchPos > hashPos ? -1 : searchPos;
  if (searchPos >= 0) {
    path = location2.slice(0, searchPos);
    searchString = location2.slice(searchPos, hashPos > 0 ? hashPos : location2.length);
    query = parseQuery$1(searchString.slice(1));
  }
  if (hashPos >= 0) {
    path = path || location2.slice(0, hashPos);
    hash = location2.slice(hashPos, location2.length);
  }
  path = resolveRelativePath(path != null ? path : location2, currentLocation);
  return {
    fullPath: path + searchString + hash,
    path,
    query,
    hash: decode(hash)
  };
}
function stringifyURL(stringifyQuery$1, location2) {
  const query = location2.query ? stringifyQuery$1(location2.query) : "";
  return location2.path + (query && "?") + query + (location2.hash || "");
}
function stripBase(pathname, base) {
  if (!base || !pathname.toLowerCase().startsWith(base.toLowerCase())) return pathname;
  return pathname.slice(base.length) || "/";
}
function isSameRouteLocation(stringifyQuery$1, a, b) {
  const aLastIndex = a.matched.length - 1;
  const bLastIndex = b.matched.length - 1;
  return aLastIndex > -1 && aLastIndex === bLastIndex && isSameRouteRecord(a.matched[aLastIndex], b.matched[bLastIndex]) && isSameRouteLocationParams(a.params, b.params) && stringifyQuery$1(a.query) === stringifyQuery$1(b.query) && a.hash === b.hash;
}
function isSameRouteRecord(a, b) {
  return (a.aliasOf || a) === (b.aliasOf || b);
}
function isSameRouteLocationParams(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (var key in a) if (!isSameRouteLocationParamsValue(a[key], b[key])) return false;
  return true;
}
function isSameRouteLocationParamsValue(a, b) {
  return isArray(a) ? isEquivalentArray(a, b) : isArray(b) ? isEquivalentArray(b, a) : (a == null ? void 0 : a.valueOf()) === (b == null ? void 0 : b.valueOf());
}
function isEquivalentArray(a, b) {
  return isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function resolveRelativePath(to, from) {
  if (to.startsWith("/")) return to;
  if (!to) return from;
  const fromSegments = from.split("/");
  const toSegments = to.split("/");
  const lastToSegment = toSegments[toSegments.length - 1];
  if (lastToSegment === ".." || lastToSegment === ".") toSegments.push("");
  let position = fromSegments.length - 1;
  let toPosition;
  let segment;
  for (toPosition = 0; toPosition < toSegments.length; toPosition++) {
    segment = toSegments[toPosition];
    if (segment === ".") continue;
    if (segment === "..") {
      if (position > 1) position--;
    } else break;
  }
  return fromSegments.slice(0, position).join("/") + "/" + toSegments.slice(toPosition).join("/");
}
const START_LOCATION_NORMALIZED = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
let NavigationType = /* @__PURE__ */ (function(NavigationType$1) {
  NavigationType$1["pop"] = "pop";
  NavigationType$1["push"] = "push";
  return NavigationType$1;
})({});
let NavigationDirection = /* @__PURE__ */ (function(NavigationDirection$1) {
  NavigationDirection$1["back"] = "back";
  NavigationDirection$1["forward"] = "forward";
  NavigationDirection$1["unknown"] = "";
  return NavigationDirection$1;
})({});
function normalizeBase(base) {
  if (!base) if (isBrowser) {
    const baseEl = document.querySelector("base");
    base = baseEl && baseEl.getAttribute("href") || "/";
    base = base.replace(/^\w+:\/\/[^\/]+/, "");
  } else base = "/";
  if (base[0] !== "/" && base[0] !== "#") base = "/" + base;
  return removeTrailingSlash(base);
}
const BEFORE_HASH_RE = /^[^#]+#/;
function createHref(base, location2) {
  return base.replace(BEFORE_HASH_RE, "#") + location2;
}
function getElementPosition(el, offset) {
  const docRect = document.documentElement.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  return {
    behavior: offset.behavior,
    left: elRect.left - docRect.left - (offset.left || 0),
    top: elRect.top - docRect.top - (offset.top || 0)
  };
}
const computeScrollPosition = () => ({
  left: window.scrollX,
  top: window.scrollY
});
function scrollToPosition(position) {
  let scrollToOptions;
  if ("el" in position) {
    const positionEl = position.el;
    const isIdSelector = typeof positionEl === "string" && positionEl.startsWith("#");
    const el = typeof positionEl === "string" ? isIdSelector ? document.getElementById(positionEl.slice(1)) : document.querySelector(positionEl) : positionEl;
    if (!el) {
      return;
    }
    scrollToOptions = getElementPosition(el, position);
  } else scrollToOptions = position;
  if ("scrollBehavior" in document.documentElement.style) window.scrollTo(scrollToOptions);
  else window.scrollTo(scrollToOptions.left != null ? scrollToOptions.left : window.scrollX, scrollToOptions.top != null ? scrollToOptions.top : window.scrollY);
}
function getScrollKey(path, delta) {
  return (history.state ? history.state.position - delta : -1) + path;
}
const scrollPositions = /* @__PURE__ */ new Map();
function saveScrollPosition(key, scrollPosition) {
  scrollPositions.set(key, scrollPosition);
}
function getSavedScrollPosition(key) {
  const scroll = scrollPositions.get(key);
  scrollPositions.delete(key);
  return scroll;
}
function isRouteLocation(route) {
  return typeof route === "string" || route && typeof route === "object";
}
function isRouteName(name) {
  return typeof name === "string" || typeof name === "symbol";
}
let ErrorTypes = /* @__PURE__ */ (function(ErrorTypes$1) {
  ErrorTypes$1[ErrorTypes$1["MATCHER_NOT_FOUND"] = 1] = "MATCHER_NOT_FOUND";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_GUARD_REDIRECT"] = 2] = "NAVIGATION_GUARD_REDIRECT";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_ABORTED"] = 4] = "NAVIGATION_ABORTED";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_CANCELLED"] = 8] = "NAVIGATION_CANCELLED";
  ErrorTypes$1[ErrorTypes$1["NAVIGATION_DUPLICATED"] = 16] = "NAVIGATION_DUPLICATED";
  return ErrorTypes$1;
})({});
const NavigationFailureSymbol = Symbol("");
({
  [ErrorTypes.MATCHER_NOT_FOUND]({ location: location2, currentLocation }) {
    return `No match for
 ${JSON.stringify(location2)}${currentLocation ? "\nwhile being at\n" + JSON.stringify(currentLocation) : ""}`;
  },
  [ErrorTypes.NAVIGATION_GUARD_REDIRECT]({ from, to }) {
    return `Redirected from "${from.fullPath}" to "${stringifyRoute(to)}" via a navigation guard.`;
  },
  [ErrorTypes.NAVIGATION_ABORTED]({ from, to }) {
    return `Navigation aborted from "${from.fullPath}" to "${to.fullPath}" via a navigation guard.`;
  },
  [ErrorTypes.NAVIGATION_CANCELLED]({ from, to }) {
    return `Navigation cancelled from "${from.fullPath}" to "${to.fullPath}" with a new navigation.`;
  },
  [ErrorTypes.NAVIGATION_DUPLICATED]({ from, to }) {
    return `Avoided redundant navigation to current location: "${from.fullPath}".`;
  }
});
function createRouterError(type, params) {
  return assign(/* @__PURE__ */ new Error(), {
    type,
    [NavigationFailureSymbol]: true
  }, params);
}
function isNavigationFailure(error, type) {
  return error instanceof Error && NavigationFailureSymbol in error && (type == null || !!(error.type & type));
}
const propertiesToLog = [
  "params",
  "query",
  "hash"
];
function stringifyRoute(to) {
  if (typeof to === "string") return to;
  if (to.path != null) return to.path;
  const location2 = {};
  for (const key of propertiesToLog) if (key in to) location2[key] = to[key];
  return JSON.stringify(location2, null, 2);
}
function parseQuery(search) {
  const query = {};
  if (search === "" || search === "?") return query;
  const searchParams = (search[0] === "?" ? search.slice(1) : search).split("&");
  for (let i = 0; i < searchParams.length; ++i) {
    const searchParam = searchParams[i].replace(PLUS_RE, " ");
    const eqPos = searchParam.indexOf("=");
    const key = decode(eqPos < 0 ? searchParam : searchParam.slice(0, eqPos));
    const value = eqPos < 0 ? null : decode(searchParam.slice(eqPos + 1));
    if (key in query) {
      let currentValue = query[key];
      if (!isArray(currentValue)) currentValue = query[key] = [currentValue];
      currentValue.push(value);
    } else query[key] = value;
  }
  return query;
}
function stringifyQuery(query) {
  let search = "";
  for (let key in query) {
    const value = query[key];
    key = encodeQueryKey(key);
    if (value == null) {
      if (value !== void 0) search += (search.length ? "&" : "") + key;
      continue;
    }
    (isArray(value) ? value.map((v) => v && encodeQueryValue(v)) : [value && encodeQueryValue(value)]).forEach((value$1) => {
      if (value$1 !== void 0) {
        search += (search.length ? "&" : "") + key;
        if (value$1 != null) search += "=" + value$1;
      }
    });
  }
  return search;
}
function normalizeQuery(query) {
  const normalizedQuery = {};
  for (const key in query) {
    const value = query[key];
    if (value !== void 0) normalizedQuery[key] = isArray(value) ? value.map((v) => v == null ? null : "" + v) : value == null ? value : "" + value;
  }
  return normalizedQuery;
}
const matchedRouteKey = Symbol("");
const viewDepthKey = Symbol("");
const routerKey = Symbol("");
const routeLocationKey = Symbol("");
const routerViewLocationKey = Symbol("");
function useCallbacks() {
  let handlers = [];
  function add(handler) {
    handlers.push(handler);
    return () => {
      const i = handlers.indexOf(handler);
      if (i > -1) handlers.splice(i, 1);
    };
  }
  function reset() {
    handlers = [];
  }
  return {
    add,
    list: () => handlers.slice(),
    reset
  };
}
function guardToPromiseFn(guard, to, from, record, name, runWithContext = (fn) => fn()) {
  const enterCallbackArray = record && (record.enterCallbacks[name] = record.enterCallbacks[name] || []);
  return () => new Promise((resolve2, reject) => {
    const next = (valid) => {
      if (valid === false) reject(createRouterError(ErrorTypes.NAVIGATION_ABORTED, {
        from,
        to
      }));
      else if (valid instanceof Error) reject(valid);
      else if (isRouteLocation(valid)) reject(createRouterError(ErrorTypes.NAVIGATION_GUARD_REDIRECT, {
        from: to,
        to: valid
      }));
      else {
        if (enterCallbackArray && record.enterCallbacks[name] === enterCallbackArray && typeof valid === "function") enterCallbackArray.push(valid);
        resolve2();
      }
    };
    const guardReturn = runWithContext(() => guard.call(record && record.instances[name], to, from, next));
    let guardCall = Promise.resolve(guardReturn);
    if (guard.length < 3) guardCall = guardCall.then(next);
    guardCall.catch((err) => reject(err));
  });
}
function extractComponentsGuards(matched, guardType, to, from, runWithContext = (fn) => fn()) {
  const guards = [];
  for (const record of matched) {
    for (const name in record.components) {
      let rawComponent = record.components[name];
      if (guardType !== "beforeRouteEnter" && !record.instances[name]) continue;
      if (isRouteComponent(rawComponent)) {
        const guard = (rawComponent.__vccOpts || rawComponent)[guardType];
        guard && guards.push(guardToPromiseFn(guard, to, from, record, name, runWithContext));
      } else {
        let componentPromise = rawComponent();
        guards.push(() => componentPromise.then((resolved) => {
          if (!resolved) throw new Error(`Couldn't resolve component "${name}" at "${record.path}"`);
          const resolvedComponent = isESModule(resolved) ? resolved.default : resolved;
          record.mods[name] = resolved;
          record.components[name] = resolvedComponent;
          const guard = (resolvedComponent.__vccOpts || resolvedComponent)[guardType];
          return guard && guardToPromiseFn(guard, to, from, record, name, runWithContext)();
        }));
      }
    }
  }
  return guards;
}
function extractChangingRecords(to, from) {
  const leavingRecords = [];
  const updatingRecords = [];
  const enteringRecords = [];
  const len = Math.max(from.matched.length, to.matched.length);
  for (let i = 0; i < len; i++) {
    const recordFrom = from.matched[i];
    if (recordFrom) if (to.matched.find((record) => isSameRouteRecord(record, recordFrom))) updatingRecords.push(recordFrom);
    else leavingRecords.push(recordFrom);
    const recordTo = to.matched[i];
    if (recordTo) {
      if (!from.matched.find((record) => isSameRouteRecord(record, recordTo))) enteringRecords.push(recordTo);
    }
  }
  return [
    leavingRecords,
    updatingRecords,
    enteringRecords
  ];
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let createBaseLocation = () => location.protocol + "//" + location.host;
function createCurrentLocation(base, location$1) {
  const { pathname, search, hash } = location$1;
  const hashPos = base.indexOf("#");
  if (hashPos > -1) {
    let slicePos = hash.includes(base.slice(hashPos)) ? base.slice(hashPos).length : 1;
    let pathFromHash = hash.slice(slicePos);
    if (pathFromHash[0] !== "/") pathFromHash = "/" + pathFromHash;
    return stripBase(pathFromHash, "");
  }
  return stripBase(pathname, base) + search + hash;
}
function useHistoryListeners(base, historyState, currentLocation, replace) {
  let listeners = [];
  let teardowns = [];
  let pauseState = null;
  const popStateHandler = ({ state }) => {
    const to = createCurrentLocation(base, location);
    const from = currentLocation.value;
    const fromState = historyState.value;
    let delta = 0;
    if (state) {
      currentLocation.value = to;
      historyState.value = state;
      if (pauseState && pauseState === from) {
        pauseState = null;
        return;
      }
      delta = fromState ? state.position - fromState.position : 0;
    } else replace(to);
    listeners.forEach((listener) => {
      listener(currentLocation.value, from, {
        delta,
        type: NavigationType.pop,
        direction: delta ? delta > 0 ? NavigationDirection.forward : NavigationDirection.back : NavigationDirection.unknown
      });
    });
  };
  function pauseListeners() {
    pauseState = currentLocation.value;
  }
  function listen(callback) {
    listeners.push(callback);
    const teardown = () => {
      const index = listeners.indexOf(callback);
      if (index > -1) listeners.splice(index, 1);
    };
    teardowns.push(teardown);
    return teardown;
  }
  function beforeUnloadListener() {
    if (document.visibilityState === "hidden") {
      const { history: history$1 } = window;
      if (!history$1.state) return;
      history$1.replaceState(assign({}, history$1.state, { scroll: computeScrollPosition() }), "");
    }
  }
  function destroy() {
    for (const teardown of teardowns) teardown();
    teardowns = [];
    window.removeEventListener("popstate", popStateHandler);
    window.removeEventListener("pagehide", beforeUnloadListener);
    document.removeEventListener("visibilitychange", beforeUnloadListener);
  }
  window.addEventListener("popstate", popStateHandler);
  window.addEventListener("pagehide", beforeUnloadListener);
  document.addEventListener("visibilitychange", beforeUnloadListener);
  return {
    pauseListeners,
    listen,
    destroy
  };
}
function buildState(back, current, forward, replaced = false, computeScroll = false) {
  return {
    back,
    current,
    forward,
    replaced,
    position: window.history.length,
    scroll: computeScroll ? computeScrollPosition() : null
  };
}
function useHistoryStateNavigation(base) {
  const { history: history$1, location: location$1 } = window;
  const currentLocation = { value: createCurrentLocation(base, location$1) };
  const historyState = { value: history$1.state };
  if (!historyState.value) changeLocation(currentLocation.value, {
    back: null,
    current: currentLocation.value,
    forward: null,
    position: history$1.length - 1,
    replaced: true,
    scroll: null
  }, true);
  function changeLocation(to, state, replace$1) {
    const hashIndex = base.indexOf("#");
    const url = hashIndex > -1 ? (location$1.host && document.querySelector("base") ? base : base.slice(hashIndex)) + to : createBaseLocation() + base + to;
    try {
      history$1[replace$1 ? "replaceState" : "pushState"](state, "", url);
      historyState.value = state;
    } catch (err) {
      console.error(err);
      location$1[replace$1 ? "replace" : "assign"](url);
    }
  }
  function replace(to, data) {
    changeLocation(to, assign({}, history$1.state, buildState(historyState.value.back, to, historyState.value.forward, true), data, { position: historyState.value.position }), true);
    currentLocation.value = to;
  }
  function push(to, data) {
    const currentState = assign({}, historyState.value, history$1.state, {
      forward: to,
      scroll: computeScrollPosition()
    });
    changeLocation(currentState.current, currentState, true);
    changeLocation(to, assign({}, buildState(currentLocation.value, to, null), { position: currentState.position + 1 }, data), false);
    currentLocation.value = to;
  }
  return {
    location: currentLocation,
    state: historyState,
    push,
    replace
  };
}
function createWebHistory(base) {
  base = normalizeBase(base);
  const historyNavigation = useHistoryStateNavigation(base);
  const historyListeners = useHistoryListeners(base, historyNavigation.state, historyNavigation.location, historyNavigation.replace);
  function go(delta, triggerListeners = true) {
    if (!triggerListeners) historyListeners.pauseListeners();
    history.go(delta);
  }
  const routerHistory = assign({
    location: "",
    base,
    go,
    createHref: createHref.bind(null, base)
  }, historyNavigation, historyListeners);
  Object.defineProperty(routerHistory, "location", {
    enumerable: true,
    get: () => historyNavigation.location.value
  });
  Object.defineProperty(routerHistory, "state", {
    enumerable: true,
    get: () => historyNavigation.state.value
  });
  return routerHistory;
}
let TokenType = /* @__PURE__ */ (function(TokenType$1) {
  TokenType$1[TokenType$1["Static"] = 0] = "Static";
  TokenType$1[TokenType$1["Param"] = 1] = "Param";
  TokenType$1[TokenType$1["Group"] = 2] = "Group";
  return TokenType$1;
})({});
var TokenizerState = /* @__PURE__ */ (function(TokenizerState$1) {
  TokenizerState$1[TokenizerState$1["Static"] = 0] = "Static";
  TokenizerState$1[TokenizerState$1["Param"] = 1] = "Param";
  TokenizerState$1[TokenizerState$1["ParamRegExp"] = 2] = "ParamRegExp";
  TokenizerState$1[TokenizerState$1["ParamRegExpEnd"] = 3] = "ParamRegExpEnd";
  TokenizerState$1[TokenizerState$1["EscapeNext"] = 4] = "EscapeNext";
  return TokenizerState$1;
})(TokenizerState || {});
const ROOT_TOKEN = {
  type: TokenType.Static,
  value: ""
};
const VALID_PARAM_RE = /[a-zA-Z0-9_]/;
function tokenizePath(path) {
  if (!path) return [[]];
  if (path === "/") return [[ROOT_TOKEN]];
  if (!path.startsWith("/")) throw new Error(`Invalid path "${path}"`);
  function crash(message) {
    throw new Error(`ERR (${state})/"${buffer}": ${message}`);
  }
  let state = TokenizerState.Static;
  let previousState = state;
  const tokens = [];
  let segment;
  function finalizeSegment() {
    if (segment) tokens.push(segment);
    segment = [];
  }
  let i = 0;
  let char;
  let buffer = "";
  let customRe = "";
  function consumeBuffer() {
    if (!buffer) return;
    if (state === TokenizerState.Static) segment.push({
      type: TokenType.Static,
      value: buffer
    });
    else if (state === TokenizerState.Param || state === TokenizerState.ParamRegExp || state === TokenizerState.ParamRegExpEnd) {
      if (segment.length > 1 && (char === "*" || char === "+")) crash(`A repeatable param (${buffer}) must be alone in its segment. eg: '/:ids+.`);
      segment.push({
        type: TokenType.Param,
        value: buffer,
        regexp: customRe,
        repeatable: char === "*" || char === "+",
        optional: char === "*" || char === "?"
      });
    } else crash("Invalid state to consume buffer");
    buffer = "";
  }
  function addCharToBuffer() {
    buffer += char;
  }
  while (i < path.length) {
    char = path[i++];
    if (char === "\\" && state !== TokenizerState.ParamRegExp) {
      previousState = state;
      state = TokenizerState.EscapeNext;
      continue;
    }
    switch (state) {
      case TokenizerState.Static:
        if (char === "/") {
          if (buffer) consumeBuffer();
          finalizeSegment();
        } else if (char === ":") {
          consumeBuffer();
          state = TokenizerState.Param;
        } else addCharToBuffer();
        break;
      case TokenizerState.EscapeNext:
        addCharToBuffer();
        state = previousState;
        break;
      case TokenizerState.Param:
        if (char === "(") state = TokenizerState.ParamRegExp;
        else if (VALID_PARAM_RE.test(char)) addCharToBuffer();
        else {
          consumeBuffer();
          state = TokenizerState.Static;
          if (char !== "*" && char !== "?" && char !== "+") i--;
        }
        break;
      case TokenizerState.ParamRegExp:
        if (char === ")") if (customRe[customRe.length - 1] == "\\") customRe = customRe.slice(0, -1) + char;
        else state = TokenizerState.ParamRegExpEnd;
        else customRe += char;
        break;
      case TokenizerState.ParamRegExpEnd:
        consumeBuffer();
        state = TokenizerState.Static;
        if (char !== "*" && char !== "?" && char !== "+") i--;
        customRe = "";
        break;
      default:
        crash("Unknown state");
        break;
    }
  }
  if (state === TokenizerState.ParamRegExp) crash(`Unfinished custom RegExp for param "${buffer}"`);
  consumeBuffer();
  finalizeSegment();
  return tokens;
}
const BASE_PARAM_PATTERN = "[^/]+?";
const BASE_PATH_PARSER_OPTIONS = {
  sensitive: false,
  strict: false,
  start: true,
  end: true
};
var PathScore = /* @__PURE__ */ (function(PathScore$1) {
  PathScore$1[PathScore$1["_multiplier"] = 10] = "_multiplier";
  PathScore$1[PathScore$1["Root"] = 90] = "Root";
  PathScore$1[PathScore$1["Segment"] = 40] = "Segment";
  PathScore$1[PathScore$1["SubSegment"] = 30] = "SubSegment";
  PathScore$1[PathScore$1["Static"] = 40] = "Static";
  PathScore$1[PathScore$1["Dynamic"] = 20] = "Dynamic";
  PathScore$1[PathScore$1["BonusCustomRegExp"] = 10] = "BonusCustomRegExp";
  PathScore$1[PathScore$1["BonusWildcard"] = -50] = "BonusWildcard";
  PathScore$1[PathScore$1["BonusRepeatable"] = -20] = "BonusRepeatable";
  PathScore$1[PathScore$1["BonusOptional"] = -8] = "BonusOptional";
  PathScore$1[PathScore$1["BonusStrict"] = 0.7000000000000001] = "BonusStrict";
  PathScore$1[PathScore$1["BonusCaseSensitive"] = 0.25] = "BonusCaseSensitive";
  return PathScore$1;
})(PathScore || {});
const REGEX_CHARS_RE = /[.+*?^${}()[\]/\\]/g;
function tokensToParser(segments, extraOptions) {
  const options = assign({}, BASE_PATH_PARSER_OPTIONS, extraOptions);
  const score = [];
  let pattern = options.start ? "^" : "";
  const keys = [];
  for (const segment of segments) {
    const segmentScores = segment.length ? [] : [PathScore.Root];
    if (options.strict && !segment.length) pattern += "/";
    for (let tokenIndex = 0; tokenIndex < segment.length; tokenIndex++) {
      const token = segment[tokenIndex];
      let subSegmentScore = PathScore.Segment + (options.sensitive ? PathScore.BonusCaseSensitive : 0);
      if (token.type === TokenType.Static) {
        if (!tokenIndex) pattern += "/";
        pattern += token.value.replace(REGEX_CHARS_RE, "\\$&");
        subSegmentScore += PathScore.Static;
      } else if (token.type === TokenType.Param) {
        const { value, repeatable, optional, regexp } = token;
        keys.push({
          name: value,
          repeatable,
          optional
        });
        const re$1 = regexp ? regexp : BASE_PARAM_PATTERN;
        if (re$1 !== BASE_PARAM_PATTERN) {
          subSegmentScore += PathScore.BonusCustomRegExp;
          try {
            `${re$1}`;
          } catch (err) {
            throw new Error(`Invalid custom RegExp for param "${value}" (${re$1}): ` + err.message);
          }
        }
        let subPattern = repeatable ? `((?:${re$1})(?:/(?:${re$1}))*)` : `(${re$1})`;
        if (!tokenIndex) subPattern = optional && segment.length < 2 ? `(?:/${subPattern})` : "/" + subPattern;
        if (optional) subPattern += "?";
        pattern += subPattern;
        subSegmentScore += PathScore.Dynamic;
        if (optional) subSegmentScore += PathScore.BonusOptional;
        if (repeatable) subSegmentScore += PathScore.BonusRepeatable;
        if (re$1 === ".*") subSegmentScore += PathScore.BonusWildcard;
      }
      segmentScores.push(subSegmentScore);
    }
    score.push(segmentScores);
  }
  if (options.strict && options.end) {
    const i = score.length - 1;
    score[i][score[i].length - 1] += PathScore.BonusStrict;
  }
  if (!options.strict) pattern += "/?";
  if (options.end) pattern += "$";
  else if (options.strict && !pattern.endsWith("/")) pattern += "(?:/|$)";
  const re = new RegExp(pattern, options.sensitive ? "" : "i");
  function parse(path) {
    const match = path.match(re);
    const params = {};
    if (!match) return null;
    for (let i = 1; i < match.length; i++) {
      const value = match[i] || "";
      const key = keys[i - 1];
      params[key.name] = value && key.repeatable ? value.split("/") : value;
    }
    return params;
  }
  function stringify(params) {
    let path = "";
    let avoidDuplicatedSlash = false;
    for (const segment of segments) {
      if (!avoidDuplicatedSlash || !path.endsWith("/")) path += "/";
      avoidDuplicatedSlash = false;
      for (const token of segment) if (token.type === TokenType.Static) path += token.value;
      else if (token.type === TokenType.Param) {
        const { value, repeatable, optional } = token;
        const param = value in params ? params[value] : "";
        if (isArray(param) && !repeatable) throw new Error(`Provided param "${value}" is an array but it is not repeatable (* or + modifiers)`);
        const text = isArray(param) ? param.join("/") : param;
        if (!text) if (optional) {
          if (segment.length < 2) if (path.endsWith("/")) path = path.slice(0, -1);
          else avoidDuplicatedSlash = true;
        } else throw new Error(`Missing required param "${value}"`);
        path += text;
      }
    }
    return path || "/";
  }
  return {
    re,
    score,
    keys,
    parse,
    stringify
  };
}
function compareScoreArray(a, b) {
  let i = 0;
  while (i < a.length && i < b.length) {
    const diff = b[i] - a[i];
    if (diff) return diff;
    i++;
  }
  if (a.length < b.length) return a.length === 1 && a[0] === PathScore.Static + PathScore.Segment ? -1 : 1;
  else if (a.length > b.length) return b.length === 1 && b[0] === PathScore.Static + PathScore.Segment ? 1 : -1;
  return 0;
}
function comparePathParserScore(a, b) {
  let i = 0;
  const aScore = a.score;
  const bScore = b.score;
  while (i < aScore.length && i < bScore.length) {
    const comp = compareScoreArray(aScore[i], bScore[i]);
    if (comp) return comp;
    i++;
  }
  if (Math.abs(bScore.length - aScore.length) === 1) {
    if (isLastScoreNegative(aScore)) return 1;
    if (isLastScoreNegative(bScore)) return -1;
  }
  return bScore.length - aScore.length;
}
function isLastScoreNegative(score) {
  const last = score[score.length - 1];
  return score.length > 0 && last[last.length - 1] < 0;
}
const PATH_PARSER_OPTIONS_DEFAULTS = {
  strict: false,
  end: true,
  sensitive: false
};
function createRouteRecordMatcher(record, parent, options) {
  const parser = tokensToParser(tokenizePath(record.path), options);
  const matcher = assign(parser, {
    record,
    parent,
    children: [],
    alias: []
  });
  if (parent) {
    if (!matcher.record.aliasOf === !parent.record.aliasOf) parent.children.push(matcher);
  }
  return matcher;
}
function createRouterMatcher(routes, globalOptions) {
  const matchers = [];
  const matcherMap = /* @__PURE__ */ new Map();
  globalOptions = mergeOptions(PATH_PARSER_OPTIONS_DEFAULTS, globalOptions);
  function getRecordMatcher(name) {
    return matcherMap.get(name);
  }
  function addRoute(record, parent, originalRecord) {
    const isRootAdd = !originalRecord;
    const mainNormalizedRecord = normalizeRouteRecord(record);
    mainNormalizedRecord.aliasOf = originalRecord && originalRecord.record;
    const options = mergeOptions(globalOptions, record);
    const normalizedRecords = [mainNormalizedRecord];
    if ("alias" in record) {
      const aliases = typeof record.alias === "string" ? [record.alias] : record.alias;
      for (const alias of aliases) normalizedRecords.push(normalizeRouteRecord(assign({}, mainNormalizedRecord, {
        components: originalRecord ? originalRecord.record.components : mainNormalizedRecord.components,
        path: alias,
        aliasOf: originalRecord ? originalRecord.record : mainNormalizedRecord
      })));
    }
    let matcher;
    let originalMatcher;
    for (const normalizedRecord of normalizedRecords) {
      const { path } = normalizedRecord;
      if (parent && path[0] !== "/") {
        const parentPath = parent.record.path;
        const connectingSlash = parentPath[parentPath.length - 1] === "/" ? "" : "/";
        normalizedRecord.path = parent.record.path + (path && connectingSlash + path);
      }
      matcher = createRouteRecordMatcher(normalizedRecord, parent, options);
      if (originalRecord) {
        originalRecord.alias.push(matcher);
      } else {
        originalMatcher = originalMatcher || matcher;
        if (originalMatcher !== matcher) originalMatcher.alias.push(matcher);
        if (isRootAdd && record.name && !isAliasRecord(matcher)) {
          removeRoute(record.name);
        }
      }
      if (isMatchable(matcher)) insertMatcher(matcher);
      if (mainNormalizedRecord.children) {
        const children = mainNormalizedRecord.children;
        for (let i = 0; i < children.length; i++) addRoute(children[i], matcher, originalRecord && originalRecord.children[i]);
      }
      originalRecord = originalRecord || matcher;
    }
    return originalMatcher ? () => {
      removeRoute(originalMatcher);
    } : noop;
  }
  function removeRoute(matcherRef) {
    if (isRouteName(matcherRef)) {
      const matcher = matcherMap.get(matcherRef);
      if (matcher) {
        matcherMap.delete(matcherRef);
        matchers.splice(matchers.indexOf(matcher), 1);
        matcher.children.forEach(removeRoute);
        matcher.alias.forEach(removeRoute);
      }
    } else {
      const index = matchers.indexOf(matcherRef);
      if (index > -1) {
        matchers.splice(index, 1);
        if (matcherRef.record.name) matcherMap.delete(matcherRef.record.name);
        matcherRef.children.forEach(removeRoute);
        matcherRef.alias.forEach(removeRoute);
      }
    }
  }
  function getRoutes() {
    return matchers;
  }
  function insertMatcher(matcher) {
    const index = findInsertionIndex(matcher, matchers);
    matchers.splice(index, 0, matcher);
    if (matcher.record.name && !isAliasRecord(matcher)) matcherMap.set(matcher.record.name, matcher);
  }
  function resolve2(location$1, currentLocation) {
    let matcher;
    let params = {};
    let path;
    let name;
    if ("name" in location$1 && location$1.name) {
      matcher = matcherMap.get(location$1.name);
      if (!matcher) throw createRouterError(ErrorTypes.MATCHER_NOT_FOUND, { location: location$1 });
      name = matcher.record.name;
      params = assign(pickParams(currentLocation.params, matcher.keys.filter((k) => !k.optional).concat(matcher.parent ? matcher.parent.keys.filter((k) => k.optional) : []).map((k) => k.name)), location$1.params && pickParams(location$1.params, matcher.keys.map((k) => k.name)));
      path = matcher.stringify(params);
    } else if (location$1.path != null) {
      path = location$1.path;
      matcher = matchers.find((m) => m.re.test(path));
      if (matcher) {
        params = matcher.parse(path);
        name = matcher.record.name;
      }
    } else {
      matcher = currentLocation.name ? matcherMap.get(currentLocation.name) : matchers.find((m) => m.re.test(currentLocation.path));
      if (!matcher) throw createRouterError(ErrorTypes.MATCHER_NOT_FOUND, {
        location: location$1,
        currentLocation
      });
      name = matcher.record.name;
      params = assign({}, currentLocation.params, location$1.params);
      path = matcher.stringify(params);
    }
    const matched = [];
    let parentMatcher = matcher;
    while (parentMatcher) {
      matched.unshift(parentMatcher.record);
      parentMatcher = parentMatcher.parent;
    }
    return {
      name,
      path,
      params,
      matched,
      meta: mergeMetaFields(matched)
    };
  }
  routes.forEach((route) => addRoute(route));
  function clearRoutes() {
    matchers.length = 0;
    matcherMap.clear();
  }
  return {
    addRoute,
    resolve: resolve2,
    removeRoute,
    clearRoutes,
    getRoutes,
    getRecordMatcher
  };
}
function pickParams(params, keys) {
  const newParams = {};
  for (const key of keys) if (key in params) newParams[key] = params[key];
  return newParams;
}
function normalizeRouteRecord(record) {
  const normalized = {
    path: record.path,
    redirect: record.redirect,
    name: record.name,
    meta: record.meta || {},
    aliasOf: record.aliasOf,
    beforeEnter: record.beforeEnter,
    props: normalizeRecordProps(record),
    children: record.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in record ? record.components || null : record.component && { default: record.component }
  };
  Object.defineProperty(normalized, "mods", { value: {} });
  return normalized;
}
function normalizeRecordProps(record) {
  const propsObject = {};
  const props = record.props || false;
  if ("component" in record) propsObject.default = props;
  else for (const name in record.components) propsObject[name] = typeof props === "object" ? props[name] : props;
  return propsObject;
}
function isAliasRecord(record) {
  while (record) {
    if (record.record.aliasOf) return true;
    record = record.parent;
  }
  return false;
}
function mergeMetaFields(matched) {
  return matched.reduce((meta, record) => assign(meta, record.meta), {});
}
function findInsertionIndex(matcher, matchers) {
  let lower = 0;
  let upper = matchers.length;
  while (lower !== upper) {
    const mid = lower + upper >> 1;
    if (comparePathParserScore(matcher, matchers[mid]) < 0) upper = mid;
    else lower = mid + 1;
  }
  const insertionAncestor = getInsertionAncestor(matcher);
  if (insertionAncestor) {
    upper = matchers.lastIndexOf(insertionAncestor, upper - 1);
  }
  return upper;
}
function getInsertionAncestor(matcher) {
  let ancestor = matcher;
  while (ancestor = ancestor.parent) if (isMatchable(ancestor) && comparePathParserScore(matcher, ancestor) === 0) return ancestor;
}
function isMatchable({ record }) {
  return !!(record.name || record.components && Object.keys(record.components).length || record.redirect);
}
function useLink(props) {
  const router2 = inject(routerKey);
  const currentRoute = inject(routeLocationKey);
  const route = computed(() => {
    const to = unref(props.to);
    return router2.resolve(to);
  });
  const activeRecordIndex = computed(() => {
    const { matched } = route.value;
    const { length } = matched;
    const routeMatched = matched[length - 1];
    const currentMatched = currentRoute.matched;
    if (!routeMatched || !currentMatched.length) return -1;
    const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
    if (index > -1) return index;
    const parentRecordPath = getOriginalPath(matched[length - 2]);
    return length > 1 && getOriginalPath(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index;
  });
  const isActive = computed(() => activeRecordIndex.value > -1 && includesParams(currentRoute.params, route.value.params));
  const isExactActive = computed(() => activeRecordIndex.value > -1 && activeRecordIndex.value === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.value.params));
  function navigate(e = {}) {
    if (guardEvent(e)) {
      const p2 = router2[unref(props.replace) ? "replace" : "push"](unref(props.to)).catch(noop);
      if (props.viewTransition && typeof document !== "undefined" && "startViewTransition" in document) document.startViewTransition(() => p2);
      return p2;
    }
    return Promise.resolve();
  }
  return {
    route,
    href: computed(() => route.value.href),
    isActive,
    isExactActive,
    navigate
  };
}
function preferSingleVNode(vnodes) {
  return vnodes.length === 1 ? vnodes[0] : vnodes;
}
const RouterLinkImpl = /* @__PURE__ */ defineComponent({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: true
    },
    replace: Boolean,
    activeClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    },
    viewTransition: Boolean
  },
  useLink,
  setup(props, { slots }) {
    const link = /* @__PURE__ */ reactive(useLink(props));
    const { options } = inject(routerKey);
    const elClass = computed(() => ({
      [getLinkClass(props.activeClass, options.linkActiveClass, "router-link-active")]: link.isActive,
      [getLinkClass(props.exactActiveClass, options.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
    }));
    return () => {
      const children = slots.default && preferSingleVNode(slots.default(link));
      return props.custom ? children : h("a", {
        "aria-current": link.isExactActive ? props.ariaCurrentValue : null,
        href: link.href,
        onClick: link.navigate,
        class: elClass.value
      }, children);
    };
  }
});
const RouterLink = RouterLinkImpl;
function guardEvent(e) {
  if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
  if (e.defaultPrevented) return;
  if (e.button !== void 0 && e.button !== 0) return;
  if (e.currentTarget && e.currentTarget.getAttribute) {
    const target = e.currentTarget.getAttribute("target");
    if (/\b_blank\b/i.test(target)) return;
  }
  if (e.preventDefault) e.preventDefault();
  return true;
}
function includesParams(outer, inner) {
  for (const key in inner) {
    const innerValue = inner[key];
    const outerValue = outer[key];
    if (typeof innerValue === "string") {
      if (innerValue !== outerValue) return false;
    } else if (!isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
  }
  return true;
}
function getOriginalPath(record) {
  return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
const getLinkClass = (propClass, globalClass, defaultClass) => propClass != null ? propClass : globalClass != null ? globalClass : defaultClass;
const RouterViewImpl = /* @__PURE__ */ defineComponent({
  name: "RouterView",
  inheritAttrs: false,
  props: {
    name: {
      type: String,
      default: "default"
    },
    route: Object
  },
  compatConfig: { MODE: 3 },
  setup(props, { attrs, slots }) {
    const injectedRoute = inject(routerViewLocationKey);
    const routeToDisplay = computed(() => props.route || injectedRoute.value);
    const injectedDepth = inject(viewDepthKey, 0);
    const depth = computed(() => {
      let initialDepth = unref(injectedDepth);
      const { matched } = routeToDisplay.value;
      let matchedRoute;
      while ((matchedRoute = matched[initialDepth]) && !matchedRoute.components) initialDepth++;
      return initialDepth;
    });
    const matchedRouteRef = computed(() => routeToDisplay.value.matched[depth.value]);
    provide(viewDepthKey, computed(() => depth.value + 1));
    provide(matchedRouteKey, matchedRouteRef);
    provide(routerViewLocationKey, routeToDisplay);
    const viewRef = /* @__PURE__ */ ref();
    watch(() => [
      viewRef.value,
      matchedRouteRef.value,
      props.name
    ], ([instance, to, name], [oldInstance, from, oldName]) => {
      if (to) {
        to.instances[name] = instance;
        if (from && from !== to && instance && instance === oldInstance) {
          if (!to.leaveGuards.size) to.leaveGuards = from.leaveGuards;
          if (!to.updateGuards.size) to.updateGuards = from.updateGuards;
        }
      }
      if (instance && to && (!from || !isSameRouteRecord(to, from) || !oldInstance)) (to.enterCallbacks[name] || []).forEach((callback) => callback(instance));
    }, { flush: "post" });
    return () => {
      const route = routeToDisplay.value;
      const currentName = props.name;
      const matchedRoute = matchedRouteRef.value;
      const ViewComponent = matchedRoute && matchedRoute.components[currentName];
      if (!ViewComponent) return normalizeSlot(slots.default, {
        Component: ViewComponent,
        route
      });
      const routePropsOption = matchedRoute.props[currentName];
      const routeProps = routePropsOption ? routePropsOption === true ? route.params : typeof routePropsOption === "function" ? routePropsOption(route) : routePropsOption : null;
      const onVnodeUnmounted = (vnode) => {
        if (vnode.component.isUnmounted) matchedRoute.instances[currentName] = null;
      };
      const component = h(ViewComponent, assign({}, routeProps, attrs, {
        onVnodeUnmounted,
        ref: viewRef
      }));
      return normalizeSlot(slots.default, {
        Component: component,
        route
      }) || component;
    };
  }
});
function normalizeSlot(slot, data) {
  if (!slot) return null;
  const slotContent = slot(data);
  return slotContent.length === 1 ? slotContent[0] : slotContent;
}
const RouterView = RouterViewImpl;
function createRouter(options) {
  const matcher = createRouterMatcher(options.routes, options);
  const parseQuery$1 = options.parseQuery || parseQuery;
  const stringifyQuery$1 = options.stringifyQuery || stringifyQuery;
  const routerHistory = options.history;
  const beforeGuards = useCallbacks();
  const beforeResolveGuards = useCallbacks();
  const afterGuards = useCallbacks();
  const currentRoute = /* @__PURE__ */ shallowRef(START_LOCATION_NORMALIZED);
  let pendingLocation = START_LOCATION_NORMALIZED;
  if (isBrowser && options.scrollBehavior && "scrollRestoration" in history) history.scrollRestoration = "manual";
  const normalizeParams = applyToParams.bind(null, (paramValue) => "" + paramValue);
  const encodeParams = applyToParams.bind(null, encodeParam);
  const decodeParams = applyToParams.bind(null, decode);
  function addRoute(parentOrRoute, route) {
    let parent;
    let record;
    if (isRouteName(parentOrRoute)) {
      parent = matcher.getRecordMatcher(parentOrRoute);
      record = route;
    } else record = parentOrRoute;
    return matcher.addRoute(record, parent);
  }
  function removeRoute(name) {
    const recordMatcher = matcher.getRecordMatcher(name);
    if (recordMatcher) matcher.removeRoute(recordMatcher);
  }
  function getRoutes() {
    return matcher.getRoutes().map((routeMatcher) => routeMatcher.record);
  }
  function hasRoute(name) {
    return !!matcher.getRecordMatcher(name);
  }
  function resolve2(rawLocation, currentLocation) {
    currentLocation = assign({}, currentLocation || currentRoute.value);
    if (typeof rawLocation === "string") {
      const locationNormalized = parseURL(parseQuery$1, rawLocation, currentLocation.path);
      const matchedRoute$1 = matcher.resolve({ path: locationNormalized.path }, currentLocation);
      const href$1 = routerHistory.createHref(locationNormalized.fullPath);
      return assign(locationNormalized, matchedRoute$1, {
        params: decodeParams(matchedRoute$1.params),
        hash: decode(locationNormalized.hash),
        redirectedFrom: void 0,
        href: href$1
      });
    }
    let matcherLocation;
    if (rawLocation.path != null) {
      matcherLocation = assign({}, rawLocation, { path: parseURL(parseQuery$1, rawLocation.path, currentLocation.path).path });
    } else {
      const targetParams = assign({}, rawLocation.params);
      for (const key in targetParams) if (targetParams[key] == null) delete targetParams[key];
      matcherLocation = assign({}, rawLocation, { params: encodeParams(targetParams) });
      currentLocation.params = encodeParams(currentLocation.params);
    }
    const matchedRoute = matcher.resolve(matcherLocation, currentLocation);
    const hash = rawLocation.hash || "";
    matchedRoute.params = normalizeParams(decodeParams(matchedRoute.params));
    const fullPath = stringifyURL(stringifyQuery$1, assign({}, rawLocation, {
      hash: encodeHash(hash),
      path: matchedRoute.path
    }));
    const href = routerHistory.createHref(fullPath);
    return assign({
      fullPath,
      hash,
      query: stringifyQuery$1 === stringifyQuery ? normalizeQuery(rawLocation.query) : rawLocation.query || {}
    }, matchedRoute, {
      redirectedFrom: void 0,
      href
    });
  }
  function locationAsObject(to) {
    return typeof to === "string" ? parseURL(parseQuery$1, to, currentRoute.value.path) : assign({}, to);
  }
  function checkCanceledNavigation(to, from) {
    if (pendingLocation !== to) return createRouterError(ErrorTypes.NAVIGATION_CANCELLED, {
      from,
      to
    });
  }
  function push(to) {
    return pushWithRedirect(to);
  }
  function replace(to) {
    return push(assign(locationAsObject(to), { replace: true }));
  }
  function handleRedirectRecord(to, from) {
    const lastMatched = to.matched[to.matched.length - 1];
    if (lastMatched && lastMatched.redirect) {
      const { redirect } = lastMatched;
      let newTargetLocation = typeof redirect === "function" ? redirect(to, from) : redirect;
      if (typeof newTargetLocation === "string") {
        newTargetLocation = newTargetLocation.includes("?") || newTargetLocation.includes("#") ? newTargetLocation = locationAsObject(newTargetLocation) : { path: newTargetLocation };
        newTargetLocation.params = {};
      }
      return assign({
        query: to.query,
        hash: to.hash,
        params: newTargetLocation.path != null ? {} : to.params
      }, newTargetLocation);
    }
  }
  function pushWithRedirect(to, redirectedFrom) {
    const targetLocation = pendingLocation = resolve2(to);
    const from = currentRoute.value;
    const data = to.state;
    const force = to.force;
    const replace$1 = to.replace === true;
    const shouldRedirect = handleRedirectRecord(targetLocation, from);
    if (shouldRedirect) return pushWithRedirect(assign(locationAsObject(shouldRedirect), {
      state: typeof shouldRedirect === "object" ? assign({}, data, shouldRedirect.state) : data,
      force,
      replace: replace$1
    }), redirectedFrom || targetLocation);
    const toLocation = targetLocation;
    toLocation.redirectedFrom = redirectedFrom;
    let failure;
    if (!force && isSameRouteLocation(stringifyQuery$1, from, targetLocation)) {
      failure = createRouterError(ErrorTypes.NAVIGATION_DUPLICATED, {
        to: toLocation,
        from
      });
      handleScroll(from, from, true, false);
    }
    return (failure ? Promise.resolve(failure) : navigate(toLocation, from)).catch((error) => isNavigationFailure(error) ? isNavigationFailure(error, ErrorTypes.NAVIGATION_GUARD_REDIRECT) ? error : markAsReady(error) : triggerError(error, toLocation, from)).then((failure$1) => {
      if (failure$1) {
        if (isNavigationFailure(failure$1, ErrorTypes.NAVIGATION_GUARD_REDIRECT)) {
          return pushWithRedirect(assign({ replace: replace$1 }, locationAsObject(failure$1.to), {
            state: typeof failure$1.to === "object" ? assign({}, data, failure$1.to.state) : data,
            force
          }), redirectedFrom || toLocation);
        }
      } else failure$1 = finalizeNavigation(toLocation, from, true, replace$1, data);
      triggerAfterEach(toLocation, from, failure$1);
      return failure$1;
    });
  }
  function checkCanceledNavigationAndReject(to, from) {
    const error = checkCanceledNavigation(to, from);
    return error ? Promise.reject(error) : Promise.resolve();
  }
  function runWithContext(fn) {
    const app = installedApps.values().next().value;
    return app && typeof app.runWithContext === "function" ? app.runWithContext(fn) : fn();
  }
  function navigate(to, from) {
    let guards;
    const [leavingRecords, updatingRecords, enteringRecords] = extractChangingRecords(to, from);
    guards = extractComponentsGuards(leavingRecords.reverse(), "beforeRouteLeave", to, from);
    for (const record of leavingRecords) record.leaveGuards.forEach((guard) => {
      guards.push(guardToPromiseFn(guard, to, from));
    });
    const canceledNavigationCheck = checkCanceledNavigationAndReject.bind(null, to, from);
    guards.push(canceledNavigationCheck);
    return runGuardQueue(guards).then(() => {
      guards = [];
      for (const guard of beforeGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = extractComponentsGuards(updatingRecords, "beforeRouteUpdate", to, from);
      for (const record of updatingRecords) record.updateGuards.forEach((guard) => {
        guards.push(guardToPromiseFn(guard, to, from));
      });
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const record of enteringRecords) if (record.beforeEnter) if (isArray(record.beforeEnter)) for (const beforeEnter of record.beforeEnter) guards.push(guardToPromiseFn(beforeEnter, to, from));
      else guards.push(guardToPromiseFn(record.beforeEnter, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      to.matched.forEach((record) => record.enterCallbacks = {});
      guards = extractComponentsGuards(enteringRecords, "beforeRouteEnter", to, from, runWithContext);
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const guard of beforeResolveGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).catch((err) => isNavigationFailure(err, ErrorTypes.NAVIGATION_CANCELLED) ? err : Promise.reject(err));
  }
  function triggerAfterEach(to, from, failure) {
    afterGuards.list().forEach((guard) => runWithContext(() => guard(to, from, failure)));
  }
  function finalizeNavigation(toLocation, from, isPush, replace$1, data) {
    const error = checkCanceledNavigation(toLocation, from);
    if (error) return error;
    const isFirstNavigation = from === START_LOCATION_NORMALIZED;
    const state = !isBrowser ? {} : history.state;
    if (isPush) if (replace$1 || isFirstNavigation) routerHistory.replace(toLocation.fullPath, assign({ scroll: isFirstNavigation && state && state.scroll }, data));
    else routerHistory.push(toLocation.fullPath, data);
    currentRoute.value = toLocation;
    handleScroll(toLocation, from, isPush, isFirstNavigation);
    markAsReady();
  }
  let removeHistoryListener;
  function setupListeners() {
    if (removeHistoryListener) return;
    removeHistoryListener = routerHistory.listen((to, _from, info) => {
      if (!router2.listening) return;
      const toLocation = resolve2(to);
      const shouldRedirect = handleRedirectRecord(toLocation, router2.currentRoute.value);
      if (shouldRedirect) {
        pushWithRedirect(assign(shouldRedirect, {
          replace: true,
          force: true
        }), toLocation).catch(noop);
        return;
      }
      pendingLocation = toLocation;
      const from = currentRoute.value;
      if (isBrowser) saveScrollPosition(getScrollKey(from.fullPath, info.delta), computeScrollPosition());
      navigate(toLocation, from).catch((error) => {
        if (isNavigationFailure(error, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_CANCELLED)) return error;
        if (isNavigationFailure(error, ErrorTypes.NAVIGATION_GUARD_REDIRECT)) {
          pushWithRedirect(assign(locationAsObject(error.to), { force: true }), toLocation).then((failure) => {
            if (isNavigationFailure(failure, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_DUPLICATED) && !info.delta && info.type === NavigationType.pop) routerHistory.go(-1, false);
          }).catch(noop);
          return Promise.reject();
        }
        if (info.delta) routerHistory.go(-info.delta, false);
        return triggerError(error, toLocation, from);
      }).then((failure) => {
        failure = failure || finalizeNavigation(toLocation, from, false);
        if (failure) {
          if (info.delta && !isNavigationFailure(failure, ErrorTypes.NAVIGATION_CANCELLED)) routerHistory.go(-info.delta, false);
          else if (info.type === NavigationType.pop && isNavigationFailure(failure, ErrorTypes.NAVIGATION_ABORTED | ErrorTypes.NAVIGATION_DUPLICATED)) routerHistory.go(-1, false);
        }
        triggerAfterEach(toLocation, from, failure);
      }).catch(noop);
    });
  }
  let readyHandlers = useCallbacks();
  let errorListeners = useCallbacks();
  let ready;
  function triggerError(error, to, from) {
    markAsReady(error);
    const list = errorListeners.list();
    if (list.length) list.forEach((handler) => handler(error, to, from));
    else {
      console.error(error);
    }
    return Promise.reject(error);
  }
  function isReady() {
    if (ready && currentRoute.value !== START_LOCATION_NORMALIZED) return Promise.resolve();
    return new Promise((resolve$1, reject) => {
      readyHandlers.add([resolve$1, reject]);
    });
  }
  function markAsReady(err) {
    if (!ready) {
      ready = !err;
      setupListeners();
      readyHandlers.list().forEach(([resolve$1, reject]) => err ? reject(err) : resolve$1());
      readyHandlers.reset();
    }
    return err;
  }
  function handleScroll(to, from, isPush, isFirstNavigation) {
    const { scrollBehavior } = options;
    if (!isBrowser || !scrollBehavior) return Promise.resolve();
    const scrollPosition = !isPush && getSavedScrollPosition(getScrollKey(to.fullPath, 0)) || (isFirstNavigation || !isPush) && history.state && history.state.scroll || null;
    return nextTick().then(() => scrollBehavior(to, from, scrollPosition)).then((position) => position && scrollToPosition(position)).catch((err) => triggerError(err, to, from));
  }
  const go = (delta) => routerHistory.go(delta);
  let started;
  const installedApps = /* @__PURE__ */ new Set();
  const router2 = {
    currentRoute,
    listening: true,
    addRoute,
    removeRoute,
    clearRoutes: matcher.clearRoutes,
    hasRoute,
    getRoutes,
    resolve: resolve2,
    options,
    push,
    replace,
    go,
    back: () => go(-1),
    forward: () => go(1),
    beforeEach: beforeGuards.add,
    beforeResolve: beforeResolveGuards.add,
    afterEach: afterGuards.add,
    onError: errorListeners.add,
    isReady,
    install(app) {
      app.component("RouterLink", RouterLink);
      app.component("RouterView", RouterView);
      app.config.globalProperties.$router = router2;
      Object.defineProperty(app.config.globalProperties, "$route", {
        enumerable: true,
        get: () => unref(currentRoute)
      });
      if (isBrowser && !started && currentRoute.value === START_LOCATION_NORMALIZED) {
        started = true;
        push(routerHistory.location).catch((err) => {
        });
      }
      const reactiveRoute = {};
      for (const key in START_LOCATION_NORMALIZED) Object.defineProperty(reactiveRoute, key, {
        get: () => currentRoute.value[key],
        enumerable: true
      });
      app.provide(routerKey, router2);
      app.provide(routeLocationKey, /* @__PURE__ */ shallowReactive(reactiveRoute));
      app.provide(routerViewLocationKey, currentRoute);
      const unmountApp = app.unmount;
      installedApps.add(app);
      app.unmount = function() {
        installedApps.delete(app);
        if (installedApps.size < 1) {
          pendingLocation = START_LOCATION_NORMALIZED;
          removeHistoryListener && removeHistoryListener();
          removeHistoryListener = null;
          currentRoute.value = START_LOCATION_NORMALIZED;
          started = false;
          ready = false;
        }
        unmountApp();
      };
    }
  };
  function runGuardQueue(guards) {
    return guards.reduce((promise, guard) => promise.then(() => runWithContext(guard)), Promise.resolve());
  }
  return router2;
}
function useRouter() {
  return inject(routerKey);
}
function useRoute(_name) {
  return inject(routeLocationKey);
}
const _hoisted_1$k = { class: "publico" };
const _hoisted_2$j = { class: "cabecera" };
const _hoisted_3$j = { class: "cabecera-contenido" };
const _sfc_main$k = {
  __name: "LayoutPublico",
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock("div", _hoisted_1$k, [
        createBaseVNode("header", _hoisted_2$j, [
          createBaseVNode("div", _hoisted_3$j, [
            createVNode(_component_router_link, {
              to: "/",
              class: "logo"
            }, {
              default: withCtx(() => [..._cache[0] || (_cache[0] = [
                createTextVNode("HUELLACERO", -1)
              ])]),
              _: 1
            }),
            createBaseVNode("nav", null, [
              createVNode(_component_router_link, { to: "/" }, {
                default: withCtx(() => [..._cache[1] || (_cache[1] = [
                  createTextVNode("Inicio", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, { to: "/guias" }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode("Guías", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, { to: "/ayuda" }, {
                default: withCtx(() => [..._cache[3] || (_cache[3] = [
                  createTextVNode("Ayuda", -1)
                ])]),
                _: 1
              }),
              !unref(estado).usuario ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createVNode(_component_router_link, { to: "/login" }, {
                  default: withCtx(() => [..._cache[4] || (_cache[4] = [
                    createTextVNode("Iniciar sesión", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_router_link, {
                  to: "/registro",
                  class: "btn btn-pequeno"
                }, {
                  default: withCtx(() => [..._cache[5] || (_cache[5] = [
                    createTextVNode("Registrarse", -1)
                  ])]),
                  _: 1
                })
              ], 64)) : (openBlock(), createBlock(_component_router_link, {
                key: 1,
                to: "/panel",
                class: "btn btn-pequeno"
              }, {
                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                  createTextVNode("Mi panel", -1)
                ])]),
                _: 1
              }))
            ])
          ])
        ]),
        createBaseVNode("main", null, [
          createVNode(_component_router_view)
        ]),
        _cache[7] || (_cache[7] = createBaseVNode("footer", { class: "pie" }, [
          createBaseVNode("div", { class: "pie-contenido" }, [
            createBaseVNode("span", null, "© 2026 HUELLACERO"),
            createBaseVNode("span", { class: "texto-suave" }, "Cumple con RGPD, LOPDGDD y LSSI-CE")
          ])
        ], -1))
      ]);
    };
  }
};
const LayoutPublico = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["__scopeId", "data-v-1436a4b2"]]);
const _hoisted_1$j = { class: "layout" };
const _hoisted_2$i = { class: "logo-zona" };
const _hoisted_3$i = { class: "contenido-principal" };
const _hoisted_4$i = { class: "topbar" };
const _hoisted_5$h = { class: "usuario-info" };
const _hoisted_6$h = { class: "usuario-nombre" };
const _hoisted_7$h = { class: "vista" };
const _sfc_main$j = {
  __name: "LayoutPrivado",
  setup(__props) {
    const router2 = useRouter();
    const menuAbierto = /* @__PURE__ */ ref(false);
    const rolEtiqueta = computed(() => {
      var _a;
      const rol = (_a = estado.usuario) == null ? void 0 : _a.rol;
      if (rol === "admin") return "error";
      if (rol === "gestor") return "aviso";
      return "exito";
    });
    async function onCerrarSesion() {
      try {
        await cerrarSesion();
        notificar("Sesión cerrada", "exito");
        router2.push({ name: "inicio" });
      } catch (err) {
        notificarError(err);
      }
    }
    return (_ctx, _cache) => {
      var _a, _b;
      const _component_router_link = resolveComponent("router-link");
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock("div", _hoisted_1$j, [
        createBaseVNode("aside", {
          class: normalizeClass(["sidebar", { abierto: menuAbierto.value }])
        }, [
          createBaseVNode("div", _hoisted_2$i, [
            createVNode(_component_router_link, {
              to: "/panel",
              class: "logo"
            }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode("HUELLACERO", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("nav", {
            class: "menu",
            onClick: _cache[0] || (_cache[0] = ($event) => menuAbierto.value = false)
          }, [
            createVNode(_component_router_link, { to: "/panel" }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode("Inicio", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/panel/correos" }, {
              default: withCtx(() => [..._cache[5] || (_cache[5] = [
                createTextVNode("Correos", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/panel/cuentas" }, {
              default: withCtx(() => [..._cache[6] || (_cache[6] = [
                createTextVNode("Cuentas online", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/panel/comprobaciones" }, {
              default: withCtx(() => [..._cache[7] || (_cache[7] = [
                createTextVNode("Comprobaciones", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/panel/tareas" }, {
              default: withCtx(() => [..._cache[8] || (_cache[8] = [
                createTextVNode("Tareas", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/panel/informe" }, {
              default: withCtx(() => [..._cache[9] || (_cache[9] = [
                createTextVNode("Informe", -1)
              ])]),
              _: 1
            }),
            _cache[21] || (_cache[21] = createBaseVNode("hr", null, null, -1)),
            createVNode(_component_router_link, { to: "/panel/perfil" }, {
              default: withCtx(() => [..._cache[10] || (_cache[10] = [
                createTextVNode("Mi perfil", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, {
              to: "/ayuda",
              target: "_blank"
            }, {
              default: withCtx(() => [..._cache[11] || (_cache[11] = [
                createTextVNode("Ayuda", -1)
              ])]),
              _: 1
            }),
            unref(esGestor)() ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              _cache[16] || (_cache[16] = createBaseVNode("hr", null, null, -1)),
              _cache[17] || (_cache[17] = createBaseVNode("p", { class: "seccion" }, "Gestión", -1)),
              createVNode(_component_router_link, { to: "/panel/gestion/servicios" }, {
                default: withCtx(() => [..._cache[12] || (_cache[12] = [
                  createTextVNode("Servicios", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, { to: "/panel/gestion/guias" }, {
                default: withCtx(() => [..._cache[13] || (_cache[13] = [
                  createTextVNode("Guías", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, { to: "/panel/gestion/comprobaciones" }, {
                default: withCtx(() => [..._cache[14] || (_cache[14] = [
                  createTextVNode("Comprobaciones del sistema", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_router_link, { to: "/panel/admin/estadisticas" }, {
                default: withCtx(() => [..._cache[15] || (_cache[15] = [
                  createTextVNode("Estadísticas", -1)
                ])]),
                _: 1
              })
            ], 64)) : createCommentVNode("", true),
            unref(esAdmin)() ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              _cache[19] || (_cache[19] = createBaseVNode("hr", null, null, -1)),
              _cache[20] || (_cache[20] = createBaseVNode("p", { class: "seccion" }, "Administración", -1)),
              createVNode(_component_router_link, { to: "/panel/admin/usuarios" }, {
                default: withCtx(() => [..._cache[18] || (_cache[18] = [
                  createTextVNode("Usuarios", -1)
                ])]),
                _: 1
              })
            ], 64)) : createCommentVNode("", true)
          ])
        ], 2),
        createBaseVNode("div", _hoisted_3$i, [
          createBaseVNode("header", _hoisted_4$i, [
            createBaseVNode("button", {
              class: "hamburguesa",
              onClick: _cache[1] || (_cache[1] = ($event) => menuAbierto.value = !menuAbierto.value),
              "aria-label": "Abrir menú"
            }, " ☰ "),
            createBaseVNode("div", _hoisted_5$h, [
              createBaseVNode("span", _hoisted_6$h, toDisplayString((_a = unref(estado).usuario) == null ? void 0 : _a.nombre), 1),
              createBaseVNode("span", {
                class: normalizeClass(["etiqueta", rolEtiqueta.value])
              }, toDisplayString((_b = unref(estado).usuario) == null ? void 0 : _b.rol), 3)
            ]),
            createBaseVNode("button", {
              class: "btn btn-secundario btn-pequeno",
              onClick: onCerrarSesion
            }, " Cerrar sesión ")
          ]),
          createBaseVNode("main", _hoisted_7$h, [
            createVNode(_component_router_view)
          ])
        ]),
        menuAbierto.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "overlay",
          onClick: _cache[2] || (_cache[2] = ($event) => menuAbierto.value = false)
        })) : createCommentVNode("", true)
      ]);
    };
  }
};
const LayoutPrivado = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-33559d73"]]);
const _sfc_main$i = {};
const _hoisted_1$i = { class: "contenedor" };
const _hoisted_2$h = { class: "hero" };
const _hoisted_3$h = { class: "acciones" };
const _hoisted_4$h = { class: "info" };
function _sfc_render$1(_ctx, _cache) {
  const _component_router_link = resolveComponent("router-link");
  return openBlock(), createElementBlock("div", _hoisted_1$i, [
    createBaseVNode("section", _hoisted_2$h, [
      _cache[2] || (_cache[2] = createBaseVNode("h1", null, "Toma el control de tu huella digital", -1)),
      _cache[3] || (_cache[3] = createBaseVNode("p", { class: "subtitulo" }, " Comprueba si tus correos y cuentas online aparecen en brechas de seguridad y recibe un plan de acción claro para reducir tu exposición. ", -1)),
      createBaseVNode("div", _hoisted_3$h, [
        createVNode(_component_router_link, {
          to: "/registro",
          class: "btn"
        }, {
          default: withCtx(() => [..._cache[0] || (_cache[0] = [
            createTextVNode("Crear cuenta gratis", -1)
          ])]),
          _: 1
        }),
        createVNode(_component_router_link, {
          to: "/login",
          class: "btn btn-secundario"
        }, {
          default: withCtx(() => [..._cache[1] || (_cache[1] = [
            createTextVNode("Iniciar sesión", -1)
          ])]),
          _: 1
        })
      ])
    ]),
    _cache[8] || (_cache[8] = createBaseVNode("section", { class: "caracteristicas" }, [
      createBaseVNode("div", { class: "tarjeta" }, [
        createBaseVNode("h3", null, "Comprobación de brechas"),
        createBaseVNode("p", null, "Analizamos tus correos contra una base de datos de filtraciones conocidas y te decimos donde han aparecido.")
      ]),
      createBaseVNode("div", { class: "tarjeta" }, [
        createBaseVNode("h3", null, "Plan de acción"),
        createBaseVNode("p", null, "Cada brecha detectada genera tareas concretas: cambiar contraseñas, activar 2FA, revisar privacidad...")
      ]),
      createBaseVNode("div", { class: "tarjeta" }, [
        createBaseVNode("h3", null, "Informe de huella"),
        createBaseVNode("p", null, "Visualiza el estado global de tu privacidad y tu nivel de riesgo en un panel sencillo.")
      ])
    ], -1)),
    createBaseVNode("section", _hoisted_4$h, [
      _cache[6] || (_cache[6] = createBaseVNode("h2", null, "¿Como funciona?", -1)),
      _cache[7] || (_cache[7] = createBaseVNode("ol", null, [
        createBaseVNode("li", null, "Crea tu cuenta y registra los correos electronicos que quieras vigilar."),
        createBaseVNode("li", null, "Lanza una comprobación sobre cada correo."),
        createBaseVNode("li", null, "Revisa los resultados y completa las tareas recomendadas."),
        createBaseVNode("li", null, "Consulta tu informe para ver tu progreso.")
      ], -1)),
      createBaseVNode("p", null, [
        createVNode(_component_router_link, { to: "/guias" }, {
          default: withCtx(() => [..._cache[4] || (_cache[4] = [
            createTextVNode("También puedes leer las guias públicas", -1)
          ])]),
          _: 1
        }),
        _cache[5] || (_cache[5] = createTextVNode(" sobre seguridad y privacidad sin necesidad de registrarte. ", -1))
      ])
    ])
  ]);
}
const Inicio = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$1], ["__scopeId", "data-v-171e8967"]]);
const _hoisted_1$h = { class: "contenedor-pequeno" };
const _hoisted_2$g = { class: "tarjeta" };
const _hoisted_3$g = {
  key: 0,
  class: "error-formulario"
};
const _hoisted_4$g = { class: "campo" };
const _hoisted_5$g = { class: "campo" };
const _hoisted_6$g = ["disabled"];
const _hoisted_7$g = { class: "texto-centro mt" };
const _sfc_main$h = {
  __name: "Login",
  setup(__props) {
    const router2 = useRouter();
    const route = useRoute();
    const email = /* @__PURE__ */ ref("");
    const password = /* @__PURE__ */ ref("");
    const error = /* @__PURE__ */ ref(null);
    const enviando = /* @__PURE__ */ ref(false);
    async function enviar() {
      error.value = null;
      enviando.value = true;
      try {
        await iniciarSesion(email.value, password.value);
        notificar("Bienvenido a HUELLACERO", "exito");
        const destino = route.query.redirect || "/panel";
        router2.push(destino);
      } catch (err) {
        error.value = err.message || "Error al iniciar sesión";
      } finally {
        enviando.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$h, [
        createBaseVNode("div", _hoisted_2$g, [
          _cache[6] || (_cache[6] = createBaseVNode("h1", null, "Iniciar sesión", -1)),
          createBaseVNode("form", {
            class: "formulario",
            onSubmit: withModifiers(enviar, ["prevent"])
          }, [
            error.value ? (openBlock(), createElementBlock("div", _hoisted_3$g, toDisplayString(error.value), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_4$g, [
              _cache[2] || (_cache[2] = createBaseVNode("label", { for: "email" }, "Correo electrónico", -1)),
              withDirectives(createBaseVNode("input", {
                id: "email",
                type: "email",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => email.value = $event),
                autocomplete: "email",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  email.value,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_5$g, [
              _cache[3] || (_cache[3] = createBaseVNode("label", { for: "password" }, "Contraseña", -1)),
              withDirectives(createBaseVNode("input", {
                id: "password",
                type: "password",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => password.value = $event),
                autocomplete: "current-password",
                required: ""
              }, null, 512), [
                [vModelText, password.value]
              ])
            ]),
            createBaseVNode("button", {
              class: "btn",
              type: "submit",
              disabled: enviando.value
            }, toDisplayString(enviando.value ? "Entrando..." : "Entrar"), 9, _hoisted_6$g)
          ], 32),
          createBaseVNode("p", _hoisted_7$g, [
            _cache[5] || (_cache[5] = createTextVNode(" ¿No tienes cuenta? ", -1)),
            createVNode(_component_router_link, { to: "/registro" }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode("Crear una cuenta", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$g = { class: "contenedor-pequeno" };
const _hoisted_2$f = { class: "tarjeta" };
const _hoisted_3$f = {
  key: 0,
  class: "error-formulario"
};
const _hoisted_4$f = { class: "campo" };
const _hoisted_5$f = { class: "campo" };
const _hoisted_6$f = { class: "campo" };
const _hoisted_7$f = { class: "campo" };
const _hoisted_8$e = { class: "campo" };
const _hoisted_9$e = { class: "termino" };
const _hoisted_10$c = ["disabled"];
const _hoisted_11$b = { class: "texto-centro mt" };
const _sfc_main$g = {
  __name: "Registro",
  setup(__props) {
    const router2 = useRouter();
    const nombre = /* @__PURE__ */ ref("");
    const email = /* @__PURE__ */ ref("");
    const password = /* @__PURE__ */ ref("");
    const password2 = /* @__PURE__ */ ref("");
    const acepta = /* @__PURE__ */ ref(false);
    const error = /* @__PURE__ */ ref(null);
    const enviando = /* @__PURE__ */ ref(false);
    async function enviar() {
      error.value = null;
      if (password.value !== password2.value) {
        error.value = "Las contraseñas no coinciden";
        return;
      }
      enviando.value = true;
      try {
        await api.post("/api/auth/registro", {
          nombre: nombre.value,
          email: email.value,
          password: password.value
        });
        notificar("Cuenta creada. Inicia sesión para entrar.", "exito");
        router2.push({ name: "login" });
      } catch (err) {
        error.value = err.message || "Error al crear la cuenta";
      } finally {
        enviando.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$g, [
        createBaseVNode("div", _hoisted_2$f, [
          _cache[13] || (_cache[13] = createBaseVNode("h1", null, "Crear una cuenta", -1)),
          createBaseVNode("form", {
            class: "formulario",
            onSubmit: withModifiers(enviar, ["prevent"])
          }, [
            error.value ? (openBlock(), createElementBlock("div", _hoisted_3$f, toDisplayString(error.value), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_4$f, [
              _cache[5] || (_cache[5] = createBaseVNode("label", { for: "nombre" }, "Nombre", -1)),
              withDirectives(createBaseVNode("input", {
                id: "nombre",
                type: "text",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => nombre.value = $event),
                minlength: "2",
                maxlength: "100",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  nombre.value,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_5$f, [
              _cache[6] || (_cache[6] = createBaseVNode("label", { for: "email" }, "Correo electrónico", -1)),
              withDirectives(createBaseVNode("input", {
                id: "email",
                type: "email",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => email.value = $event),
                autocomplete: "email",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  email.value,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_6$f, [
              _cache[7] || (_cache[7] = createBaseVNode("label", { for: "password" }, "Contraseña", -1)),
              withDirectives(createBaseVNode("input", {
                id: "password",
                type: "password",
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => password.value = $event),
                autocomplete: "new-password",
                required: ""
              }, null, 512), [
                [vModelText, password.value]
              ]),
              _cache[8] || (_cache[8] = createBaseVNode("span", { class: "ayuda" }, " Mínimo 8 caracteres con mayusculas, minusculas, número y un caracter especial. ", -1))
            ]),
            createBaseVNode("div", _hoisted_7$f, [
              _cache[9] || (_cache[9] = createBaseVNode("label", { for: "password2" }, "Repite la contraseña", -1)),
              withDirectives(createBaseVNode("input", {
                id: "password2",
                type: "password",
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => password2.value = $event),
                autocomplete: "new-password",
                required: ""
              }, null, 512), [
                [vModelText, password2.value]
              ])
            ]),
            createBaseVNode("div", _hoisted_8$e, [
              createBaseVNode("label", _hoisted_9$e, [
                withDirectives(createBaseVNode("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => acepta.value = $event),
                  required: ""
                }, null, 512), [
                  [vModelCheckbox, acepta.value]
                ]),
                _cache[10] || (_cache[10] = createTextVNode(" Acepto los terminos de uso y la politica de privacidad ", -1))
              ])
            ]),
            createBaseVNode("button", {
              class: "btn",
              type: "submit",
              disabled: enviando.value
            }, toDisplayString(enviando.value ? "Creando..." : "Crear cuenta"), 9, _hoisted_10$c)
          ], 32),
          createBaseVNode("p", _hoisted_11$b, [
            _cache[12] || (_cache[12] = createTextVNode(" ¿Ya tienes cuenta? ", -1)),
            createVNode(_component_router_link, { to: "/login" }, {
              default: withCtx(() => [..._cache[11] || (_cache[11] = [
                createTextVNode("Inicia sesión", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const Registro = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-22fd9ac7"]]);
const _hoisted_1$f = { class: "contenedor" };
const _hoisted_2$e = { class: "filtros mt" };
const _hoisted_3$e = { class: "campo" };
const _hoisted_4$e = { class: "campo" };
const _hoisted_5$e = ["value"];
const _hoisted_6$e = {
  key: 0,
  class: "texto-centro mt-2 texto-suave"
};
const _hoisted_7$e = {
  key: 1,
  class: "texto-centro mt-2 texto-suave"
};
const _hoisted_8$d = {
  key: 2,
  class: "lista mt-2"
};
const _hoisted_9$d = { class: "etiqueta" };
const _hoisted_10$b = { class: "texto-suave meta" };
const _sfc_main$f = {
  __name: "Guias",
  setup(__props) {
    const guias = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const busqueda = /* @__PURE__ */ ref("");
    const categoria = /* @__PURE__ */ ref("");
    const categorias = computed(() => {
      const set = new Set(guias.value.map((g) => g.categoria));
      return [...set].sort();
    });
    const guiasFiltradas = computed(() => {
      const q = busqueda.value.trim().toLowerCase();
      return guias.value.filter((g) => {
        if (categoria.value && g.categoria !== categoria.value) return false;
        if (q && !`${g.titulo} ${g.categoria}`.toLowerCase().includes(q)) return false;
        return true;
      });
    });
    function formatearFecha(iso) {
      if (!iso) return "";
      const d = new Date(iso);
      return d.toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" });
    }
    onMounted(async () => {
      try {
        guias.value = await api.get("/api/guias");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$f, [
        _cache[5] || (_cache[5] = createBaseVNode("h1", null, "Guias de seguridad y privacidad", -1)),
        _cache[6] || (_cache[6] = createBaseVNode("p", { class: "texto-suave" }, " Aprende a proteger tu información personal y reducir tu huella digital. Estas guias son públicas, no necesitas registrarte para leerlas. ", -1)),
        createBaseVNode("div", _hoisted_2$e, [
          createBaseVNode("div", _hoisted_3$e, [
            _cache[2] || (_cache[2] = createBaseVNode("label", { for: "busqueda" }, "Buscar", -1)),
            withDirectives(createBaseVNode("input", {
              id: "busqueda",
              type: "search",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => busqueda.value = $event),
              placeholder: "Título o categoria..."
            }, null, 512), [
              [vModelText, busqueda.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_4$e, [
            _cache[4] || (_cache[4] = createBaseVNode("label", { for: "categoria" }, "Categoría", -1)),
            withDirectives(createBaseVNode("select", {
              id: "categoria",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => categoria.value = $event)
            }, [
              _cache[3] || (_cache[3] = createBaseVNode("option", { value: "" }, "Todas", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(categorias.value, (c) => {
                return openBlock(), createElementBlock("option", {
                  key: c,
                  value: c
                }, toDisplayString(c), 9, _hoisted_5$e);
              }), 128))
            ], 512), [
              [vModelSelect, categoria.value]
            ])
          ])
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_6$e, "Cargando guias...")) : guiasFiltradas.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_7$e, " No hay guias que coincidan con la busqueda. ")) : (openBlock(), createElementBlock("div", _hoisted_8$d, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(guiasFiltradas.value, (g) => {
            return openBlock(), createElementBlock("article", {
              key: g.id_guia,
              class: "tarjeta-guia"
            }, [
              createBaseVNode("span", _hoisted_9$d, toDisplayString(g.categoria), 1),
              createBaseVNode("h3", null, [
                createVNode(_component_router_link, {
                  to: { name: "guia-detalle", params: { id: g.id_guia } }
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(g.titulo), 1)
                  ]),
                  _: 2
                }, 1032, ["to"])
              ]),
              createBaseVNode("p", _hoisted_10$b, " Por " + toDisplayString(g.autor) + " · " + toDisplayString(formatearFecha(g.fecha_publicacion)), 1)
            ]);
          }), 128))
        ]))
      ]);
    };
  }
};
const Guias = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-e2f8a775"]]);
const _hoisted_1$e = { class: "contenedor-pequeno contenedor-articulo" };
const _hoisted_2$d = {
  key: 0,
  class: "texto-centro texto-suave"
};
const _hoisted_3$d = {
  key: 1,
  class: "error-formulario"
};
const _hoisted_4$d = { key: 2 };
const _hoisted_5$d = { class: "etiqueta" };
const _hoisted_6$d = { class: "meta texto-suave" };
const _hoisted_7$d = { class: "contenido" };
const _sfc_main$e = {
  __name: "GuiaDetalle",
  setup(__props) {
    const route = useRoute();
    const guia = /* @__PURE__ */ ref(null);
    const cargando = /* @__PURE__ */ ref(true);
    const error = /* @__PURE__ */ ref(null);
    const parrafos = computed(() => {
      var _a;
      if (!((_a = guia.value) == null ? void 0 : _a.contenido)) return [];
      return guia.value.contenido.split(/\n+/).map((p2) => p2.trim()).filter((p2) => p2.length > 0);
    });
    function formatearFecha(iso) {
      if (!iso) return "";
      return new Date(iso).toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" });
    }
    async function cargar(id) {
      cargando.value = true;
      error.value = null;
      guia.value = null;
      try {
        guia.value = await api.get(`/api/guias/${id}`);
      } catch (err) {
        error.value = err.message || "No se pudo cargar la guia";
      } finally {
        cargando.value = false;
      }
    }
    onMounted(() => cargar(route.params.id));
    watch(() => route.params.id, (nuevo) => {
      if (nuevo) cargar(nuevo);
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$e, [
        createBaseVNode("p", null, [
          createVNode(_component_router_link, { to: "/guias" }, {
            default: withCtx(() => [..._cache[0] || (_cache[0] = [
              createTextVNode("← Volver a las guias", -1)
            ])]),
            _: 1
          })
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_2$d, "Cargando...")) : error.value ? (openBlock(), createElementBlock("div", _hoisted_3$d, toDisplayString(error.value), 1)) : guia.value ? (openBlock(), createElementBlock("article", _hoisted_4$d, [
          createBaseVNode("span", _hoisted_5$d, toDisplayString(guia.value.categoria), 1),
          createBaseVNode("h1", null, toDisplayString(guia.value.titulo), 1),
          createBaseVNode("p", _hoisted_6$d, " Por " + toDisplayString(guia.value.autor) + " · " + toDisplayString(formatearFecha(guia.value.fecha_publicacion)), 1),
          createBaseVNode("div", _hoisted_7$d, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(parrafos.value, (parrafo, i) => {
              return openBlock(), createElementBlock("p", { key: i }, toDisplayString(parrafo), 1);
            }), 128))
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const GuiaDetalle = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-b93a1db8"]]);
const _sfc_main$d = {};
const _hoisted_1$d = { class: "contenedor ayuda" };
function _sfc_render(_ctx, _cache) {
  return openBlock(), createElementBlock("div", _hoisted_1$d, [..._cache[0] || (_cache[0] = [
    createStaticVNode('<h1 data-v-f6ae218c>Centro de ayuda</h1><p class="texto-suave" data-v-f6ae218c> Aquí encontrarás respuestas a las dudas más frecuentes y guías paso a paso para sacar el máximo partido a HUELLACERO. Si no encuentras lo que buscas, contacta con un administrador desde tu perfil. </p><nav class="indice tarjeta mt-2" data-v-f6ae218c><h3 data-v-f6ae218c>Índice</h3><ol data-v-f6ae218c><li data-v-f6ae218c><a href="#introduccion" data-v-f6ae218c>¿Qué es HUELLACERO?</a></li><li data-v-f6ae218c><a href="#usuarios" data-v-f6ae218c>Para usuarios registrados</a></li><li data-v-f6ae218c><a href="#gestores" data-v-f6ae218c>Para gestores</a></li><li data-v-f6ae218c><a href="#admins" data-v-f6ae218c>Para administradores</a></li><li data-v-f6ae218c><a href="#faq" data-v-f6ae218c>Preguntas frecuentes</a></li><li data-v-f6ae218c><a href="#glosario" data-v-f6ae218c>Glosario</a></li></ol></nav><section id="introduccion" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>¿Qué es HUELLACERO?</h2><p data-v-f6ae218c> HUELLACERO es una aplicación web que te ayuda a comprobar si tus datos personales aparecen en brechas de seguridad conocidas y a reducir tu huella digital. Funciona en tres pasos: </p><ol data-v-f6ae218c><li data-v-f6ae218c>Registras los correos electrónicos y cuentas online que quieras vigilar.</li><li data-v-f6ae218c>Lanzas comprobaciones para ver si esos correos han aparecido en filtraciones.</li><li data-v-f6ae218c>Sigues las tareas recomendadas para corregir tu exposición.</li></ol><p data-v-f6ae218c> En tu informe podrás ver de un vistazo el nivel de riesgo de tu huella digital y los pasos que te quedan para mejorarlo. </p></section><section id="usuarios" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>Para usuarios registrados</h2><details data-v-f6ae218c><summary data-v-f6ae218c>Cómo registrarse y crear una cuenta</summary><p data-v-f6ae218c> Pulsa <strong data-v-f6ae218c>&quot;Registrarse&quot;</strong> en la página de inicio. Introduce tu nombre, correo electrónico y una contraseña que cumpla los requisitos de seguridad: al menos 8 caracteres con mayúsculas, minúsculas, números y un carácter especial. Acepta los términos de uso y pulsa <strong data-v-f6ae218c>&quot;Crear cuenta&quot;</strong>. Después podrás iniciar sesión inmediatamente. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Añadir un correo a vigilar</summary><p data-v-f6ae218c> Desde tu panel, ve a <strong data-v-f6ae218c>&quot;Correos&quot;</strong>. Escribe la dirección en el campo <em data-v-f6ae218c>Correo electrónico</em> y pulsa <strong data-v-f6ae218c>&quot;Añadir&quot;</strong>. Puedes añadir tantos correos como quieras: el personal, el del trabajo, alias antiguos que aún uses, etc. Cuantos más correos vigiles, más completa será tu huella digital. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Registrar tus cuentas online</summary><p data-v-f6ae218c> En la sección <strong data-v-f6ae218c>&quot;Cuentas online&quot;</strong> puedes asociar tus cuentas en distintos servicios (Facebook, Google, LinkedIn, etc.). Selecciona el servicio del desplegable, indica el nombre de usuario que tienes en él y pulsa <strong data-v-f6ae218c>&quot;Añadir cuenta&quot;</strong>. Si una cuenta ya no la usas, márcala como <em data-v-f6ae218c>cerrada</em> en lugar de eliminarla, así mantienes el historial. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Lanzar una comprobación de brechas</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>&quot;Comprobaciones&quot;</strong>, selecciona uno de tus correos en el desplegable y pulsa <strong data-v-f6ae218c>&quot;Comprobar&quot;</strong>. El sistema buscará coincidencias con las brechas conocidas y te llevará al detalle del resultado. Si se detectan brechas, se generarán automáticamente tareas recomendadas para corregir tu exposición. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Interpretar los resultados</summary><p data-v-f6ae218c> Cada brecha detectada incluye: </p><ul data-v-f6ae218c><li data-v-f6ae218c><strong data-v-f6ae218c>Nombre y fecha de la brecha</strong>: identifica el incidente.</li><li data-v-f6ae218c><strong data-v-f6ae218c>Datos expuestos</strong>: qué información tuya quedó al descubierto.</li><li data-v-f6ae218c><strong data-v-f6ae218c>Gravedad</strong>: la calculamos a partir del tipo de datos. <span class="etiqueta gravedad-critica" data-v-f6ae218c>Crítica</span> si se filtraron contraseñas en claro, <span class="etiqueta gravedad-alta" data-v-f6ae218c>Alta</span> si fueron contraseñas cifradas, <span class="etiqueta gravedad-media" data-v-f6ae218c>Media</span> para datos personales (teléfono, ubicación) y <span class="etiqueta gravedad-baja" data-v-f6ae218c>Baja</span> en el resto. </li></ul></details><details data-v-f6ae218c><summary data-v-f6ae218c>Gestionar tus tareas</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>&quot;Tareas&quot;</strong> verás las acciones recomendadas (cambiar contraseñas, activar 2FA, revisar privacidad, etc.). Filtra por estado y prioridad. Cuando empieces a trabajar en una pulsa <strong data-v-f6ae218c>&quot;Marcar en progreso&quot;</strong> y, cuando la termines, <strong data-v-f6ae218c>&quot;Marcar completada&quot;</strong>. Tu informe se actualiza al instante para reflejar el progreso. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Ver el informe de huella digital</summary><p data-v-f6ae218c> Tu informe muestra cifras agregadas (correos, cuentas, brechas, tareas), un nivel de riesgo calculado (bajo, medio, alto o crítico) y un detalle por gravedad. Puedes <strong data-v-f6ae218c>descargar el informe en PDF</strong> con el botón de la parte superior derecha. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Cambiar tu contraseña</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>&quot;Mi perfil&quot;</strong>, en la sección de cambio de contraseña, introduce tu contraseña actual y la nueva (que debe cumplir los requisitos de seguridad). Si no recuerdas la actual, contacta con un administrador para que reinicie tu cuenta. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Eliminar tu cuenta</summary><p data-v-f6ae218c> En la zona inferior de <strong data-v-f6ae218c>&quot;Mi perfil&quot;</strong> tienes el botón <strong data-v-f6ae218c>&quot;Eliminar mi cuenta&quot;</strong>. Se te pedirá confirmación dos veces. Al hacerlo, se eliminarán todos tus correos vigilados, cuentas online, comprobaciones y tareas. Esta acción es irreversible. </p></details></section><section id="gestores" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>Para gestores</h2><p class="texto-suave" data-v-f6ae218c> Los gestores mantienen el catálogo de servicios y guías y revisan la actividad del sistema. Verás estas opciones bajo el epígrafe <strong data-v-f6ae218c>&quot;Gestión&quot;</strong> de tu menú lateral. </p><details data-v-f6ae218c><summary data-v-f6ae218c>Mantener el catálogo de servicios</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>Gestión → Servicios</strong> puedes añadir, editar y eliminar los servicios online disponibles para los usuarios. Cada servicio requiere un nombre, una categoría y opcionalmente una URL y una descripción. <strong data-v-f6ae218c>No se puede eliminar un servicio si hay cuentas de usuario asociadas a él</strong>; primero deben moverse o desasociarse. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Publicar y editar guías</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>Gestión → Guías</strong> creas el contenido educativo que verán los usuarios. Cada guía tiene título, categoría y contenido (separa los párrafos con saltos de línea). Marca la guía como <em data-v-f6ae218c>activa</em> para que aparezca en la zona pública, o como <em data-v-f6ae218c>inactiva</em> mientras la preparas. Puedes editar o eliminar cualquier guía existente. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Revisar comprobaciones del sistema</summary><p data-v-f6ae218c><strong data-v-f6ae218c>Gestión → Comprobaciones del sistema</strong> muestra las últimas 200 comprobaciones realizadas en HUELLACERO, con el correo analizado, el usuario que la lanzó y el número de brechas detectadas. Puedes buscar por correo o por nombre de usuario. Pulsa <strong data-v-f6ae218c>&quot;Ver detalle&quot;</strong> para inspeccionar una comprobación concreta. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Consultar estadísticas globales</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>Gestión → Estadísticas</strong> verás el uso global de la plataforma: usuarios, correos, cuentas, comprobaciones, brechas más detectadas y registros por mes. Es la mejor forma de detectar tendencias en la actividad de los usuarios. </p></details></section><section id="admins" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>Para administradores</h2><p class="texto-suave" data-v-f6ae218c> Además de las opciones de gestor, los administradores controlan los usuarios del sistema. Estas opciones están bajo <strong data-v-f6ae218c>&quot;Administración&quot;</strong> en el menú lateral. </p><details data-v-f6ae218c><summary data-v-f6ae218c>Gestionar usuarios y roles</summary><p data-v-f6ae218c> En <strong data-v-f6ae218c>Administración → Usuarios</strong> verás todos los usuarios registrados. Puedes filtrar por nombre/correo, rol o estado. Para cambiar el rol de un usuario, usa el desplegable de su fila; se te pedirá confirmación. </p><p data-v-f6ae218c> Por seguridad, no puedes cambiar tu propio rol ni desactivar tu propia cuenta. Si necesitas degradar tu cuenta, primero promociona a otro usuario a administrador para que lo haga él. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>Activar y desactivar cuentas</summary><p data-v-f6ae218c> El botón <strong data-v-f6ae218c>&quot;Desactivar&quot;</strong> de cada fila bloquea el inicio de sesión de ese usuario sin borrar sus datos. Útil para usuarios temporales o sospechosos. Para reactivar, pulsa <strong data-v-f6ae218c>&quot;Activar&quot;</strong>. La acción se puede revertir en cualquier momento. </p></details></section><section id="faq" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>Preguntas frecuentes</h2><details data-v-f6ae218c><summary data-v-f6ae218c>¿Cómo detecta HUELLACERO las brechas?</summary><p data-v-f6ae218c> Las comprobaciones se ejecutan contra nuestra base de datos local de brechas conocidas (LinkedIn 2021, Facebook 2019, Adobe 2013, Dropbox 2012, Collection #1 y Canva 2019). En el futuro está previsto integrar fuentes externas adicionales como Have I Been Pwned para ampliar la cobertura. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>¿Mis datos están seguros?</summary><p data-v-f6ae218c> Sí. HUELLACERO aplica las medidas de seguridad habituales en una aplicación web profesional: las contraseñas se almacenan cifradas y no son recuperables ni siquiera por el equipo de la aplicación, las sesiones son privadas y solo tú puedes ver tu propia información. Cumplimos con el RGPD y la legislación europea de protección de datos. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>¿Puedo recuperar mi cuenta tras eliminarla?</summary><p data-v-f6ae218c> No. Al eliminar tu cuenta, todos tus datos asociados (correos, cuentas, comprobaciones y tareas) se borran de forma permanente. Si quieres dejar de usar el servicio temporalmente, contacta con un administrador para que desactive tu cuenta. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>¿Por qué algunos correos no detectan ninguna brecha?</summary><p data-v-f6ae218c> Significa que ese correo no aparece en ninguna de las brechas registradas. Es buena señal, pero no garantiza que tus datos estén a salvo: las brechas que aún no se han hecho públicas no se pueden comprobar. Repite la comprobación cada cierto tiempo para detectar nuevas filtraciones. </p></details><details data-v-f6ae218c><summary data-v-f6ae218c>¿Qué hago si veo un correo o cuenta que no es mío?</summary><p data-v-f6ae218c> No debería ocurrir, ya que solo puedes ver tus propios datos. Si detectas algo extraño, cierra sesión, cambia inmediatamente tu contraseña y contacta con un administrador. </p></details></section><section id="glosario" class="seccion-ayuda" data-v-f6ae218c><h2 data-v-f6ae218c>Glosario</h2><dl data-v-f6ae218c><dt data-v-f6ae218c>Brecha de datos</dt><dd data-v-f6ae218c> Incidente en el que datos personales son robados o expuestos sin autorización, normalmente como resultado de un ciberataque o un fallo de seguridad de un servicio. </dd><dt data-v-f6ae218c>Verificación en dos pasos (2FA)</dt><dd data-v-f6ae218c> Capa adicional de seguridad que pide un segundo factor (un código en el móvil, una aplicación o una llave física) además de la contraseña. </dd><dt data-v-f6ae218c>Hash de contraseña</dt><dd data-v-f6ae218c> Resultado de aplicar a la contraseña una función criptográfica irreversible (como bcrypt). Permite verificar la contraseña sin almacenarla en claro. </dd><dt data-v-f6ae218c>RGPD</dt><dd data-v-f6ae218c> Reglamento General de Protección de Datos de la Unión Europea. Te da derecho a acceder, rectificar, suprimir, limitar y portar tus datos personales ante cualquier empresa que los maneje. </dd><dt data-v-f6ae218c>Huella digital</dt><dd data-v-f6ae218c> Conjunto de información sobre ti que está disponible en Internet: correos, cuentas, datos personales filtrados, etc. </dd></dl></section><p class="mt-2 texto-suave texto-centro" data-v-f6ae218c> ¿Sigues con dudas? Contacta con un administrador a través de tu perfil. </p>', 10)
  ])]);
}
const Ayuda = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render], ["__scopeId", "data-v-f6ae218c"]]);
const _hoisted_1$c = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_2$c = {
  key: 1,
  class: "resumen mt"
};
const _hoisted_3$c = { class: "tarjeta-cifra" };
const _hoisted_4$c = { class: "cifra" };
const _hoisted_5$c = { class: "tarjeta-cifra" };
const _hoisted_6$c = { class: "cifra" };
const _hoisted_7$c = { class: "tarjeta-cifra" };
const _hoisted_8$c = { class: "cifra" };
const _hoisted_9$c = { class: "tarjeta-cifra" };
const _hoisted_10$a = { class: "cifra" };
const _hoisted_11$a = {
  key: 2,
  class: "bloque-riesgo mt-2 tarjeta"
};
const _hoisted_12$9 = { class: "flex-entre" };
const _hoisted_13$8 = { class: "texto-suave sin-margen" };
const _hoisted_14$7 = { class: "mt" };
const _hoisted_15$7 = { class: "acciones-rapidas mt-2" };
const _sfc_main$c = {
  __name: "Dashboard",
  setup(__props) {
    const informe = /* @__PURE__ */ ref(null);
    const cargando = /* @__PURE__ */ ref(true);
    const NOMBRES_NIVEL = {
      bajo: "Bajo",
      medio: "Medio",
      alto: "Alto",
      critico: "Crítico"
    };
    const etiquetaNivel = computed(() => {
      var _a;
      return NOMBRES_NIVEL[(_a = informe.value) == null ? void 0 : _a.nivel_riesgo] || "";
    });
    const mensajeRiesgo = computed(() => {
      if (!informe.value) return "";
      switch (informe.value.nivel_riesgo) {
        case "bajo":
          return "Tu huella digital está bastante controlada. Sigue revisando periódicamente tus correos y cuentas.";
        case "medio":
          return "Hay algunas brechas y tareas pendientes. Conviene que revises las acciones recomendadas.";
        case "alto":
          return "Se han detectado brechas con datos sensibles. Cambia las contraseñas afectadas y completa las tareas pendientes lo antes posible.";
        case "critico":
          return "Atención: tu exposición es elevada. Cambia inmediatamente las contraseñas y activa la verificación en dos pasos donde puedas.";
        default:
          return "";
      }
    });
    onMounted(async () => {
      try {
        informe.value = await api.get("/api/informe");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    });
    return (_ctx, _cache) => {
      var _a;
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("h1", null, "Hola, " + toDisplayString((_a = unref(estado).usuario) == null ? void 0 : _a.nombre), 1),
        _cache[12] || (_cache[12] = createBaseVNode("p", { class: "texto-suave" }, " Resumen de tu huella digital y accesos rápidos a las acciones más importantes. ", -1)),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_1$c, "Cargando datos...")) : informe.value ? (openBlock(), createElementBlock("div", _hoisted_2$c, [
          createBaseVNode("article", _hoisted_3$c, [
            createBaseVNode("div", _hoisted_4$c, toDisplayString(informe.value.correos), 1),
            _cache[1] || (_cache[1] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Correos monitorizados", -1)),
            createVNode(_component_router_link, {
              to: "/panel/correos",
              class: "enlace"
            }, {
              default: withCtx(() => [..._cache[0] || (_cache[0] = [
                createTextVNode("Gestionar →", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("article", _hoisted_5$c, [
            createBaseVNode("div", _hoisted_6$c, toDisplayString(informe.value.cuentas_activas), 1),
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Cuentas online activas", -1)),
            createVNode(_component_router_link, {
              to: "/panel/cuentas",
              class: "enlace"
            }, {
              default: withCtx(() => [..._cache[2] || (_cache[2] = [
                createTextVNode("Gestionar →", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("article", _hoisted_7$c, [
            createBaseVNode("div", _hoisted_8$c, toDisplayString(informe.value.brechas_distintas), 1),
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Brechas detectadas", -1)),
            createVNode(_component_router_link, {
              to: "/panel/comprobaciones",
              class: "enlace"
            }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode("Ver →", -1)
              ])]),
              _: 1
            })
          ]),
          createBaseVNode("article", _hoisted_9$c, [
            createBaseVNode("div", _hoisted_10$a, toDisplayString(informe.value.tareas_pendientes), 1),
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Tareas pendientes", -1)),
            createVNode(_component_router_link, {
              to: "/panel/tareas",
              class: "enlace"
            }, {
              default: withCtx(() => [..._cache[6] || (_cache[6] = [
                createTextVNode("Ver →", -1)
              ])]),
              _: 1
            })
          ])
        ])) : createCommentVNode("", true),
        informe.value ? (openBlock(), createElementBlock("div", _hoisted_11$a, [
          createBaseVNode("div", _hoisted_12$9, [
            createBaseVNode("div", null, [
              _cache[8] || (_cache[8] = createBaseVNode("h3", { class: "sin-margen" }, "Nivel de riesgo", -1)),
              createBaseVNode("p", _hoisted_13$8, "Puntuación calculada: " + toDisplayString(informe.value.puntuacion), 1)
            ]),
            createBaseVNode("span", {
              class: normalizeClass(["etiqueta-riesgo", "riesgo-" + informe.value.nivel_riesgo])
            }, toDisplayString(etiquetaNivel.value), 3)
          ]),
          createBaseVNode("p", _hoisted_14$7, toDisplayString(mensajeRiesgo.value), 1)
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_15$7, [
          createVNode(_component_router_link, {
            to: "/panel/correos",
            class: "btn"
          }, {
            default: withCtx(() => [..._cache[9] || (_cache[9] = [
              createTextVNode("Añadir un correo", -1)
            ])]),
            _: 1
          }),
          createVNode(_component_router_link, {
            to: "/panel/comprobaciones",
            class: "btn btn-secundario"
          }, {
            default: withCtx(() => [..._cache[10] || (_cache[10] = [
              createTextVNode("Lanzar una comprobación", -1)
            ])]),
            _: 1
          }),
          createVNode(_component_router_link, {
            to: "/panel/informe",
            class: "btn btn-secundario"
          }, {
            default: withCtx(() => [..._cache[11] || (_cache[11] = [
              createTextVNode("Ver informe completo", -1)
            ])]),
            _: 1
          })
        ])
      ]);
    };
  }
};
const Dashboard = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-90082454"]]);
const _hoisted_1$b = { class: "tarjeta mt" };
const _hoisted_2$b = { class: "campo flex-1" };
const _hoisted_3$b = ["disabled"];
const _hoisted_4$b = { class: "mt-2" };
const _hoisted_5$b = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_6$b = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_7$b = {
  key: 2,
  class: "tabla"
};
const _hoisted_8$b = { class: "acciones" };
const _hoisted_9$b = ["onClick"];
const _sfc_main$b = {
  __name: "Correos",
  setup(__props) {
    const correos = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const nuevoEmail = /* @__PURE__ */ ref("");
    const anadiendo = /* @__PURE__ */ ref(false);
    async function cargar() {
      cargando.value = true;
      try {
        correos.value = await api.get("/api/correos");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function anadir() {
      if (!nuevoEmail.value) return;
      anadiendo.value = true;
      try {
        await api.post("/api/correos", { email: nuevoEmail.value });
        notificar("Correo añadido", "exito");
        nuevoEmail.value = "";
        cargar();
      } catch (err) {
        notificarError(err);
      } finally {
        anadiendo.value = false;
      }
    }
    async function eliminar(c) {
      if (!confirm(`¿Eliminar el correo ${c.email}? También se borraran sus comprobaciones.`)) return;
      try {
        await api.del(`/api/correos/${c.id_correo}`);
        notificar("Correo eliminado", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[4] || (_cache[4] = createBaseVNode("h1", null, "Mis correos electronicos", -1)),
        _cache[5] || (_cache[5] = createBaseVNode("p", { class: "texto-suave" }, " Añade los correos que quieras vigilar. Después podras lanzar comprobaciones desde la seccion de Comprobaciones para ver si han aparecido en alguna brecha. ", -1)),
        createBaseVNode("section", _hoisted_1$b, [
          _cache[2] || (_cache[2] = createBaseVNode("h3", null, "Añadir un correo nuevo", -1)),
          createBaseVNode("form", {
            class: "formulario inline",
            onSubmit: withModifiers(anadir, ["prevent"])
          }, [
            createBaseVNode("div", _hoisted_2$b, [
              _cache[1] || (_cache[1] = createBaseVNode("label", { for: "email" }, "Correo electrónico", -1)),
              withDirectives(createBaseVNode("input", {
                id: "email",
                type: "email",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => nuevoEmail.value = $event),
                placeholder: "ejemplo@correo.com",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  nuevoEmail.value,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("button", {
              class: "btn",
              type: "submit",
              disabled: anadiendo.value
            }, toDisplayString(anadiendo.value ? "Añadiendo..." : "Añadir"), 9, _hoisted_3$b)
          ], 32)
        ]),
        createBaseVNode("section", _hoisted_4$b, [
          createBaseVNode("h3", null, "Correos registrados (" + toDisplayString(correos.value.length) + ")", 1),
          cargando.value ? (openBlock(), createElementBlock("div", _hoisted_5$b, "Cargando...")) : correos.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_6$b, " Aún no has añadido ningun correo. ")) : (openBlock(), createElementBlock("table", _hoisted_7$b, [
            _cache[3] || (_cache[3] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Correo"),
                createBaseVNode("th", null, "Estado"),
                createBaseVNode("th", null, "Fecha de alta"),
                createBaseVNode("th")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(correos.value, (c) => {
                return openBlock(), createElementBlock("tr", {
                  key: c.id_correo
                }, [
                  createBaseVNode("td", null, toDisplayString(c.email), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", c.verificado ? "exito" : "aviso"])
                    }, toDisplayString(c.verificado ? "verificado" : "pendiente"), 3)
                  ]),
                  createBaseVNode("td", null, toDisplayString(formatearFecha(c.fecha_alta)), 1),
                  createBaseVNode("td", _hoisted_8$b, [
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-peligro",
                      onClick: ($event) => eliminar(c)
                    }, " Eliminar ", 8, _hoisted_9$b)
                  ])
                ]);
              }), 128))
            ])
          ]))
        ])
      ]);
    };
  }
};
const Correos = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-7d90b4b3"]]);
const _hoisted_1$a = { class: "tarjeta mt" };
const _hoisted_2$a = { class: "campo" };
const _hoisted_3$a = ["value"];
const _hoisted_4$a = { class: "campo" };
const _hoisted_5$a = ["disabled"];
const _hoisted_6$a = { class: "mt-2" };
const _hoisted_7$a = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_8$a = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_9$a = {
  key: 2,
  class: "tabla"
};
const _hoisted_10$9 = { key: 1 };
const _hoisted_11$9 = { class: "acciones" };
const _hoisted_12$8 = ["onClick"];
const _hoisted_13$7 = ["onClick"];
const _hoisted_14$6 = ["onClick"];
const _hoisted_15$6 = ["onClick"];
const _sfc_main$a = {
  __name: "Cuentas",
  setup(__props) {
    const cuentas = /* @__PURE__ */ ref([]);
    const servicios = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const nuevoServicio = /* @__PURE__ */ ref("");
    const nuevoUsuario = /* @__PURE__ */ ref("");
    const anadiendo = /* @__PURE__ */ ref(false);
    const editando = /* @__PURE__ */ ref(null);
    const usuarioEdit = /* @__PURE__ */ ref("");
    async function cargar() {
      cargando.value = true;
      try {
        const [cs, ss] = await Promise.all([
          api.get("/api/cuentas"),
          api.get("/api/servicios")
        ]);
        cuentas.value = cs;
        servicios.value = ss;
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function anadir() {
      if (!nuevoServicio.value || !nuevoUsuario.value) return;
      anadiendo.value = true;
      try {
        await api.post("/api/cuentas", {
          id_servicio: parseInt(nuevoServicio.value),
          nombre_usuario: nuevoUsuario.value
        });
        notificar("Cuenta añadida", "exito");
        nuevoServicio.value = "";
        nuevoUsuario.value = "";
        cargar();
      } catch (err) {
        notificarError(err);
      } finally {
        anadiendo.value = false;
      }
    }
    function empezarEdicion(c) {
      editando.value = c.id_cuenta;
      usuarioEdit.value = c.nombre_usuario;
    }
    function cancelar() {
      editando.value = null;
    }
    async function guardarEdicion(c) {
      try {
        await api.put(`/api/cuentas/${c.id_cuenta}`, { nombre_usuario: usuarioEdit.value });
        notificar("Cuenta actualizada", "exito");
        editando.value = null;
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    async function alternarActiva(c) {
      try {
        await api.put(`/api/cuentas/${c.id_cuenta}`, { activa: !c.activa });
        notificar(c.activa ? "Cuenta marcada como cerrada" : "Cuenta reactivada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    async function eliminar(c) {
      if (!confirm(`¿Eliminar tu cuenta en ${c.servicio} (${c.nombre_usuario})?`)) return;
      try {
        await api.del(`/api/cuentas/${c.id_cuenta}`);
        notificar("Cuenta eliminada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[8] || (_cache[8] = createBaseVNode("h1", null, "Mis cuentas online", -1)),
        _cache[9] || (_cache[9] = createBaseVNode("p", { class: "texto-suave" }, " Registra las cuentas que tienes en distintos servicios para tener una vision completa de tu huella digital. ", -1)),
        createBaseVNode("section", _hoisted_1$a, [
          _cache[6] || (_cache[6] = createBaseVNode("h3", null, "Añadir una cuenta", -1)),
          createBaseVNode("form", {
            class: "formulario formulario-grid",
            onSubmit: withModifiers(anadir, ["prevent"])
          }, [
            createBaseVNode("div", _hoisted_2$a, [
              _cache[4] || (_cache[4] = createBaseVNode("label", { for: "servicio" }, "Servicio", -1)),
              withDirectives(createBaseVNode("select", {
                id: "servicio",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => nuevoServicio.value = $event),
                required: ""
              }, [
                _cache[3] || (_cache[3] = createBaseVNode("option", { value: "" }, "Selecciona un servicio", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(servicios.value, (s) => {
                  return openBlock(), createElementBlock("option", {
                    key: s.id_servicio,
                    value: s.id_servicio
                  }, toDisplayString(s.nombre) + " (" + toDisplayString(s.categoria) + ") ", 9, _hoisted_3$a);
                }), 128))
              ], 512), [
                [vModelSelect, nuevoServicio.value]
              ])
            ]),
            createBaseVNode("div", _hoisted_4$a, [
              _cache[5] || (_cache[5] = createBaseVNode("label", { for: "usuario" }, "Nombre de usuario", -1)),
              withDirectives(createBaseVNode("input", {
                id: "usuario",
                type: "text",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => nuevoUsuario.value = $event),
                maxlength: "150",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  nuevoUsuario.value,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("button", {
              class: "btn",
              type: "submit",
              disabled: anadiendo.value
            }, toDisplayString(anadiendo.value ? "Añadiendo..." : "Añadir cuenta"), 9, _hoisted_5$a)
          ], 32)
        ]),
        createBaseVNode("section", _hoisted_6$a, [
          createBaseVNode("h3", null, "Cuentas registradas (" + toDisplayString(cuentas.value.length) + ")", 1),
          cargando.value ? (openBlock(), createElementBlock("div", _hoisted_7$a, "Cargando...")) : cuentas.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_8$a, " Aún no has registrado ninguna cuenta. ")) : (openBlock(), createElementBlock("table", _hoisted_9$a, [
            _cache[7] || (_cache[7] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Servicio"),
                createBaseVNode("th", null, "Categoría"),
                createBaseVNode("th", null, "Usuario"),
                createBaseVNode("th", null, "Estado"),
                createBaseVNode("th", null, "Fecha alta"),
                createBaseVNode("th")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cuentas.value, (c) => {
                return openBlock(), createElementBlock("tr", {
                  key: c.id_cuenta
                }, [
                  createBaseVNode("td", null, toDisplayString(c.servicio), 1),
                  createBaseVNode("td", null, toDisplayString(c.categoria), 1),
                  createBaseVNode("td", null, [
                    editando.value === c.id_cuenta ? withDirectives((openBlock(), createElementBlock("input", {
                      key: 0,
                      type: "text",
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => usuarioEdit.value = $event),
                      class: "input-edicion"
                    }, null, 512)), [
                      [vModelText, usuarioEdit.value]
                    ]) : (openBlock(), createElementBlock("span", _hoisted_10$9, toDisplayString(c.nombre_usuario), 1))
                  ]),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", c.activa ? "exito" : ""])
                    }, toDisplayString(c.activa ? "activa" : "cerrada"), 3)
                  ]),
                  createBaseVNode("td", null, toDisplayString(formatearFecha(c.fecha_alta)), 1),
                  createBaseVNode("td", _hoisted_11$9, [
                    editando.value === c.id_cuenta ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createBaseVNode("button", {
                        class: "btn btn-pequeno",
                        onClick: ($event) => guardarEdicion(c)
                      }, "Guardar", 8, _hoisted_12$8),
                      createBaseVNode("button", {
                        class: "btn btn-pequeno btn-secundario",
                        onClick: cancelar
                      }, "Cancelar")
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createBaseVNode("button", {
                        class: "btn btn-pequeno btn-secundario",
                        onClick: ($event) => empezarEdicion(c)
                      }, "Editar", 8, _hoisted_13$7),
                      createBaseVNode("button", {
                        class: "btn btn-pequeno btn-secundario",
                        onClick: ($event) => alternarActiva(c)
                      }, toDisplayString(c.activa ? "Cerrar" : "Reactivar"), 9, _hoisted_14$6),
                      createBaseVNode("button", {
                        class: "btn btn-pequeno btn-peligro",
                        onClick: ($event) => eliminar(c)
                      }, "Eliminar", 8, _hoisted_15$6)
                    ], 64))
                  ])
                ]);
              }), 128))
            ])
          ]))
        ])
      ]);
    };
  }
};
const Cuentas = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-483837ca"]]);
const _hoisted_1$9 = { class: "tarjeta mt" };
const _hoisted_2$9 = { class: "campo" };
const _hoisted_3$9 = ["value"];
const _hoisted_4$9 = {
  key: 0,
  class: "ayuda"
};
const _hoisted_5$9 = ["disabled"];
const _hoisted_6$9 = { class: "mt-2" };
const _hoisted_7$9 = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_8$9 = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_9$9 = {
  key: 2,
  class: "tabla"
};
const _hoisted_10$8 = {
  key: 0,
  class: "con-brechas"
};
const _hoisted_11$8 = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_12$7 = { class: "texto-derecha" };
const _sfc_main$9 = {
  __name: "Comprobaciones",
  setup(__props) {
    const router2 = useRouter();
    const correos = /* @__PURE__ */ ref([]);
    const comprobaciones = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const correoSeleccionado = /* @__PURE__ */ ref("");
    const lanzando = /* @__PURE__ */ ref(false);
    async function cargar() {
      cargando.value = true;
      try {
        const [cs, comps] = await Promise.all([
          api.get("/api/correos"),
          api.get("/api/comprobaciones")
        ]);
        correos.value = cs;
        comprobaciones.value = comps;
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function lanzar() {
      if (!correoSeleccionado.value) return;
      lanzando.value = true;
      try {
        const r = await api.post("/api/comprobaciones", {
          id_correo: parseInt(correoSeleccionado.value)
        });
        if (r.num_brechas === 0) {
          notificar("Comprobación finalizada: no se han detectado brechas", "exito");
        } else {
          notificar(`Se han detectado ${r.num_brechas} brecha(s) y generado ${r.num_tareas_generadas} tarea(s)`, "aviso", 6e3);
        }
        correoSeleccionado.value = "";
        router2.push({ name: "comprobacion-detalle", params: { id: r.id_comprobacion } });
      } catch (err) {
        notificarError(err);
      } finally {
        lanzando.value = false;
      }
    }
    function estadoClase(estado2) {
      if (estado2 === "completada") return "exito";
      if (estado2 === "error") return "error";
      return "aviso";
    }
    function formatearFechaHora(iso) {
      return iso ? new Date(iso).toLocaleString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", null, [
        _cache[9] || (_cache[9] = createBaseVNode("h1", null, "Comprobaciones de brechas", -1)),
        _cache[10] || (_cache[10] = createBaseVNode("p", { class: "texto-suave" }, " Lanza una comprobación sobre uno de tus correos para detectar si aparece en alguna de las brechas conocidas registradas en el sistema. ", -1)),
        createBaseVNode("section", _hoisted_1$9, [
          _cache[6] || (_cache[6] = createBaseVNode("h3", null, "Lanzar una nueva comprobación", -1)),
          createBaseVNode("form", {
            class: "formulario formulario-grid",
            onSubmit: withModifiers(lanzar, ["prevent"])
          }, [
            createBaseVNode("div", _hoisted_2$9, [
              _cache[5] || (_cache[5] = createBaseVNode("label", { for: "correo" }, "Correo a comprobar", -1)),
              withDirectives(createBaseVNode("select", {
                id: "correo",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => correoSeleccionado.value = $event),
                required: ""
              }, [
                _cache[1] || (_cache[1] = createBaseVNode("option", { value: "" }, "Selecciona un correo", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(correos.value, (c) => {
                  return openBlock(), createElementBlock("option", {
                    key: c.id_correo,
                    value: c.id_correo
                  }, toDisplayString(c.email), 9, _hoisted_3$9);
                }), 128))
              ], 512), [
                [vModelSelect, correoSeleccionado.value]
              ]),
              correos.value.length === 0 ? (openBlock(), createElementBlock("span", _hoisted_4$9, [
                _cache[3] || (_cache[3] = createTextVNode(" Aún no tienes correos. ", -1)),
                createVNode(_component_router_link, { to: "/panel/correos" }, {
                  default: withCtx(() => [..._cache[2] || (_cache[2] = [
                    createTextVNode("Añade uno aqui", -1)
                  ])]),
                  _: 1
                }),
                _cache[4] || (_cache[4] = createTextVNode(". ", -1))
              ])) : createCommentVNode("", true)
            ]),
            createBaseVNode("button", {
              class: "btn",
              type: "submit",
              disabled: lanzando.value || correos.value.length === 0
            }, toDisplayString(lanzando.value ? "Comprobando..." : "Comprobar"), 9, _hoisted_5$9)
          ], 32)
        ]),
        createBaseVNode("section", _hoisted_6$9, [
          createBaseVNode("h3", null, "Comprobaciones realizadas (" + toDisplayString(comprobaciones.value.length) + ")", 1),
          cargando.value ? (openBlock(), createElementBlock("div", _hoisted_7$9, "Cargando...")) : comprobaciones.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_8$9, " Aún no has lanzado ninguna comprobación. ")) : (openBlock(), createElementBlock("table", _hoisted_9$9, [
            _cache[8] || (_cache[8] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Correo"),
                createBaseVNode("th", null, "Fecha"),
                createBaseVNode("th", null, "Estado"),
                createBaseVNode("th", null, "Brechas"),
                createBaseVNode("th")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(comprobaciones.value, (c) => {
                return openBlock(), createElementBlock("tr", {
                  key: c.id_comprobacion
                }, [
                  createBaseVNode("td", null, toDisplayString(c.correo), 1),
                  createBaseVNode("td", null, toDisplayString(formatearFechaHora(c.fecha)), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", estadoClase(c.estado)])
                    }, toDisplayString(c.estado), 3)
                  ]),
                  createBaseVNode("td", null, [
                    c.num_brechas > 0 ? (openBlock(), createElementBlock("strong", _hoisted_10$8, toDisplayString(c.num_brechas), 1)) : (openBlock(), createElementBlock("span", _hoisted_11$8, "Ninguna"))
                  ]),
                  createBaseVNode("td", _hoisted_12$7, [
                    createVNode(_component_router_link, {
                      to: { name: "comprobacion-detalle", params: { id: c.id_comprobacion } },
                      class: "btn btn-pequeno btn-secundario"
                    }, {
                      default: withCtx(() => [..._cache[7] || (_cache[7] = [
                        createTextVNode(" Ver detalle ", -1)
                      ])]),
                      _: 1
                    }, 8, ["to"])
                  ])
                ]);
              }), 128))
            ])
          ]))
        ])
      ]);
    };
  }
};
const Comprobaciones = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-f4613a13"]]);
const _hoisted_1$8 = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_2$8 = {
  key: 1,
  class: "error-formulario"
};
const _hoisted_3$8 = { key: 2 };
const _hoisted_4$8 = { class: "tarjeta" };
const _hoisted_5$8 = { class: "grid" };
const _hoisted_6$8 = { class: "dato-valor" };
const _hoisted_7$8 = { class: "dato-valor" };
const _hoisted_8$8 = { class: "dato-valor" };
const _hoisted_9$8 = { class: "dato-valor" };
const _hoisted_10$7 = { class: "mt-2" };
const _hoisted_11$7 = {
  key: 0,
  class: "exito-grande"
};
const _hoisted_12$6 = { key: 1 };
const _hoisted_13$6 = { class: "lista-brechas" };
const _hoisted_14$5 = { class: "flex-entre" };
const _hoisted_15$5 = { class: "sin-margen" };
const _hoisted_16$5 = { class: "texto-suave" };
const _hoisted_17$3 = { key: 0 };
const _hoisted_18$2 = { key: 0 };
const _hoisted_19$2 = {
  key: 2,
  class: "aviso-tareas mt"
};
const _sfc_main$8 = {
  __name: "ComprobacionDetalle",
  setup(__props) {
    const route = useRoute();
    const comprobacion = /* @__PURE__ */ ref(null);
    const cargando = /* @__PURE__ */ ref(true);
    const error = /* @__PURE__ */ ref(null);
    const NOMBRES_GRAVEDAD = {
      baja: "Baja",
      media: "Media",
      alta: "Alta",
      critica: "Crítica"
    };
    async function cargar(id) {
      cargando.value = true;
      error.value = null;
      comprobacion.value = null;
      try {
        comprobacion.value = await api.get(`/api/comprobaciones/${id}`);
      } catch (err) {
        error.value = err.message || "Error al cargar la comprobación";
      } finally {
        cargando.value = false;
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    function formatearFechaHora(iso) {
      return iso ? new Date(iso).toLocaleString("es-ES") : "";
    }
    onMounted(() => cargar(route.params.id));
    watch(() => route.params.id, (nuevo) => {
      if (nuevo) cargar(nuevo);
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("p", null, [
          createVNode(_component_router_link, { to: "/panel/comprobaciones" }, {
            default: withCtx(() => [..._cache[0] || (_cache[0] = [
              createTextVNode("← Volver a comprobaciones", -1)
            ])]),
            _: 1
          })
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_1$8, "Cargando...")) : error.value ? (openBlock(), createElementBlock("div", _hoisted_2$8, toDisplayString(error.value), 1)) : comprobacion.value ? (openBlock(), createElementBlock("div", _hoisted_3$8, [
          _cache[8] || (_cache[8] = createBaseVNode("h1", null, "Detalle de la comprobación", -1)),
          createBaseVNode("section", _hoisted_4$8, [
            createBaseVNode("div", _hoisted_5$8, [
              createBaseVNode("div", null, [
                _cache[1] || (_cache[1] = createBaseVNode("p", { class: "dato-label" }, "Correo", -1)),
                createBaseVNode("p", _hoisted_6$8, toDisplayString(comprobacion.value.correo), 1)
              ]),
              createBaseVNode("div", null, [
                _cache[2] || (_cache[2] = createBaseVNode("p", { class: "dato-label" }, "Fecha", -1)),
                createBaseVNode("p", _hoisted_7$8, toDisplayString(formatearFechaHora(comprobacion.value.fecha)), 1)
              ]),
              createBaseVNode("div", null, [
                _cache[3] || (_cache[3] = createBaseVNode("p", { class: "dato-label" }, "Estado", -1)),
                createBaseVNode("p", _hoisted_8$8, [
                  createBaseVNode("span", {
                    class: normalizeClass(["etiqueta", comprobacion.value.estado === "completada" ? "exito" : "aviso"])
                  }, toDisplayString(comprobacion.value.estado), 3)
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[4] || (_cache[4] = createBaseVNode("p", { class: "dato-label" }, "Fuente", -1)),
                createBaseVNode("p", _hoisted_9$8, toDisplayString(comprobacion.value.fuente), 1)
              ])
            ])
          ]),
          createBaseVNode("section", _hoisted_10$7, [
            comprobacion.value.resultados.length === 0 ? (openBlock(), createElementBlock("h2", _hoisted_11$7, " No se han detectado brechas ")) : (openBlock(), createElementBlock("h2", _hoisted_12$6, "Brechas detectadas (" + toDisplayString(comprobacion.value.resultados.length) + ")", 1)),
            createBaseVNode("div", _hoisted_13$6, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(comprobacion.value.resultados, (r) => {
                return openBlock(), createElementBlock("article", {
                  key: r.id_resultado,
                  class: "tarjeta brecha"
                }, [
                  createBaseVNode("div", _hoisted_14$5, [
                    createBaseVNode("h3", _hoisted_15$5, toDisplayString(r.brecha), 1),
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", "gravedad-" + r.gravedad])
                    }, " gravedad " + toDisplayString(NOMBRES_GRAVEDAD[r.gravedad]), 3)
                  ]),
                  createBaseVNode("p", _hoisted_16$5, [
                    createTextVNode(" Fecha de la brecha: " + toDisplayString(formatearFecha(r.fecha_brecha)) + " ", 1),
                    r.registros_afectados ? (openBlock(), createElementBlock("span", _hoisted_17$3, " · " + toDisplayString(r.registros_afectados.toLocaleString("es-ES")) + " registros afectados ", 1)) : createCommentVNode("", true)
                  ]),
                  r.descripcion ? (openBlock(), createElementBlock("p", _hoisted_18$2, toDisplayString(r.descripcion), 1)) : createCommentVNode("", true),
                  createBaseVNode("p", null, [
                    _cache[5] || (_cache[5] = createBaseVNode("strong", null, "Datos expuestos:", -1)),
                    createTextVNode(" " + toDisplayString(r.datos_expuestos), 1)
                  ])
                ]);
              }), 128))
            ]),
            comprobacion.value.resultados.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_19$2, [
              createBaseVNode("p", null, [
                _cache[7] || (_cache[7] = createTextVNode(" Se han generado tareas de seguridad recomendadas para corregir esta exposición. ", -1)),
                createVNode(_component_router_link, { to: "/panel/tareas" }, {
                  default: withCtx(() => [..._cache[6] || (_cache[6] = [
                    createTextVNode("Ver mis tareas →", -1)
                  ])]),
                  _: 1
                })
              ])
            ])) : createCommentVNode("", true)
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const ComprobacionDetalle = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-83a891bf"]]);
const _hoisted_1$7 = { class: "filtros mt" };
const _hoisted_2$7 = { class: "campo" };
const _hoisted_3$7 = { class: "campo" };
const _hoisted_4$7 = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_5$7 = {
  key: 1,
  class: "texto-suave mt-2 texto-centro"
};
const _hoisted_6$7 = {
  key: 2,
  class: "lista-tareas mt-2"
};
const _hoisted_7$7 = { class: "cabecera" };
const _hoisted_8$7 = { class: "texto-suave meta" };
const _hoisted_9$7 = { key: 0 };
const _hoisted_10$6 = { class: "acciones-tarea" };
const _hoisted_11$6 = ["onClick"];
const _hoisted_12$5 = ["onClick"];
const _hoisted_13$5 = ["onClick"];
const _sfc_main$7 = {
  __name: "Tareas",
  setup(__props) {
    const tareas = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const filtroEstado = /* @__PURE__ */ ref("");
    const filtroPrioridad = /* @__PURE__ */ ref("");
    async function cargar() {
      cargando.value = true;
      try {
        const params = new URLSearchParams();
        if (filtroEstado.value) params.set("estado", filtroEstado.value);
        if (filtroPrioridad.value) params.set("prioridad", filtroPrioridad.value);
        const url = "/api/tareas" + (params.toString() ? "?" + params.toString() : "");
        tareas.value = await api.get(url);
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function cambiar(tarea, nuevoEstado) {
      try {
        await api.put(`/api/tareas/${tarea.id_tarea}`, { estado: nuevoEstado });
        notificar("Tarea actualizada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function estadoClase(estado2) {
      if (estado2 === "completada") return "exito";
      if (estado2 === "en_progreso") return "aviso";
      return "";
    }
    function etiquetaEstado(estado2) {
      return estado2 === "en_progreso" ? "en progreso" : estado2;
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[6] || (_cache[6] = createBaseVNode("h1", null, "Mis tareas de seguridad", -1)),
        _cache[7] || (_cache[7] = createBaseVNode("p", { class: "texto-suave" }, ' Acciones recomendadas para mejorar tu seguridad. Cuando completes una, pulsa "Marcar completada" para actualizar tu informe. ', -1)),
        createBaseVNode("section", _hoisted_1$7, [
          createBaseVNode("div", _hoisted_2$7, [
            _cache[3] || (_cache[3] = createBaseVNode("label", { for: "estado" }, "Estado", -1)),
            withDirectives(createBaseVNode("select", {
              id: "estado",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filtroEstado.value = $event),
              onChange: cargar
            }, [..._cache[2] || (_cache[2] = [
              createBaseVNode("option", { value: "" }, "Todos", -1),
              createBaseVNode("option", { value: "pendiente" }, "Pendientes", -1),
              createBaseVNode("option", { value: "en_progreso" }, "En progreso", -1),
              createBaseVNode("option", { value: "completada" }, "Completadas", -1)
            ])], 544), [
              [vModelSelect, filtroEstado.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_3$7, [
            _cache[5] || (_cache[5] = createBaseVNode("label", { for: "prioridad" }, "Prioridad", -1)),
            withDirectives(createBaseVNode("select", {
              id: "prioridad",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filtroPrioridad.value = $event),
              onChange: cargar
            }, [..._cache[4] || (_cache[4] = [
              createBaseVNode("option", { value: "" }, "Todas", -1),
              createBaseVNode("option", { value: "alta" }, "Alta", -1),
              createBaseVNode("option", { value: "media" }, "Media", -1),
              createBaseVNode("option", { value: "baja" }, "Baja", -1)
            ])], 544), [
              [vModelSelect, filtroPrioridad.value]
            ])
          ])
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_4$7, "Cargando...")) : tareas.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5$7, " No hay tareas que coincidan con los filtros. ")) : (openBlock(), createElementBlock("section", _hoisted_6$7, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(tareas.value, (t) => {
            return openBlock(), createElementBlock("article", {
              key: t.id_tarea,
              class: normalizeClass(["tarjeta tarea", "estado-" + t.estado])
            }, [
              createBaseVNode("div", _hoisted_7$7, [
                createBaseVNode("span", {
                  class: normalizeClass(["etiqueta", "prio-" + t.prioridad])
                }, "prioridad " + toDisplayString(t.prioridad), 3),
                createBaseVNode("span", {
                  class: normalizeClass(["etiqueta", estadoClase(t.estado)])
                }, toDisplayString(etiquetaEstado(t.estado)), 3)
              ]),
              createBaseVNode("h3", null, toDisplayString(t.descripcion), 1),
              createBaseVNode("p", _hoisted_8$7, [
                createTextVNode(" Tipo: " + toDisplayString(t.tipo) + " ", 1),
                t.brecha ? (openBlock(), createElementBlock("span", _hoisted_9$7, " · Origen: " + toDisplayString(t.brecha), 1)) : createCommentVNode("", true),
                createTextVNode(" · Creada el " + toDisplayString(formatearFecha(t.fecha_creacion)), 1)
              ]),
              createBaseVNode("div", _hoisted_10$6, [
                t.estado === "pendiente" ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "btn btn-pequeno btn-secundario",
                  onClick: ($event) => cambiar(t, "en_progreso")
                }, " Marcar en progreso ", 8, _hoisted_11$6)) : createCommentVNode("", true),
                t.estado !== "completada" ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  class: "btn btn-pequeno",
                  onClick: ($event) => cambiar(t, "completada")
                }, " Marcar completada ", 8, _hoisted_12$5)) : createCommentVNode("", true),
                t.estado === "completada" ? (openBlock(), createElementBlock("button", {
                  key: 2,
                  class: "btn btn-pequeno btn-secundario",
                  onClick: ($event) => cambiar(t, "pendiente")
                }, " Reabrir ", 8, _hoisted_13$5)) : createCommentVNode("", true)
              ])
            ], 2);
          }), 128))
        ]))
      ]);
    };
  }
};
const Tareas = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-ed9115be"]]);
const _hoisted_1$6 = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_2$6 = { key: 1 };
const _hoisted_3$6 = { class: "resumen mt" };
const _hoisted_4$6 = { class: "tarjeta-cifra" };
const _hoisted_5$6 = { class: "cifra" };
const _hoisted_6$6 = { class: "tarjeta-cifra" };
const _hoisted_7$6 = { class: "cifra" };
const _hoisted_8$6 = { class: "tarjeta-cifra" };
const _hoisted_9$6 = { class: "cifra" };
const _hoisted_10$5 = { class: "tarjeta-cifra" };
const _hoisted_11$5 = { class: "cifra" };
const _hoisted_12$4 = { class: "bloque-riesgo mt-2 tarjeta" };
const _hoisted_13$4 = { class: "flex-entre" };
const _hoisted_14$4 = { class: "texto-suave sin-margen" };
const _hoisted_15$4 = {
  key: 0,
  class: "mt-2"
};
const _hoisted_16$4 = { class: "barras" };
const _hoisted_17$2 = { class: "barra-label" };
const _hoisted_18$1 = { class: "barra-valor" };
const _hoisted_19$1 = { class: "barra-fondo" };
const _hoisted_20$1 = {
  key: 1,
  class: "mt-2"
};
const _hoisted_21$1 = { class: "tabla" };
const _hoisted_22$1 = {
  key: 0,
  class: "con-brechas"
};
const _hoisted_23$1 = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_24$1 = { class: "mt-2" };
const _hoisted_25$1 = { class: "lista-estado" };
const _sfc_main$6 = {
  __name: "Informe",
  setup(__props) {
    const informe = /* @__PURE__ */ ref(null);
    const cargando = /* @__PURE__ */ ref(true);
    const NOMBRES_NIVEL = {
      bajo: "Bajo",
      medio: "Medio",
      alto: "Alto",
      critico: "Crítico"
    };
    const NOMBRES_GRAVEDAD = {
      baja: "Baja",
      media: "Media",
      alta: "Alta",
      critica: "Crítica"
    };
    const etiquetaNivel = computed(() => {
      var _a;
      return NOMBRES_NIVEL[(_a = informe.value) == null ? void 0 : _a.nivel_riesgo] || "";
    });
    const gravedadesOrdenadas = computed(() => {
      if (!informe.value) return [];
      const orden = ["critica", "alta", "media", "baja"];
      return [...informe.value.gravedades].sort(
        (a, b) => orden.indexOf(a.gravedad) - orden.indexOf(b.gravedad)
      );
    });
    const maxGravedad = computed(() => {
      if (!informe.value) return 1;
      return Math.max(1, ...informe.value.gravedades.map((g) => g.n));
    });
    function porcentaje(n) {
      return Math.round(n / maxGravedad.value * 100);
    }
    onMounted(async () => {
      try {
        informe.value = await api.get("/api/informe");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[13] || (_cache[13] = createBaseVNode("div", { class: "flex-entre cabecera" }, [
          createBaseVNode("h1", null, "Informe de huella digital"),
          createBaseVNode("a", {
            class: "btn",
            href: "/api/informe/pdf",
            target: "_blank",
            rel: "noopener"
          }, " Descargar PDF ")
        ], -1)),
        _cache[14] || (_cache[14] = createBaseVNode("p", { class: "texto-suave" }, " Vista global del estado de tu privacidad. Incluye todos los datos en los que se basa el indicador de riesgo y las recomendaciones del panel. ", -1)),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_1$6, "Cargando informe...")) : informe.value ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
          createBaseVNode("section", _hoisted_3$6, [
            createBaseVNode("article", _hoisted_4$6, [
              createBaseVNode("div", _hoisted_5$6, toDisplayString(informe.value.correos), 1),
              _cache[0] || (_cache[0] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Correos monitorizados", -1))
            ]),
            createBaseVNode("article", _hoisted_6$6, [
              createBaseVNode("div", _hoisted_7$6, toDisplayString(informe.value.cuentas_activas), 1),
              _cache[1] || (_cache[1] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Cuentas activas", -1))
            ]),
            createBaseVNode("article", _hoisted_8$6, [
              createBaseVNode("div", _hoisted_9$6, toDisplayString(informe.value.brechas_distintas), 1),
              _cache[2] || (_cache[2] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Brechas distintas", -1))
            ]),
            createBaseVNode("article", _hoisted_10$5, [
              createBaseVNode("div", _hoisted_11$5, toDisplayString(informe.value.brechas_total), 1),
              _cache[3] || (_cache[3] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Apariciones totales", -1))
            ])
          ]),
          createBaseVNode("section", _hoisted_12$4, [
            createBaseVNode("div", _hoisted_13$4, [
              createBaseVNode("div", null, [
                _cache[4] || (_cache[4] = createBaseVNode("h3", { class: "sin-margen" }, "Nivel de riesgo", -1)),
                createBaseVNode("p", _hoisted_14$4, "Puntuación: " + toDisplayString(informe.value.puntuacion), 1)
              ]),
              createBaseVNode("span", {
                class: normalizeClass(["etiqueta-riesgo", "riesgo-" + informe.value.nivel_riesgo])
              }, toDisplayString(etiquetaNivel.value), 3)
            ])
          ]),
          informe.value.gravedades.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_15$4, [
            _cache[5] || (_cache[5] = createBaseVNode("h3", null, "Brechas por gravedad", -1)),
            createBaseVNode("div", _hoisted_16$4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(gravedadesOrdenadas.value, (g) => {
                return openBlock(), createElementBlock("div", {
                  key: g.gravedad,
                  class: "barra"
                }, [
                  createBaseVNode("div", _hoisted_17$2, [
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", "gravedad-" + g.gravedad])
                    }, toDisplayString(NOMBRES_GRAVEDAD[g.gravedad]), 3),
                    createBaseVNode("span", _hoisted_18$1, toDisplayString(g.n), 1)
                  ]),
                  createBaseVNode("div", _hoisted_19$1, [
                    createBaseVNode("div", {
                      class: normalizeClass(["barra-relleno", "gravedad-" + g.gravedad]),
                      style: normalizeStyle({ width: porcentaje(g.n) + "%" })
                    }, null, 6)
                  ])
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true),
          informe.value.correos_lista.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_20$1, [
            _cache[7] || (_cache[7] = createBaseVNode("h3", null, "Tus correos vigilados", -1)),
            createBaseVNode("table", _hoisted_21$1, [
              _cache[6] || (_cache[6] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Correo"),
                  createBaseVNode("th", null, "Brechas detectadas")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(informe.value.correos_lista, (c) => {
                  return openBlock(), createElementBlock("tr", {
                    key: c.id_correo
                  }, [
                    createBaseVNode("td", null, toDisplayString(c.email), 1),
                    createBaseVNode("td", null, [
                      c.brechas > 0 ? (openBlock(), createElementBlock("span", _hoisted_22$1, toDisplayString(c.brechas), 1)) : (openBlock(), createElementBlock("span", _hoisted_23$1, "Ninguna"))
                    ])
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          createBaseVNode("section", _hoisted_24$1, [
            _cache[11] || (_cache[11] = createBaseVNode("h3", null, "Estado de tareas", -1)),
            createBaseVNode("ul", _hoisted_25$1, [
              createBaseVNode("li", null, [
                _cache[8] || (_cache[8] = createTextVNode("Pendientes: ", -1)),
                createBaseVNode("strong", null, toDisplayString(informe.value.tareas_pendientes), 1)
              ]),
              createBaseVNode("li", null, [
                _cache[9] || (_cache[9] = createTextVNode("En progreso: ", -1)),
                createBaseVNode("strong", null, toDisplayString(informe.value.tareas_en_progreso), 1)
              ]),
              createBaseVNode("li", null, [
                _cache[10] || (_cache[10] = createTextVNode("Completadas: ", -1)),
                createBaseVNode("strong", null, toDisplayString(informe.value.tareas_completadas), 1)
              ])
            ])
          ]),
          _cache[12] || (_cache[12] = createBaseVNode("p", { class: "mt-2 texto-suave" }, ' Para descargar este informe en PDF, pulsa el botón "Descargar PDF" de la parte superior. ', -1))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const Informe = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-a4ccb094"]]);
const _hoisted_1$5 = { class: "grid mt" };
const _hoisted_2$5 = { class: "tarjeta" };
const _hoisted_3$5 = {
  key: 0,
  class: "error-formulario"
};
const _hoisted_4$5 = { class: "campo" };
const _hoisted_5$5 = { class: "campo" };
const _hoisted_6$5 = { class: "campo" };
const _hoisted_7$5 = ["value"];
const _hoisted_8$5 = { class: "campo" };
const _hoisted_9$5 = ["value"];
const _hoisted_10$4 = ["disabled"];
const _hoisted_11$4 = { class: "tarjeta" };
const _hoisted_12$3 = {
  key: 0,
  class: "error-formulario"
};
const _hoisted_13$3 = { class: "campo" };
const _hoisted_14$3 = { class: "campo" };
const _hoisted_15$3 = { class: "campo" };
const _hoisted_16$3 = ["disabled"];
const _sfc_main$5 = {
  __name: "Perfil",
  setup(__props) {
    const router2 = useRouter();
    const perfil = /* @__PURE__ */ ref({});
    const errorPerfil = /* @__PURE__ */ ref(null);
    const guardando = /* @__PURE__ */ ref(false);
    const passwordActual = /* @__PURE__ */ ref("");
    const passwordNueva = /* @__PURE__ */ ref("");
    const passwordConfirmar = /* @__PURE__ */ ref("");
    const errorPassword = /* @__PURE__ */ ref(null);
    const cambiandoPassword = /* @__PURE__ */ ref(false);
    async function cargar() {
      try {
        perfil.value = await api.get("/api/perfil");
      } catch (err) {
        notificarError(err);
      }
    }
    async function guardar() {
      errorPerfil.value = null;
      guardando.value = true;
      try {
        const r = await api.put("/api/perfil", {
          nombre: perfil.value.nombre,
          email: perfil.value.email
        });
        estado.usuario = r.usuario;
        notificar("Perfil actualizado", "exito");
      } catch (err) {
        errorPerfil.value = err.message;
      } finally {
        guardando.value = false;
      }
    }
    async function cambiarPassword() {
      errorPassword.value = null;
      if (passwordNueva.value !== passwordConfirmar.value) {
        errorPassword.value = "La confirmación no coincide";
        return;
      }
      cambiandoPassword.value = true;
      try {
        await api.put("/api/perfil/password", {
          passwordActual: passwordActual.value,
          passwordNueva: passwordNueva.value
        });
        notificar("Contraseña cambiada correctamente", "exito");
        passwordActual.value = "";
        passwordNueva.value = "";
        passwordConfirmar.value = "";
      } catch (err) {
        errorPassword.value = err.message;
      } finally {
        cambiandoPassword.value = false;
      }
    }
    async function eliminarCuenta() {
      if (!confirm("Esta acción eliminara tu cuenta y todos tus datos. ¿Continuar?")) return;
      if (!confirm("¿Estas seguro? No se podra recuperar.")) return;
      try {
        await api.del("/api/perfil");
        estado.usuario = null;
        notificar("Cuenta eliminada", "exito");
        router2.push({ name: "inicio" });
      } catch (err) {
        notificarError(err);
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[17] || (_cache[17] = createBaseVNode("h1", null, "Mi perfil", -1)),
        _cache[18] || (_cache[18] = createBaseVNode("p", { class: "texto-suave" }, "Datos de tu cuenta y opciones de seguridad.", -1)),
        createBaseVNode("div", _hoisted_1$5, [
          createBaseVNode("section", _hoisted_2$5, [
            _cache[9] || (_cache[9] = createBaseVNode("h3", null, "Datos personales", -1)),
            createBaseVNode("form", {
              class: "formulario",
              onSubmit: withModifiers(guardar, ["prevent"])
            }, [
              errorPerfil.value ? (openBlock(), createElementBlock("div", _hoisted_3$5, toDisplayString(errorPerfil.value), 1)) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_4$5, [
                _cache[5] || (_cache[5] = createBaseVNode("label", { for: "nombre" }, "Nombre", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "nombre",
                  type: "text",
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => perfil.value.nombre = $event),
                  minlength: "2",
                  maxlength: "100",
                  required: ""
                }, null, 512), [
                  [
                    vModelText,
                    perfil.value.nombre,
                    void 0,
                    { trim: true }
                  ]
                ])
              ]),
              createBaseVNode("div", _hoisted_5$5, [
                _cache[6] || (_cache[6] = createBaseVNode("label", { for: "email" }, "Correo electrónico", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "email",
                  type: "email",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => perfil.value.email = $event),
                  required: ""
                }, null, 512), [
                  [
                    vModelText,
                    perfil.value.email,
                    void 0,
                    { trim: true }
                  ]
                ])
              ]),
              createBaseVNode("div", _hoisted_6$5, [
                _cache[7] || (_cache[7] = createBaseVNode("label", null, "Rol", -1)),
                createBaseVNode("input", {
                  value: perfil.value.rol,
                  disabled: ""
                }, null, 8, _hoisted_7$5)
              ]),
              createBaseVNode("div", _hoisted_8$5, [
                _cache[8] || (_cache[8] = createBaseVNode("label", null, "Fecha de registro", -1)),
                createBaseVNode("input", {
                  value: formatearFecha(perfil.value.fecha_registro),
                  disabled: ""
                }, null, 8, _hoisted_9$5)
              ]),
              createBaseVNode("button", {
                class: "btn",
                type: "submit",
                disabled: guardando.value
              }, toDisplayString(guardando.value ? "Guardando..." : "Guardar cambios"), 9, _hoisted_10$4)
            ], 32)
          ]),
          createBaseVNode("section", _hoisted_11$4, [
            _cache[14] || (_cache[14] = createBaseVNode("h3", null, "Cambiar contraseña", -1)),
            createBaseVNode("form", {
              class: "formulario",
              onSubmit: withModifiers(cambiarPassword, ["prevent"])
            }, [
              errorPassword.value ? (openBlock(), createElementBlock("div", _hoisted_12$3, toDisplayString(errorPassword.value), 1)) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_13$3, [
                _cache[10] || (_cache[10] = createBaseVNode("label", { for: "actual" }, "Contraseña actual", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "actual",
                  type: "password",
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => passwordActual.value = $event),
                  autocomplete: "current-password",
                  required: ""
                }, null, 512), [
                  [vModelText, passwordActual.value]
                ])
              ]),
              createBaseVNode("div", _hoisted_14$3, [
                _cache[11] || (_cache[11] = createBaseVNode("label", { for: "nueva" }, "Nueva contraseña", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "nueva",
                  type: "password",
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => passwordNueva.value = $event),
                  autocomplete: "new-password",
                  required: ""
                }, null, 512), [
                  [vModelText, passwordNueva.value]
                ]),
                _cache[12] || (_cache[12] = createBaseVNode("span", { class: "ayuda" }, " Mínimo 8 caracteres con mayusculas, minusculas, número y un caracter especial. ", -1))
              ]),
              createBaseVNode("div", _hoisted_15$3, [
                _cache[13] || (_cache[13] = createBaseVNode("label", { for: "confirmar" }, "Confirmar nueva", -1)),
                withDirectives(createBaseVNode("input", {
                  id: "confirmar",
                  type: "password",
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => passwordConfirmar.value = $event),
                  autocomplete: "new-password",
                  required: ""
                }, null, 512), [
                  [vModelText, passwordConfirmar.value]
                ])
              ]),
              createBaseVNode("button", {
                class: "btn",
                type: "submit",
                disabled: cambiandoPassword.value
              }, toDisplayString(cambiandoPassword.value ? "Cambiando..." : "Cambiar contraseña"), 9, _hoisted_16$3)
            ], 32)
          ])
        ]),
        createBaseVNode("section", { class: "tarjeta zona-peligro mt-2" }, [
          _cache[15] || (_cache[15] = createBaseVNode("h3", null, "Eliminar mi cuenta", -1)),
          _cache[16] || (_cache[16] = createBaseVNode("p", null, " Si eliminas tu cuenta perderas todos tus correos, cuentas, comprobaciones y tareas. Esta acción es irreversible. ", -1)),
          createBaseVNode("button", {
            class: "btn btn-peligro",
            onClick: eliminarCuenta
          }, "Eliminar mi cuenta")
        ])
      ]);
    };
  }
};
const Perfil = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-3eb25442"]]);
const _hoisted_1$4 = { class: "tarjeta mt" };
const _hoisted_2$4 = {
  key: 0,
  class: "error-formulario col-todo"
};
const _hoisted_3$4 = { class: "campo" };
const _hoisted_4$4 = { class: "campo" };
const _hoisted_5$4 = { class: "campo col-todo" };
const _hoisted_6$4 = { class: "campo col-todo" };
const _hoisted_7$4 = { class: "acciones-form col-todo" };
const _hoisted_8$4 = ["disabled"];
const _hoisted_9$4 = { class: "mt-2" };
const _hoisted_10$3 = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_11$3 = {
  key: 1,
  class: "tabla"
};
const _hoisted_12$2 = ["href"];
const _hoisted_13$2 = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_14$2 = { class: "celda-descripcion" };
const _hoisted_15$2 = { class: "acciones" };
const _hoisted_16$2 = ["onClick"];
const _hoisted_17$1 = ["onClick"];
const _sfc_main$4 = {
  __name: "ServiciosGestion",
  setup(__props) {
    const servicios = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const formVacio = () => ({ nombre: "", categoria: "", url: "", descripcion: "" });
    const form = /* @__PURE__ */ ref(formVacio());
    const idEditando = /* @__PURE__ */ ref(null);
    const guardando = /* @__PURE__ */ ref(false);
    const errorForm = /* @__PURE__ */ ref(null);
    async function cargar() {
      cargando.value = true;
      try {
        servicios.value = await api.get("/api/servicios");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    function editar(s) {
      idEditando.value = s.id_servicio;
      form.value = {
        nombre: s.nombre,
        categoria: s.categoria,
        url: s.url || "",
        descripcion: s.descripcion || ""
      };
      errorForm.value = null;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function cancelar() {
      idEditando.value = null;
      form.value = formVacio();
      errorForm.value = null;
    }
    async function guardar() {
      errorForm.value = null;
      guardando.value = true;
      const cuerpo = {
        nombre: form.value.nombre,
        categoria: form.value.categoria,
        url: form.value.url || null,
        descripcion: form.value.descripcion || null
      };
      try {
        if (idEditando.value) {
          await api.put(`/api/servicios/${idEditando.value}`, cuerpo);
          notificar("Servicio actualizado", "exito");
        } else {
          await api.post("/api/servicios", cuerpo);
          notificar("Servicio creado", "exito");
        }
        cancelar();
        cargar();
      } catch (err) {
        errorForm.value = err.message;
      } finally {
        guardando.value = false;
      }
    }
    async function eliminar(s) {
      if (!confirm(`¿Eliminar el servicio ${s.nombre}?`)) return;
      try {
        await api.del(`/api/servicios/${s.id_servicio}`);
        notificar("Servicio eliminado", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function acortarUrl(url) {
      return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[9] || (_cache[9] = createBaseVNode("h1", null, "Catálogo de servicios", -1)),
        _cache[10] || (_cache[10] = createBaseVNode("p", { class: "texto-suave" }, " Servicios online disponibles para que los usuarios asocien sus cuentas. Solo administradores y gestores pueden modificar este catálogo. ", -1)),
        createBaseVNode("section", _hoisted_1$4, [
          createBaseVNode("h3", null, toDisplayString(idEditando.value ? "Editar servicio" : "Añadir un servicio nuevo"), 1),
          createBaseVNode("form", {
            class: "formulario formulario-grid",
            onSubmit: withModifiers(guardar, ["prevent"])
          }, [
            errorForm.value ? (openBlock(), createElementBlock("div", _hoisted_2$4, toDisplayString(errorForm.value), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_3$4, [
              _cache[4] || (_cache[4] = createBaseVNode("label", { for: "nombre" }, "Nombre", -1)),
              withDirectives(createBaseVNode("input", {
                id: "nombre",
                type: "text",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.nombre = $event),
                maxlength: "150",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  form.value.nombre,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_4$4, [
              _cache[5] || (_cache[5] = createBaseVNode("label", { for: "categoria" }, "Categoría", -1)),
              withDirectives(createBaseVNode("input", {
                id: "categoria",
                type: "text",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.categoria = $event),
                maxlength: "100",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  form.value.categoria,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_5$4, [
              _cache[6] || (_cache[6] = createBaseVNode("label", { for: "url" }, "URL", -1)),
              withDirectives(createBaseVNode("input", {
                id: "url",
                type: "url",
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.url = $event),
                maxlength: "500",
                placeholder: "https://..."
              }, null, 512), [
                [
                  vModelText,
                  form.value.url,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_6$4, [
              _cache[7] || (_cache[7] = createBaseVNode("label", { for: "descripcion" }, "Descripción", -1)),
              withDirectives(createBaseVNode("textarea", {
                id: "descripcion",
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.value.descripcion = $event),
                maxlength: "2000",
                rows: "2"
              }, null, 512), [
                [
                  vModelText,
                  form.value.descripcion,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_7$4, [
              createBaseVNode("button", {
                class: "btn",
                type: "submit",
                disabled: guardando.value
              }, toDisplayString(guardando.value ? "Guardando..." : idEditando.value ? "Guardar cambios" : "Crear servicio"), 9, _hoisted_8$4),
              idEditando.value ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "btn btn-secundario",
                type: "button",
                onClick: cancelar
              }, " Cancelar ")) : createCommentVNode("", true)
            ])
          ], 32)
        ]),
        createBaseVNode("section", _hoisted_9$4, [
          createBaseVNode("h3", null, "Servicios registrados (" + toDisplayString(servicios.value.length) + ")", 1),
          cargando.value ? (openBlock(), createElementBlock("div", _hoisted_10$3, "Cargando...")) : (openBlock(), createElementBlock("table", _hoisted_11$3, [
            _cache[8] || (_cache[8] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Nombre"),
                createBaseVNode("th", null, "Categoría"),
                createBaseVNode("th", null, "URL"),
                createBaseVNode("th", null, "Descripción"),
                createBaseVNode("th")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(servicios.value, (s) => {
                return openBlock(), createElementBlock("tr", {
                  key: s.id_servicio
                }, [
                  createBaseVNode("td", null, [
                    createBaseVNode("strong", null, toDisplayString(s.nombre), 1)
                  ]),
                  createBaseVNode("td", null, toDisplayString(s.categoria), 1),
                  createBaseVNode("td", null, [
                    s.url ? (openBlock(), createElementBlock("a", {
                      key: 0,
                      href: s.url,
                      target: "_blank",
                      rel: "noopener noreferrer"
                    }, toDisplayString(acortarUrl(s.url)), 9, _hoisted_12$2)) : (openBlock(), createElementBlock("span", _hoisted_13$2, "—"))
                  ]),
                  createBaseVNode("td", _hoisted_14$2, toDisplayString(s.descripcion || "—"), 1),
                  createBaseVNode("td", _hoisted_15$2, [
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-secundario",
                      onClick: ($event) => editar(s)
                    }, "Editar", 8, _hoisted_16$2),
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-peligro",
                      onClick: ($event) => eliminar(s)
                    }, "Eliminar", 8, _hoisted_17$1)
                  ])
                ]);
              }), 128))
            ])
          ]))
        ])
      ]);
    };
  }
};
const ServiciosGestion = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-f384ba7c"]]);
const _hoisted_1$3 = { class: "tarjeta mt" };
const _hoisted_2$3 = {
  key: 0,
  class: "error-formulario"
};
const _hoisted_3$3 = { class: "campo" };
const _hoisted_4$3 = { class: "campo" };
const _hoisted_5$3 = { class: "campo" };
const _hoisted_6$3 = { class: "campo" };
const _hoisted_7$3 = { class: "check-fila" };
const _hoisted_8$3 = { class: "acciones-form" };
const _hoisted_9$3 = ["disabled"];
const _hoisted_10$2 = { class: "mt-2" };
const _hoisted_11$2 = {
  key: 0,
  class: "texto-suave"
};
const _hoisted_12$1 = {
  key: 1,
  class: "tabla"
};
const _hoisted_13$1 = { class: "acciones" };
const _hoisted_14$1 = ["onClick"];
const _hoisted_15$1 = ["onClick"];
const _hoisted_16$1 = ["onClick"];
const _sfc_main$3 = {
  __name: "GuiasGestion",
  setup(__props) {
    const guias = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const formVacio = () => ({ titulo: "", categoria: "", contenido: "", activa: true });
    const form = /* @__PURE__ */ ref(formVacio());
    const idEditando = /* @__PURE__ */ ref(null);
    const guardando = /* @__PURE__ */ ref(false);
    const errorForm = /* @__PURE__ */ ref(null);
    async function cargar() {
      cargando.value = true;
      try {
        guias.value = await api.get("/api/guias");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function editar(g) {
      try {
        const completa = await api.get(`/api/guias/${g.id_guia}`);
        idEditando.value = g.id_guia;
        form.value = {
          titulo: completa.titulo,
          categoria: completa.categoria,
          contenido: completa.contenido,
          activa: !!completa.activa
        };
        errorForm.value = null;
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        notificarError(err);
      }
    }
    function cancelar() {
      idEditando.value = null;
      form.value = formVacio();
      errorForm.value = null;
    }
    async function guardar() {
      errorForm.value = null;
      guardando.value = true;
      try {
        if (idEditando.value) {
          await api.put(`/api/guias/${idEditando.value}`, {
            titulo: form.value.titulo,
            categoria: form.value.categoria,
            contenido: form.value.contenido,
            activa: form.value.activa
          });
          notificar("Guía actualizada", "exito");
        } else {
          await api.post("/api/guias", {
            titulo: form.value.titulo,
            categoria: form.value.categoria,
            contenido: form.value.contenido,
            activa: form.value.activa
          });
          notificar("Guía publicada", "exito");
        }
        cancelar();
        cargar();
      } catch (err) {
        errorForm.value = err.message;
      } finally {
        guardando.value = false;
      }
    }
    async function alternarActiva(g) {
      try {
        await api.put(`/api/guias/${g.id_guia}`, { activa: !g.activa });
        notificar(g.activa ? "Guía desactivada" : "Guía activada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    async function eliminar(g) {
      if (!confirm(`¿Eliminar la guía "${g.titulo}"? Esta acción es irreversible.`)) return;
      try {
        await api.del(`/api/guias/${g.id_guia}`);
        notificar("Guía eliminada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[10] || (_cache[10] = createBaseVNode("h1", null, "Gestión de guías", -1)),
        _cache[11] || (_cache[11] = createBaseVNode("p", { class: "texto-suave" }, " Crea, edita y publica las guías educativas que verán los usuarios. Las guías marcadas como inactivas no aparecen en la sección pública. ", -1)),
        createBaseVNode("section", _hoisted_1$3, [
          createBaseVNode("h3", null, toDisplayString(idEditando.value ? "Editar guía" : "Nueva guía"), 1),
          createBaseVNode("form", {
            class: "formulario",
            onSubmit: withModifiers(guardar, ["prevent"])
          }, [
            errorForm.value ? (openBlock(), createElementBlock("div", _hoisted_2$3, toDisplayString(errorForm.value), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_3$3, [
              _cache[4] || (_cache[4] = createBaseVNode("label", { for: "titulo" }, "Título", -1)),
              withDirectives(createBaseVNode("input", {
                id: "titulo",
                type: "text",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.titulo = $event),
                maxlength: "255",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  form.value.titulo,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_4$3, [
              _cache[5] || (_cache[5] = createBaseVNode("label", { for: "categoria" }, "Categoría", -1)),
              withDirectives(createBaseVNode("input", {
                id: "categoria",
                type: "text",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.categoria = $event),
                maxlength: "100",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  form.value.categoria,
                  void 0,
                  { trim: true }
                ]
              ])
            ]),
            createBaseVNode("div", _hoisted_5$3, [
              _cache[6] || (_cache[6] = createBaseVNode("label", { for: "contenido" }, "Contenido", -1)),
              withDirectives(createBaseVNode("textarea", {
                id: "contenido",
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.contenido = $event),
                rows: "8",
                required: ""
              }, null, 512), [
                [vModelText, form.value.contenido]
              ]),
              _cache[7] || (_cache[7] = createBaseVNode("span", { class: "ayuda" }, " Separa los párrafos con un salto de línea. Los usuarios verán el texto formateado. ", -1))
            ]),
            createBaseVNode("div", _hoisted_6$3, [
              createBaseVNode("label", _hoisted_7$3, [
                withDirectives(createBaseVNode("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.value.activa = $event)
                }, null, 512), [
                  [vModelCheckbox, form.value.activa]
                ]),
                _cache[8] || (_cache[8] = createTextVNode(" Guía activa (visible para usuarios) ", -1))
              ])
            ]),
            createBaseVNode("div", _hoisted_8$3, [
              createBaseVNode("button", {
                class: "btn",
                type: "submit",
                disabled: guardando.value
              }, toDisplayString(guardando.value ? "Guardando..." : idEditando.value ? "Guardar cambios" : "Publicar guía"), 9, _hoisted_9$3),
              idEditando.value ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "btn btn-secundario",
                type: "button",
                onClick: cancelar
              }, " Cancelar ")) : createCommentVNode("", true)
            ])
          ], 32)
        ]),
        createBaseVNode("section", _hoisted_10$2, [
          createBaseVNode("h3", null, "Guías registradas (" + toDisplayString(guias.value.length) + ")", 1),
          cargando.value ? (openBlock(), createElementBlock("div", _hoisted_11$2, "Cargando...")) : (openBlock(), createElementBlock("table", _hoisted_12$1, [
            _cache[9] || (_cache[9] = createBaseVNode("thead", null, [
              createBaseVNode("tr", null, [
                createBaseVNode("th", null, "Título"),
                createBaseVNode("th", null, "Categoría"),
                createBaseVNode("th", null, "Autor"),
                createBaseVNode("th", null, "Fecha"),
                createBaseVNode("th", null, "Estado"),
                createBaseVNode("th")
              ])
            ], -1)),
            createBaseVNode("tbody", null, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(guias.value, (g) => {
                return openBlock(), createElementBlock("tr", {
                  key: g.id_guia
                }, [
                  createBaseVNode("td", null, [
                    createBaseVNode("strong", null, toDisplayString(g.titulo), 1)
                  ]),
                  createBaseVNode("td", null, toDisplayString(g.categoria), 1),
                  createBaseVNode("td", null, toDisplayString(g.autor), 1),
                  createBaseVNode("td", null, toDisplayString(formatearFecha(g.fecha_publicacion)), 1),
                  createBaseVNode("td", null, [
                    createBaseVNode("span", {
                      class: normalizeClass(["etiqueta", g.activa ? "exito" : ""])
                    }, toDisplayString(g.activa ? "activa" : "inactiva"), 3)
                  ]),
                  createBaseVNode("td", _hoisted_13$1, [
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-secundario",
                      onClick: ($event) => editar(g)
                    }, "Editar", 8, _hoisted_14$1),
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-secundario",
                      onClick: ($event) => alternarActiva(g)
                    }, toDisplayString(g.activa ? "Desactivar" : "Activar"), 9, _hoisted_15$1),
                    createBaseVNode("button", {
                      class: "btn btn-pequeno btn-peligro",
                      onClick: ($event) => eliminar(g)
                    }, "Eliminar", 8, _hoisted_16$1)
                  ])
                ]);
              }), 128))
            ])
          ]))
        ])
      ]);
    };
  }
};
const GuiasGestion = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-fe699b22"]]);
const _hoisted_1$2 = { class: "filtros mt" };
const _hoisted_2$2 = { class: "campo" };
const _hoisted_3$2 = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_4$2 = {
  key: 1,
  class: "texto-suave mt-2 texto-centro"
};
const _hoisted_5$2 = {
  key: 2,
  class: "tabla mt"
};
const _hoisted_6$2 = {
  key: 0,
  class: "con-brechas"
};
const _hoisted_7$2 = {
  key: 1,
  class: "texto-suave"
};
const _hoisted_8$2 = { class: "texto-derecha" };
const _hoisted_9$2 = {
  key: 3,
  class: "mt texto-suave"
};
const _sfc_main$2 = {
  __name: "ComprobacionesGestion",
  setup(__props) {
    const comprobaciones = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const busqueda = /* @__PURE__ */ ref("");
    const comprobacionesFiltradas = computed(() => {
      const q = busqueda.value.trim().toLowerCase();
      if (!q) return comprobaciones.value;
      return comprobaciones.value.filter(
        (c) => c.correo.toLowerCase().includes(q) || (c.usuario || "").toLowerCase().includes(q)
      );
    });
    function estadoClase(estado2) {
      if (estado2 === "completada") return "exito";
      if (estado2 === "error") return "error";
      return "aviso";
    }
    function formatearFechaHora(iso) {
      return iso ? new Date(iso).toLocaleString("es-ES") : "";
    }
    onMounted(async () => {
      try {
        comprobaciones.value = await api.get("/api/comprobaciones/admin");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    });
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", null, [
        _cache[4] || (_cache[4] = createBaseVNode("h1", null, "Comprobaciones del sistema", -1)),
        _cache[5] || (_cache[5] = createBaseVNode("p", { class: "texto-suave" }, " Listado de las comprobaciones de brechas que han realizado los usuarios. Usa esta vista para detectar incidencias o usuarios con riesgo elevado. ", -1)),
        createBaseVNode("div", _hoisted_1$2, [
          createBaseVNode("div", _hoisted_2$2, [
            _cache[1] || (_cache[1] = createBaseVNode("label", { for: "busqueda" }, "Buscar por correo o usuario", -1)),
            withDirectives(createBaseVNode("input", {
              id: "busqueda",
              type: "search",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => busqueda.value = $event),
              placeholder: "ejemplo@correo.com"
            }, null, 512), [
              [vModelText, busqueda.value]
            ])
          ])
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_3$2, "Cargando...")) : comprobacionesFiltradas.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_4$2, " No hay comprobaciones que coincidan con la búsqueda. ")) : (openBlock(), createElementBlock("table", _hoisted_5$2, [
          _cache[3] || (_cache[3] = createBaseVNode("thead", null, [
            createBaseVNode("tr", null, [
              createBaseVNode("th", null, "Fecha"),
              createBaseVNode("th", null, "Usuario"),
              createBaseVNode("th", null, "Correo comprobado"),
              createBaseVNode("th", null, "Estado"),
              createBaseVNode("th", null, "Brechas"),
              createBaseVNode("th")
            ])
          ], -1)),
          createBaseVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(comprobacionesFiltradas.value, (c) => {
              return openBlock(), createElementBlock("tr", {
                key: c.id_comprobacion
              }, [
                createBaseVNode("td", null, toDisplayString(formatearFechaHora(c.fecha)), 1),
                createBaseVNode("td", null, toDisplayString(c.usuario), 1),
                createBaseVNode("td", null, toDisplayString(c.correo), 1),
                createBaseVNode("td", null, [
                  createBaseVNode("span", {
                    class: normalizeClass(["etiqueta", estadoClase(c.estado)])
                  }, toDisplayString(c.estado), 3)
                ]),
                createBaseVNode("td", null, [
                  c.num_brechas > 0 ? (openBlock(), createElementBlock("strong", _hoisted_6$2, toDisplayString(c.num_brechas), 1)) : (openBlock(), createElementBlock("span", _hoisted_7$2, "Ninguna"))
                ]),
                createBaseVNode("td", _hoisted_8$2, [
                  createVNode(_component_router_link, {
                    to: { name: "comprobacion-detalle", params: { id: c.id_comprobacion } },
                    class: "btn btn-pequeno btn-secundario"
                  }, {
                    default: withCtx(() => [..._cache[2] || (_cache[2] = [
                      createTextVNode(" Ver detalle ", -1)
                    ])]),
                    _: 1
                  }, 8, ["to"])
                ])
              ]);
            }), 128))
          ])
        ])),
        comprobaciones.value.length > 0 ? (openBlock(), createElementBlock("p", _hoisted_9$2, " Total: " + toDisplayString(comprobaciones.value.length) + " comprobaciones registradas en el sistema (últimas 200). ", 1)) : createCommentVNode("", true)
      ]);
    };
  }
};
const ComprobacionesGestion = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-20672f4c"]]);
const _hoisted_1$1 = { class: "filtros mt" };
const _hoisted_2$1 = { class: "campo" };
const _hoisted_3$1 = { class: "campo" };
const _hoisted_4$1 = { class: "campo" };
const _hoisted_5$1 = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_6$1 = {
  key: 1,
  class: "tabla mt"
};
const _hoisted_7$1 = { key: 0 };
const _hoisted_8$1 = ["value", "onChange", "disabled"];
const _hoisted_9$1 = { class: "acciones" };
const _hoisted_10$1 = ["disabled", "onClick"];
const _hoisted_11$1 = {
  key: 2,
  class: "mt texto-suave"
};
const _sfc_main$1 = {
  __name: "AdminUsuarios",
  setup(__props) {
    const usuarios = /* @__PURE__ */ ref([]);
    const cargando = /* @__PURE__ */ ref(true);
    const busqueda = /* @__PURE__ */ ref("");
    const filtroRol = /* @__PURE__ */ ref("");
    const filtroEstado = /* @__PURE__ */ ref("");
    const yo = computed(() => estado.usuario || {});
    const usuariosFiltrados = computed(() => {
      const q = busqueda.value.trim().toLowerCase();
      return usuarios.value.filter((u) => {
        if (filtroRol.value && u.rol !== filtroRol.value) return false;
        if (filtroEstado.value === "activos" && !u.activo) return false;
        if (filtroEstado.value === "inactivos" && u.activo) return false;
        if (q && !`${u.nombre} ${u.email}`.toLowerCase().includes(q)) return false;
        return true;
      });
    });
    async function cargar() {
      cargando.value = true;
      try {
        usuarios.value = await api.get("/api/admin/usuarios");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    }
    async function cambiarRol(u, nuevoRol) {
      if (nuevoRol === u.rol) return;
      if (!confirm(`¿Cambiar el rol de ${u.nombre} a "${nuevoRol}"?`)) {
        cargar();
        return;
      }
      try {
        await api.put(`/api/admin/usuarios/${u.id_usuario}`, { rol: nuevoRol });
        notificar("Rol actualizado", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
        cargar();
      }
    }
    async function alternarActivo(u) {
      const accion = u.activo ? "desactivar" : "activar";
      if (!confirm(`¿${accion.charAt(0).toUpperCase() + accion.slice(1)} la cuenta de ${u.nombre}?`)) return;
      try {
        await api.put(`/api/admin/usuarios/${u.id_usuario}`, { activo: !u.activo });
        notificar(u.activo ? "Cuenta desactivada" : "Cuenta activada", "exito");
        cargar();
      } catch (err) {
        notificarError(err);
      }
    }
    function formatearFecha(iso) {
      return iso ? new Date(iso).toLocaleDateString("es-ES") : "";
    }
    onMounted(cargar);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[11] || (_cache[11] = createBaseVNode("h1", null, "Gestión de usuarios", -1)),
        _cache[12] || (_cache[12] = createBaseVNode("p", { class: "texto-suave" }, " Administra los usuarios registrados en HUELLACERO. Puedes cambiar el rol de cada uno y activar o desactivar cuentas. ", -1)),
        createBaseVNode("div", _hoisted_1$1, [
          createBaseVNode("div", _hoisted_2$1, [
            _cache[3] || (_cache[3] = createBaseVNode("label", { for: "busqueda" }, "Buscar", -1)),
            withDirectives(createBaseVNode("input", {
              id: "busqueda",
              type: "search",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => busqueda.value = $event),
              placeholder: "Nombre o correo..."
            }, null, 512), [
              [vModelText, busqueda.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_3$1, [
            _cache[5] || (_cache[5] = createBaseVNode("label", { for: "filtroRol" }, "Rol", -1)),
            withDirectives(createBaseVNode("select", {
              id: "filtroRol",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => filtroRol.value = $event)
            }, [..._cache[4] || (_cache[4] = [
              createBaseVNode("option", { value: "" }, "Todos", -1),
              createBaseVNode("option", { value: "usuario" }, "Usuario", -1),
              createBaseVNode("option", { value: "gestor" }, "Gestor", -1),
              createBaseVNode("option", { value: "admin" }, "Administrador", -1)
            ])], 512), [
              [vModelSelect, filtroRol.value]
            ])
          ]),
          createBaseVNode("div", _hoisted_4$1, [
            _cache[7] || (_cache[7] = createBaseVNode("label", { for: "filtroEstado" }, "Estado", -1)),
            withDirectives(createBaseVNode("select", {
              id: "filtroEstado",
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filtroEstado.value = $event)
            }, [..._cache[6] || (_cache[6] = [
              createBaseVNode("option", { value: "" }, "Todos", -1),
              createBaseVNode("option", { value: "activos" }, "Activos", -1),
              createBaseVNode("option", { value: "inactivos" }, "Inactivos", -1)
            ])], 512), [
              [vModelSelect, filtroEstado.value]
            ])
          ])
        ]),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_5$1, "Cargando...")) : (openBlock(), createElementBlock("table", _hoisted_6$1, [
          _cache[10] || (_cache[10] = createBaseVNode("thead", null, [
            createBaseVNode("tr", null, [
              createBaseVNode("th", null, "Nombre"),
              createBaseVNode("th", null, "Email"),
              createBaseVNode("th", null, "Rol"),
              createBaseVNode("th", null, "Estado"),
              createBaseVNode("th", null, "Registro"),
              createBaseVNode("th", null, "Último acceso"),
              createBaseVNode("th")
            ])
          ], -1)),
          createBaseVNode("tbody", null, [
            usuariosFiltrados.value.length === 0 ? (openBlock(), createElementBlock("tr", _hoisted_7$1, [..._cache[8] || (_cache[8] = [
              createBaseVNode("td", {
                colspan: "7",
                class: "texto-centro texto-suave"
              }, " No hay usuarios que coincidan con los filtros. ", -1)
            ])])) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(usuariosFiltrados.value, (u) => {
              return openBlock(), createElementBlock("tr", {
                key: u.id_usuario,
                class: normalizeClass({ inactivo: !u.activo })
              }, [
                createBaseVNode("td", null, [
                  createBaseVNode("strong", null, toDisplayString(u.nombre), 1)
                ]),
                createBaseVNode("td", null, toDisplayString(u.email), 1),
                createBaseVNode("td", null, [
                  createBaseVNode("select", {
                    value: u.rol,
                    onChange: ($event) => cambiarRol(u, $event.target.value),
                    disabled: u.id_usuario === yo.value.id,
                    class: "select-rol"
                  }, [..._cache[9] || (_cache[9] = [
                    createBaseVNode("option", { value: "usuario" }, "Usuario", -1),
                    createBaseVNode("option", { value: "gestor" }, "Gestor", -1),
                    createBaseVNode("option", { value: "admin" }, "Admin", -1)
                  ])], 40, _hoisted_8$1)
                ]),
                createBaseVNode("td", null, [
                  createBaseVNode("span", {
                    class: normalizeClass(["etiqueta", u.activo ? "exito" : "error"])
                  }, toDisplayString(u.activo ? "activo" : "inactivo"), 3)
                ]),
                createBaseVNode("td", null, toDisplayString(formatearFecha(u.fecha_registro)), 1),
                createBaseVNode("td", null, toDisplayString(u.ultimo_acceso ? formatearFecha(u.ultimo_acceso) : "—"), 1),
                createBaseVNode("td", _hoisted_9$1, [
                  createBaseVNode("button", {
                    class: normalizeClass(["btn btn-pequeno", u.activo ? "btn-secundario" : ""]),
                    disabled: u.id_usuario === yo.value.id,
                    onClick: ($event) => alternarActivo(u)
                  }, toDisplayString(u.activo ? "Desactivar" : "Activar"), 11, _hoisted_10$1)
                ])
              ], 2);
            }), 128))
          ])
        ])),
        usuarios.value.length > 0 ? (openBlock(), createElementBlock("p", _hoisted_11$1, " Mostrando " + toDisplayString(usuariosFiltrados.value.length) + " de " + toDisplayString(usuarios.value.length) + " usuarios. ", 1)) : createCommentVNode("", true)
      ]);
    };
  }
};
const AdminUsuarios = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-f504a8cb"]]);
const _hoisted_1 = {
  key: 0,
  class: "texto-suave mt"
};
const _hoisted_2 = { key: 1 };
const _hoisted_3 = { class: "resumen mt" };
const _hoisted_4 = { class: "tarjeta-cifra" };
const _hoisted_5 = { class: "cifra" };
const _hoisted_6 = { class: "texto-suave info-extra" };
const _hoisted_7 = { class: "tarjeta-cifra" };
const _hoisted_8 = { class: "cifra" };
const _hoisted_9 = { class: "tarjeta-cifra" };
const _hoisted_10 = { class: "cifra" };
const _hoisted_11 = { class: "tarjeta-cifra" };
const _hoisted_12 = { class: "cifra" };
const _hoisted_13 = { class: "tarjeta-cifra" };
const _hoisted_14 = { class: "cifra" };
const _hoisted_15 = { class: "tarjeta-cifra" };
const _hoisted_16 = { class: "cifra" };
const _hoisted_17 = { class: "texto-suave info-extra" };
const _hoisted_18 = { class: "bloque mt-2" };
const _hoisted_19 = { class: "tabla" };
const _hoisted_20 = {
  key: 0,
  class: "bloque mt-2"
};
const _hoisted_21 = { class: "tabla" };
const _hoisted_22 = {
  key: 1,
  class: "bloque mt-2"
};
const _hoisted_23 = { class: "barras" };
const _hoisted_24 = { class: "barra-mes" };
const _hoisted_25 = { class: "barra-fondo" };
const _hoisted_26 = { class: "barra-valor" };
const _sfc_main = {
  __name: "AdminEstadisticas",
  setup(__props) {
    const stats = /* @__PURE__ */ ref(null);
    const cargando = /* @__PURE__ */ ref(true);
    const mesesOrdenados = computed(() => {
      if (!stats.value) return [];
      return [...stats.value.registros_por_mes].sort((a, b) => a.mes.localeCompare(b.mes));
    });
    const maxRegistros = computed(() => {
      if (!stats.value) return 1;
      return Math.max(1, ...stats.value.registros_por_mes.map((m) => m.n));
    });
    function porcentaje(n) {
      return Math.round(n / maxRegistros.value * 100);
    }
    function formatearMes(mes) {
      const [a, m] = mes.split("-");
      const nombres = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
      return `${nombres[parseInt(m, 10) - 1] || m} ${a}`;
    }
    function etiquetaRol(rol) {
      if (rol === "admin") return "error";
      if (rol === "gestor") return "aviso";
      return "exito";
    }
    onMounted(async () => {
      try {
        stats.value = await api.get("/api/admin/estadisticas");
      } catch (err) {
        notificarError(err);
      } finally {
        cargando.value = false;
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", null, [
        _cache[11] || (_cache[11] = createBaseVNode("h1", null, "Estadísticas del sistema", -1)),
        _cache[12] || (_cache[12] = createBaseVNode("p", { class: "texto-suave" }, " Vista global del uso de HUELLACERO. Datos agregados de todos los usuarios. ", -1)),
        cargando.value ? (openBlock(), createElementBlock("div", _hoisted_1, "Cargando estadísticas...")) : stats.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createBaseVNode("section", _hoisted_3, [
            createBaseVNode("article", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, toDisplayString(stats.value.total_usuarios), 1),
              _cache[0] || (_cache[0] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Usuarios totales", -1)),
              createBaseVNode("div", _hoisted_6, toDisplayString(stats.value.usuarios_activos) + " activos ", 1)
            ]),
            createBaseVNode("article", _hoisted_7, [
              createBaseVNode("div", _hoisted_8, toDisplayString(stats.value.total_correos), 1),
              _cache[1] || (_cache[1] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Correos vigilados", -1))
            ]),
            createBaseVNode("article", _hoisted_9, [
              createBaseVNode("div", _hoisted_10, toDisplayString(stats.value.total_cuentas), 1),
              _cache[2] || (_cache[2] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Cuentas online", -1))
            ]),
            createBaseVNode("article", _hoisted_11, [
              createBaseVNode("div", _hoisted_12, toDisplayString(stats.value.total_comprobaciones), 1),
              _cache[3] || (_cache[3] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Comprobaciones", -1))
            ]),
            createBaseVNode("article", _hoisted_13, [
              createBaseVNode("div", _hoisted_14, toDisplayString(stats.value.total_brechas), 1),
              _cache[4] || (_cache[4] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Brechas en catálogo", -1))
            ]),
            createBaseVNode("article", _hoisted_15, [
              createBaseVNode("div", _hoisted_16, toDisplayString(stats.value.total_tareas), 1),
              _cache[5] || (_cache[5] = createBaseVNode("div", { class: "etiqueta-cifra" }, "Tareas generadas", -1)),
              createBaseVNode("div", _hoisted_17, toDisplayString(stats.value.tareas_completadas) + " completadas ", 1)
            ])
          ]),
          createBaseVNode("section", _hoisted_18, [
            _cache[7] || (_cache[7] = createBaseVNode("h3", null, "Usuarios por rol", -1)),
            createBaseVNode("table", _hoisted_19, [
              _cache[6] || (_cache[6] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Rol"),
                  createBaseVNode("th", null, "Cantidad")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value.usuarios_por_rol, (r) => {
                  return openBlock(), createElementBlock("tr", {
                    key: r.rol
                  }, [
                    createBaseVNode("td", null, [
                      createBaseVNode("span", {
                        class: normalizeClass(["etiqueta", etiquetaRol(r.rol)])
                      }, toDisplayString(r.rol), 3)
                    ]),
                    createBaseVNode("td", null, [
                      createBaseVNode("strong", null, toDisplayString(r.n), 1)
                    ])
                  ]);
                }), 128))
              ])
            ])
          ]),
          stats.value.top_brechas.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_20, [
            _cache[9] || (_cache[9] = createBaseVNode("h3", null, "Brechas más detectadas", -1)),
            createBaseVNode("table", _hoisted_21, [
              _cache[8] || (_cache[8] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Brecha"),
                  createBaseVNode("th", null, "Apariciones")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value.top_brechas, (b) => {
                  return openBlock(), createElementBlock("tr", {
                    key: b.nombre
                  }, [
                    createBaseVNode("td", null, toDisplayString(b.nombre), 1),
                    createBaseVNode("td", null, [
                      createBaseVNode("strong", null, toDisplayString(b.apariciones), 1)
                    ])
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          stats.value.registros_por_mes.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_22, [
            _cache[10] || (_cache[10] = createBaseVNode("h3", null, "Nuevos registros por mes", -1)),
            createBaseVNode("div", _hoisted_23, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(mesesOrdenados.value, (m) => {
                return openBlock(), createElementBlock("div", {
                  key: m.mes,
                  class: "barra-fila"
                }, [
                  createBaseVNode("div", _hoisted_24, toDisplayString(formatearMes(m.mes)), 1),
                  createBaseVNode("div", _hoisted_25, [
                    createBaseVNode("div", {
                      class: "barra-relleno",
                      style: normalizeStyle({ width: porcentaje(m.n) + "%" })
                    }, [
                      createBaseVNode("span", _hoisted_26, toDisplayString(m.n), 1)
                    ], 4)
                  ])
                ]);
              }), 128))
            ])
          ])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const AdminEstadisticas = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2a851ef9"]]);
const rutas = [
  {
    path: "/",
    component: LayoutPublico,
    children: [
      { path: "", name: "inicio", component: Inicio },
      { path: "login", name: "login", component: _sfc_main$h, meta: { soloInvitados: true } },
      { path: "registro", name: "registro", component: Registro, meta: { soloInvitados: true } },
      { path: "guias", name: "guias-publicas", component: Guias },
      { path: "guias/:id", name: "guia-detalle", component: GuiaDetalle },
      { path: "ayuda", name: "ayuda", component: Ayuda }
    ]
  },
  {
    path: "/panel",
    component: LayoutPrivado,
    meta: { requiereAuth: true },
    children: [
      { path: "", name: "dashboard", component: Dashboard },
      { path: "correos", name: "correos", component: Correos },
      { path: "cuentas", name: "cuentas", component: Cuentas },
      { path: "comprobaciones", name: "comprobaciones", component: Comprobaciones },
      { path: "comprobaciones/:id", name: "comprobacion-detalle", component: ComprobacionDetalle },
      { path: "tareas", name: "tareas", component: Tareas },
      { path: "informe", name: "informe", component: Informe },
      { path: "perfil", name: "perfil", component: Perfil },
      { path: "gestion/servicios", name: "gestion-servicios", component: ServiciosGestion, meta: { rol: ["admin", "gestor"] } },
      { path: "gestion/guias", name: "gestion-guias", component: GuiasGestion, meta: { rol: ["admin", "gestor"] } },
      { path: "gestion/comprobaciones", name: "gestion-comprobaciones", component: ComprobacionesGestion, meta: { rol: ["admin", "gestor"] } },
      { path: "admin/usuarios", name: "admin-usuarios", component: AdminUsuarios, meta: { rol: ["admin"] } },
      { path: "admin/estadisticas", name: "admin-estadisticas", component: AdminEstadisticas, meta: { rol: ["admin", "gestor"] } }
    ]
  },
  { path: "/:catchAll(.*)", redirect: "/" }
];
const router = createRouter({
  history: createWebHistory(),
  routes: rutas
});
router.beforeEach((to) => {
  if (to.meta.requiereAuth && !estado.usuario) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
  if (to.meta.soloInvitados && estado.usuario) {
    return { name: "dashboard" };
  }
  if (to.meta.rol && (!estado.usuario || !to.meta.rol.includes(estado.usuario.rol))) {
    return { name: "dashboard" };
  }
});
(async () => {
  await cargarUsuarioActual();
  const app = createApp(_sfc_main$l);
  app.use(router);
  app.mount("#app");
})();
//# sourceMappingURL=index.js.map
