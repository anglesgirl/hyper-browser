"browser" in self || (self.browser = self.chrome);
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty, __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: !0
	});
	return no_symbols || __defProp(target, Symbol.toStringTag, { value: "Module" }), target;
};
//#endregion
//#region node_modules/.pnpm/@vue+shared@3.5.38/node_modules/@vue/shared/dist/shared.esm-bundler.js
function makeMap(str) {
	let map = Object.create(null);
	for (let key of str.split(",")) map[key] = 1;
	return (val) => val in map;
}
var EMPTY_OBJ = {}, EMPTY_ARR = [], NOOP = () => {}, NO = () => !1, isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97), isModelListener = (key) => key.startsWith("onUpdate:"), extend = Object.assign, remove = (arr, el) => {
	let i = arr.indexOf(el);
	i > -1 && arr.splice(i, 1);
}, hasOwnProperty$1 = Object.prototype.hasOwnProperty, hasOwn$1 = (val, key) => hasOwnProperty$1.call(val, key), isArray = Array.isArray, isMap = (val) => toTypeString(val) === "[object Map]", isSet = (val) => toTypeString(val) === "[object Set]", isDate = (val) => toTypeString(val) === "[object Date]", isRegExp = (val) => toTypeString(val) === "[object RegExp]", isFunction = (val) => typeof val == "function", isString = (val) => typeof val == "string", isSymbol = (val) => typeof val == "symbol", isObject$2 = (val) => typeof val == "object" && !!val, isPromise = (val) => (isObject$2(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch), objectToString = Object.prototype.toString, toTypeString = (value) => objectToString.call(value), toRawType = (value) => toTypeString(value).slice(8, -1), isPlainObject$1 = (val) => toTypeString(val) === "[object Object]", isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key, isReservedProp = makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), cacheStringFunction$1 = (fn) => {
	let cache = Object.create(null);
	return ((str) => cache[str] || (cache[str] = fn(str)));
}, camelizeRE$1 = /-\w/g, camelize$1 = cacheStringFunction$1((str) => str.replace(camelizeRE$1, (c) => c.slice(1).toUpperCase())), hyphenateRE$1 = /\B([A-Z])/g, hyphenate$1 = cacheStringFunction$1((str) => str.replace(hyphenateRE$1, "-$1").toLowerCase()), capitalize = cacheStringFunction$1((str) => str.charAt(0).toUpperCase() + str.slice(1)), toHandlerKey = cacheStringFunction$1((str) => str ? `on${capitalize(str)}` : ""), hasChanged = (value, oldValue) => !Object.is(value, oldValue), invokeArrayFns = (fns, ...arg) => {
	for (let i = 0; i < fns.length; i++) fns[i](...arg);
}, def = (obj, key, value, writable = !1) => {
	Object.defineProperty(obj, key, {
		configurable: !0,
		enumerable: !1,
		writable,
		value
	});
}, looseToNumber = (val) => {
	let n = parseFloat(val);
	return isNaN(n) ? val : n;
}, toNumber = (val) => {
	let n = isString(val) ? Number(val) : NaN;
	return isNaN(n) ? val : n;
}, _globalThis, getGlobalThis = () => _globalThis ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, isGloballyAllowed = makeMap("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function normalizeStyle(value) {
	if (isArray(value)) {
		let res = {};
		for (let i = 0; i < value.length; i++) {
			let item = value[i], normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
			if (normalized) for (let key in normalized) res[key] = normalized[key];
		}
		return res;
	} else if (isString(value) || isObject$2(value)) return value;
}
var listDelimiterRE = /;(?![^(]*\))/g, propertyDelimiterRE = /:([^]+)/, styleCommentRE = /\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
	let ret = {};
	return cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
		if (item) {
			let tmp = item.split(propertyDelimiterRE);
			tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
		}
	}), ret;
}
function normalizeClass(value) {
	let res = "";
	if (isString(value)) res = value;
	else if (isArray(value)) for (let i = 0; i < value.length; i++) {
		let normalized = normalizeClass(value[i]);
		normalized && (res += normalized + " ");
	}
	else if (isObject$2(value)) for (let name in value) value[name] && (res += name + " ");
	return res.trim();
}
function normalizeProps(props) {
	if (!props) return null;
	let { class: klass, style } = props;
	return klass && !isString(klass) && (props.class = normalizeClass(klass)), style && (props.style = normalizeStyle(style)), props;
}
var specialBooleanAttrs = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", isSpecialBooleanAttr = makeMap(specialBooleanAttrs);
specialBooleanAttrs + "";
function includeBooleanAttr(value) {
	return !!value || value === "";
}
function looseCompareArrays(a, b) {
	if (a.length !== b.length) return !1;
	let equal = !0;
	for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i]);
	return equal;
}
function looseEqual(a, b) {
	if (a === b) return !0;
	let aValidType = isDate(a), bValidType = isDate(b);
	if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : !1;
	if (aValidType = isSymbol(a), bValidType = isSymbol(b), aValidType || bValidType) return a === b;
	if (aValidType = isArray(a), bValidType = isArray(b), aValidType || bValidType) return aValidType && bValidType ? looseCompareArrays(a, b) : !1;
	if (aValidType = isObject$2(a), bValidType = isObject$2(b), aValidType || bValidType) {
		if (!aValidType || !bValidType || Object.keys(a).length !== Object.keys(b).length) return !1;
		for (let key in a) {
			let aHasKey = a.hasOwnProperty(key), bHasKey = b.hasOwnProperty(key);
			if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) return !1;
		}
	}
	return String(a) === String(b);
}
function looseIndexOf(arr, val) {
	return arr.findIndex((item) => looseEqual(item, val));
}
var isRef$1 = (val) => !!(val && val.__v_isRef === !0), toDisplayString = (val) => isString(val) ? val : val == null ? "" : isArray(val) || isObject$2(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val), replacer = (_key, val) => isRef$1(val) ? replacer(_key, val.value) : isMap(val) ? { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => (entries[stringifySymbol(key, i) + " =>"] = val2, entries), {}) } : isSet(val) ? { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) } : isSymbol(val) ? stringifySymbol(val) : isObject$2(val) && !isArray(val) && !isPlainObject$1(val) ? String(val) : val, stringifySymbol = (v, i = "") => isSymbol(v) ? `Symbol(${v.description ?? i})` : v;
function normalizeCssVarValue(value) {
	return value == null ? "initial" : typeof value == "string" ? value === "" ? " " : value : String(value);
}
//#endregion
//#region node_modules/.pnpm/@vue+reactivity@3.5.38/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var activeEffectScope, EffectScope = class {
	constructor(detached = !1) {
		this.detached = detached, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !detached && activeEffectScope && (activeEffectScope.active ? (this.parent = activeEffectScope, this.index = (activeEffectScope.scopes ||= []).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let i, l;
			if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].pause();
			for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let i, l;
			if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].resume();
			for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].resume();
		}
	}
	run(fn) {
		if (this._active) {
			let currentEffectScope = activeEffectScope;
			try {
				return activeEffectScope = this, fn();
			} finally {
				activeEffectScope = currentEffectScope;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = activeEffectScope, activeEffectScope = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (activeEffectScope === this) activeEffectScope = this.prevScope;
			else {
				let current = activeEffectScope;
				for (; current;) {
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
			this._active = !1;
			let i, l;
			for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
			for (this.effects.length = 0, i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
			if (this.cleanups.length = 0, this.scopes) {
				for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !fromParent) {
				let last = this.parent.scopes.pop();
				last && last !== this && (this.parent.scopes[this.index] = last, last.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function effectScope(detached) {
	return new EffectScope(detached);
}
function getCurrentScope() {
	return activeEffectScope;
}
function onScopeDispose(fn, failSilently = !1) {
	activeEffectScope && activeEffectScope.cleanups.push(fn);
}
var activeSub, pausedQueueEffects = new WeakSet(), ReactiveEffect = class {
	constructor(fn) {
		this.fn = fn, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, activeEffectScope && (activeEffectScope.active ? activeEffectScope.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, pausedQueueEffects.has(this) && (pausedQueueEffects.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || batch(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, cleanupEffect(this), prepareDeps(this);
		let prevEffect = activeSub, prevShouldTrack = shouldTrack;
		activeSub = this, shouldTrack = !0;
		try {
			return this.fn();
		} finally {
			cleanupDeps(this), activeSub = prevEffect, shouldTrack = prevShouldTrack, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let link = this.deps; link; link = link.nextDep) removeSub(link);
			this.deps = this.depsTail = void 0, cleanupEffect(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? pausedQueueEffects.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		isDirty(this) && this.run();
	}
	get dirty() {
		return isDirty(this);
	}
}, batchDepth = 0, batchedSub, batchedComputed;
function batch(sub, isComputed = !1) {
	if (sub.flags |= 8, isComputed) {
		sub.next = batchedComputed, batchedComputed = sub;
		return;
	}
	sub.next = batchedSub, batchedSub = sub;
}
function startBatch() {
	batchDepth++;
}
function endBatch() {
	if (--batchDepth > 0) return;
	if (batchedComputed) {
		let e = batchedComputed;
		for (batchedComputed = void 0; e;) {
			let next = e.next;
			e.next = void 0, e.flags &= -9, e = next;
		}
	}
	let error;
	for (; batchedSub;) {
		let e = batchedSub;
		for (batchedSub = void 0; e;) {
			let next = e.next;
			if (e.next = void 0, e.flags &= -9, e.flags & 1) try {
				e.trigger();
			} catch (err) {
				error ||= err;
			}
			e = next;
		}
	}
	if (error) throw error;
}
function prepareDeps(sub) {
	for (let link = sub.deps; link; link = link.nextDep) link.version = -1, link.prevActiveLink = link.dep.activeLink, link.dep.activeLink = link;
}
function cleanupDeps(sub) {
	let head, tail = sub.depsTail, link = tail;
	for (; link;) {
		let prev = link.prevDep;
		link.version === -1 ? (link === tail && (tail = prev), removeSub(link), removeDep(link)) : head = link, link.dep.activeLink = link.prevActiveLink, link.prevActiveLink = void 0, link = prev;
	}
	sub.deps = head, sub.depsTail = tail;
}
function isDirty(sub) {
	for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return !0;
	return !!sub._dirty;
}
function refreshComputed(computed) {
	if (computed.flags & 4 && !(computed.flags & 16) || (computed.flags &= -17, computed.globalVersion === globalVersion) || (computed.globalVersion = globalVersion, !computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed)))) return;
	computed.flags |= 2;
	let dep = computed.dep, prevSub = activeSub, prevShouldTrack = shouldTrack;
	activeSub = computed, shouldTrack = !0;
	try {
		prepareDeps(computed);
		let value = computed.fn(computed._value);
		(dep.version === 0 || hasChanged(value, computed._value)) && (computed.flags |= 128, computed._value = value, dep.version++);
	} catch (err) {
		throw dep.version++, err;
	} finally {
		activeSub = prevSub, shouldTrack = prevShouldTrack, cleanupDeps(computed), computed.flags &= -3;
	}
}
function removeSub(link, soft = !1) {
	let { dep, prevSub, nextSub } = link;
	if (prevSub && (prevSub.nextSub = nextSub, link.prevSub = void 0), nextSub && (nextSub.prevSub = prevSub, link.nextSub = void 0), dep.subs === link && (dep.subs = prevSub, !prevSub && dep.computed)) {
		dep.computed.flags &= -5;
		for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, !0);
	}
	!soft && !--dep.sc && dep.map && dep.map.delete(dep.key);
}
function removeDep(link) {
	let { prevDep, nextDep } = link;
	prevDep && (prevDep.nextDep = nextDep, link.prevDep = void 0), nextDep && (nextDep.prevDep = prevDep, link.nextDep = void 0);
}
function effect(fn, options) {
	fn.effect instanceof ReactiveEffect && (fn = fn.effect.fn);
	let e = new ReactiveEffect(fn);
	options && extend(e, options);
	try {
		e.run();
	} catch (err) {
		throw e.stop(), err;
	}
	let runner = e.run.bind(e);
	return runner.effect = e, runner;
}
function stop(runner) {
	runner.effect.stop();
}
var shouldTrack = !0, trackStack = [];
function pauseTracking() {
	trackStack.push(shouldTrack), shouldTrack = !1;
}
function resetTracking() {
	let last = trackStack.pop();
	shouldTrack = last === void 0 ? !0 : last;
}
function cleanupEffect(e) {
	let { cleanup } = e;
	if (e.cleanup = void 0, cleanup) {
		let prevSub = activeSub;
		activeSub = void 0;
		try {
			cleanup();
		} finally {
			activeSub = prevSub;
		}
	}
}
var globalVersion = 0, Link = class {
	constructor(sub, dep) {
		this.sub = sub, this.dep = dep, this.version = dep.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Dep = class {
	constructor(computed) {
		this.computed = computed, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(debugInfo) {
		if (!activeSub || !shouldTrack || activeSub === this.computed) return;
		let link = this.activeLink;
		if (link === void 0 || link.sub !== activeSub) link = this.activeLink = new Link(activeSub, this), activeSub.deps ? (link.prevDep = activeSub.depsTail, activeSub.depsTail.nextDep = link, activeSub.depsTail = link) : activeSub.deps = activeSub.depsTail = link, addSub(link);
		else if (link.version === -1 && (link.version = this.version, link.nextDep)) {
			let next = link.nextDep;
			next.prevDep = link.prevDep, link.prevDep && (link.prevDep.nextDep = next), link.prevDep = activeSub.depsTail, link.nextDep = void 0, activeSub.depsTail.nextDep = link, activeSub.depsTail = link, activeSub.deps === link && (activeSub.deps = next);
		}
		return link;
	}
	trigger(debugInfo) {
		this.version++, globalVersion++, this.notify(debugInfo);
	}
	notify(debugInfo) {
		startBatch();
		try {
			for (let link = this.subs; link; link = link.prevSub) link.sub.notify() && link.sub.dep.notify();
		} finally {
			endBatch();
		}
	}
};
function addSub(link) {
	if (link.dep.sc++, link.sub.flags & 4) {
		let computed = link.dep.computed;
		if (computed && !link.dep.subs) {
			computed.flags |= 20;
			for (let l = computed.deps; l; l = l.nextDep) addSub(l);
		}
		let currentTail = link.dep.subs;
		currentTail !== link && (link.prevSub = currentTail, currentTail && (currentTail.nextSub = link)), link.dep.subs = link;
	}
}
var targetMap = new WeakMap(), ITERATE_KEY = Symbol(""), MAP_KEY_ITERATE_KEY = Symbol(""), ARRAY_ITERATE_KEY = Symbol("");
function track(target, type, key) {
	if (shouldTrack && activeSub) {
		let depsMap = targetMap.get(target);
		depsMap || targetMap.set(target, depsMap = new Map());
		let dep = depsMap.get(key);
		dep || (depsMap.set(key, dep = new Dep()), dep.map = depsMap, dep.key = key), dep.track();
	}
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
	let depsMap = targetMap.get(target);
	if (!depsMap) {
		globalVersion++;
		return;
	}
	let run = (dep) => {
		dep && dep.trigger();
	};
	if (startBatch(), type === "clear") depsMap.forEach(run);
	else {
		let targetIsArray = isArray(target), isArrayIndex = targetIsArray && isIntegerKey(key);
		if (targetIsArray && key === "length") {
			let newLength = Number(newValue);
			depsMap.forEach((dep, key2) => {
				(key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) && run(dep);
			});
		} else switch ((key !== void 0 || depsMap.has(void 0)) && run(depsMap.get(key)), isArrayIndex && run(depsMap.get(ARRAY_ITERATE_KEY)), type) {
			case "add":
				targetIsArray ? isArrayIndex && run(depsMap.get("length")) : (run(depsMap.get(ITERATE_KEY)), isMap(target) && run(depsMap.get(MAP_KEY_ITERATE_KEY)));
				break;
			case "delete":
				targetIsArray || (run(depsMap.get(ITERATE_KEY)), isMap(target) && run(depsMap.get(MAP_KEY_ITERATE_KEY)));
				break;
			case "set":
				isMap(target) && run(depsMap.get(ITERATE_KEY));
				break;
		}
	}
	endBatch();
}
function getDepFromReactive(object, key) {
	let depMap = targetMap.get(object);
	return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
	let raw = toRaw(array);
	return raw === array ? raw : (track(raw, "iterate", ARRAY_ITERATE_KEY), isShallow(array) ? raw : raw.map(toReactive$1));
}
function shallowReadArray(arr) {
	return track(arr = toRaw(arr), "iterate", ARRAY_ITERATE_KEY), arr;
}
function toWrapped(target, item) {
	return isReadonly(target) ? toReadonly(isReactive(target) ? toReactive$1(item) : item) : toReactive$1(item);
}
var arrayInstrumentations = {
	__proto__: null,
	[Symbol.iterator]() {
		return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
	},
	concat(...args) {
		return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
	},
	entries() {
		return iterator(this, "entries", (value) => (value[1] = toWrapped(this, value[1]), value));
	},
	every(fn, thisArg) {
		return apply(this, "every", fn, thisArg, void 0, arguments);
	},
	filter(fn, thisArg) {
		return apply(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
	},
	find(fn, thisArg) {
		return apply(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
	},
	findIndex(fn, thisArg) {
		return apply(this, "findIndex", fn, thisArg, void 0, arguments);
	},
	findLast(fn, thisArg) {
		return apply(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
	},
	findLastIndex(fn, thisArg) {
		return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
	},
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
function iterator(self, method, wrapValue) {
	let arr = shallowReadArray(self), iter = arr[method]();
	return arr !== self && !isShallow(self) && (iter._next = iter.next, iter.next = () => {
		let result = iter._next();
		return result.done || (result.value = wrapValue(result.value)), result;
	}), iter;
}
var arrayProto = Array.prototype;
function apply(self, method, fn, thisArg, wrappedRetFn, args) {
	let arr = shallowReadArray(self), needsWrap = arr !== self && !isShallow(self), methodFn = arr[method];
	if (methodFn !== arrayProto[method]) {
		let result2 = methodFn.apply(self, args);
		return needsWrap ? toReactive$1(result2) : result2;
	}
	let wrappedFn = fn;
	arr !== self && (needsWrap ? wrappedFn = function(item, index) {
		return fn.call(this, toWrapped(self, item), index, self);
	} : fn.length > 2 && (wrappedFn = function(item, index) {
		return fn.call(this, item, index, self);
	}));
	let result = methodFn.call(arr, wrappedFn, thisArg);
	return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self, method, fn, args) {
	let arr = shallowReadArray(self), needsWrap = arr !== self && !isShallow(self), wrappedFn = fn, wrapInitialAccumulator = !1;
	arr !== self && (needsWrap ? (wrapInitialAccumulator = args.length === 0, wrappedFn = function(acc, item, index) {
		return wrapInitialAccumulator && (wrapInitialAccumulator = !1, acc = toWrapped(self, acc)), fn.call(this, acc, toWrapped(self, item), index, self);
	}) : fn.length > 3 && (wrappedFn = function(acc, item, index) {
		return fn.call(this, acc, item, index, self);
	}));
	let result = arr[method](wrappedFn, ...args);
	return wrapInitialAccumulator ? toWrapped(self, result) : result;
}
function searchProxy(self, method, args) {
	let arr = toRaw(self);
	track(arr, "iterate", ARRAY_ITERATE_KEY);
	let res = arr[method](...args);
	return (res === -1 || res === !1) && isProxy(args[0]) ? (args[0] = toRaw(args[0]), arr[method](...args)) : res;
}
function noTracking(self, method, args = []) {
	pauseTracking(), startBatch();
	let res = toRaw(self)[method].apply(self, args);
	return endBatch(), resetTracking(), res;
}
var isNonTrackableKeys = makeMap("__proto__,__v_isRef,__isVue"), builtInSymbols = new Set(Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
function hasOwnProperty(key) {
	isSymbol(key) || (key = String(key));
	let obj = toRaw(this);
	return track(obj, "has", key), obj.hasOwnProperty(key);
}
var BaseReactiveHandler = class {
	constructor(_isReadonly = !1, _isShallow = !1) {
		this._isReadonly = _isReadonly, this._isShallow = _isShallow;
	}
	get(target, key, receiver) {
		if (key === "__v_skip") return target.__v_skip;
		let isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
		if (key === "__v_isReactive") return !isReadonly2;
		if (key === "__v_isReadonly") return isReadonly2;
		if (key === "__v_isShallow") return isShallow2;
		if (key === "__v_raw") return receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver) ? target : void 0;
		let targetIsArray = isArray(target);
		if (!isReadonly2) {
			let fn;
			if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
			if (key === "hasOwnProperty") return hasOwnProperty;
		}
		let res = Reflect.get(target, key, isRef(target) ? target : receiver);
		if ((isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) || (isReadonly2 || track(target, "get", key), isShallow2)) return res;
		if (isRef(res)) {
			let value = targetIsArray && isIntegerKey(key) ? res : res.value;
			return isReadonly2 && isObject$2(value) ? readonly(value) : value;
		}
		return isObject$2(res) ? isReadonly2 ? readonly(res) : reactive(res) : res;
	}
}, MutableReactiveHandler = class extends BaseReactiveHandler {
	constructor(isShallow2 = !1) {
		super(!1, isShallow2);
	}
	set(target, key, value, receiver) {
		let oldValue = target[key], isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
		if (!this._isShallow) {
			let isOldValueReadonly = isReadonly(oldValue);
			if (!isShallow(value) && !isReadonly(value) && (oldValue = toRaw(oldValue), value = toRaw(value)), !isArrayWithIntegerKey && isRef(oldValue) && !isRef(value)) return isOldValueReadonly || (oldValue.value = value), !0;
		}
		let hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn$1(target, key), result = Reflect.set(target, key, value, isRef(target) ? target : receiver);
		return target === toRaw(receiver) && (hadKey ? hasChanged(value, oldValue) && trigger(target, "set", key, value, oldValue) : trigger(target, "add", key, value)), result;
	}
	deleteProperty(target, key) {
		let hadKey = hasOwn$1(target, key), oldValue = target[key], result = Reflect.deleteProperty(target, key);
		return result && hadKey && trigger(target, "delete", key, void 0, oldValue), result;
	}
	has(target, key) {
		let result = Reflect.has(target, key);
		return (!isSymbol(key) || !builtInSymbols.has(key)) && track(target, "has", key), result;
	}
	ownKeys(target) {
		return track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY), Reflect.ownKeys(target);
	}
}, ReadonlyReactiveHandler = class extends BaseReactiveHandler {
	constructor(isShallow2 = !1) {
		super(!0, isShallow2);
	}
	set(target, key) {
		return !0;
	}
	deleteProperty(target, key) {
		return !0;
	}
}, mutableHandlers = new MutableReactiveHandler(), readonlyHandlers = new ReadonlyReactiveHandler(), shallowReactiveHandlers = new MutableReactiveHandler(!0), shallowReadonlyHandlers = new ReadonlyReactiveHandler(!0), toShallow = (value) => value, getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
	return function(...args) {
		let target = this.__v_raw, rawTarget = toRaw(target), targetIsMap = isMap(rawTarget), isPair = method === "entries" || method === Symbol.iterator && targetIsMap, isKeyOnly = method === "keys" && targetIsMap, innerIterator = target[method](...args), wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive$1;
		return !isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY), extend(Object.create(innerIterator), { next() {
			let { value, done } = innerIterator.next();
			return done ? {
				value,
				done
			} : {
				value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
				done
			};
		} });
	};
}
function createReadonlyMethod(type) {
	return function(...args) {
		return type === "delete" ? !1 : type === "clear" ? void 0 : this;
	};
}
function createInstrumentations(readonly, shallow) {
	let instrumentations = {
		get(key) {
			let target = this.__v_raw, rawTarget = toRaw(target), rawKey = toRaw(key);
			readonly || (hasChanged(key, rawKey) && track(rawTarget, "get", key), track(rawTarget, "get", rawKey));
			let { has } = getProto(rawTarget), wrap = shallow ? toShallow : readonly ? toReadonly : toReactive$1;
			if (has.call(rawTarget, key)) return wrap(target.get(key));
			if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
			target !== rawTarget && target.get(key);
		},
		get size() {
			let target = this.__v_raw;
			return !readonly && track(toRaw(target), "iterate", ITERATE_KEY), target.size;
		},
		has(key) {
			let target = this.__v_raw, rawTarget = toRaw(target), rawKey = toRaw(key);
			return readonly || (hasChanged(key, rawKey) && track(rawTarget, "has", key), track(rawTarget, "has", rawKey)), key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
		},
		forEach(callback, thisArg) {
			let observed = this, target = observed.__v_raw, rawTarget = toRaw(target), wrap = shallow ? toShallow : readonly ? toReadonly : toReactive$1;
			return !readonly && track(rawTarget, "iterate", ITERATE_KEY), target.forEach((value, key) => callback.call(thisArg, wrap(value), wrap(key), observed));
		}
	};
	return extend(instrumentations, readonly ? {
		add: createReadonlyMethod("add"),
		set: createReadonlyMethod("set"),
		delete: createReadonlyMethod("delete"),
		clear: createReadonlyMethod("clear")
	} : {
		add(value) {
			let target = toRaw(this), proto = getProto(target), rawValue = toRaw(value), valueToAdd = !shallow && !isShallow(value) && !isReadonly(value) ? rawValue : value;
			return proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue) || (target.add(valueToAdd), trigger(target, "add", valueToAdd, valueToAdd)), this;
		},
		set(key, value) {
			!shallow && !isShallow(value) && !isReadonly(value) && (value = toRaw(value));
			let target = toRaw(this), { has, get } = getProto(target), hadKey = has.call(target, key);
			hadKey ||= (key = toRaw(key), has.call(target, key));
			let oldValue = get.call(target, key);
			return target.set(key, value), hadKey ? hasChanged(value, oldValue) && trigger(target, "set", key, value, oldValue) : trigger(target, "add", key, value), this;
		},
		delete(key) {
			let target = toRaw(this), { has, get } = getProto(target), hadKey = has.call(target, key);
			hadKey ||= (key = toRaw(key), has.call(target, key));
			let oldValue = get ? get.call(target, key) : void 0, result = target.delete(key);
			return hadKey && trigger(target, "delete", key, void 0, oldValue), result;
		},
		clear() {
			let target = toRaw(this), hadItems = target.size !== 0, result = target.clear();
			return hadItems && trigger(target, "clear", void 0, void 0, void 0), result;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((method) => {
		instrumentations[method] = createIterableMethod(method, readonly, shallow);
	}), instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
	let instrumentations = createInstrumentations(isReadonly2, shallow);
	return (target, key, receiver) => key === "__v_isReactive" ? !isReadonly2 : key === "__v_isReadonly" ? isReadonly2 : key === "__v_raw" ? target : Reflect.get(hasOwn$1(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
}
var mutableCollectionHandlers = { get: createInstrumentationGetter(!1, !1) }, shallowCollectionHandlers = { get: createInstrumentationGetter(!1, !0) }, readonlyCollectionHandlers = { get: createInstrumentationGetter(!0, !1) }, shallowReadonlyCollectionHandlers = { get: createInstrumentationGetter(!0, !0) }, reactiveMap = new WeakMap(), shallowReactiveMap = new WeakMap(), readonlyMap = new WeakMap(), shallowReadonlyMap = new WeakMap();
function targetTypeMap(rawType) {
	switch (rawType) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
function reactive(target) {
	return isReadonly(target) ? target : createReactiveObject(target, !1, mutableHandlers, mutableCollectionHandlers, reactiveMap);
}
function shallowReactive(target) {
	return createReactiveObject(target, !1, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
}
function readonly(target) {
	return createReactiveObject(target, !0, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
}
function shallowReadonly(target) {
	return createReactiveObject(target, !0, shallowReadonlyHandlers, shallowReadonlyCollectionHandlers, shallowReadonlyMap);
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
	if (!isObject$2(target) || target.__v_raw && !(isReadonly2 && target.__v_isReactive) || target.__v_skip || !Object.isExtensible(target)) return target;
	let existingProxy = proxyMap.get(target);
	if (existingProxy) return existingProxy;
	let targetType = targetTypeMap(toRawType(target));
	if (targetType === 0) return target;
	let proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
	return proxyMap.set(target, proxy), proxy;
}
function isReactive(value) {
	return isReadonly(value) ? isReactive(value.__v_raw) : !!(value && value.__v_isReactive);
}
function isReadonly(value) {
	return !!(value && value.__v_isReadonly);
}
function isShallow(value) {
	return !!(value && value.__v_isShallow);
}
function isProxy(value) {
	return value ? !!value.__v_raw : !1;
}
function toRaw(observed) {
	let raw = observed && observed.__v_raw;
	return raw ? toRaw(raw) : observed;
}
function markRaw(value) {
	return !hasOwn$1(value, "__v_skip") && Object.isExtensible(value) && def(value, "__v_skip", !0), value;
}
var toReactive$1 = (value) => isObject$2(value) ? reactive(value) : value, toReadonly = (value) => isObject$2(value) ? readonly(value) : value;
function isRef(r) {
	return r ? r.__v_isRef === !0 : !1;
}
function ref(value) {
	return createRef(value, !1);
}
function shallowRef(value) {
	return createRef(value, !0);
}
function createRef(rawValue, shallow) {
	return isRef(rawValue) ? rawValue : new RefImpl(rawValue, shallow);
}
var RefImpl = class {
	constructor(value, isShallow2) {
		this.dep = new Dep(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = isShallow2 ? value : toRaw(value), this._value = isShallow2 ? value : toReactive$1(value), this.__v_isShallow = isShallow2;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(newValue) {
		let oldValue = this._rawValue, useDirectValue = this.__v_isShallow || isShallow(newValue) || isReadonly(newValue);
		newValue = useDirectValue ? newValue : toRaw(newValue), hasChanged(newValue, oldValue) && (this._rawValue = newValue, this._value = useDirectValue ? newValue : toReactive$1(newValue), this.dep.trigger());
	}
};
function triggerRef(ref2) {
	ref2.dep && ref2.dep.trigger();
}
function unref(ref2) {
	return isRef(ref2) ? ref2.value : ref2;
}
function toValue$1(source) {
	return isFunction(source) ? source() : unref(source);
}
var shallowUnwrapHandlers = {
	get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
	set: (target, key, value, receiver) => {
		let oldValue = target[key];
		return isRef(oldValue) && !isRef(value) ? (oldValue.value = value, !0) : Reflect.set(target, key, value, receiver);
	}
};
function proxyRefs(objectWithRefs) {
	return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
var CustomRefImpl = class {
	constructor(factory) {
		this.__v_isRef = !0, this._value = void 0;
		let dep = this.dep = new Dep(), { get, set } = factory(dep.track.bind(dep), dep.trigger.bind(dep));
		this._get = get, this._set = set;
	}
	get value() {
		return this._value = this._get();
	}
	set value(newVal) {
		this._set(newVal);
	}
};
function customRef(factory) {
	return new CustomRefImpl(factory);
}
function toRefs(object) {
	let ret = isArray(object) ? Array(object.length) : {};
	for (let key in object) ret[key] = propertyToRef(object, key);
	return ret;
}
var ObjectRefImpl = class {
	constructor(_object, key, _defaultValue) {
		this._object = _object, this._defaultValue = _defaultValue, this.__v_isRef = !0, this._value = void 0, this._key = isSymbol(key) ? key : String(key), this._raw = toRaw(_object);
		let shallow = !0, obj = _object;
		if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) do
			shallow = !isProxy(obj) || isShallow(obj);
		while (shallow && (obj = obj.__v_raw));
		this._shallow = shallow;
	}
	get value() {
		let val = this._object[this._key];
		return this._shallow && (val = unref(val)), this._value = val === void 0 ? this._defaultValue : val;
	}
	set value(newVal) {
		if (this._shallow && isRef(this._raw[this._key])) {
			let nestedRef = this._object[this._key];
			if (isRef(nestedRef)) {
				nestedRef.value = newVal;
				return;
			}
		}
		this._object[this._key] = newVal;
	}
	get dep() {
		return getDepFromReactive(this._raw, this._key);
	}
}, GetterRefImpl = class {
	constructor(_getter) {
		this._getter = _getter, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
function toRef(source, key, defaultValue) {
	return isRef(source) ? source : isFunction(source) ? new GetterRefImpl(source) : isObject$2(source) && arguments.length > 1 ? propertyToRef(source, key, defaultValue) : ref(source);
}
function propertyToRef(source, key, defaultValue) {
	return new ObjectRefImpl(source, key, defaultValue);
}
var ComputedRefImpl = class {
	constructor(fn, setter, isSSR) {
		this.fn = fn, this.setter = setter, this._value = void 0, this.dep = new Dep(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = globalVersion - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !setter, this.isSSR = isSSR;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && activeSub !== this) return batch(this, !0), !0;
	}
	get value() {
		let link = this.dep.track();
		return refreshComputed(this), link && (link.version = this.dep.version), this._value;
	}
	set value(newValue) {
		this.setter && this.setter(newValue);
	}
};
function computed$1(getterOrOptions, debugOptions, isSSR = !1) {
	let getter, setter;
	return isFunction(getterOrOptions) ? getter = getterOrOptions : (getter = getterOrOptions.get, setter = getterOrOptions.set), new ComputedRefImpl(getter, setter, isSSR);
}
var TrackOpTypes = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, TriggerOpTypes = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, INITIAL_WATCHER_VALUE = {}, cleanupMap = new WeakMap(), activeWatcher = void 0;
function getCurrentWatcher() {
	return activeWatcher;
}
function onWatcherCleanup(cleanupFn, failSilently = !1, owner = activeWatcher) {
	if (owner) {
		let cleanups = cleanupMap.get(owner);
		cleanups || cleanupMap.set(owner, cleanups = []), cleanups.push(cleanupFn);
	}
}
function watch$1(source, cb, options = EMPTY_OBJ) {
	let { immediate, deep, once, scheduler, augmentJob, call } = options, reactiveGetter = (source2) => deep ? source2 : isShallow(source2) || deep === !1 || deep === 0 ? traverse(source2, 1) : traverse(source2), effect, getter, cleanup, boundCleanup, forceTrigger = !1, isMultiSource = !1;
	if (isRef(source) ? (getter = () => source.value, forceTrigger = isShallow(source)) : isReactive(source) ? (getter = () => reactiveGetter(source), forceTrigger = !0) : isArray(source) ? (isMultiSource = !0, forceTrigger = source.some((s) => isReactive(s) || isShallow(s)), getter = () => source.map((s) => {
		if (isRef(s)) return s.value;
		if (isReactive(s)) return reactiveGetter(s);
		if (isFunction(s)) return call ? call(s, 2) : s();
	})) : getter = isFunction(source) ? cb ? call ? () => call(source, 2) : source : () => {
		if (cleanup) {
			pauseTracking();
			try {
				cleanup();
			} finally {
				resetTracking();
			}
		}
		let currentEffect = activeWatcher;
		activeWatcher = effect;
		try {
			return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
		} finally {
			activeWatcher = currentEffect;
		}
	} : NOOP, cb && deep) {
		let baseGetter = getter, depth = deep === !0 ? Infinity : deep;
		getter = () => traverse(baseGetter(), depth);
	}
	let scope = getCurrentScope(), watchHandle = () => {
		effect.stop(), scope && scope.active && remove(scope.effects, effect);
	};
	if (once && cb) {
		let _cb = cb;
		cb = (...args) => {
			let res = _cb(...args);
			return watchHandle(), res;
		};
	}
	let oldValue = isMultiSource ? Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE, job = (immediateFirstRun) => {
		if (!(!(effect.flags & 1) || !effect.dirty && !immediateFirstRun)) if (cb) {
			let newValue = effect.run();
			if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
				cleanup && cleanup();
				let currentWatcher = activeWatcher;
				activeWatcher = effect;
				try {
					let args = [
						newValue,
						oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
						boundCleanup
					];
					oldValue = newValue, call ? call(cb, 3, args) : cb(...args);
				} finally {
					activeWatcher = currentWatcher;
				}
			}
		} else effect.run();
	};
	return augmentJob && augmentJob(job), effect = new ReactiveEffect(getter), effect.scheduler = scheduler ? () => scheduler(job, !1) : job, boundCleanup = (fn) => onWatcherCleanup(fn, !1, effect), cleanup = effect.onStop = () => {
		let cleanups = cleanupMap.get(effect);
		if (cleanups) {
			if (call) call(cleanups, 4);
			else for (let cleanup2 of cleanups) cleanup2();
			cleanupMap.delete(effect);
		}
	}, cb ? immediate ? job(!0) : oldValue = effect.run() : scheduler ? scheduler(job.bind(null, !0), !0) : effect.run(), watchHandle.pause = effect.pause.bind(effect), watchHandle.resume = effect.resume.bind(effect), watchHandle.stop = watchHandle, watchHandle;
}
function traverse(value, depth = Infinity, seen) {
	if (depth <= 0 || !isObject$2(value) || value.__v_skip || (seen ||= new Map(), (seen.get(value) || 0) >= depth)) return value;
	if (seen.set(value, depth), depth--, isRef(value)) traverse(value.value, depth, seen);
	else if (isArray(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
	else if (isSet(value) || isMap(value)) value.forEach((v) => {
		traverse(v, depth, seen);
	});
	else if (isPlainObject$1(value)) {
		for (let key in value) traverse(value[key], depth, seen);
		for (let key of Object.getOwnPropertySymbols(value)) Object.prototype.propertyIsEnumerable.call(value, key) && traverse(value[key], depth, seen);
	}
	return value;
}
//#endregion
//#region node_modules/.pnpm/@vue+runtime-core@3.5.38/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var stack = [];
function pushWarningContext(vnode) {
	stack.push(vnode);
}
function popWarningContext() {
	stack.pop();
}
function assertNumber(val, type) {}
var ErrorCodes = {
	SETUP_FUNCTION: 0,
	0: "SETUP_FUNCTION",
	RENDER_FUNCTION: 1,
	1: "RENDER_FUNCTION",
	NATIVE_EVENT_HANDLER: 5,
	5: "NATIVE_EVENT_HANDLER",
	COMPONENT_EVENT_HANDLER: 6,
	6: "COMPONENT_EVENT_HANDLER",
	VNODE_HOOK: 7,
	7: "VNODE_HOOK",
	DIRECTIVE_HOOK: 8,
	8: "DIRECTIVE_HOOK",
	TRANSITION_HOOK: 9,
	9: "TRANSITION_HOOK",
	APP_ERROR_HANDLER: 10,
	10: "APP_ERROR_HANDLER",
	APP_WARN_HANDLER: 11,
	11: "APP_WARN_HANDLER",
	FUNCTION_REF: 12,
	12: "FUNCTION_REF",
	ASYNC_COMPONENT_LOADER: 13,
	13: "ASYNC_COMPONENT_LOADER",
	SCHEDULER: 14,
	14: "SCHEDULER",
	COMPONENT_UPDATE: 15,
	15: "COMPONENT_UPDATE",
	APP_UNMOUNT_CLEANUP: 16,
	16: "APP_UNMOUNT_CLEANUP"
}, ErrorTypeStrings$1 = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function callWithErrorHandling(fn, instance, type, args) {
	try {
		return args ? fn(...args) : fn();
	} catch (err) {
		handleError(err, instance, type);
	}
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
	if (isFunction(fn)) {
		let res = callWithErrorHandling(fn, instance, type, args);
		return res && isPromise(res) && res.catch((err) => {
			handleError(err, instance, type);
		}), res;
	}
	if (isArray(fn)) {
		let values = [];
		for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
		return values;
	}
}
function handleError(err, instance, type, throwInDev = !0) {
	let contextVNode = instance ? instance.vnode : null, { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
	if (instance) {
		let cur = instance.parent, exposedInstance = instance.proxy, errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
		for (; cur;) {
			let errorCapturedHooks = cur.ec;
			if (errorCapturedHooks) {
				for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === !1) return;
			}
			cur = cur.parent;
		}
		if (errorHandler) {
			pauseTracking(), callWithErrorHandling(errorHandler, null, 10, [
				err,
				exposedInstance,
				errorInfo
			]), resetTracking();
			return;
		}
	}
	logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = !0, throwInProd = !1) {
	if (throwInProd) throw err;
	console.error(err);
}
var queue = [], flushIndex = -1, pendingPostFlushCbs = [], activePostFlushCbs = null, postFlushIndex = 0, resolvedPromise = Promise.resolve(), currentFlushPromise = null;
function nextTick(fn) {
	let p = currentFlushPromise || resolvedPromise;
	return fn ? p.then(this ? fn.bind(this) : fn) : p;
}
function findInsertionIndex(id) {
	let start = flushIndex + 1, end = queue.length;
	for (; start < end;) {
		let middle = start + end >>> 1, middleJob = queue[middle], middleJobId = getId(middleJob);
		middleJobId < id || middleJobId === id && middleJob.flags & 2 ? start = middle + 1 : end = middle;
	}
	return start;
}
function queueJob(job) {
	if (!(job.flags & 1)) {
		let jobId = getId(job), lastJob = queue[queue.length - 1];
		!lastJob || !(job.flags & 2) && jobId >= getId(lastJob) ? queue.push(job) : queue.splice(findInsertionIndex(jobId), 0, job), job.flags |= 1, queueFlush();
	}
}
function queueFlush() {
	currentFlushPromise ||= resolvedPromise.then(flushJobs);
}
function queuePostFlushCb(cb) {
	isArray(cb) ? pendingPostFlushCbs.push(...cb) : activePostFlushCbs && cb.id === -1 ? activePostFlushCbs.splice(postFlushIndex + 1, 0, cb) : cb.flags & 1 || (pendingPostFlushCbs.push(cb), cb.flags |= 1), queueFlush();
}
function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
	for (; i < queue.length; i++) {
		let cb = queue[i];
		if (cb && cb.flags & 2) {
			if (instance && cb.id !== instance.uid) continue;
			queue.splice(i, 1), i--, cb.flags & 4 && (cb.flags &= -2), cb(), cb.flags & 4 || (cb.flags &= -2);
		}
	}
}
function flushPostFlushCbs(seen) {
	if (pendingPostFlushCbs.length) {
		let deduped = [...new Set(pendingPostFlushCbs)].sort((a, b) => getId(a) - getId(b));
		if (pendingPostFlushCbs.length = 0, activePostFlushCbs) {
			activePostFlushCbs.push(...deduped);
			return;
		}
		for (activePostFlushCbs = deduped, postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
			let cb = activePostFlushCbs[postFlushIndex];
			cb.flags & 4 && (cb.flags &= -2), cb.flags & 8 || cb(), cb.flags &= -2;
		}
		activePostFlushCbs = null, postFlushIndex = 0;
	}
}
var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
	try {
		for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
			let job = queue[flushIndex];
			job && !(job.flags & 8) && (job.flags & 4 && (job.flags &= -2), callWithErrorHandling(job, job.i, job.i ? 15 : 14), job.flags & 4 || (job.flags &= -2));
		}
	} finally {
		for (; flushIndex < queue.length; flushIndex++) {
			let job = queue[flushIndex];
			job && (job.flags &= -2);
		}
		flushIndex = -1, queue.length = 0, flushPostFlushCbs(seen), currentFlushPromise = null, (queue.length || pendingPostFlushCbs.length) && flushJobs(seen);
	}
}
var devtools$1, buffer = [];
function setDevtoolsHook$1(hook, target) {
	devtools$1 = hook, devtools$1 ? (devtools$1.enabled = !0, buffer.forEach(({ event, args }) => devtools$1.emit(event, ...args)), buffer = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((target.__VUE_DEVTOOLS_HOOK_REPLAY__ = target.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((newHook) => {
		setDevtoolsHook$1(newHook, target);
	}), setTimeout(() => {
		devtools$1 || (target.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, buffer = []);
	}, 3e3)) : buffer = [];
}
var currentRenderingInstance = null, currentScopeId = null;
function setCurrentRenderingInstance(instance) {
	let prev = currentRenderingInstance;
	return currentRenderingInstance = instance, currentScopeId = instance && instance.type.__scopeId || null, prev;
}
function pushScopeId(id) {
	currentScopeId = id;
}
function popScopeId() {
	currentScopeId = null;
}
var withScopeId = (_id) => withCtx;
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
	if (!ctx || fn._n) return fn;
	let renderFnWithContext = (...args) => {
		renderFnWithContext._d && setBlockTracking(-1);
		let prevInstance = setCurrentRenderingInstance(ctx), res;
		try {
			res = fn(...args);
		} finally {
			setCurrentRenderingInstance(prevInstance), renderFnWithContext._d && setBlockTracking(1);
		}
		return res;
	};
	return renderFnWithContext._n = !0, renderFnWithContext._c = !0, renderFnWithContext._d = !0, renderFnWithContext;
}
function withDirectives(vnode, directives) {
	if (currentRenderingInstance === null) return vnode;
	let instance = getComponentPublicInstance(currentRenderingInstance), bindings = vnode.dirs ||= [];
	for (let i = 0; i < directives.length; i++) {
		let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
		dir && (isFunction(dir) && (dir = {
			mounted: dir,
			updated: dir
		}), dir.deep && traverse(value), bindings.push({
			dir,
			instance,
			value,
			oldValue: void 0,
			arg,
			modifiers
		}));
	}
	return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
	let bindings = vnode.dirs, oldBindings = prevVNode && prevVNode.dirs;
	for (let i = 0; i < bindings.length; i++) {
		let binding = bindings[i];
		oldBindings && (binding.oldValue = oldBindings[i].value);
		let hook = binding.dir[name];
		hook && (pauseTracking(), callWithAsyncErrorHandling(hook, instance, 8, [
			vnode.el,
			binding,
			vnode,
			prevVNode
		]), resetTracking());
	}
}
function provide(key, value) {
	if (currentInstance) {
		let provides = currentInstance.provides, parentProvides = currentInstance.parent && currentInstance.parent.provides;
		parentProvides === provides && (provides = currentInstance.provides = Object.create(parentProvides)), provides[key] = value;
	}
}
function inject(key, defaultValue, treatDefaultAsFactory = !1) {
	let instance = getCurrentInstance();
	if (instance || currentApp) {
		let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
		if (provides && key in provides) return provides[key];
		if (arguments.length > 1) return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
	}
}
function hasInjectionContext() {
	return !!(getCurrentInstance() || currentApp);
}
var ssrContextKey = Symbol.for("v-scx"), useSSRContext = () => inject(ssrContextKey);
function watchEffect(effect, options) {
	return doWatch(effect, null, options);
}
function watchPostEffect(effect, options) {
	return doWatch(effect, null, { flush: "post" });
}
function watchSyncEffect(effect, options) {
	return doWatch(effect, null, { flush: "sync" });
}
function watch(source, cb, options) {
	return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
	let { immediate, deep, flush, once } = options, baseWatchOptions = extend({}, options), runsImmediately = cb && immediate || !cb && flush !== "post", ssrCleanup;
	if (isInSSRComponentSetup) {
		if (flush === "sync") {
			let ctx = useSSRContext();
			ssrCleanup = ctx.__watcherHandles ||= [];
		} else if (!runsImmediately) {
			let watchStopHandle = () => {};
			return watchStopHandle.stop = NOOP, watchStopHandle.resume = NOOP, watchStopHandle.pause = NOOP, watchStopHandle;
		}
	}
	let instance = currentInstance;
	baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
	let isPre = !1;
	flush === "post" ? baseWatchOptions.scheduler = (job) => {
		queuePostRenderEffect(job, instance && instance.suspense);
	} : flush !== "sync" && (isPre = !0, baseWatchOptions.scheduler = (job, isFirstRun) => {
		isFirstRun ? job() : queueJob(job);
	}), baseWatchOptions.augmentJob = (job) => {
		cb && (job.flags |= 4), isPre && (job.flags |= 2, instance && (job.id = instance.uid, job.i = instance));
	};
	let watchHandle = watch$1(source, cb, baseWatchOptions);
	return isInSSRComponentSetup && (ssrCleanup ? ssrCleanup.push(watchHandle) : runsImmediately && watchHandle()), watchHandle;
}
var pendingMounts = new WeakMap(), TeleportEndKey = Symbol("_vte"), isTeleport = (type) => type.__isTeleport, isTeleportDisabled = (props) => props && (props.disabled || props.disabled === ""), isTeleportDeferred = (props) => props && (props.defer || props.defer === ""), isTargetSVG = (target) => typeof SVGElement < "u" && target instanceof SVGElement, isTargetMathML = (target) => typeof MathMLElement == "function" && target instanceof MathMLElement, resolveTarget = (props, select) => {
	let targetSelector = props && props.to;
	return isString(targetSelector) ? select ? select(targetSelector) : null : targetSelector;
}, TeleportImpl = {
	name: "Teleport",
	__isTeleport: !0,
	process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
		let { mc: mountChildren, pc: patchChildren, pbc: patchBlockChildren, o: { insert, querySelector, createText, createComment, parentNode } } = internals, disabled = isTeleportDisabled(n2.props), { dynamicChildren } = n2, mount = (vnode, container2, anchor2) => {
			vnode.shapeFlag & 16 && mountChildren(vnode.children, container2, anchor2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		}, mountToTarget = (vnode = n2) => {
			let disabled2 = isTeleportDisabled(vnode.props), target = vnode.target = resolveTarget(vnode.props, querySelector), targetAnchor = prepareAnchor(target, vnode, createText, insert);
			target && (namespace !== "svg" && isTargetSVG(target) ? namespace = "svg" : namespace !== "mathml" && isTargetMathML(target) && (namespace = "mathml"), parentComponent && parentComponent.isCE && (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = new Set())).add(target), disabled2 || (mount(vnode, target, targetAnchor), updateCssVars(vnode, !1)));
		}, queuePendingMount = (vnode) => {
			let mountJob = () => {
				pendingMounts.get(vnode) === mountJob && (pendingMounts.delete(vnode), isTeleportDisabled(vnode.props) && (mount(vnode, parentNode(vnode.el) || container, vnode.anchor), updateCssVars(vnode, !0)), mountToTarget(vnode));
			};
			pendingMounts.set(vnode, mountJob), queuePostRenderEffect(mountJob, parentSuspense);
		};
		if (n1 == null) {
			let placeholder = n2.el = createText(""), mainAnchor = n2.anchor = createText("");
			if (insert(placeholder, container, anchor), insert(mainAnchor, container, anchor), isTeleportDeferred(n2.props) || parentSuspense && parentSuspense.pendingBranch) {
				queuePendingMount(n2);
				return;
			}
			disabled && (mount(n2, container, mainAnchor), updateCssVars(n2, !0)), mountToTarget();
		} else {
			n2.el = n1.el;
			let mainAnchor = n2.anchor = n1.anchor, pendingMount = pendingMounts.get(n1);
			if (pendingMount) {
				pendingMount.flags |= 8, pendingMounts.delete(n1), queuePendingMount(n2);
				return;
			}
			n2.targetStart = n1.targetStart;
			let target = n2.target = n1.target, targetAnchor = n2.targetAnchor = n1.targetAnchor, wasDisabled = isTeleportDisabled(n1.props), currentContainer = wasDisabled ? container : target, currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
			if (namespace === "svg" || isTargetSVG(target) ? namespace = "svg" : (namespace === "mathml" || isTargetMathML(target)) && (namespace = "mathml"), dynamicChildren ? (patchBlockChildren(n1.dynamicChildren, dynamicChildren, currentContainer, parentComponent, parentSuspense, namespace, slotScopeIds), traverseStaticChildren(n1, n2, !0)) : optimized || patchChildren(n1, n2, currentContainer, currentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, !1), disabled) wasDisabled ? n2.props && n1.props && n2.props.to !== n1.props.to && (n2.props.to = n1.props.to) : moveTeleport(n2, container, mainAnchor, internals, 1);
			else if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
				let nextTarget = n2.target = resolveTarget(n2.props, querySelector);
				nextTarget && moveTeleport(n2, nextTarget, null, internals, 0);
			} else wasDisabled && moveTeleport(n2, target, targetAnchor, internals, 1);
			updateCssVars(n2, disabled);
		}
	},
	remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
		let { shapeFlag, children, anchor, targetStart, targetAnchor, target, props } = vnode, shouldRemove = doRemove || !isTeleportDisabled(props), pendingMount = pendingMounts.get(vnode);
		if (pendingMount && (pendingMount.flags |= 8, pendingMounts.delete(vnode)), target && (hostRemove(targetStart), hostRemove(targetAnchor)), doRemove && hostRemove(anchor), !pendingMount && shapeFlag & 16) for (let i = 0; i < children.length; i++) {
			let child = children[i];
			unmount(child, parentComponent, parentSuspense, shouldRemove, !!child.dynamicChildren);
		}
	},
	move: moveTeleport,
	hydrate: hydrateTeleport
};
function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
	moveType === 0 && insert(vnode.targetAnchor, container, parentAnchor);
	let { el, anchor, shapeFlag, children, props } = vnode, isReorder = moveType === 2;
	if (isReorder && insert(el, container, parentAnchor), !pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props)) && shapeFlag & 16) for (let i = 0; i < children.length; i++) move(children[i], container, parentAnchor, 2);
	isReorder && insert(anchor, container, parentAnchor);
}
function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, { o: { nextSibling, parentNode, querySelector, insert, createText } }, hydrateChildren) {
	function hydrateAnchor(target2, targetNode) {
		let targetAnchor = targetNode;
		for (; targetAnchor;) {
			if (targetAnchor && targetAnchor.nodeType === 8) {
				if (targetAnchor.data === "teleport start anchor") vnode.targetStart = targetAnchor;
				else if (targetAnchor.data === "teleport anchor") {
					vnode.targetAnchor = targetAnchor, target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
					break;
				}
			}
			targetAnchor = nextSibling(targetAnchor);
		}
	}
	function hydrateDisabledTeleport(node2, vnode2) {
		vnode2.anchor = hydrateChildren(nextSibling(node2), vnode2, parentNode(node2), parentComponent, parentSuspense, slotScopeIds, optimized);
	}
	let target = vnode.target = resolveTarget(vnode.props, querySelector), disabled = isTeleportDisabled(vnode.props);
	if (target) {
		let targetNode = target._lpa || target.firstChild;
		vnode.shapeFlag & 16 && (disabled ? (hydrateDisabledTeleport(node, vnode), hydrateAnchor(target, targetNode), vnode.targetAnchor || prepareAnchor(target, vnode, createText, insert, parentNode(node) === target ? node : null)) : (vnode.anchor = nextSibling(node), hydrateAnchor(target, targetNode), vnode.targetAnchor || prepareAnchor(target, vnode, createText, insert), hydrateChildren(targetNode && nextSibling(targetNode), vnode, target, parentComponent, parentSuspense, slotScopeIds, optimized))), updateCssVars(vnode, disabled);
	} else disabled && vnode.shapeFlag & 16 && (hydrateDisabledTeleport(node, vnode), vnode.targetStart = node, vnode.targetAnchor = nextSibling(node));
	return vnode.anchor && nextSibling(vnode.anchor);
}
var Teleport = TeleportImpl;
function updateCssVars(vnode, isDisabled) {
	let ctx = vnode.ctx;
	if (ctx && ctx.ut) {
		let node, anchor;
		for (isDisabled ? (node = vnode.el, anchor = vnode.anchor) : (node = vnode.targetStart, anchor = vnode.targetAnchor); node && node !== anchor;) node.nodeType === 1 && node.setAttribute("data-v-owner", ctx.uid), node = node.nextSibling;
		ctx.ut();
	}
}
function prepareAnchor(target, vnode, createText, insert, anchor = null) {
	let targetStart = vnode.targetStart = createText(""), targetAnchor = vnode.targetAnchor = createText("");
	return targetStart[TeleportEndKey] = targetAnchor, target && (insert(targetStart, target, anchor), insert(targetAnchor, target, anchor)), targetAnchor;
}
var leaveCbKey = Symbol("_leaveCb"), enterCbKey$1 = Symbol("_enterCb");
function useTransitionState() {
	let state = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: new Map()
	};
	return onMounted(() => {
		state.isMounted = !0;
	}), onBeforeUnmount(() => {
		state.isUnmounting = !0;
	}), state;
}
var TransitionHookValidator = [Function, Array], BaseTransitionPropsValidators = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: TransitionHookValidator,
	onEnter: TransitionHookValidator,
	onAfterEnter: TransitionHookValidator,
	onEnterCancelled: TransitionHookValidator,
	onBeforeLeave: TransitionHookValidator,
	onLeave: TransitionHookValidator,
	onAfterLeave: TransitionHookValidator,
	onLeaveCancelled: TransitionHookValidator,
	onBeforeAppear: TransitionHookValidator,
	onAppear: TransitionHookValidator,
	onAfterAppear: TransitionHookValidator,
	onAppearCancelled: TransitionHookValidator
}, recursiveGetSubtree = (instance) => {
	let subTree = instance.subTree;
	return subTree.component ? recursiveGetSubtree(subTree.component) : subTree;
}, BaseTransitionImpl = {
	name: "BaseTransition",
	props: BaseTransitionPropsValidators,
	setup(props, { slots }) {
		let instance = getCurrentInstance(), state = useTransitionState();
		return () => {
			let children = slots.default && getTransitionRawChildren(slots.default(), !0), child = children && children.length ? findNonCommentChild(children) : instance.subTree ? createCommentVNode() : void 0;
			if (!child) return;
			let rawProps = toRaw(props), { mode } = rawProps;
			if (state.isLeaving) return emptyPlaceholder(child);
			let innerChild = getInnerChild$1(child);
			if (!innerChild) return emptyPlaceholder(child);
			let enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance, (hooks) => enterHooks = hooks);
			innerChild.type !== Comment && setTransitionHooks(innerChild, enterHooks);
			let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
			if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && recursiveGetSubtree(instance).type !== Comment) {
				let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
				if (setTransitionHooks(oldInnerChild, leavingHooks), mode === "out-in" && innerChild.type !== Comment) return state.isLeaving = !0, leavingHooks.afterLeave = () => {
					state.isLeaving = !1, instance.job.flags & 8 || instance.update(), delete leavingHooks.afterLeave, oldInnerChild = void 0;
				}, emptyPlaceholder(child);
				mode === "in-out" && innerChild.type !== Comment ? leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
					let leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
					leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild, el[leaveCbKey] = () => {
						earlyRemove(), el[leaveCbKey] = void 0, delete enterHooks.delayedLeave, oldInnerChild = void 0;
					}, enterHooks.delayedLeave = () => {
						delayedLeave(), delete enterHooks.delayedLeave, oldInnerChild = void 0;
					};
				} : oldInnerChild = void 0;
			} else oldInnerChild &&= void 0;
			return child;
		};
	}
};
function findNonCommentChild(children) {
	let child = children[0];
	if (children.length > 1) {
		for (let c of children) if (c.type !== Comment) {
			child = c;
			break;
		}
	}
	return child;
}
var BaseTransition = BaseTransitionImpl;
function getLeavingNodesForType(state, vnode) {
	let { leavingVNodes } = state, leavingVNodesCache = leavingVNodes.get(vnode.type);
	return leavingVNodesCache || (leavingVNodesCache = Object.create(null), leavingVNodes.set(vnode.type, leavingVNodesCache)), leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state, instance, postClone) {
	let { appear, mode, persisted = !1, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props, key = String(vnode.key), leavingVNodesCache = getLeavingNodesForType(state, vnode), callHook = (hook, args) => {
		hook && callWithAsyncErrorHandling(hook, instance, 9, args);
	}, callAsyncHook = (hook, args) => {
		let done = args[1];
		callHook(hook, args), isArray(hook) ? hook.every((hook2) => hook2.length <= 1) && done() : hook.length <= 1 && done();
	}, hooks = {
		mode,
		persisted,
		beforeEnter(el) {
			let hook = onBeforeEnter;
			if (!state.isMounted) if (appear) hook = onBeforeAppear || onBeforeEnter;
			else return;
			el[leaveCbKey] && el[leaveCbKey](!0);
			let leavingVNode = leavingVNodesCache[key];
			leavingVNode && isSameVNodeType(vnode, leavingVNode) && leavingVNode.el[leaveCbKey] && leavingVNode.el[leaveCbKey](), callHook(hook, [el]);
		},
		enter(el) {
			if (leavingVNodesCache[key] === vnode) return;
			let hook = onEnter, afterHook = onAfterEnter, cancelHook = onEnterCancelled;
			if (!state.isMounted) if (appear) hook = onAppear || onEnter, afterHook = onAfterAppear || onAfterEnter, cancelHook = onAppearCancelled || onEnterCancelled;
			else return;
			let called = !1;
			el[enterCbKey$1] = (cancelled) => {
				called || (called = !0, callHook(cancelled ? cancelHook : afterHook, [el]), hooks.delayedLeave && hooks.delayedLeave(), el[enterCbKey$1] = void 0);
			};
			let done = el[enterCbKey$1].bind(null, !1);
			hook ? callAsyncHook(hook, [el, done]) : done();
		},
		leave(el, remove) {
			let key2 = String(vnode.key);
			if (el[enterCbKey$1] && el[enterCbKey$1](!0), state.isUnmounting) return remove();
			callHook(onBeforeLeave, [el]);
			let called = !1;
			el[leaveCbKey] = (cancelled) => {
				called || (called = !0, remove(), callHook(cancelled ? onLeaveCancelled : onAfterLeave, [el]), el[leaveCbKey] = void 0, leavingVNodesCache[key2] === vnode && delete leavingVNodesCache[key2]);
			};
			let done = el[leaveCbKey].bind(null, !1);
			leavingVNodesCache[key2] = vnode, onLeave ? callAsyncHook(onLeave, [el, done]) : done();
		},
		clone(vnode2) {
			let hooks2 = resolveTransitionHooks(vnode2, props, state, instance, postClone);
			return postClone && postClone(hooks2), hooks2;
		}
	};
	return hooks;
}
function emptyPlaceholder(vnode) {
	if (isKeepAlive(vnode)) return vnode = cloneVNode(vnode), vnode.children = null, vnode;
}
function getInnerChild$1(vnode) {
	if (!isKeepAlive(vnode)) return isTeleport(vnode.type) && vnode.children ? findNonCommentChild(vnode.children) : vnode;
	if (vnode.component) return vnode.component.subTree;
	let { shapeFlag, children } = vnode;
	if (children) {
		if (shapeFlag & 16) return children[0];
		if (shapeFlag & 32 && isFunction(children.default)) return children.default();
	}
}
function setTransitionHooks(vnode, hooks) {
	vnode.shapeFlag & 6 && vnode.component ? (vnode.transition = hooks, setTransitionHooks(vnode.component.subTree, hooks)) : vnode.shapeFlag & 128 ? (vnode.ssContent.transition = hooks.clone(vnode.ssContent), vnode.ssFallback.transition = hooks.clone(vnode.ssFallback)) : vnode.transition = hooks;
}
function getTransitionRawChildren(children, keepComment = !1, parentKey) {
	let ret = [], keyedFragmentCount = 0;
	for (let i = 0; i < children.length; i++) {
		let child = children[i], key = parentKey == null ? child.key : String(parentKey) + String(child.key == null ? i : child.key);
		child.type === Fragment$1 ? (child.patchFlag & 128 && keyedFragmentCount++, ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key))) : (keepComment || child.type !== Comment) && ret.push(key == null ? child : cloneVNode(child, { key }));
	}
	if (keyedFragmentCount > 1) for (let i = 0; i < ret.length; i++) ret[i].patchFlag = -2;
	return ret;
}
function defineComponent(options, extraOptions) {
	return isFunction(options) ? extend({ name: options.name }, extraOptions, { setup: options }) : options;
}
function useId$1() {
	let i = getCurrentInstance();
	return i ? (i.appContext.config.idPrefix || "v") + "-" + i.ids[0] + i.ids[1]++ : "";
}
function markAsyncBoundary(instance) {
	instance.ids = [
		instance.ids[0] + instance.ids[2]++ + "-",
		0,
		0
	];
}
function useTemplateRef(key) {
	let i = getCurrentInstance(), r = shallowRef(null);
	if (i) {
		let refs = i.refs === EMPTY_OBJ ? i.refs = {} : i.refs;
		Object.defineProperty(refs, key, {
			enumerable: !0,
			get: () => r.value,
			set: (val) => r.value = val
		});
	}
	return r;
}
function isTemplateRefKey(refs, key) {
	let desc;
	return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
var pendingSetRefMap = new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = !1) {
	if (isArray(rawRef)) {
		rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
		return;
	}
	if (isAsyncWrapper(vnode) && !isUnmount) {
		vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component && setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
		return;
	}
	let refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el, value = isUnmount ? null : refValue, { i: owner, r: ref } = rawRef, oldRef = oldRawRef && oldRawRef.r, refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs, setupState = owner.setupState, rawSetupState = toRaw(setupState), canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => isTemplateRefKey(refs, key) ? !1 : hasOwn$1(rawSetupState, key), canSetRef = (ref2, key) => !(key && isTemplateRefKey(refs, key));
	if (oldRef != null && oldRef !== ref) {
		if (invalidatePendingSetRef(oldRawRef), isString(oldRef)) refs[oldRef] = null, canSetSetupRef(oldRef) && (setupState[oldRef] = null);
		else if (isRef(oldRef)) {
			let oldRawRefAtom = oldRawRef;
			canSetRef(oldRef, oldRawRefAtom.k) && (oldRef.value = null), oldRawRefAtom.k && (refs[oldRawRefAtom.k] = null);
		}
	}
	if (isFunction(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
	else {
		let _isString = isString(ref), _isRef = isRef(ref);
		if (_isString || _isRef) {
			let doSet = () => {
				if (rawRef.f) {
					let existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
					if (isUnmount) isArray(existing) && remove(existing, refValue);
					else if (isArray(existing)) existing.includes(refValue) || existing.push(refValue);
					else if (_isString) refs[ref] = [refValue], canSetSetupRef(ref) && (setupState[ref] = refs[ref]);
					else {
						let newVal = [refValue];
						canSetRef(ref, rawRef.k) && (ref.value = newVal), rawRef.k && (refs[rawRef.k] = newVal);
					}
				} else _isString ? (refs[ref] = value, canSetSetupRef(ref) && (setupState[ref] = value)) : _isRef && (canSetRef(ref, rawRef.k) && (ref.value = value), rawRef.k && (refs[rawRef.k] = value));
			};
			if (value) {
				let job = () => {
					doSet(), pendingSetRefMap.delete(rawRef);
				};
				job.id = -1, pendingSetRefMap.set(rawRef, job), queuePostRenderEffect(job, parentSuspense);
			} else invalidatePendingSetRef(rawRef), doSet();
		}
	}
}
function invalidatePendingSetRef(rawRef) {
	let pendingSetRef = pendingSetRefMap.get(rawRef);
	pendingSetRef && (pendingSetRef.flags |= 8, pendingSetRefMap.delete(rawRef));
}
var hasLoggedMismatchError = !1, logMismatchError = () => {
	hasLoggedMismatchError ||= (console.error("Hydration completed but contains mismatches."), !0);
}, isSVGContainer = (container) => container.namespaceURI.includes("svg") && container.tagName !== "foreignObject", isMathMLContainer = (container) => container.namespaceURI.includes("MathML"), getContainerType = (container) => {
	if (container.nodeType === 1) {
		if (isSVGContainer(container)) return "svg";
		if (isMathMLContainer(container)) return "mathml";
	}
}, isComment = (node) => node.nodeType === 8;
function createHydrationFunctions(rendererInternals) {
	let { mt: mountComponent, p: patch, o: { patchProp, createText, nextSibling, parentNode, remove, insert, createComment } } = rendererInternals, hydrate = (vnode, container) => {
		if (!container.hasChildNodes()) {
			patch(null, vnode, container), flushPostFlushCbs(), container._vnode = vnode;
			return;
		}
		hydrateNode(container.firstChild, vnode, null, null, null), flushPostFlushCbs(), container._vnode = vnode;
	}, hydrateNode = (node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized = !1) => {
		optimized ||= !!vnode.dynamicChildren;
		let isFragmentStart = isComment(node) && node.data === "[", onMismatch = () => handleMismatch(node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragmentStart), { type, ref, shapeFlag, patchFlag } = vnode, domType = node.nodeType;
		vnode.el = node, patchFlag === -2 && (optimized = !1, vnode.dynamicChildren = null);
		let nextNode = null;
		switch (type) {
			case Text:
				domType === 3 ? (node.data !== vnode.children && (logMismatchError(), node.data = vnode.children), nextNode = nextSibling(node)) : vnode.children === "" ? (insert(vnode.el = createText(""), parentNode(node), node), nextNode = node) : nextNode = onMismatch();
				break;
			case Comment:
				isTemplateNode(node) ? (nextNode = nextSibling(node), replaceNode(vnode.el = node.content.firstChild, node, parentComponent)) : nextNode = domType !== 8 || isFragmentStart ? onMismatch() : nextSibling(node);
				break;
			case Static:
				if (isFragmentStart && (node = nextSibling(node), domType = node.nodeType), domType === 1 || domType === 3) {
					nextNode = node;
					let needToAdoptContent = !vnode.children.length;
					for (let i = 0; i < vnode.staticCount; i++) needToAdoptContent && (vnode.children += nextNode.nodeType === 1 ? nextNode.outerHTML : nextNode.data), i === vnode.staticCount - 1 && (vnode.anchor = nextNode), nextNode = nextSibling(nextNode);
					return isFragmentStart ? nextSibling(nextNode) : nextNode;
				} else onMismatch();
				break;
			case Fragment$1:
				nextNode = isFragmentStart ? hydrateFragment(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) : onMismatch();
				break;
			default: if (shapeFlag & 1) nextNode = (domType !== 1 || vnode.type.toLowerCase() !== node.tagName.toLowerCase()) && !isTemplateNode(node) ? onMismatch() : hydrateElement(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized);
			else if (shapeFlag & 6) {
				vnode.slotScopeIds = slotScopeIds;
				let container = parentNode(node);
				if (nextNode = isFragmentStart ? locateClosingAnchor(node) : isComment(node) && node.data === "teleport start" ? locateClosingAnchor(node, node.data, "teleport end") : nextSibling(node), mountComponent(vnode, container, null, parentComponent, parentSuspense, getContainerType(container), optimized), isAsyncWrapper(vnode) && !vnode.type.__asyncResolved) {
					let subTree;
					isFragmentStart ? (subTree = createVNode(Fragment$1), subTree.anchor = nextNode ? nextNode.previousSibling : container.lastChild) : subTree = node.nodeType === 3 ? createTextVNode("") : createVNode("div"), subTree.el = node, vnode.component.subTree = subTree;
				}
			} else shapeFlag & 64 ? nextNode = domType === 8 ? vnode.type.hydrate(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, rendererInternals, hydrateChildren) : onMismatch() : shapeFlag & 128 && (nextNode = vnode.type.hydrate(node, vnode, parentComponent, parentSuspense, getContainerType(parentNode(node)), slotScopeIds, optimized, rendererInternals, hydrateNode));
		}
		return ref != null && setRef(ref, null, parentSuspense, vnode), nextNode;
	}, hydrateElement = (el, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		optimized ||= !!vnode.dynamicChildren;
		let { type, props, patchFlag, shapeFlag, dirs, transition } = vnode, forcePatch = type === "input" || type === "option";
		if (forcePatch || patchFlag !== -1) {
			dirs && invokeDirectiveHook(vnode, null, parentComponent, "created");
			let needCallTransitionHooks = !1;
			if (isTemplateNode(el)) {
				needCallTransitionHooks = needTransition(null, transition) && parentComponent && parentComponent.vnode.props && parentComponent.vnode.props.appear;
				let content = el.content.firstChild;
				if (needCallTransitionHooks) {
					let cls = content.getAttribute("class");
					cls && (content.$cls = cls), transition.beforeEnter(content);
				}
				replaceNode(content, el, parentComponent), vnode.el = el = content;
			}
			if (shapeFlag & 16 && !(props && (props.innerHTML || props.textContent))) {
				let next = hydrateChildren(el.firstChild, vnode, el, parentComponent, parentSuspense, slotScopeIds, optimized);
				for (next && !isMismatchAllowed(el, 1) && logMismatchError(); next;) {
					let cur = next;
					next = next.nextSibling, remove(cur);
				}
			} else if (shapeFlag & 8) {
				let clientText = vnode.children;
				clientText[0] === "\n" && (el.tagName === "PRE" || el.tagName === "TEXTAREA") && (clientText = clientText.slice(1));
				let { textContent } = el;
				textContent !== clientText && textContent !== clientText.replace(/\r\n|\r/g, "\n") && (isMismatchAllowed(el, 0) || logMismatchError(), el.textContent = vnode.children);
			}
			if (props) {
				if (forcePatch || !optimized || patchFlag & 48) {
					let isCustomElement = el.tagName.includes("-");
					for (let key in props) (forcePatch && (key.endsWith("value") || key === "indeterminate") || isOn(key) && !isReservedProp(key) || key[0] === "." || isCustomElement && !isReservedProp(key)) && patchProp(el, key, null, props[key], void 0, parentComponent);
				} else if (props.onClick) patchProp(el, "onClick", null, props.onClick, void 0, parentComponent);
				else if (patchFlag & 4 && isReactive(props.style)) for (let key in props.style) props.style[key];
			}
			let vnodeHooks;
			(vnodeHooks = props && props.onVnodeBeforeMount) && invokeVNodeHook(vnodeHooks, parentComponent, vnode), dirs && invokeDirectiveHook(vnode, null, parentComponent, "beforeMount"), ((vnodeHooks = props && props.onVnodeMounted) || dirs || needCallTransitionHooks) && queueEffectWithSuspense(() => {
				vnodeHooks && invokeVNodeHook(vnodeHooks, parentComponent, vnode), needCallTransitionHooks && transition.enter(el), dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			}, parentSuspense);
		}
		return el.nextSibling;
	}, hydrateChildren = (node, parentVNode, container, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		optimized ||= !!parentVNode.dynamicChildren;
		let children = parentVNode.children, l = children.length, hasCheckedMismatch = !1;
		for (let i = 0; i < l; i++) {
			let vnode = optimized ? children[i] : children[i] = normalizeVNode(children[i]), isText = vnode.type === Text;
			node ? (isText && !optimized && i + 1 < l && normalizeVNode(children[i + 1]).type === Text && (insert(createText(node.data.slice(vnode.children.length)), container, nextSibling(node)), node.data = vnode.children), node = hydrateNode(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized)) : isText && !vnode.children ? insert(vnode.el = createText(""), container) : (hasCheckedMismatch || (hasCheckedMismatch = !0, isMismatchAllowed(container, 1) || logMismatchError()), patch(null, vnode, container, null, parentComponent, parentSuspense, getContainerType(container), slotScopeIds));
		}
		return node;
	}, hydrateFragment = (node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized) => {
		let { slotScopeIds: fragmentSlotScopeIds } = vnode;
		fragmentSlotScopeIds && (slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds);
		let container = parentNode(node), next = hydrateChildren(nextSibling(node), vnode, container, parentComponent, parentSuspense, slotScopeIds, optimized);
		return next && isComment(next) && next.data === "]" ? nextSibling(vnode.anchor = next) : (logMismatchError(), insert(vnode.anchor = createComment("]"), container, next), next);
	}, handleMismatch = (node, vnode, parentComponent, parentSuspense, slotScopeIds, isFragment) => {
		if (isMismatchAllowed(node.parentElement, 1) || logMismatchError(), vnode.el = null, isFragment) {
			let end = locateClosingAnchor(node);
			for (;;) {
				let next2 = nextSibling(node);
				if (next2 && next2 !== end) remove(next2);
				else break;
			}
		}
		let next = nextSibling(node), container = parentNode(node);
		return remove(node), patch(null, vnode, container, next, parentComponent, parentSuspense, getContainerType(container), slotScopeIds), parentComponent && (parentComponent.vnode.el = vnode.el, updateHOCHostEl(parentComponent, vnode.el)), next;
	}, locateClosingAnchor = (node, open = "[", close = "]") => {
		let match = 0;
		for (; node;) if (node = nextSibling(node), node && isComment(node) && (node.data === open && match++, node.data === close)) {
			if (match === 0) return nextSibling(node);
			match--;
		}
		return node;
	}, replaceNode = (newNode, oldNode, parentComponent) => {
		let parentNode2 = oldNode.parentNode;
		parentNode2 && parentNode2.replaceChild(newNode, oldNode);
		let parent = parentComponent;
		for (; parent;) parent.vnode.el === oldNode && (parent.vnode.el = parent.subTree.el = newNode), parent = parent.parent;
	}, isTemplateNode = (node) => node.nodeType === 1 && node.tagName === "TEMPLATE";
	return [hydrate, hydrateNode];
}
var allowMismatchAttr = "data-allow-mismatch", MismatchTypeString = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function isMismatchAllowed(el, allowedType) {
	if (allowedType === 0 || allowedType === 1) for (; el && !el.hasAttribute(allowMismatchAttr);) el = el.parentElement;
	let allowedAttr = el && el.getAttribute(allowMismatchAttr);
	if (allowedAttr == null) return !1;
	if (allowedAttr === "") return !0;
	{
		let list = allowedAttr.split(",");
		return allowedType === 0 && list.includes("children") ? !0 : list.includes(MismatchTypeString[allowedType]);
	}
}
var requestIdleCallback = getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1)), cancelIdleCallback = getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id)), hydrateOnIdle = (timeout = 1e4) => (hydrate) => {
	let id = requestIdleCallback(hydrate, { timeout });
	return () => cancelIdleCallback(id);
};
function elementIsVisibleInViewport(el) {
	let { top, left, bottom, right } = el.getBoundingClientRect(), { innerHeight, innerWidth } = window;
	return (top > 0 && top < innerHeight || bottom > 0 && bottom < innerHeight) && (left > 0 && left < innerWidth || right > 0 && right < innerWidth);
}
var hydrateOnVisible = (opts) => (hydrate, forEach) => {
	let ob = new IntersectionObserver((entries) => {
		for (let e of entries) if (e.isIntersecting) {
			ob.disconnect(), hydrate();
			break;
		}
	}, opts);
	return forEach((el) => {
		if (el instanceof Element) {
			if (elementIsVisibleInViewport(el)) return hydrate(), ob.disconnect(), !1;
			ob.observe(el);
		}
	}), () => ob.disconnect();
}, hydrateOnMediaQuery = (query) => (hydrate) => {
	if (query) {
		let mql = matchMedia(query);
		if (mql.matches) hydrate();
		else return mql.addEventListener("change", hydrate, { once: !0 }), () => mql.removeEventListener("change", hydrate);
	}
}, hydrateOnInteraction = (interactions = []) => (hydrate, forEach) => {
	isString(interactions) && (interactions = [interactions]);
	let hasHydrated = !1, doHydrate = (e) => {
		hasHydrated || (hasHydrated = !0, teardown(), hydrate(), e.target.dispatchEvent(new e.constructor(e.type, e)));
	}, teardown = () => {
		forEach((el) => {
			for (let i of interactions) el.removeEventListener(i, doHydrate);
		});
	};
	return forEach((el) => {
		for (let i of interactions) el.addEventListener(i, doHydrate, { once: !0 });
	}), teardown;
};
function forEachElement(node, cb) {
	if (isComment(node) && node.data === "[") {
		let depth = 1, next = node.nextSibling;
		for (; next;) {
			if (next.nodeType === 1) {
				if (cb(next) === !1) break;
			} else if (isComment(next)) if (next.data === "]") {
				if (--depth === 0) break;
			} else next.data === "[" && depth++;
			next = next.nextSibling;
		}
	} else cb(node);
}
var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
function defineAsyncComponent(source) {
	isFunction(source) && (source = { loader: source });
	let { loader, loadingComponent, errorComponent, delay = 200, hydrate: hydrateStrategy, timeout, suspensible = !0, onError: userOnError } = source, pendingRequest = null, resolvedComp, retries = 0, retry = () => (retries++, pendingRequest = null, load()), load = () => {
		let thisRequest;
		return pendingRequest || (thisRequest = pendingRequest = loader().catch((err) => {
			if (err = err instanceof Error ? err : Error(String(err)), userOnError) return new Promise((resolve, reject) => {
				userOnError(err, () => resolve(retry()), () => reject(err), retries + 1);
			});
			throw err;
		}).then((comp) => thisRequest !== pendingRequest && pendingRequest ? pendingRequest : (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module") && (comp = comp.default), resolvedComp = comp, comp)));
	};
	return defineComponent({
		name: "AsyncComponentWrapper",
		__asyncLoader: load,
		__asyncHydrate(el, instance, hydrate) {
			let patched = !1;
			(instance.bu ||= []).push(() => patched = !0);
			let performHydrate = () => {
				patched || hydrate();
			}, doHydrate = hydrateStrategy ? () => {
				let teardown = hydrateStrategy(performHydrate, (cb) => forEachElement(el, cb));
				teardown && (instance.bum ||= []).push(teardown);
			} : performHydrate;
			resolvedComp ? doHydrate() : load().then(() => !instance.isUnmounted && doHydrate());
		},
		get __asyncResolved() {
			return resolvedComp;
		},
		setup() {
			let instance = currentInstance;
			if (markAsyncBoundary(instance), resolvedComp) return () => createInnerComp(resolvedComp, instance);
			let onError = (err) => {
				pendingRequest = null, handleError(err, instance, 13, !errorComponent);
			};
			if (suspensible && instance.suspense || isInSSRComponentSetup) return load().then((comp) => () => createInnerComp(comp, instance)).catch((err) => (onError(err), () => errorComponent ? createVNode(errorComponent, { error: err }) : null));
			let loaded = ref(!1), error = ref(), delayed = ref(!!delay), timeoutTimer, delayTimer;
			return onUnmounted(() => {
				timeoutTimer != null && clearTimeout(timeoutTimer), delayTimer != null && clearTimeout(delayTimer);
			}), delay && (delayTimer = setTimeout(() => {
				instance.isUnmounted || (delayed.value = !1);
			}, delay)), timeout != null && (timeoutTimer = setTimeout(() => {
				if (!instance.isUnmounted && !loaded.value && !error.value) {
					let err = Error(`Async component timed out after ${timeout}ms.`);
					onError(err), error.value = err;
				}
			}, timeout)), load().then(() => {
				instance.isUnmounted || (loaded.value = !0, instance.parent && isKeepAlive(instance.parent.vnode) && instance.parent.update());
			}).catch((err) => {
				if (instance.isUnmounted) {
					pendingRequest = null;
					return;
				}
				onError(err), error.value = err;
			}), () => {
				if (loaded.value && resolvedComp) return createInnerComp(resolvedComp, instance);
				if (error.value && errorComponent) return createVNode(errorComponent, { error: error.value });
				if (loadingComponent && !delayed.value) return createInnerComp(loadingComponent, instance);
			};
		}
	});
}
function createInnerComp(comp, parent) {
	let { ref: ref2, props, children, ce } = parent.vnode, vnode = createVNode(comp, props, children);
	return vnode.ref = ref2, vnode.ce = ce, delete parent.vnode.ce, vnode;
}
var isKeepAlive = (vnode) => vnode.type.__isKeepAlive, KeepAlive = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(props, { slots }) {
		let instance = getCurrentInstance(), sharedContext = instance.ctx;
		if (!sharedContext.renderer) return () => {
			let children = slots.default && slots.default();
			return children && children.length === 1 ? children[0] : children;
		};
		let cache = new Map(), keys = new Set(), current = null, parentSuspense = instance.suspense, { renderer: { p: patch, m: move, um: _unmount, o: { createElement } } } = sharedContext, storageContainer = createElement("div");
		sharedContext.activate = (vnode, container, anchor, namespace, optimized) => {
			let instance2 = vnode.component;
			move(vnode, container, anchor, 0, parentSuspense), patch(instance2.vnode, vnode, container, anchor, instance2, parentSuspense, namespace, vnode.slotScopeIds, optimized), queuePostRenderEffect(() => {
				instance2.isDeactivated = !1, instance2.a && invokeArrayFns(instance2.a);
				let vnodeHook = vnode.props && vnode.props.onVnodeMounted;
				vnodeHook && invokeVNodeHook(vnodeHook, instance2.parent, vnode);
			}, parentSuspense);
		}, sharedContext.deactivate = (vnode) => {
			let instance2 = vnode.component;
			invalidateMount(instance2.m), invalidateMount(instance2.a), move(vnode, storageContainer, null, 1, parentSuspense), queuePostRenderEffect(() => {
				instance2.da && invokeArrayFns(instance2.da);
				let vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
				vnodeHook && invokeVNodeHook(vnodeHook, instance2.parent, vnode), instance2.isDeactivated = !0;
			}, parentSuspense);
		};
		function unmount(vnode) {
			resetShapeFlag(vnode), _unmount(vnode, instance, parentSuspense, !0);
		}
		function pruneCache(filter) {
			cache.forEach((vnode, key) => {
				let name = getComponentName(isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type);
				name && !filter(name) && pruneCacheEntry(key);
			});
		}
		function pruneCacheEntry(key) {
			let cached = cache.get(key);
			cached && (!current || !isSameVNodeType(cached, current)) ? unmount(cached) : current && resetShapeFlag(current), cache.delete(key), keys.delete(key);
		}
		watch(() => [props.include, props.exclude], ([include, exclude]) => {
			include && pruneCache((name) => matches(include, name)), exclude && pruneCache((name) => !matches(exclude, name));
		}, {
			flush: "post",
			deep: !0
		});
		let pendingCacheKey = null, cacheSubtree = () => {
			pendingCacheKey != null && (isSuspense(instance.subTree.type) ? queuePostRenderEffect(() => {
				cache.set(pendingCacheKey, getInnerChild(instance.subTree));
			}, instance.subTree.suspense) : cache.set(pendingCacheKey, getInnerChild(instance.subTree)));
		};
		return onMounted(cacheSubtree), onUpdated(cacheSubtree), onBeforeUnmount(() => {
			cache.forEach((cached) => {
				let { subTree, suspense } = instance, vnode = getInnerChild(subTree);
				if (cached.type === vnode.type && cached.key === vnode.key) {
					resetShapeFlag(vnode);
					let da = vnode.component.da;
					da && queuePostRenderEffect(da, suspense);
					return;
				}
				unmount(cached);
			});
		}), () => {
			if (pendingCacheKey = null, !slots.default) return current = null;
			let children = slots.default(), rawVNode = children[0];
			if (children.length > 1) return current = null, children;
			if (!isVNode(rawVNode) || !(rawVNode.shapeFlag & 4) && !(rawVNode.shapeFlag & 128)) return current = null, rawVNode;
			let vnode = getInnerChild(rawVNode);
			if (vnode.type === Comment) return current = null, vnode;
			let comp = vnode.type, name = getComponentName(isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : comp), { include, exclude, max } = props;
			if (include && (!name || !matches(include, name)) || exclude && name && matches(exclude, name)) return vnode.shapeFlag &= -257, current = vnode, rawVNode;
			let key = vnode.key == null ? comp : vnode.key, cachedVNode = cache.get(key);
			return vnode.el && (vnode = cloneVNode(vnode), rawVNode.shapeFlag & 128 && (rawVNode.ssContent = vnode)), pendingCacheKey = key, cachedVNode ? (vnode.el = cachedVNode.el, vnode.component = cachedVNode.component, vnode.transition && setTransitionHooks(vnode, vnode.transition), vnode.shapeFlag |= 512, keys.delete(key), keys.add(key)) : (keys.add(key), max && keys.size > parseInt(max, 10) && pruneCacheEntry(keys.values().next().value)), vnode.shapeFlag |= 256, current = vnode, isSuspense(rawVNode.type) ? rawVNode : vnode;
		};
	}
};
function matches(pattern, name) {
	return isArray(pattern) ? pattern.some((p) => matches(p, name)) : isString(pattern) ? pattern.split(",").includes(name) : isRegExp(pattern) ? (pattern.lastIndex = 0, pattern.test(name)) : !1;
}
function onActivated(hook, target) {
	registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
	registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
	let wrappedHook = hook.__wdc ||= () => {
		let current = target;
		for (; current;) {
			if (current.isDeactivated) return;
			current = current.parent;
		}
		return hook();
	};
	if (injectHook(type, wrappedHook, target), target) {
		let current = target.parent;
		for (; current && current.parent;) isKeepAlive(current.parent.vnode) && injectToKeepAliveRoot(wrappedHook, type, target, current), current = current.parent;
	}
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
	let injected = injectHook(type, hook, keepAliveRoot, !0);
	onUnmounted(() => {
		remove(keepAliveRoot[type], injected);
	}, target);
}
function resetShapeFlag(vnode) {
	vnode.shapeFlag &= -257, vnode.shapeFlag &= -513;
}
function getInnerChild(vnode) {
	return vnode.shapeFlag & 128 ? vnode.ssContent : vnode;
}
function injectHook(type, hook, target = currentInstance, prepend = !1) {
	if (target) {
		let hooks = target[type] || (target[type] = []), wrappedHook = hook.__weh ||= (...args) => {
			pauseTracking();
			let reset = setCurrentInstance(target), res = callWithAsyncErrorHandling(hook, target, type, args);
			return reset(), resetTracking(), res;
		};
		return prepend ? hooks.unshift(wrappedHook) : hooks.push(wrappedHook), wrappedHook;
	}
}
var createHook = (lifecycle) => (hook, target = currentInstance) => {
	(!isInSSRComponentSetup || lifecycle === "sp") && injectHook(lifecycle, (...args) => hook(...args), target);
}, onBeforeMount = createHook("bm"), onMounted = createHook("m"), onBeforeUpdate = createHook("bu"), onUpdated = createHook("u"), onBeforeUnmount = createHook("bum"), onUnmounted = createHook("um"), onServerPrefetch = createHook("sp"), onRenderTriggered = createHook("rtg"), onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
	injectHook("ec", hook, target);
}
var COMPONENTS = "components", DIRECTIVES = "directives";
function resolveComponent(name, maybeSelfReference) {
	return resolveAsset(COMPONENTS, name, !0, maybeSelfReference) || name;
}
var NULL_DYNAMIC_COMPONENT = Symbol.for("v-ndc");
function resolveDynamicComponent(component) {
	return isString(component) ? resolveAsset(COMPONENTS, component, !1) || component : component || NULL_DYNAMIC_COMPONENT;
}
function resolveDirective(name) {
	return resolveAsset(DIRECTIVES, name);
}
function resolveAsset(type, name, warnMissing = !0, maybeSelfReference = !1) {
	let instance = currentRenderingInstance || currentInstance;
	if (instance) {
		let Component = instance.type;
		if (type === COMPONENTS) {
			let selfName = getComponentName(Component, !1);
			if (selfName && (selfName === name || selfName === camelize$1(name) || selfName === capitalize(camelize$1(name)))) return Component;
		}
		let res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
		return !res && maybeSelfReference ? Component : res;
	}
}
function resolve(registry, name) {
	return registry && (registry[name] || registry[camelize$1(name)] || registry[capitalize(camelize$1(name))]);
}
function renderList(source, renderItem, cache, index) {
	let ret, cached = cache && cache[index], sourceIsArray = isArray(source);
	if (sourceIsArray || isString(source)) {
		let sourceIsReactiveArray = sourceIsArray && isReactive(source), needsWrap = !1, isReadonlySource = !1;
		sourceIsReactiveArray && (needsWrap = !isShallow(source), isReadonlySource = isReadonly(source), source = shallowReadArray(source)), ret = Array(source.length);
		for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive$1(source[i])) : toReactive$1(source[i]) : source[i], i, void 0, cached && cached[i]);
	} else if (typeof source == "number") {
		ret = Array(source);
		for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
	} else if (isObject$2(source)) if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
	else {
		let keys = Object.keys(source);
		ret = Array(keys.length);
		for (let i = 0, l = keys.length; i < l; i++) {
			let key = keys[i];
			ret[i] = renderItem(source[key], key, i, cached && cached[i]);
		}
	}
	else ret = [];
	return cache && (cache[index] = ret), ret;
}
function createSlots(slots, dynamicSlots) {
	for (let i = 0; i < dynamicSlots.length; i++) {
		let slot = dynamicSlots[i];
		if (isArray(slot)) for (let j = 0; j < slot.length; j++) slots[slot[j].name] = slot[j].fn;
		else slot && (slots[slot.name] = slot.key ? (...args) => {
			let res = slot.fn(...args);
			return res && (res.key = slot.key), res;
		} : slot.fn);
	}
	return slots;
}
function renderSlot(slots, name, props = {}, fallback, noSlotted) {
	if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
		let hasProps = Object.keys(props).length > 0;
		return name !== "default" && (props.name = name), openBlock(), createBlock(Fragment$1, null, [createVNode("slot", props, fallback && fallback())], hasProps ? -2 : 64);
	}
	let slot = slots[name];
	slot && slot._c && (slot._d = !1), openBlock();
	let validSlotContent = slot && ensureValidVNode(slot(props)), slotKey = props.key || validSlotContent && validSlotContent.key, rendered = createBlock(Fragment$1, { key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + (!validSlotContent && fallback ? "_fb" : "") }, validSlotContent || (fallback ? fallback() : []), validSlotContent && slots._ === 1 ? 64 : -2);
	return !noSlotted && rendered.scopeId && (rendered.slotScopeIds = [rendered.scopeId + "-s"]), slot && slot._c && (slot._d = !0), rendered;
}
function ensureValidVNode(vnodes) {
	return vnodes.some((child) => isVNode(child) ? !(child.type === Comment || child.type === Fragment$1 && !ensureValidVNode(child.children)) : !0) ? vnodes : null;
}
function toHandlers(obj, preserveCaseIfNecessary) {
	let ret = {};
	for (let key in obj) ret[preserveCaseIfNecessary && /[A-Z]/.test(key) ? `on:${key}` : toHandlerKey(key)] = obj[key];
	return ret;
}
var getPublicInstance = (i) => i ? isStatefulComponent(i) ? getComponentPublicInstance(i) : getPublicInstance(i.parent) : null, publicPropertiesMap = extend(Object.create(null), {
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
	$options: (i) => i.type,
	$forceUpdate: (i) => i.f ||= () => {
		queueJob(i.update);
	},
	$nextTick: (i) => i.n ||= nextTick.bind(i.proxy),
	$watch: (i) => NOOP
}), hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn$1(state, key), PublicInstanceProxyHandlers = {
	get({ _: instance }, key) {
		if (key === "__v_skip") return !0;
		let { ctx, setupState, data, props, accessCache, type, appContext } = instance;
		if (key[0] !== "$") {
			let n = accessCache[key];
			if (n !== void 0) switch (n) {
				case 1: return setupState[key];
				case 2: return data[key];
				case 4: return ctx[key];
				case 3: return props[key];
			}
			else if (hasSetupBinding(setupState, key)) return accessCache[key] = 1, setupState[key];
			else if (hasOwn$1(props, key)) return accessCache[key] = 3, props[key];
			else if (ctx !== EMPTY_OBJ && hasOwn$1(ctx, key)) return accessCache[key] = 4, ctx[key];
			else accessCache[key] = 0;
		}
		let publicGetter = publicPropertiesMap[key], cssModule, globalProperties;
		if (publicGetter) return key === "$attrs" && track(instance.attrs, "get", ""), publicGetter(instance);
		if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
		if (ctx !== EMPTY_OBJ && hasOwn$1(ctx, key)) return accessCache[key] = 4, ctx[key];
		if (globalProperties = appContext.config.globalProperties, hasOwn$1(globalProperties, key)) return globalProperties[key];
	},
	set({ _: instance }, key, value) {
		let { data, setupState, ctx } = instance;
		return hasSetupBinding(setupState, key) ? (setupState[key] = value, !0) : hasOwn$1(instance.props, key) || key[0] === "$" && key.slice(1) in instance ? !1 : (ctx[key] = value, !0);
	},
	has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
		let cssModules;
		return !!(accessCache[key] || hasSetupBinding(setupState, key) || hasOwn$1(props, key) || hasOwn$1(ctx, key) || hasOwn$1(publicPropertiesMap, key) || hasOwn$1(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
	},
	defineProperty(target, key, descriptor) {
		return descriptor.get == null ? hasOwn$1(descriptor, "value") && this.set(target, key, descriptor.value, null) : target._.accessCache[key] = 0, Reflect.defineProperty(target, key, descriptor);
	}
}, RuntimeCompiledPublicInstanceProxyHandlers = extend({}, PublicInstanceProxyHandlers, {
	get(target, key) {
		if (key !== Symbol.unscopables) return PublicInstanceProxyHandlers.get(target, key, target);
	},
	has(_, key) {
		return key[0] !== "_" && !isGloballyAllowed(key);
	}
});
function defineProps() {
	return null;
}
function defineEmits() {
	return null;
}
function defineExpose(exposed) {}
function defineOptions(options) {}
function defineSlots() {
	return null;
}
function defineModel() {}
function withDefaults(props, defaults) {
	return null;
}
function useSlots() {
	return getContext("useSlots").slots;
}
function useAttrs() {
	return getContext("useAttrs").attrs;
}
function getContext(calledFunctionName) {
	let i = getCurrentInstance();
	return i.setupContext ||= createSetupContext(i);
}
function normalizePropsOrEmits(props) {
	return isArray(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
}
function mergeDefaults(raw, defaults) {
	let props = normalizePropsOrEmits(raw);
	for (let key in defaults) {
		if (key.startsWith("__skip")) continue;
		let opt = props[key];
		opt ? isArray(opt) || isFunction(opt) ? opt = props[key] = {
			type: opt,
			default: defaults[key]
		} : opt.default = defaults[key] : opt === null && (opt = props[key] = { default: defaults[key] }), opt && defaults[`__skip_${key}`] && (opt.skipFactory = !0);
	}
	return props;
}
function mergeModels(a, b) {
	return !a || !b ? a || b : isArray(a) && isArray(b) ? a.concat(b) : extend({}, normalizePropsOrEmits(a), normalizePropsOrEmits(b));
}
function createPropsRestProxy(props, excludedKeys) {
	let ret = {};
	for (let key in props) excludedKeys.includes(key) || Object.defineProperty(ret, key, {
		enumerable: !0,
		get: () => props[key]
	});
	return ret;
}
function withAsyncContext(getAwaitable) {
	let ctx = getCurrentInstance(), inSSRSetup = isInSSRComponentSetup, awaitable = getAwaitable();
	unsetCurrentInstance(), inSSRSetup && setInSSRSetupState(!1);
	let restore = () => {
		setCurrentInstance(ctx), inSSRSetup && setInSSRSetupState(!0);
	}, cleanup = () => {
		getCurrentInstance() !== ctx && ctx.scope.off(), unsetCurrentInstance(), inSSRSetup && setInSSRSetupState(!1);
	};
	return isPromise(awaitable) && (awaitable = awaitable.catch((e) => {
		throw restore(), Promise.resolve().then(() => Promise.resolve().then(cleanup)), e;
	})), [awaitable, () => {
		restore(), Promise.resolve().then(cleanup);
	}];
}
function createAppContext() {
	return {
		app: null,
		config: {
			isNativeTag: NO,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: Object.create(null),
		optionsCache: new WeakMap(),
		propsCache: new WeakMap(),
		emitsCache: new WeakMap()
	};
}
var uid$1 = 0;
function createAppAPI(render, hydrate) {
	return function(rootComponent, rootProps = null) {
		isFunction(rootComponent) || (rootComponent = extend({}, rootComponent)), rootProps != null && !isObject$2(rootProps) && (rootProps = null);
		let context = createAppContext(), installedPlugins = new WeakSet(), pluginCleanupFns = [], isMounted = !1, app = context.app = {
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
			set config(v) {},
			use(plugin, ...options) {
				return installedPlugins.has(plugin) || (plugin && isFunction(plugin.install) ? (installedPlugins.add(plugin), plugin.install(app, ...options)) : isFunction(plugin) && (installedPlugins.add(plugin), plugin(app, ...options))), app;
			},
			mixin(mixin) {
				return app;
			},
			component(name, component) {
				return component ? (context.components[name] = component, app) : context.components[name];
			},
			directive(name, directive) {
				return directive ? (context.directives[name] = directive, app) : context.directives[name];
			},
			mount(rootContainer, isHydrate, namespace) {
				if (!isMounted) {
					let vnode = app._ceVNode || createVNode(rootComponent, rootProps);
					return vnode.appContext = context, namespace === !0 ? namespace = "svg" : namespace === !1 && (namespace = void 0), isHydrate && hydrate ? hydrate(vnode, rootContainer) : render(vnode, rootContainer, namespace), isMounted = !0, app._container = rootContainer, rootContainer.__vue_app__ = app, getComponentPublicInstance(vnode.component);
				}
			},
			onUnmount(cleanupFn) {
				pluginCleanupFns.push(cleanupFn);
			},
			unmount() {
				isMounted && (callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16), render(null, app._container), delete app._container.__vue_app__);
			},
			provide(key, value) {
				return context.provides[key] = value, app;
			},
			runWithContext(fn) {
				let lastApp = currentApp;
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
var currentApp = null;
function useModel(props, name, options = EMPTY_OBJ) {
	let i = getCurrentInstance(), camelizedName = camelize$1(name), hyphenatedName = hyphenate$1(name), modifiers = getModelModifiers(props, camelizedName), res = customRef((track, trigger) => {
		let localValue, prevSetValue = EMPTY_OBJ, prevEmittedValue;
		return watchSyncEffect(() => {
			let propValue = props[camelizedName];
			hasChanged(localValue, propValue) && (localValue = propValue, trigger());
		}), {
			get() {
				return track(), options.get ? options.get(localValue) : localValue;
			},
			set(value) {
				let emittedValue = options.set ? options.set(value) : value;
				if (!hasChanged(emittedValue, localValue) && !(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))) return;
				let rawProps = i.vnode.props, hasVModel = !!(rawProps && (name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) && (`onUpdate:${name}` in rawProps || `onUpdate:${camelizedName}` in rawProps || `onUpdate:${hyphenatedName}` in rawProps));
				hasVModel || (localValue = value, trigger()), i.emit(`update:${name}`, emittedValue), hasChanged(value, prevSetValue) && (hasChanged(value, emittedValue) && !hasChanged(emittedValue, prevEmittedValue) || hasVModel && prevSetValue !== EMPTY_OBJ && !hasChanged(emittedValue, localValue)) && trigger(), prevSetValue = value, prevEmittedValue = emittedValue;
			}
		};
	});
	return res[Symbol.iterator] = () => {
		let i2 = 0;
		return { next() {
			return i2 < 2 ? {
				value: i2++ ? modifiers || EMPTY_OBJ : res,
				done: !1
			} : { done: !0 };
		} };
	}, res;
}
var getModelModifiers = (props, modelName) => modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize$1(modelName)}Modifiers`] || props[`${hyphenate$1(modelName)}Modifiers`];
function emit(instance, event, ...rawArgs) {
	if (instance.isUnmounted) return;
	let props = instance.vnode.props || EMPTY_OBJ, args = rawArgs, isModelListener = event.startsWith("update:"), modifiers = isModelListener && getModelModifiers(props, event.slice(7));
	modifiers && (modifiers.trim && (args = rawArgs.map((a) => isString(a) ? a.trim() : a)), modifiers.number && (args = rawArgs.map(looseToNumber)));
	let handlerName, handler = props[handlerName = toHandlerKey(event)] || props[handlerName = toHandlerKey(camelize$1(event))];
	!handler && isModelListener && (handler = props[handlerName = toHandlerKey(hyphenate$1(event))]), handler && callWithAsyncErrorHandling(handler, instance, 6, args);
	let onceHandler = props[handlerName + "Once"];
	if (onceHandler) {
		if (!instance.emitted) instance.emitted = {};
		else if (instance.emitted[handlerName]) return;
		instance.emitted[handlerName] = !0, callWithAsyncErrorHandling(onceHandler, instance, 6, args);
	}
}
function normalizeEmitsOptions(comp, appContext, asMixin = !1) {
	let cache = appContext.emitsCache, cached = cache.get(comp);
	if (cached !== void 0) return cached;
	let raw = comp.emits, normalized = {};
	return raw ? (isArray(raw) ? raw.forEach((key) => normalized[key] = null) : extend(normalized, raw), isObject$2(comp) && cache.set(comp, normalized), normalized) : (isObject$2(comp) && cache.set(comp, null), null);
}
function isEmitListener(options, key) {
	return !options || !isOn(key) ? !1 : (key = key.slice(2).replace(/Once$/, ""), hasOwn$1(options, key[0].toLowerCase() + key.slice(1)) || hasOwn$1(options, hyphenate$1(key)) || hasOwn$1(options, key));
}
function renderComponentRoot(instance) {
	let { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance, prev = setCurrentRenderingInstance(instance), result, fallthroughAttrs;
	try {
		if (vnode.shapeFlag & 4) {
			let proxyToUse = withProxy || proxy, thisProxy = proxyToUse;
			result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx)), fallthroughAttrs = attrs;
		} else {
			let render2 = Component;
			result = normalizeVNode(render2.length > 1 ? render2(props, {
				attrs,
				slots,
				emit
			}) : render2(props, null)), fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
		}
	} catch (err) {
		blockStack.length = 0, handleError(err, instance, 1), result = createVNode(Comment);
	}
	let root = result;
	if (fallthroughAttrs && inheritAttrs !== !1) {
		let keys = Object.keys(fallthroughAttrs), { shapeFlag } = root;
		keys.length && shapeFlag & 7 && (propsOptions && keys.some(isModelListener) && (fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions)), root = cloneVNode(root, fallthroughAttrs, !1, !0));
	}
	return vnode.dirs && (root = cloneVNode(root, null, !1, !0), root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs), vnode.transition && setTransitionHooks(root, vnode.transition), result = root, setCurrentRenderingInstance(prev), result;
}
function filterSingleRoot(children, recurse = !0) {
	let singleRoot;
	for (let i = 0; i < children.length; i++) {
		let child = children[i];
		if (isVNode(child)) {
			if (child.type !== Comment || child.children === "v-if") {
				if (singleRoot) return;
				singleRoot = child;
			}
		} else return;
	}
	return singleRoot;
}
var getFunctionalFallthrough = (attrs) => {
	let res;
	for (let key in attrs) (key === "class" || key === "style" || isOn(key)) && ((res ||= {})[key] = attrs[key]);
	return res;
}, filterModelListeners = (attrs, props) => {
	let res = {};
	for (let key in attrs) (!isModelListener(key) || !(key.slice(9) in props)) && (res[key] = attrs[key]);
	return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
	let { props: prevProps, children: prevChildren, component } = prevVNode, { props: nextProps, children: nextChildren, patchFlag } = nextVNode, emits = component.emitsOptions;
	if (nextVNode.dirs || nextVNode.transition) return !0;
	if (optimized && patchFlag >= 0) {
		if (patchFlag & 1024) return !0;
		if (patchFlag & 16) return prevProps ? hasPropsChanged(prevProps, nextProps, emits) : !!nextProps;
		if (patchFlag & 8) {
			let dynamicProps = nextVNode.dynamicProps;
			for (let i = 0; i < dynamicProps.length; i++) {
				let key = dynamicProps[i];
				if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return !0;
			}
		}
	} else return (prevChildren || nextChildren) && (!nextChildren || !nextChildren.$stable) ? !0 : prevProps === nextProps ? !1 : prevProps ? nextProps ? hasPropsChanged(prevProps, nextProps, emits) : !0 : !!nextProps;
	return !1;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
	let nextKeys = Object.keys(nextProps);
	if (nextKeys.length !== Object.keys(prevProps).length) return !0;
	for (let i = 0; i < nextKeys.length; i++) {
		let key = nextKeys[i];
		if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return !0;
	}
	return !1;
}
function hasPropValueChanged(nextProps, prevProps, key) {
	let nextProp = nextProps[key], prevProp = prevProps[key];
	return key === "style" && isObject$2(nextProp) && isObject$2(prevProp) ? !looseEqual(nextProp, prevProp) : nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
	for (; parent;) {
		let root = parent.subTree;
		if (root.suspense && root.suspense.activeBranch === vnode && (root.suspense.vnode.el = root.el = el, vnode = root), root === vnode) (vnode = parent.vnode).el = el, parent = parent.parent;
		else break;
	}
	suspense && suspense.activeBranch === vnode && (suspense.vnode.el = el);
}
var internalObjectProto = {}, createInternalObject = () => Object.create(internalObjectProto), isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = !1) {
	let props = {}, attrs = createInternalObject();
	instance.propsDefaults = Object.create(null), setFullProps(instance, rawProps, props, attrs);
	for (let key in instance.propsOptions[0]) key in props || (props[key] = void 0);
	isStateful ? instance.props = isSSR ? props : shallowReactive(props) : instance.type.props ? instance.props = props : instance.props = attrs, instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
	let { props, attrs, vnode: { patchFlag } } = instance, rawCurrentProps = toRaw(props), [options] = instance.propsOptions, hasAttrsChanged = !1;
	if ((optimized || patchFlag > 0) && !(patchFlag & 16)) {
		if (patchFlag & 8) {
			let propsToUpdate = instance.vnode.dynamicProps;
			for (let i = 0; i < propsToUpdate.length; i++) {
				let key = propsToUpdate[i];
				if (isEmitListener(instance.emitsOptions, key)) continue;
				let value = rawProps[key];
				if (options) if (hasOwn$1(attrs, key)) value !== attrs[key] && (attrs[key] = value, hasAttrsChanged = !0);
				else {
					let camelizedKey = camelize$1(key);
					props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, !1);
				}
				else value !== attrs[key] && (attrs[key] = value, hasAttrsChanged = !0);
			}
		}
	} else {
		setFullProps(instance, rawProps, props, attrs) && (hasAttrsChanged = !0);
		let kebabKey;
		for (let key in rawCurrentProps) (!rawProps || !hasOwn$1(rawProps, key) && ((kebabKey = hyphenate$1(key)) === key || !hasOwn$1(rawProps, kebabKey))) && (options ? rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0) && (props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, !0)) : delete props[key]);
		if (attrs !== rawCurrentProps) for (let key in attrs) (!rawProps || !hasOwn$1(rawProps, key)) && (delete attrs[key], hasAttrsChanged = !0);
	}
	hasAttrsChanged && trigger(instance.attrs, "set", "");
}
function setFullProps(instance, rawProps, props, attrs) {
	let [options, needCastKeys] = instance.propsOptions, hasAttrsChanged = !1, rawCastValues;
	if (rawProps) for (let key in rawProps) {
		if (isReservedProp(key)) continue;
		let value = rawProps[key], camelKey;
		options && hasOwn$1(options, camelKey = camelize$1(key)) ? !needCastKeys || !needCastKeys.includes(camelKey) ? props[camelKey] = value : (rawCastValues ||= {})[camelKey] = value : isEmitListener(instance.emitsOptions, key) || (!(key in attrs) || value !== attrs[key]) && (attrs[key] = value, hasAttrsChanged = !0);
	}
	if (needCastKeys) {
		let rawCurrentProps = toRaw(props), castValues = rawCastValues || EMPTY_OBJ;
		for (let i = 0; i < needCastKeys.length; i++) {
			let key = needCastKeys[i];
			props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn$1(castValues, key));
		}
	}
	return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
	let opt = options[key];
	if (opt != null) {
		let hasDefault = hasOwn$1(opt, "default");
		if (hasDefault && value === void 0) {
			let defaultValue = opt.default;
			if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
				let { propsDefaults } = instance;
				if (key in propsDefaults) value = propsDefaults[key];
				else {
					let reset = setCurrentInstance(instance);
					value = propsDefaults[key] = defaultValue.call(null, props), reset();
				}
			} else value = defaultValue;
			instance.ce && instance.ce._setProp(key, value);
		}
		opt[0] && (isAbsent && !hasDefault ? value = !1 : opt[1] && (value === "" || value === hyphenate$1(key)) && (value = !0));
	}
	return value;
}
function normalizePropsOptions(comp, appContext, asMixin = !1) {
	let cache = appContext.propsCache, cached = cache.get(comp);
	if (cached) return cached;
	let raw = comp.props, normalized = {}, needCastKeys = [];
	if (!raw) return isObject$2(comp) && cache.set(comp, EMPTY_ARR), EMPTY_ARR;
	if (isArray(raw)) for (let i = 0; i < raw.length; i++) {
		let normalizedKey = camelize$1(raw[i]);
		validatePropName(normalizedKey) && (normalized[normalizedKey] = EMPTY_OBJ);
	}
	else if (raw) for (let key in raw) {
		let normalizedKey = camelize$1(key);
		if (validatePropName(normalizedKey)) {
			let opt = raw[key], prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt), propType = prop.type, shouldCast = !1, shouldCastTrue = !0;
			if (isArray(propType)) for (let index = 0; index < propType.length; ++index) {
				let type = propType[index], typeName = isFunction(type) && type.name;
				if (typeName === "Boolean") {
					shouldCast = !0;
					break;
				} else typeName === "String" && (shouldCastTrue = !1);
			}
			else shouldCast = isFunction(propType) && propType.name === "Boolean";
			prop[0] = shouldCast, prop[1] = shouldCastTrue, (shouldCast || hasOwn$1(prop, "default")) && needCastKeys.push(normalizedKey);
		}
	}
	let res = [normalized, needCastKeys];
	return isObject$2(comp) && cache.set(comp, res), res;
}
function validatePropName(key) {
	return key[0] !== "$" && !isReservedProp(key);
}
var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable", normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)], normalizeSlot = (key, rawSlot, ctx) => {
	if (rawSlot._n) return rawSlot;
	let normalized = withCtx((...args) => normalizeSlotValue(rawSlot(...args)), ctx);
	return normalized._c = !1, normalized;
}, normalizeObjectSlots = (rawSlots, slots, instance) => {
	let ctx = rawSlots._ctx;
	for (let key in rawSlots) {
		if (isInternalKey(key)) continue;
		let value = rawSlots[key];
		if (isFunction(value)) slots[key] = normalizeSlot(key, value, ctx);
		else if (value != null) {
			let normalized = normalizeSlotValue(value);
			slots[key] = () => normalized;
		}
	}
}, normalizeVNodeSlots = (instance, children) => {
	let normalized = normalizeSlotValue(children);
	instance.slots.default = () => normalized;
}, assignSlots = (slots, children, optimized) => {
	for (let key in children) (optimized || !isInternalKey(key)) && (slots[key] = children[key]);
}, initSlots = (instance, children, optimized) => {
	let slots = instance.slots = createInternalObject();
	if (instance.vnode.shapeFlag & 32) {
		let type = children._;
		type ? (assignSlots(slots, children, optimized), optimized && def(slots, "_", type, !0)) : normalizeObjectSlots(children, slots);
	} else children && normalizeVNodeSlots(instance, children);
}, updateSlots = (instance, children, optimized) => {
	let { vnode, slots } = instance, needDeletionCheck = !0, deletionComparisonTarget = EMPTY_OBJ;
	if (vnode.shapeFlag & 32) {
		let type = children._;
		type ? optimized && type === 1 ? needDeletionCheck = !1 : assignSlots(slots, children, optimized) : (needDeletionCheck = !children.$stable, normalizeObjectSlots(children, slots)), deletionComparisonTarget = children;
	} else children && (normalizeVNodeSlots(instance, children), deletionComparisonTarget = { default: 1 });
	if (needDeletionCheck) for (let key in slots) !isInternalKey(key) && deletionComparisonTarget[key] == null && delete slots[key];
}, queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
	return baseCreateRenderer(options);
}
function createHydrationRenderer(options) {
	return baseCreateRenderer(options, createHydrationFunctions);
}
function baseCreateRenderer(options, createHydrationFns) {
	let target = getGlobalThis();
	target.__VUE__ = !0;
	let { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options, patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
		if (n1 === n2) return;
		n1 && !isSameVNodeType(n1, n2) && (anchor = getNextHostNode(n1), unmount(n1, parentComponent, parentSuspense, !0), n1 = null), n2.patchFlag === -2 && (optimized = !1, n2.dynamicChildren = null);
		let { type, ref, shapeFlag } = n2;
		switch (type) {
			case Text:
				processText(n1, n2, container, anchor);
				break;
			case Comment:
				processCommentNode(n1, n2, container, anchor);
				break;
			case Static:
				n1 ?? mountStaticNode(n2, container, anchor, namespace);
				break;
			case Fragment$1:
				processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				break;
			default: shapeFlag & 1 ? processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) : shapeFlag & 6 ? processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) : (shapeFlag & 64 || shapeFlag & 128) && type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
		}
		ref != null && parentComponent ? setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2) : ref == null && n1 && n1.ref != null && setRef(n1.ref, null, parentSuspense, n1, !0);
	}, processText = (n1, n2, container, anchor) => {
		if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
		else {
			let el = n2.el = n1.el;
			n2.children !== n1.children && hostSetText(el, n2.children);
		}
	}, processCommentNode = (n1, n2, container, anchor) => {
		n1 == null ? hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor) : n2.el = n1.el;
	}, mountStaticNode = (n2, container, anchor, namespace) => {
		[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
	}, moveStaticNode = ({ el, anchor }, container, nextSibling) => {
		let next;
		for (; el && el !== anchor;) next = hostNextSibling(el), hostInsert(el, container, nextSibling), el = next;
		hostInsert(anchor, container, nextSibling);
	}, removeStaticNode = ({ el, anchor }) => {
		let next;
		for (; el && el !== anchor;) next = hostNextSibling(el), hostRemove(el), el = next;
		hostRemove(anchor);
	}, processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		if (n2.type === "svg" ? namespace = "svg" : n2.type === "math" && (namespace = "mathml"), n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		else {
			let customElement = n1.el && n1.el._isVueCE ? n1.el : null;
			try {
				customElement && customElement._beginPatch(), patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} finally {
				customElement && customElement._endPatch();
			}
		}
	}, mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let el, vnodeHook, { props, shapeFlag, transition, dirs } = vnode;
		if (el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props), shapeFlag & 8 ? hostSetElementText(el, vnode.children) : shapeFlag & 16 && mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized), dirs && invokeDirectiveHook(vnode, null, parentComponent, "created"), setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent), props) {
			for (let key in props) key !== "value" && !isReservedProp(key) && hostPatchProp(el, key, null, props[key], namespace, parentComponent);
			"value" in props && hostPatchProp(el, "value", null, props.value, namespace), (vnodeHook = props.onVnodeBeforeMount) && invokeVNodeHook(vnodeHook, parentComponent, vnode);
		}
		dirs && invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
		let needCallTransitionHooks = needTransition(parentSuspense, transition);
		needCallTransitionHooks && transition.beforeEnter(el), hostInsert(el, container, anchor), ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) && queuePostRenderEffect(() => {
			try {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode), needCallTransitionHooks && transition.enter(el), dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
			} finally {}
		}, parentSuspense);
	}, setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
		if (scopeId && hostSetScopeId(el, scopeId), slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
		if (parentComponent) {
			let subTree = parentComponent.subTree;
			if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
				let parentVNode = parentComponent.vnode;
				setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
			}
		}
	}, mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
		for (let i = start; i < children.length; i++) patch(null, children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
	}, patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let el = n2.el = n1.el, { patchFlag, dynamicChildren, dirs } = n2;
		patchFlag |= n1.patchFlag & 16;
		let oldProps = n1.props || EMPTY_OBJ, newProps = n2.props || EMPTY_OBJ, vnodeHook;
		if (parentComponent && toggleRecurse(parentComponent, !1), (vnodeHook = newProps.onVnodeBeforeUpdate) && invokeVNodeHook(vnodeHook, parentComponent, n2, n1), dirs && invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate"), parentComponent && toggleRecurse(parentComponent, !0), (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) && hostSetElementText(el, ""), dynamicChildren ? patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds) : optimized || patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, !1), patchFlag > 0) {
			if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
			else if (patchFlag & 2 && oldProps.class !== newProps.class && hostPatchProp(el, "class", null, newProps.class, namespace), patchFlag & 4 && hostPatchProp(el, "style", oldProps.style, newProps.style, namespace), patchFlag & 8) {
				let propsToUpdate = n2.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					let key = propsToUpdate[i], prev = oldProps[key], next = newProps[key];
					(next !== prev || key === "value") && hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
			}
			patchFlag & 1 && n1.children !== n2.children && hostSetElementText(el, n2.children);
		} else !optimized && dynamicChildren == null && patchProps(el, oldProps, newProps, parentComponent, namespace);
		((vnodeHook = newProps.onVnodeUpdated) || dirs) && queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1), dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
		}, parentSuspense);
	}, patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
		for (let i = 0; i < newChildren.length; i++) {
			let oldVNode = oldChildren[i], newVNode = newChildren[i];
			patch(oldVNode, newVNode, oldVNode.el && (oldVNode.type === Fragment$1 || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldVNode.el) : fallbackContainer, null, parentComponent, parentSuspense, namespace, slotScopeIds, !0);
		}
	}, patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
		if (oldProps !== newProps) {
			if (oldProps !== EMPTY_OBJ) for (let key in oldProps) !isReservedProp(key) && !(key in newProps) && hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
			for (let key in newProps) {
				if (isReservedProp(key)) continue;
				let next = newProps[key], prev = oldProps[key];
				next !== prev && key !== "value" && hostPatchProp(el, key, prev, next, namespace, parentComponent);
			}
			"value" in newProps && hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
		}
	}, processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText(""), fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText(""), { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
		fragmentSlotScopeIds && (slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds), n1 == null ? (hostInsert(fragmentStartAnchor, container, anchor), hostInsert(fragmentEndAnchor, container, anchor), mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized)) : patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length ? (patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds), (n2.key != null || parentComponent && n2 === parentComponent.subTree) && traverseStaticChildren(n1, n2, !0)) : patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
	}, processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		n2.slotScopeIds = slotScopeIds, n1 == null ? n2.shapeFlag & 512 ? parentComponent.ctx.activate(n2, container, anchor, namespace, optimized) : mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized) : updateComponent(n1, n2, optimized);
	}, mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
		let instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
		if (isKeepAlive(initialVNode) && (instance.ctx.renderer = internals), setupComponent(instance, !1, optimized), instance.asyncDep) {
			if (parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized), !initialVNode.el) {
				let placeholder = instance.subTree = createVNode(Comment);
				processCommentNode(null, placeholder, container, anchor), initialVNode.placeholder = placeholder.el;
			}
		} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
	}, updateComponent = (n1, n2, optimized) => {
		let instance = n2.component = n1.component;
		if (shouldUpdateComponent(n1, n2, optimized)) if (instance.asyncDep && !instance.asyncResolved) {
			updateComponentPreRender(instance, n2, optimized);
			return;
		} else instance.next = n2, instance.update();
		else n2.el = n1.el, instance.vnode = n2;
	}, setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
		let componentUpdateFn = () => {
			if (instance.isMounted) {
				let { next, bu, u, parent, vnode } = instance;
				{
					let nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
					if (nonHydratedAsyncRoot) {
						next && (next.el = vnode.el, updateComponentPreRender(instance, next, optimized)), nonHydratedAsyncRoot.asyncDep.then(() => {
							queuePostRenderEffect(() => {
								instance.isUnmounted || update();
							}, parentSuspense);
						});
						return;
					}
				}
				let originNext = next, vnodeHook;
				toggleRecurse(instance, !1), next ? (next.el = vnode.el, updateComponentPreRender(instance, next, optimized)) : next = vnode, bu && invokeArrayFns(bu), (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) && invokeVNodeHook(vnodeHook, parent, next, vnode), toggleRecurse(instance, !0);
				let nextTree = renderComponentRoot(instance), prevTree = instance.subTree;
				instance.subTree = nextTree, patch(prevTree, nextTree, hostParentNode(prevTree.el), getNextHostNode(prevTree), instance, parentSuspense, namespace), next.el = nextTree.el, originNext === null && updateHOCHostEl(instance, nextTree.el), u && queuePostRenderEffect(u, parentSuspense), (vnodeHook = next.props && next.props.onVnodeUpdated) && queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
			} else {
				let vnodeHook, { el, props } = initialVNode, { bm, m, parent, root, type } = instance, isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
				if (toggleRecurse(instance, !1), bm && invokeArrayFns(bm), !isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount) && invokeVNodeHook(vnodeHook, parent, initialVNode), toggleRecurse(instance, !0), el && hydrateNode) {
					let hydrateSubTree = () => {
						instance.subTree = renderComponentRoot(instance), hydrateNode(el, instance.subTree, instance, parentSuspense, null);
					};
					isAsyncWrapperVNode && type.__asyncHydrate ? type.__asyncHydrate(el, instance, hydrateSubTree) : hydrateSubTree();
				} else {
					root.ce && root.ce._hasShadowRoot() && root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
					let subTree = instance.subTree = renderComponentRoot(instance);
					patch(null, subTree, container, anchor, instance, parentSuspense, namespace), initialVNode.el = subTree.el;
				}
				if (m && queuePostRenderEffect(m, parentSuspense), !isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
					let scopedInitialVNode = initialVNode;
					queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
				}
				(initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) && instance.a && queuePostRenderEffect(instance.a, parentSuspense), instance.isMounted = !0, initialVNode = container = anchor = null;
			}
		};
		instance.scope.on();
		let effect = instance.effect = new ReactiveEffect(componentUpdateFn);
		instance.scope.off();
		let update = instance.update = effect.run.bind(effect), job = instance.job = effect.runIfDirty.bind(effect);
		job.i = instance, job.id = instance.uid, effect.scheduler = () => queueJob(job), toggleRecurse(instance, !0), update();
	}, updateComponentPreRender = (instance, nextVNode, optimized) => {
		nextVNode.component = instance;
		let prevProps = instance.vnode.props;
		instance.vnode = nextVNode, instance.next = null, updateProps(instance, nextVNode.props, prevProps, optimized), updateSlots(instance, nextVNode.children, optimized), pauseTracking(), flushPreFlushCbs(instance), resetTracking();
	}, patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = !1) => {
		let c1 = n1 && n1.children, prevShapeFlag = n1 ? n1.shapeFlag : 0, c2 = n2.children, { patchFlag, shapeFlag } = n2;
		if (patchFlag > 0) {
			if (patchFlag & 128) {
				patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				return;
			} else if (patchFlag & 256) {
				patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				return;
			}
		}
		shapeFlag & 8 ? (prevShapeFlag & 16 && unmountChildren(c1, parentComponent, parentSuspense), c2 !== c1 && hostSetElementText(container, c2)) : prevShapeFlag & 16 ? shapeFlag & 16 ? patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) : unmountChildren(c1, parentComponent, parentSuspense, !0) : (prevShapeFlag & 8 && hostSetElementText(container, ""), shapeFlag & 16 && mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized));
	}, patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		c1 ||= EMPTY_ARR, c2 ||= EMPTY_ARR;
		let oldLength = c1.length, newLength = c2.length, commonLength = Math.min(oldLength, newLength), i;
		for (i = 0; i < commonLength; i++) {
			let nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
			patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		}
		oldLength > newLength ? unmountChildren(c1, parentComponent, parentSuspense, !0, !1, commonLength) : mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
	}, patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
		let i = 0, l2 = c2.length, e1 = c1.length - 1, e2 = l2 - 1;
		for (; i <= e1 && i <= e2;) {
			let n1 = c1[i], n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
			if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else break;
			i++;
		}
		for (; i <= e1 && i <= e2;) {
			let n1 = c1[e1], n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
			if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else break;
			e1--, e2--;
		}
		if (i > e1) {
			if (i <= e2) {
				let nextPos = e2 + 1, anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
				for (; i <= e2;) patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized), i++;
			}
		} else if (i > e2) for (; i <= e1;) unmount(c1[i], parentComponent, parentSuspense, !0), i++;
		else {
			let s1 = i, s2 = i, keyToNewIndexMap = new Map();
			for (i = s2; i <= e2; i++) {
				let nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				nextChild.key != null && keyToNewIndexMap.set(nextChild.key, i);
			}
			let j, patched = 0, toBePatched = e2 - s2 + 1, moved = !1, maxNewIndexSoFar = 0, newIndexToOldIndexMap = Array(toBePatched);
			for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
			for (i = s1; i <= e1; i++) {
				let prevChild = c1[i];
				if (patched >= toBePatched) {
					unmount(prevChild, parentComponent, parentSuspense, !0);
					continue;
				}
				let newIndex;
				if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
				else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
					newIndex = j;
					break;
				}
				newIndex === void 0 ? unmount(prevChild, parentComponent, parentSuspense, !0) : (newIndexToOldIndexMap[newIndex - s2] = i + 1, newIndex >= maxNewIndexSoFar ? maxNewIndexSoFar = newIndex : moved = !0, patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized), patched++);
			}
			let increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
			for (j = increasingNewIndexSequence.length - 1, i = toBePatched - 1; i >= 0; i--) {
				let nextIndex = s2 + i, nextChild = c2[nextIndex], anchorVNode = c2[nextIndex + 1], anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
				newIndexToOldIndexMap[i] === 0 ? patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) : moved && (j < 0 || i !== increasingNewIndexSequence[j] ? move(nextChild, container, anchor, 2) : j--);
			}
		}
	}, move = (vnode, container, anchor, moveType, parentSuspense = null) => {
		let { el, type, transition, children, shapeFlag } = vnode;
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
		if (type === Fragment$1) {
			hostInsert(el, container, anchor);
			for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
			hostInsert(vnode.anchor, container, anchor);
			return;
		}
		if (type === Static) {
			moveStaticNode(vnode, container, anchor);
			return;
		}
		if (moveType !== 2 && shapeFlag & 1 && transition) if (moveType === 0) transition.persisted && !el[leaveCbKey] ? hostInsert(el, container, anchor) : (transition.beforeEnter(el), hostInsert(el, container, anchor), queuePostRenderEffect(() => transition.enter(el), parentSuspense));
		else {
			let { leave, delayLeave, afterLeave } = transition, remove2 = () => {
				vnode.ctx.isUnmounted ? hostRemove(el) : hostInsert(el, container, anchor);
			}, performLeave = () => {
				let wasLeaving = el._isLeaving || !!el[leaveCbKey];
				el._isLeaving && el[leaveCbKey](!0), transition.persisted && !wasLeaving ? remove2() : leave(el, () => {
					remove2(), afterLeave && afterLeave();
				});
			};
			delayLeave ? delayLeave(el, remove2, performLeave) : performLeave();
		}
		else hostInsert(el, container, anchor);
	}, unmount = (vnode, parentComponent, parentSuspense, doRemove = !1, optimized = !1) => {
		let { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
		if (patchFlag === -2 && (optimized = !1), ref != null && (pauseTracking(), setRef(ref, null, parentSuspense, vnode, !0), resetTracking()), cacheIndex != null && (parentComponent.renderCache[cacheIndex] = void 0), shapeFlag & 256) {
			parentComponent.ctx.deactivate(vnode);
			return;
		}
		let shouldInvokeDirs = shapeFlag & 1 && dirs, shouldInvokeVnodeHook = !isAsyncWrapper(vnode), vnodeHook;
		if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount) && invokeVNodeHook(vnodeHook, parentComponent, vnode), shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
		else {
			if (shapeFlag & 128) {
				vnode.suspense.unmount(parentSuspense, doRemove);
				return;
			}
			shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount"), shapeFlag & 64 ? vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove) : dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment$1 || patchFlag > 0 && patchFlag & 64) ? unmountChildren(dynamicChildren, parentComponent, parentSuspense, !1, !0) : (type === Fragment$1 && patchFlag & 384 || !optimized && shapeFlag & 16) && unmountChildren(children, parentComponent, parentSuspense), doRemove && remove(vnode);
		}
		let shouldInvalidateMemo = memo != null && cacheIndex == null;
		(shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) && queuePostRenderEffect(() => {
			vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode), shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted"), shouldInvalidateMemo && (vnode.el = null);
		}, parentSuspense);
	}, remove = (vnode) => {
		let { type, el, anchor, transition } = vnode;
		if (type === Fragment$1) {
			removeFragment(el, anchor);
			return;
		}
		if (type === Static) {
			removeStaticNode(vnode);
			return;
		}
		let performRemove = () => {
			hostRemove(el), transition && !transition.persisted && transition.afterLeave && transition.afterLeave();
		};
		if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
			let { leave, delayLeave } = transition, performLeave = () => leave(el, performRemove);
			delayLeave ? delayLeave(vnode.el, performRemove, performLeave) : performLeave();
		} else performRemove();
	}, removeFragment = (cur, end) => {
		let next;
		for (; cur !== end;) next = hostNextSibling(cur), hostRemove(cur), cur = next;
		hostRemove(end);
	}, unmountComponent = (instance, parentSuspense, doRemove) => {
		let { bum, scope, job, subTree, um, m, a } = instance;
		invalidateMount(m), invalidateMount(a), bum && invokeArrayFns(bum), scope.stop(), job && (job.flags |= 8, unmount(subTree, instance, parentSuspense, doRemove)), um && queuePostRenderEffect(um, parentSuspense), queuePostRenderEffect(() => {
			instance.isUnmounted = !0;
		}, parentSuspense);
	}, unmountChildren = (children, parentComponent, parentSuspense, doRemove = !1, optimized = !1, start = 0) => {
		for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
	}, getNextHostNode = (vnode) => {
		if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
		if (vnode.shapeFlag & 128) return vnode.suspense.next();
		let el = hostNextSibling(vnode.anchor || vnode.el), teleportEnd = el && el[TeleportEndKey];
		return teleportEnd ? hostNextSibling(teleportEnd) : el;
	}, isFlushing = !1, render = (vnode, container, namespace) => {
		let instance;
		vnode == null ? container._vnode && (unmount(container._vnode, null, null, !0), instance = container._vnode.component) : patch(container._vnode || null, vnode, container, null, null, null, namespace), container._vnode = vnode, isFlushing ||= (isFlushing = !0, flushPreFlushCbs(instance), flushPostFlushCbs(), !1);
	}, internals = {
		p: patch,
		um: unmount,
		m: move,
		r: remove,
		mt: mountComponent,
		mc: mountChildren,
		pc: patchChildren,
		pbc: patchBlockChildren,
		n: getNextHostNode,
		o: options
	}, hydrate, hydrateNode;
	return createHydrationFns && ([hydrate, hydrateNode] = createHydrationFns(internals)), {
		render,
		hydrate,
		createApp: createAppAPI(render, hydrate)
	};
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
	return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect, job }, allowed) {
	allowed ? (effect.flags |= 32, job.flags |= 4) : (effect.flags &= -33, job.flags &= -5);
}
function needTransition(parentSuspense, transition) {
	return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = !1) {
	let ch1 = n1.children, ch2 = n2.children;
	if (isArray(ch1) && isArray(ch2)) for (let i = 0; i < ch1.length; i++) {
		let c1 = ch1[i], c2 = ch2[i];
		c2.shapeFlag & 1 && !c2.dynamicChildren && ((c2.patchFlag <= 0 || c2.patchFlag === 32) && (c2 = ch2[i] = cloneIfMounted(ch2[i]), c2.el = c1.el), !shallow && c2.patchFlag !== -2 && traverseStaticChildren(c1, c2)), c2.type === Text && (c2.patchFlag === -1 && (c2 = ch2[i] = cloneIfMounted(c2)), c2.el = c1.el), c2.type === Comment && !c2.el && (c2.el = c1.el);
	}
}
function getSequence(arr) {
	let p = arr.slice(), result = [0], i, j, u, v, c, len = arr.length;
	for (i = 0; i < len; i++) {
		let arrI = arr[i];
		if (arrI !== 0) {
			if (j = result[result.length - 1], arr[j] < arrI) {
				p[i] = j, result.push(i);
				continue;
			}
			for (u = 0, v = result.length - 1; u < v;) c = u + v >> 1, arr[result[c]] < arrI ? u = c + 1 : v = c;
			arrI < arr[result[u]] && (u > 0 && (p[i] = result[u - 1]), result[u] = i);
		}
	}
	for (u = result.length, v = result[u - 1]; u-- > 0;) result[u] = v, v = p[v];
	return result;
}
function locateNonHydratedAsyncRoot(instance) {
	let subComponent = instance.subTree.component;
	if (subComponent) return subComponent.asyncDep && !subComponent.asyncResolved ? subComponent : locateNonHydratedAsyncRoot(subComponent);
}
function invalidateMount(hooks) {
	if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
	if (anchorVnode.placeholder) return anchorVnode.placeholder;
	let instance = anchorVnode.component;
	return instance ? resolveAsyncComponentPlaceholder(instance.subTree) : null;
}
var isSuspense = (type) => type.__isSuspense, suspenseId = 0, Suspense = {
	name: "Suspense",
	__isSuspense: !0,
	process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals) {
		if (n1 == null) mountSuspense(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals);
		else {
			if (parentSuspense && parentSuspense.deps > 0 && !n1.suspense.isInFallback) {
				n2.suspense = n1.suspense, n2.suspense.vnode = n2, n2.el = n1.el;
				return;
			}
			patchSuspense(n1, n2, container, anchor, parentComponent, namespace, slotScopeIds, optimized, rendererInternals);
		}
	},
	hydrate: hydrateSuspense,
	normalize: normalizeSuspenseChildren
};
function triggerEvent(vnode, name) {
	let eventListener = vnode.props && vnode.props[name];
	isFunction(eventListener) && eventListener();
}
function mountSuspense(vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals) {
	let { p: patch, o: { createElement } } = rendererInternals, hiddenContainer = createElement("div"), suspense = vnode.suspense = createSuspenseBoundary(vnode, parentSuspense, parentComponent, container, hiddenContainer, anchor, namespace, slotScopeIds, optimized, rendererInternals);
	patch(null, suspense.pendingBranch = vnode.ssContent, hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds), suspense.deps > 0 ? (triggerEvent(vnode, "onPending"), triggerEvent(vnode, "onFallback"), patch(null, vnode.ssFallback, container, anchor, parentComponent, null, namespace, slotScopeIds), setActiveBranch(suspense, vnode.ssFallback)) : suspense.resolve(!1, !0);
}
function patchSuspense(n1, n2, container, anchor, parentComponent, namespace, slotScopeIds, optimized, { p: patch, um: unmount, o: { createElement } }) {
	let suspense = n2.suspense = n1.suspense;
	suspense.vnode = n2, n2.el = n1.el;
	let newBranch = n2.ssContent, newFallback = n2.ssFallback, { activeBranch, pendingBranch, isInFallback, isHydrating } = suspense;
	if (pendingBranch) suspense.pendingBranch = newBranch, isSameVNodeType(pendingBranch, newBranch) ? (patch(pendingBranch, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized), suspense.deps <= 0 ? suspense.resolve() : isInFallback && (isHydrating || (patch(activeBranch, newFallback, container, anchor, parentComponent, null, namespace, slotScopeIds, optimized), setActiveBranch(suspense, newFallback)))) : (suspense.pendingId = suspenseId++, isHydrating ? (suspense.isHydrating = !1, suspense.activeBranch = pendingBranch) : unmount(pendingBranch, parentComponent, suspense), suspense.deps = 0, suspense.effects.length = 0, suspense.hiddenContainer = createElement("div"), isInFallback ? (patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized), suspense.deps <= 0 ? suspense.resolve() : (patch(activeBranch, newFallback, container, anchor, parentComponent, null, namespace, slotScopeIds, optimized), setActiveBranch(suspense, newFallback))) : activeBranch && isSameVNodeType(activeBranch, newBranch) ? (patch(activeBranch, newBranch, container, anchor, parentComponent, suspense, namespace, slotScopeIds, optimized), suspense.resolve(!0)) : (patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized), suspense.deps <= 0 && suspense.resolve()));
	else if (activeBranch && isSameVNodeType(activeBranch, newBranch)) patch(activeBranch, newBranch, container, anchor, parentComponent, suspense, namespace, slotScopeIds, optimized), setActiveBranch(suspense, newBranch);
	else if (triggerEvent(n2, "onPending"), suspense.pendingBranch = newBranch, newBranch.shapeFlag & 512 ? suspense.pendingId = newBranch.component.suspenseId : suspense.pendingId = suspenseId++, patch(null, newBranch, suspense.hiddenContainer, null, parentComponent, suspense, namespace, slotScopeIds, optimized), suspense.deps <= 0) suspense.resolve();
	else {
		let { timeout, pendingId } = suspense;
		timeout > 0 ? setTimeout(() => {
			suspense.pendingId === pendingId && suspense.fallback(newFallback);
		}, timeout) : timeout === 0 && suspense.fallback(newFallback);
	}
}
function createSuspenseBoundary(vnode, parentSuspense, parentComponent, container, hiddenContainer, anchor, namespace, slotScopeIds, optimized, rendererInternals, isHydrating = !1) {
	let { p: patch, m: move, um: unmount, n: next, o: { parentNode, remove } } = rendererInternals, parentSuspenseId, isSuspensible = isVNodeSuspensible(vnode);
	isSuspensible && parentSuspense && parentSuspense.pendingBranch && (parentSuspenseId = parentSuspense.pendingId, parentSuspense.deps++);
	let timeout = vnode.props ? toNumber(vnode.props.timeout) : void 0, initialAnchor = anchor, suspense = {
		vnode,
		parent: parentSuspense,
		parentComponent,
		namespace,
		container,
		hiddenContainer,
		deps: 0,
		pendingId: suspenseId++,
		timeout: typeof timeout == "number" ? timeout : -1,
		activeBranch: null,
		isFallbackMountPending: !1,
		pendingBranch: null,
		isInFallback: !isHydrating,
		isHydrating,
		isUnmounted: !1,
		effects: [],
		resolve(resume = !1, sync = !1) {
			let { vnode: vnode2, activeBranch, pendingBranch, pendingId, effects, parentComponent: parentComponent2, container: container2, isInFallback } = suspense, delayEnter = !1;
			if (suspense.isHydrating) suspense.isHydrating = !1;
			else if (!resume) {
				delayEnter = activeBranch && pendingBranch.transition && pendingBranch.transition.mode === "out-in";
				let hasUpdatedAnchor = !1;
				delayEnter && (activeBranch.transition.afterLeave = () => {
					pendingId === suspense.pendingId && (move(pendingBranch, container2, anchor === initialAnchor && !hasUpdatedAnchor ? next(activeBranch) : anchor, 0), queuePostFlushCb(effects), isInFallback && vnode2.ssFallback && (vnode2.ssFallback.el = null));
				}), activeBranch && !suspense.isFallbackMountPending && (parentNode(activeBranch.el) === container2 && (anchor = next(activeBranch), hasUpdatedAnchor = !0), unmount(activeBranch, parentComponent2, suspense, !0), !delayEnter && isInFallback && vnode2.ssFallback && queuePostRenderEffect(() => vnode2.ssFallback.el = null, suspense)), delayEnter || move(pendingBranch, container2, anchor, 0);
			}
			suspense.isFallbackMountPending = !1, setActiveBranch(suspense, pendingBranch), suspense.pendingBranch = null, suspense.isInFallback = !1;
			let parent = suspense.parent, hasUnresolvedAncestor = !1;
			for (; parent;) {
				if (parent.pendingBranch) {
					parent.effects.push(...effects), hasUnresolvedAncestor = !0;
					break;
				}
				parent = parent.parent;
			}
			!hasUnresolvedAncestor && !delayEnter && queuePostFlushCb(effects), suspense.effects = [], isSuspensible && parentSuspense && parentSuspense.pendingBranch && parentSuspenseId === parentSuspense.pendingId && (parentSuspense.deps--, parentSuspense.deps === 0 && !sync && parentSuspense.resolve()), triggerEvent(vnode2, "onResolve");
		},
		fallback(fallbackVNode) {
			if (!suspense.pendingBranch) return;
			let { vnode: vnode2, activeBranch, parentComponent: parentComponent2, container: container2, namespace: namespace2 } = suspense;
			triggerEvent(vnode2, "onFallback");
			let anchor2 = next(activeBranch), mountFallback = () => {
				suspense.isFallbackMountPending = !1, suspense.isInFallback && (patch(null, fallbackVNode, container2, anchor2, parentComponent2, null, namespace2, slotScopeIds, optimized), setActiveBranch(suspense, fallbackVNode));
			}, delayEnter = fallbackVNode.transition && fallbackVNode.transition.mode === "out-in";
			delayEnter && (suspense.isFallbackMountPending = !0, activeBranch.transition.afterLeave = mountFallback), suspense.isInFallback = !0, unmount(activeBranch, parentComponent2, null, !0), delayEnter || mountFallback();
		},
		move(container2, anchor2, type) {
			suspense.activeBranch && move(suspense.activeBranch, container2, anchor2, type), suspense.container = container2;
		},
		next() {
			return suspense.activeBranch && next(suspense.activeBranch);
		},
		registerDep(instance, setupRenderEffect, optimized2) {
			let isInPendingSuspense = !!suspense.pendingBranch;
			isInPendingSuspense && suspense.deps++;
			let hydratedEl = instance.vnode.el;
			instance.asyncDep.catch((err) => {
				handleError(err, instance, 0);
			}).then((asyncSetupResult) => {
				if (instance.isUnmounted || suspense.isUnmounted || suspense.pendingId !== instance.suspenseId) return;
				unsetCurrentInstance(), instance.asyncResolved = !0;
				let { vnode: vnode2 } = instance;
				handleSetupResult(instance, asyncSetupResult, !1), hydratedEl && (vnode2.el = hydratedEl);
				let placeholder = !hydratedEl && instance.subTree.el;
				setupRenderEffect(instance, vnode2, parentNode(hydratedEl || instance.subTree.el), hydratedEl ? null : next(instance.subTree), suspense, namespace, optimized2), placeholder && (vnode2.placeholder = null, remove(placeholder)), updateHOCHostEl(instance, vnode2.el), isInPendingSuspense && --suspense.deps === 0 && suspense.resolve();
			});
		},
		unmount(parentSuspense2, doRemove) {
			suspense.isUnmounted = !0, suspense.activeBranch && unmount(suspense.activeBranch, parentComponent, parentSuspense2, doRemove), suspense.pendingBranch && unmount(suspense.pendingBranch, parentComponent, parentSuspense2, doRemove);
		}
	};
	return suspense;
}
function hydrateSuspense(node, vnode, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, rendererInternals, hydrateNode) {
	let suspense = vnode.suspense = createSuspenseBoundary(vnode, parentSuspense, parentComponent, node.parentNode, document.createElement("div"), null, namespace, slotScopeIds, optimized, rendererInternals, !0), result = hydrateNode(node, suspense.pendingBranch = vnode.ssContent, parentComponent, suspense, slotScopeIds, optimized);
	return suspense.deps === 0 && suspense.resolve(!1, !0), result;
}
function normalizeSuspenseChildren(vnode) {
	let { shapeFlag, children } = vnode, isSlotChildren = shapeFlag & 32;
	vnode.ssContent = normalizeSuspenseSlot(isSlotChildren ? children.default : children), vnode.ssFallback = isSlotChildren ? normalizeSuspenseSlot(children.fallback) : createVNode(Comment);
}
function normalizeSuspenseSlot(s) {
	let block;
	if (isFunction(s)) {
		let trackBlock = isBlockTreeEnabled && s._c;
		trackBlock && (s._d = !1, openBlock()), s = s(), trackBlock && (s._d = !0, block = currentBlock, closeBlock());
	}
	return isArray(s) && (s = filterSingleRoot(s)), s = normalizeVNode(s), block && !s.dynamicChildren && (s.dynamicChildren = block.filter((c) => c !== s)), s;
}
function queueEffectWithSuspense(fn, suspense) {
	suspense && suspense.pendingBranch ? isArray(fn) ? suspense.effects.push(...fn) : suspense.effects.push(fn) : queuePostFlushCb(fn);
}
function setActiveBranch(suspense, branch) {
	suspense.activeBranch = branch;
	let { vnode, parentComponent } = suspense, el = branch.el;
	for (; !el && branch.component;) branch = branch.component.subTree, el = branch.el;
	vnode.el = el, parentComponent && parentComponent.subTree === vnode && (parentComponent.vnode.el = el, updateHOCHostEl(parentComponent, el));
}
function isVNodeSuspensible(vnode) {
	let suspensible = vnode.props && vnode.props.suspensible;
	return suspensible != null && suspensible !== !1;
}
var Fragment$1 = Symbol.for("v-fgt"), Text = Symbol.for("v-txt"), Comment = Symbol.for("v-cmt"), Static = Symbol.for("v-stc"), blockStack = [], currentBlock = null;
function openBlock(disableTracking = !1) {
	blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
	blockStack.pop(), currentBlock = blockStack[blockStack.length - 1] || null;
}
var isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = !1) {
	isBlockTreeEnabled += value, value < 0 && currentBlock && inVOnce && (currentBlock.hasOnce = !0);
}
function setupBlock(vnode) {
	return vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null, closeBlock(), isBlockTreeEnabled > 0 && currentBlock && currentBlock.push(vnode), vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
	return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, !0));
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
	return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, !0));
}
function isVNode(value) {
	return value ? value.__v_isVNode === !0 : !1;
}
function isSameVNodeType(n1, n2) {
	return n1.type === n2.type && n1.key === n2.key;
}
function transformVNodeArgs(transformer) {}
var normalizeKey = ({ key }) => key ?? null, normalizeRef = ({ ref, ref_key, ref_for }) => (typeof ref == "number" && (ref = "" + ref), ref == null ? null : isString(ref) || isRef(ref) || isFunction(ref) ? {
	i: currentRenderingInstance,
	r: ref,
	k: ref_key,
	f: !!ref_for
} : ref);
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment$1 ? 0 : 1, isBlockNode = !1, needFullChildrenNormalization = !1) {
	let vnode = {
		__v_isVNode: !0,
		__v_skip: !0,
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
	return needFullChildrenNormalization ? (normalizeChildren(vnode, children), shapeFlag & 128 && type.normalize(vnode)) : children && (vnode.shapeFlag |= isString(children) ? 8 : 16), isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32 && currentBlock.push(vnode), vnode;
}
var createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = !1) {
	if ((!type || type === NULL_DYNAMIC_COMPONENT) && (type = Comment), isVNode(type)) {
		let cloned = cloneVNode(type, props, !0);
		return children && normalizeChildren(cloned, children), isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (cloned.shapeFlag & 6 ? currentBlock[currentBlock.indexOf(type)] = cloned : currentBlock.push(cloned)), cloned.patchFlag = -2, cloned;
	}
	if (isClassComponent(type) && (type = type.__vccOpts), props) {
		props = guardReactiveProps(props);
		let { class: klass, style } = props;
		klass && !isString(klass) && (props.class = normalizeClass(klass)), isObject$2(style) && (isProxy(style) && !isArray(style) && (style = extend({}, style)), props.style = normalizeStyle(style));
	}
	let shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject$2(type) ? 4 : isFunction(type) ? 2 : 0;
	return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, !0);
}
function guardReactiveProps(props) {
	return props ? isProxy(props) || isInternalObject(props) ? extend({}, props) : props : null;
}
function cloneVNode(vnode, extraProps, mergeRef = !1, cloneTransition = !1) {
	let { props, ref, patchFlag, children, transition } = vnode, mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props, cloned = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: vnode.type,
		props: mergedProps,
		key: mergedProps && normalizeKey(mergedProps),
		ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
		scopeId: vnode.scopeId,
		slotScopeIds: vnode.slotScopeIds,
		children,
		target: vnode.target,
		targetStart: vnode.targetStart,
		targetAnchor: vnode.targetAnchor,
		staticCount: vnode.staticCount,
		shapeFlag: vnode.shapeFlag,
		patchFlag: extraProps && vnode.type !== Fragment$1 ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
		dynamicProps: vnode.dynamicProps,
		dynamicChildren: vnode.dynamicChildren,
		appContext: vnode.appContext,
		dirs: vnode.dirs,
		transition,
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
	return transition && cloneTransition && setTransitionHooks(cloned, transition.clone(cloned)), cloned;
}
function createTextVNode(text = " ", flag = 0) {
	return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
	let vnode = createVNode(Static, null, content);
	return vnode.staticCount = numberOfNodes, vnode;
}
function createCommentVNode(text = "", asBlock = !1) {
	return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
	return child == null || typeof child == "boolean" ? createVNode(Comment) : isArray(child) ? createVNode(Fragment$1, null, child.slice()) : isVNode(child) ? cloneIfMounted(child) : createVNode(Text, null, String(child));
}
function cloneIfMounted(child) {
	return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
	let type = 0, { shapeFlag } = vnode;
	if (children == null) children = null;
	else if (isArray(children)) type = 16;
	else if (typeof children == "object") if (shapeFlag & 65) {
		let slot = children.default;
		slot && (slot._c && (slot._d = !1), normalizeChildren(vnode, slot()), slot._c && (slot._d = !0));
		return;
	} else {
		type = 32;
		let slotFlag = children._;
		!slotFlag && !isInternalObject(children) ? children._ctx = currentRenderingInstance : slotFlag === 3 && currentRenderingInstance && (currentRenderingInstance.slots._ === 1 ? children._ = 1 : (children._ = 2, vnode.patchFlag |= 1024));
	}
	else isFunction(children) ? (children = {
		default: children,
		_ctx: currentRenderingInstance
	}, type = 32) : (children = String(children), shapeFlag & 64 ? (type = 16, children = [createTextVNode(children)]) : type = 8);
	vnode.children = children, vnode.shapeFlag |= type;
}
function mergeProps(...args) {
	let ret = {};
	for (let i = 0; i < args.length; i++) {
		let toMerge = args[i];
		for (let key in toMerge) if (key === "class") ret.class !== toMerge.class && (ret.class = normalizeClass([ret.class, toMerge.class]));
		else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
		else if (isOn(key)) {
			let existing = ret[key], incoming = toMerge[key];
			incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming)) ? ret[key] = existing ? [].concat(existing, incoming) : incoming : incoming == null && existing == null && !isModelListener(key) && (ret[key] = incoming);
		} else key !== "" && (ret[key] = toMerge[key]);
	}
	return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
	callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
}
var emptyAppContext = createAppContext(), uid = 0;
function createComponentInstance(vnode, parent, suspense) {
	let type = vnode.type, appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext, instance = {
		uid: uid++,
		vnode,
		type,
		parent,
		appContext,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new EffectScope(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: parent ? parent.provides : Object.create(appContext.provides),
		ids: parent ? parent.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: normalizePropsOptions(type, appContext),
		emitsOptions: normalizeEmitsOptions(type, appContext),
		emit: null,
		emitted: null,
		propsDefaults: EMPTY_OBJ,
		inheritAttrs: type.inheritAttrs,
		ctx: EMPTY_OBJ,
		data: EMPTY_OBJ,
		props: EMPTY_OBJ,
		attrs: EMPTY_OBJ,
		slots: EMPTY_OBJ,
		refs: EMPTY_OBJ,
		setupState: EMPTY_OBJ,
		setupContext: null,
		suspense,
		suspenseId: suspense ? suspense.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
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
	return instance.ctx = { _: instance }, instance.root = parent ? parent.root : instance, instance.emit = emit.bind(null, instance), vnode.ce && vnode.ce(instance), instance;
}
var currentInstance = null, getCurrentInstance = () => currentInstance || currentRenderingInstance, internalSetCurrentInstance, setInSSRSetupState;
{
	let g = getGlobalThis(), registerGlobalSetter = (key, setter) => {
		let setters;
		return (setters = g[key]) || (setters = g[key] = []), setters.push(setter), (v) => {
			setters.length > 1 ? setters.forEach((set) => set(v)) : setters[0](v);
		};
	};
	internalSetCurrentInstance = registerGlobalSetter("__VUE_INSTANCE_SETTERS__", (v) => currentInstance = v), setInSSRSetupState = registerGlobalSetter("__VUE_SSR_SETTERS__", (v) => isInSSRComponentSetup = v);
}
var setCurrentInstance = (instance) => {
	let prev = currentInstance;
	return internalSetCurrentInstance(instance), instance.scope.on(), () => {
		instance.scope.off(), internalSetCurrentInstance(prev);
	};
}, unsetCurrentInstance = () => {
	currentInstance && currentInstance.scope.off(), internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
	return instance.vnode.shapeFlag & 4;
}
var isInSSRComponentSetup = !1;
function setupComponent(instance, isSSR = !1, optimized = !1) {
	isSSR && setInSSRSetupState(isSSR);
	let { props, children } = instance.vnode, isStateful = isStatefulComponent(instance);
	initProps(instance, props, isStateful, isSSR), initSlots(instance, children, optimized || isSSR);
	let setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
	return isSSR && setInSSRSetupState(!1), setupResult;
}
function setupStatefulComponent(instance, isSSR) {
	let Component = instance.type;
	instance.accessCache = Object.create(null), instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
	let { setup } = Component;
	if (setup) {
		pauseTracking();
		let setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null, reset = setCurrentInstance(instance), setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]), isAsyncSetup = isPromise(setupResult);
		if (resetTracking(), reset(), (isAsyncSetup || instance.sp) && !isAsyncWrapper(instance) && markAsyncBoundary(instance), isAsyncSetup) {
			if (setupResult.then(unsetCurrentInstance, unsetCurrentInstance), isSSR) return setupResult.then((resolvedResult) => {
				handleSetupResult(instance, resolvedResult, isSSR);
			}).catch((e) => {
				handleError(e, instance, 0);
			});
			instance.asyncDep = setupResult;
		} else handleSetupResult(instance, setupResult, isSSR);
	} else finishComponentSetup(instance, isSSR);
}
function handleSetupResult(instance, setupResult, isSSR) {
	isFunction(setupResult) ? instance.type.__ssrInlineRender ? instance.ssrRender = setupResult : instance.render = setupResult : isObject$2(setupResult) && (instance.setupState = proxyRefs(setupResult)), finishComponentSetup(instance, isSSR);
}
var compile$1, installWithProxy;
function registerRuntimeCompiler(_compile) {
	compile$1 = _compile, installWithProxy = (i) => {
		i.render._rc && (i.withProxy = new Proxy(i.ctx, RuntimeCompiledPublicInstanceProxyHandlers));
	};
}
var isRuntimeOnly = () => !compile$1;
function finishComponentSetup(instance, isSSR, skipOptions) {
	let Component = instance.type;
	if (!instance.render) {
		if (!isSSR && compile$1 && !Component.render) {
			let template = Component.template || !1;
			if (template) {
				let { isCustomElement, compilerOptions } = instance.appContext.config, { delimiters, compilerOptions: componentCompilerOptions } = Component, finalCompilerOptions = extend(extend({
					isCustomElement,
					delimiters
				}, compilerOptions), componentCompilerOptions);
				Component.render = compile$1(template, finalCompilerOptions);
			}
		}
		instance.render = Component.render || NOOP, installWithProxy && installWithProxy(instance);
	}
}
var attrsProxyHandlers = { get(target, key) {
	return track(target, "get", ""), target[key];
} };
function createSetupContext(instance) {
	return {
		attrs: new Proxy(instance.attrs, attrsProxyHandlers),
		slots: instance.slots,
		emit: instance.emit,
		expose: (exposed) => {
			instance.exposed = exposed || {};
		}
	};
}
function getComponentPublicInstance(instance) {
	return instance.exposed ? instance.exposeProxy ||= new Proxy(proxyRefs(markRaw(instance.exposed)), {
		get(target, key) {
			if (key in target) return target[key];
			if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
		},
		has(target, key) {
			return key in target || key in publicPropertiesMap;
		}
	}) : instance.proxy;
}
function getComponentName(Component, includeInferred = !0) {
	return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function isClassComponent(value) {
	return isFunction(value) && "__vccOpts" in value;
}
var computed = (getterOrOptions, debugOptions) => computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
function h$1(type, propsOrChildren, children) {
	try {
		setBlockTracking(-1);
		let l = arguments.length;
		return l === 2 ? isObject$2(propsOrChildren) && !isArray(propsOrChildren) ? isVNode(propsOrChildren) ? createVNode(type, null, [propsOrChildren]) : createVNode(type, propsOrChildren) : createVNode(type, null, propsOrChildren) : (l > 3 ? children = Array.prototype.slice.call(arguments, 2) : l === 3 && isVNode(children) && (children = [children]), createVNode(type, propsOrChildren, children));
	} finally {
		setBlockTracking(1);
	}
}
function initCustomFormatter() {
	return;
	function isKeyOfType(Comp, key, type) {
		let opts = Comp[type];
		if (isArray(opts) && opts.includes(key) || isObject$2(opts) && key in opts || Comp.extends && isKeyOfType(Comp.extends, key, type) || Comp.mixins && Comp.mixins.some((m) => isKeyOfType(m, key, type))) return !0;
	}
}
function withMemo(memo, render, cache, index) {
	let cached = cache[index];
	if (cached && isMemoSame(cached, memo)) return cached;
	let ret = render();
	return ret.memo = memo.slice(), ret.cacheIndex = index, cache[index] = ret;
}
function isMemoSame(cached, memo) {
	let prev = cached.memo;
	if (prev.length != memo.length) return !1;
	for (let i = 0; i < prev.length; i++) if (hasChanged(prev[i], memo[i])) return !1;
	return isBlockTreeEnabled > 0 && currentBlock && currentBlock.push(cached), !0;
}
var version = "3.5.38", warn = NOOP, ErrorTypeStrings = ErrorTypeStrings$1, devtools = devtools$1, setDevtoolsHook = setDevtoolsHook$1, ssrUtils = {
	createComponentInstance,
	setupComponent,
	renderComponentRoot,
	setCurrentRenderingInstance,
	isVNode,
	normalizeVNode,
	getComponentPublicInstance,
	ensureValidVNode,
	pushWarningContext,
	popWarningContext
}, policy = void 0, tt = typeof window < "u" && window.trustedTypes;
if (tt) try {
	policy = tt.createPolicy("vue", { createHTML: (val) => val });
} catch {}
var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val, svgNS = "http://www.w3.org/2000/svg", mathmlNS = "http://www.w3.org/1998/Math/MathML", doc = typeof document < "u" ? document : null, templateContainer = doc && doc.createElement("template"), nodeOps = {
	insert: (child, parent, anchor) => {
		parent.insertBefore(child, anchor || null);
	},
	remove: (child) => {
		let parent = child.parentNode;
		parent && parent.removeChild(child);
	},
	createElement: (tag, namespace, is, props) => {
		let el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
		return tag === "select" && props && props.multiple != null && el.setAttribute("multiple", props.multiple), el;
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
	insertStaticContent(content, parent, anchor, namespace, start, end) {
		let before = anchor ? anchor.previousSibling : parent.lastChild;
		if (start && (start === end || start.nextSibling)) for (; parent.insertBefore(start.cloneNode(!0), anchor), !(start === end || !(start = start.nextSibling)););
		else {
			templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
			let template = templateContainer.content;
			if (namespace === "svg" || namespace === "mathml") {
				let wrapper = template.firstChild;
				for (; wrapper.firstChild;) template.appendChild(wrapper.firstChild);
				template.removeChild(wrapper);
			}
			parent.insertBefore(template, anchor);
		}
		return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
	}
}, TRANSITION = "transition", ANIMATION = "animation", vtcKey = Symbol("_vtc"), DOMTransitionPropsValidators = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, TransitionPropsValidators = extend({}, BaseTransitionPropsValidators, DOMTransitionPropsValidators), Transition = ((t) => (t.displayName = "Transition", t.props = TransitionPropsValidators, t))((props, { slots }) => h$1(BaseTransition, resolveTransitionProps(props), slots)), callHook = (hook, args = []) => {
	isArray(hook) ? hook.forEach((h2) => h2(...args)) : hook && hook(...args);
}, hasExplicitCallback = (hook) => hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : !1;
function resolveTransitionProps(rawProps) {
	let baseProps = {};
	for (let key in rawProps) key in DOMTransitionPropsValidators || (baseProps[key] = rawProps[key]);
	if (rawProps.css === !1) return baseProps;
	let { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps, durations = normalizeDuration(duration), enterDuration = durations && durations[0], leaveDuration = durations && durations[1], { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps, finishEnter = (el, isAppear, done, isCancelled) => {
		el._enterCancelled = isCancelled, removeTransitionClass(el, isAppear ? appearToClass : enterToClass), removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass), done && done();
	}, finishLeave = (el, done) => {
		el._isLeaving = !1, removeTransitionClass(el, leaveFromClass), removeTransitionClass(el, leaveToClass), removeTransitionClass(el, leaveActiveClass), done && done();
	}, makeEnterHook = (isAppear) => (el, done) => {
		let hook = isAppear ? onAppear : onEnter, resolve = () => finishEnter(el, isAppear, done);
		callHook(hook, [el, resolve]), nextFrame(() => {
			removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass), addTransitionClass(el, isAppear ? appearToClass : enterToClass), hasExplicitCallback(hook) || whenTransitionEnds(el, type, enterDuration, resolve);
		});
	};
	return extend(baseProps, {
		onBeforeEnter(el) {
			callHook(onBeforeEnter, [el]), addTransitionClass(el, enterFromClass), addTransitionClass(el, enterActiveClass);
		},
		onBeforeAppear(el) {
			callHook(onBeforeAppear, [el]), addTransitionClass(el, appearFromClass), addTransitionClass(el, appearActiveClass);
		},
		onEnter: makeEnterHook(!1),
		onAppear: makeEnterHook(!0),
		onLeave(el, done) {
			el._isLeaving = !0;
			let resolve = () => finishLeave(el, done);
			addTransitionClass(el, leaveFromClass), el._enterCancelled ? (addTransitionClass(el, leaveActiveClass), forceReflow(el)) : (forceReflow(el), addTransitionClass(el, leaveActiveClass)), nextFrame(() => {
				el._isLeaving && (removeTransitionClass(el, leaveFromClass), addTransitionClass(el, leaveToClass), hasExplicitCallback(onLeave) || whenTransitionEnds(el, type, leaveDuration, resolve));
			}), callHook(onLeave, [el, resolve]);
		},
		onEnterCancelled(el) {
			finishEnter(el, !1, void 0, !0), callHook(onEnterCancelled, [el]);
		},
		onAppearCancelled(el) {
			finishEnter(el, !0, void 0, !0), callHook(onAppearCancelled, [el]);
		},
		onLeaveCancelled(el) {
			finishLeave(el), callHook(onLeaveCancelled, [el]);
		}
	});
}
function normalizeDuration(duration) {
	if (duration == null) return null;
	if (isObject$2(duration)) return [NumberOf(duration.enter), NumberOf(duration.leave)];
	{
		let n = NumberOf(duration);
		return [n, n];
	}
}
function NumberOf(val) {
	return toNumber(val);
}
function addTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.add(c)), (el[vtcKey] || (el[vtcKey] = new Set())).add(cls);
}
function removeTransitionClass(el, cls) {
	cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
	let _vtc = el[vtcKey];
	_vtc && (_vtc.delete(cls), _vtc.size || (el[vtcKey] = void 0));
}
function nextFrame(cb) {
	requestAnimationFrame(() => {
		requestAnimationFrame(cb);
	});
}
var endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve) {
	let id = el._endId = ++endId, resolveIfNotStale = () => {
		id === el._endId && resolve();
	};
	if (explicitTimeout != null) return setTimeout(resolveIfNotStale, explicitTimeout);
	let { type, timeout, propCount } = getTransitionInfo(el, expectedType);
	if (!type) return resolve();
	let endEvent = type + "end", ended = 0, end = () => {
		el.removeEventListener(endEvent, onEnd), resolveIfNotStale();
	}, onEnd = (e) => {
		e.target === el && ++ended >= propCount && end();
	};
	setTimeout(() => {
		ended < propCount && end();
	}, timeout + 1), el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
	let styles = window.getComputedStyle(el), getStyleProperties = (key) => (styles[key] || "").split(", "), transitionDelays = getStyleProperties(`${TRANSITION}Delay`), transitionDurations = getStyleProperties(`${TRANSITION}Duration`), transitionTimeout = getTimeout(transitionDelays, transitionDurations), animationDelays = getStyleProperties(`${ANIMATION}Delay`), animationDurations = getStyleProperties(`${ANIMATION}Duration`), animationTimeout = getTimeout(animationDelays, animationDurations), type = null, timeout = 0, propCount = 0;
	expectedType === TRANSITION ? transitionTimeout > 0 && (type = TRANSITION, timeout = transitionTimeout, propCount = transitionDurations.length) : expectedType === ANIMATION ? animationTimeout > 0 && (type = ANIMATION, timeout = animationTimeout, propCount = animationDurations.length) : (timeout = Math.max(transitionTimeout, animationTimeout), type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null, propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0);
	let hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
	return {
		type,
		timeout,
		propCount,
		hasTransform
	};
}
function getTimeout(delays, durations) {
	for (; delays.length < durations.length;) delays = delays.concat(delays);
	return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
	return s === "auto" ? 0 : Number(s.slice(0, -1).replace(",", ".")) * 1e3;
}
function forceReflow(el) {
	return (el ? el.ownerDocument : document).body.offsetHeight;
}
function patchClass(el, value, isSVG) {
	let transitionClasses = el[vtcKey];
	transitionClasses && (value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ")), value == null ? el.removeAttribute("class") : isSVG ? el.setAttribute("class", value) : el.className = value;
}
var vShowOriginalDisplay = Symbol("_vod"), vShowHidden = Symbol("_vsh"), vShow = {
	name: "show",
	beforeMount(el, { value }, { transition }) {
		el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display, transition && value ? transition.beforeEnter(el) : setDisplay(el, value);
	},
	mounted(el, { value }, { transition }) {
		transition && value && transition.enter(el);
	},
	updated(el, { value, oldValue }, { transition }) {
		!value != !oldValue && (transition ? value ? (transition.beforeEnter(el), setDisplay(el, !0), transition.enter(el)) : transition.leave(el, () => {
			setDisplay(el, !1);
		}) : setDisplay(el, value));
	},
	beforeUnmount(el, { value }) {
		setDisplay(el, value);
	}
};
function setDisplay(el, value) {
	el.style.display = value ? el[vShowOriginalDisplay] : "none", el[vShowHidden] = !value;
}
function initVShowForSSR() {
	vShow.getSSRProps = ({ value }) => {
		if (!value) return { style: { display: "none" } };
	};
}
var CSS_VAR_TEXT = Symbol("");
function useCssVars(getter) {
	let instance = getCurrentInstance();
	if (!instance) return;
	let updateTeleports = instance.ut = (vars = getter(instance.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${instance.uid}"]`)).forEach((node) => setVarsOnNode(node, vars));
	}, setVars = () => {
		let vars = getter(instance.proxy);
		instance.ce ? setVarsOnNode(instance.ce, vars) : setVarsOnVNode(instance.subTree, vars), updateTeleports(vars);
	};
	onBeforeUpdate(() => {
		queuePostFlushCb(setVars);
	}), onMounted(() => {
		watch(setVars, NOOP, { flush: "post" });
		let ob = new MutationObserver(setVars);
		ob.observe(instance.subTree.el.parentNode, { childList: !0 }), onUnmounted(() => ob.disconnect());
	});
}
function setVarsOnVNode(vnode, vars) {
	if (vnode.shapeFlag & 128) {
		let suspense = vnode.suspense;
		vnode = suspense.activeBranch, suspense.pendingBranch && !suspense.isHydrating && suspense.effects.push(() => {
			setVarsOnVNode(suspense.activeBranch, vars);
		});
	}
	for (; vnode.component;) vnode = vnode.component.subTree;
	if (vnode.shapeFlag & 1 && vnode.el) setVarsOnNode(vnode.el, vars);
	else if (vnode.type === Fragment$1) vnode.children.forEach((c) => setVarsOnVNode(c, vars));
	else if (vnode.type === Static) {
		let { el, anchor } = vnode;
		for (; el && (setVarsOnNode(el, vars), el !== anchor);) el = el.nextSibling;
	}
}
function setVarsOnNode(el, vars) {
	if (el.nodeType === 1) {
		let style = el.style, cssText = "";
		for (let key in vars) {
			let value = normalizeCssVarValue(vars[key]);
			style.setProperty(`--${key}`, value), cssText += `--${key}: ${value};`;
		}
		style[CSS_VAR_TEXT] = cssText;
	}
}
var displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
	let style = el.style, isCssString = isString(next), hasControlledDisplay = !1;
	if (next && !isCssString) {
		if (prev) if (isString(prev)) for (let prevStyle of prev.split(";")) {
			let key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
			next[key] ?? setStyle(style, key, "");
		}
		else for (let key in prev) next[key] ?? setStyle(style, key, "");
		for (let key in next) {
			key === "display" && (hasControlledDisplay = !0);
			let value = next[key];
			value == null ? setStyle(style, key, "") : shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : void 0, value) || setStyle(style, key, value);
		}
	} else if (isCssString) {
		if (prev !== next) {
			let cssVarText = style[CSS_VAR_TEXT];
			cssVarText && (next += ";" + cssVarText), style.cssText = next, hasControlledDisplay = displayRE.test(next);
		}
	} else prev && el.removeAttribute("style");
	vShowOriginalDisplay in el && (el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "", el[vShowHidden] && (style.display = "none"));
}
var importantRE = /\s*!important$/;
function setStyle(style, name, val) {
	if (isArray(val)) val.forEach((v) => setStyle(style, name, v));
	else if (val ??= "", name.startsWith("--")) style.setProperty(name, val);
	else {
		let prefixed = autoPrefix(style, name);
		importantRE.test(val) ? style.setProperty(hyphenate$1(prefixed), val.replace(importantRE, ""), "important") : style[prefixed] = val;
	}
}
var prefixes = [
	"Webkit",
	"Moz",
	"ms"
], prefixCache = {};
function autoPrefix(style, rawName) {
	let cached = prefixCache[rawName];
	if (cached) return cached;
	let name = camelize$1(rawName);
	if (name !== "filter" && name in style) return prefixCache[rawName] = name;
	name = capitalize(name);
	for (let i = 0; i < prefixes.length; i++) {
		let prefixed = prefixes[i] + name;
		if (prefixed in style) return prefixCache[rawName] = prefixed;
	}
	return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
	return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
var xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
	isSVG && key.startsWith("xlink:") ? value == null ? el.removeAttributeNS(xlinkNS, key.slice(6, key.length)) : el.setAttributeNS(xlinkNS, key, value) : value == null || isBoolean && !includeBooleanAttr(value) ? el.removeAttribute(key) : el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
	if (key === "innerHTML" || key === "textContent") {
		value != null && (el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value);
		return;
	}
	let tag = el.tagName;
	if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
		let oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value, newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
		(oldValue !== newValue || !("_value" in el)) && (el.value = newValue), value ?? el.removeAttribute(key), el._value = value;
		return;
	}
	let needRemove = !1;
	if (value === "" || value == null) {
		let type = typeof el[key];
		type === "boolean" ? value = includeBooleanAttr(value) : value == null && type === "string" ? (value = "", needRemove = !0) : type === "number" && (value = 0, needRemove = !0);
	}
	try {
		el[key] = value;
	} catch {}
	needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
	el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
	el.removeEventListener(event, handler, options);
}
var veiKey = Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
	let invokers = el[veiKey] || (el[veiKey] = {}), existingInvoker = invokers[rawName];
	if (nextValue && existingInvoker) existingInvoker.value = nextValue;
	else {
		let [name, options] = parseName(rawName);
		nextValue ? addEventListener(el, name, invokers[rawName] = createInvoker(nextValue, instance), options) : existingInvoker && (removeEventListener(el, name, existingInvoker, options), invokers[rawName] = void 0);
	}
}
var optionsModifierRE = /(?:Once|Passive|Capture)$/;
function parseName(name) {
	let options;
	if (optionsModifierRE.test(name)) {
		options = {};
		let m;
		for (; m = name.match(optionsModifierRE);) name = name.slice(0, name.length - m[0].length), options[m[0].toLowerCase()] = !0;
	}
	return [name[2] === ":" ? name.slice(3) : hyphenate$1(name.slice(2)), options];
}
var cachedNow = 0, p = Promise.resolve(), getNow = () => cachedNow ||= (p.then(() => cachedNow = 0), Date.now());
function createInvoker(initialValue, instance) {
	let invoker = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= invoker.attached) return;
		let value = invoker.value;
		if (isArray(value)) {
			let originalStop = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				originalStop.call(e), e._stopped = !0;
			};
			let handlers = value.slice(), args = [e];
			for (let i = 0; i < handlers.length && !e._stopped; i++) {
				let handler = handlers[i];
				handler && callWithAsyncErrorHandling(handler, instance, 5, args);
			}
		} else callWithAsyncErrorHandling(value, instance, 5, [e]);
	};
	return invoker.value = initialValue, invoker.attached = getNow(), invoker;
}
var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123, patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
	let isSVG = namespace === "svg";
	key === "class" ? patchClass(el, nextValue, isSVG) : key === "style" ? patchStyle(el, prevValue, nextValue) : isOn(key) ? isModelListener(key) || patchEvent(el, key, prevValue, nextValue, parentComponent) : (key[0] === "." ? (key = key.slice(1), !0) : key[0] === "^" ? (key = key.slice(1), !1) : shouldSetAsProp(el, key, nextValue, isSVG)) ? (patchDOMProp(el, key, nextValue), !el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected") && patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value")) : el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue))) ? patchDOMProp(el, camelize$1(key), nextValue, parentComponent, key) : (key === "true-value" ? el._trueValue = nextValue : key === "false-value" && (el._falseValue = nextValue), patchAttr(el, key, nextValue, isSVG));
};
function shouldSetAsProp(el, key, value, isSVG) {
	if (isSVG) return !!(key === "innerHTML" || key === "textContent" || key in el && isNativeOn(key) && isFunction(value));
	if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect" || key === "sandbox" && el.tagName === "IFRAME" || key === "form" || key === "list" && el.tagName === "INPUT" || key === "type" && el.tagName === "TEXTAREA") return !1;
	if (key === "width" || key === "height") {
		let tag = el.tagName;
		if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return !1;
	}
	return isNativeOn(key) && isString(value) ? !1 : key in el;
}
function shouldSetAsPropForVueCE(el, key) {
	let props = el._def.props;
	if (!props) return !1;
	let camelKey = camelize$1(key);
	return Array.isArray(props) ? props.some((prop) => camelize$1(prop) === camelKey) : Object.keys(props).some((prop) => camelize$1(prop) === camelKey);
}
var REMOVAL = {};
function defineCustomElement(options, extraOptions, _createApp) {
	let Comp = defineComponent(options, extraOptions);
	isPlainObject$1(Comp) && (Comp = extend({}, Comp, extraOptions));
	class VueCustomElement extends VueElement {
		constructor(initialProps) {
			super(Comp, initialProps, _createApp);
		}
	}
	return VueCustomElement.def = Comp, VueCustomElement;
}
var defineSSRCustomElement = ((options, extraOptions) => defineCustomElement(options, extraOptions, createSSRApp)), BaseClass = typeof HTMLElement < "u" ? HTMLElement : class {}, VueElement = class VueElement extends BaseClass {
	constructor(_def, _props = {}, _createApp = createApp) {
		super(), this._def = _def, this._props = _props, this._createApp = _createApp, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = new WeakSet(), this._styleAnchors = new WeakMap(), this._ob = null, this.shadowRoot && _createApp !== createApp ? this._root = this.shadowRoot : _def.shadowRoot === !1 ? this._root = this : (this.attachShadow(extend({}, _def.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let parent = this;
		for (; parent &&= parent.assignedSlot || parent.parentNode || parent.host;) if (parent instanceof VueElement) {
			this._parent = parent;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : parent && parent._pendingResolve ? this._pendingResolve = parent._pendingResolve.then(() => {
			this._pendingResolve = void 0, this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(parent = this._parent) {
		parent && (this._instance.parent = parent._instance, this._inheritParentContext(parent));
	}
	_inheritParentContext(parent = this._parent) {
		parent && this._app && Object.setPrototypeOf(this._app._context.provides, parent._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, nextTick(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(mutations) {
		for (let m of mutations) this._setAttr(m.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return;
		for (let i = 0; i < this.attributes.length; i++) this._setAttr(this.attributes[i].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let resolve = (def, isAsync = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props, styles } = def, numberProps;
			if (props && !isArray(props)) for (let key in props) {
				let opt = props[key];
				(opt === Number || opt && opt.type === Number) && (key in this._props && (this._props[key] = toNumber(this._props[key])), (numberProps ||= Object.create(null))[camelize$1(key)] = !0);
			}
			this._numberProps = numberProps, this._resolveProps(def), this.shadowRoot && this._applyStyles(styles), this._mount(def);
		}, asyncDef = this._def.__asyncLoader;
		asyncDef ? this._pendingResolve = asyncDef().then((def) => {
			def.configureApp = this._def.configureApp, resolve(this._def = def, !0);
		}) : resolve(this._def);
	}
	_mount(def) {
		this._app = this._createApp(def), this._inheritParentContext(), def.configureApp && def.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let exposed = this._instance && this._instance.exposed;
		if (exposed) for (let key in exposed) hasOwn$1(this, key) || Object.defineProperty(this, key, { get: () => unref(exposed[key]) });
	}
	_resolveProps(def) {
		let { props } = def, declaredPropKeys = isArray(props) ? props : Object.keys(props || {});
		for (let key of Object.keys(this)) key[0] !== "_" && declaredPropKeys.includes(key) && this._setProp(key, this[key]);
		for (let key of declaredPropKeys.map(camelize$1)) Object.defineProperty(this, key, {
			get() {
				return this._getProp(key);
			},
			set(val) {
				this._setProp(key, val, !0, !this._patching);
			}
		});
	}
	_setAttr(key) {
		if (key.startsWith("data-v-")) return;
		let has = this.hasAttribute(key), value = has ? this.getAttribute(key) : REMOVAL, camelKey = camelize$1(key);
		has && this._numberProps && this._numberProps[camelKey] && (value = toNumber(value)), this._setProp(camelKey, value, !1, !0);
	}
	_getProp(key) {
		return this._props[key];
	}
	_setProp(key, val, shouldReflect = !0, shouldUpdate = !1) {
		if (val !== this._props[key] && (this._dirty = !0, val === REMOVAL ? delete this._props[key] : (this._props[key] = val, key === "key" && this._app && (this._app._ceVNode.key = val)), shouldUpdate && this._instance && this._update(), shouldReflect)) {
			let ob = this._ob;
			ob && (this._processMutations(ob.takeRecords()), ob.disconnect()), val === !0 ? this.setAttribute(hyphenate$1(key), "") : typeof val == "string" || typeof val == "number" ? this.setAttribute(hyphenate$1(key), val + "") : val || this.removeAttribute(hyphenate$1(key)), ob && ob.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let vnode = this._createVNode();
		this._app && (vnode.appContext = this._app._context), render(vnode, this._root);
	}
	_createVNode() {
		let baseProps = {};
		this.shadowRoot || (baseProps.onVnodeMounted = baseProps.onVnodeUpdated = this._renderSlots.bind(this));
		let vnode = createVNode(this._def, extend(baseProps, this._props));
		return this._instance || (vnode.ce = (instance) => {
			this._instance = instance, instance.ce = this, instance.isCE = !0;
			let dispatch = (event, args) => {
				this.dispatchEvent(new CustomEvent(event, isPlainObject$1(args[0]) ? extend({ detail: args }, args[0]) : { detail: args }));
			};
			instance.emit = (event, ...args) => {
				dispatch(event, args), hyphenate$1(event) !== event && dispatch(hyphenate$1(event), args);
			}, this._setParent();
		}), vnode;
	}
	_applyStyles(styles, owner, parentComp) {
		if (!styles) return;
		if (owner) {
			if (owner === this._def || this._styleChildren.has(owner)) return;
			this._styleChildren.add(owner);
		}
		let nonce = this._nonce, root = this.shadowRoot, insertionAnchor = parentComp ? this._getStyleAnchor(parentComp) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(root), last = null;
		for (let i = styles.length - 1; i >= 0; i--) {
			let s = document.createElement("style");
			nonce && s.setAttribute("nonce", nonce), s.textContent = styles[i], root.insertBefore(s, last || insertionAnchor), last = s, i === 0 && (parentComp || this._styleAnchors.set(this._def, s), owner && this._styleAnchors.set(owner, s));
		}
	}
	_getStyleAnchor(comp) {
		if (!comp) return null;
		let anchor = this._styleAnchors.get(comp);
		return anchor && anchor.parentNode === this.shadowRoot ? anchor : (anchor && this._styleAnchors.delete(comp), null);
	}
	_getRootStyleInsertionAnchor(root) {
		for (let i = 0; i < root.childNodes.length; i++) {
			let node = root.childNodes[i];
			if (!(node instanceof HTMLStyleElement)) return node;
		}
		return null;
	}
	_parseSlots() {
		let slots = this._slots = {}, n;
		for (; n = this.firstChild;) {
			let slotName = n.nodeType === 1 && n.getAttribute("slot") || "default";
			(slots[slotName] || (slots[slotName] = [])).push(n), this.removeChild(n);
		}
	}
	_renderSlots() {
		let outlets = this._getSlots(), scopeId = this._instance.type.__scopeId;
		for (let i = 0; i < outlets.length; i++) {
			let o = outlets[i], slotName = o.getAttribute("name") || "default", content = this._slots[slotName], parent = o.parentNode;
			if (content) for (let n of content) {
				if (scopeId && n.nodeType === 1) {
					let id = scopeId + "-s", walker = document.createTreeWalker(n, 1);
					n.setAttribute(id, "");
					let child;
					for (; child = walker.nextNode();) child.setAttribute(id, "");
				}
				parent.insertBefore(n, o);
			}
			else for (; o.firstChild;) parent.insertBefore(o.firstChild, o);
			parent.removeChild(o);
		}
	}
	_getSlots() {
		let roots = [this];
		this._teleportTargets && roots.push(...this._teleportTargets);
		let slots = new Set();
		for (let root of roots) {
			let found = root.querySelectorAll("slot");
			for (let i = 0; i < found.length; i++) slots.add(found[i]);
		}
		return Array.from(slots);
	}
	_injectChildStyle(comp, parentComp) {
		this._applyStyles(comp.styles, comp, parentComp);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(comp) {}
};
function useHost(caller) {
	let instance = getCurrentInstance();
	return instance && instance.ce || null;
}
function useShadowRoot() {
	let el = useHost();
	return el && el.shadowRoot;
}
function useCssModule(name = "$style") {
	{
		let instance = getCurrentInstance();
		if (!instance) return EMPTY_OBJ;
		let modules = instance.type.__cssModules;
		return modules && modules[name] || EMPTY_OBJ;
	}
}
var positionMap = new WeakMap(), newPositionMap = new WeakMap(), moveCbKey = Symbol("_moveCb"), enterCbKey = Symbol("_enterCb"), TransitionGroup = ((t) => (delete t.props.mode, t))({
	name: "TransitionGroup",
	props: extend({}, TransitionPropsValidators, {
		tag: String,
		moveClass: String
	}),
	setup(props, { slots }) {
		let instance = getCurrentInstance(), state = useTransitionState(), prevChildren, children;
		return onUpdated(() => {
			if (!prevChildren.length) return;
			let moveClass = props.moveClass || `${props.name || "v"}-move`;
			if (!hasCSSTransform(prevChildren[0].el, instance.vnode.el, moveClass)) {
				prevChildren = [];
				return;
			}
			prevChildren.forEach(callPendingCbs), prevChildren.forEach(recordPosition);
			let movedChildren = prevChildren.filter(applyTranslation);
			forceReflow(instance.vnode.el), movedChildren.forEach((c) => {
				let el = c.el, style = el.style;
				addTransitionClass(el, moveClass), style.transform = style.webkitTransform = style.transitionDuration = "";
				let cb = el[moveCbKey] = (e) => {
					e && e.target !== el || (!e || e.propertyName.endsWith("transform")) && (el.removeEventListener("transitionend", cb), el[moveCbKey] = null, removeTransitionClass(el, moveClass));
				};
				el.addEventListener("transitionend", cb);
			}), prevChildren = [];
		}), () => {
			let rawProps = toRaw(props), cssTransitionProps = resolveTransitionProps(rawProps), tag = rawProps.tag || Fragment$1;
			if (prevChildren = [], children) for (let i = 0; i < children.length; i++) {
				let child = children[i];
				child.el && child.el instanceof Element && !child.el[vShowHidden] && (prevChildren.push(child), setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance)), positionMap.set(child, getPosition(child.el)));
			}
			children = slots.default ? getTransitionRawChildren(slots.default()) : [];
			for (let i = 0; i < children.length; i++) {
				let child = children[i];
				child.key != null && setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
			}
			return createVNode(tag, null, children);
		};
	}
});
function callPendingCbs(c) {
	let el = c.el;
	el[moveCbKey] && el[moveCbKey](), el[enterCbKey] && el[enterCbKey]();
}
function recordPosition(c) {
	newPositionMap.set(c, getPosition(c.el));
}
function applyTranslation(c) {
	let oldPos = positionMap.get(c), newPos = newPositionMap.get(c), dx = oldPos.left - newPos.left, dy = oldPos.top - newPos.top;
	if (dx || dy) {
		let el = c.el, s = el.style, rect = el.getBoundingClientRect(), scaleX = 1, scaleY = 1;
		return el.offsetWidth && (scaleX = rect.width / el.offsetWidth), el.offsetHeight && (scaleY = rect.height / el.offsetHeight), (!Number.isFinite(scaleX) || scaleX === 0) && (scaleX = 1), (!Number.isFinite(scaleY) || scaleY === 0) && (scaleY = 1), Math.abs(scaleX - 1) < .01 && (scaleX = 1), Math.abs(scaleY - 1) < .01 && (scaleY = 1), s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`, s.transitionDuration = "0s", c;
	}
}
function getPosition(el) {
	let rect = el.getBoundingClientRect();
	return {
		left: rect.left,
		top: rect.top
	};
}
function hasCSSTransform(el, root, moveClass) {
	let clone = el.cloneNode(), _vtc = el[vtcKey];
	_vtc && _vtc.forEach((cls) => {
		cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
	}), moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c)), clone.style.display = "none";
	let container = root.nodeType === 1 ? root : root.parentNode;
	container.appendChild(clone);
	let { hasTransform } = getTransitionInfo(clone);
	return container.removeChild(clone), hasTransform;
}
var getModelAssigner = (vnode) => {
	let fn = vnode.props["onUpdate:modelValue"] || !1;
	return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
	e.target.composing = !0;
}
function onCompositionEnd(e) {
	let target = e.target;
	target.composing && (target.composing = !1, target.dispatchEvent(new Event("input")));
}
var assignKey = Symbol("_assign");
function castValue(value, trim, number) {
	return trim && (value = value.trim()), number && (value = looseToNumber(value)), value;
}
var vModelText = {
	created(el, { modifiers: { lazy, trim, number } }, vnode) {
		el[assignKey] = getModelAssigner(vnode);
		let castToNumber = number || vnode.props && vnode.props.type === "number";
		addEventListener(el, lazy ? "change" : "input", (e) => {
			e.target.composing || el[assignKey](castValue(el.value, trim, castToNumber));
		}), (trim || castToNumber) && addEventListener(el, "change", () => {
			el.value = castValue(el.value, trim, castToNumber);
		}), lazy || (addEventListener(el, "compositionstart", onCompositionStart), addEventListener(el, "compositionend", onCompositionEnd), addEventListener(el, "change", onCompositionEnd));
	},
	mounted(el, { value }) {
		el.value = value ?? "";
	},
	beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
		if (el[assignKey] = getModelAssigner(vnode), el.composing) return;
		let elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value, newValue = value ?? "";
		if (elValue === newValue) return;
		let rootNode = el.getRootNode();
		(rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range" && (lazy && value === oldValue || trim && el.value.trim() === newValue) || (el.value = newValue);
	}
}, vModelCheckbox = {
	deep: !0,
	created(el, _, vnode) {
		el[assignKey] = getModelAssigner(vnode), addEventListener(el, "change", () => {
			let modelValue = el._modelValue, elementValue = getValue(el), checked = el.checked, assign = el[assignKey];
			if (isArray(modelValue)) {
				let index = looseIndexOf(modelValue, elementValue), found = index !== -1;
				if (checked && !found) assign(modelValue.concat(elementValue));
				else if (!checked && found) {
					let filtered = [...modelValue];
					filtered.splice(index, 1), assign(filtered);
				}
			} else if (isSet(modelValue)) {
				let cloned = new Set(modelValue);
				checked ? cloned.add(elementValue) : cloned.delete(elementValue), assign(cloned);
			} else assign(getCheckboxValue(el, checked));
		});
	},
	mounted: setChecked,
	beforeUpdate(el, binding, vnode) {
		el[assignKey] = getModelAssigner(vnode), setChecked(el, binding, vnode);
	}
};
function setChecked(el, { value, oldValue }, vnode) {
	el._modelValue = value;
	let checked;
	if (isArray(value)) checked = looseIndexOf(value, vnode.props.value) > -1;
	else if (isSet(value)) checked = value.has(vnode.props.value);
	else {
		if (value === oldValue) return;
		checked = looseEqual(value, getCheckboxValue(el, !0));
	}
	el.checked !== checked && (el.checked = checked);
}
var vModelRadio = {
	created(el, { value }, vnode) {
		el.checked = looseEqual(value, vnode.props.value), el[assignKey] = getModelAssigner(vnode), addEventListener(el, "change", () => {
			el[assignKey](getValue(el));
		});
	},
	beforeUpdate(el, { value, oldValue }, vnode) {
		el[assignKey] = getModelAssigner(vnode), value !== oldValue && (el.checked = looseEqual(value, vnode.props.value));
	}
}, vModelSelect = {
	deep: !0,
	created(el, { value, modifiers: { number } }, vnode) {
		let isSetModel = isSet(value);
		addEventListener(el, "change", () => {
			let selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
			el[assignKey](el.multiple ? isSetModel ? new Set(selectedVal) : selectedVal : selectedVal[0]), el._assigning = !0, nextTick(() => {
				el._assigning = !1;
			});
		}), el[assignKey] = getModelAssigner(vnode);
	},
	mounted(el, { value }) {
		setSelected(el, value);
	},
	beforeUpdate(el, _binding, vnode) {
		el[assignKey] = getModelAssigner(vnode);
	},
	updated(el, { value }) {
		el._assigning || setSelected(el, value);
	}
};
function setSelected(el, value) {
	let isMultiple = el.multiple, isArrayValue = isArray(value);
	if (!(isMultiple && !isArrayValue && !isSet(value))) {
		for (let i = 0, l = el.options.length; i < l; i++) {
			let option = el.options[i], optionValue = getValue(option);
			if (isMultiple) if (isArrayValue) {
				let optionType = typeof optionValue;
				optionType === "string" || optionType === "number" ? option.selected = value.some((v) => String(v) === String(optionValue)) : option.selected = looseIndexOf(value, optionValue) > -1;
			} else option.selected = value.has(optionValue);
			else if (looseEqual(getValue(option), value)) {
				el.selectedIndex !== i && (el.selectedIndex = i);
				return;
			}
		}
		!isMultiple && el.selectedIndex !== -1 && (el.selectedIndex = -1);
	}
}
function getValue(el) {
	return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
	let key = checked ? "_trueValue" : "_falseValue";
	return key in el ? el[key] : checked;
}
var vModelDynamic = {
	created(el, binding, vnode) {
		callModelHook(el, binding, vnode, null, "created");
	},
	mounted(el, binding, vnode) {
		callModelHook(el, binding, vnode, null, "mounted");
	},
	beforeUpdate(el, binding, vnode, prevVNode) {
		callModelHook(el, binding, vnode, prevVNode, "beforeUpdate");
	},
	updated(el, binding, vnode, prevVNode) {
		callModelHook(el, binding, vnode, prevVNode, "updated");
	}
};
function resolveDynamicModel(tagName, type) {
	switch (tagName) {
		case "SELECT": return vModelSelect;
		case "TEXTAREA": return vModelText;
		default: switch (type) {
			case "checkbox": return vModelCheckbox;
			case "radio": return vModelRadio;
			default: return vModelText;
		}
	}
}
function callModelHook(el, binding, vnode, prevVNode, hook) {
	let fn = resolveDynamicModel(el.tagName, vnode.props && vnode.props.type)[hook];
	fn && fn(el, binding, vnode, prevVNode);
}
function initVModelForSSR() {
	vModelText.getSSRProps = ({ value }) => ({ value }), vModelRadio.getSSRProps = ({ value }, vnode) => {
		if (vnode.props && looseEqual(vnode.props.value, value)) return { checked: !0 };
	}, vModelCheckbox.getSSRProps = ({ value }, vnode) => {
		if (isArray(value)) {
			if (vnode.props && looseIndexOf(value, vnode.props.value) > -1) return { checked: !0 };
		} else if (isSet(value)) {
			if (vnode.props && value.has(vnode.props.value)) return { checked: !0 };
		} else if (value) return { checked: !0 };
	}, vModelDynamic.getSSRProps = (binding, vnode) => {
		if (typeof vnode.type != "string") return;
		let modelToUse = resolveDynamicModel(vnode.type.toUpperCase(), vnode.props && vnode.props.type);
		if (modelToUse.getSSRProps) return modelToUse.getSSRProps(binding, vnode);
	};
}
var systemModifiers = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], modifierGuards = {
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
}, withModifiers = (fn, modifiers) => {
	if (!fn) return fn;
	let cache = fn._withMods ||= {}, cacheKey = modifiers.join(".");
	return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
		for (let i = 0; i < modifiers.length; i++) {
			let guard = modifierGuards[modifiers[i]];
			if (guard && guard(event, modifiers)) return;
		}
		return fn(event, ...args);
	}));
}, keyNames = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, withKeys = (fn, modifiers) => {
	let cache = fn._withKeys ||= {}, cacheKey = modifiers.join(".");
	return cache[cacheKey] || (cache[cacheKey] = ((event) => {
		if (!("key" in event)) return;
		let eventKey = hyphenate$1(event.key);
		if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) return fn(event);
	}));
}, rendererOptions = extend({ patchProp }, nodeOps), renderer, enabledHydration = !1;
function ensureRenderer() {
	return renderer ||= createRenderer(rendererOptions);
}
function ensureHydrationRenderer() {
	return renderer = enabledHydration ? renderer : createHydrationRenderer(rendererOptions), enabledHydration = !0, renderer;
}
var render = ((...args) => {
	ensureRenderer().render(...args);
}), hydrate = ((...args) => {
	ensureHydrationRenderer().hydrate(...args);
}), createApp = ((...args) => {
	let app = ensureRenderer().createApp(...args), { mount } = app;
	return app.mount = (containerOrSelector) => {
		let container = normalizeContainer(containerOrSelector);
		if (!container) return;
		let component = app._component;
		!isFunction(component) && !component.render && !component.template && (component.template = container.innerHTML), container.nodeType === 1 && (container.textContent = "");
		let proxy = mount(container, !1, resolveRootNamespace(container));
		return container instanceof Element && (container.removeAttribute("v-cloak"), container.setAttribute("data-v-app", "")), proxy;
	}, app;
}), createSSRApp = ((...args) => {
	let app = ensureHydrationRenderer().createApp(...args), { mount } = app;
	return app.mount = (containerOrSelector) => {
		let container = normalizeContainer(containerOrSelector);
		if (container) return mount(container, !0, resolveRootNamespace(container));
	}, app;
});
function resolveRootNamespace(container) {
	if (container instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && container instanceof MathMLElement) return "mathml";
}
function normalizeContainer(container) {
	return isString(container) ? document.querySelector(container) : container;
}
var ssrDirectiveInitialized = !1, initDirectivesForSSR = () => {
	ssrDirectiveInitialized || (ssrDirectiveInitialized = !0, initVModelForSSR(), initVShowForSSR());
}, vue_runtime_esm_bundler_exports = __exportAll({
	BaseTransition: () => BaseTransition,
	BaseTransitionPropsValidators: () => BaseTransitionPropsValidators,
	Comment: () => Comment,
	DeprecationTypes: () => null,
	EffectScope: () => EffectScope,
	ErrorCodes: () => ErrorCodes,
	ErrorTypeStrings: () => ErrorTypeStrings,
	Fragment: () => Fragment$1,
	KeepAlive: () => KeepAlive,
	ReactiveEffect: () => ReactiveEffect,
	Static: () => Static,
	Suspense: () => Suspense,
	Teleport: () => Teleport,
	Text: () => Text,
	TrackOpTypes: () => TrackOpTypes,
	Transition: () => Transition,
	TransitionGroup: () => TransitionGroup,
	TriggerOpTypes: () => TriggerOpTypes,
	VueElement: () => VueElement,
	assertNumber: () => assertNumber,
	callWithAsyncErrorHandling: () => callWithAsyncErrorHandling,
	callWithErrorHandling: () => callWithErrorHandling,
	camelize: () => camelize$1,
	capitalize: () => capitalize,
	cloneVNode: () => cloneVNode,
	compatUtils: () => null,
	compile: () => compile,
	computed: () => computed,
	createApp: () => createApp,
	createBlock: () => createBlock,
	createCommentVNode: () => createCommentVNode,
	createElementBlock: () => createElementBlock,
	createElementVNode: () => createBaseVNode,
	createHydrationRenderer: () => createHydrationRenderer,
	createPropsRestProxy: () => createPropsRestProxy,
	createRenderer: () => createRenderer,
	createSSRApp: () => createSSRApp,
	createSlots: () => createSlots,
	createStaticVNode: () => createStaticVNode,
	createTextVNode: () => createTextVNode,
	createVNode: () => createVNode,
	customRef: () => customRef,
	defineAsyncComponent: () => defineAsyncComponent,
	defineComponent: () => defineComponent,
	defineCustomElement: () => defineCustomElement,
	defineEmits: () => defineEmits,
	defineExpose: () => defineExpose,
	defineModel: () => defineModel,
	defineOptions: () => defineOptions,
	defineProps: () => defineProps,
	defineSSRCustomElement: () => defineSSRCustomElement,
	defineSlots: () => defineSlots,
	devtools: () => devtools,
	effect: () => effect,
	effectScope: () => effectScope,
	getCurrentInstance: () => getCurrentInstance,
	getCurrentScope: () => getCurrentScope,
	getCurrentWatcher: () => getCurrentWatcher,
	getTransitionRawChildren: () => getTransitionRawChildren,
	guardReactiveProps: () => guardReactiveProps,
	h: () => h$1,
	handleError: () => handleError,
	hasInjectionContext: () => hasInjectionContext,
	hydrate: () => hydrate,
	hydrateOnIdle: () => hydrateOnIdle,
	hydrateOnInteraction: () => hydrateOnInteraction,
	hydrateOnMediaQuery: () => hydrateOnMediaQuery,
	hydrateOnVisible: () => hydrateOnVisible,
	initCustomFormatter: () => initCustomFormatter,
	initDirectivesForSSR: () => initDirectivesForSSR,
	inject: () => inject,
	isMemoSame: () => isMemoSame,
	isProxy: () => isProxy,
	isReactive: () => isReactive,
	isReadonly: () => isReadonly,
	isRef: () => isRef,
	isRuntimeOnly: () => isRuntimeOnly,
	isShallow: () => isShallow,
	isVNode: () => isVNode,
	markRaw: () => markRaw,
	mergeDefaults: () => mergeDefaults,
	mergeModels: () => mergeModels,
	mergeProps: () => mergeProps,
	nextTick: () => nextTick,
	nodeOps: () => nodeOps,
	normalizeClass: () => normalizeClass,
	normalizeProps: () => normalizeProps,
	normalizeStyle: () => normalizeStyle,
	onActivated: () => onActivated,
	onBeforeMount: () => onBeforeMount,
	onBeforeUnmount: () => onBeforeUnmount,
	onBeforeUpdate: () => onBeforeUpdate,
	onDeactivated: () => onDeactivated,
	onErrorCaptured: () => onErrorCaptured,
	onMounted: () => onMounted,
	onRenderTracked: () => onRenderTracked,
	onRenderTriggered: () => onRenderTriggered,
	onScopeDispose: () => onScopeDispose,
	onServerPrefetch: () => onServerPrefetch,
	onUnmounted: () => onUnmounted,
	onUpdated: () => onUpdated,
	onWatcherCleanup: () => onWatcherCleanup,
	openBlock: () => openBlock,
	patchProp: () => patchProp,
	popScopeId: () => popScopeId,
	provide: () => provide,
	proxyRefs: () => proxyRefs,
	pushScopeId: () => pushScopeId,
	queuePostFlushCb: () => queuePostFlushCb,
	reactive: () => reactive,
	readonly: () => readonly,
	ref: () => ref,
	registerRuntimeCompiler: () => registerRuntimeCompiler,
	render: () => render,
	renderList: () => renderList,
	renderSlot: () => renderSlot,
	resolveComponent: () => resolveComponent,
	resolveDirective: () => resolveDirective,
	resolveDynamicComponent: () => resolveDynamicComponent,
	resolveFilter: () => null,
	resolveTransitionHooks: () => resolveTransitionHooks,
	setBlockTracking: () => setBlockTracking,
	setDevtoolsHook: () => setDevtoolsHook,
	setTransitionHooks: () => setTransitionHooks,
	shallowReactive: () => shallowReactive,
	shallowReadonly: () => shallowReadonly,
	shallowRef: () => shallowRef,
	ssrContextKey: () => ssrContextKey,
	ssrUtils: () => ssrUtils,
	stop: () => stop,
	toDisplayString: () => toDisplayString,
	toHandlerKey: () => toHandlerKey,
	toHandlers: () => toHandlers,
	toRaw: () => toRaw,
	toRef: () => toRef,
	toRefs: () => toRefs,
	toValue: () => toValue$1,
	transformVNodeArgs: () => transformVNodeArgs,
	triggerRef: () => triggerRef,
	unref: () => unref,
	useAttrs: () => useAttrs,
	useCssModule: () => useCssModule,
	useCssVars: () => useCssVars,
	useHost: () => useHost,
	useId: () => useId$1,
	useModel: () => useModel,
	useSSRContext: () => useSSRContext,
	useShadowRoot: () => useShadowRoot,
	useSlots: () => useSlots,
	useTemplateRef: () => useTemplateRef,
	useTransitionState: () => useTransitionState,
	vModelCheckbox: () => vModelCheckbox,
	vModelDynamic: () => vModelDynamic,
	vModelRadio: () => vModelRadio,
	vModelSelect: () => vModelSelect,
	vModelText: () => vModelText,
	vShow: () => vShow,
	version: () => version,
	warn: () => warn,
	watch: () => watch,
	watchEffect: () => watchEffect,
	watchPostEffect: () => watchPostEffect,
	watchSyncEffect: () => watchSyncEffect,
	withAsyncContext: () => withAsyncContext,
	withCtx: () => withCtx,
	withDefaults: () => withDefaults,
	withDirectives: () => withDirectives,
	withKeys: () => withKeys,
	withMemo: () => withMemo,
	withModifiers: () => withModifiers,
	withScopeId: () => withScopeId
}), compile = () => {}, C = globalThis.console, Logger = class Logger {
	prefix;
	static verbose = !0;
	constructor(prefix) {
		this.prefix = prefix;
	}
	get log() {
		return Logger.verbose ? C.log.bind(C, ...this.prefix) : () => {};
	}
	get debug() {
		return Logger.verbose ? C.debug.bind(C, ...this.prefix) : () => {};
	}
	get info() {
		return C.info.bind(C, ...this.prefix);
	}
	get warn() {
		return C.warn.bind(C, ...this.prefix);
	}
	get error() {
		return C.error.bind(C, ...this.prefix);
	}
	child(name, formatting = "color: #fff7;") {
		return new Logger([
			`${this.prefix[0]}%c %c${name}`,
			...this.prefix.slice(1),
			"",
			formatting
		]);
	}
}, logger$1 = new Logger(["%c[AO3E]", "color: #fff3;"]);
function createLogger(...args) {
	return logger$1.child(...args);
}
browser.storage.local.get("option.verbose").then((value) => {
	Logger.verbose = value["option.verbose"] ?? !1;
});
//#endregion
//#region src/common/api.ts
var APIMethod = class {
	name;
	#callbacks = [];
	#boundCallback;
	constructor(name) {
		this.name = name, this.#boundCallback = this.callback.bind(this);
	}
	async sendToBackground(...args) {
		return await browser.runtime.sendMessage({ [this.name]: args });
	}
	async sendToTab(tabIdOrFrame, ...args) {
		let tabId = typeof tabIdOrFrame == "number" ? tabIdOrFrame : tabIdOrFrame.tabId, frameId = typeof tabIdOrFrame == "number" ? void 0 : tabIdOrFrame.frameId;
		return await browser.tabs.sendMessage(tabId, { [this.name]: args }, { frameId });
	}
	addListener(cb) {
		this.#callbacks.push(cb), this.attachCallback();
	}
	removeListener(cb) {
		this.#callbacks = this.#callbacks.filter((c) => c !== cb), this.attachCallback();
	}
	hasListener(cb) {
		return this.#callbacks.includes(cb);
	}
	attachCallback() {
		this.#callbacks.length && !browser.runtime.onMessage.hasListener(this.#boundCallback) ? browser.runtime.onMessage.addListener(this.#boundCallback) : !this.#callbacks.length && browser.runtime.onMessage.hasListener(this.#boundCallback) && browser.runtime.onMessage.removeListener(this.#boundCallback);
	}
	callback(msg, _sender, sendResponse) {
		return (async () => {
			if (msg && typeof msg == "object" && this.name in msg) {
				let data = msg[this.name];
				for (let callback of this.#callbacks) {
					let result = await callback(...data);
					if (result) {
						sendResponse(result);
						return;
					}
				}
			}
		})(), !0;
	}
};
function createAPI() {
	return new Proxy({}, { get(api, prop) {
		return api[prop] ??= new APIMethod(prop);
	} });
}
var api = createAPI();
//#endregion
//#region node_modules/.pnpm/@antfu+utils@9.3.0/node_modules/@antfu/utils/dist/index.mjs
function toArray$1(array) {
	return array ??= [], Array.isArray(array) ? array : [array];
}
function partition(array, ...filters) {
	let result = Array.from({ length: filters.length + 1 }).fill(null).map(() => []);
	return array.forEach((e, idx, arr) => {
		let i = 0;
		for (let filter of filters) {
			if (filter(e, idx, arr)) {
				result[i].push(e);
				return;
			}
			i += 1;
		}
		result[i].push(e);
	}), result;
}
function notNullish$1(v) {
	return v != null;
}
function notUndefined(v) {
	return v !== void 0;
}
function objectMap(obj, fn) {
	return Object.fromEntries(Object.entries(obj).map(([k, v]) => fn(k, v)).filter(notNullish$1));
}
function objectEntries(obj) {
	return Object.entries(obj);
}
function throttle$1(delay, callback, options) {
	var _ref = options || {}, _ref$noTrailing = _ref.noTrailing, noTrailing = _ref$noTrailing === void 0 ? !1 : _ref$noTrailing, _ref$noLeading = _ref.noLeading, noLeading = _ref$noLeading === void 0 ? !1 : _ref$noLeading, _ref$debounceMode = _ref.debounceMode, debounceMode = _ref$debounceMode === void 0 ? void 0 : _ref$debounceMode, timeoutID, cancelled = !1, lastExec = 0;
	function clearExistingTimeout() {
		timeoutID && clearTimeout(timeoutID);
	}
	function cancel(options) {
		var _ref2$upcomingOnly = (options || {}).upcomingOnly, upcomingOnly = _ref2$upcomingOnly === void 0 ? !1 : _ref2$upcomingOnly;
		clearExistingTimeout(), cancelled = !upcomingOnly;
	}
	function wrapper() {
		var arguments_ = [...arguments], self = this, elapsed = Date.now() - lastExec;
		if (cancelled) return;
		function exec() {
			lastExec = Date.now(), callback.apply(self, arguments_);
		}
		function clear() {
			timeoutID = void 0;
		}
		!noLeading && debounceMode && !timeoutID && exec(), clearExistingTimeout(), debounceMode === void 0 && elapsed > delay ? noLeading ? (lastExec = Date.now(), noTrailing || (timeoutID = setTimeout(debounceMode ? clear : exec, delay))) : exec() : noTrailing !== !0 && (timeoutID = setTimeout(debounceMode ? clear : exec, debounceMode === void 0 ? delay - elapsed : delay));
	}
	return wrapper.cancel = cancel, wrapper;
}
function debounce$1(delay, callback, options) {
	var _ref$atBegin = (options || {}).atBegin;
	return throttle$1(delay, callback, { debounceMode: (_ref$atBegin === void 0 ? !1 : _ref$atBegin) !== !1 });
}
function debounce(...args) {
	return debounce$1(...args);
}
//#endregion
//#region src/common/storage.ts
var onChanged = browser.storage.onChanged;
function createStorage(details) {
	let { area, name, prefix, defaults, ignoredEvents = [] } = details, logger = createLogger(name), listeners = new Set();
	return {
		...details,
		get,
		set,
		addListener(listener) {
			listeners.add(listener), updateListener();
		},
		removeListener(listener) {
			listeners.delete(listener), updateListener();
		},
		hasListener(listener) {
			return listeners.has(listener);
		}
	};
	async function get(ids) {
		let request = toArray$1(ids ?? Object.keys(defaults)).map((id) => `${prefix}${id}`), rawResponse = await browser.storage[area].get(request), response = request.map((key) => {
			let id = key.substring(prefix.length);
			return [id, rawResponse[key] ?? defaults[id]];
		});
		return logger.debug(response), ids === void 0 || Array.isArray(ids) ? Object.fromEntries(response) : response[0][1];
	}
	async function set(obj) {
		let items = objectMap(obj, (id, value) => [`${prefix}${id}`, value]);
		logger.debug("Setting:", items), await browser.storage.local.set(items);
	}
	function listener(changes, areaName) {
		if (areaName !== "local") return;
		let keys = Object.keys(changes).filter((key) => key.startsWith(prefix));
		if (!keys.length) return;
		let entries = keys.map((key) => {
			let id = key.slice(prefix.length);
			return ignoredEvents.includes(id) ? void 0 : [id, changes[key].newValue];
		}).filter(notUndefined);
		if (entries.length) {
			logger.debug("Change:", entries);
			let change = Object.fromEntries(entries);
			listeners.forEach((l) => l(change));
		}
	}
	function updateListener() {
		listeners.size === 0 && onChanged.hasListener(listener) ? onChanged.removeListener(listener) : onChanged.hasListener(listener) || onChanged.addListener(listener);
	}
}
createStorage({
	area: "local",
	name: "Cache",
	prefix: "cache.",
	defaults: { chapterDates: {} }
});
//#endregion
//#region src/common/data.ts
var TagType = function(TagType) {
	return TagType.Rating = "r", TagType.ArchiveWarning = "w", TagType.Category = "c", TagType.Fandom = "f", TagType.Relationship = "R", TagType.Character = "C", TagType.Freeform = "F", TagType;
}({});
Object.defineProperties(TagType, {
	values: {
		enumerable: !1,
		value() {
			return Object.values(TagType);
		}
	},
	toDisplayString: {
		enumerable: !1,
		value(type) {
			switch (type) {
				case "r": return "Rating";
				case "w": return "Archive Warning";
				case "c": return "Category";
				case "f": return "Fandom";
				case "R": return "Relationship";
				case "C": return "Character";
				case "F": return "Additional Tags";
			}
		}
	},
	toCSSClass: {
		enumerable: !1,
		value(type) {
			switch (type) {
				case "r": return "rating";
				case "c": return "category";
				case "w": return "warnings";
				case "f": return "fandoms";
				case "R": return "relationships";
				case "C": return "characters";
				case "F": return "freeforms";
			}
		}
	}
});
//#endregion
//#region src/common/options.ts
var options = createStorage({
	area: "local",
	name: "Options",
	prefix: "option.",
	ignoredEvents: ["theme", "user"],
	defaults: {
		showTotalTime: !0,
		showTotalFinish: !0,
		showChapterWords: !0,
		showChapterTime: !0,
		showChapterFinish: !0,
		showChapterDate: !0,
		wordsPerMinute: 200,
		showKudosHitsRatio: !0,
		hideShowReason: !0,
		hideCrossovers: {
			enabled: !0,
			maxFandoms: 7
		},
		hideLanguages: {
			enabled: !1,
			show: []
		},
		hideAuthors: {
			enabled: !1,
			filters: []
		},
		hideTags: {
			enabled: !1,
			filters: []
		},
		styleWidthEnabled: !0,
		styleWidth: 40,
		showStatsColumns: !0,
		forceAlignment: null,
		theme: {
			chosen: "inherit",
			current: "light"
		},
		user: {},
		verbose: !1
	}
}), SVG_TAGS = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view".split(","), isSVGTag = (tag) => SVG_TAGS.includes(tag), IS_NON_DIMENSIONAL = /acit|ex(?:[sgnp]|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
function isFragment(type) {
	return type === DocumentFragment;
}
function setCSSProps(element, style) {
	for (let [name, value] of Object.entries(style)) name.startsWith("-") ? element.style.setProperty(name, value) : typeof value == "number" && !IS_NON_DIMENSIONAL.test(name) ? element.style[name] = `${value}px` : element.style[name] = value;
}
function create(type) {
	return type instanceof HTMLElement || type instanceof SVGElement ? type.cloneNode(!0) : typeof type == "string" ? isSVGTag(type) ? document.createElementNS("http://www.w3.org/2000/svg", type) : document.createElement(type) : isFragment(type) ? document.createDocumentFragment() : type(type.defaultProps);
}
function setAttribute(element, name, value) {
	value != null && element.setAttribute(name, value);
}
function addChildren(parent, children) {
	for (let child of children) child instanceof Node ? parent.appendChild(child) : Array.isArray(child) ? addChildren(parent, child) : typeof child != "boolean" && child != null && parent.appendChild(document.createTextNode(child));
}
var booleanishAttributes = new Set([
	"contentEditable",
	"draggable",
	"spellCheck",
	"value",
	"autoReverse",
	"externalResourcesRequired",
	"focusable",
	"preserveAlpha"
]);
function h(type, attributes, ...children) {
	let element = create(type);
	if (addChildren(element, children), element instanceof DocumentFragment || !attributes) return element;
	for (let [name, value] of Object.entries(attributes)) if (name === "htmlFor" && (name = "for"), name === "class" || name === "className") setAttribute(element, "class", `${element.getAttribute("class") ?? ""} ${String(value)}`.trim());
	else if (name === "style" && value instanceof Object) setCSSProps(element, value);
	else if (name.startsWith("on")) {
		let eventName = name.slice(2).toLowerCase().replace(/^-/, "");
		element.addEventListener(eventName, value);
	} else name !== "key" && (booleanishAttributes.has(name) || value !== !1) && setAttribute(element, name, value === !0 ? "" : value);
	return element;
}
var React = {
	createElement: h,
	Fragment: typeof DocumentFragment == "function" ? DocumentFragment : () => {}
}, createElement = h, close_circle_default = createElement("svg", {
	viewBox: "0 0 24 24",
	width: "1.2em",
	height: "1.2em"
}, createElement("g", {
	fill: "none",
	stroke: "currentColor",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"stroke-width": "2"
}, createElement("path", {
	"stroke-dasharray": "60",
	d: "M3 12c0 -4.97 4.03 -9 9 -9c4.97 0 9 4.03 9 9c0 4.97 -4.03 9 -9 9c-4.97 0 -9 -4.03 -9 -9Z"
}, createElement("animate", {
	fill: "freeze",
	attributeName: "stroke-dashoffset",
	dur: "0.6s",
	values: "60;0"
})), createElement("path", {
	"stroke-dasharray": "8",
	"stroke-dashoffset": "8",
	d: "M12 12l4 4M12 12l-4 -4M12 12l-4 4M12 12l4 -4"
}, createElement("animate", {
	fill: "freeze",
	attributeName: "stroke-dashoffset",
	begin: "0.6s",
	dur: "0.2s",
	to: "0"
})))), confirm_default = createElement("svg", {
	viewBox: "0 0 24 24",
	width: "1.2em",
	height: "1.2em"
}, createElement("path", {
	fill: "none",
	stroke: "currentColor",
	"stroke-dasharray": "26",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"stroke-width": "2",
	d: "M5 11l6 6l10 -10"
}, createElement("animate", {
	fill: "freeze",
	attributeName: "stroke-dashoffset",
	dur: "0.6s",
	values: "26;0"
}))), toast_default = ".container{--stack-gap:10px;--safe-area-gap:env(safe-area-inset-bottom);--toast-bg:#fff;--toast-fg:#000;--toast-border-color:#eaeaea;--toast-width:320px;bottom:calc(var(--safe-area-gap,0px) + 20px);z-index:5000;font-size:14px;position:fixed;right:20px;@media (width<=440px){&{--toast-width:90vw;right:5vw}}& .toast{width:var(--toast-width);opacity:0;transition:all .4s;position:absolute;bottom:0;right:0;transform:translateY(20px);& .inner{box-sizing:border-box;border:1px solid var(--toast-border-color);color:var(--toast-fg);background-color:var(--toast-bg);height:var(--height);border-radius:5px;align-items:center;padding:12px;transition:all .25s;display:flex;box-shadow:0 5px 10px #0006;& .icon{margin-right:10px}}&:after{content:\"\";background:0 0;width:100%;height:1000px;position:absolute;top:100%;left:0;right:0}&.toast-1{opacity:1;transform:translate(0)}&:not(:last-child){--i:calc(var(--index) - 1);transform:translate(0, calc(1px - (var(--stack-gap) * var(--i)))) scale(calc(1 - .05 * var(--i)));opacity:1;& .inner{height:var(--front-height)}}&.toast-4{opacity:0}}}.container:hover .toast{transform:translate(0, calc(var(--hover-offset-y) - var(--stack-gap) * (var(--index) - 1)));& .inner{height:var(--height)}}", toastContainer = null, instances = new Set();
function getContainer() {
	if (toastContainer) return toastContainer;
	let wrapper = React.createElement("div", null), shadow = wrapper.attachShadow({ mode: "open" }), sheet = new CSSStyleSheet();
	return sheet.replaceSync(toast_default), "wrappedJSObject" in shadow ? shadow.wrappedJSObject.adoptedStyleSheets.push(sheet) : shadow.adoptedStyleSheets = [sheet], toastContainer = React.createElement("div", {
		class: "container",
		onMouseEnter: () => instances.forEach((toast) => toast.stop()),
		onMouseLeave: () => instances.forEach((toast) => toast.start())
	}), shadow.appendChild(toastContainer), document.body.appendChild(wrapper), toastContainer;
}
var Toast = class {
	constructor(message, { timeout = 5e3, type } = {}) {
		this.timeoutId = null, this.el = React.createElement("div", {
			class: "toast",
			"data-type": type,
			"aria-live": "polite",
			"aria-atomic": "true",
			"aria-role": "alert"
		}, React.createElement("div", { class: "inner" }, type && React.createElement("div", { class: "icon" }, type === "success" ? React.createElement(confirm_default, null) : React.createElement(close_circle_default, null)), React.createElement("div", { class: "text" }, message))), this.timeout = timeout, this.type = type, instances.add(this);
	}
	show() {
		getContainer().appendChild(this.el), this.start(), setTimeout(sortToast, 50);
	}
	hide() {
		let { el } = this;
		el && (el.style.opacity = "0", el.style.visibility = "hidden", el.style.transform = "translateY(10px)", this.stop(), setTimeout(() => {
			getContainer().removeChild(el), instances.delete(this), sortToast();
		}, 150));
	}
	stop() {
		this.timeoutId !== null && globalThis.clearTimeout(this.timeoutId);
	}
	start() {
		this.timeoutId = globalThis.setTimeout(() => this.hide(), this.timeout);
	}
};
function toast(message, options) {
	new Toast(message, options).show();
}
function sortToast() {
	let toasts = Array.from(instances).reverse().slice(0, 4), heights = [];
	toasts.forEach((toast, index) => {
		let sortIndex = index + 1, el = toast.el, height = +(el.getAttribute("data-height") || 0) || el.clientHeight;
		if (heights.push(height), el.className = `toast toast-${sortIndex}`, el.dataset.height = `${height}`, el.style.setProperty("--index", `${sortIndex}`), el.style.setProperty("--height", `${height}px`), el.style.setProperty("--front-height", `${heights[0]}px`), sortIndex > 1) {
			let hoverOffsetY = heights.slice(0, sortIndex - 1).reduce((res, next) => res += next, 0);
			el.style.setProperty("--hover-offset-y", `-${hoverOffsetY}px`);
		} else el.style.removeProperty("--hover-offset-y");
	});
}
//#endregion
//#region src/common/utils.ts
var DEFAULT_BASE_URL = "https://archiveofourown.org";
function getArchiveLink(path) {
	return new URL(path, DEFAULT_BASE_URL).href;
}
async function fetchAndParseDocument(...args) {
	return parseDocument(await safeFetch(...args));
}
async function safeFetch(...args) {
	let res = await globalThis.fetch(...args);
	if (!res || res.status !== 200) throw Error("Status was not 200 OK");
	return res;
}
async function parseDocument(response) {
	let text = await response.text(), doc = new DOMParser().parseFromString(text, "text/html");
	return doc.querySelector("meta[name=\"csrf-token\"]")?.content, doc;
}
function saveAs(blob, name) {
	let a = document.createElementNS("http://www.w3.org/1999/xhtml", "a");
	a.download = name, a.rel = "noopener", a.href = URL.createObjectURL(blob), a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 40 * 1e3);
}
function deepToRaw(input) {
	return Array.isArray(input) ? input.map((item) => deepToRaw(item)) : isRef(input) || isReactive(input) || isProxy(input) ? deepToRaw(toRaw(input)) : input && typeof input == "object" ? objectMap(input, (k, v) => [k, deepToRaw(v)]) : input;
}
//#endregion
//#region src/common/index.ts
var manifest = browser.runtime.getManifest();
createLogger(`${manifest.short_name} v${manifest.version}`, "display: inline-block; background-color: #e0005a; color: #ffffff; font-weight: bold; padding: 1px 3px; border-radius: 3px;").info();
//#endregion
//#region node_modules/.pnpm/ohash@2.0.11/node_modules/ohash/dist/shared/ohash.D__AXeF1.mjs
function serialize(o) {
	return typeof o == "string" ? `'${o}'` : new c().serialize(o);
}
var c = function() {
	class o {
		#t = new Map();
		compare(t, r) {
			let e = typeof t, n = typeof r;
			return e === "string" && n === "string" ? t.localeCompare(r) : e === "number" && n === "number" ? t - r : String.prototype.localeCompare.call(this.serialize(t, !0), this.serialize(r, !0));
		}
		serialize(t, r) {
			if (t === null) return "null";
			switch (typeof t) {
				case "string": return r ? t : `'${t}'`;
				case "bigint": return `${t}n`;
				case "object": return this.$object(t);
				case "function": return this.$function(t);
			}
			return String(t);
		}
		serializeObject(t) {
			let r = Object.prototype.toString.call(t);
			if (r !== "[object Object]") return this.serializeBuiltInType(r.length < 10 ? `unknown:${r}` : r.slice(8, -1), t);
			let e = t.constructor, n = e === Object || e === void 0 ? "" : e.name;
			if (n !== "" && globalThis[n] === e) return this.serializeBuiltInType(n, t);
			if (typeof t.toJSON == "function") {
				let i = t.toJSON();
				return n + (typeof i == "object" && i ? this.$object(i) : `(${this.serialize(i)})`);
			}
			return this.serializeObjectEntries(n, Object.entries(t));
		}
		serializeBuiltInType(t, r) {
			let e = this["$" + t];
			if (e) return e.call(this, r);
			if (typeof r?.entries == "function") return this.serializeObjectEntries(t, r.entries());
			throw Error(`Cannot serialize ${t}`);
		}
		serializeObjectEntries(t, r) {
			let e = Array.from(r).sort((i, a) => this.compare(i[0], a[0])), n = `${t}{`;
			for (let i = 0; i < e.length; i++) {
				let [a, l] = e[i];
				n += `${this.serialize(a, !0)}:${this.serialize(l)}`, i < e.length - 1 && (n += ",");
			}
			return n + "}";
		}
		$object(t) {
			let r = this.#t.get(t);
			return r === void 0 && (this.#t.set(t, `#${this.#t.size}`), r = this.serializeObject(t), this.#t.set(t, r)), r;
		}
		$function(t) {
			let r = Function.prototype.toString.call(t);
			return r.slice(-15) === "[native code] }" ? `${t.name || ""}()[native]` : `${t.name}(${t.length})${r.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(t) {
			let r = "[";
			for (let e = 0; e < t.length; e++) r += this.serialize(t[e]), e < t.length - 1 && (r += ",");
			return r + "]";
		}
		$Date(t) {
			try {
				return `Date(${t.toISOString()})`;
			} catch {
				return "Date(null)";
			}
		}
		$ArrayBuffer(t) {
			return `ArrayBuffer[${new Uint8Array(t).join(",")}]`;
		}
		$Set(t) {
			return `Set${this.$Array(Array.from(t).sort((r, e) => this.compare(r, e)))}`;
		}
		$Map(t) {
			return this.serializeObjectEntries("Map", t.entries());
		}
	}
	for (let s of [
		"Error",
		"RegExp",
		"URL"
	]) o.prototype["$" + s] = function(t) {
		return `${s}(${t})`;
	};
	for (let s of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) o.prototype["$" + s] = function(t) {
		return `${s}[${t.join(",")}]`;
	};
	for (let s of ["BigInt64Array", "BigUint64Array"]) o.prototype["$" + s] = function(t) {
		return `${s}[${t.join("n,")}${t.length > 0 ? "n" : ""}]`;
	};
	return o;
}();
function isEqual(object1, object2) {
	return object1 === object2 || serialize(object1) === serialize(object2);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/arrays.js
function findValuesBetween(array, start, end) {
	let startIndex = array.findIndex((i) => isEqual(i, start)), endIndex = array.findIndex((i) => isEqual(i, end));
	if (startIndex === -1 || endIndex === -1) return [];
	let [minIndex, maxIndex] = [startIndex, endIndex].sort((a, b) => a - b);
	return array.slice(minIndex, maxIndex + 1);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/clamp.js
function clamp$1(value, min = -Infinity, max = Infinity) {
	return Math.min(max, Math.max(min, value));
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/createContext.js
function createContext$1(providerComponentName, contextName) {
	let symbolDescription = typeof providerComponentName == "string" && !contextName ? `${providerComponentName}Context` : contextName, injectionKey = Symbol(symbolDescription);
	return [(fallback) => {
		let context = inject(injectionKey, fallback);
		if (context || context === null) return context;
		throw Error(`Injection \`${injectionKey.toString()}\` not found. Component must be used within ${Array.isArray(providerComponentName) ? `one of the following components: ${providerComponentName.join(", ")}` : `\`${providerComponentName}\``}`);
	}, (contextValue) => (provide(injectionKey, contextValue), contextValue)];
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/getActiveElement.js
function getActiveElement() {
	let activeElement = document.activeElement;
	if (activeElement == null) return null;
	for (; activeElement != null && activeElement.shadowRoot != null && activeElement.shadowRoot.activeElement != null;) activeElement = activeElement.shadowRoot.activeElement;
	return activeElement;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function handleAndDispatchCustomEvent(name, handler, detail) {
	let target = detail.originalEvent.target, event = new CustomEvent(name, {
		bubbles: !1,
		cancelable: !0,
		detail
	});
	handler && target.addEventListener(name, handler, { once: !0 }), target.dispatchEvent(event);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/nullish.js
function isNullish(value) {
	return value == null;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/isValueEqualOrExist.js
function isValueEqualOrExist(base, current) {
	return isNullish(base) ? !1 : Array.isArray(base) ? base.some((val) => isEqual(val, current)) : isEqual(base, current);
}
//#endregion
//#region node_modules/.pnpm/@vueuse+shared@14.3.0_vue@3.5.38_typescript@6.0.3_/node_modules/@vueuse/shared/dist/index.js
function tryOnScopeDispose(fn, failSilently) {
	return getCurrentScope() ? (onScopeDispose(fn, failSilently), !0) : !1;
}
function createEventHook() {
	let fns = new Set(), off = (fn) => {
		fns.delete(fn);
	};
	return {
		on: (fn) => {
			fns.add(fn);
			let offFn = () => off(fn);
			return tryOnScopeDispose(offFn), { off: offFn };
		},
		off,
		trigger: (...args) => Promise.all(Array.from(fns).map((fn) => fn(...args))),
		clear: () => {
			fns.clear();
		}
	};
}
function createGlobalState(stateFactory) {
	let initialized = !1, state, scope = effectScope(!0);
	return ((...args) => (initialized ||= (state = scope.run(() => stateFactory(...args)), !0), state));
}
var isClient = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var isDef = (val) => val !== void 0, notNullish = (val) => val != null, toString = Object.prototype.toString, isObject$1 = (val) => toString.call(val) === "[object Object]", noop = () => {}, hasOwn = (val, key) => Object.hasOwn(val, key), isIOS = getIsIOS();
function getIsIOS() {
	var _window, _window2;
	return isClient && !!(!((_window = window) == null || (_window = _window.navigator) == null) && _window.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((_window2 = window) == null || (_window2 = _window2.navigator) == null ? void 0 : _window2.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
function cacheStringFunction(fn) {
	let cache = Object.create(null);
	return ((str) => cache[str] || (cache[str] = fn(str)));
}
var camelizeRE = /-(\w)/g, camelize = cacheStringFunction((str) => str.replace(camelizeRE, (_, c) => c ? c.toUpperCase() : ""));
function getLifeCycleTarget(target) {
	return target || getCurrentInstance();
}
function createSharedComposable(composable) {
	if (!isClient) return composable;
	let subscribers = 0, state, scope, dispose = () => {
		--subscribers, scope && subscribers <= 0 && (scope.stop(), state = void 0, scope = void 0);
	};
	return ((...args) => (subscribers += 1, scope || (scope = effectScope(!0), state = scope.run(() => composable(...args))), tryOnScopeDispose(dispose), state));
}
function extendRef(ref, extend, { enumerable = !1, unwrap = !0 } = {}) {
	for (let [key, value] of Object.entries(extend)) key !== "value" && (isRef(value) && unwrap ? Object.defineProperty(ref, key, {
		get() {
			return value.value;
		},
		set(v) {
			value.value = v;
		},
		enumerable
	}) : Object.defineProperty(ref, key, {
		value,
		enumerable
	}));
	return ref;
}
function makeDestructurable(obj, arr) {
	if (typeof Symbol < "u") {
		let clone = { ...obj };
		return Object.defineProperty(clone, Symbol.iterator, {
			enumerable: !1,
			value() {
				let index = 0;
				return { next: () => ({
					value: arr[index++],
					done: index > arr.length
				}) };
			}
		}), clone;
	} else return Object.assign([...arr], obj);
}
function toReactive(objectRef) {
	return reactive(isRef(objectRef) ? new Proxy({}, {
		get(_, p, receiver) {
			return unref(Reflect.get(objectRef.value, p, receiver));
		},
		set(_, p, value) {
			return isRef(objectRef.value[p]) && !isRef(value) ? objectRef.value[p].value = value : objectRef.value[p] = value, !0;
		},
		deleteProperty(_, p) {
			return Reflect.deleteProperty(objectRef.value, p);
		},
		has(_, p) {
			return Reflect.has(objectRef.value, p);
		},
		ownKeys() {
			return Object.keys(objectRef.value);
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		}
	}) : objectRef);
}
function reactiveComputed(fn) {
	return toReactive(computed(fn));
}
function reactiveOmit(obj, ...keys) {
	let flatKeys = keys.flat(), predicate = flatKeys[0];
	return reactiveComputed(() => Object.fromEntries(typeof predicate == "function" ? Object.entries(toRefs(obj)).filter(([k, v]) => !predicate(toValue$1(v), k)) : Object.entries(toRefs(obj)).filter((e) => !flatKeys.includes(e[0]))));
}
function refAutoReset(defaultValue, afterMs = 1e4) {
	return customRef((track, trigger) => {
		let value = toValue$1(defaultValue), timer, resetAfter = () => setTimeout(() => {
			value = toValue$1(defaultValue), trigger();
		}, toValue$1(afterMs));
		return tryOnScopeDispose(() => {
			clearTimeout(timer);
		}), {
			get() {
				return track(), value;
			},
			set(newValue) {
				value = newValue, trigger(), clearTimeout(timer), timer = resetAfter();
			}
		};
	});
}
function tryOnBeforeUnmount(fn, target) {
	getLifeCycleTarget(target) && onBeforeUnmount(fn, target);
}
function tryOnMounted(fn, sync = !0, target) {
	getLifeCycleTarget(target) ? onMounted(fn, target) : sync ? fn() : nextTick(fn);
}
function useTimeoutFn(cb, interval, options = {}) {
	let { immediate = !0, immediateCallback = !1 } = options, isPending = shallowRef(!1), timer;
	function clear() {
		timer &&= (clearTimeout(timer), void 0);
	}
	function stop() {
		isPending.value = !1, clear();
	}
	function start(...args) {
		immediateCallback && cb(), clear(), isPending.value = !0, timer = setTimeout(() => {
			isPending.value = !1, timer = void 0, cb(...args);
		}, toValue$1(interval));
	}
	return immediate && (isPending.value = !0, isClient && start()), tryOnScopeDispose(stop), {
		isPending: shallowReadonly(isPending),
		start,
		stop
	};
}
function watchImmediate(source, cb, options) {
	return watch(source, cb, {
		...options,
		immediate: !0
	});
}
function whenever(source, cb, options) {
	let stop = watch(source, (v, ov, onInvalidate) => {
		v && (options?.once && nextTick(() => stop()), cb(v, ov, onInvalidate));
	}, {
		...options,
		once: !1
	});
	return stop;
}
//#endregion
//#region node_modules/.pnpm/@vueuse+core@14.3.0_vue@3.5.38_typescript@6.0.3_/node_modules/@vueuse/core/dist/index.js
function createReusableTemplate(options = {}) {
	let { inheritAttrs = !0, name = "ReusableTemplate" } = options, render = shallowRef(), define = defineComponent({
		name: `${name}.define`,
		setup(_, { slots }) {
			return () => {
				render.value = slots.default;
			};
		}
	}), reuse = defineComponent({
		inheritAttrs,
		name: `${name}.reuse`,
		props: options.props,
		setup(props, { attrs, slots }) {
			return () => {
				if (!render.value) throw Error("[VueUse] Failed to find the definition of reusable template");
				let vnode = render.value?.call(render, {
					...options.props == null ? keysToCamelKebabCase(attrs) : props,
					$slots: slots
				});
				return inheritAttrs && vnode?.length === 1 ? vnode[0] : vnode;
			};
		}
	});
	return makeDestructurable({
		define,
		reuse
	}, [define, reuse]);
}
function keysToCamelKebabCase(obj) {
	let newObj = {};
	for (let key in obj) newObj[camelize(key)] = obj[key];
	return newObj;
}
var defaultWindow = isClient ? window : void 0, defaultDocument = isClient ? window.document : void 0;
isClient && window.navigator, isClient && window.location;
function unrefElement(elRef) {
	let plain = toValue$1(elRef);
	return plain?.$el ?? plain;
}
function useEventListener(...args) {
	let register = (el, event, listener, options) => (el.addEventListener(event, listener, options), () => el.removeEventListener(event, listener, options)), firstParamTargets = computed(() => {
		let test = toArray(toValue$1(args[0])).filter((e) => e != null);
		return test.every((e) => typeof e != "string") ? test : void 0;
	});
	return watchImmediate(() => [
		firstParamTargets.value?.map((e) => unrefElement(e)) ?? [defaultWindow].filter((e) => e != null),
		toArray(toValue$1(firstParamTargets.value ? args[1] : args[0])),
		toArray(unref(firstParamTargets.value ? args[2] : args[1])),
		toValue$1(firstParamTargets.value ? args[3] : args[2])
	], ([raw_targets, raw_events, raw_listeners, raw_options], _, onCleanup) => {
		if (!raw_targets?.length || !raw_events?.length || !raw_listeners?.length) return;
		let optionsClone = isObject$1(raw_options) ? { ...raw_options } : raw_options, cleanups = raw_targets.flatMap((el) => raw_events.flatMap((event) => raw_listeners.map((listener) => register(el, event, listener, optionsClone))));
		onCleanup(() => {
			cleanups.forEach((fn) => fn());
		});
	}, { flush: "post" });
}
function useMounted() {
	let isMounted = shallowRef(!1), instance = getCurrentInstance();
	return instance && onMounted(() => {
		isMounted.value = !0;
	}, instance), isMounted;
}
function useSupported(callback) {
	let isMounted = useMounted();
	return computed(() => (isMounted.value, !!callback()));
}
function createKeyPredicate(keyFilter) {
	return typeof keyFilter == "function" ? keyFilter : typeof keyFilter == "string" ? (event) => event.key === keyFilter : Array.isArray(keyFilter) ? (event) => keyFilter.includes(event.key) : () => !0;
}
function onKeyStroke(...args) {
	let key, handler, options = {};
	args.length === 3 ? (key = args[0], handler = args[1], options = args[2]) : args.length === 2 ? typeof args[1] == "object" ? (key = !0, handler = args[0], options = args[1]) : (key = args[0], handler = args[1]) : (key = !0, handler = args[0]);
	let { target = defaultWindow, eventName = "keydown", passive = !1, dedupe = !1 } = options, predicate = createKeyPredicate(key);
	return useEventListener(target, eventName, (e) => {
		e.repeat && toValue$1(dedupe) || predicate(e) && handler(e);
	}, passive);
}
function cloneFnJSON(source) {
	return JSON.parse(JSON.stringify(source));
}
function useResizeObserver(target, callback, options = {}) {
	let { window = defaultWindow, ...observerOptions } = options, observer, isSupported = useSupported(() => window && "ResizeObserver" in window), cleanup = () => {
		observer &&= (observer.disconnect(), void 0);
	}, stopWatch = watch(computed(() => {
		let _targets = toValue$1(target);
		return Array.isArray(_targets) ? _targets.map((el) => unrefElement(el)) : [unrefElement(_targets)];
	}), (els) => {
		if (cleanup(), isSupported.value && window) {
			observer = new ResizeObserver(callback);
			for (let _el of els) _el && observer.observe(_el, observerOptions);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), stop = () => {
		cleanup(), stopWatch();
	};
	return tryOnScopeDispose(stop), {
		isSupported,
		stop
	};
}
function useElementSize(target, initialSize = {
	width: 0,
	height: 0
}, options = {}) {
	let { window = defaultWindow, box = "content-box" } = options, isSVG = computed(() => {
		var _unrefElement;
		return (_unrefElement = unrefElement(target)) == null || (_unrefElement = _unrefElement.namespaceURI) == null ? void 0 : _unrefElement.includes("svg");
	}), width = shallowRef(initialSize.width), height = shallowRef(initialSize.height), { stop: stop1 } = useResizeObserver(target, ([entry]) => {
		let boxSize = box === "border-box" ? entry.borderBoxSize : box === "content-box" ? entry.contentBoxSize : entry.devicePixelContentBoxSize;
		if (window && isSVG.value) {
			let $elem = unrefElement(target);
			if ($elem) {
				let rect = $elem.getBoundingClientRect();
				width.value = rect.width, height.value = rect.height;
			}
		} else if (boxSize) {
			let formatBoxSize = toArray(boxSize);
			width.value = formatBoxSize.reduce((acc, { inlineSize }) => acc + inlineSize, 0), height.value = formatBoxSize.reduce((acc, { blockSize }) => acc + blockSize, 0);
		} else width.value = entry.contentRect.width, height.value = entry.contentRect.height;
	}, options);
	tryOnMounted(() => {
		let ele = unrefElement(target);
		ele && (width.value = "offsetWidth" in ele ? ele.offsetWidth : initialSize.width, height.value = "offsetHeight" in ele ? ele.offsetHeight : initialSize.height);
	});
	let stop2 = watch(() => unrefElement(target), (ele) => {
		width.value = ele ? initialSize.width : 0, height.value = ele ? initialSize.height : 0;
	});
	function stop() {
		stop1(), stop2();
	}
	return {
		width,
		height,
		stop
	};
}
function useIntersectionObserver(target, callback, options = {}) {
	let { root, rootMargin, threshold = 0, window = defaultWindow, immediate = !0 } = options, isSupported = useSupported(() => window && "IntersectionObserver" in window), targets = computed(() => toArray(toValue$1(target)).map(unrefElement).filter(notNullish)), cleanup = noop, isActive = shallowRef(immediate), stopWatch = isSupported.value ? watch(() => [
		targets.value,
		unrefElement(root),
		toValue$1(rootMargin),
		isActive.value
	], ([targets, root, rootMargin]) => {
		if (cleanup(), !isActive.value || !targets.length) return;
		let observer = new IntersectionObserver(callback, {
			root: unrefElement(root),
			rootMargin,
			threshold
		});
		targets.forEach((el) => el && observer.observe(el)), cleanup = () => {
			observer.disconnect(), cleanup = noop;
		};
	}, {
		immediate,
		flush: "post"
	}) : noop, stop = () => {
		cleanup(), stopWatch(), isActive.value = !1;
	};
	return tryOnScopeDispose(stop), {
		isSupported,
		isActive,
		pause() {
			cleanup(), isActive.value = !1;
		},
		resume() {
			isActive.value = !0;
		},
		stop
	};
}
var DEFAULT_OPTIONS = {
	multiple: !0,
	accept: "*",
	reset: !1,
	directory: !1
};
function prepareInitialFiles(files) {
	if (!files) return null;
	if (files instanceof FileList) return files;
	let dt = new DataTransfer();
	for (let file of files) dt.items.add(file);
	return dt.files;
}
function useFileDialog(options = {}) {
	let { document = defaultDocument } = options, files = ref(prepareInitialFiles(options.initialFiles)), { on: onChange, trigger: changeTrigger } = createEventHook(), { on: onCancel, trigger: cancelTrigger } = createEventHook(), inputRef = computed(() => {
		let input = unrefElement(options.input) ?? (document ? document.createElement("input") : void 0);
		return input && (input.type = "file", input.onchange = (event) => {
			files.value = event.target.files, changeTrigger(files.value);
		}, input.oncancel = () => {
			cancelTrigger();
		}), input;
	}), reset = () => {
		files.value = null, inputRef.value && inputRef.value.value && (inputRef.value.value = "", changeTrigger(null));
	}, applyOptions = (options) => {
		let el = inputRef.value;
		el && (el.multiple = toValue$1(options.multiple), el.accept = toValue$1(options.accept), el.webkitdirectory = toValue$1(options.directory), hasOwn(options, "capture") && (el.capture = toValue$1(options.capture)));
	};
	return watchEffect(() => {
		applyOptions(options);
	}), {
		files: readonly(files),
		open: (localOptions) => {
			let el = inputRef.value;
			if (!el) return;
			let mergedOptions = {
				...DEFAULT_OPTIONS,
				...options,
				...localOptions
			};
			applyOptions(mergedOptions), toValue$1(mergedOptions.reset) && reset(), el.click();
		},
		reset,
		onCancel,
		onChange
	};
}
function useVModel(props, key, emit, options = {}) {
	var _vm$$emit, _vm$proxy;
	let { clone = !1, passive = !1, eventName, deep = !1, defaultValue, shouldEmit } = options, vm = getCurrentInstance(), _emit = emit || vm?.emit || (vm == null || (_vm$$emit = vm.$emit) == null ? void 0 : _vm$$emit.bind(vm)) || (vm == null || (_vm$proxy = vm.proxy) == null || (_vm$proxy = _vm$proxy.$emit) == null ? void 0 : _vm$proxy.bind(vm?.proxy)), event = eventName;
	key ||= "modelValue", event ||= `update:${key.toString()}`;
	let cloneFn = (val) => clone ? typeof clone == "function" ? clone(val) : cloneFnJSON(val) : val, getValue = () => isDef(props[key]) ? cloneFn(props[key]) : defaultValue, triggerEmit = (value) => {
		shouldEmit ? shouldEmit(value) && _emit(event, value) : _emit(event, value);
	};
	if (passive) {
		let proxy = ref(getValue()), isUpdating = !1;
		return watch(() => props[key], (v) => {
			isUpdating || (isUpdating = !0, proxy.value = cloneFn(v), nextTick(() => isUpdating = !1));
		}), watch(proxy, (v) => {
			!isUpdating && (v !== props[key] || deep) && triggerEmit(v);
		}, { deep }), proxy;
	} else return computed({
		get() {
			return getValue();
		},
		set(value) {
			triggerEmit(value);
		}
	});
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/renderSlotFragments.js
function renderSlotFragments(children) {
	return children ? children.flatMap((child) => child.type === Fragment$1 ? renderSlotFragments(child.children) : [child]) : [];
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useArrowNavigation.js
var ignoredElement = ["INPUT", "TEXTAREA"];
function useArrowNavigation(e, currentElement, parentElement, options = {}) {
	if (!currentElement || options.enableIgnoredElement && ignoredElement.includes(currentElement.nodeName)) return null;
	let { arrowKeyOptions = "both", attributeName = "[data-reka-collection-item]", itemsArray = [], loop = !0, dir = "ltr", preventScroll = !0, focus = !1 } = options, [right, left, up, down, home, end] = [
		e.key === "ArrowRight",
		e.key === "ArrowLeft",
		e.key === "ArrowUp",
		e.key === "ArrowDown",
		e.key === "Home",
		e.key === "End"
	], goingVertical = up || down, goingHorizontal = right || left;
	if (!home && !end && (!goingVertical && !goingHorizontal || arrowKeyOptions === "vertical" && goingHorizontal || arrowKeyOptions === "horizontal" && goingVertical)) return null;
	let allCollectionItems = parentElement ? Array.from(parentElement.querySelectorAll(attributeName)) : itemsArray;
	if (!allCollectionItems.length) return null;
	preventScroll && e.preventDefault();
	let item = null;
	return goingHorizontal || goingVertical ? item = findNextFocusableElement(allCollectionItems, currentElement, {
		goForward: goingVertical ? down : dir === "ltr" ? right : left,
		loop
	}) : home ? item = allCollectionItems.at(0) || null : end && (item = allCollectionItems.at(-1) || null), focus && item?.focus(), item;
}
function findNextFocusableElement(elements, currentElement, options, iterations = elements.includes(currentElement) ? elements.length : elements.length + 1) {
	if (--iterations === 0) return null;
	let index = elements.indexOf(currentElement), newIndex;
	if (newIndex = index === -1 ? options.goForward ? 0 : elements.length - 1 : options.goForward ? index + 1 : index - 1, !options.loop && (newIndex < 0 || newIndex >= elements.length)) return null;
	let candidate = elements[(newIndex + elements.length) % elements.length];
	return candidate ? candidate.hasAttribute("disabled") && candidate.getAttribute("disabled") !== "false" ? findNextFocusableElement(elements, candidate, options, iterations) : candidate : null;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [injectConfigProviderContext, provideConfigProviderContext] = createContext$1("ConfigProvider");
//#endregion
//#region node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs
function isPlainObject(value) {
	if (typeof value != "object" || !value) return !1;
	let prototype = Object.getPrototypeOf(value);
	return prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null || Symbol.iterator in value ? !1 : Symbol.toStringTag in value ? Object.prototype.toString.call(value) === "[object Module]" : !0;
}
function _defu(baseObject, defaults, namespace = ".", merger) {
	if (!isPlainObject(defaults)) return _defu(baseObject, {}, namespace, merger);
	let object = { ...defaults };
	for (let key of Object.keys(baseObject)) {
		if (key === "__proto__" || key === "constructor") continue;
		let value = baseObject[key];
		value != null && (merger && merger(object, key, value, namespace) || (Array.isArray(value) && Array.isArray(object[key]) ? object[key] = [...value, ...object[key]] : isPlainObject(value) && isPlainObject(object[key]) ? object[key] = _defu(value, object[key], (namespace ? `${namespace}.` : "") + key.toString(), merger) : object[key] = value));
	}
	return object;
}
function createDefu(merger) {
	return (...arguments_) => arguments_.reduce((p, c) => _defu(p, c, "", merger), {});
}
var defu = createDefu(), useBodyLockStackCount = createSharedComposable(() => {
	let map = ref(new Map()), initialOverflow = ref(), locked = computed(() => {
		for (let value of map.value.values()) if (value) return !0;
		return !1;
	}), context = injectConfigProviderContext({ scrollBody: ref(!0) }), stopTouchMoveListener = null, resetBodyStyle = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", document.body.style.pointerEvents = "", document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = initialOverflow.value ?? "", isIOS && stopTouchMoveListener?.(), initialOverflow.value = void 0;
	};
	return watch(locked, (val, oldVal) => {
		if (!isClient) return;
		if (!val) {
			oldVal && resetBodyStyle();
			return;
		}
		initialOverflow.value === void 0 && (initialOverflow.value = document.body.style.overflow);
		let verticalScrollbarWidth = window.innerWidth - document.documentElement.clientWidth, defaultConfig = {
			padding: verticalScrollbarWidth,
			margin: 0
		}, config = context.scrollBody?.value ? typeof context.scrollBody.value == "object" ? defu({
			padding: context.scrollBody.value.padding === !0 ? verticalScrollbarWidth : context.scrollBody.value.padding,
			margin: context.scrollBody.value.margin === !0 ? verticalScrollbarWidth : context.scrollBody.value.margin
		}, defaultConfig) : defaultConfig : {
			padding: 0,
			margin: 0
		};
		verticalScrollbarWidth > 0 && (document.body.style.paddingRight = typeof config.padding == "number" ? `${config.padding}px` : String(config.padding), document.body.style.marginRight = typeof config.margin == "number" ? `${config.margin}px` : String(config.margin), document.documentElement.style.setProperty("--scrollbar-width", `${verticalScrollbarWidth}px`), document.body.style.overflow = "hidden"), isIOS && (stopTouchMoveListener = useEventListener(document, "touchmove", (e) => preventDefault(e), { passive: !1 })), nextTick(() => {
			locked.value && (document.body.style.pointerEvents = "none", document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), map;
});
function useBodyScrollLock(initialState) {
	let id = Math.random().toString(36).substring(2, 7), map = useBodyLockStackCount();
	map.value.set(id, initialState ?? !1);
	let locked = computed({
		get: () => map.value.get(id) ?? !1,
		set: (value) => map.value.set(id, value)
	});
	return tryOnBeforeUnmount(() => {
		map.value.delete(id);
	}), locked;
}
function checkOverflowScroll(ele) {
	let style = window.getComputedStyle(ele);
	if (style.overflowX === "scroll" || style.overflowY === "scroll" || style.overflowX === "auto" && ele.clientWidth < ele.scrollWidth || style.overflowY === "auto" && ele.clientHeight < ele.scrollHeight) return !0;
	{
		let parent = ele.parentNode;
		return !(parent instanceof Element) || parent.tagName === "BODY" ? !1 : checkOverflowScroll(parent);
	}
}
function preventDefault(rawEvent) {
	let e = rawEvent || window.event, _target = e.target;
	return _target instanceof Element && checkOverflowScroll(_target) ? !1 : e.touches.length > 1 ? !0 : (e.preventDefault && e.cancelable && e.preventDefault(), !1);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useComposing.js
function useComposing(onEnd) {
	let isComposing = ref(!1);
	function handleCompositionStart() {
		isComposing.value = !0;
	}
	function handleCompositionEnd(event) {
		nextTick(() => {
			isComposing.value = !1, onEnd?.(event);
		});
	}
	return {
		isComposing,
		handleCompositionStart,
		handleCompositionEnd
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useDirection.js
function useDirection(dir) {
	let context = injectConfigProviderContext({ dir: ref("ltr") });
	return computed(() => dir?.value || context.dir?.value || "ltr");
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function useEmitAsProps(emit) {
	let vm = getCurrentInstance(), events = vm?.type.emits, result = {};
	return events?.length || console.warn(`No emitted event found. Please check component: ${vm?.type.__name}`), events?.forEach((ev) => {
		result[toHandlerKey(camelize$1(ev))] = (...arg) => emit(ev, ...arg);
	}), result;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useFilter.js
function useFilter(options) {
	let computedOptions = computed(() => unref(options)), collator = computed(() => new Intl.Collator("en", {
		usage: "search",
		...computedOptions.value
	}));
	return {
		startsWith: (string, substring) => substring.length === 0 ? !0 : (string = string.normalize("NFC"), substring = substring.normalize("NFC"), collator.value.compare(string.slice(0, substring.length), substring) === 0),
		endsWith: (string, substring) => substring.length === 0 ? !0 : (string = string.normalize("NFC"), substring = substring.normalize("NFC"), collator.value.compare(string.slice(-substring.length), substring) === 0),
		contains: (string, substring) => {
			if (substring.length === 0) return !0;
			string = string.normalize("NFC"), substring = substring.normalize("NFC");
			let scan = 0, sliceLen = substring.length;
			for (; scan + sliceLen <= string.length; scan++) {
				let slice = string.slice(scan, scan + sliceLen);
				if (collator.value.compare(substring, slice) === 0) return !0;
			}
			return !1;
		}
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useFocusGuards.js
var count$1 = 0;
function useFocusGuards() {
	watchEffect((cleanupFn) => {
		if (!isClient) return;
		let edgeGuards = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", edgeGuards[0] ?? createFocusGuard()), document.body.insertAdjacentElement("beforeend", edgeGuards[1] ?? createFocusGuard()), count$1++, cleanupFn(() => {
			count$1 === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((node) => node.remove()), count$1--;
		});
	});
}
function createFocusGuard() {
	let element = document.createElement("span");
	return element.setAttribute("data-reka-focus-guard", ""), element.tabIndex = 0, element.style.outline = "none", element.style.opacity = "0", element.style.position = "fixed", element.style.pointerEvents = "none", element;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useFormControl.js
function useFormControl(el) {
	return computed(() => toValue$1(el) ? !!unrefElement(el)?.closest("form") : !0);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useForwardExpose.js
function useForwardExpose() {
	let instance = getCurrentInstance(), currentRef = ref(), currentElement = computed(() => resolveCurrentElement());
	onUpdated(() => {
		currentElement.value !== resolveCurrentElement() && triggerRef(currentRef);
	});
	function resolveCurrentElement() {
		return currentRef.value && "$el" in currentRef.value && ["#text", "#comment"].includes(currentRef.value.$el.nodeName) ? currentRef.value.$el.nextElementSibling : unrefElement(currentRef);
	}
	let localExpose = Object.assign({}, instance.exposed), ret = {};
	for (let key in instance.props) Object.defineProperty(ret, key, {
		enumerable: !0,
		configurable: !0,
		get: () => instance.props[key]
	});
	if (Object.keys(localExpose).length > 0) for (let key in localExpose) Object.defineProperty(ret, key, {
		enumerable: !0,
		configurable: !0,
		get: () => localExpose[key]
	});
	Object.defineProperty(ret, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => instance.vnode.el
	}), instance.exposed = ret;
	function forwardRef(ref$1) {
		if (currentRef.value = ref$1, ref$1 && (Object.defineProperty(ret, "$el", {
			enumerable: !0,
			configurable: !0,
			get: () => ref$1 instanceof Element ? ref$1 : ref$1.$el
		}), !(ref$1 instanceof Element) && !Object.hasOwn(ref$1, "$el"))) {
			let childExposed = ref$1.$.exposed, merged = Object.assign({}, ret);
			for (let key in childExposed) Object.defineProperty(merged, key, {
				enumerable: !0,
				configurable: !0,
				get: () => childExposed[key]
			});
			instance.exposed = merged;
		}
	}
	return {
		forwardRef,
		currentRef,
		currentElement
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useForwardProps.js
function useForwardProps(props) {
	let vm = getCurrentInstance(), defaultProps = Object.keys(vm?.type.props ?? {}).reduce((prev, curr) => {
		let defaultValue = (vm?.type.props[curr]).default;
		return defaultValue !== void 0 && (prev[curr] = defaultValue), prev;
	}, {}), refProps = toRef(props);
	return computed(() => {
		let preservedProps = {}, assignedProps = vm?.vnode.props ?? {};
		return Object.keys(assignedProps).forEach((key) => {
			preservedProps[camelize$1(key)] = assignedProps[key];
		}), Object.keys({
			...defaultProps,
			...preservedProps
		}).reduce((prev, curr) => (refProps.value[curr] !== void 0 && (prev[curr] = refProps.value[curr]), prev), {});
	});
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useForwardPropsEmits.js
function useForwardPropsEmits(props, emit) {
	let parsedProps = useForwardProps(props), emitsAsProps = emit ? useEmitAsProps(emit) : {};
	return computed(() => ({
		...parsedProps.value,
		...emitsAsProps
	}));
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useForwardScopeId.js
function useForwardScopeId() {
	let scopeId = getCurrentInstance()?.vnode?.scopeId;
	return scopeId ? { [scopeId]: "" } : {};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useGraceArea.js
function useGraceArea(triggerElement, containerElement) {
	let isPointerInTransit = refAutoReset(!1, 300);
	tryOnScopeDispose(() => {
		isPointerInTransit.value = !1;
	});
	let pointerGraceArea = ref(null), pointerExit = createEventHook();
	function handleRemoveGraceArea() {
		pointerGraceArea.value = null, isPointerInTransit.value = !1;
	}
	function handleCreateGraceArea(event, hoverTarget) {
		if (!hoverTarget) return;
		let currentTarget = event.currentTarget, exitPoint = {
			x: event.clientX,
			y: event.clientY
		}, paddedExitPoints = getPaddedExitPoints(exitPoint, getExitSideFromRect(exitPoint, currentTarget.getBoundingClientRect()), 1), hoverTargetPoints = getPointsFromRect(hoverTarget.getBoundingClientRect());
		pointerGraceArea.value = getHull([...paddedExitPoints, ...hoverTargetPoints]), isPointerInTransit.value = !0;
	}
	return watchEffect((cleanupFn) => {
		if (triggerElement.value && containerElement.value) {
			let handleTriggerLeave = (event) => handleCreateGraceArea(event, containerElement.value), handleContentLeave = (event) => handleCreateGraceArea(event, triggerElement.value);
			triggerElement.value.addEventListener("pointerleave", handleTriggerLeave), containerElement.value.addEventListener("pointerleave", handleContentLeave), cleanupFn(() => {
				triggerElement.value?.removeEventListener("pointerleave", handleTriggerLeave), containerElement.value?.removeEventListener("pointerleave", handleContentLeave);
			});
		}
	}), watchEffect((cleanupFn) => {
		if (pointerGraceArea.value) {
			let handleTrackPointerGrace = (event) => {
				if (!pointerGraceArea.value || !(event.target instanceof Element)) return;
				let target = event.target, pointerPosition = {
					x: event.clientX,
					y: event.clientY
				}, hasEnteredTarget = triggerElement.value?.contains(target) || containerElement.value?.contains(target), isPointerOutsideGraceArea = !isPointInPolygon$1(pointerPosition, pointerGraceArea.value), isAnotherGraceAreaTrigger = !!target.closest("[data-grace-area-trigger]");
				hasEnteredTarget ? handleRemoveGraceArea() : (isPointerOutsideGraceArea || isAnotherGraceAreaTrigger) && (handleRemoveGraceArea(), pointerExit.trigger());
			};
			triggerElement.value?.ownerDocument.addEventListener("pointermove", handleTrackPointerGrace), cleanupFn(() => triggerElement.value?.ownerDocument.removeEventListener("pointermove", handleTrackPointerGrace));
		}
	}), {
		isPointerInTransit,
		onPointerExit: pointerExit.on
	};
}
function getExitSideFromRect(point, rect) {
	let top = Math.abs(rect.top - point.y), bottom = Math.abs(rect.bottom - point.y), right = Math.abs(rect.right - point.x), left = Math.abs(rect.left - point.x);
	switch (Math.min(top, bottom, right, left)) {
		case left: return "left";
		case right: return "right";
		case top: return "top";
		case bottom: return "bottom";
		default: throw Error("unreachable");
	}
}
function getPaddedExitPoints(exitPoint, exitSide, padding = 5) {
	let paddedExitPoints = [];
	switch (exitSide) {
		case "top":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "bottom":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			});
			break;
		case "left":
			paddedExitPoints.push({
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "right":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			});
			break;
	}
	return paddedExitPoints;
}
function getPointsFromRect(rect) {
	let { top, right, bottom, left } = rect;
	return [
		{
			x: left,
			y: top
		},
		{
			x: right,
			y: top
		},
		{
			x: right,
			y: bottom
		},
		{
			x: left,
			y: bottom
		}
	];
}
function isPointInPolygon$1(point, polygon) {
	let { x, y } = point, inside = !1;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		let xi = polygon[i].x, yi = polygon[i].y, xj = polygon[j].x, yj = polygon[j].y;
		yi > y != yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi && (inside = !inside);
	}
	return inside;
}
function getHull(points) {
	let newPoints = points.slice();
	return newPoints.sort((a, b) => a.x < b.x ? -1 : a.x > b.x ? 1 : a.y < b.y ? -1 : +(a.y > b.y)), getHullPresorted(newPoints);
}
function getHullPresorted(points) {
	if (points.length <= 1) return points.slice();
	let upperHull = [];
	for (let i = 0; i < points.length; i++) {
		let p = points[i];
		for (; upperHull.length >= 2;) {
			let q = upperHull.at(-1), r = upperHull[upperHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) upperHull.pop();
			else break;
		}
		upperHull.push(p);
	}
	upperHull.pop();
	let lowerHull = [];
	for (let i = points.length - 1; i >= 0; i--) {
		let p = points[i];
		for (; lowerHull.length >= 2;) {
			let q = lowerHull.at(-1), r = lowerHull[lowerHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) lowerHull.pop();
			else break;
		}
		lowerHull.push(p);
	}
	return lowerHull.pop(), upperHull.length === 1 && lowerHull.length === 1 && upperHull[0].x === lowerHull[0].x && upperHull[0].y === lowerHull[0].y ? upperHull : upperHull.concat(lowerHull);
}
//#endregion
//#region node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var getDefaultParent = function(originalTarget) {
	return typeof document > "u" ? null : (Array.isArray(originalTarget) ? originalTarget[0] : originalTarget).ownerDocument.body;
}, counterMap = new WeakMap(), uncontrolledNodes = new WeakMap(), markerMap = {}, lockCount = 0, unwrapHost = function(node) {
	return node && (node.host || unwrapHost(node.parentNode));
}, correctTargets = function(parent, targets) {
	return targets.map(function(target) {
		if (parent.contains(target)) return target;
		var correctedTarget = unwrapHost(target);
		return correctedTarget && parent.contains(correctedTarget) ? correctedTarget : (console.error("aria-hidden", target, "in not contained inside", parent, ". Doing nothing"), null);
	}).filter(function(x) {
		return !!x;
	});
}, applyAttributeToOthers = function(originalTarget, parentNode, markerName, controlAttribute) {
	var targets = correctTargets(parentNode, Array.isArray(originalTarget) ? originalTarget : [originalTarget]);
	markerMap[markerName] || (markerMap[markerName] = new WeakMap());
	var markerCounter = markerMap[markerName], hiddenNodes = [], elementsToKeep = new Set(), elementsToStop = new Set(targets), keep = function(el) {
		!el || elementsToKeep.has(el) || (elementsToKeep.add(el), keep(el.parentNode));
	};
	targets.forEach(keep);
	var deep = function(parent) {
		!parent || elementsToStop.has(parent) || Array.prototype.forEach.call(parent.children, function(node) {
			if (elementsToKeep.has(node)) deep(node);
			else try {
				var attr = node.getAttribute(controlAttribute), alreadyHidden = attr !== null && attr !== "false", counterValue = (counterMap.get(node) || 0) + 1, markerValue = (markerCounter.get(node) || 0) + 1;
				counterMap.set(node, counterValue), markerCounter.set(node, markerValue), hiddenNodes.push(node), counterValue === 1 && alreadyHidden && uncontrolledNodes.set(node, !0), markerValue === 1 && node.setAttribute(markerName, "true"), alreadyHidden || node.setAttribute(controlAttribute, "true");
			} catch (e) {
				console.error("aria-hidden: cannot operate on ", node, e);
			}
		});
	};
	return deep(parentNode), elementsToKeep.clear(), lockCount++, function() {
		hiddenNodes.forEach(function(node) {
			var counterValue = counterMap.get(node) - 1, markerValue = markerCounter.get(node) - 1;
			counterMap.set(node, counterValue), markerCounter.set(node, markerValue), counterValue || (uncontrolledNodes.has(node) || node.removeAttribute(controlAttribute), uncontrolledNodes.delete(node)), markerValue || node.removeAttribute(markerName);
		}), lockCount--, lockCount || (counterMap = new WeakMap(), counterMap = new WeakMap(), uncontrolledNodes = new WeakMap(), markerMap = {});
	};
}, hideOthers = function(originalTarget, parentNode, markerName) {
	markerName === void 0 && (markerName = "data-aria-hidden");
	var targets = Array.from(Array.isArray(originalTarget) ? originalTarget : [originalTarget]), activeParentNode = parentNode || getDefaultParent(originalTarget);
	return activeParentNode ? (targets.push.apply(targets, Array.from(activeParentNode.querySelectorAll("[aria-live], script"))), applyAttributeToOthers(targets, activeParentNode, markerName, "aria-hidden")) : function() {
		return null;
	};
};
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useHideOthers.js
function useHideOthers(target) {
	let undo;
	watch(() => unrefElement(target), (el) => {
		let isInsideClosedPopover = !1;
		try {
			isInsideClosedPopover = !!el?.closest("[popover]:not(:popover-open)");
		} catch {}
		el && !isInsideClosedPopover ? undo = hideOthers(el) : undo && undo();
	}), onUnmounted(() => {
		undo && undo();
	});
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useId.js
var count = 0;
function useId(deterministicId, prefix = "reka") {
	if (deterministicId) return deterministicId;
	let id, configProviderContext = injectConfigProviderContext({ useId: void 0 });
	return id = configProviderContext.useId ? configProviderContext.useId() : "useId" in vue_runtime_esm_bundler_exports ? useId$1?.() : `${++count}`, prefix ? `${prefix}-${id}` : id;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useKbd.js
function useKbd() {
	return {
		ALT: "Alt",
		ARROW_DOWN: "ArrowDown",
		ARROW_LEFT: "ArrowLeft",
		ARROW_RIGHT: "ArrowRight",
		ARROW_UP: "ArrowUp",
		BACKSPACE: "Backspace",
		CAPS_LOCK: "CapsLock",
		CONTROL: "Control",
		DELETE: "Delete",
		END: "End",
		ENTER: "Enter",
		ESCAPE: "Escape",
		F1: "F1",
		F10: "F10",
		F11: "F11",
		F12: "F12",
		F2: "F2",
		F3: "F3",
		F4: "F4",
		F5: "F5",
		F6: "F6",
		F7: "F7",
		F8: "F8",
		F9: "F9",
		HOME: "Home",
		META: "Meta",
		PAGE_DOWN: "PageDown",
		PAGE_UP: "PageUp",
		SHIFT: "Shift",
		SPACE: " ",
		TAB: "Tab",
		CTRL: "Control",
		ASTERISK: "*",
		SPACE_CODE: "Space"
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useSize.js
function useSize(element) {
	let size = ref(), width = computed(() => size.value?.width ?? 0), height = computed(() => size.value?.height ?? 0), resizeObserver;
	return onMounted(() => {
		let el = unrefElement(element);
		el ? (size.value = {
			width: el.offsetWidth,
			height: el.offsetHeight
		}, resizeObserver = new ResizeObserver((entries) => {
			if (!Array.isArray(entries) || !entries.length) return;
			let entry = entries[0], width$1, height$1;
			if ("borderBoxSize" in entry) {
				let borderSizeEntry = entry.borderBoxSize, borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
				width$1 = borderSize.inlineSize, height$1 = borderSize.blockSize;
			} else width$1 = el.offsetWidth, height$1 = el.offsetHeight;
			size.value = {
				width: width$1,
				height: height$1
			};
		}), resizeObserver.observe(el, { box: "border-box" })) : size.value = void 0;
	}), onUnmounted(() => {
		resizeObserver?.disconnect(), resizeObserver = void 0;
	}), {
		width,
		height
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useStateMachine.js
function useStateMachine(initialState, machine) {
	let state = ref(initialState);
	function reducer(event) {
		return machine[state.value][event] ?? state.value;
	}
	return {
		state,
		dispatch: (event) => {
			state.value = reducer(event);
		}
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useTypeahead.js
function useTypeahead(callback) {
	let search = refAutoReset("", 1e3);
	return {
		search,
		handleTypeaheadSearch: (key, items) => {
			if (search.value += key, callback) callback(key);
			else {
				let currentItem = getActiveElement(), itemsWithTextValue = items.map((item) => ({
					...item,
					textValue: item.value?.textValue ?? item.ref.textContent?.trim() ?? ""
				})), currentMatch = itemsWithTextValue.find((item) => item.ref === currentItem), nextMatch = getNextMatch(itemsWithTextValue.map((item) => item.textValue), search.value, currentMatch?.textValue), newItem = itemsWithTextValue.find((item) => item.textValue === nextMatch);
				return newItem && newItem.ref.focus(), newItem?.ref;
			}
		},
		resetTypeahead: () => {
			search.value = "";
		}
	};
}
function wrapArray$1(array, startIndex) {
	return array.map((_, index) => array[(startIndex + index) % array.length]);
}
function getNextMatch(values, search, currentMatch) {
	let normalizedSearch = search.length > 1 && Array.from(search).every((char) => char === search[0]) ? search[0] : search, currentMatchIndex = currentMatch ? values.indexOf(currentMatch) : -1, wrappedValues = wrapArray$1(values, Math.max(currentMatchIndex, 0));
	normalizedSearch.length === 1 && (wrappedValues = wrappedValues.filter((v) => v !== currentMatch));
	let nextMatch = wrappedValues.find((value) => value.toLowerCase().startsWith(normalizedSearch.toLowerCase()));
	return nextMatch === currentMatch ? void 0 : nextMatch;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Presence/usePresence.js
function usePresence(present, node) {
	let stylesRef = ref({}), prevAnimationNameRef = ref("none"), prevPresentRef = ref(present), initialState = present.value ? "mounted" : "unmounted", timeoutId, ownerWindow = node.value?.ownerDocument.defaultView ?? defaultWindow, { state, dispatch } = useStateMachine(initialState, {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	}), dispatchCustomEvent = (name) => {
		if (isClient) {
			let customEvent = new CustomEvent(name, {
				bubbles: !1,
				cancelable: !1
			});
			node.value?.dispatchEvent(customEvent);
		}
	};
	watch(present, async (currentPresent, prevPresent) => {
		let hasPresentChanged = prevPresent !== currentPresent;
		if (await nextTick(), hasPresentChanged) {
			let prevAnimationName = prevAnimationNameRef.value, currentAnimationName = getAnimationName(node.value);
			currentPresent ? (dispatch("MOUNT"), dispatchCustomEvent("enter"), currentAnimationName === "none" && dispatchCustomEvent("after-enter")) : currentAnimationName === "none" || currentAnimationName === "undefined" || stylesRef.value?.display === "none" ? (dispatch("UNMOUNT"), dispatchCustomEvent("leave"), dispatchCustomEvent("after-leave")) : prevPresent && prevAnimationName !== currentAnimationName ? (dispatch("ANIMATION_OUT"), dispatchCustomEvent("leave")) : (dispatch("UNMOUNT"), dispatchCustomEvent("after-leave"));
		}
	}, { immediate: !0 });
	let handleAnimationEnd = (event) => {
		let currentAnimationName = getAnimationName(node.value), isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName)), directionName = state.value === "mounted" ? "enter" : "leave";
		if (event.target === node.value && isCurrentAnimation && (dispatchCustomEvent(`after-${directionName}`), dispatch("ANIMATION_END"), !prevPresentRef.value)) {
			let currentFillMode = node.value.style.animationFillMode;
			node.value.style.animationFillMode = "forwards", timeoutId = ownerWindow?.setTimeout(() => {
				node.value?.style.animationFillMode === "forwards" && (node.value.style.animationFillMode = currentFillMode);
			});
		}
		event.target === node.value && currentAnimationName === "none" && dispatch("ANIMATION_END");
	}, handleAnimationStart = (event) => {
		event.target === node.value && (prevAnimationNameRef.value = getAnimationName(node.value));
	}, watcher = watch(node, (newNode, oldNode) => {
		newNode ? (stylesRef.value = getComputedStyle(newNode), newNode.addEventListener("animationstart", handleAnimationStart), newNode.addEventListener("animationcancel", handleAnimationEnd), newNode.addEventListener("animationend", handleAnimationEnd)) : (dispatch("ANIMATION_END"), timeoutId !== void 0 && ownerWindow?.clearTimeout(timeoutId), oldNode?.removeEventListener("animationstart", handleAnimationStart), oldNode?.removeEventListener("animationcancel", handleAnimationEnd), oldNode?.removeEventListener("animationend", handleAnimationEnd));
	}, { immediate: !0 }), stateWatcher = watch(state, () => {
		let currentAnimationName = getAnimationName(node.value);
		prevAnimationNameRef.value = state.value === "mounted" ? currentAnimationName : "none";
	});
	return onUnmounted(() => {
		watcher(), stateWatcher();
	}), { isPresent: computed(() => ["mounted", "unmountSuspended"].includes(state.value)) };
}
function getAnimationName(node) {
	return node && getComputedStyle(node).animationName || "none";
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Presence/Presence.js
var Presence_default = defineComponent({
	name: "Presence",
	props: {
		present: {
			type: Boolean,
			required: !0
		},
		forceMount: { type: Boolean }
	},
	slots: {},
	setup(props, { slots, expose }) {
		let { present, forceMount } = toRefs(props), node = ref(), { isPresent } = usePresence(present, node);
		expose({ present: isPresent });
		let children = slots.default({ present: isPresent.value });
		children = renderSlotFragments(children || []);
		let instance = getCurrentInstance();
		if (children && children?.length > 1) {
			let componentName = instance?.parent?.type.name ? `<${instance.parent.type.name} />` : "component";
			throw Error([
				`Detected an invalid children for \`${componentName}\` for  \`Presence\` component.`,
				"",
				"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
				"You can apply a few solutions:",
				["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((line) => `  - ${line}`).join("\n")
			].join("\n"));
		}
		return () => forceMount.value || present.value || isPresent.value ? h$1(slots.default({ present: isPresent.value })[0], { ref: (v) => {
			let el = unrefElement(v);
			return el?.hasAttribute === void 0 || (el?.hasAttribute("data-reka-popper-content-wrapper") ? node.value = el.firstElementChild : node.value = el), el;
		} }) : null;
	}
}), Slot = defineComponent({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(_, { attrs, slots }) {
		return () => {
			if (!slots.default) return null;
			let children = renderSlotFragments(slots.default()), firstNonCommentChildrenIndex = children.findIndex((child) => child.type !== Comment);
			if (firstNonCommentChildrenIndex === -1) return children;
			let firstNonCommentChildren = children[firstNonCommentChildrenIndex];
			delete firstNonCommentChildren.props?.ref;
			let mergedProps = firstNonCommentChildren.props ? mergeProps(attrs, firstNonCommentChildren.props) : attrs, cloned = cloneVNode({
				...firstNonCommentChildren,
				props: {}
			}, mergedProps);
			return children.length === 1 ? cloned : (children[firstNonCommentChildrenIndex] = cloned, children);
		};
	}
}), SELF_CLOSING_TAGS = [
	"area",
	"img",
	"input"
], Primitive = defineComponent({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(props, { attrs, slots }) {
		let asTag = props.asChild ? "template" : props.as;
		return typeof asTag == "string" && SELF_CLOSING_TAGS.includes(asTag) ? () => h$1(asTag, attrs) : asTag === "template" ? () => h$1(Slot, attrs, { default: slots.default }) : () => h$1(props.as, attrs, { default: slots.default });
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Primitive/usePrimitiveElement.js
function usePrimitiveElement() {
	let primitiveElement = ref();
	return {
		primitiveElement,
		currentElement: computed(() => ["#text", "#comment"].includes(primitiveElement.value?.$el.nodeName) ? primitiveElement.value?.$el.nextElementSibling : unrefElement(primitiveElement))
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Collapsible/CollapsibleRoot.js
var [injectCollapsibleRootContext, provideCollapsibleRootContext] = createContext$1("CollapsibleRoot"), CollapsibleRoot_default = defineComponent({
	__name: "CollapsibleRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["update:open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		let props = __props, open = useVModel(props, "open", __emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		}), { disabled, unmountOnHide } = toRefs(props);
		return provideCollapsibleRootContext({
			contentId: "",
			disabled,
			open,
			unmountOnHide,
			onOpenToggle: () => {
				disabled.value || (open.value = !open.value);
			}
		}), __expose({ open }), useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			as: _ctx.as,
			"as-child": props.asChild,
			"data-state": unref(open) ? "open" : "closed",
			"data-disabled": unref(disabled) ? "" : void 0
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { open: unref(open) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state",
			"data-disabled"
		]));
	}
}), CollapsibleContent_default = defineComponent({
	inheritAttrs: !1,
	__name: "CollapsibleContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["contentFound"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectCollapsibleRootContext();
		rootContext.contentId ||= useId(void 0, "reka-collapsible-content");
		let presentRef = ref(), { forwardRef, currentElement } = useForwardExpose(), width = ref(0), height = ref(0), isOpen = computed(() => rootContext.open.value), isMountAnimationPrevented = ref(isOpen.value), currentStyle = ref();
		watch(() => [isOpen.value, presentRef.value?.present], async () => {
			await nextTick();
			let node = currentElement.value;
			if (!node) return;
			currentStyle.value = currentStyle.value || {
				transitionDuration: node.style.transitionDuration,
				animationName: node.style.animationName
			}, node.style.transitionDuration = "0s", node.style.animationName = "none";
			let rect = node.getBoundingClientRect();
			height.value = rect.height, width.value = rect.width, isMountAnimationPrevented.value || (node.style.transitionDuration = currentStyle.value.transitionDuration, node.style.animationName = currentStyle.value.animationName);
		}, { immediate: !0 });
		let skipAnimation = computed(() => isMountAnimationPrevented.value && rootContext.open.value);
		return onMounted(() => {
			requestAnimationFrame(() => {
				isMountAnimationPrevented.value = !1;
			});
		}), useEventListener(currentElement, "beforematch", (ev) => {
			requestAnimationFrame(() => {
				rootContext.onOpenToggle(), emits("contentFound");
			});
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), {
			ref_key: "presentRef",
			ref: presentRef,
			present: _ctx.forceMount || unref(rootContext).open.value,
			"force-mount": !0
		}, {
			default: withCtx(({ present }) => [createVNode(unref(Primitive), mergeProps(_ctx.$attrs, {
				id: unref(rootContext).contentId,
				ref: unref(forwardRef),
				"as-child": props.asChild,
				as: _ctx.as,
				hidden: present ? void 0 : unref(rootContext).unmountOnHide.value ? "" : "until-found",
				"data-state": skipAnimation.value ? void 0 : unref(rootContext).open.value ? "open" : "closed",
				"data-disabled": unref(rootContext).disabled?.value ? "" : void 0,
				style: {
					"--reka-collapsible-content-height": `${height.value}px`,
					"--reka-collapsible-content-width": `${width.value}px`
				}
			}), {
				default: withCtx(() => [!unref(rootContext).unmountOnHide.value || present ? renderSlot(_ctx.$slots, "default", { key: 0 }) : createCommentVNode("v-if", !0)]),
				_: 2
			}, 1040, [
				"id",
				"as-child",
				"as",
				"hidden",
				"data-state",
				"data-disabled",
				"style"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), CollapsibleTrigger_default = defineComponent({
	__name: "CollapsibleTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props;
		useForwardExpose();
		let rootContext = injectCollapsibleRootContext();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			type: _ctx.as === "button" ? "button" : void 0,
			as: _ctx.as,
			"as-child": props.asChild,
			"aria-controls": unref(rootContext).contentId,
			"aria-expanded": unref(rootContext).open.value,
			"data-state": unref(rootContext).open.value ? "open" : "closed",
			"data-disabled": unref(rootContext).disabled?.value ? "" : void 0,
			disabled: unref(rootContext).disabled?.value,
			onClick: unref(rootContext).onOpenToggle
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"type",
			"as",
			"as-child",
			"aria-controls",
			"aria-expanded",
			"data-state",
			"data-disabled",
			"disabled",
			"onClick"
		]));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useSingleOrMultipleValue.js
function validateProps({ type, defaultValue, modelValue }) {
	let value = modelValue || defaultValue;
	return modelValue !== void 0 || defaultValue !== void 0 ? Array.isArray(value) ? "multiple" : "single" : type ?? "single";
}
function getDefaultType({ type, defaultValue, modelValue }) {
	return type || validateProps({
		type,
		defaultValue,
		modelValue
	});
}
function getDefaultValue({ type, defaultValue }) {
	return defaultValue === void 0 ? type === "single" ? void 0 : [] : defaultValue;
}
function useSingleOrMultipleValue(props, emits) {
	let type = computed(() => getDefaultType(props)), modelValue = useVModel(props, "modelValue", emits, {
		defaultValue: getDefaultValue(props),
		passive: props.modelValue === void 0,
		deep: !0
	});
	function changeModelValue(value) {
		if (type.value === "single") modelValue.value = isEqual(value, modelValue.value) ? void 0 : value;
		else {
			let modelValueArray = Array.isArray(modelValue.value) ? [...modelValue.value || []] : [modelValue.value].filter(Boolean);
			if (isValueEqualOrExist(modelValueArray, value)) {
				let index = modelValueArray.findIndex((i) => isEqual(i, value));
				modelValueArray.splice(index, 1);
			} else modelValueArray.push(value);
			modelValue.value = modelValueArray;
		}
	}
	return {
		modelValue,
		changeModelValue,
		isSingle: computed(() => type.value === "single")
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Dialog/DialogRoot.js
var [injectDialogRootContext, provideDialogRootContext] = createContext$1("DialogRoot"), DialogRoot_default = defineComponent({
	inheritAttrs: !1,
	__name: "DialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, open = useVModel(props, "open", __emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		}), triggerElement = ref(), contentElement = ref(), { modal, unmountOnHide } = toRefs(props);
		return provideDialogRootContext({
			open,
			modal,
			unmountOnHide,
			openModal: () => {
				open.value = !0;
			},
			onOpenChange: (value) => {
				open.value = value;
			},
			onOpenToggle: () => {
				open.value = !open.value;
			},
			contentId: "",
			titleId: "",
			descriptionId: "",
			triggerElement,
			contentElement
		}), (_ctx, _cache) => renderSlot(_ctx.$slots, "default", {
			open: unref(open),
			close: () => open.value = !1
		});
	}
}), DialogClose_default = defineComponent({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props;
		useForwardExpose();
		let rootContext = injectDialogRootContext();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps(props, {
			type: _ctx.as === "button" ? "button" : void 0,
			onClick: _cache[0] ||= ($event) => unref(rootContext).onOpenChange(!1)
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), POINTER_DOWN_OUTSIDE = "dismissableLayer.pointerDownOutside", FOCUS_OUTSIDE = "dismissableLayer.focusOutside";
function isLayerExist(layerElement, targetElement) {
	if (!(targetElement instanceof Element)) return !1;
	let targetLayer = targetElement.closest("[data-dismissable-layer]"), mainLayer = layerElement.dataset.dismissableLayer === "" ? layerElement : layerElement.querySelector("[data-dismissable-layer]"), nodeList = Array.from(layerElement.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(targetLayer && (mainLayer === targetLayer || nodeList.indexOf(mainLayer) < nodeList.indexOf(targetLayer)));
}
function usePointerDownOutside(onPointerDownOutside, element, enabled = !0) {
	let ownerDocument = element?.value?.ownerDocument ?? globalThis?.document, isPointerInsideDOMTree = ref(!1), handleClickRef = ref(() => {});
	return watchEffect((cleanupFn) => {
		if (!isClient || !toValue$1(enabled)) return;
		let handlePointerDown = async (event) => {
			let target = event.target;
			if (!(!element?.value || !target)) {
				if (isLayerExist(element.value, target)) {
					isPointerInsideDOMTree.value = !1;
					return;
				}
				if (event.target && !isPointerInsideDOMTree.value) {
					let eventDetail = { originalEvent: event };
					function handleAndDispatchPointerDownOutsideEvent() {
						handleAndDispatchCustomEvent(POINTER_DOWN_OUTSIDE, onPointerDownOutside, eventDetail);
					}
					event.pointerType === "touch" ? (ownerDocument.removeEventListener("click", handleClickRef.value), handleClickRef.value = handleAndDispatchPointerDownOutsideEvent, ownerDocument.addEventListener("click", handleClickRef.value, { once: !0 })) : handleAndDispatchPointerDownOutsideEvent();
				} else ownerDocument.removeEventListener("click", handleClickRef.value);
				isPointerInsideDOMTree.value = !1;
			}
		}, timerId = window.setTimeout(() => {
			ownerDocument.addEventListener("pointerdown", handlePointerDown);
		}, 0);
		cleanupFn(() => {
			window.clearTimeout(timerId), ownerDocument.removeEventListener("pointerdown", handlePointerDown), ownerDocument.removeEventListener("click", handleClickRef.value);
		});
	}), { onPointerDownCapture: () => {
		toValue$1(enabled) && (isPointerInsideDOMTree.value = !0);
	} };
}
function useFocusOutside(onFocusOutside, element, enabled = !0) {
	let ownerDocument = element?.value?.ownerDocument ?? globalThis?.document, isFocusInsideDOMTree = ref(!1);
	return watchEffect((cleanupFn) => {
		if (!isClient || !toValue$1(enabled)) return;
		let handleFocus = async (event) => {
			if (!element?.value) return;
			await nextTick(), await nextTick();
			let target = event.target;
			!element.value || !target || isLayerExist(element.value, target) || event.target && !isFocusInsideDOMTree.value && handleAndDispatchCustomEvent(FOCUS_OUTSIDE, onFocusOutside, { originalEvent: event });
		};
		ownerDocument.addEventListener("focusin", handleFocus), cleanupFn(() => ownerDocument.removeEventListener("focusin", handleFocus));
	}), {
		onFocusCapture: () => {
			toValue$1(enabled) && (isFocusInsideDOMTree.value = !0);
		},
		onBlurCapture: () => {
			toValue$1(enabled) && (isFocusInsideDOMTree.value = !1);
		}
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/DismissableLayer/DismissableLayer.js
var context = reactive({
	layersRoot: new Set(),
	layersWithOutsidePointerEventsDisabled: new Set(),
	originalBodyPointerEvents: void 0,
	branches: new Set()
}), DismissableLayer_default = defineComponent({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { forwardRef, currentElement: layerElement } = useForwardExpose(), ownerDocument = computed(() => layerElement.value?.ownerDocument ?? globalThis.document), layers = computed(() => context.layersRoot), index = computed(() => layerElement.value ? Array.from(layers.value).indexOf(layerElement.value) : -1), isBodyPointerEventsDisabled = computed(() => context.layersWithOutsidePointerEventsDisabled.size > 0), isPointerEventsEnabled = computed(() => {
			let localLayers = Array.from(layers.value), [highestLayerWithOutsidePointerEventsDisabled] = [...context.layersWithOutsidePointerEventsDisabled].slice(-1), highestLayerWithOutsidePointerEventsDisabledIndex = localLayers.indexOf(highestLayerWithOutsidePointerEventsDisabled);
			return index.value >= highestLayerWithOutsidePointerEventsDisabledIndex;
		}), pointerDownOutside = usePointerDownOutside(async (event) => {
			let isPointerDownOnBranch = [...context.branches].some((branch) => branch?.contains(event.target));
			!props.present || !isPointerEventsEnabled.value || isPointerDownOnBranch || (emits("pointerDownOutside", event), emits("interactOutside", event), await nextTick(), event.defaultPrevented || emits("dismiss"));
		}, layerElement), focusOutside = useFocusOutside((event) => {
			let isFocusInBranch = [...context.branches].some((branch) => branch?.contains(event.target));
			!props.present || isFocusInBranch || (emits("focusOutside", event), emits("interactOutside", event), event.defaultPrevented || emits("dismiss"));
		}, layerElement);
		return onKeyStroke("Escape", (event) => {
			props.present && index.value === layers.value.size - 1 && (emits("escapeKeyDown", event), event.defaultPrevented || emits("dismiss"));
		}), watch([
			layerElement,
			() => props.disableOutsidePointerEvents,
			() => props.present
		], ([element, disableOutsidePointerEvents, present], _, onCleanup) => {
			!element || !present || disableOutsidePointerEvents && (context.layersWithOutsidePointerEventsDisabled.size === 0 && (context.originalBodyPointerEvents = ownerDocument.value.body.style.pointerEvents, ownerDocument.value.body.style.pointerEvents = "none"), context.layersWithOutsidePointerEventsDisabled.add(element), onCleanup(() => {
				context.layersWithOutsidePointerEventsDisabled.delete(element), context.layersWithOutsidePointerEventsDisabled.size === 0 && !isNullish(context.originalBodyPointerEvents) && (ownerDocument.value.body.style.pointerEvents = context.originalBodyPointerEvents);
			}));
		}, { immediate: !0 }), watch([layerElement, () => props.present], ([element, present], _, onCleanup) => {
			!element || !present || (layers.value.add(element), onCleanup(() => {
				layers.value.delete(element);
			}));
		}, { immediate: !0 }), watchEffect((cleanupFn) => {
			cleanupFn(() => {
				layerElement.value && (layers.value.delete(layerElement.value), context.layersWithOutsidePointerEventsDisabled.delete(layerElement.value));
			});
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref: unref(forwardRef),
			"as-child": _ctx.asChild,
			as: _ctx.as,
			"data-dismissable-layer": "",
			style: normalizeStyle({ pointerEvents: isBodyPointerEventsDisabled.value ? isPointerEventsEnabled.value ? "auto" : "none" : void 0 }),
			onFocusCapture: unref(focusOutside).onFocusCapture,
			onBlurCapture: unref(focusOutside).onBlurCapture,
			onPointerdownCapture: unref(pointerDownOutside).onPointerDownCapture
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), useFocusStackState = createGlobalState(() => ref([]));
function createFocusScopesStack() {
	let stack = useFocusStackState();
	return {
		add(focusScope) {
			let activeFocusScope = stack.value[0];
			focusScope !== activeFocusScope && activeFocusScope?.pause(), stack.value = arrayRemove(stack.value, focusScope), stack.value.unshift(focusScope);
		},
		remove(focusScope) {
			stack.value = arrayRemove(stack.value, focusScope), stack.value[0]?.resume();
		}
	};
}
function arrayRemove(array, item) {
	let updatedArray = [...array], index = updatedArray.indexOf(item);
	return index !== -1 && updatedArray.splice(index, 1), updatedArray;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/FocusScope/utils.js
var AUTOFOCUS_ON_MOUNT = "focusScope.autoFocusOnMount", AUTOFOCUS_ON_UNMOUNT = "focusScope.autoFocusOnUnmount", EVENT_OPTIONS$1 = {
	bubbles: !1,
	cancelable: !0
};
function focusFirst$2(candidates, { select = !1 } = {}) {
	let previouslyFocusedElement = getActiveElement();
	for (let candidate of candidates) if (focus(candidate, { select }), getActiveElement() !== previouslyFocusedElement) return !0;
}
function getTabbableEdges(container) {
	let candidates = getTabbableCandidates(container);
	return [findVisible(candidates, container), findVisible(candidates.reverse(), container)];
}
function getTabbableCandidates(container) {
	let nodes = [], walker = document.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, { acceptNode: (node) => {
		let isHiddenInput = node.tagName === "INPUT" && node.type === "hidden";
		return node.disabled || node.hidden || isHiddenInput ? NodeFilter.FILTER_SKIP : node.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; walker.nextNode();) nodes.push(walker.currentNode);
	return nodes;
}
function findVisible(elements, container) {
	for (let element of elements) if (!isHidden(element, { upTo: container })) return element;
}
function isHidden(node, { upTo }) {
	if (getComputedStyle(node).visibility === "hidden") return !0;
	for (; node;) {
		if (upTo !== void 0 && node === upTo) return !1;
		if (getComputedStyle(node).display === "none") return !0;
		node = node.parentElement;
	}
	return !1;
}
function isSelectableInput(element) {
	return element instanceof HTMLInputElement && "select" in element;
}
function focus(element, { select = !1 } = {}) {
	if (element && element.focus) {
		let previouslyFocusedElement = getActiveElement();
		element.focus({ preventScroll: !0 }), element !== previouslyFocusedElement && isSelectableInput(element) && select && element.select();
	}
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var FocusScope_default = defineComponent({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { currentRef, currentElement } = useForwardExpose(), lastFocusedElementRef = ref(null), focusScopesStack = createFocusScopesStack(), focusScope = reactive({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		watchEffect((cleanupFn) => {
			if (!isClient) return;
			let container = currentElement.value;
			if (!props.trapped) return;
			function handleFocusIn(event) {
				if (focusScope.paused || !container) return;
				let target = event.target;
				container.contains(target) ? lastFocusedElementRef.value = target : focus(lastFocusedElementRef.value, { select: !0 });
			}
			function handleFocusOut(event) {
				if (focusScope.paused || !container) return;
				let relatedTarget = event.relatedTarget;
				relatedTarget !== null && (container.contains(relatedTarget) || focus(lastFocusedElementRef.value, { select: !0 }));
			}
			function handleMutations(mutations) {
				let lastFocusedElement = lastFocusedElementRef.value;
				lastFocusedElement !== null && mutations.some((m) => m.removedNodes.length > 0) && (container.contains(lastFocusedElement) || focus(container));
			}
			document.addEventListener("focusin", handleFocusIn), document.addEventListener("focusout", handleFocusOut);
			let mutationObserver = new MutationObserver(handleMutations);
			container && mutationObserver.observe(container, {
				childList: !0,
				subtree: !0
			}), cleanupFn(() => {
				document.removeEventListener("focusin", handleFocusIn), document.removeEventListener("focusout", handleFocusOut), mutationObserver.disconnect();
			});
		});
		function dispatchMountAutoFocus(container, previouslyFocusedElement) {
			let mountEvent = new CustomEvent(AUTOFOCUS_ON_MOUNT, EVENT_OPTIONS$1), handleMountAutoFocus = (ev) => emits("mountAutoFocus", ev);
			container.addEventListener(AUTOFOCUS_ON_MOUNT, handleMountAutoFocus), container.dispatchEvent(mountEvent), container.removeEventListener(AUTOFOCUS_ON_MOUNT, handleMountAutoFocus), mountEvent.defaultPrevented || (focusFirst$2(getTabbableCandidates(container), { select: !0 }), getActiveElement() === previouslyFocusedElement && focus(container));
		}
		watchEffect(async (cleanupFn) => {
			let container = currentElement.value;
			if (await nextTick(), !container) return;
			props.present !== !1 && focusScopesStack.add(focusScope);
			let previouslyFocusedElement = getActiveElement();
			!container.contains(previouslyFocusedElement) && props.present !== !1 && dispatchMountAutoFocus(container, previouslyFocusedElement), cleanupFn(() => {
				let unmountEvent = new CustomEvent(AUTOFOCUS_ON_UNMOUNT, EVENT_OPTIONS$1), unmountEventHandler = (ev) => {
					emits("unmountAutoFocus", ev);
				};
				container.addEventListener(AUTOFOCUS_ON_UNMOUNT, unmountEventHandler), container.dispatchEvent(unmountEvent), container.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					unmountEvent.defaultPrevented || focus(previouslyFocusedElement ?? document.body, { select: !0 }), container.removeEventListener(AUTOFOCUS_ON_UNMOUNT, unmountEventHandler), focusScopesStack.remove(focusScope), container.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), watch(() => props.present, async (present, prevPresent) => {
			if (!isClient) return;
			if (present === !1 && prevPresent === !0) {
				focusScopesStack.remove(focusScope);
				return;
			}
			if (present !== !0 || prevPresent !== !1) return;
			focusScopesStack.add(focusScope), await nextTick();
			let container = currentElement.value;
			if (!container) return;
			let previouslyFocusedElement = getActiveElement();
			container.contains(previouslyFocusedElement) || dispatchMountAutoFocus(container, previouslyFocusedElement);
		});
		function handleKeyDown(event) {
			if (!props.loop && !props.trapped || focusScope.paused) return;
			let isTabKey = event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey, focusedElement = getActiveElement();
			if (isTabKey && focusedElement) {
				let container = event.currentTarget, [first, last] = getTabbableEdges(container);
				first && last ? !event.shiftKey && focusedElement === last ? (event.preventDefault(), props.loop && focus(first, { select: !0 })) : event.shiftKey && focusedElement === first && (event.preventDefault(), props.loop && focus(last, { select: !0 })) : focusedElement === container && event.preventDefault();
			}
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref_key: "currentRef",
			ref: currentRef,
			tabindex: "-1",
			"as-child": _ctx.asChild,
			as: _ctx.as,
			onKeydown: handleKeyDown
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), ITEM_SELECT = "menu.itemSelect", SELECTION_KEYS$1 = ["Enter", " "], FIRST_KEYS = [
	"ArrowDown",
	"PageUp",
	"Home"
], LAST_KEYS = [
	"ArrowUp",
	"PageDown",
	"End"
], FIRST_LAST_KEYS = [...FIRST_KEYS, ...LAST_KEYS];
[...SELECTION_KEYS$1], [...SELECTION_KEYS$1];
function getOpenState(open) {
	return open ? "open" : "closed";
}
function focusFirst$1(candidates) {
	let PREVIOUSLY_FOCUSED_ELEMENT = getActiveElement();
	for (let candidate of candidates) if (candidate === PREVIOUSLY_FOCUSED_ELEMENT || (candidate.focus(), getActiveElement() !== PREVIOUSLY_FOCUSED_ELEMENT)) return;
}
function isPointInPolygon(point, polygon) {
	let { x, y } = point, inside = !1;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		let xi = polygon[i].x, yi = polygon[i].y, xj = polygon[j].x, yj = polygon[j].y;
		yi > y != yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi && (inside = !inside);
	}
	return inside;
}
function isPointerInGraceArea(event, area) {
	return area ? isPointInPolygon({
		x: event.clientX,
		y: event.clientY
	}, area) : !1;
}
function isMouseEvent(event) {
	return event.pointerType === "mouse";
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Dialog/DialogContentImpl.js
var DialogContentImpl_default = defineComponent({
	__name: "DialogContentImpl",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectDialogRootContext(), { forwardRef, currentElement: contentElement } = useForwardExpose();
		return rootContext.titleId ||= useId(void 0, "reka-dialog-title"), rootContext.descriptionId ||= useId(void 0, "reka-dialog-description"), onMounted(() => {
			rootContext.contentElement = contentElement, getActiveElement() !== document.body && (rootContext.triggerElement.value = getActiveElement());
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(FocusScope_default), {
			"as-child": "",
			loop: "",
			trapped: props.trapFocus,
			present: props.present,
			onMountAutoFocus: _cache[5] ||= ($event) => emits("openAutoFocus", $event),
			onUnmountAutoFocus: _cache[6] ||= ($event) => emits("closeAutoFocus", $event)
		}, {
			default: withCtx(() => [createVNode(unref(DismissableLayer_default), mergeProps({
				id: unref(rootContext).contentId,
				ref: unref(forwardRef),
				as: _ctx.as,
				"as-child": _ctx.asChild,
				present: props.present,
				"disable-outside-pointer-events": _ctx.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": unref(rootContext).descriptionId,
				"aria-labelledby": unref(rootContext).titleId,
				"data-state": unref(getOpenState)(unref(rootContext).open.value)
			}, _ctx.$attrs, {
				onDismiss: _cache[0] ||= ($event) => unref(rootContext).onOpenChange(!1),
				onEscapeKeyDown: _cache[1] ||= ($event) => emits("escapeKeyDown", $event),
				onFocusOutside: _cache[2] ||= ($event) => emits("focusOutside", $event),
				onInteractOutside: _cache[3] ||= ($event) => emits("interactOutside", $event),
				onPointerDownOutside: _cache[4] ||= ($event) => emits("pointerDownOutside", $event)
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"as",
				"as-child",
				"present",
				"disable-outside-pointer-events",
				"aria-describedby",
				"aria-labelledby",
				"data-state"
			])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
}), DialogContentModal_default = defineComponent({
	__name: "DialogContentModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectDialogRootContext(), emitsAsProps = useEmitAsProps(emits), { forwardRef, currentElement } = useForwardExpose();
		useHideOthers(computed(() => props.present ? currentElement.value : void 0));
		let forwardedProps = computed(() => {
			let { present: _, ...rest } = props;
			return rest;
		});
		return watch(() => props.present, (isPresent, wasPresent) => {
			!isPresent && wasPresent && rootContext.triggerElement.value?.focus();
		}), (_ctx, _cache) => (openBlock(), createBlock(DialogContentImpl_default, mergeProps({
			...forwardedProps.value,
			...unref(emitsAsProps)
		}, {
			ref: unref(forwardRef),
			present: _ctx.present,
			"trap-focus": unref(rootContext).open.value,
			"disable-outside-pointer-events": props.disableOutsidePointerEvents,
			onCloseAutoFocus: _cache[0] ||= (event) => {
				event.defaultPrevented || (event.preventDefault(), unref(rootContext).triggerElement.value?.focus());
			},
			onPointerDownOutside: _cache[1] ||= (event) => {
				let originalEvent = event.detail.originalEvent, ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === !0;
				(originalEvent.button === 2 || ctrlLeftClick) && event.preventDefault();
			},
			onFocusOutside: _cache[2] ||= (event) => {
				event.preventDefault();
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), DialogContentNonModal_default = defineComponent({
	__name: "DialogContentNonModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emitsAsProps = useEmitAsProps(__emit);
		useForwardExpose();
		let rootContext = injectDialogRootContext(), hasInteractedOutsideRef = ref(!1), hasPointerDownOutsideRef = ref(!1), forwardedProps = computed(() => {
			let { present: _, ...rest } = props;
			return rest;
		});
		return watch(() => props.present, (isPresent, wasPresent) => {
			!isPresent && wasPresent && (hasInteractedOutsideRef.value || rootContext.triggerElement.value?.focus(), hasInteractedOutsideRef.value = !1, hasPointerDownOutsideRef.value = !1);
		}), (_ctx, _cache) => (openBlock(), createBlock(DialogContentImpl_default, mergeProps({
			...forwardedProps.value,
			...unref(emitsAsProps)
		}, {
			present: _ctx.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: _cache[0] ||= (event) => {
				event.defaultPrevented || (hasInteractedOutsideRef.value || unref(rootContext).triggerElement.value?.focus(), event.preventDefault()), hasInteractedOutsideRef.value = !1, hasPointerDownOutsideRef.value = !1;
			},
			onInteractOutside: _cache[1] ||= (event) => {
				event.defaultPrevented || (hasInteractedOutsideRef.value = !0, event.detail.originalEvent.type === "pointerdown" && (hasPointerDownOutsideRef.value = !0));
				let target = event.target;
				unref(rootContext).triggerElement.value?.contains(target) && event.preventDefault(), event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.value && event.preventDefault();
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), DialogContent_default$1 = defineComponent({
	__name: "DialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectDialogRootContext(), emitsAsProps = useEmitAsProps(emits), { forwardRef } = useForwardExpose();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), {
			present: _ctx.forceMount || unref(rootContext).open.value,
			"force-mount": _ctx.forceMount || !unref(rootContext).unmountOnHide.value
		}, {
			default: withCtx(({ present }) => [unref(rootContext).modal.value ? withDirectives((openBlock(), createBlock(DialogContentModal_default, mergeProps({
				key: 0,
				ref: unref(forwardRef),
				present: unref(rootContext).unmountOnHide.value || present
			}, {
				...props,
				...unref(emitsAsProps),
				..._ctx.$attrs
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[vShow, unref(rootContext).unmountOnHide.value || present]]) : withDirectives((openBlock(), createBlock(DialogContentNonModal_default, mergeProps({
				key: 1,
				ref: unref(forwardRef),
				present: unref(rootContext).unmountOnHide.value || present
			}, {
				...props,
				...unref(emitsAsProps),
				..._ctx.$attrs
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[vShow, unref(rootContext).unmountOnHide.value || present]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), DialogOverlayImpl_default = defineComponent({
	__name: "DialogOverlayImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectDialogRootContext(), scrollLocked = useBodyScrollLock(props.present);
		return watch(() => props.present, (val) => scrollLocked.value = val), useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			as: _ctx.as,
			"as-child": _ctx.asChild,
			"data-state": unref(rootContext).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: _cache[0] ||= withModifiers(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), DialogOverlay_default = defineComponent({
	__name: "DialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let rootContext = injectDialogRootContext(), { forwardRef } = useForwardExpose();
		return (_ctx, _cache) => unref(rootContext)?.modal.value ? (openBlock(), createBlock(unref(Presence_default), {
			key: 0,
			present: _ctx.forceMount || unref(rootContext).open.value,
			"force-mount": _ctx.forceMount || !unref(rootContext).unmountOnHide.value
		}, {
			default: withCtx(({ present }) => [withDirectives(createVNode(DialogOverlayImpl_default, mergeProps(_ctx.$attrs, {
				ref: unref(forwardRef),
				as: _ctx.as,
				"as-child": _ctx.asChild,
				present: unref(rootContext).unmountOnHide.value || present
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 2
			}, 1040, [
				"as",
				"as-child",
				"present"
			]), [[vShow, unref(rootContext).unmountOnHide.value || present]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : createCommentVNode("v-if", !0);
	}
}), Teleport_default = defineComponent({
	__name: "Teleport",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, configContext = injectConfigProviderContext({}), target = computed(() => props.to ?? configContext.teleportTo?.value ?? "body"), isMounted = useMounted();
		return (_ctx, _cache) => unref(isMounted) || _ctx.forceMount ? (openBlock(), createBlock(Teleport, {
			key: 0,
			to: target.value,
			disabled: _ctx.disabled,
			defer: _ctx.defer
		}, [renderSlot(_ctx.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : createCommentVNode("v-if", !0);
	}
}), DialogPortal_default = defineComponent({
	__name: "DialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DialogTitle_default$1 = defineComponent({
	__name: "DialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectDialogRootContext();
		return useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps(props, { id: unref(rootContext).titleId }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), DialogTrigger_default$1 = defineComponent({
	__name: "DialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectDialogRootContext(), { forwardRef, currentElement } = useForwardExpose();
		return rootContext.contentId ||= useId(void 0, "reka-dialog-content"), onMounted(() => {
			rootContext.triggerElement.value = currentElement.value;
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps(props, {
			ref: unref(forwardRef),
			type: _ctx.as === "button" ? "button" : void 0,
			"aria-haspopup": "dialog",
			"aria-expanded": unref(rootContext).open.value || !1,
			"aria-controls": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
			"data-state": unref(rootContext).open.value ? "open" : "closed",
			onClick: unref(rootContext).onOpenToggle
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"onClick"
		]));
	}
}), ITEM_DATA_ATTR = "data-reka-collection-item";
function useCollection(options = {}) {
	let { key = "", isProvider = !1 } = options, injectionKey = `${key}CollectionProvider`, context;
	isProvider ? (context = {
		collectionRef: ref(),
		itemMap: ref(new Map())
	}, provide(injectionKey, context)) : context = inject(injectionKey);
	let getItems = (includeDisabledItem = !1) => {
		let collectionNode = context.collectionRef.value;
		if (!collectionNode) return [];
		let orderedNodes = Array.from(collectionNode.querySelectorAll(`[${ITEM_DATA_ATTR}]`)), orderMap = new Map(orderedNodes.map((node, index) => [node, index])), orderedItems = Array.from(context.itemMap.value.values()).sort((a, b) => (orderMap.get(a.ref) ?? -1) - (orderMap.get(b.ref) ?? -1));
		return includeDisabledItem ? orderedItems : orderedItems.filter((i) => i.ref.dataset.disabled !== "");
	}, CollectionSlot = defineComponent({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(_, { slots, attrs }) {
			let { primitiveElement, currentElement } = usePrimitiveElement();
			return watch(currentElement, () => {
				context.collectionRef.value = currentElement.value;
			}), () => h$1(Slot, {
				ref: primitiveElement,
				...attrs
			}, slots);
		}
	}), CollectionItem = defineComponent({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(props, { slots, attrs }) {
			let { primitiveElement, currentElement } = usePrimitiveElement();
			return watchEffect((cleanupFn) => {
				if (currentElement.value) {
					let key$1 = markRaw(currentElement.value);
					context.itemMap.value.set(key$1, {
						ref: currentElement.value,
						value: props.value
					}), cleanupFn(() => context.itemMap.value.delete(key$1));
				}
			}), () => h$1(Slot, {
				...attrs,
				[ITEM_DATA_ATTR]: "",
				ref: primitiveElement
			}, slots);
		}
	});
	return {
		getItems,
		reactiveItems: computed(() => Array.from(context.itemMap.value.values())),
		itemMapSize: computed(() => context.itemMap.value.size),
		CollectionSlot,
		CollectionItem
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var VisuallyHidden_default = defineComponent({
	__name: "VisuallyHidden",
	props: {
		feature: {
			type: String,
			required: !1,
			default: "focusable"
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			as: _ctx.as,
			"as-child": _ctx.asChild,
			"aria-hidden": _ctx.feature === "focusable" || _ctx.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": _ctx.feature === "fully-hidden" ? "" : void 0,
			tabindex: _ctx.feature === "fully-hidden" ? "-1" : void 0,
			style: {
				position: "absolute",
				border: 0,
				width: "1px",
				height: "1px",
				padding: 0,
				margin: "-1px",
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				clipPath: "inset(50%)",
				whiteSpace: "nowrap",
				wordWrap: "normal",
				top: "-1px",
				left: "-1px"
			}
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), VisuallyHiddenInputBubble_default = defineComponent({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInputBubble",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(__props) {
		let props = __props, { primitiveElement, currentElement } = usePrimitiveElement();
		return watch(computed(() => props.checked ?? props.value), (cur, prev) => {
			if (!currentElement.value) return;
			let input = currentElement.value, inputProto = window.HTMLInputElement.prototype, setValue = Object.getOwnPropertyDescriptor(inputProto, "value").set;
			if (setValue && cur !== prev) {
				let inputEvent = new Event("input", { bubbles: !0 }), changeEvent = new Event("change", { bubbles: !0 });
				setValue.call(input, cur), input.dispatchEvent(inputEvent), input.dispatchEvent(changeEvent);
			}
		}), (_ctx, _cache) => (openBlock(), createBlock(VisuallyHidden_default, mergeProps({
			ref_key: "primitiveElement",
			ref: primitiveElement
		}, {
			...props,
			..._ctx.$attrs
		}, { as: "input" }), null, 16));
	}
}), VisuallyHiddenInput_default = defineComponent({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(__props) {
		let props = __props, isFormArrayEmptyAndRequired = computed(() => typeof props.value == "object" && Array.isArray(props.value) && props.value.length === 0 && props.required), parsedValue = computed(() => typeof props.value == "string" || typeof props.value == "number" || typeof props.value == "boolean" || props.value === null || props.value === void 0 ? [{
			name: props.name,
			value: props.value
		}] : typeof props.value == "object" && Array.isArray(props.value) ? props.value.flatMap((obj, index) => typeof obj == "object" ? Object.entries(obj).map(([key, value]) => ({
			name: `${props.name}[${index}][${key}]`,
			value
		})) : {
			name: `${props.name}[${index}]`,
			value: obj
		}) : props.value !== null && typeof props.value == "object" && !Array.isArray(props.value) ? Object.entries(props.value).map(([key, value]) => ({
			name: `${props.name}[${key}]`,
			value
		})) : []);
		return (_ctx, _cache) => (openBlock(), createElementBlock(Fragment$1, null, [createCommentVNode(" We render single input if it's required "), isFormArrayEmptyAndRequired.value ? (openBlock(), createBlock(VisuallyHiddenInputBubble_default, mergeProps({ key: _ctx.name }, {
			...props,
			..._ctx.$attrs
		}, {
			name: _ctx.name,
			value: _ctx.value
		}), null, 16, ["name", "value"])) : (openBlock(!0), createElementBlock(Fragment$1, { key: 1 }, renderList(parsedValue.value, (parsed) => (openBlock(), createBlock(VisuallyHiddenInputBubble_default, mergeProps({ key: parsed.name }, { ref_for: !0 }, {
			...props,
			..._ctx.$attrs
		}, {
			name: parsed.name,
			value: parsed.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Listbox/utils.js
function valueComparator$1(value, currentValue, comparator) {
	return value === void 0 ? !1 : Array.isArray(value) ? value.some((val) => compare$1(val, currentValue, comparator)) : compare$1(value, currentValue, comparator);
}
function compare$1(value, currentValue, comparator) {
	return value === void 0 || currentValue === void 0 ? !1 : typeof value == "string" ? value === currentValue : typeof comparator == "function" ? comparator(value, currentValue) : typeof comparator == "string" ? value?.[comparator] === currentValue?.[comparator] : isEqual(value, currentValue);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/RovingFocus/utils.js
var ENTRY_FOCUS = "rovingFocusGroup.onEntryFocus", EVENT_OPTIONS = {
	bubbles: !1,
	cancelable: !0
}, MAP_KEY_TO_FOCUS_INTENT = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function getDirectionAwareKey(key, dir) {
	return dir === "rtl" ? key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key : key;
}
function getFocusIntent(event, orientation, dir) {
	let key = getDirectionAwareKey(event.key, dir);
	if (!(orientation === "vertical" && ["ArrowLeft", "ArrowRight"].includes(key)) && !(orientation === "horizontal" && ["ArrowUp", "ArrowDown"].includes(key))) return MAP_KEY_TO_FOCUS_INTENT[key];
}
function focusFirst(candidates, preventScroll = !1) {
	let PREVIOUSLY_FOCUSED_ELEMENT = getActiveElement();
	for (let candidate of candidates) if (candidate === PREVIOUSLY_FOCUSED_ELEMENT || (candidate.focus({ preventScroll }), getActiveElement() !== PREVIOUSLY_FOCUSED_ELEMENT)) return;
}
function wrapArray(array, startIndex) {
	return array.map((_, index) => array[(startIndex + index) % array.length]);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Listbox/ListboxRoot.js
var [injectListboxRootContext, provideListboxRootContext] = createContext$1("ListboxRoot"), ListboxRoot_default = defineComponent({
	__name: "ListboxRoot",
	props: {
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "vertical"
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		selectionBehavior: {
			type: String,
			required: !1,
			default: "toggle"
		},
		highlightOnHover: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"entryFocus",
		"leave"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		let props = __props, emits = __emit, { multiple, highlightOnHover, orientation, disabled, selectionBehavior, dir: propDir } = toRefs(props), { getItems } = useCollection({ isProvider: !0 }), { handleTypeaheadSearch } = useTypeahead(), { primitiveElement, currentElement } = usePrimitiveElement(), kbd = useKbd(), dir = useDirection(propDir), isFormControl = useFormControl(currentElement), firstValue = ref(), isUserAction = ref(!1), focusable = ref(!0), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue ?? (multiple.value ? [] : void 0),
			passive: props.modelValue === void 0,
			deep: !0
		});
		function onValueChange(val) {
			if (isUserAction.value = !0, props.multiple) {
				let modelArray = Array.isArray(modelValue.value) ? [...modelValue.value] : [], index = modelArray.findIndex((i) => compare$1(i, val, props.by));
				props.selectionBehavior === "toggle" ? (index === -1 ? modelArray.push(val) : modelArray.splice(index, 1), modelValue.value = modelArray) : (modelValue.value = [val], firstValue.value = val);
			} else props.selectionBehavior === "toggle" && compare$1(modelValue.value, val, props.by) ? modelValue.value = void 0 : modelValue.value = val;
			setTimeout(() => {
				isUserAction.value = !1;
			}, 1);
		}
		let highlightedElement = ref(null), previousElement = ref(null), isVirtual = ref(!1), isComposing = ref(!1), virtualFocusHook = createEventHook(), virtualKeydownHook = createEventHook(), virtualHighlightHook = createEventHook();
		function getCollectionItem() {
			return getItems().map((i) => i.ref).filter((i) => i.dataset.disabled !== "");
		}
		function changeHighlight(el, scrollIntoView = !0, focus) {
			el && (highlightedElement.value = el, (focus ?? focusable.value) && highlightedElement.value.focus(), scrollIntoView && highlightedElement.value.scrollIntoView({ block: "nearest" }), emits("highlight", getItems().find((i) => i.ref === el)));
		}
		function highlightItem(value) {
			if (isVirtual.value) virtualHighlightHook.trigger(value);
			else {
				let item = getItems().find((i) => compare$1(i.value, value, props.by));
				item && (highlightedElement.value = item.ref, changeHighlight(item.ref));
			}
		}
		function onKeydownEnter(event) {
			highlightedElement.value && highlightedElement.value.isConnected && (event.preventDefault(), event.stopPropagation(), isComposing.value || highlightedElement.value.click());
		}
		function onKeydownTypeAhead(event) {
			if (focusable.value) {
				if (isUserAction.value = !0, isVirtual.value) virtualKeydownHook.trigger(event);
				else {
					let isMetaKey = event.altKey || event.ctrlKey || event.metaKey;
					if (isMetaKey && event.key === "a" && multiple.value) {
						let collection = getItems();
						modelValue.value = [...collection.map((i) => i.value)], event.preventDefault();
						let lastItem = collection.at(-1);
						lastItem && changeHighlight(lastItem.ref);
					} else if (!isMetaKey) {
						let el = handleTypeaheadSearch(event.key, getItems());
						el && changeHighlight(el);
					}
				}
				setTimeout(() => {
					isUserAction.value = !1;
				}, 1);
			}
		}
		function onCompositionStart() {
			isComposing.value = !0;
		}
		function onCompositionEnd() {
			nextTick(() => {
				isComposing.value = !1;
			});
		}
		function highlightFirstItem() {
			nextTick(() => {
				onKeydownNavigation(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function onLeave(event) {
			let el = highlightedElement.value;
			el?.isConnected && (previousElement.value = el), highlightedElement.value = null, emits("leave", event);
		}
		function onEnter(event) {
			let entryFocusEvent = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			if (event.currentTarget?.dispatchEvent(entryFocusEvent), emits("entryFocus", entryFocusEvent), !entryFocusEvent.defaultPrevented) if (previousElement.value) changeHighlight(previousElement.value);
			else {
				let el = getCollectionItem()?.[0];
				changeHighlight(el);
			}
		}
		function onKeydownNavigation(event) {
			let intent = getFocusIntent(event, orientation.value, dir.value);
			if (!intent) return;
			let collection = getCollectionItem();
			if (highlightedElement.value) {
				if (intent === "last") collection.reverse();
				else if (intent === "prev" || intent === "next") {
					intent === "prev" && collection.reverse();
					let currentIndex = collection.indexOf(highlightedElement.value);
					collection = collection.slice(currentIndex + 1);
				}
				handleMultipleReplace(event, collection[0]);
			}
			if (collection.length) {
				let index = !highlightedElement.value && intent === "prev" ? collection.length - 1 : 0;
				changeHighlight(collection[index]);
			}
			if (isVirtual.value) return virtualKeydownHook.trigger(event);
		}
		function handleMultipleReplace(event, targetEl) {
			if (!(isVirtual.value || props.selectionBehavior !== "replace" || !multiple.value || !Array.isArray(modelValue.value)) && !((event.altKey || event.ctrlKey || event.metaKey) && !event.shiftKey) && event.shiftKey) {
				let collection = getItems().filter((i) => i.ref.dataset.disabled !== ""), lastValue = collection.find((i) => i.ref === targetEl)?.value;
				if (event.key === kbd.END ? lastValue = collection.at(-1)?.value : event.key === kbd.HOME && (lastValue = collection[0]?.value), !lastValue || !firstValue.value) return;
				modelValue.value = findValuesBetween(collection.map((i) => i.value), firstValue.value, lastValue);
			}
		}
		async function highlightSelected(event, scroll = !0) {
			if (isClient) if (await nextTick(), isVirtual.value) virtualFocusHook.trigger({
				event,
				scroll
			});
			else {
				let collection = getCollectionItem(), item = collection.find((i) => i.dataset.state === "checked"), focus = scroll ? void 0 : !1;
				item ? changeHighlight(item, scroll, focus) : collection.length && changeHighlight(collection[0], scroll, focus);
			}
		}
		let hasHighlightedOnMount = !1;
		return watch(modelValue, () => {
			if (!isUserAction.value) {
				let scroll = hasHighlightedOnMount;
				hasHighlightedOnMount = !0, nextTick(() => {
					highlightSelected(void 0, scroll);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), __expose({
			highlightedElement,
			highlightItem,
			highlightFirstItem,
			highlightSelected,
			getItems
		}), provideListboxRootContext({
			modelValue,
			onValueChange,
			multiple,
			orientation,
			dir,
			disabled,
			highlightOnHover,
			highlightedElement,
			isVirtual,
			virtualFocusHook,
			virtualKeydownHook,
			virtualHighlightHook,
			by: props.by,
			firstValue,
			selectionBehavior,
			focusable,
			onLeave,
			onEnter,
			changeHighlight,
			onKeydownEnter,
			onKeydownNavigation,
			onKeydownTypeAhead,
			onCompositionStart,
			onCompositionEnd,
			highlightFirstItem
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref_key: "primitiveElement",
			ref: primitiveElement,
			as: _ctx.as,
			"as-child": _ctx.asChild,
			dir: unref(dir),
			"data-disabled": unref(disabled) ? "" : void 0,
			onPointerleave: onLeave,
			onFocusout: _cache[0] ||= async (event) => {
				let target = event.relatedTarget || event.target;
				await nextTick(), highlightedElement.value && unref(currentElement) && !unref(currentElement).contains(target) && onLeave(event);
			}
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { modelValue: unref(modelValue) }), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), {
				key: 0,
				name: _ctx.name,
				value: unref(modelValue),
				disabled: unref(disabled),
				required: _ctx.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : createCommentVNode("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), ListboxContent_default = defineComponent({
	__name: "ListboxContent",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let { CollectionSlot } = useCollection(), rootContext = injectListboxRootContext(), isClickFocus = refAutoReset(!1, 10);
		return (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionSlot), null, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				role: "listbox",
				as: _ctx.as,
				"as-child": _ctx.asChild,
				tabindex: unref(rootContext).focusable.value ? unref(rootContext).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": unref(rootContext).orientation.value,
				"aria-multiselectable": !!unref(rootContext).multiple.value,
				"data-orientation": unref(rootContext).orientation.value,
				onMousedown: _cache[0] ||= withModifiers(($event) => isClickFocus.value = !0, ["left"]),
				onFocus: _cache[1] ||= (ev) => {
					unref(isClickFocus) || unref(rootContext).onEnter(ev);
				},
				onKeydown: [
					_cache[2] ||= withKeys((event) => {
						unref(rootContext).orientation.value === "vertical" && (event.key === "ArrowLeft" || event.key === "ArrowRight") || unref(rootContext).orientation.value === "horizontal" && (event.key === "ArrowUp" || event.key === "ArrowDown") || (event.preventDefault(), unref(rootContext).focusable.value && unref(rootContext).onKeydownNavigation(event));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					withKeys(unref(rootContext).onKeydownEnter, ["enter"]),
					unref(rootContext).onKeydownTypeAhead
				]
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"as",
				"as-child",
				"tabindex",
				"aria-orientation",
				"aria-multiselectable",
				"data-orientation",
				"onKeydown"
			])]),
			_: 3
		}));
	}
}), ListboxFilter_default = defineComponent({
	__name: "ListboxFilter",
	props: {
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, modelValue = useVModel(props, "modelValue", __emit, {
			defaultValue: "",
			passive: props.modelValue === void 0
		}), rootContext = injectListboxRootContext(), { primitiveElement, currentElement } = usePrimitiveElement(), disabled = computed(() => props.disabled || rootContext.disabled.value || !1), activedescendant = ref();
		watchSyncEffect(() => activedescendant.value = rootContext.highlightedElement.value?.id), onMounted(() => {
			rootContext.focusable.value = !1, setTimeout(() => {
				props.autoFocus && currentElement.value?.focus();
			}, 1);
		}), onUnmounted(() => {
			rootContext.focusable.value = !0;
		});
		let { isComposing, handleCompositionStart, handleCompositionEnd } = useComposing((event) => {
			modelValue.value = event.target.value, rootContext.onCompositionEnd(), rootContext.highlightFirstItem();
		});
		function onCompositionStart() {
			rootContext.onCompositionStart(), handleCompositionStart();
		}
		function handleInput(event) {
			isComposing.value || (modelValue.value = event.target.value, rootContext.highlightFirstItem());
		}
		function handleKeydownNavigation(event) {
			isComposing.value || (event.preventDefault(), rootContext.onKeydownNavigation(event));
		}
		function handleKeydownEnter(event) {
			isComposing.value || rootContext.onKeydownEnter(event);
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref_key: "primitiveElement",
			ref: primitiveElement,
			as: _ctx.as,
			"as-child": _ctx.asChild,
			value: unref(modelValue),
			disabled: disabled.value ? "" : void 0,
			"data-disabled": disabled.value ? "" : void 0,
			"aria-disabled": disabled.value ?? void 0,
			"aria-activedescendant": activedescendant.value,
			type: "text",
			onKeydown: [withKeys(handleKeydownNavigation, [
				"down",
				"up",
				"home",
				"end"
			]), withKeys(handleKeydownEnter, ["enter"])],
			onInput: handleInput,
			onCompositionstart: onCompositionStart,
			onCompositionend: unref(handleCompositionEnd)
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { modelValue: unref(modelValue) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"value",
			"disabled",
			"data-disabled",
			"aria-disabled",
			"aria-activedescendant",
			"onCompositionend"
		]));
	}
}), [injectListboxGroupContext, provideListboxGroupContext] = createContext$1("ListboxGroup"), ListboxGroup_default = defineComponent({
	__name: "ListboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, id = useId(void 0, "reka-listbox-group");
		return provideListboxGroupContext({ id }), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps({ role: "group" }, props, { "aria-labelledby": unref(id) }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), LISTBOX_SELECT = "listbox.select", [injectListboxItemContext, provideListboxItemContext] = createContext$1("ListboxItem"), ListboxItem_default = defineComponent({
	__name: "ListboxItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, id = useId(void 0, "reka-listbox-item"), { CollectionItem } = useCollection(), { forwardRef, currentElement } = useForwardExpose(), rootContext = injectListboxRootContext(), isHighlighted = computed(() => currentElement.value != null && currentElement.value === rootContext.highlightedElement.value), isSelected = computed(() => valueComparator$1(rootContext.modelValue.value, props.value, rootContext.by)), disabled = computed(() => rootContext.disabled.value || props.disabled);
		async function handleSelect(ev) {
			emits("select", ev), !ev?.defaultPrevented && !disabled.value && ev && (rootContext.onValueChange(props.value), rootContext.changeHighlight(currentElement.value));
		}
		function handleSelectCustomEvent(ev) {
			handleAndDispatchCustomEvent(LISTBOX_SELECT, handleSelect, {
				originalEvent: ev,
				value: props.value
			});
		}
		return provideListboxItemContext({ isSelected }), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionItem), { value: _ctx.value }, {
			default: withCtx(() => [withMemo([
				isHighlighted.value,
				isSelected.value,
				disabled.value,
				unref(rootContext).focusable.value
			], () => createVNode(unref(Primitive), mergeProps({ id: unref(id) }, _ctx.$attrs, {
				ref: unref(forwardRef),
				role: "option",
				tabindex: unref(rootContext).focusable.value ? isHighlighted.value ? "0" : "-1" : -1,
				"aria-selected": isSelected.value,
				as: _ctx.as,
				"as-child": _ctx.asChild,
				disabled: disabled.value ? "" : void 0,
				"data-disabled": disabled.value ? "" : void 0,
				"data-highlighted": isHighlighted.value ? "" : void 0,
				"data-state": isSelected.value ? "checked" : "unchecked",
				onClick: handleSelectCustomEvent,
				onKeydown: withKeys(withModifiers(handleSelectCustomEvent, ["prevent"]), ["space"]),
				onPointermove: _cache[0] ||= () => {
					unref(rootContext).highlightedElement.value !== unref(currentElement) && unref(rootContext).highlightOnHover.value && unref(rootContext).changeHighlight(unref(currentElement), !1, !1);
				}
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"tabindex",
				"aria-selected",
				"as",
				"as-child",
				"disabled",
				"data-disabled",
				"data-highlighted",
				"data-state",
				"onKeydown"
			]), _cache, 1)]),
			_: 3
		}, 8, ["value"]));
	}
}), ListboxItemIndicator_default = defineComponent({
	__name: "ListboxItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props;
		useForwardExpose();
		let itemContext = injectListboxItemContext();
		return (_ctx, _cache) => unref(itemContext).isSelected.value ? (openBlock(), createBlock(unref(Primitive), mergeProps({
			key: 0,
			"aria-hidden": "true"
		}, props), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16)) : createCommentVNode("v-if", !0);
	}
}), [injectPopperRootContext, providePopperRootContext] = createContext$1("PopperRoot"), PopperRoot_default = defineComponent({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(__props) {
		let anchor = ref();
		return providePopperRootContext({
			anchor,
			onAnchorChange: (element) => anchor.value = element
		}), (_ctx, _cache) => renderSlot(_ctx.$slots, "default");
	}
}), PopperAnchor_default = defineComponent({
	__name: "PopperAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, { forwardRef, currentElement } = useForwardExpose(), rootContext = injectPopperRootContext();
		return watchPostEffect(() => {
			rootContext.onAnchorChange(props.reference ?? currentElement.value);
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref: unref(forwardRef),
			as: _ctx.as,
			"as-child": _ctx.asChild
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Popper/utils.js
function isNotNull(value) {
	return value !== null;
}
function transformOrigin(options) {
	return {
		name: "transformOrigin",
		options,
		fn(data) {
			let { placement, rects, middlewareData } = data, isArrowHidden = middlewareData.arrow?.centerOffset !== 0, arrowWidth = isArrowHidden ? 0 : options.arrowWidth, arrowHeight = isArrowHidden ? 0 : options.arrowHeight, [placedSide, placedAlign] = getSideAndAlignFromPlacement(placement), noArrowAlignX = {
				start: options.dir === "rtl" ? "100%" : "0%",
				center: "50%",
				end: options.dir === "rtl" ? "0%" : "100%"
			}[placedAlign], noArrowAlignY = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[placedAlign], arrowXCenter = (middlewareData.arrow?.x ?? 0) + arrowWidth / 2, arrowYCenter = (middlewareData.arrow?.y ?? 0) + arrowHeight / 2, x = "", y = "";
			return placedSide === "bottom" ? (x = isArrowHidden ? noArrowAlignX : `${arrowXCenter}px`, y = `${-arrowHeight}px`) : placedSide === "top" ? (x = isArrowHidden ? noArrowAlignX : `${arrowXCenter}px`, y = `${rects.floating.height + arrowHeight}px`) : placedSide === "right" ? (x = `${-arrowHeight}px`, y = isArrowHidden ? noArrowAlignY : `${arrowYCenter}px`) : placedSide === "left" && (x = `${rects.floating.width + arrowHeight}px`, y = isArrowHidden ? noArrowAlignY : `${arrowYCenter}px`), { data: {
				x,
				y
			} };
		}
	};
}
function getSideAndAlignFromPlacement(placement) {
	let [side, align = "center"] = placement.split("-");
	return [side, align];
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+utils@0.2.10/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var sides = [
	"top",
	"right",
	"bottom",
	"left"
], min = Math.min, max = Math.max, round = Math.round, floor = Math.floor, createCoords = (v) => ({
	x: v,
	y: v
}), oppositeSideMap = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
}, oppositeAlignmentMap = {
	start: "end",
	end: "start"
};
function clamp(start, value, end) {
	return max(start, min(value, end));
}
function evaluate(value, param) {
	return typeof value == "function" ? value(param) : value;
}
function getSide(placement) {
	return placement.split("-")[0];
}
function getAlignment(placement) {
	return placement.split("-")[1];
}
function getOppositeAxis(axis) {
	return axis === "x" ? "y" : "x";
}
function getAxisLength(axis) {
	return axis === "y" ? "height" : "width";
}
var yAxisSides = new Set(["top", "bottom"]);
function getSideAxis(placement) {
	return yAxisSides.has(getSide(placement)) ? "y" : "x";
}
function getAlignmentAxis(placement) {
	return getOppositeAxis(getSideAxis(placement));
}
function getAlignmentSides(placement, rects, rtl) {
	rtl === void 0 && (rtl = !1);
	let alignment = getAlignment(placement), alignmentAxis = getAlignmentAxis(placement), length = getAxisLength(alignmentAxis), mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
	return rects.reference[length] > rects.floating[length] && (mainAlignmentSide = getOppositePlacement(mainAlignmentSide)), [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
}
function getExpandedPlacements(placement) {
	let oppositePlacement = getOppositePlacement(placement);
	return [
		getOppositeAlignmentPlacement(placement),
		oppositePlacement,
		getOppositeAlignmentPlacement(oppositePlacement)
	];
}
function getOppositeAlignmentPlacement(placement) {
	return placement.replace(/start|end/g, (alignment) => oppositeAlignmentMap[alignment]);
}
var lrPlacement = ["left", "right"], rlPlacement = ["right", "left"], tbPlacement = ["top", "bottom"], btPlacement = ["bottom", "top"];
function getSideList(side, isStart, rtl) {
	switch (side) {
		case "top":
		case "bottom": return rtl ? isStart ? rlPlacement : lrPlacement : isStart ? lrPlacement : rlPlacement;
		case "left":
		case "right": return isStart ? tbPlacement : btPlacement;
		default: return [];
	}
}
function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
	let alignment = getAlignment(placement), list = getSideList(getSide(placement), direction === "start", rtl);
	return alignment && (list = list.map((side) => side + "-" + alignment), flipAlignment && (list = list.concat(list.map(getOppositeAlignmentPlacement)))), list;
}
function getOppositePlacement(placement) {
	return placement.replace(/left|right|bottom|top/g, (side) => oppositeSideMap[side]);
}
function expandPaddingObject(padding) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...padding
	};
}
function getPaddingObject(padding) {
	return typeof padding == "number" ? {
		top: padding,
		right: padding,
		bottom: padding,
		left: padding
	} : expandPaddingObject(padding);
}
function rectToClientRect(rect) {
	let { x, y, width, height } = rect;
	return {
		width,
		height,
		top: y,
		left: x,
		right: x + width,
		bottom: y + height,
		x,
		y
	};
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+core@1.7.3/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function computeCoordsFromPlacement(_ref, placement, rtl) {
	let { reference, floating } = _ref, sideAxis = getSideAxis(placement), alignmentAxis = getAlignmentAxis(placement), alignLength = getAxisLength(alignmentAxis), side = getSide(placement), isVertical = sideAxis === "y", commonX = reference.x + reference.width / 2 - floating.width / 2, commonY = reference.y + reference.height / 2 - floating.height / 2, commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2, coords;
	switch (side) {
		case "top":
			coords = {
				x: commonX,
				y: reference.y - floating.height
			};
			break;
		case "bottom":
			coords = {
				x: commonX,
				y: reference.y + reference.height
			};
			break;
		case "right":
			coords = {
				x: reference.x + reference.width,
				y: commonY
			};
			break;
		case "left":
			coords = {
				x: reference.x - floating.width,
				y: commonY
			};
			break;
		default: coords = {
			x: reference.x,
			y: reference.y
		};
	}
	switch (getAlignment(placement)) {
		case "start":
			coords[alignmentAxis] -= commonAlign * (rtl && isVertical ? -1 : 1);
			break;
		case "end":
			coords[alignmentAxis] += commonAlign * (rtl && isVertical ? -1 : 1);
			break;
	}
	return coords;
}
var computePosition$1 = async (reference, floating, config) => {
	let { placement = "bottom", strategy = "absolute", middleware = [], platform } = config, validMiddleware = middleware.filter(Boolean), rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(floating)), rects = await platform.getElementRects({
		reference,
		floating,
		strategy
	}), { x, y } = computeCoordsFromPlacement(rects, placement, rtl), statefulPlacement = placement, middlewareData = {}, resetCount = 0;
	for (let i = 0; i < validMiddleware.length; i++) {
		let { name, fn } = validMiddleware[i], { x: nextX, y: nextY, data, reset } = await fn({
			x,
			y,
			initialPlacement: placement,
			placement: statefulPlacement,
			strategy,
			middlewareData,
			rects,
			platform,
			elements: {
				reference,
				floating
			}
		});
		x = nextX ?? x, y = nextY ?? y, middlewareData = {
			...middlewareData,
			[name]: {
				...middlewareData[name],
				...data
			}
		}, reset && resetCount <= 50 && (resetCount++, typeof reset == "object" && (reset.placement && (statefulPlacement = reset.placement), reset.rects && (rects = reset.rects === !0 ? await platform.getElementRects({
			reference,
			floating,
			strategy
		}) : reset.rects), {x, y} = computeCoordsFromPlacement(rects, statefulPlacement, rtl)), i = -1);
	}
	return {
		x,
		y,
		placement: statefulPlacement,
		strategy,
		middlewareData
	};
};
async function detectOverflow(state, options) {
	options === void 0 && (options = {});
	let { x, y, platform, rects, elements, strategy } = state, { boundary = "clippingAncestors", rootBoundary = "viewport", elementContext = "floating", altBoundary = !1, padding = 0 } = evaluate(options, state), paddingObject = getPaddingObject(padding), element = elements[altBoundary ? elementContext === "floating" ? "reference" : "floating" : elementContext], clippingClientRect = rectToClientRect(await platform.getClippingRect({
		element: await (platform.isElement == null ? void 0 : platform.isElement(element)) ?? !0 ? element : element.contextElement || await (platform.getDocumentElement == null ? void 0 : platform.getDocumentElement(elements.floating)),
		boundary,
		rootBoundary,
		strategy
	})), rect = elementContext === "floating" ? {
		x,
		y,
		width: rects.floating.width,
		height: rects.floating.height
	} : rects.reference, offsetParent = await (platform.getOffsetParent == null ? void 0 : platform.getOffsetParent(elements.floating)), offsetScale = await (platform.isElement == null ? void 0 : platform.isElement(offsetParent)) && await (platform.getScale == null ? void 0 : platform.getScale(offsetParent)) || {
		x: 1,
		y: 1
	}, elementClientRect = rectToClientRect(platform.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements,
		rect,
		offsetParent,
		strategy
	}) : rect);
	return {
		top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
		bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
		left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
		right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
	};
}
var arrow$2 = (options) => ({
	name: "arrow",
	options,
	async fn(state) {
		let { x, y, placement, rects, platform, elements, middlewareData } = state, { element, padding = 0 } = evaluate(options, state) || {};
		if (element == null) return {};
		let paddingObject = getPaddingObject(padding), coords = {
			x,
			y
		}, axis = getAlignmentAxis(placement), length = getAxisLength(axis), arrowDimensions = await platform.getDimensions(element), isYAxis = axis === "y", minProp = isYAxis ? "top" : "left", maxProp = isYAxis ? "bottom" : "right", clientProp = isYAxis ? "clientHeight" : "clientWidth", endDiff = rects.reference[length] + rects.reference[axis] - coords[axis] - rects.floating[length], startDiff = coords[axis] - rects.reference[axis], arrowOffsetParent = await (platform.getOffsetParent == null ? void 0 : platform.getOffsetParent(element)), clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
		(!clientSize || !await (platform.isElement == null ? void 0 : platform.isElement(arrowOffsetParent))) && (clientSize = elements.floating[clientProp] || rects.floating[length]);
		let centerToReference = endDiff / 2 - startDiff / 2, largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1, minPadding = min(paddingObject[minProp], largestPossiblePadding), maxPadding = min(paddingObject[maxProp], largestPossiblePadding), min$1 = minPadding, max = clientSize - arrowDimensions[length] - maxPadding, center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference, offset = clamp(min$1, center, max), shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset && rects.reference[length] / 2 - (center < min$1 ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0, alignmentOffset = shouldAddOffset ? center < min$1 ? center - min$1 : center - max : 0;
		return {
			[axis]: coords[axis] + alignmentOffset,
			data: {
				[axis]: offset,
				centerOffset: center - offset - alignmentOffset,
				...shouldAddOffset && { alignmentOffset }
			},
			reset: shouldAddOffset
		};
	}
}), flip$1 = function(options) {
	return options === void 0 && (options = {}), {
		name: "flip",
		options,
		async fn(state) {
			var _middlewareData$arrow;
			let { placement, middlewareData, rects, initialPlacement, platform, elements } = state, { mainAxis: checkMainAxis = !0, crossAxis: checkCrossAxis = !0, fallbackPlacements: specifiedFallbackPlacements, fallbackStrategy = "bestFit", fallbackAxisSideDirection = "none", flipAlignment = !0, ...detectOverflowOptions } = evaluate(options, state);
			if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) return {};
			let side = getSide(placement), initialSideAxis = getSideAxis(initialPlacement), isBasePlacement = getSide(initialPlacement) === initialPlacement, rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)), fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement)), hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
			!specifiedFallbackPlacements && hasFallbackAxisSideDirection && fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
			let placements = [initialPlacement, ...fallbackPlacements], overflow = await detectOverflow(state, detectOverflowOptions), overflows = [], overflowsData = middlewareData.flip?.overflows || [];
			if (checkMainAxis && overflows.push(overflow[side]), checkCrossAxis) {
				let sides = getAlignmentSides(placement, rects, rtl);
				overflows.push(overflow[sides[0]], overflow[sides[1]]);
			}
			if (overflowsData = [...overflowsData, {
				placement,
				overflows
			}], !overflows.every((side) => side <= 0)) {
				let nextIndex = (middlewareData.flip?.index || 0) + 1, nextPlacement = placements[nextIndex];
				if (nextPlacement && (!(checkCrossAxis === "alignment" && initialSideAxis !== getSideAxis(nextPlacement)) || overflowsData.every((d) => getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : !0))) return {
					data: {
						index: nextIndex,
						overflows: overflowsData
					},
					reset: { placement: nextPlacement }
				};
				let resetPlacement = overflowsData.filter((d) => d.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]?.placement;
				if (!resetPlacement) switch (fallbackStrategy) {
					case "bestFit": {
						let placement = overflowsData.filter((d) => {
							if (hasFallbackAxisSideDirection) {
								let currentSideAxis = getSideAxis(d.placement);
								return currentSideAxis === initialSideAxis || currentSideAxis === "y";
							}
							return !0;
						}).map((d) => [d.placement, d.overflows.filter((overflow) => overflow > 0).reduce((acc, overflow) => acc + overflow, 0)]).sort((a, b) => a[1] - b[1])[0]?.[0];
						placement && (resetPlacement = placement);
						break;
					}
					case "initialPlacement":
						resetPlacement = initialPlacement;
						break;
				}
				if (placement !== resetPlacement) return { reset: { placement: resetPlacement } };
			}
			return {};
		}
	};
};
function getSideOffsets(overflow, rect) {
	return {
		top: overflow.top - rect.height,
		right: overflow.right - rect.width,
		bottom: overflow.bottom - rect.height,
		left: overflow.left - rect.width
	};
}
function isAnySideFullyClipped(overflow) {
	return sides.some((side) => overflow[side] >= 0);
}
var hide$1 = function(options) {
	return options === void 0 && (options = {}), {
		name: "hide",
		options,
		async fn(state) {
			let { rects } = state, { strategy = "referenceHidden", ...detectOverflowOptions } = evaluate(options, state);
			switch (strategy) {
				case "referenceHidden": {
					let offsets = getSideOffsets(await detectOverflow(state, {
						...detectOverflowOptions,
						elementContext: "reference"
					}), rects.reference);
					return { data: {
						referenceHiddenOffsets: offsets,
						referenceHidden: isAnySideFullyClipped(offsets)
					} };
				}
				case "escaped": {
					let offsets = getSideOffsets(await detectOverflow(state, {
						...detectOverflowOptions,
						altBoundary: !0
					}), rects.floating);
					return { data: {
						escapedOffsets: offsets,
						escaped: isAnySideFullyClipped(offsets)
					} };
				}
				default: return {};
			}
		}
	};
}, originSides = new Set(["left", "top"]);
async function convertValueToCoords(state, options) {
	let { placement, platform, elements } = state, rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)), side = getSide(placement), alignment = getAlignment(placement), isVertical = getSideAxis(placement) === "y", mainAxisMulti = originSides.has(side) ? -1 : 1, crossAxisMulti = rtl && isVertical ? -1 : 1, rawValue = evaluate(options, state), { mainAxis, crossAxis, alignmentAxis } = typeof rawValue == "number" ? {
		mainAxis: rawValue,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: rawValue.mainAxis || 0,
		crossAxis: rawValue.crossAxis || 0,
		alignmentAxis: rawValue.alignmentAxis
	};
	return alignment && typeof alignmentAxis == "number" && (crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis), isVertical ? {
		x: crossAxis * crossAxisMulti,
		y: mainAxis * mainAxisMulti
	} : {
		x: mainAxis * mainAxisMulti,
		y: crossAxis * crossAxisMulti
	};
}
var offset$1 = function(options) {
	return options === void 0 && (options = 0), {
		name: "offset",
		options,
		async fn(state) {
			var _middlewareData$arrow;
			let { x, y, placement, middlewareData } = state, diffCoords = await convertValueToCoords(state, options);
			return placement === middlewareData.offset?.placement && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset ? {} : {
				x: x + diffCoords.x,
				y: y + diffCoords.y,
				data: {
					...diffCoords,
					placement
				}
			};
		}
	};
}, shift$1 = function(options) {
	return options === void 0 && (options = {}), {
		name: "shift",
		options,
		async fn(state) {
			let { x, y, placement } = state, { mainAxis: checkMainAxis = !0, crossAxis: checkCrossAxis = !1, limiter = { fn: (_ref) => {
				let { x, y } = _ref;
				return {
					x,
					y
				};
			} }, ...detectOverflowOptions } = evaluate(options, state), coords = {
				x,
				y
			}, overflow = await detectOverflow(state, detectOverflowOptions), crossAxis = getSideAxis(getSide(placement)), mainAxis = getOppositeAxis(crossAxis), mainAxisCoord = coords[mainAxis], crossAxisCoord = coords[crossAxis];
			if (checkMainAxis) {
				let minSide = mainAxis === "y" ? "top" : "left", maxSide = mainAxis === "y" ? "bottom" : "right", min = mainAxisCoord + overflow[minSide], max = mainAxisCoord - overflow[maxSide];
				mainAxisCoord = clamp(min, mainAxisCoord, max);
			}
			if (checkCrossAxis) {
				let minSide = crossAxis === "y" ? "top" : "left", maxSide = crossAxis === "y" ? "bottom" : "right", min = crossAxisCoord + overflow[minSide], max = crossAxisCoord - overflow[maxSide];
				crossAxisCoord = clamp(min, crossAxisCoord, max);
			}
			let limitedCoords = limiter.fn({
				...state,
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord
			});
			return {
				...limitedCoords,
				data: {
					x: limitedCoords.x - x,
					y: limitedCoords.y - y,
					enabled: {
						[mainAxis]: checkMainAxis,
						[crossAxis]: checkCrossAxis
					}
				}
			};
		}
	};
}, limitShift$1 = function(options) {
	return options === void 0 && (options = {}), {
		options,
		fn(state) {
			let { x, y, placement, rects, middlewareData } = state, { offset = 0, mainAxis: checkMainAxis = !0, crossAxis: checkCrossAxis = !0 } = evaluate(options, state), coords = {
				x,
				y
			}, crossAxis = getSideAxis(placement), mainAxis = getOppositeAxis(crossAxis), mainAxisCoord = coords[mainAxis], crossAxisCoord = coords[crossAxis], rawOffset = evaluate(offset, state), computedOffset = typeof rawOffset == "number" ? {
				mainAxis: rawOffset,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...rawOffset
			};
			if (checkMainAxis) {
				let len = mainAxis === "y" ? "height" : "width", limitMin = rects.reference[mainAxis] - rects.floating[len] + computedOffset.mainAxis, limitMax = rects.reference[mainAxis] + rects.reference[len] - computedOffset.mainAxis;
				mainAxisCoord < limitMin ? mainAxisCoord = limitMin : mainAxisCoord > limitMax && (mainAxisCoord = limitMax);
			}
			if (checkCrossAxis) {
				let len = mainAxis === "y" ? "width" : "height", isOriginSide = originSides.has(getSide(placement)), limitMin = rects.reference[crossAxis] - rects.floating[len] + (isOriginSide && middlewareData.offset?.[crossAxis] || 0) + (isOriginSide ? 0 : computedOffset.crossAxis), limitMax = rects.reference[crossAxis] + rects.reference[len] + (isOriginSide ? 0 : middlewareData.offset?.[crossAxis] || 0) - (isOriginSide ? computedOffset.crossAxis : 0);
				crossAxisCoord < limitMin ? crossAxisCoord = limitMin : crossAxisCoord > limitMax && (crossAxisCoord = limitMax);
			}
			return {
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord
			};
		}
	};
}, size$1 = function(options) {
	return options === void 0 && (options = {}), {
		name: "size",
		options,
		async fn(state) {
			var _state$middlewareData, _state$middlewareData2;
			let { placement, rects, platform, elements } = state, { apply = () => {}, ...detectOverflowOptions } = evaluate(options, state), overflow = await detectOverflow(state, detectOverflowOptions), side = getSide(placement), alignment = getAlignment(placement), isYAxis = getSideAxis(placement) === "y", { width, height } = rects.floating, heightSide, widthSide;
			side === "top" || side === "bottom" ? (heightSide = side, widthSide = alignment === (await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right") : (widthSide = side, heightSide = alignment === "end" ? "top" : "bottom");
			let maximumClippingHeight = height - overflow.top - overflow.bottom, maximumClippingWidth = width - overflow.left - overflow.right, overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight), overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth), noShift = !state.middlewareData.shift, availableHeight = overflowAvailableHeight, availableWidth = overflowAvailableWidth;
			if ((_state$middlewareData = state.middlewareData.shift) != null && _state$middlewareData.enabled.x && (availableWidth = maximumClippingWidth), (_state$middlewareData2 = state.middlewareData.shift) != null && _state$middlewareData2.enabled.y && (availableHeight = maximumClippingHeight), noShift && !alignment) {
				let xMin = max(overflow.left, 0), xMax = max(overflow.right, 0), yMin = max(overflow.top, 0), yMax = max(overflow.bottom, 0);
				isYAxis ? availableWidth = width - 2 * (xMin !== 0 || xMax !== 0 ? xMin + xMax : max(overflow.left, overflow.right)) : availableHeight = height - 2 * (yMin !== 0 || yMax !== 0 ? yMin + yMax : max(overflow.top, overflow.bottom));
			}
			await apply({
				...state,
				availableWidth,
				availableHeight
			});
			let nextDimensions = await platform.getDimensions(elements.floating);
			return width !== nextDimensions.width || height !== nextDimensions.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/.pnpm/@floating-ui+utils@0.2.10/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function hasWindow() {
	return typeof window < "u";
}
function getNodeName(node) {
	return isNode(node) ? (node.nodeName || "").toLowerCase() : "#document";
}
function getWindow(node) {
	var _node$ownerDocument;
	return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
}
function getDocumentElement(node) {
	return ((isNode(node) ? node.ownerDocument : node.document) || window.document)?.documentElement;
}
function isNode(value) {
	return hasWindow() ? value instanceof Node || value instanceof getWindow(value).Node : !1;
}
function isElement(value) {
	return hasWindow() ? value instanceof Element || value instanceof getWindow(value).Element : !1;
}
function isHTMLElement(value) {
	return hasWindow() ? value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement : !1;
}
function isShadowRoot(value) {
	return !hasWindow() || typeof ShadowRoot > "u" ? !1 : value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}
var invalidOverflowDisplayValues = new Set(["inline", "contents"]);
function isOverflowElement(element) {
	let { overflow, overflowX, overflowY, display } = getComputedStyle$1(element);
	return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && !invalidOverflowDisplayValues.has(display);
}
var tableElements = new Set([
	"table",
	"td",
	"th"
]);
function isTableElement(element) {
	return tableElements.has(getNodeName(element));
}
var topLayerSelectors = [":popover-open", ":modal"];
function isTopLayer(element) {
	return topLayerSelectors.some((selector) => {
		try {
			return element.matches(selector);
		} catch {
			return !1;
		}
	});
}
var transformProperties = [
	"transform",
	"translate",
	"scale",
	"rotate",
	"perspective"
], willChangeValues = [
	"transform",
	"translate",
	"scale",
	"rotate",
	"perspective",
	"filter"
], containValues = [
	"paint",
	"layout",
	"strict",
	"content"
];
function isContainingBlock(elementOrCss) {
	let webkit = isWebKit(), css = isElement(elementOrCss) ? getComputedStyle$1(elementOrCss) : elementOrCss;
	return transformProperties.some((value) => css[value] ? css[value] !== "none" : !1) || (css.containerType ? css.containerType !== "normal" : !1) || !webkit && (css.backdropFilter ? css.backdropFilter !== "none" : !1) || !webkit && (css.filter ? css.filter !== "none" : !1) || willChangeValues.some((value) => (css.willChange || "").includes(value)) || containValues.some((value) => (css.contain || "").includes(value));
}
function getContainingBlock(element) {
	let currentNode = getParentNode(element);
	for (; isHTMLElement(currentNode) && !isLastTraversableNode(currentNode);) {
		if (isContainingBlock(currentNode)) return currentNode;
		if (isTopLayer(currentNode)) return null;
		currentNode = getParentNode(currentNode);
	}
	return null;
}
function isWebKit() {
	return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
var lastTraversableNodeNames = new Set([
	"html",
	"body",
	"#document"
]);
function isLastTraversableNode(node) {
	return lastTraversableNodeNames.has(getNodeName(node));
}
function getComputedStyle$1(element) {
	return getWindow(element).getComputedStyle(element);
}
function getNodeScroll(element) {
	return isElement(element) ? {
		scrollLeft: element.scrollLeft,
		scrollTop: element.scrollTop
	} : {
		scrollLeft: element.scrollX,
		scrollTop: element.scrollY
	};
}
function getParentNode(node) {
	if (getNodeName(node) === "html") return node;
	let result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
	return isShadowRoot(result) ? result.host : result;
}
function getNearestOverflowAncestor(node) {
	let parentNode = getParentNode(node);
	return isLastTraversableNode(parentNode) ? node.ownerDocument ? node.ownerDocument.body : node.body : isHTMLElement(parentNode) && isOverflowElement(parentNode) ? parentNode : getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(node, list, traverseIframes) {
	list === void 0 && (list = []), traverseIframes === void 0 && (traverseIframes = !0);
	let scrollableAncestor = getNearestOverflowAncestor(node), isBody = scrollableAncestor === node.ownerDocument?.body, win = getWindow(scrollableAncestor);
	if (isBody) {
		let frameElement = getFrameElement(win);
		return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
	}
	return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
}
function getFrameElement(win) {
	return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+dom@1.7.4/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function getCssDimensions(element) {
	let css = getComputedStyle$1(element), width = parseFloat(css.width) || 0, height = parseFloat(css.height) || 0, hasOffset = isHTMLElement(element), offsetWidth = hasOffset ? element.offsetWidth : width, offsetHeight = hasOffset ? element.offsetHeight : height, shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
	return shouldFallback && (width = offsetWidth, height = offsetHeight), {
		width,
		height,
		$: shouldFallback
	};
}
function unwrapElement$1(element) {
	return isElement(element) ? element : element.contextElement;
}
function getScale(element) {
	let domElement = unwrapElement$1(element);
	if (!isHTMLElement(domElement)) return createCoords(1);
	let rect = domElement.getBoundingClientRect(), { width, height, $ } = getCssDimensions(domElement), x = ($ ? round(rect.width) : rect.width) / width, y = ($ ? round(rect.height) : rect.height) / height;
	return (!x || !Number.isFinite(x)) && (x = 1), (!y || !Number.isFinite(y)) && (y = 1), {
		x,
		y
	};
}
var noOffsets = createCoords(0);
function getVisualOffsets(element) {
	let win = getWindow(element);
	return !isWebKit() || !win.visualViewport ? noOffsets : {
		x: win.visualViewport.offsetLeft,
		y: win.visualViewport.offsetTop
	};
}
function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
	return isFixed === void 0 && (isFixed = !1), !floatingOffsetParent || isFixed && floatingOffsetParent !== getWindow(element) ? !1 : isFixed;
}
function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
	includeScale === void 0 && (includeScale = !1), isFixedStrategy === void 0 && (isFixedStrategy = !1);
	let clientRect = element.getBoundingClientRect(), domElement = unwrapElement$1(element), scale = createCoords(1);
	includeScale && (offsetParent ? isElement(offsetParent) && (scale = getScale(offsetParent)) : scale = getScale(element));
	let visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0), x = (clientRect.left + visualOffsets.x) / scale.x, y = (clientRect.top + visualOffsets.y) / scale.y, width = clientRect.width / scale.x, height = clientRect.height / scale.y;
	if (domElement) {
		let win = getWindow(domElement), offsetWin = offsetParent && isElement(offsetParent) ? getWindow(offsetParent) : offsetParent, currentWin = win, currentIFrame = getFrameElement(currentWin);
		for (; currentIFrame && offsetParent && offsetWin !== currentWin;) {
			let iframeScale = getScale(currentIFrame), iframeRect = currentIFrame.getBoundingClientRect(), css = getComputedStyle$1(currentIFrame), left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x, top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
			x *= iframeScale.x, y *= iframeScale.y, width *= iframeScale.x, height *= iframeScale.y, x += left, y += top, currentWin = getWindow(currentIFrame), currentIFrame = getFrameElement(currentWin);
		}
	}
	return rectToClientRect({
		width,
		height,
		x,
		y
	});
}
function getWindowScrollBarX(element, rect) {
	let leftScroll = getNodeScroll(element).scrollLeft;
	return rect ? rect.left + leftScroll : getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
}
function getHTMLOffset(documentElement, scroll) {
	let htmlRect = documentElement.getBoundingClientRect();
	return {
		x: htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect),
		y: htmlRect.top + scroll.scrollTop
	};
}
function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
	let { elements, rect, offsetParent, strategy } = _ref, isFixed = strategy === "fixed", documentElement = getDocumentElement(offsetParent), topLayer = elements ? isTopLayer(elements.floating) : !1;
	if (offsetParent === documentElement || topLayer && isFixed) return rect;
	let scroll = {
		scrollLeft: 0,
		scrollTop: 0
	}, scale = createCoords(1), offsets = createCoords(0), isOffsetParentAnElement = isHTMLElement(offsetParent);
	if ((isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) && ((getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) && (scroll = getNodeScroll(offsetParent)), isHTMLElement(offsetParent))) {
		let offsetRect = getBoundingClientRect(offsetParent);
		scale = getScale(offsetParent), offsets.x = offsetRect.x + offsetParent.clientLeft, offsets.y = offsetRect.y + offsetParent.clientTop;
	}
	let htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
	return {
		width: rect.width * scale.x,
		height: rect.height * scale.y,
		x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
		y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
	};
}
function getClientRects(element) {
	return Array.from(element.getClientRects());
}
function getDocumentRect(element) {
	let html = getDocumentElement(element), scroll = getNodeScroll(element), body = element.ownerDocument.body, width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth), height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight), x = -scroll.scrollLeft + getWindowScrollBarX(element), y = -scroll.scrollTop;
	return getComputedStyle$1(body).direction === "rtl" && (x += max(html.clientWidth, body.clientWidth) - width), {
		width,
		height,
		x,
		y
	};
}
var SCROLLBAR_MAX = 25;
function getViewportRect(element, strategy) {
	let win = getWindow(element), html = getDocumentElement(element), visualViewport = win.visualViewport, width = html.clientWidth, height = html.clientHeight, x = 0, y = 0;
	if (visualViewport) {
		width = visualViewport.width, height = visualViewport.height;
		let visualViewportBased = isWebKit();
		(!visualViewportBased || visualViewportBased && strategy === "fixed") && (x = visualViewport.offsetLeft, y = visualViewport.offsetTop);
	}
	let windowScrollbarX = getWindowScrollBarX(html);
	if (windowScrollbarX <= 0) {
		let doc = html.ownerDocument, body = doc.body, bodyStyles = getComputedStyle(body), bodyMarginInline = doc.compatMode === "CSS1Compat" && parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0, clippingStableScrollbarWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
		clippingStableScrollbarWidth <= SCROLLBAR_MAX && (width -= clippingStableScrollbarWidth);
	} else windowScrollbarX <= SCROLLBAR_MAX && (width += windowScrollbarX);
	return {
		width,
		height,
		x,
		y
	};
}
var absoluteOrFixed = new Set(["absolute", "fixed"]);
function getInnerBoundingClientRect(element, strategy) {
	let clientRect = getBoundingClientRect(element, !0, strategy === "fixed"), top = clientRect.top + element.clientTop, left = clientRect.left + element.clientLeft, scale = isHTMLElement(element) ? getScale(element) : createCoords(1);
	return {
		width: element.clientWidth * scale.x,
		height: element.clientHeight * scale.y,
		x: left * scale.x,
		y: top * scale.y
	};
}
function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
	let rect;
	if (clippingAncestor === "viewport") rect = getViewportRect(element, strategy);
	else if (clippingAncestor === "document") rect = getDocumentRect(getDocumentElement(element));
	else if (isElement(clippingAncestor)) rect = getInnerBoundingClientRect(clippingAncestor, strategy);
	else {
		let visualOffsets = getVisualOffsets(element);
		rect = {
			x: clippingAncestor.x - visualOffsets.x,
			y: clippingAncestor.y - visualOffsets.y,
			width: clippingAncestor.width,
			height: clippingAncestor.height
		};
	}
	return rectToClientRect(rect);
}
function hasFixedPositionAncestor(element, stopNode) {
	let parentNode = getParentNode(element);
	return parentNode === stopNode || !isElement(parentNode) || isLastTraversableNode(parentNode) ? !1 : getComputedStyle$1(parentNode).position === "fixed" || hasFixedPositionAncestor(parentNode, stopNode);
}
function getClippingElementAncestors(element, cache) {
	let cachedResult = cache.get(element);
	if (cachedResult) return cachedResult;
	let result = getOverflowAncestors(element, [], !1).filter((el) => isElement(el) && getNodeName(el) !== "body"), currentContainingBlockComputedStyle = null, elementIsFixed = getComputedStyle$1(element).position === "fixed", currentNode = elementIsFixed ? getParentNode(element) : element;
	for (; isElement(currentNode) && !isLastTraversableNode(currentNode);) {
		let computedStyle = getComputedStyle$1(currentNode), currentNodeIsContaining = isContainingBlock(currentNode);
		!currentNodeIsContaining && computedStyle.position === "fixed" && (currentContainingBlockComputedStyle = null), (elementIsFixed ? !currentNodeIsContaining && !currentContainingBlockComputedStyle : !currentNodeIsContaining && computedStyle.position === "static" && currentContainingBlockComputedStyle && absoluteOrFixed.has(currentContainingBlockComputedStyle.position) || isOverflowElement(currentNode) && !currentNodeIsContaining && hasFixedPositionAncestor(element, currentNode)) ? result = result.filter((ancestor) => ancestor !== currentNode) : currentContainingBlockComputedStyle = computedStyle, currentNode = getParentNode(currentNode);
	}
	return cache.set(element, result), result;
}
function getClippingRect(_ref) {
	let { element, boundary, rootBoundary, strategy } = _ref, clippingAncestors = [...boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary), rootBoundary], firstClippingAncestor = clippingAncestors[0], clippingRect = clippingAncestors.reduce((accRect, clippingAncestor) => {
		let rect = getClientRectFromClippingAncestor(element, clippingAncestor, strategy);
		return accRect.top = max(rect.top, accRect.top), accRect.right = min(rect.right, accRect.right), accRect.bottom = min(rect.bottom, accRect.bottom), accRect.left = max(rect.left, accRect.left), accRect;
	}, getClientRectFromClippingAncestor(element, firstClippingAncestor, strategy));
	return {
		width: clippingRect.right - clippingRect.left,
		height: clippingRect.bottom - clippingRect.top,
		x: clippingRect.left,
		y: clippingRect.top
	};
}
function getDimensions(element) {
	let { width, height } = getCssDimensions(element);
	return {
		width,
		height
	};
}
function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
	let isOffsetParentAnElement = isHTMLElement(offsetParent), documentElement = getDocumentElement(offsetParent), isFixed = strategy === "fixed", rect = getBoundingClientRect(element, !0, isFixed, offsetParent), scroll = {
		scrollLeft: 0,
		scrollTop: 0
	}, offsets = createCoords(0);
	function setLeftRTLScrollbarOffset() {
		offsets.x = getWindowScrollBarX(documentElement);
	}
	if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) if ((getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) && (scroll = getNodeScroll(offsetParent)), isOffsetParentAnElement) {
		let offsetRect = getBoundingClientRect(offsetParent, !0, isFixed, offsetParent);
		offsets.x = offsetRect.x + offsetParent.clientLeft, offsets.y = offsetRect.y + offsetParent.clientTop;
	} else documentElement && setLeftRTLScrollbarOffset();
	isFixed && !isOffsetParentAnElement && documentElement && setLeftRTLScrollbarOffset();
	let htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
	return {
		x: rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x,
		y: rect.top + scroll.scrollTop - offsets.y - htmlOffset.y,
		width: rect.width,
		height: rect.height
	};
}
function isStaticPositioned(element) {
	return getComputedStyle$1(element).position === "static";
}
function getTrueOffsetParent(element, polyfill) {
	if (!isHTMLElement(element) || getComputedStyle$1(element).position === "fixed") return null;
	if (polyfill) return polyfill(element);
	let rawOffsetParent = element.offsetParent;
	return getDocumentElement(element) === rawOffsetParent && (rawOffsetParent = rawOffsetParent.ownerDocument.body), rawOffsetParent;
}
function getOffsetParent(element, polyfill) {
	let win = getWindow(element);
	if (isTopLayer(element)) return win;
	if (!isHTMLElement(element)) {
		let svgOffsetParent = getParentNode(element);
		for (; svgOffsetParent && !isLastTraversableNode(svgOffsetParent);) {
			if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) return svgOffsetParent;
			svgOffsetParent = getParentNode(svgOffsetParent);
		}
		return win;
	}
	let offsetParent = getTrueOffsetParent(element, polyfill);
	for (; offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent);) offsetParent = getTrueOffsetParent(offsetParent, polyfill);
	return offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent) ? win : offsetParent || getContainingBlock(element) || win;
}
var getElementRects = async function(data) {
	let getOffsetParentFn = this.getOffsetParent || getOffsetParent, getDimensionsFn = this.getDimensions, floatingDimensions = await getDimensionsFn(data.floating);
	return {
		reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
		floating: {
			x: 0,
			y: 0,
			width: floatingDimensions.width,
			height: floatingDimensions.height
		}
	};
};
function isRTL(element) {
	return getComputedStyle$1(element).direction === "rtl";
}
var platform = {
	convertOffsetParentRelativeRectToViewportRelativeRect,
	getDocumentElement,
	getClippingRect,
	getOffsetParent,
	getElementRects,
	getClientRects,
	getDimensions,
	getScale,
	isElement,
	isRTL
};
function rectsAreEqual(a, b) {
	return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}
function observeMove(element, onMove) {
	let io = null, timeoutId, root = getDocumentElement(element);
	function cleanup() {
		var _io;
		clearTimeout(timeoutId), (_io = io) == null || _io.disconnect(), io = null;
	}
	function refresh(skip, threshold) {
		skip === void 0 && (skip = !1), threshold === void 0 && (threshold = 1), cleanup();
		let elementRectForRootMargin = element.getBoundingClientRect(), { left, top, width, height } = elementRectForRootMargin;
		if (skip || onMove(), !width || !height) return;
		let insetTop = floor(top), insetRight = floor(root.clientWidth - (left + width)), insetBottom = floor(root.clientHeight - (top + height)), insetLeft = floor(left), options = {
			rootMargin: -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px",
			threshold: max(0, min(1, threshold)) || 1
		}, isFirstUpdate = !0;
		function handleObserve(entries) {
			let ratio = entries[0].intersectionRatio;
			if (ratio !== threshold) {
				if (!isFirstUpdate) return refresh();
				ratio ? refresh(!1, ratio) : timeoutId = setTimeout(() => {
					refresh(!1, 1e-7);
				}, 1e3);
			}
			ratio === 1 && !rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect()) && refresh(), isFirstUpdate = !1;
		}
		try {
			io = new IntersectionObserver(handleObserve, {
				...options,
				root: root.ownerDocument
			});
		} catch {
			io = new IntersectionObserver(handleObserve, options);
		}
		io.observe(element);
	}
	return refresh(!0), cleanup;
}
function autoUpdate(reference, floating, update, options) {
	options === void 0 && (options = {});
	let { ancestorScroll = !0, ancestorResize = !0, elementResize = typeof ResizeObserver == "function", layoutShift = typeof IntersectionObserver == "function", animationFrame = !1 } = options, referenceEl = unwrapElement$1(reference), ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...getOverflowAncestors(floating)] : [];
	ancestors.forEach((ancestor) => {
		ancestorScroll && ancestor.addEventListener("scroll", update, { passive: !0 }), ancestorResize && ancestor.addEventListener("resize", update);
	});
	let cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update) : null, reobserveFrame = -1, resizeObserver = null;
	elementResize && (resizeObserver = new ResizeObserver((_ref) => {
		let [firstEntry] = _ref;
		firstEntry && firstEntry.target === referenceEl && resizeObserver && (resizeObserver.unobserve(floating), cancelAnimationFrame(reobserveFrame), reobserveFrame = requestAnimationFrame(() => {
			var _resizeObserver;
			(_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
		})), update();
	}), referenceEl && !animationFrame && resizeObserver.observe(referenceEl), resizeObserver.observe(floating));
	let frameId, prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
	animationFrame && frameLoop();
	function frameLoop() {
		let nextRefRect = getBoundingClientRect(reference);
		prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect) && update(), prevRefRect = nextRefRect, frameId = requestAnimationFrame(frameLoop);
	}
	return update(), () => {
		var _resizeObserver2;
		ancestors.forEach((ancestor) => {
			ancestorScroll && ancestor.removeEventListener("scroll", update), ancestorResize && ancestor.removeEventListener("resize", update);
		}), cleanupIo?.(), (_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect(), resizeObserver = null, animationFrame && cancelAnimationFrame(frameId);
	};
}
var offset = offset$1, shift = shift$1, flip = flip$1, size = size$1, hide = hide$1, arrow$1 = arrow$2, limitShift = limitShift$1, computePosition = (reference, floating, options) => {
	let cache = new Map(), mergedOptions = {
		platform,
		...options
	}, platformWithCache = {
		...mergedOptions.platform,
		_c: cache
	};
	return computePosition$1(reference, floating, {
		...mergedOptions,
		platform: platformWithCache
	});
};
//#endregion
//#region node_modules/.pnpm/@floating-ui+vue@1.1.9_vue@3.5.38_typescript@6.0.3_/node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
function isComponentPublicInstance(target) {
	return typeof target == "object" && !!target && "$el" in target;
}
function unwrapElement(target) {
	if (isComponentPublicInstance(target)) {
		let element = target.$el;
		return isNode(element) && getNodeName(element) === "#comment" ? null : element;
	}
	return target;
}
function toValue(source) {
	return typeof source == "function" ? source() : unref(source);
}
function arrow(options) {
	return {
		name: "arrow",
		options,
		fn(args) {
			let element = unwrapElement(toValue(options.element));
			return element == null ? {} : arrow$1({
				element,
				padding: options.padding
			}).fn(args);
		}
	};
}
function getDPR(element) {
	return typeof window > "u" ? 1 : (element.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function roundByDPR(element, value) {
	let dpr = getDPR(element);
	return Math.round(value * dpr) / dpr;
}
function useFloating(reference, floating, options) {
	options === void 0 && (options = {});
	let whileElementsMountedOption = options.whileElementsMounted, openOption = computed(() => toValue(options.open) ?? !0), middlewareOption = computed(() => toValue(options.middleware)), placementOption = computed(() => toValue(options.placement) ?? "bottom"), strategyOption = computed(() => toValue(options.strategy) ?? "absolute"), transformOption = computed(() => toValue(options.transform) ?? !0), referenceElement = computed(() => unwrapElement(reference.value)), floatingElement = computed(() => unwrapElement(floating.value)), x = ref(0), y = ref(0), strategy = ref(strategyOption.value), placement = ref(placementOption.value), middlewareData = shallowRef({}), isPositioned = ref(!1), floatingStyles = computed(() => {
		let initialStyles = {
			position: strategy.value,
			left: "0",
			top: "0"
		};
		if (!floatingElement.value) return initialStyles;
		let xVal = roundByDPR(floatingElement.value, x.value), yVal = roundByDPR(floatingElement.value, y.value);
		return transformOption.value ? {
			...initialStyles,
			transform: "translate(" + xVal + "px, " + yVal + "px)",
			...getDPR(floatingElement.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: strategy.value,
			left: xVal + "px",
			top: yVal + "px"
		};
	}), whileElementsMountedCleanup;
	function update() {
		if (referenceElement.value == null || floatingElement.value == null) return;
		let open = openOption.value;
		computePosition(referenceElement.value, floatingElement.value, {
			middleware: middlewareOption.value,
			placement: placementOption.value,
			strategy: strategyOption.value
		}).then((position) => {
			x.value = position.x, y.value = position.y, strategy.value = position.strategy, placement.value = position.placement, middlewareData.value = position.middlewareData, isPositioned.value = open !== !1;
		});
	}
	function cleanup() {
		typeof whileElementsMountedCleanup == "function" && (whileElementsMountedCleanup(), whileElementsMountedCleanup = void 0);
	}
	function attach() {
		if (cleanup(), whileElementsMountedOption === void 0) {
			update();
			return;
		}
		if (referenceElement.value != null && floatingElement.value != null) {
			whileElementsMountedCleanup = whileElementsMountedOption(referenceElement.value, floatingElement.value, update);
			return;
		}
	}
	function reset() {
		openOption.value || (isPositioned.value = !1);
	}
	return watch([
		middlewareOption,
		placementOption,
		strategyOption,
		openOption
	], update, { flush: "sync" }), watch([referenceElement, floatingElement], attach, { flush: "sync" }), watch(openOption, reset, { flush: "sync" }), getCurrentScope() && onScopeDispose(cleanup), {
		x: shallowReadonly(x),
		y: shallowReadonly(y),
		strategy: shallowReadonly(strategy),
		placement: shallowReadonly(placement),
		middlewareData: shallowReadonly(middlewareData),
		isPositioned: shallowReadonly(isPositioned),
		floatingStyles,
		update
	};
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Popper/PopperContent.js
var _hoisted_1$24 = ["dir"], PopperContentPropsDefaultValue = {
	side: "bottom",
	sideOffset: 0,
	sideFlip: !0,
	align: "center",
	alignOffset: 0,
	alignFlip: !0,
	arrowPadding: 0,
	hideShiftedArrow: !0,
	avoidCollisions: !0,
	collisionBoundary: () => [],
	collisionPadding: 0,
	sticky: "partial",
	hideWhenDetached: !1,
	positionStrategy: "fixed",
	updatePositionStrategy: "optimized",
	prioritizePosition: !1
}, [injectPopperContentContext, providePopperContentContext] = createContext$1("PopperContent"), PopperContent_default = defineComponent({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: mergeDefaults({
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...PopperContentPropsDefaultValue }),
	emits: ["placed"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectPopperRootContext(), { forwardRef, currentElement: contentElement } = useForwardExpose(), dir = useDirection(computed(() => props.dir)), floatingRef = ref(), arrow$1 = ref(), { width: arrowWidth, height: arrowHeight } = useSize(arrow$1), desiredPlacement = computed(() => props.side + (props.align === "center" ? "" : `-${props.align}`)), collisionPadding = computed(() => typeof props.collisionPadding == "number" ? props.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...props.collisionPadding
		}), boundary = computed(() => Array.isArray(props.collisionBoundary) ? props.collisionBoundary : [props.collisionBoundary]), detectOverflowOptions = computed(() => ({
			padding: collisionPadding.value,
			boundary: boundary.value.filter(isNotNull),
			altBoundary: boundary.value.length > 0
		})), flipOptions = computed(() => ({
			mainAxis: props.sideFlip,
			crossAxis: props.alignFlip
		})), computedMiddleware = computed(() => [
			offset({
				mainAxis: props.sideOffset + arrowHeight.value,
				alignmentAxis: props.alignOffset
			}),
			props.prioritizePosition && props.avoidCollisions && flip({
				...detectOverflowOptions.value,
				...flipOptions.value
			}),
			props.avoidCollisions && shift({
				mainAxis: !0,
				crossAxis: !!props.prioritizePosition,
				limiter: props.sticky === "partial" ? limitShift() : void 0,
				...detectOverflowOptions.value
			}),
			!props.prioritizePosition && props.avoidCollisions && flip({
				...detectOverflowOptions.value,
				...flipOptions.value
			}),
			size({
				...detectOverflowOptions.value,
				apply: ({ elements, rects, availableWidth, availableHeight }) => {
					let { width: anchorWidth, height: anchorHeight } = rects.reference, contentStyle = elements.floating.style;
					contentStyle.setProperty("--reka-popper-available-width", `${availableWidth}px`), contentStyle.setProperty("--reka-popper-available-height", `${availableHeight}px`), contentStyle.setProperty("--reka-popper-anchor-width", `${anchorWidth}px`), contentStyle.setProperty("--reka-popper-anchor-height", `${anchorHeight}px`);
				}
			}),
			arrow$1.value && arrow({
				element: arrow$1.value,
				padding: props.arrowPadding
			}),
			transformOrigin({
				arrowWidth: arrowWidth.value,
				arrowHeight: arrowHeight.value,
				dir: dir.value
			}),
			props.hideWhenDetached && hide({
				strategy: "referenceHidden",
				...detectOverflowOptions.value
			})
		]), { floatingStyles, placement, isPositioned, middlewareData, update } = useFloating(computed(() => props.reference ?? rootContext.anchor.value), floatingRef, {
			strategy: props.positionStrategy,
			placement: desiredPlacement,
			whileElementsMounted: (...args) => autoUpdate(...args, {
				layoutShift: !props.disableUpdateOnLayoutShift,
				animationFrame: props.updatePositionStrategy === "always"
			}),
			middleware: computedMiddleware
		}), placedSide = computed(() => getSideAndAlignFromPlacement(placement.value)[0]), placedAlign = computed(() => getSideAndAlignFromPlacement(placement.value)[1]);
		watchPostEffect(() => {
			isPositioned.value && emits("placed");
		});
		let shouldHideArrow = computed(() => {
			let cannotCenterArrow = middlewareData.value.arrow?.centerOffset !== 0;
			return props.hideShiftedArrow && cannotCenterArrow;
		}), contentZIndex = ref("");
		return watchEffect(() => {
			contentElement.value && (contentZIndex.value = window.getComputedStyle(contentElement.value).zIndex);
		}), providePopperContentContext({
			placedSide,
			onArrowChange: (element) => arrow$1.value = element,
			arrowX: computed(() => middlewareData.value.arrow?.x ?? 0),
			arrowY: computed(() => middlewareData.value.arrow?.y ?? 0),
			shouldHideArrow
		}), (_ctx, _cache) => (openBlock(), createElementBlock("div", {
			ref_key: "floatingRef",
			ref: floatingRef,
			"data-reka-popper-content-wrapper": "",
			dir: unref(dir),
			style: normalizeStyle({
				...unref(floatingStyles),
				transform: unref(isPositioned) ? unref(floatingStyles).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: contentZIndex.value,
				"--reka-popper-transform-origin": [unref(middlewareData).transformOrigin?.x, unref(middlewareData).transformOrigin?.y].join(" "),
				...unref(middlewareData).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [props.memoDependencies ? withMemo([
			props.asChild,
			props.as,
			placedSide.value,
			placedAlign.value,
			unref(isPositioned),
			...Object.values(_ctx.$attrs),
			...props.memoDependencies
		], () => (openBlock(), createBlock(unref(Primitive), mergeProps({
			key: 0,
			ref: unref(forwardRef)
		}, _ctx.$attrs, {
			"as-child": props.asChild,
			as: props.as,
			"data-side": placedSide.value,
			"data-align": placedAlign.value,
			style: { animation: unref(isPositioned) ? void 0 : "none" }
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), _cache, 0) : (openBlock(), createBlock(unref(Primitive), mergeProps({
			key: 1,
			ref: unref(forwardRef)
		}, _ctx.$attrs, {
			"as-child": props.asChild,
			as: props.as,
			"data-side": placedSide.value,
			"data-align": placedAlign.value,
			dir: unref(dir),
			style: { animation: unref(isPositioned) ? void 0 : "none" }
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, _hoisted_1$24));
	}
}), [injectComboboxRootContext, provideComboboxRootContext] = createContext$1("ComboboxRoot"), ComboboxRoot_default = defineComponent({
	__name: "ComboboxRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		resetSearchTermOnBlur: {
			type: Boolean,
			required: !1,
			default: !0
		},
		resetSearchTermOnSelect: {
			type: Boolean,
			required: !1,
			default: !0
		},
		openOnFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			required: !1,
			default: !1
		},
		ignoreFilter: {
			type: Boolean,
			required: !1
		},
		resetModelValueOnClear: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		highlightOnHover: {
			type: Boolean,
			required: !1,
			default: !0
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		let props = __props, emits = __emit, { primitiveElement, currentElement: parentElement } = usePrimitiveElement(), { multiple, disabled, ignoreFilter, resetSearchTermOnSelect, openOnFocus, openOnClick, dir: propDir, resetModelValueOnClear, highlightOnHover } = toRefs(props), dir = useDirection(propDir), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue ?? (multiple.value ? [] : void 0),
			passive: props.modelValue === void 0,
			deep: !0
		}), open = useVModel(props, "open", emits, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		async function onOpenChange(val) {
			open.value = val, filterSearch.value = "", val ? (await nextTick(), primitiveElement.value?.highlightSelected(), isUserInputted.value = !0, inputElement.value?.focus()) : (isUserInputted.value = !1, setTimeout(() => {
				!val && props.resetSearchTermOnBlur && resetSearchTerm.trigger();
			}, 1));
		}
		let resetSearchTerm = createEventHook(), isUserInputted = ref(!1), isVirtual = ref(!1), inputElement = ref(), triggerElement = ref(), highlightedElement = computed(() => primitiveElement.value?.highlightedElement ?? void 0), allItems = ref(new Map()), allGroups = ref(new Map()), { contains } = useFilter({ sensitivity: "base" }), filterSearch = ref(""), filterState = computed((oldValue) => {
			if (!filterSearch.value || props.ignoreFilter || isVirtual.value) return {
				count: allItems.value.size,
				items: oldValue?.items ?? new Map(),
				groups: oldValue?.groups ?? new Set(allGroups.value.keys())
			};
			let itemCount = 0, filteredItems = new Map(), filteredGroups = new Set();
			for (let [id, value] of allItems.value) {
				let score = contains(value, filterSearch.value);
				filteredItems.set(id, +!!score), score && itemCount++;
			}
			for (let [groupId, group] of allGroups.value) for (let itemId of group) if (filteredItems.get(itemId) > 0) {
				filteredGroups.add(groupId);
				break;
			}
			return {
				count: itemCount,
				items: filteredItems,
				groups: filteredGroups
			};
		}), inst = getCurrentInstance();
		return onMounted(() => {
			inst?.exposed && (inst.exposed.highlightItem = primitiveElement.value?.highlightItem, inst.exposed.highlightFirstItem = primitiveElement.value?.highlightFirstItem, inst.exposed.highlightSelected = primitiveElement.value?.highlightSelected);
		}), __expose({
			filtered: filterState,
			highlightedElement,
			highlightItem: primitiveElement.value?.highlightItem,
			highlightFirstItem: primitiveElement.value?.highlightFirstItem,
			highlightSelected: primitiveElement.value?.highlightSelected
		}), provideComboboxRootContext({
			modelValue,
			multiple,
			disabled,
			open,
			onOpenChange,
			contentId: "",
			isUserInputted,
			isVirtual,
			inputElement,
			highlightedElement,
			onInputElementChange: (val) => inputElement.value = val,
			triggerElement,
			onTriggerElementChange: (val) => triggerElement.value = val,
			parentElement,
			resetSearchTermOnSelect,
			onResetSearchTerm: resetSearchTerm.on,
			allItems,
			allGroups,
			filterSearch,
			filterState,
			ignoreFilter,
			openOnFocus,
			openOnClick,
			resetModelValueOnClear
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(PopperRoot_default), null, {
			default: withCtx(() => [createVNode(unref(ListboxRoot_default), mergeProps({
				ref_key: "primitiveElement",
				ref: primitiveElement
			}, _ctx.$attrs, {
				modelValue: unref(modelValue),
				"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(modelValue) ? modelValue.value = $event : null,
				style: { pointerEvents: unref(open) ? "auto" : void 0 },
				as: _ctx.as,
				"as-child": _ctx.asChild,
				dir: unref(dir),
				multiple: unref(multiple),
				name: _ctx.name,
				required: _ctx.required,
				disabled: unref(disabled),
				"highlight-on-hover": unref(highlightOnHover),
				by: props.by,
				onHighlight: _cache[1] ||= ($event) => emits("highlight", $event)
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
					open: unref(open),
					modelValue: unref(modelValue)
				})]),
				_: 3
			}, 16, [
				"modelValue",
				"style",
				"as",
				"as-child",
				"dir",
				"multiple",
				"name",
				"required",
				"disabled",
				"highlight-on-hover",
				"by"
			])]),
			_: 3
		}));
	}
}), [injectComboboxContentContext, provideComboboxContentContext] = createContext$1("ComboboxContent"), ComboboxContentImpl_default = defineComponent({
	__name: "ComboboxContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "inline"
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { position } = toRefs(props), rootContext = injectComboboxRootContext(), isEmpty = computed(() => rootContext.ignoreFilter.value ? rootContext.allItems.value.size === 0 : rootContext.filterState.value.count === 0), { forwardRef, currentElement } = useForwardExpose();
		useBodyScrollLock(props.bodyLock), useFocusGuards(), useHideOthers(rootContext.parentElement);
		let forwardedProps = useForwardProps(computed(() => props.position === "popper" ? props : {}).value), popperStyle = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		provideComboboxContentContext({ position });
		let isInputWithinContent = ref(!1);
		onMounted(() => {
			rootContext.inputElement.value && (isInputWithinContent.value = currentElement.value.contains(rootContext.inputElement.value), isInputWithinContent.value && rootContext.inputElement.value.focus());
		}), onUnmounted(() => {
			let activeElement = getActiveElement();
			isInputWithinContent.value && (!activeElement || activeElement === document.body) && rootContext.triggerElement.value?.focus();
		});
		function isEventTargetWithinCombobox(target) {
			if (rootContext.parentElement.value?.contains(target)) return !0;
			let control = (target instanceof Element ? target.closest("label") : null)?.control;
			return !!control && !!rootContext.parentElement.value?.contains(control);
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(ListboxContent_default), { "as-child": "" }, {
			default: withCtx(() => [createVNode(unref(FocusScope_default), {
				"as-child": "",
				onMountAutoFocus: _cache[5] ||= withModifiers(() => {}, ["prevent"]),
				onUnmountAutoFocus: _cache[6] ||= withModifiers(() => {}, ["prevent"])
			}, {
				default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
					"as-child": "",
					"disable-outside-pointer-events": _ctx.disableOutsidePointerEvents,
					onDismiss: _cache[0] ||= ($event) => unref(rootContext).onOpenChange(!1),
					onFocusOutside: _cache[1] ||= (ev) => {
						isEventTargetWithinCombobox(ev.target) && ev.preventDefault(), emits("focusOutside", ev);
					},
					onInteractOutside: _cache[2] ||= ($event) => emits("interactOutside", $event),
					onEscapeKeyDown: _cache[3] ||= ($event) => emits("escapeKeyDown", $event),
					onPointerDownOutside: _cache[4] ||= (ev) => {
						isEventTargetWithinCombobox(ev.target) && ev.preventDefault(), emits("pointerDownOutside", ev);
					}
				}, {
					default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(unref(position) === "popper" ? unref(PopperContent_default) : unref(Primitive)), mergeProps({
						..._ctx.$attrs,
						...unref(forwardedProps)
					}, {
						id: unref(rootContext).contentId,
						ref: unref(forwardRef),
						"memo-dependencies": unref(position) === "popper" ? [unref(rootContext).filterSearch.value, unref(rootContext).filterState.value] : void 0,
						"data-state": unref(rootContext).open.value ? "open" : "closed",
						"data-empty": isEmpty.value ? "" : void 0,
						style: {
							display: props.hideWhenEmpty && isEmpty.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...unref(position) === "popper" ? popperStyle : {}
						}
					}), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"memo-dependencies",
						"data-state",
						"data-empty",
						"style"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), ComboboxContent_default = defineComponent({
	__name: "ComboboxContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit), { forwardRef } = useForwardExpose(), rootContext = injectComboboxRootContext();
		return rootContext.contentId ||= useId(void 0, "reka-combobox-content"), (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(rootContext).open.value }, {
			default: withCtx(() => [createVNode(ComboboxContentImpl_default, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, { ref: unref(forwardRef) }), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"]));
	}
}), ComboboxEmpty_default = defineComponent({
	__name: "ComboboxEmpty",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectComboboxRootContext(), isRender = computed(() => rootContext.ignoreFilter.value ? rootContext.allItems.value.size === 0 : rootContext.filterState.value.count === 0);
		return (_ctx, _cache) => isRender.value ? (openBlock(), createBlock(unref(Primitive), normalizeProps(mergeProps({ key: 0 }, props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [_cache[0] ||= createTextVNode("No options")])]),
			_: 3
		}, 16)) : createCommentVNode("v-if", !0);
	}
}), [injectComboboxGroupContext, provideComboboxGroupContext] = createContext$1("ComboboxGroup"), ComboboxGroup_default = defineComponent({
	__name: "ComboboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, id = useId(void 0, "reka-combobox-group"), rootContext = injectComboboxRootContext(), isRender = computed(() => rootContext.ignoreFilter.value ? !0 : rootContext.filterSearch.value ? rootContext.filterState.value.groups.has(id) : !0), context = provideComboboxGroupContext({
			id,
			labelId: ""
		});
		return onMounted(() => {
			rootContext.allGroups.value.has(id) || rootContext.allGroups.value.set(id, new Set());
		}), onUnmounted(() => {
			rootContext.allGroups.value.delete(id);
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(ListboxGroup_default), mergeProps({
			id: unref(id),
			"aria-labelledby": unref(context).labelId
		}, props, { hidden: isRender.value ? void 0 : !0 }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), ComboboxInput_default = defineComponent({
	__name: "ComboboxInput",
	props: {
		displayValue: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectComboboxRootContext(), listboxContext = injectListboxRootContext(), { primitiveElement, currentElement } = usePrimitiveElement(), modelValue = useVModel(props, "modelValue", emits, { passive: props.modelValue === void 0 });
		onMounted(() => {
			currentElement.value && rootContext.onInputElementChange(currentElement.value);
		});
		let { isComposing, handleCompositionStart, handleCompositionEnd } = useComposing((event) => {
			let el = event.target;
			el && processInputValue(el.value);
		});
		function handleKeyDown(ev) {
			isComposing.value || (ev.preventDefault(), rootContext.open.value || rootContext.onOpenChange(!0));
		}
		function processInputValue(value) {
			rootContext.open.value ? rootContext.filterSearch.value = value : (rootContext.onOpenChange(!0), nextTick(() => {
				value && (rootContext.filterSearch.value = value, listboxContext.highlightFirstItem());
			}));
		}
		function handleInput(event) {
			isComposing.value || processInputValue(event.target.value);
		}
		function handleFocus() {
			rootContext.openOnFocus.value && !rootContext.open.value && rootContext.onOpenChange(!0);
		}
		function handleBlur(ev) {
			if (!rootContext.open.value) return;
			let nextFocus = ev.relatedTarget;
			if (!nextFocus) return;
			let isInsideRoot = rootContext.parentElement.value?.contains(nextFocus), isInsideContent = document.getElementById(rootContext.contentId)?.contains(nextFocus);
			!isInsideRoot && !isInsideContent && requestAnimationFrame(() => {
				if (!rootContext.open.value) return;
				let active = document.activeElement;
				!rootContext.parentElement.value?.contains(active) && !document.getElementById(rootContext.contentId)?.contains(active) && rootContext.onOpenChange(!1);
			});
		}
		function handleClick() {
			rootContext.openOnClick.value && !rootContext.open.value && rootContext.onOpenChange(!0);
		}
		function resetSearchTerm() {
			let rootModelValue = rootContext.modelValue.value;
			props.displayValue ? modelValue.value = props.displayValue(rootModelValue) : !rootContext.multiple.value && rootModelValue && !Array.isArray(rootModelValue) ? typeof rootModelValue == "object" ? modelValue.value = "" : modelValue.value = rootModelValue.toString() : modelValue.value = "", nextTick(() => {
				modelValue.value = modelValue.value;
			});
		}
		return rootContext.onResetSearchTerm(() => {
			resetSearchTerm();
		}), watch(rootContext.modelValue, async () => {
			!rootContext.isUserInputted.value && rootContext.resetSearchTermOnSelect.value && resetSearchTerm();
		}, {
			immediate: !0,
			deep: !0
		}), watch(rootContext.filterState, (_newValue, oldValue) => {
			!rootContext.isVirtual.value && oldValue.count === 0 && listboxContext.highlightFirstItem();
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(ListboxFilter_default), {
			ref_key: "primitiveElement",
			ref: primitiveElement,
			modelValue: unref(modelValue),
			"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(modelValue) ? modelValue.value = $event : null,
			as: _ctx.as,
			"as-child": _ctx.asChild,
			"auto-focus": _ctx.autoFocus,
			disabled: _ctx.disabled,
			"aria-expanded": unref(rootContext).open.value,
			"aria-controls": unref(rootContext).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: handleClick,
			onInput: handleInput,
			onKeydown: withKeys(handleKeyDown, ["down", "up"]),
			onFocus: handleFocus,
			onBlur: handleBlur,
			onCompositionstart: unref(handleCompositionStart),
			onCompositionend: unref(handleCompositionEnd)
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"modelValue",
			"as",
			"as-child",
			"auto-focus",
			"disabled",
			"aria-expanded",
			"aria-controls",
			"onCompositionstart",
			"onCompositionend"
		]));
	}
}), ComboboxItem_default = defineComponent({
	__name: "ComboboxItem",
	props: {
		textValue: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, id = useId(void 0, "reka-combobox-item"), rootContext = injectComboboxRootContext(), groupContext = injectComboboxGroupContext(null), { primitiveElement, currentElement } = usePrimitiveElement();
		if (props.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let isRender = computed(() => {
			if (rootContext.isVirtual.value || rootContext.ignoreFilter.value || !rootContext.filterSearch.value) return !0;
			{
				let filteredCurrentItem = rootContext.filterState.value.items.get(id);
				return filteredCurrentItem === void 0 ? !0 : filteredCurrentItem > 0;
			}
		});
		return onMounted(() => {
			rootContext.allItems.value.set(id, props.textValue || currentElement.value.textContent || currentElement.value.innerText);
			let groupId = groupContext?.id;
			groupId && (rootContext.allGroups.value.has(groupId) ? rootContext.allGroups.value.get(groupId)?.add(id) : rootContext.allGroups.value.set(groupId, new Set([id])));
		}), onUnmounted(() => {
			rootContext.allItems.value.delete(id);
		}), (_ctx, _cache) => isRender.value ? withMemo([
			isRender.value,
			unref(rootContext).filterSearch.value,
			unref(rootContext).disabled.value,
			_ctx.disabled,
			props.value,
			props.as,
			props.asChild,
			...Object.values(_ctx.$attrs)
		], () => (openBlock(), createBlock(unref(ListboxItem_default), mergeProps({ key: 0 }, props, {
			id: unref(id),
			ref_key: "primitiveElement",
			ref: primitiveElement,
			disabled: unref(rootContext).disabled.value || _ctx.disabled,
			onSelect: _cache[0] ||= (event) => {
				emits("select", event), !event.defaultPrevented && (!unref(rootContext).multiple.value && !_ctx.disabled && !unref(rootContext).disabled.value ? (event.preventDefault(), unref(rootContext).onOpenChange(!1), unref(rootContext).modelValue.value = props.value) : unref(rootContext).multiple.value && unref(rootContext).inputElement.value?.focus());
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(_ctx.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), _cache, 1) : createCommentVNode("v-if", !0);
	}
}), ComboboxItemIndicator_default = defineComponent({
	__name: "ComboboxItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(ListboxItemIndicator_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useNonce.js
function useNonce(nonce) {
	let context = injectConfigProviderContext({ nonce: ref() });
	return computed(() => nonce?.value || context.nonce?.value);
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/RovingFocus/RovingFocusGroup.js
var [injectRovingFocusGroupContext, provideRovingFocusGroupContext] = createContext$1("RovingFocusGroup"), RovingFocusGroup_default = defineComponent({
	__name: "RovingFocusGroup",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		currentTabStopId: {
			type: [String, null],
			required: !1
		},
		defaultCurrentTabStopId: {
			type: String,
			required: !1
		},
		preventScrollOnEntryFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["entryFocus", "update:currentTabStopId"],
	setup(__props, { expose: __expose, emit: __emit }) {
		let props = __props, emits = __emit, { loop, orientation, dir: propDir } = toRefs(props), dir = useDirection(propDir), currentTabStopId = useVModel(props, "currentTabStopId", emits, {
			defaultValue: props.defaultCurrentTabStopId,
			passive: props.currentTabStopId === void 0
		}), isTabbingBackOut = ref(!1), isClickFocus = ref(!1), focusableItemsCount = ref(0), { getItems, CollectionSlot } = useCollection({ isProvider: !0 });
		function handleFocus(event) {
			let isKeyboardFocus = !isClickFocus.value;
			if (event.currentTarget && event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut.value) {
				let entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
				if (event.currentTarget.dispatchEvent(entryFocusEvent), emits("entryFocus", entryFocusEvent), !entryFocusEvent.defaultPrevented) {
					let items = getItems().map((i) => i.ref).filter((i) => i.dataset.disabled !== "");
					focusFirst([
						items.find((item) => item.getAttribute("data-active") === ""),
						items.find((item) => item.getAttribute("data-highlighted") === ""),
						items.find((item) => item.id === currentTabStopId.value),
						...items
					].filter(Boolean), props.preventScrollOnEntryFocus);
				}
			}
			isClickFocus.value = !1;
		}
		function handleMouseUp() {
			setTimeout(() => {
				isClickFocus.value = !1;
			}, 1);
		}
		return __expose({ getItems }), provideRovingFocusGroupContext({
			loop,
			dir,
			orientation,
			currentTabStopId,
			onItemFocus: (tabStopId) => {
				currentTabStopId.value = tabStopId;
			},
			onItemShiftTab: () => {
				isTabbingBackOut.value = !0;
			},
			onFocusableItemAdd: () => {
				focusableItemsCount.value++;
			},
			onFocusableItemRemove: () => {
				focusableItemsCount.value--;
			}
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionSlot), null, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				tabindex: isTabbingBackOut.value || focusableItemsCount.value === 0 ? -1 : 0,
				"data-orientation": unref(orientation),
				as: _ctx.as,
				"as-child": _ctx.asChild,
				dir: unref(dir),
				style: { outline: "none" },
				onMousedown: _cache[0] ||= ($event) => isClickFocus.value = !0,
				onMouseup: handleMouseUp,
				onFocus: handleFocus,
				onBlur: _cache[1] ||= ($event) => isTabbingBackOut.value = !1
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"as",
				"as-child",
				"dir"
			])]),
			_: 3
		}));
	}
}), RovingFocusItem_default = defineComponent({
	__name: "RovingFocusItem",
	props: {
		tabStopId: {
			type: String,
			required: !1
		},
		focusable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		active: {
			type: Boolean,
			required: !1
		},
		allowShiftKey: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props, context = injectRovingFocusGroupContext(), randomId = useId(), id = computed(() => props.tabStopId || randomId), isCurrentTabStop = computed(() => context.currentTabStopId.value === id.value), { getItems, CollectionItem } = useCollection();
		onMounted(() => {
			props.focusable && context.onFocusableItemAdd();
		}), onUnmounted(() => {
			props.focusable && context.onFocusableItemRemove();
		}), watch(() => props.focusable, (newVal, oldVal) => {
			newVal !== oldVal && (newVal ? context.onFocusableItemAdd() : context.onFocusableItemRemove());
		});
		function handleKeydown(event) {
			if (event.key === "Tab" && event.shiftKey) {
				context.onItemShiftTab();
				return;
			}
			if (event.target !== event.currentTarget) return;
			let focusIntent = getFocusIntent(event, context.orientation.value, context.dir.value);
			if (focusIntent !== void 0) {
				if (event.metaKey || event.ctrlKey || event.altKey || !props.allowShiftKey && event.shiftKey) return;
				event.preventDefault();
				let candidateNodes = [...getItems().map((i) => i.ref).filter((i) => i.dataset.disabled !== "")];
				if (focusIntent === "last") candidateNodes.reverse();
				else if (focusIntent === "prev" || focusIntent === "next") {
					focusIntent === "prev" && candidateNodes.reverse();
					let currentIndex = candidateNodes.indexOf(event.currentTarget);
					candidateNodes = context.loop.value ? wrapArray(candidateNodes, currentIndex + 1) : candidateNodes.slice(currentIndex + 1);
				}
				nextTick(() => focusFirst(candidateNodes));
			}
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionItem), null, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				tabindex: isCurrentTabStop.value ? 0 : -1,
				"data-orientation": unref(context).orientation.value,
				"data-active": _ctx.active ? "" : void 0,
				"data-disabled": _ctx.focusable ? void 0 : "",
				as: _ctx.as,
				"as-child": _ctx.asChild,
				onMousedown: _cache[0] ||= (event) => {
					_ctx.focusable ? unref(context).onItemFocus(id.value) : event.preventDefault();
				},
				onFocus: _cache[1] ||= ($event) => unref(context).onItemFocus(id.value),
				onKeydown: handleKeydown
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"data-active",
				"data-disabled",
				"as",
				"as-child"
			])]),
			_: 3
		}));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Slider/utils.js
function getNextSortedValues(prevValues = [], nextValue, atIndex) {
	let nextValues = [...prevValues];
	return nextValues[atIndex] = nextValue, nextValues.sort((a, b) => a - b);
}
function convertValueToPercentage(value, min, max) {
	return clamp$1(100 / (max - min) * (value - min), 0, 100);
}
function getLabel(index, totalValues) {
	if (totalValues > 2) return `Value ${index + 1} of ${totalValues}`;
	if (totalValues === 2) return ["Minimum", "Maximum"][index];
}
function getClosestValueIndex(values, nextValue) {
	if (values.length === 1) return 0;
	let distances = values.map((value) => Math.abs(value - nextValue)), closestDistance = Math.min(...distances);
	return distances.indexOf(closestDistance);
}
function getThumbInBoundsOffset(width, left, direction) {
	let halfWidth = width / 2;
	return (halfWidth - linearScale([0, 50], [0, halfWidth])(left) * direction) * direction;
}
function getStepsBetweenValues(values) {
	return values.slice(0, -1).map((value, index) => values[index + 1] - value);
}
function hasMinStepsBetweenValues(values, minStepsBetweenValues) {
	if (minStepsBetweenValues > 0) {
		let stepsBetweenValues = getStepsBetweenValues(values);
		return Math.min(...stepsBetweenValues) >= minStepsBetweenValues;
	}
	return !0;
}
function linearScale(input, output) {
	return (value) => {
		if (input[0] === input[1] || output[0] === output[1]) return output[0];
		let ratio = (output[1] - output[0]) / (input[1] - input[0]);
		return output[0] + ratio * (value - input[0]);
	};
}
function getDecimalCount(value) {
	return (String(value).split(".")[1] || "").length;
}
function roundValue(value, decimalCount) {
	let rounder = 10 ** decimalCount;
	return Math.round(value * rounder) / rounder;
}
var PAGE_KEYS = ["PageUp", "PageDown"], ARROW_KEYS = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], BACK_KEYS = {
	"from-left": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-right": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowRight"
	],
	"from-bottom": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-top": [
		"Home",
		"PageUp",
		"ArrowUp",
		"ArrowLeft"
	]
}, [injectSliderOrientationContext, provideSliderOrientationContext] = createContext$1(["SliderVertical", "SliderHorizontal"]), SliderHorizontal_default = defineComponent({
	__name: "SliderHorizontal",
	props: {
		dir: {
			type: String,
			required: !1
		},
		min: {
			type: Number,
			required: !0
		},
		max: {
			type: Number,
			required: !0
		},
		inverted: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"slideEnd",
		"slideStart",
		"slideMove",
		"homeKeyDown",
		"endKeyDown",
		"stepKeyDown"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { max, min, dir, inverted } = toRefs(props), { forwardRef, currentElement: sliderElement } = useForwardExpose(), rootContext = injectSliderRootContext(), offsetPosition = ref(), rectRef = ref(), isSlidingFromLeft = computed(() => dir?.value !== "rtl" && !inverted.value || dir?.value !== "ltr" && inverted.value);
		function getValueFromPointerEvent(event, slideStart) {
			let rect = rectRef.value || sliderElement.value.getBoundingClientRect(), thumb = [...rootContext.thumbElements.value][rootContext.valueIndexToChangeRef.value], thumbWidth = rootContext.thumbAlignment.value === "contain" ? thumb.clientWidth : 0;
			!offsetPosition.value && !slideStart && rootContext.thumbAlignment.value === "contain" && (offsetPosition.value = event.clientX - thumb.getBoundingClientRect().left);
			let value = linearScale([0, rect.width - thumbWidth], isSlidingFromLeft.value ? [min.value, max.value] : [max.value, min.value]);
			return rectRef.value = rect, value(slideStart ? event.clientX - rect.left - thumbWidth / 2 : event.clientX - rect.left - (offsetPosition.value ?? 0));
		}
		return provideSliderOrientationContext({
			startEdge: computed(() => isSlidingFromLeft.value ? "left" : "right"),
			endEdge: computed(() => isSlidingFromLeft.value ? "right" : "left"),
			direction: computed(() => isSlidingFromLeft.value ? 1 : -1),
			size: "width"
		}), (_ctx, _cache) => (openBlock(), createBlock(SliderImpl_default, {
			ref: unref(forwardRef),
			dir: unref(dir),
			"data-orientation": "horizontal",
			style: normalizeStyle({ "--reka-slider-thumb-transform": !isSlidingFromLeft.value && unref(rootContext).thumbAlignment.value === "overflow" ? "translateX(50%)" : "translateX(-50%)" }),
			onSlideStart: _cache[0] ||= (event) => {
				emits("slideStart", getValueFromPointerEvent(event, !0));
			},
			onSlideMove: _cache[1] ||= (event) => {
				emits("slideMove", getValueFromPointerEvent(event));
			},
			onSlideEnd: _cache[2] ||= () => {
				rectRef.value = void 0, offsetPosition.value = void 0, emits("slideEnd");
			},
			onStepKeyDown: _cache[3] ||= (event) => {
				let slideDirection = isSlidingFromLeft.value ? "from-left" : "from-right";
				emits("stepKeyDown", event, unref(BACK_KEYS)[slideDirection].includes(event.key) ? -1 : 1);
			},
			onEndKeyDown: _cache[4] ||= ($event) => emits("endKeyDown", $event),
			onHomeKeyDown: _cache[5] ||= ($event) => emits("homeKeyDown", $event)
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, ["dir", "style"]));
	}
}), SliderVertical_default = defineComponent({
	__name: "SliderVertical",
	props: {
		min: {
			type: Number,
			required: !0
		},
		max: {
			type: Number,
			required: !0
		},
		inverted: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"slideEnd",
		"slideStart",
		"slideMove",
		"homeKeyDown",
		"endKeyDown",
		"stepKeyDown"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { max, min, inverted } = toRefs(props), rootContext = injectSliderRootContext(), { forwardRef, currentElement: sliderElement } = useForwardExpose(), offsetPosition = ref(), rectRef = ref(), isSlidingFromBottom = computed(() => !inverted.value);
		function getValueFromPointerEvent(event, slideStart) {
			let rect = rectRef.value || sliderElement.value.getBoundingClientRect(), thumb = [...rootContext.thumbElements.value][rootContext.valueIndexToChangeRef.value], thumbHeight = rootContext.thumbAlignment.value === "contain" ? thumb.clientHeight : 0;
			!offsetPosition.value && !slideStart && rootContext.thumbAlignment.value === "contain" && (offsetPosition.value = event.clientY - thumb.getBoundingClientRect().top);
			let value = linearScale([0, rect.height - thumbHeight], isSlidingFromBottom.value ? [max.value, min.value] : [min.value, max.value]), position = slideStart ? event.clientY - rect.top - thumbHeight / 2 : event.clientY - rect.top - (offsetPosition.value ?? 0);
			return rectRef.value = rect, value(position);
		}
		return provideSliderOrientationContext({
			startEdge: computed(() => isSlidingFromBottom.value ? "bottom" : "top"),
			endEdge: computed(() => isSlidingFromBottom.value ? "top" : "bottom"),
			direction: computed(() => isSlidingFromBottom.value ? 1 : -1),
			size: "height"
		}), (_ctx, _cache) => (openBlock(), createBlock(SliderImpl_default, {
			ref: unref(forwardRef),
			"data-orientation": "vertical",
			style: normalizeStyle({ "--reka-slider-thumb-transform": !isSlidingFromBottom.value && unref(rootContext).thumbAlignment.value === "overflow" ? "translateY(-50%)" : "translateY(50%)" }),
			onSlideStart: _cache[0] ||= (event) => {
				emits("slideStart", getValueFromPointerEvent(event, !0));
			},
			onSlideMove: _cache[1] ||= (event) => {
				emits("slideMove", getValueFromPointerEvent(event));
			},
			onSlideEnd: _cache[2] ||= () => {
				rectRef.value = void 0, offsetPosition.value = void 0, emits("slideEnd");
			},
			onStepKeyDown: _cache[3] ||= (event) => {
				let slideDirection = isSlidingFromBottom.value ? "from-bottom" : "from-top";
				emits("stepKeyDown", event, unref(BACK_KEYS)[slideDirection].includes(event.key) ? -1 : 1);
			},
			onEndKeyDown: _cache[4] ||= ($event) => emits("endKeyDown", $event),
			onHomeKeyDown: _cache[5] ||= ($event) => emits("homeKeyDown", $event)
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, ["style"]));
	}
}), [injectSliderRootContext, provideSliderRootContext] = createContext$1("SliderRoot"), SliderRoot_default = defineComponent({
	inheritAttrs: !1,
	__name: "SliderRoot",
	props: {
		defaultValue: {
			type: Array,
			required: !1,
			default: () => [0]
		},
		modelValue: {
			type: [Array, null],
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		dir: {
			type: String,
			required: !1
		},
		inverted: {
			type: Boolean,
			required: !1,
			default: !1
		},
		min: {
			type: Number,
			required: !1,
			default: 0
		},
		max: {
			type: Number,
			required: !1,
			default: 100
		},
		step: {
			type: Number,
			required: !1,
			default: 1
		},
		minStepsBetweenThumbs: {
			type: Number,
			required: !1,
			default: 0
		},
		thumbAlignment: {
			type: String,
			required: !1,
			default: "contain"
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue", "valueCommit"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { min, max, step, minStepsBetweenThumbs, orientation, disabled, thumbAlignment, dir: propDir } = toRefs(props), dir = useDirection(propDir), { forwardRef, currentElement } = useForwardExpose(), isFormControl = useFormControl(currentElement), { CollectionSlot } = useCollection({ isProvider: !0 }), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue,
			passive: props.modelValue === void 0
		}), currentModelValue = computed(() => Array.isArray(modelValue.value) ? [...modelValue.value] : []), valueIndexToChangeRef = ref(0), valuesBeforeSlideStartRef = ref(currentModelValue.value);
		function handleSlideStart(value) {
			updateValues(value, getClosestValueIndex(currentModelValue.value, value));
		}
		function handleSlideMove(value) {
			updateValues(value, valueIndexToChangeRef.value);
		}
		function handleSlideEnd() {
			let prevValue = valuesBeforeSlideStartRef.value[valueIndexToChangeRef.value];
			currentModelValue.value[valueIndexToChangeRef.value] !== prevValue && emits("valueCommit", toRaw(currentModelValue.value));
		}
		function updateValues(value, atIndex, { commit } = { commit: !1 }) {
			let decimalCount = getDecimalCount(step.value), nextValue = clamp$1(roundValue(Math.round((value - min.value) / step.value) * step.value + min.value, decimalCount), min.value, max.value), nextValues = getNextSortedValues(currentModelValue.value, nextValue, atIndex);
			if (hasMinStepsBetweenValues(nextValues, minStepsBetweenThumbs.value * step.value)) {
				valueIndexToChangeRef.value = nextValues.indexOf(nextValue);
				let hasChanged = String(nextValues) !== String(modelValue.value);
				hasChanged && commit && emits("valueCommit", nextValues), hasChanged && (thumbElements.value[valueIndexToChangeRef.value]?.focus(), modelValue.value = nextValues);
			}
		}
		let thumbElements = ref([]);
		return provideSliderRootContext({
			modelValue,
			currentModelValue,
			valueIndexToChangeRef,
			thumbElements,
			orientation,
			min,
			max,
			disabled,
			thumbAlignment
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionSlot), null, {
			default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(unref(orientation) === "horizontal" ? SliderHorizontal_default : SliderVertical_default), mergeProps(_ctx.$attrs, {
				ref: unref(forwardRef),
				"as-child": _ctx.asChild,
				as: _ctx.as,
				min: unref(min),
				max: unref(max),
				dir: unref(dir),
				inverted: _ctx.inverted,
				"aria-disabled": unref(disabled),
				"data-disabled": unref(disabled) ? "" : void 0,
				onPointerdown: _cache[0] ||= () => {
					unref(disabled) || (valuesBeforeSlideStartRef.value = currentModelValue.value);
				},
				onSlideStart: _cache[1] ||= ($event) => !unref(disabled) && handleSlideStart($event),
				onSlideMove: _cache[2] ||= ($event) => !unref(disabled) && handleSlideMove($event),
				onSlideEnd: _cache[3] ||= ($event) => !unref(disabled) && handleSlideEnd(),
				onHomeKeyDown: _cache[4] ||= ($event) => !unref(disabled) && updateValues(unref(min), 0, { commit: !0 }),
				onEndKeyDown: _cache[5] ||= ($event) => !unref(disabled) && updateValues(unref(max), currentModelValue.value.length - 1, { commit: !0 }),
				onStepKeyDown: _cache[6] ||= (event, direction) => {
					if (!unref(disabled)) {
						let multiplier = unref(PAGE_KEYS).includes(event.key) || event.shiftKey && unref(ARROW_KEYS).includes(event.key) ? 10 : 1, atIndex = valueIndexToChangeRef.value, value = currentModelValue.value[atIndex];
						updateValues(value + unref(step) * multiplier * direction, atIndex, { commit: !0 });
					}
				}
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", { modelValue: unref(modelValue) }), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), {
					key: 0,
					type: "number",
					value: unref(modelValue),
					name: _ctx.name,
					required: _ctx.required,
					disabled: unref(disabled),
					step: unref(step)
				}, null, 8, [
					"value",
					"name",
					"required",
					"disabled",
					"step"
				])) : createCommentVNode("v-if", !0)]),
				_: 3
			}, 16, [
				"as-child",
				"as",
				"min",
				"max",
				"dir",
				"inverted",
				"aria-disabled",
				"data-disabled"
			]))]),
			_: 3
		}));
	}
}), SliderImpl_default = defineComponent({
	__name: "SliderImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	emits: [
		"slideStart",
		"slideMove",
		"slideEnd",
		"homeKeyDown",
		"endKeyDown",
		"stepKeyDown"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectSliderRootContext();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps({ "data-slider-impl": "" }, props, {
			onKeydown: _cache[0] ||= (event) => {
				event.key === "Home" ? (emits("homeKeyDown", event), event.preventDefault()) : event.key === "End" ? (emits("endKeyDown", event), event.preventDefault()) : unref(PAGE_KEYS).concat(unref(ARROW_KEYS)).includes(event.key) && (emits("stepKeyDown", event), event.preventDefault());
			},
			onPointerdown: _cache[1] ||= (event) => {
				let target = event.target;
				target.setPointerCapture(event.pointerId), event.preventDefault(), unref(rootContext).thumbElements.value.includes(target) ? target.focus() : emits("slideStart", event);
			},
			onPointermove: _cache[2] ||= (event) => {
				event.target.hasPointerCapture(event.pointerId) && emits("slideMove", event);
			},
			onPointerup: _cache[3] ||= (event) => {
				let target = event.target;
				target.hasPointerCapture(event.pointerId) && (target.releasePointerCapture(event.pointerId), emits("slideEnd", event));
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SliderRange_default = defineComponent({
	__name: "SliderRange",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let rootContext = injectSliderRootContext(), orientation = injectSliderOrientationContext();
		useForwardExpose();
		let percentages = computed(() => rootContext.currentModelValue.value.map((value) => convertValueToPercentage(value, rootContext.min.value, rootContext.max.value))), offsetStart = computed(() => rootContext.currentModelValue.value.length > 1 ? Math.min(...percentages.value) : 0), offsetEnd = computed(() => 100 - Math.max(...percentages.value, 0));
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			"data-disabled": unref(rootContext).disabled.value ? "" : void 0,
			"data-orientation": unref(rootContext).orientation.value,
			"as-child": _ctx.asChild,
			as: _ctx.as,
			style: normalizeStyle({
				[unref(orientation).startEdge.value]: `${offsetStart.value}%`,
				[unref(orientation).endEdge.value]: `${offsetEnd.value}%`
			})
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"data-disabled",
			"data-orientation",
			"as-child",
			"as",
			"style"
		]));
	}
}), SliderThumbImpl_default = defineComponent({
	inheritAttrs: !1,
	__name: "SliderThumbImpl",
	props: {
		index: {
			type: Number,
			required: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectSliderRootContext(), orientation = injectSliderOrientationContext(), { forwardRef, currentElement: thumbElement } = useForwardExpose(), { CollectionItem } = useCollection(), value = computed(() => rootContext.modelValue?.value?.[props.index]), percent = computed(() => value.value === void 0 ? 0 : convertValueToPercentage(value.value, rootContext.min.value ?? 0, rootContext.max.value ?? 100)), label = computed(() => getLabel(props.index, rootContext.modelValue?.value?.length ?? 0)), size = useSize(thumbElement), orientationSize = computed(() => size[orientation.size].value), thumbInBoundsOffset = computed(() => rootContext.thumbAlignment.value === "overflow" || !orientationSize.value ? 0 : getThumbInBoundsOffset(orientationSize.value, percent.value, orientation.direction.value)), isMounted = useMounted();
		return onMounted(() => {
			rootContext.thumbElements.value.push(thumbElement.value);
		}), onUnmounted(() => {
			let i = rootContext.thumbElements.value.findIndex((i$1) => i$1 === thumbElement.value) ?? -1;
			rootContext.thumbElements.value.splice(i, 1);
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionItem), null, {
			default: withCtx(() => [createVNode(unref(Primitive), mergeProps(_ctx.$attrs, {
				ref: unref(forwardRef),
				role: "slider",
				tabindex: unref(rootContext).disabled.value ? void 0 : 0,
				"aria-label": _ctx.$attrs["aria-label"] || label.value,
				"data-disabled": unref(rootContext).disabled.value ? "" : void 0,
				"data-orientation": unref(rootContext).orientation.value,
				"aria-valuenow": value.value,
				"aria-valuemin": unref(rootContext).min.value,
				"aria-valuemax": unref(rootContext).max.value,
				"aria-orientation": unref(rootContext).orientation.value,
				"as-child": _ctx.asChild,
				as: _ctx.as,
				style: {
					transform: "var(--reka-slider-thumb-transform)",
					position: "absolute",
					[unref(orientation).startEdge.value]: `calc(${percent.value}% + ${thumbInBoundsOffset.value}px)`,
					display: !unref(isMounted) && value.value === void 0 ? "none" : void 0
				},
				onFocus: _cache[0] ||= () => {
					unref(rootContext).valueIndexToChangeRef.value = _ctx.index;
				}
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"tabindex",
				"aria-label",
				"data-disabled",
				"data-orientation",
				"aria-valuenow",
				"aria-valuemin",
				"aria-valuemax",
				"aria-orientation",
				"as-child",
				"as",
				"style"
			])]),
			_: 3
		}));
	}
}), SliderThumb_default = defineComponent({
	__name: "SliderThumb",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props, { getItems } = useCollection(), { forwardRef, currentElement: thumbElement } = useForwardExpose(), index = computed(() => thumbElement.value ? getItems(!0).findIndex((i) => i.ref === thumbElement.value) : -1);
		return (_ctx, _cache) => (openBlock(), createBlock(SliderThumbImpl_default, mergeProps({ ref: unref(forwardRef) }, props, { index: index.value }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["index"]));
	}
}), SliderTrack_default = defineComponent({
	__name: "SliderTrack",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let rootContext = injectSliderRootContext();
		return useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			"as-child": _ctx.asChild,
			as: _ctx.as,
			"data-disabled": unref(rootContext).disabled.value ? "" : void 0,
			"data-orientation": unref(rootContext).orientation.value
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"data-disabled",
			"data-orientation"
		]));
	}
}), MenuAnchor_default = defineComponent({
	__name: "MenuAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(PopperAnchor_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
});
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/shared/useIsUsingKeyboard.js
function useIsUsingKeyboardImpl() {
	let isUsingKeyboard = ref(!1);
	return onMounted(() => {
		useEventListener("keydown", () => {
			isUsingKeyboard.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), useEventListener(["pointerdown", "pointermove"], () => {
			isUsingKeyboard.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), isUsingKeyboard;
}
var useIsUsingKeyboard = createSharedComposable(useIsUsingKeyboardImpl), [injectMenuContext, provideMenuContext] = createContext$1(["MenuRoot", "MenuSub"], "MenuContext"), [injectMenuRootContext, provideMenuRootContext] = createContext$1("MenuRoot"), MenuRoot_default = defineComponent({
	__name: "MenuRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: !1
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { modal, dir: propDir } = toRefs(props), dir = useDirection(propDir), open = useVModel(props, "open", emits), content = ref(), isUsingKeyboardRef = useIsUsingKeyboard();
		return provideMenuContext({
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			content,
			onContentChange: (element) => {
				content.value = element;
			}
		}), provideMenuRootContext({
			onClose: () => {
				open.value = !1;
			},
			isUsingKeyboardRef,
			dir,
			modal
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(PopperRoot_default), null, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}));
	}
}), [injectMenuContentContext, provideMenuContentContext] = createContext$1("MenuContent"), MenuContentImpl_default = defineComponent({
	__name: "MenuContentImpl",
	props: mergeDefaults({
		loop: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		disableOutsideScroll: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...PopperContentPropsDefaultValue }),
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus",
		"dismiss"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, menuContext = injectMenuContext(), rootContext = injectMenuRootContext(), { trapFocus, disableOutsidePointerEvents, loop } = toRefs(props);
		useFocusGuards(), useBodyScrollLock(disableOutsidePointerEvents.value);
		let searchRef = ref(""), timerRef = ref(0), pointerGraceTimerRef = ref(0), pointerGraceIntentRef = ref(null), pointerDirRef = ref("right"), lastPointerXRef = ref(0), currentItemId = ref(null), rovingFocusGroupRef = ref(), { forwardRef, currentElement: contentElement } = useForwardExpose(), { handleTypeaheadSearch } = useTypeahead(), highlightedElement = ref();
		function onKeydownNavigation(event) {
			let el = useArrowNavigation(event, highlightedElement.value || getActiveElement(), contentElement.value, {
				loop: loop.value,
				arrowKeyOptions: "vertical",
				dir: rootContext?.dir.value,
				focus: !1,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			el && (highlightedElement.value = el, el.scrollIntoView({ block: "nearest" }));
		}
		function onKeydownEnter() {
			highlightedElement.value && highlightedElement.value.click();
		}
		let filterElement = ref(), activeSubmenuContext = ref();
		watch(highlightedElement, (el) => {
			activeSubmenuContext.value && (el === void 0 || el !== activeSubmenuContext.value.trigger.value) && (activeSubmenuContext.value.onOpenChange(!1), activeSubmenuContext.value = void 0);
		}), watch(contentElement, (el) => {
			menuContext.onContentChange(el);
		}), onUnmounted(() => {
			window.clearTimeout(timerRef.value);
		});
		function isPointerMovingToSubmenu(event) {
			return pointerDirRef.value === pointerGraceIntentRef.value?.side && isPointerInGraceArea(event, pointerGraceIntentRef.value?.area);
		}
		async function handleMountAutoFocus(event) {
			emits("openAutoFocus", event), !event.defaultPrevented && (event.preventDefault(), contentElement.value?.focus({ preventScroll: !0 }));
		}
		function handleKeyDown(event) {
			if (event.defaultPrevented) return;
			let target = event.target, isKeyDownInside = target.closest("[data-reka-menu-content]") === event.currentTarget, isKeyDownInTextField = ["input", "textarea"].includes(target.tagName.toLowerCase()), isModifierKey = event.ctrlKey || event.altKey || event.metaKey, isCharacterKey = event.key.length === 1, el = useArrowNavigation(event, getActiveElement(), contentElement.value, {
				loop: loop.value,
				arrowKeyOptions: "vertical",
				dir: rootContext?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (el) return el?.focus();
			if (event.code === "Space") return;
			let collectionItems = rovingFocusGroupRef.value?.getItems() ?? [];
			if (isKeyDownInside && (event.key === "Tab" && event.preventDefault(), !isModifierKey && isCharacterKey && !isKeyDownInTextField && handleTypeaheadSearch(event.key, collectionItems)), event.target !== contentElement.value || !FIRST_LAST_KEYS.includes(event.key)) return;
			event.preventDefault();
			let candidateNodes = [...collectionItems.map((item) => item.ref)];
			LAST_KEYS.includes(event.key) && candidateNodes.reverse(), focusFirst$1(candidateNodes);
		}
		function handleBlur(event) {
			event?.currentTarget?.contains?.(event.target) || (window.clearTimeout(timerRef.value), searchRef.value = "");
		}
		function handlePointerMove(event) {
			if (!isMouseEvent(event)) return;
			let target = event.target, pointerXHasChanged = lastPointerXRef.value !== event.clientX;
			(event?.currentTarget)?.contains(target) && pointerXHasChanged && (pointerDirRef.value = event.clientX > lastPointerXRef.value ? "right" : "left", lastPointerXRef.value = event.clientX);
		}
		function handlePointerEnter(event) {
			isMouseEvent(event) && filterElement.value && filterElement.value.focus();
		}
		return provideMenuContentContext({
			onItemEnter: (event) => !!isPointerMovingToSubmenu(event),
			onItemLeave: (event) => isPointerMovingToSubmenu(event) ? !0 : (["INPUT", "TEXTAREA"].includes(getActiveElement()?.tagName || "") || contentElement.value?.focus(), currentItemId.value = null, !1),
			onTriggerLeave: (event) => !!isPointerMovingToSubmenu(event),
			searchRef,
			highlightedElement,
			onKeydownNavigation,
			onKeydownEnter,
			filterElement,
			onFilterElementChange: (el) => {
				filterElement.value = el;
			},
			activeSubmenuContext,
			pointerGraceTimerRef,
			onPointerGraceIntentChange: (intent) => {
				pointerGraceIntentRef.value = intent;
			}
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(FocusScope_default), {
			"as-child": "",
			trapped: unref(trapFocus),
			onMountAutoFocus: handleMountAutoFocus,
			onUnmountAutoFocus: _cache[7] ||= ($event) => emits("closeAutoFocus", $event)
		}, {
			default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
				"as-child": "",
				"disable-outside-pointer-events": unref(disableOutsidePointerEvents),
				onEscapeKeyDown: _cache[2] ||= ($event) => emits("escapeKeyDown", $event),
				onPointerDownOutside: _cache[3] ||= ($event) => emits("pointerDownOutside", $event),
				onFocusOutside: _cache[4] ||= ($event) => emits("focusOutside", $event),
				onInteractOutside: _cache[5] ||= ($event) => emits("interactOutside", $event),
				onDismiss: _cache[6] ||= ($event) => emits("dismiss")
			}, {
				default: withCtx(() => [createVNode(unref(RovingFocusGroup_default), {
					ref_key: "rovingFocusGroupRef",
					ref: rovingFocusGroupRef,
					"current-tab-stop-id": currentItemId.value,
					"onUpdate:currentTabStopId": _cache[0] ||= ($event) => currentItemId.value = $event,
					"as-child": "",
					orientation: "vertical",
					dir: unref(rootContext).dir.value,
					loop: unref(loop),
					onEntryFocus: _cache[1] ||= (event) => {
						emits("entryFocus", event), unref(rootContext).isUsingKeyboardRef.value || event.preventDefault();
					}
				}, {
					default: withCtx(() => [createVNode(unref(PopperContent_default), {
						ref: unref(forwardRef),
						role: "menu",
						as: _ctx.as,
						"as-child": _ctx.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": unref(getOpenState)(unref(menuContext).open.value),
						dir: unref(rootContext).dir.value,
						side: _ctx.side,
						"side-offset": _ctx.sideOffset,
						align: _ctx.align,
						"align-offset": _ctx.alignOffset,
						"avoid-collisions": _ctx.avoidCollisions,
						"collision-boundary": _ctx.collisionBoundary,
						"collision-padding": _ctx.collisionPadding,
						"arrow-padding": _ctx.arrowPadding,
						"prioritize-position": _ctx.prioritizePosition,
						"position-strategy": _ctx.positionStrategy,
						"update-position-strategy": _ctx.updatePositionStrategy,
						sticky: _ctx.sticky,
						"hide-when-detached": _ctx.hideWhenDetached,
						reference: _ctx.reference,
						onKeydown: handleKeyDown,
						onBlur: handleBlur,
						onPointermove: handlePointerMove,
						onPointerenter: handlePointerEnter
					}, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 8, [
						"as",
						"as-child",
						"data-state",
						"dir",
						"side",
						"side-offset",
						"align",
						"align-offset",
						"avoid-collisions",
						"collision-boundary",
						"collision-padding",
						"arrow-padding",
						"prioritize-position",
						"position-strategy",
						"update-position-strategy",
						"sticky",
						"hide-when-detached",
						"reference"
					])]),
					_: 3
				}, 8, [
					"current-tab-stop-id",
					"dir",
					"loop"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), MenuItemImpl_default = defineComponent({
	inheritAttrs: !1,
	__name: "MenuItemImpl",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, contentContext = injectMenuContentContext(), { forwardRef, currentElement } = useForwardExpose(), { CollectionItem } = useCollection(), isFocused = ref(!1), isHighlighted = computed(() => isFocused.value || currentElement.value != null && contentContext.highlightedElement.value === currentElement.value);
		async function handlePointerMove(event) {
			if (!(event.defaultPrevented || !isMouseEvent(event))) {
				if (props.disabled) contentContext.onItemLeave(event);
				else if (!contentContext.onItemEnter(event)) {
					let item = event.currentTarget;
					contentContext.highlightedElement.value = item, ["INPUT", "TEXTAREA"].includes(getActiveElement()?.tagName || "") || item.focus({ preventScroll: !0 });
				}
			}
		}
		async function handlePointerLeave(event) {
			await nextTick(), !event.defaultPrevented && isMouseEvent(event) && contentContext.highlightedElement.value === currentElement.value && !contentContext.onItemLeave(event) && contentContext.highlightedElement.value === currentElement.value && (contentContext.highlightedElement.value = void 0);
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionItem), { value: { textValue: _ctx.textValue } }, {
			default: withCtx(() => [createVNode(unref(Primitive), mergeProps({
				ref: unref(forwardRef),
				role: "menuitem",
				tabindex: "-1"
			}, _ctx.$attrs, {
				as: _ctx.as,
				"as-child": _ctx.asChild,
				"aria-disabled": _ctx.disabled || void 0,
				"data-disabled": _ctx.disabled ? "" : void 0,
				"data-highlighted": isHighlighted.value ? "" : void 0,
				onPointermove: handlePointerMove,
				onPointerleave: handlePointerLeave,
				onFocus: _cache[0] ||= async (event) => {
					await nextTick(), !(event.defaultPrevented || _ctx.disabled) && (isFocused.value = !0, unref(contentContext).highlightedElement.value = event.currentTarget);
				},
				onBlur: _cache[1] ||= async (event) => {
					await nextTick(), !event.defaultPrevented && (isFocused.value = !1);
				}
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"aria-disabled",
				"data-disabled",
				"data-highlighted"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), MenuItem_default = defineComponent({
	__name: "MenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { forwardRef, currentElement } = useForwardExpose(), rootContext = injectMenuRootContext(), contentContext = injectMenuContentContext(), isPointerDownRef = ref(!1);
		async function handleSelect() {
			let menuItem = currentElement.value;
			if (!props.disabled && menuItem) {
				let itemSelectEvent = new CustomEvent(ITEM_SELECT, {
					bubbles: !0,
					cancelable: !0
				});
				emits("select", itemSelectEvent), await nextTick(), itemSelectEvent.defaultPrevented ? isPointerDownRef.value = !1 : rootContext.onClose();
			}
		}
		return (_ctx, _cache) => (openBlock(), createBlock(MenuItemImpl_default, mergeProps(props, {
			ref: unref(forwardRef),
			onClick: handleSelect,
			onPointerdown: _cache[0] ||= () => {
				isPointerDownRef.value = !0;
			},
			onPointerup: _cache[1] ||= async (event) => {
				await nextTick(), !event.defaultPrevented && (isPointerDownRef.value || event.currentTarget?.click());
			},
			onKeydown: _cache[2] ||= async (event) => {
				let isTypingAhead = unref(contentContext).searchRef.value !== "";
				_ctx.disabled || isTypingAhead && event.key === " " || unref(SELECTION_KEYS$1).includes(event.key) && (event.currentTarget?.click(), event.preventDefault());
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), MenuRootContentModal_default = defineComponent({
	__name: "MenuRootContentModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, forwarded = useForwardPropsEmits(props, emits), menuContext = injectMenuContext(), { forwardRef, currentElement } = useForwardExpose();
		return useHideOthers(currentElement), (_ctx, _cache) => (openBlock(), createBlock(MenuContentImpl_default, mergeProps(unref(forwarded), {
			ref: unref(forwardRef),
			"trap-focus": unref(menuContext).open.value,
			"disable-outside-pointer-events": unref(menuContext).open.value,
			"disable-outside-scroll": !0,
			onDismiss: _cache[0] ||= ($event) => unref(menuContext).onOpenChange(!1),
			onFocusOutside: _cache[1] ||= withModifiers(($event) => emits("focusOutside", $event), ["prevent"])
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), MenuRootContentNonModal_default = defineComponent({
	__name: "MenuRootContentNonModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit), menuContext = injectMenuContext();
		return (_ctx, _cache) => (openBlock(), createBlock(MenuContentImpl_default, mergeProps(unref(forwarded), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: _cache[0] ||= ($event) => unref(menuContext).onOpenChange(!1)
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), MenuContent_default = defineComponent({
	__name: "MenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit), menuContext = injectMenuContext(), rootContext = injectMenuRootContext();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(menuContext).open.value }, {
			default: withCtx(() => [unref(rootContext).modal.value ? (openBlock(), createBlock(MenuRootContentModal_default, normalizeProps(mergeProps({ key: 0 }, {
				..._ctx.$attrs,
				...unref(forwarded)
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16)) : (openBlock(), createBlock(MenuRootContentNonModal_default, normalizeProps(mergeProps({ key: 1 }, {
				..._ctx.$attrs,
				...unref(forwarded)
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), MenuPortal_default = defineComponent({
	__name: "MenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [injectPopoverRootContext, providePopoverRootContext] = createContext$1("PopoverRoot"), PopoverRoot_default = defineComponent({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emit = __emit, { modal } = toRefs(props), open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		return providePopoverRootContext({
			contentId: "",
			triggerId: "",
			modal,
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			onOpenToggle: () => {
				open.value = !open.value;
			},
			triggerElement: ref(),
			hasCustomAnchor: ref(!1)
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(PopperRoot_default), null, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
				open: unref(open),
				close: () => open.value = !1
			})]),
			_: 3
		}));
	}
}), PopoverContentImpl_default = defineComponent({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, forwarded = useForwardProps(reactiveOmit(props, "trapFocus", "disableOutsidePointerEvents")), { forwardRef } = useForwardExpose(), rootContext = injectPopoverRootContext();
		return useFocusGuards(), (_ctx, _cache) => (openBlock(), createBlock(unref(FocusScope_default), {
			"as-child": "",
			loop: "",
			trapped: _ctx.trapFocus,
			onMountAutoFocus: _cache[5] ||= ($event) => emits("openAutoFocus", $event),
			onUnmountAutoFocus: _cache[6] ||= ($event) => emits("closeAutoFocus", $event)
		}, {
			default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
				"as-child": "",
				"disable-outside-pointer-events": _ctx.disableOutsidePointerEvents,
				onPointerDownOutside: _cache[0] ||= ($event) => emits("pointerDownOutside", $event),
				onInteractOutside: _cache[1] ||= ($event) => emits("interactOutside", $event),
				onEscapeKeyDown: _cache[2] ||= ($event) => emits("escapeKeyDown", $event),
				onFocusOutside: _cache[3] ||= ($event) => emits("focusOutside", $event),
				onDismiss: _cache[4] ||= ($event) => unref(rootContext).onOpenChange(!1)
			}, {
				default: withCtx(() => [createVNode(unref(PopperContent_default), mergeProps(unref(forwarded), {
					id: unref(rootContext).contentId,
					ref: unref(forwardRef),
					"data-state": unref(rootContext).open.value ? "open" : "closed",
					"aria-labelledby": unref(rootContext).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16, [
					"id",
					"data-state",
					"aria-labelledby"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), PopoverContentModal_default = defineComponent({
	__name: "PopoverContentModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectPopoverRootContext(), isRightClickOutsideRef = ref(!1);
		useBodyScrollLock(!0);
		let forwarded = useForwardPropsEmits(props, emits), { forwardRef, currentElement } = useForwardExpose();
		return useHideOthers(currentElement), (_ctx, _cache) => (openBlock(), createBlock(PopoverContentImpl_default, mergeProps(unref(forwarded), {
			ref: unref(forwardRef),
			"trap-focus": unref(rootContext).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: _cache[0] ||= withModifiers((event) => {
				emits("closeAutoFocus", event), isRightClickOutsideRef.value || unref(rootContext).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: _cache[1] ||= (event) => {
				emits("pointerDownOutside", event);
				let originalEvent = event.detail.originalEvent, ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === !0;
				isRightClickOutsideRef.value = originalEvent.button === 2 || ctrlLeftClick;
			},
			onFocusOutside: _cache[2] ||= withModifiers(() => {}, ["prevent"])
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), PopoverContentNonModal_default = defineComponent({
	__name: "PopoverContentNonModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectPopoverRootContext(), hasInteractedOutsideRef = ref(!1), hasPointerDownOutsideRef = ref(!1), forwarded = useForwardPropsEmits(props, emits);
		return (_ctx, _cache) => (openBlock(), createBlock(PopoverContentImpl_default, mergeProps(unref(forwarded), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: _cache[0] ||= (event) => {
				emits("closeAutoFocus", event), event.defaultPrevented || (hasInteractedOutsideRef.value || unref(rootContext).triggerElement.value?.focus(), event.preventDefault()), hasInteractedOutsideRef.value = !1, hasPointerDownOutsideRef.value = !1;
			},
			onInteractOutside: _cache[1] ||= async (event) => {
				emits("interactOutside", event), event.defaultPrevented || (hasInteractedOutsideRef.value = !0, event.detail.originalEvent.type === "pointerdown" && (hasPointerDownOutsideRef.value = !0));
				let target = event.target;
				unref(rootContext).triggerElement.value?.contains(target) && event.preventDefault(), event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.value && event.preventDefault();
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), PopoverContent_default = defineComponent({
	__name: "PopoverContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectPopoverRootContext(), forwarded = useForwardPropsEmits(props, emits), { forwardRef } = useForwardExpose();
		return rootContext.contentId ||= useId(void 0, "reka-popover-content"), (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(rootContext).open.value }, {
			default: withCtx(() => [unref(rootContext).modal.value ? (openBlock(), createBlock(PopoverContentModal_default, mergeProps({ key: 0 }, unref(forwarded), { ref: unref(forwardRef) }), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16)) : (openBlock(), createBlock(PopoverContentNonModal_default, mergeProps({ key: 1 }, unref(forwarded), { ref: unref(forwardRef) }), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), PopoverPortal_default = defineComponent({
	__name: "PopoverPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), PopoverTrigger_default = defineComponent({
	__name: "PopoverTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectPopoverRootContext(), { forwardRef, currentElement: triggerElement } = useForwardExpose();
		return rootContext.triggerId ||= useId(void 0, "reka-popover-trigger"), onMounted(() => {
			rootContext.triggerElement.value = triggerElement.value;
		}), (_ctx, _cache) => (openBlock(), createBlock(resolveDynamicComponent(unref(rootContext).hasCustomAnchor.value ? unref(Primitive) : unref(PopperAnchor_default)), { "as-child": "" }, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				id: unref(rootContext).triggerId,
				ref: unref(forwardRef),
				type: _ctx.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": unref(rootContext).open.value,
				"aria-controls": unref(rootContext).contentId,
				"data-state": unref(rootContext).open.value ? "open" : "closed",
				as: _ctx.as,
				"as-child": props.asChild,
				onClick: unref(rootContext).onOpenToggle
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"aria-expanded",
				"aria-controls",
				"data-state",
				"as",
				"as-child",
				"onClick"
			])]),
			_: 3
		}));
	}
}), [injectDropdownMenuRootContext, provideDropdownMenuRootContext] = createContext$1("DropdownMenuRoot"), DropdownMenuRoot_default = defineComponent({
	__name: "DropdownMenuRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emit = __emit;
		useForwardExpose();
		let open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		}), triggerElement = ref(), { modal, dir: propDir } = toRefs(props), dir = useDirection(propDir);
		return provideDropdownMenuRootContext({
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			onOpenToggle: () => {
				open.value = !open.value;
			},
			triggerId: "",
			triggerElement,
			contentId: "",
			modal,
			dir
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(MenuRoot_default), {
			open: unref(open),
			"onUpdate:open": _cache[0] ||= ($event) => isRef(open) ? open.value = $event : null,
			dir: unref(dir),
			modal: unref(modal)
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { open: unref(open) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), DropdownMenuContent_default$1 = defineComponent({
	__name: "DropdownMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		useForwardExpose();
		let rootContext = injectDropdownMenuRootContext(), hasInteractedOutsideRef = ref(!1);
		function handleCloseAutoFocus(event) {
			event.defaultPrevented || (hasInteractedOutsideRef.value || setTimeout(() => {
				rootContext.triggerElement.value?.focus();
			}, 0), hasInteractedOutsideRef.value = !1, event.preventDefault());
		}
		return rootContext.contentId ||= useId(void 0, "reka-dropdown-menu-content"), (_ctx, _cache) => (openBlock(), createBlock(unref(MenuContent_default), mergeProps(unref(forwarded), {
			id: unref(rootContext).contentId,
			"aria-labelledby": unref(rootContext)?.triggerId,
			style: {
				"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
				"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
				"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
			},
			onCloseAutoFocus: handleCloseAutoFocus,
			onInteractOutside: _cache[0] ||= (event) => {
				if (event.defaultPrevented) return;
				let originalEvent = event.detail.originalEvent, ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === !0, isRightClick = originalEvent.button === 2 || ctrlLeftClick;
				(!unref(rootContext).modal.value || isRightClick) && (hasInteractedOutsideRef.value = !0), unref(rootContext).triggerElement.value?.contains(event.target) && event.preventDefault();
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), DropdownMenuItem_default$1 = defineComponent({
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emitsAsProps = useEmitAsProps(__emit);
		return useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(MenuItem_default), normalizeProps(guardReactiveProps({
			...props,
			...unref(emitsAsProps)
		})), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DropdownMenuPortal_default = defineComponent({
	__name: "DropdownMenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(MenuPortal_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DropdownMenuTrigger_default$1 = defineComponent({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectDropdownMenuRootContext(), { forwardRef, currentElement: triggerElement } = useForwardExpose();
		return onMounted(() => {
			rootContext.triggerElement = triggerElement;
		}), rootContext.triggerId ||= useId(void 0, "reka-dropdown-menu-trigger"), (_ctx, _cache) => (openBlock(), createBlock(unref(MenuAnchor_default), { "as-child": "" }, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				id: unref(rootContext).triggerId,
				ref: unref(forwardRef),
				type: _ctx.as === "button" ? "button" : void 0,
				"as-child": props.asChild,
				as: _ctx.as,
				"aria-haspopup": "menu",
				"aria-expanded": unref(rootContext).open.value,
				"aria-controls": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
				"data-disabled": _ctx.disabled ? "" : void 0,
				disabled: _ctx.disabled,
				"data-state": unref(rootContext).open.value ? "open" : "closed",
				onClick: _cache[0] ||= async (event) => {
					!_ctx.disabled && event.button === 0 && event.ctrlKey === !1 && (unref(rootContext)?.onOpenToggle(), await nextTick(), unref(rootContext).open.value && event.preventDefault());
				},
				onKeydown: _cache[1] ||= withKeys((event) => {
					_ctx.disabled || (["Enter", " "].includes(event.key) && unref(rootContext).onOpenToggle(), event.key === "ArrowDown" && unref(rootContext).onOpenChange(!0), [
						"Enter",
						" ",
						"ArrowDown"
					].includes(event.key) && event.preventDefault());
				}, [
					"enter",
					"space",
					"arrow-down"
				])
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as-child",
				"as",
				"aria-expanded",
				"aria-controls",
				"data-disabled",
				"disabled",
				"data-state"
			])]),
			_: 3
		}));
	}
}), RADIO_SELECT = "radio.select";
function handleSelect(event, value, callback) {
	handleAndDispatchCustomEvent(RADIO_SELECT, callback, {
		originalEvent: event,
		value
	});
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/RadioGroup/Radio.js
var Radio_default = defineComponent({
	inheritAttrs: !1,
	__name: "Radio",
	props: {
		id: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:checked", "select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, checked = useVModel(props, "checked", emits, { passive: props.checked === void 0 }), { value } = toRefs(props), { forwardRef, currentElement: triggerElement } = useForwardExpose(), isFormControl = useFormControl(triggerElement), scopeIdAttrs = useForwardScopeId(), ariaLabel = computed(() => props.id && triggerElement.value ? document.querySelector(`[for="${props.id}"]`)?.innerText ?? props.value : void 0);
		function handleClick(event) {
			props.disabled || handleSelect(event, props.value, (ev) => {
				emits("select", ev), !ev?.defaultPrevented && (checked.value = !0, isFormControl.value && ev.stopPropagation());
			});
		}
		return (_ctx, _cache) => (openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(Primitive), mergeProps({
			id: _ctx.id,
			ref: unref(forwardRef),
			role: "radio",
			type: _ctx.as === "button" ? "button" : void 0,
			as: _ctx.as,
			"aria-checked": unref(checked) ?? !1,
			"aria-label": ariaLabel.value,
			"as-child": _ctx.asChild,
			disabled: _ctx.disabled ? "" : void 0,
			"data-state": unref(checked) ? "checked" : "unchecked",
			"data-disabled": _ctx.disabled ? "" : void 0,
			value: unref(value),
			required: _ctx.required,
			name: _ctx.name
		}, {
			...unref(scopeIdAttrs),
			..._ctx.$attrs
		}, { onClick: withModifiers(handleClick, ["stop"]) }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { checked: unref(checked) })]),
			_: 3
		}, 16, [
			"id",
			"type",
			"as",
			"aria-checked",
			"aria-label",
			"as-child",
			"disabled",
			"data-state",
			"data-disabled",
			"value",
			"required",
			"name"
		]), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), mergeProps({
			key: 0,
			type: "radio",
			tabindex: "-1",
			value: unref(value),
			checked: !!unref(checked),
			name: _ctx.name,
			disabled: _ctx.disabled,
			required: _ctx.required
		}, unref(scopeIdAttrs)), null, 16, [
			"value",
			"checked",
			"name",
			"disabled",
			"required"
		])) : createCommentVNode("v-if", !0)], 64));
	}
}), [injectRadioGroupRootContext, provideRadioGroupRootContext] = createContext$1("RadioGroupRoot"), RadioGroupRoot_default = defineComponent({
	__name: "RadioGroupRoot",
	props: {
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { forwardRef, currentElement } = useForwardExpose(), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue,
			passive: props.modelValue === void 0
		}), { disabled, loop, orientation, name, required, dir: propDir } = toRefs(props), dir = useDirection(propDir), isFormControl = useFormControl(currentElement);
		return provideRadioGroupRootContext({
			modelValue,
			changeModelValue: (value) => {
				modelValue.value = value;
			},
			disabled,
			loop,
			orientation,
			name: name?.value,
			required
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(RovingFocusGroup_default), {
			"as-child": "",
			orientation: unref(orientation),
			dir: unref(dir),
			loop: unref(loop)
		}, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				ref: unref(forwardRef),
				role: "radiogroup",
				"data-disabled": unref(disabled) ? "" : void 0,
				"as-child": _ctx.asChild,
				as: _ctx.as,
				"aria-orientation": unref(orientation),
				"aria-required": unref(required),
				dir: unref(dir)
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", { modelValue: unref(modelValue) }), unref(isFormControl) && unref(name) ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), {
					key: 0,
					required: unref(required),
					disabled: unref(disabled),
					value: unref(modelValue),
					name: unref(name)
				}, null, 8, [
					"required",
					"disabled",
					"value",
					"name"
				])) : createCommentVNode("v-if", !0)]),
				_: 3
			}, 8, [
				"data-disabled",
				"as-child",
				"as",
				"aria-orientation",
				"aria-required",
				"dir"
			])]),
			_: 3
		}, 8, [
			"orientation",
			"dir",
			"loop"
		]));
	}
}), [injectRadioGroupItemContext, provideRadiogroupItemContext] = createContext$1("RadioGroupItem"), RadioGroupItem_default = defineComponent({
	inheritAttrs: !1,
	__name: "RadioGroupItem",
	props: {
		id: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { forwardRef, currentElement } = useForwardExpose(), rootContext = injectRadioGroupRootContext(), disabled = computed(() => rootContext.disabled.value || props.disabled), required = computed(() => rootContext.required.value || props.required), checked = computed(() => isEqual(rootContext.modelValue?.value, props.value));
		provideRadiogroupItemContext({
			disabled,
			checked
		});
		let isArrowKeyPressed = ref(!1), ARROW_KEYS = [
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight"
		];
		useEventListener("keydown", (event) => {
			ARROW_KEYS.includes(event.key) && (isArrowKeyPressed.value = !0);
		}), useEventListener("keyup", () => {
			isArrowKeyPressed.value = !1;
		});
		function handleFocus() {
			setTimeout(() => {
				isArrowKeyPressed.value && currentElement.value?.click();
			}, 0);
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(RovingFocusItem_default), {
			checked: checked.value,
			disabled: disabled.value,
			"as-child": "",
			focusable: !disabled.value,
			active: checked.value
		}, {
			default: withCtx(() => [createVNode(Radio_default, mergeProps({
				..._ctx.$attrs,
				...props
			}, {
				ref: unref(forwardRef),
				checked: checked.value,
				required: required.value,
				disabled: disabled.value,
				"onUpdate:checked": _cache[0] ||= ($event) => unref(rootContext).changeModelValue(_ctx.value),
				onSelect: _cache[1] ||= ($event) => emits("select", $event),
				onKeydown: _cache[2] ||= withKeys(withModifiers(() => {}, ["prevent"]), ["enter"]),
				onFocus: handleFocus
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
					checked: checked.value,
					required: required.value,
					disabled: disabled.value
				})]),
				_: 3
			}, 16, [
				"checked",
				"required",
				"disabled"
			])]),
			_: 3
		}, 8, [
			"checked",
			"disabled",
			"focusable",
			"active"
		]));
	}
}), OPEN_KEYS = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], SELECTION_KEYS = [" ", "Enter"];
function valueComparator(value, currentValue, comparator) {
	return value === void 0 ? !1 : Array.isArray(value) ? value.some((val) => compare(val, currentValue, comparator)) : compare(value, currentValue, comparator);
}
function compare(value, currentValue, comparator) {
	return value === void 0 || currentValue === void 0 ? !1 : typeof value == "string" ? value === currentValue : typeof comparator == "function" ? comparator(value, currentValue) : typeof comparator == "string" ? value?.[comparator] === currentValue?.[comparator] : isEqual(value, currentValue);
}
function shouldShowPlaceholder(value) {
	return value == null || value === "" || Array.isArray(value) && value.length === 0;
}
//#endregion
//#region node_modules/.pnpm/reka-ui@2.10.0_vue@3.5.38_typescript@6.0.3_/node_modules/reka-ui/dist/Select/SelectRoot.js
var _hoisted_1$23 = ["value"], [injectSelectRootContext, provideSelectRootContext] = createContext$1("SelectRoot"), SelectRoot_default = defineComponent({
	inheritAttrs: !1,
	__name: "SelectRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		nullableValue: {
			type: String,
			required: !1,
			default: ""
		},
		by: {
			type: [String, Function],
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue", "update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { required, disabled, multiple, dir: propDir } = toRefs(props), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue ?? (multiple.value ? [] : void 0),
			passive: props.modelValue === void 0,
			deep: !0
		}), open = useVModel(props, "open", emits, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		}), triggerElement = ref(), valueElement = ref(), triggerPointerDownPosRef = ref({
			x: 0,
			y: 0
		}), isEmptyModelValue = computed(() => multiple.value && Array.isArray(modelValue.value) ? modelValue.value?.length === 0 : isNullish(modelValue.value));
		useCollection({ isProvider: !0 });
		let dir = useDirection(propDir), isFormControl = useFormControl(triggerElement), optionsSet = ref(new Set()), nativeSelectKey = computed(() => Array.from(optionsSet.value).map((option) => option.value).join(";"));
		function handleValueChange(value) {
			if (multiple.value) {
				let array = Array.isArray(modelValue.value) ? [...modelValue.value] : [], index = array.findIndex((i) => compare(i, value, props.by));
				index === -1 ? array.push(value) : array.splice(index, 1), modelValue.value = [...array];
			} else modelValue.value = value;
		}
		function getOption(value) {
			return Array.from(optionsSet.value).find((option) => valueComparator(value, option.value, props.by));
		}
		return provideSelectRootContext({
			triggerElement,
			onTriggerChange: (node) => {
				triggerElement.value = node;
			},
			valueElement,
			onValueElementChange: (node) => {
				valueElement.value = node;
			},
			contentId: "",
			modelValue,
			onValueChange: handleValueChange,
			by: props.by,
			open,
			multiple,
			required,
			onOpenChange: (value) => {
				open.value = value;
			},
			dir,
			triggerPointerDownPosRef,
			disabled,
			isEmptyModelValue,
			optionsSet,
			onOptionAdd: (option) => {
				let existingOption = getOption(option.value);
				existingOption && optionsSet.value.delete(existingOption), optionsSet.value.add(option);
			},
			onOptionRemove: (option) => {
				let existingOption = getOption(option.value);
				existingOption && optionsSet.value.delete(existingOption);
			}
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(PopperRoot_default), null, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
				modelValue: unref(modelValue),
				open: unref(open)
			}), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(BubbleSelect_default, {
				key: nativeSelectKey.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: unref(multiple),
				required: unref(required),
				name: _ctx.name,
				autocomplete: _ctx.autocomplete,
				disabled: unref(disabled),
				value: unref(modelValue)
			}, {
				default: withCtx(() => [unref(isNullish)(unref(modelValue)) ? (openBlock(), createElementBlock("option", {
					key: 0,
					value: _ctx.nullableValue
				}, null, 8, _hoisted_1$23)) : createCommentVNode("v-if", !0), (openBlock(!0), createElementBlock(Fragment$1, null, renderList(Array.from(optionsSet.value), (option) => (openBlock(), createElementBlock("option", mergeProps({ key: option.value ?? "" }, { ref_for: !0 }, option), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : createCommentVNode("v-if", !0)]),
			_: 3
		}));
	}
}), BubbleSelect_default = defineComponent({
	__name: "BubbleSelect",
	props: {
		autocomplete: {
			type: String,
			required: !1
		},
		autofocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		form: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		},
		size: {
			type: Number,
			required: !1
		},
		value: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, selectElement = ref(), rootContext = injectSelectRootContext();
		watch(() => props.value, (cur, prev) => {
			let selectProto = window.HTMLSelectElement.prototype, setValue = Object.getOwnPropertyDescriptor(selectProto, "value").set;
			if (cur !== prev && setValue && selectElement.value) {
				let event = new Event("change", { bubbles: !0 });
				setValue.call(selectElement.value, cur), selectElement.value.dispatchEvent(event);
			}
		});
		function handleInput(event) {
			rootContext.onValueChange(event.target.value);
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(VisuallyHidden_default), { "as-child": "" }, {
			default: withCtx(() => [createBaseVNode("select", mergeProps({
				ref_key: "selectElement",
				ref: selectElement
			}, props, { onInput: handleInput }), [renderSlot(_ctx.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), SelectPopperPosition_default = defineComponent({
	__name: "SelectPopperPosition",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1,
			default: 10
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let forwarded = useForwardProps(__props);
		return (_ctx, _cache) => (openBlock(), createBlock(unref(PopperContent_default), mergeProps(unref(forwarded), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SelectContentDefaultContextValue = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [injectSelectContentContext, provideSelectContentContext] = createContext$1("SelectContent"), SelectContentImpl_default = defineComponent({
	__name: "SelectContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "item-aligned"
		},
		bodyLock: {
			type: Boolean,
			required: !1,
			default: !0
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectSelectRootContext();
		useFocusGuards(), useBodyScrollLock(props.bodyLock);
		let { CollectionSlot, getItems } = useCollection(), content = ref();
		useHideOthers(content);
		let { search, handleTypeaheadSearch } = useTypeahead(), viewport = ref(), selectedItem = ref(), selectedItemText = ref(), isPositioned = ref(!1), firstValidItemFoundRef = ref(!1), firstSelectedItemInArrayFoundRef = ref(!1);
		function focusSelectedItem() {
			selectedItem.value && content.value && focusFirst$1([selectedItem.value, content.value]);
		}
		watch(isPositioned, () => {
			focusSelectedItem();
		});
		let { onOpenChange, triggerPointerDownPosRef } = rootContext;
		watchEffect((cleanupFn) => {
			if (!content.value) return;
			let pointerMoveDelta = {
				x: 0,
				y: 0
			}, handlePointerMove = (event) => {
				pointerMoveDelta = {
					x: Math.abs(Math.round(event.pageX) - (triggerPointerDownPosRef.value?.x ?? 0)),
					y: Math.abs(Math.round(event.pageY) - (triggerPointerDownPosRef.value?.y ?? 0))
				};
			}, handlePointerUp = (event) => {
				event.pointerType !== "touch" && (pointerMoveDelta.x <= 10 && pointerMoveDelta.y <= 10 ? event.preventDefault() : content.value?.contains(event.target) || onOpenChange(!1), document.removeEventListener("pointermove", handlePointerMove), triggerPointerDownPosRef.value = null);
			};
			triggerPointerDownPosRef.value !== null && (document.addEventListener("pointermove", handlePointerMove), document.addEventListener("pointerup", handlePointerUp, {
				capture: !0,
				once: !0
			})), cleanupFn(() => {
				document.removeEventListener("pointermove", handlePointerMove), document.removeEventListener("pointerup", handlePointerUp, { capture: !0 });
			});
		});
		function handleKeyDown(event) {
			let isModifierKey = event.ctrlKey || event.altKey || event.metaKey;
			if (event.key === "Tab" && event.preventDefault(), !isModifierKey && event.key.length === 1 && handleTypeaheadSearch(event.key, getItems()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(event.key)) {
				let candidateNodes = [...getItems().map((i) => i.ref)];
				if (["ArrowUp", "End"].includes(event.key) && (candidateNodes = candidateNodes.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(event.key)) {
					let currentElement = event.target, currentIndex = candidateNodes.indexOf(currentElement);
					candidateNodes = candidateNodes.slice(currentIndex + 1);
				}
				setTimeout(() => focusFirst$1(candidateNodes)), event.preventDefault();
			}
		}
		let forwardedProps = useForwardProps(computed(() => props.position === "popper" ? props : {}).value);
		return provideSelectContentContext({
			content,
			viewport,
			onViewportChange: (node) => {
				viewport.value = node;
			},
			itemRefCallback: (node, value, disabled) => {
				let isFirstValidItem = !firstValidItemFoundRef.value && !disabled, isSelectedItem = valueComparator(rootContext.modelValue.value, value, rootContext.by);
				if (rootContext.multiple.value) {
					if (firstSelectedItemInArrayFoundRef.value) return;
					(isSelectedItem || isFirstValidItem) && (selectedItem.value = node, isSelectedItem && (firstSelectedItemInArrayFoundRef.value = !0));
				} else (isSelectedItem || isFirstValidItem) && (selectedItem.value = node);
				isFirstValidItem && (firstValidItemFoundRef.value = !0);
			},
			selectedItem,
			selectedItemText,
			onItemLeave: () => {
				content.value?.focus();
			},
			itemTextRefCallback: (node, value, disabled) => {
				let isFirstValidItem = !firstValidItemFoundRef.value && !disabled;
				(valueComparator(rootContext.modelValue.value, value, rootContext.by) || isFirstValidItem) && (selectedItemText.value = node);
			},
			focusSelectedItem,
			position: props.position,
			isPositioned,
			searchRef: search
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionSlot), null, {
			default: withCtx(() => [createVNode(unref(FocusScope_default), {
				"as-child": "",
				onMountAutoFocus: _cache[6] ||= withModifiers(() => {}, ["prevent"]),
				onUnmountAutoFocus: _cache[7] ||= (event) => {
					emits("closeAutoFocus", event), !event.defaultPrevented && (unref(rootContext).triggerElement.value?.focus({ preventScroll: !0 }), event.preventDefault());
				}
			}, {
				default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
					"as-child": "",
					"disable-outside-pointer-events": _ctx.disableOutsidePointerEvents,
					onFocusOutside: _cache[2] ||= withModifiers(() => {}, ["prevent"]),
					onDismiss: _cache[3] ||= ($event) => unref(rootContext).onOpenChange(!1),
					onEscapeKeyDown: _cache[4] ||= ($event) => emits("escapeKeyDown", $event),
					onPointerDownOutside: _cache[5] ||= ($event) => emits("pointerDownOutside", $event)
				}, {
					default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(_ctx.position === "popper" ? SelectPopperPosition_default : SelectItemAlignedPosition_default), mergeProps({
						..._ctx.$attrs,
						...unref(forwardedProps)
					}, {
						id: unref(rootContext).contentId,
						ref: (vnode) => {
							if (!vnode) return;
							let el = unref(unrefElement)(vnode);
							el?.hasAttribute("data-reka-popper-content-wrapper") ? content.value = el.firstElementChild : content.value = el;
						},
						role: "listbox",
						"data-state": unref(rootContext).open.value ? "open" : "closed",
						dir: unref(rootContext).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: _cache[0] ||= withModifiers(() => {}, ["prevent"]),
						onPlaced: _cache[1] ||= ($event) => isPositioned.value = !0,
						onKeydown: handleKeyDown
					}), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"data-state",
						"dir",
						"onKeydown"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), [injectSelectItemAlignedPositionContext, provideSelectItemAlignedPositionContext] = createContext$1("SelectItemAlignedPosition"), SelectItemAlignedPosition_default = defineComponent({
	inheritAttrs: !1,
	__name: "SelectItemAlignedPosition",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["placed"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { getItems } = useCollection(), rootContext = injectSelectRootContext(), contentContext = injectSelectContentContext(), shouldExpandOnScrollRef = ref(!1), shouldRepositionRef = ref(!0), contentWrapperElement = ref(), { forwardRef, currentElement: contentElement } = useForwardExpose(), { viewport, selectedItem, selectedItemText, focusSelectedItem } = contentContext;
		function position() {
			if (rootContext.triggerElement.value && rootContext.valueElement.value && contentWrapperElement.value && contentElement.value && viewport?.value && selectedItem?.value && selectedItemText?.value) {
				let triggerRect = rootContext.triggerElement.value.getBoundingClientRect(), contentRect = contentElement.value.getBoundingClientRect(), valueNodeRect = rootContext.valueElement.value.getBoundingClientRect(), itemTextRect = selectedItemText.value.getBoundingClientRect();
				if (rootContext.dir.value !== "rtl") {
					let itemTextOffset = itemTextRect.left - contentRect.left, left = valueNodeRect.left - itemTextOffset, leftDelta = triggerRect.left - left, minContentWidth = triggerRect.width + leftDelta, contentWidth = Math.max(minContentWidth, contentRect.width), rightEdge = window.innerWidth - 10, clampedLeft = clamp$1(left, 10, Math.max(10, rightEdge - contentWidth));
					contentWrapperElement.value.style.minWidth = `${minContentWidth}px`, contentWrapperElement.value.style.left = `${clampedLeft}px`;
				} else {
					let itemTextOffset = contentRect.right - itemTextRect.right, right = window.innerWidth - valueNodeRect.right - itemTextOffset, rightDelta = window.innerWidth - triggerRect.right - right, minContentWidth = triggerRect.width + rightDelta, contentWidth = Math.max(minContentWidth, contentRect.width), leftEdge = window.innerWidth - 10, clampedRight = clamp$1(right, 10, Math.max(10, leftEdge - contentWidth));
					contentWrapperElement.value.style.minWidth = `${minContentWidth}px`, contentWrapperElement.value.style.right = `${clampedRight}px`;
				}
				let items = getItems().map((i) => i.ref), availableHeight = window.innerHeight - 20, itemsHeight = viewport.value.scrollHeight, contentStyles = window.getComputedStyle(contentElement.value), contentBorderTopWidth = Number.parseInt(contentStyles.borderTopWidth, 10), contentPaddingTop = Number.parseInt(contentStyles.paddingTop, 10), contentBorderBottomWidth = Number.parseInt(contentStyles.borderBottomWidth, 10), contentPaddingBottom = Number.parseInt(contentStyles.paddingBottom, 10), fullContentHeight = contentBorderTopWidth + contentPaddingTop + itemsHeight + contentPaddingBottom + contentBorderBottomWidth, minContentHeight = Math.min(selectedItem.value.offsetHeight * 5, fullContentHeight), viewportStyles = window.getComputedStyle(viewport.value), viewportPaddingTop = Number.parseInt(viewportStyles.paddingTop, 10), viewportPaddingBottom = Number.parseInt(viewportStyles.paddingBottom, 10), topEdgeToTriggerMiddle = triggerRect.top + triggerRect.height / 2 - 10, triggerMiddleToBottomEdge = availableHeight - topEdgeToTriggerMiddle, selectedItemHalfHeight = selectedItem.value.offsetHeight / 2, itemOffsetMiddle = selectedItem.value.offsetTop + selectedItemHalfHeight, contentTopToItemMiddle = contentBorderTopWidth + contentPaddingTop + itemOffsetMiddle, itemMiddleToContentBottom = fullContentHeight - contentTopToItemMiddle;
				if (contentTopToItemMiddle <= topEdgeToTriggerMiddle) {
					let isLastItem = selectedItem.value === items.at(-1);
					contentWrapperElement.value.style.bottom = "0px";
					let viewportOffsetBottom = contentElement.value.clientHeight - viewport.value.offsetTop - viewport.value.offsetHeight, height = contentTopToItemMiddle + Math.max(triggerMiddleToBottomEdge, selectedItemHalfHeight + (isLastItem ? viewportPaddingBottom : 0) + viewportOffsetBottom + contentBorderBottomWidth);
					contentWrapperElement.value.style.height = `${height}px`;
				} else {
					let isFirstItem = selectedItem.value === items[0];
					contentWrapperElement.value.style.top = "0px";
					let height = Math.max(topEdgeToTriggerMiddle, contentBorderTopWidth + viewport.value.offsetTop + (isFirstItem ? viewportPaddingTop : 0) + selectedItemHalfHeight) + itemMiddleToContentBottom;
					contentWrapperElement.value.style.height = `${height}px`, viewport.value.scrollTop = contentTopToItemMiddle - topEdgeToTriggerMiddle + viewport.value.offsetTop;
				}
				contentWrapperElement.value.style.margin = "10px 0", contentWrapperElement.value.style.minHeight = `${minContentHeight}px`, contentWrapperElement.value.style.maxHeight = `${availableHeight}px`, emits("placed"), requestAnimationFrame(() => shouldExpandOnScrollRef.value = !0);
			}
		}
		let contentZIndex = ref("");
		onMounted(async () => {
			await nextTick(), position(), contentElement.value && (contentZIndex.value = window.getComputedStyle(contentElement.value).zIndex);
		});
		function handleScrollButtonChange(node) {
			node && shouldRepositionRef.value === !0 && (position(), focusSelectedItem?.(), shouldRepositionRef.value = !1);
		}
		return useResizeObserver(rootContext.triggerElement, () => {
			position();
		}), provideSelectItemAlignedPositionContext({
			contentWrapper: contentWrapperElement,
			shouldExpandOnScrollRef,
			onScrollButtonChange: handleScrollButtonChange
		}), (_ctx, _cache) => (openBlock(), createElementBlock("div", {
			ref_key: "contentWrapperElement",
			ref: contentWrapperElement,
			style: normalizeStyle({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: contentZIndex.value
			})
		}, [createVNode(unref(Primitive), mergeProps({
			ref: unref(forwardRef),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			..._ctx.$attrs,
			...props
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), SelectProvider_default = defineComponent({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(__props) {
		return provideSelectRootContext(__props.context), provideSelectContentContext(SelectContentDefaultContextValue), (_ctx, _cache) => renderSlot(_ctx.$slots, "default");
	}
}), _hoisted_1$22 = { key: 1 }, SelectContent_default = defineComponent({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(__props, { emit: __emit }) {
		let props = __props, forwarded = useForwardPropsEmits(props, __emit), rootContext = injectSelectRootContext(), fragment = ref();
		onMounted(() => {
			fragment.value = new DocumentFragment();
		});
		let presenceRef = ref(), present = computed(() => props.forceMount || rootContext.open.value), renderPresence = ref(present.value), renderPresenceTimeout;
		function clearRenderPresenceTimeout() {
			renderPresenceTimeout &&= (clearTimeout(renderPresenceTimeout), void 0);
		}
		return watch(present, (_value, _oldValue, onCleanup) => {
			clearRenderPresenceTimeout(), renderPresenceTimeout = setTimeout(() => {
				renderPresence.value = present.value, renderPresenceTimeout = void 0;
			}), onCleanup(clearRenderPresenceTimeout);
		}), onUnmounted(clearRenderPresenceTimeout), (_ctx, _cache) => present.value || renderPresence.value || presenceRef.value?.present ? (openBlock(), createBlock(unref(Presence_default), {
			key: 0,
			ref_key: "presenceRef",
			ref: presenceRef,
			present: present.value
		}, {
			default: withCtx(() => [createVNode(SelectContentImpl_default, normalizeProps(guardReactiveProps({
				...unref(forwarded),
				..._ctx.$attrs
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : fragment.value ? (openBlock(), createElementBlock("div", _hoisted_1$22, [(openBlock(), createBlock(Teleport, { to: fragment.value }, [createVNode(SelectProvider_default, { context: unref(rootContext) }, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : createCommentVNode("v-if", !0);
	}
}), SelectIcon_default = defineComponent({
	__name: "SelectIcon",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			"aria-hidden": "true",
			as: _ctx.as,
			"as-child": _ctx.asChild
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [_cache[0] ||= createTextVNode("▼")])]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), [injectSelectItemContext, provideSelectItemContext] = createContext$1("SelectItem"), SelectItem_default$1 = defineComponent({
	__name: "SelectItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { disabled } = toRefs(props), rootContext = injectSelectRootContext(), contentContext = injectSelectContentContext(), { forwardRef, currentElement } = useForwardExpose(), { CollectionItem } = useCollection(), isSelected = computed(() => valueComparator(rootContext.modelValue?.value, props.value, rootContext.by)), isFocused = ref(!1), textValue = ref(props.textValue ?? ""), textId = useId(void 0, "reka-select-item-text");
		async function handleSelectCustomEvent(ev) {
			ev.defaultPrevented || handleAndDispatchCustomEvent("select.select", handleSelect, {
				originalEvent: ev,
				value: props.value
			});
		}
		async function handleSelect(ev) {
			await nextTick(), emits("select", ev), !ev.defaultPrevented && (disabled.value || (rootContext.onValueChange(props.value), rootContext.multiple.value || rootContext.onOpenChange(!1)));
		}
		async function handlePointerMove(event) {
			await nextTick(), !event.defaultPrevented && (disabled.value ? contentContext.onItemLeave?.() : event.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function handlePointerLeave(event) {
			await nextTick(), !event.defaultPrevented && event.currentTarget === getActiveElement() && contentContext.onItemLeave?.();
		}
		async function handleKeyDown(event) {
			await nextTick(), !event.defaultPrevented && (contentContext.searchRef?.value !== "" && event.key === " " || (SELECTION_KEYS.includes(event.key) && handleSelectCustomEvent(event), event.key === " " && event.preventDefault()));
		}
		if (props.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return onMounted(() => {
			currentElement.value && contentContext.itemRefCallback(currentElement.value, props.value, props.disabled);
		}), provideSelectItemContext({
			value: props.value,
			disabled,
			textId,
			isSelected,
			onItemTextChange: (node) => {
				textValue.value = ((textValue.value || node?.textContent) ?? "").trim();
			}
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(CollectionItem), { value: { textValue: textValue.value } }, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				ref: unref(forwardRef),
				role: "option",
				"aria-labelledby": unref(textId),
				"data-highlighted": isFocused.value ? "" : void 0,
				"aria-selected": isSelected.value,
				"data-state": isSelected.value ? "checked" : "unchecked",
				"aria-disabled": unref(disabled) || void 0,
				"data-disabled": unref(disabled) ? "" : void 0,
				tabindex: unref(disabled) ? void 0 : -1,
				as: _ctx.as,
				"as-child": _ctx.asChild,
				onFocus: _cache[0] ||= ($event) => isFocused.value = !0,
				onBlur: _cache[1] ||= ($event) => isFocused.value = !1,
				onPointerup: handleSelectCustomEvent,
				onPointerdown: _cache[2] ||= (event) => {
					event.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: _cache[3] ||= withModifiers(() => {}, ["prevent", "stop"]),
				onPointermove: handlePointerMove,
				onPointerleave: handlePointerLeave,
				onKeydown: handleKeyDown
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"aria-labelledby",
				"data-highlighted",
				"aria-selected",
				"data-state",
				"aria-disabled",
				"data-disabled",
				"tabindex",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), SelectItemIndicator_default = defineComponent({
	__name: "SelectItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props, itemContext = injectSelectItemContext();
		return (_ctx, _cache) => unref(itemContext).isSelected.value ? (openBlock(), createBlock(unref(Primitive), mergeProps({
			key: 0,
			"aria-hidden": "true"
		}, props), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16)) : createCommentVNode("v-if", !0);
	}
}), SelectItemText_default = defineComponent({
	inheritAttrs: !1,
	__name: "SelectItemText",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectSelectRootContext(), contentContext = injectSelectContentContext(), itemContext = injectSelectItemContext(), { forwardRef, currentElement: itemTextElement } = useForwardExpose(), optionProps = computed(() => ({
			value: itemContext.value,
			disabled: itemContext.disabled.value,
			textContent: itemTextElement.value?.textContent ?? itemContext.value?.toString() ?? ""
		}));
		return onMounted(() => {
			itemTextElement.value && (itemContext.onItemTextChange(itemTextElement.value), contentContext.itemTextRefCallback(itemTextElement.value, itemContext.value, itemContext.disabled.value), rootContext.onOptionAdd(optionProps.value));
		}), onUnmounted(() => {
			rootContext.onOptionRemove(optionProps.value);
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps({
			id: unref(itemContext).textId,
			ref: unref(forwardRef)
		}, {
			...props,
			..._ctx.$attrs
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), SelectPortal_default = defineComponent({
	__name: "SelectPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SelectScrollButtonImpl_default = defineComponent({
	__name: "SelectScrollButtonImpl",
	emits: ["autoScroll"],
	setup(__props, { emit: __emit }) {
		let emits = __emit, { getItems } = useCollection(), contentContext = injectSelectContentContext(), autoScrollTimerRef = ref(null);
		function clearAutoScrollTimer() {
			autoScrollTimerRef.value !== null && (window.clearInterval(autoScrollTimerRef.value), autoScrollTimerRef.value = null);
		}
		watchEffect(() => {
			getItems().map((i) => i.ref).find((item) => item === getActiveElement())?.scrollIntoView({ block: "nearest" });
		});
		function handlePointerDown() {
			autoScrollTimerRef.value === null && (autoScrollTimerRef.value = window.setInterval(() => {
				emits("autoScroll");
			}, 50));
		}
		function handlePointerMove() {
			contentContext.onItemLeave?.(), autoScrollTimerRef.value === null && (autoScrollTimerRef.value = window.setInterval(() => {
				emits("autoScroll");
			}, 50));
		}
		return onBeforeUnmount(() => clearAutoScrollTimer()), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), mergeProps({
			"aria-hidden": "true",
			style: { flexShrink: 0 }
		}, _ctx.$parent?.$props, {
			onPointerdown: handlePointerDown,
			onPointermove: handlePointerMove,
			onPointerleave: _cache[0] ||= () => {
				clearAutoScrollTimer();
			}
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SelectScrollDownButton_default = defineComponent({
	__name: "SelectScrollDownButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let contentContext = injectSelectContentContext(), alignedPositionContext = contentContext.position === "item-aligned" ? injectSelectItemAlignedPositionContext() : void 0, { forwardRef, currentElement } = useForwardExpose(), canScrollDown = ref(!1);
		return watchEffect((cleanupFn) => {
			if (contentContext.viewport?.value && contentContext.isPositioned?.value) {
				let viewport = contentContext.viewport.value;
				function handleScroll() {
					let maxScroll = viewport.scrollHeight - viewport.clientHeight;
					canScrollDown.value = Math.ceil(viewport.scrollTop) < maxScroll;
				}
				handleScroll(), viewport.addEventListener("scroll", handleScroll), cleanupFn(() => viewport.removeEventListener("scroll", handleScroll));
			}
		}), watch(currentElement, () => {
			currentElement.value && alignedPositionContext?.onScrollButtonChange(currentElement.value);
		}), (_ctx, _cache) => canScrollDown.value ? (openBlock(), createBlock(SelectScrollButtonImpl_default, {
			key: 0,
			ref: unref(forwardRef),
			onAutoScroll: _cache[0] ||= () => {
				let { viewport, selectedItem } = unref(contentContext);
				viewport?.value && selectedItem?.value && (viewport.value.scrollTop = viewport.value.scrollTop + selectedItem.value.offsetHeight);
			}
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 512)) : createCommentVNode("v-if", !0);
	}
}), SelectScrollUpButton_default = defineComponent({
	__name: "SelectScrollUpButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let contentContext = injectSelectContentContext(), alignedPositionContext = contentContext.position === "item-aligned" ? injectSelectItemAlignedPositionContext() : void 0, { forwardRef, currentElement } = useForwardExpose(), canScrollUp = ref(!1);
		return watchEffect((cleanupFn) => {
			if (contentContext.viewport?.value && contentContext.isPositioned?.value) {
				let viewport = contentContext.viewport.value;
				function handleScroll() {
					canScrollUp.value = viewport.scrollTop > 0;
				}
				handleScroll(), viewport.addEventListener("scroll", handleScroll), cleanupFn(() => viewport.removeEventListener("scroll", handleScroll));
			}
		}), watch(currentElement, () => {
			currentElement.value && alignedPositionContext?.onScrollButtonChange(currentElement.value);
		}), (_ctx, _cache) => canScrollUp.value ? (openBlock(), createBlock(SelectScrollButtonImpl_default, {
			key: 0,
			ref: unref(forwardRef),
			onAutoScroll: _cache[0] ||= () => {
				let { viewport, selectedItem } = unref(contentContext);
				viewport?.value && selectedItem?.value && (viewport.value.scrollTop = viewport.value.scrollTop - selectedItem.value.offsetHeight);
			}
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 512)) : createCommentVNode("v-if", !0);
	}
}), SelectTrigger_default = defineComponent({
	__name: "SelectTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectSelectRootContext(), { forwardRef, currentElement: triggerElement } = useForwardExpose(), isDisabled = computed(() => rootContext.disabled?.value || props.disabled);
		rootContext.contentId ||= useId(void 0, "reka-select-content"), onMounted(() => {
			rootContext.onTriggerChange(triggerElement.value);
		});
		let { getItems } = useCollection(), { search, handleTypeaheadSearch, resetTypeahead } = useTypeahead();
		function handleOpen() {
			isDisabled.value || (rootContext.onOpenChange(!0), resetTypeahead());
		}
		function handlePointerOpen(event) {
			handleOpen(), rootContext.triggerPointerDownPosRef.value = {
				x: Math.round(event.pageX),
				y: Math.round(event.pageY)
			};
		}
		function isPlainLeftClick(event) {
			return event.button === 0 && event.ctrlKey === !1;
		}
		let openedFromPointerDown = !1;
		function onTriggerPointerDown(event) {
			if (event.pointerType === "touch") return event.preventDefault();
			let target = event.target;
			target.hasPointerCapture(event.pointerId) && target.releasePointerCapture(event.pointerId), isPlainLeftClick(event) && (handlePointerOpen(event), openedFromPointerDown = !0);
		}
		function onTriggerMouseDown(event) {
			isPlainLeftClick(event) && event.preventDefault();
		}
		function onTriggerClick(event) {
			openedFromPointerDown || event.currentTarget?.focus(), openedFromPointerDown = !1;
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(PopperAnchor_default), {
			"as-child": "",
			reference: _ctx.reference
		}, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				ref: unref(forwardRef),
				role: "combobox",
				type: _ctx.as === "button" ? "button" : void 0,
				"aria-controls": unref(rootContext).contentId,
				"aria-expanded": unref(rootContext).open.value || !1,
				"aria-required": unref(rootContext).required?.value,
				"aria-autocomplete": "none",
				disabled: isDisabled.value,
				dir: unref(rootContext)?.dir.value,
				"data-state": unref(rootContext)?.open.value ? "open" : "closed",
				"data-disabled": isDisabled.value ? "" : void 0,
				"data-placeholder": unref(shouldShowPlaceholder)(unref(rootContext).modelValue?.value) ? "" : void 0,
				"as-child": _ctx.asChild,
				as: _ctx.as,
				onClick: onTriggerClick,
				onPointerdown: onTriggerPointerDown,
				onMousedown: onTriggerMouseDown,
				onPointerup: _cache[0] ||= withModifiers((event) => {
					event.pointerType === "touch" && handlePointerOpen(event);
				}, ["prevent"]),
				onKeydown: _cache[1] ||= (event) => {
					let isTypingAhead = unref(search) !== "";
					!(event.ctrlKey || event.altKey || event.metaKey) && event.key.length === 1 && isTypingAhead && event.key === " " || (unref(handleTypeaheadSearch)(event.key, unref(getItems)()), unref(OPEN_KEYS).includes(event.key) && (handleOpen(), event.preventDefault()));
				}
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"type",
				"aria-controls",
				"aria-expanded",
				"aria-required",
				"disabled",
				"dir",
				"data-state",
				"data-disabled",
				"data-placeholder",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
}), SelectValue_default = defineComponent({
	__name: "SelectValue",
	props: {
		placeholder: {
			type: String,
			required: !1,
			default: ""
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let props = __props, { forwardRef, currentElement } = useForwardExpose(), rootContext = injectSelectRootContext();
		onMounted(() => {
			rootContext.valueElement = currentElement;
		});
		let selectedLabel = computed(() => {
			let list = [], options = Array.from(rootContext.optionsSet.value), getOption = (value) => options.find((option) => valueComparator(value, option.value, rootContext.by));
			return list = Array.isArray(rootContext.modelValue.value) ? rootContext.modelValue.value.map((value) => getOption(value)?.textContent ?? "") : [getOption(rootContext.modelValue.value)?.textContent ?? ""], list.filter(Boolean);
		}), slotText = computed(() => selectedLabel.value.length ? selectedLabel.value.join(", ") : props.placeholder);
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			ref: unref(forwardRef),
			as: _ctx.as,
			"as-child": _ctx.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": selectedLabel.value.length ? void 0 : props.placeholder
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
				selectedLabel: selectedLabel.value,
				modelValue: unref(rootContext).modelValue.value
			}, () => [createTextVNode(toDisplayString(slotText.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), SelectViewport_default = defineComponent({
	__name: "SelectViewport",
	props: {
		nonce: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(__props) {
		let props = __props, { nonce: propNonce } = toRefs(props), nonce = useNonce(propNonce), contentContext = injectSelectContentContext(), alignedPositionContext = contentContext.position === "item-aligned" ? injectSelectItemAlignedPositionContext() : void 0, { forwardRef, currentElement } = useForwardExpose();
		onMounted(() => {
			contentContext?.onViewportChange(currentElement.value);
		});
		let prevScrollTopRef = ref(0);
		function handleScroll(event) {
			let viewport = event.currentTarget, { shouldExpandOnScrollRef, contentWrapper } = alignedPositionContext ?? {};
			if (shouldExpandOnScrollRef?.value && contentWrapper?.value) {
				let scrolledBy = Math.abs(prevScrollTopRef.value - viewport.scrollTop);
				if (scrolledBy > 0) {
					let availableHeight = window.innerHeight - 20, cssMinHeight = Number.parseFloat(contentWrapper.value.style.minHeight), cssHeight = Number.parseFloat(contentWrapper.value.style.height), prevHeight = Math.max(cssMinHeight, cssHeight);
					if (prevHeight < availableHeight) {
						let nextHeight = prevHeight + scrolledBy, clampedNextHeight = Math.min(availableHeight, nextHeight), heightDiff = nextHeight - clampedNextHeight;
						contentWrapper.value.style.height = `${clampedNextHeight}px`, contentWrapper.value.style.bottom === "0px" && (viewport.scrollTop = heightDiff > 0 ? heightDiff : 0, contentWrapper.value.style.justifyContent = "flex-end");
					}
				}
			}
			prevScrollTopRef.value = viewport.scrollTop;
		}
		return (_ctx, _cache) => (openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(Primitive), mergeProps({
			ref: unref(forwardRef),
			"data-reka-select-viewport": "",
			role: "presentation"
		}, {
			..._ctx.$attrs,
			...props
		}, {
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto"
			},
			onScroll: handleScroll
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16), createVNode(unref(Primitive), {
			as: "style",
			nonce: unref(nonce)
		}, {
			default: withCtx(() => _cache[0] ||= [createTextVNode(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [injectSwitchRootContext, provideSwitchRootContext] = createContext$1("SwitchRoot"), SwitchRoot_default = defineComponent({
	inheritAttrs: !1,
	__name: "SwitchRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !1
		},
		value: {
			type: String,
			required: !1,
			default: "on"
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, emit = __emit, { disabled } = toRefs(props), modelValue = useVModel(props, "modelValue", emit, {
			defaultValue: props.defaultValue ?? props.falseValue,
			passive: props.modelValue === void 0
		}), checked = computed(() => modelValue.value === props.trueValue);
		function toggleCheck() {
			disabled.value || (modelValue.value = checked.value ? props.falseValue : props.trueValue);
		}
		let { forwardRef, currentElement } = useForwardExpose(), isFormControl = useFormControl(currentElement), scopeIdAttrs = useForwardScopeId(), ariaLabel = computed(() => props.id && currentElement.value ? document.querySelector(`[for="${props.id}"]`)?.innerText : void 0);
		return provideSwitchRootContext({
			checked,
			toggleCheck,
			disabled
		}), (_ctx, _cache) => (openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(Primitive), mergeProps({
			id: _ctx.id,
			ref: unref(forwardRef),
			role: "switch",
			type: _ctx.as === "button" ? "button" : void 0,
			value: _ctx.value,
			"aria-label": _ctx.$attrs["aria-label"] || ariaLabel.value,
			"aria-checked": checked.value,
			"aria-required": _ctx.required,
			"data-state": checked.value ? "checked" : "unchecked",
			"data-disabled": unref(disabled) ? "" : void 0,
			"as-child": _ctx.asChild,
			as: _ctx.as,
			disabled: unref(disabled)
		}, {
			...unref(scopeIdAttrs),
			..._ctx.$attrs
		}, {
			onClick: toggleCheck,
			onKeydown: withKeys(withModifiers(toggleCheck, ["prevent"]), ["enter"])
		}), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
				modelValue: unref(modelValue),
				checked: checked.value
			})]),
			_: 3
		}, 16, [
			"id",
			"type",
			"value",
			"aria-label",
			"aria-checked",
			"aria-required",
			"data-state",
			"data-disabled",
			"as-child",
			"as",
			"disabled",
			"onKeydown"
		]), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), mergeProps({
			key: 0,
			type: "checkbox",
			name: _ctx.name,
			disabled: unref(disabled),
			required: _ctx.required,
			value: _ctx.value,
			checked: checked.value
		}, unref(scopeIdAttrs)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : createCommentVNode("v-if", !0)], 64));
	}
}), SwitchThumb_default = defineComponent({
	__name: "SwitchThumb",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(__props) {
		let rootContext = injectSwitchRootContext();
		return useForwardExpose(), (_ctx, _cache) => (openBlock(), createBlock(unref(Primitive), {
			"data-state": unref(rootContext).checked.value ? "checked" : "unchecked",
			"data-disabled": unref(rootContext).disabled.value ? "" : void 0,
			"as-child": _ctx.asChild,
			as: _ctx.as
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), [injectToggleGroupRootContext, provideToggleGroupRootContext] = createContext$1("ToggleGroupRoot"), ToggleGroupRoot_default = defineComponent({
	__name: "ToggleGroupRoot",
	props: {
		rovingFocus: {
			type: Boolean,
			required: !1,
			default: !0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		orientation: {
			type: String,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { loop, rovingFocus, disabled, dir: propDir } = toRefs(props), dir = useDirection(propDir), { forwardRef, currentElement } = useForwardExpose(), { modelValue, changeModelValue, isSingle } = useSingleOrMultipleValue(props, emits), isFormControl = useFormControl(currentElement);
		return provideToggleGroupRootContext({
			isSingle,
			modelValue,
			changeModelValue,
			dir,
			orientation: props.orientation,
			loop,
			rovingFocus,
			disabled
		}), (_ctx, _cache) => (openBlock(), createBlock(resolveDynamicComponent(unref(rovingFocus) ? unref(RovingFocusGroup_default) : unref(Primitive)), {
			"as-child": "",
			orientation: unref(rovingFocus) ? _ctx.orientation : void 0,
			dir: unref(dir),
			loop: unref(rovingFocus) ? unref(loop) : void 0
		}, {
			default: withCtx(() => [createVNode(unref(Primitive), {
				ref: unref(forwardRef),
				role: "group",
				"as-child": _ctx.asChild,
				as: _ctx.as
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", { modelValue: unref(modelValue) }), unref(isFormControl) && _ctx.name ? (openBlock(), createBlock(VisuallyHiddenInput_default, {
					key: 0,
					name: _ctx.name,
					required: _ctx.required,
					value: unref(modelValue)
				}, null, 8, [
					"name",
					"required",
					"value"
				])) : createCommentVNode("v-if", !0)]),
				_: 3
			}, 8, ["as-child", "as"])]),
			_: 3
		}, 8, [
			"orientation",
			"dir",
			"loop"
		]));
	}
}), Toggle_default = defineComponent({
	inheritAttrs: !1,
	__name: "Toggle",
	props: {
		defaultValue: {
			type: Boolean,
			required: !1
		},
		modelValue: {
			type: [Boolean, null],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, { forwardRef, currentElement } = useForwardExpose(), scopeIdAttrs = useForwardScopeId(), toggleGroupContext = injectToggleGroupRootContext(null), modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: props.defaultValue,
			passive: props.modelValue === void 0
		});
		function togglePressed() {
			modelValue.value = !modelValue.value;
		}
		let dataState = computed(() => modelValue.value ? "on" : "off"), isFormControl = useFormControl(currentElement);
		return (_ctx, _cache) => (openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(Primitive), mergeProps({
			ref: unref(forwardRef),
			type: _ctx.as === "button" ? "button" : void 0,
			"as-child": props.asChild,
			as: _ctx.as,
			"aria-pressed": unref(modelValue),
			"data-state": dataState.value,
			"data-disabled": _ctx.disabled ? "" : void 0,
			disabled: _ctx.disabled
		}, {
			...unref(scopeIdAttrs),
			..._ctx.$attrs
		}, { onClick: togglePressed }), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
				modelValue: unref(modelValue),
				disabled: _ctx.disabled,
				pressed: unref(modelValue),
				state: dataState.value
			})]),
			_: 3
		}, 16, [
			"type",
			"as-child",
			"as",
			"aria-pressed",
			"data-state",
			"data-disabled",
			"disabled"
		]), unref(isFormControl) && _ctx.name && !unref(toggleGroupContext) ? (openBlock(), createBlock(VisuallyHiddenInput_default, mergeProps({
			key: 0,
			type: "checkbox",
			name: _ctx.name,
			value: unref(modelValue),
			required: _ctx.required
		}, unref(scopeIdAttrs)), null, 16, [
			"name",
			"value",
			"required"
		])) : createCommentVNode("v-if", !0)], 64));
	}
}), ToggleGroupItem_default = defineComponent({
	__name: "ToggleGroupItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectToggleGroupRootContext(), disabled = computed(() => rootContext.disabled?.value || props.disabled), pressed = computed(() => isValueEqualOrExist(rootContext.modelValue.value, props.value)), { forwardRef } = useForwardExpose();
		return (_ctx, _cache) => (openBlock(), createBlock(resolveDynamicComponent(unref(rootContext).rovingFocus.value ? unref(RovingFocusItem_default) : unref(Primitive)), mergeProps({ "as-child": "" }, unref(rootContext).rovingFocus.value ? {
			focusable: !disabled.value,
			active: pressed.value
		} : {}), {
			default: withCtx(() => [createVNode(unref(Toggle_default), mergeProps(props, {
				ref: unref(forwardRef),
				disabled: disabled.value,
				"model-value": pressed.value,
				"onUpdate:modelValue": _cache[0] ||= ($event) => unref(rootContext).changeModelValue(_ctx.value)
			}), {
				default: withCtx((slotProps) => [renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps(slotProps)))]),
				_: 3
			}, 16, ["disabled", "model-value"])]),
			_: 3
		}, 16));
	}
}), [injectTooltipProviderContext, provideTooltipProviderContext] = createContext$1("TooltipProvider"), TooltipProvider_default = defineComponent({
	inheritAttrs: !1,
	__name: "TooltipProvider",
	props: {
		delayDuration: {
			type: Number,
			required: !1,
			default: 700
		},
		skipDelayDuration: {
			type: Number,
			required: !1,
			default: 300
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		content: {
			type: Object,
			required: !1
		}
	},
	setup(__props) {
		let { delayDuration, skipDelayDuration, disableHoverableContent, disableClosingTrigger, ignoreNonKeyboardFocus, disabled, content } = toRefs(__props);
		useForwardExpose();
		let isOpenDelayed = ref(!0), isPointerInTransitRef = ref(!1), { start: startTimer, stop: clearTimer } = useTimeoutFn(() => {
			isOpenDelayed.value = !0;
		}, skipDelayDuration, { immediate: !1 });
		return provideTooltipProviderContext({
			isOpenDelayed,
			delayDuration,
			onOpen() {
				clearTimer(), isOpenDelayed.value = !1;
			},
			onClose() {
				startTimer();
			},
			isPointerInTransitRef,
			disableHoverableContent,
			disableClosingTrigger,
			disabled,
			ignoreNonKeyboardFocus,
			content
		}), (_ctx, _cache) => renderSlot(_ctx.$slots, "default");
	}
}), TOOLTIP_OPEN = "tooltip.open", [injectTooltipRootContext, provideTooltipRootContext] = createContext$1("TooltipRoot"), TooltipRoot_default = defineComponent({
	__name: "TooltipRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		delayDuration: {
			type: Number,
			required: !1,
			default: void 0
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emit = __emit;
		useForwardExpose();
		let providerContext = injectTooltipProviderContext(), disableHoverableContent = computed(() => props.disableHoverableContent ?? providerContext.disableHoverableContent.value), disableClosingTrigger = computed(() => props.disableClosingTrigger ?? providerContext.disableClosingTrigger.value), disableTooltip = computed(() => props.disabled ?? providerContext.disabled.value), delayDuration = computed(() => props.delayDuration ?? providerContext.delayDuration.value), ignoreNonKeyboardFocus = computed(() => props.ignoreNonKeyboardFocus ?? providerContext.ignoreNonKeyboardFocus.value), open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		watch(open, (isOpen) => {
			providerContext.onClose && (isOpen ? (providerContext.onOpen(), document.dispatchEvent(new CustomEvent(TOOLTIP_OPEN))) : providerContext.onClose());
		});
		let wasOpenDelayedRef = ref(!1), trigger = ref(), stateAttribute = computed(() => open.value ? wasOpenDelayedRef.value ? "delayed-open" : "instant-open" : "closed"), { start: startTimer, stop: clearTimer } = useTimeoutFn(() => {
			wasOpenDelayedRef.value = !0, open.value = !0;
		}, delayDuration, { immediate: !1 });
		function handleOpen() {
			clearTimer(), wasOpenDelayedRef.value = !1, open.value = !0;
		}
		function handleClose() {
			clearTimer(), open.value = !1;
		}
		function handleDelayedOpen() {
			startTimer();
		}
		return provideTooltipRootContext({
			contentId: "",
			open,
			stateAttribute,
			trigger,
			onTriggerChange(el) {
				trigger.value = el;
			},
			onTriggerEnter() {
				providerContext.isOpenDelayed.value ? handleDelayedOpen() : handleOpen();
			},
			onTriggerLeave() {
				disableHoverableContent.value ? handleClose() : clearTimer();
			},
			onOpen: handleOpen,
			onClose: handleClose,
			disableHoverableContent,
			disableClosingTrigger,
			disabled: disableTooltip,
			ignoreNonKeyboardFocus
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(PopperRoot_default), null, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default", { open: unref(open) })]),
			_: 3
		}));
	}
}), TooltipContentImpl_default = defineComponent({
	__name: "TooltipContentImpl",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectTooltipRootContext(), providerContext = injectTooltipProviderContext(), { forwardRef, currentElement } = useForwardExpose(), ariaLabel = computed(() => props.ariaLabel || currentElement.value?.textContent), popperContentProps = computed(() => {
			let { ariaLabel: _, ...restProps } = props;
			return defu(restProps, providerContext.content.value ?? {}, {
				side: "top",
				sideOffset: 0,
				align: "center",
				avoidCollisions: !0,
				collisionBoundary: [],
				collisionPadding: 0,
				arrowPadding: 0,
				sticky: "partial",
				hideWhenDetached: !1
			});
		});
		return onMounted(() => {
			useEventListener(window, "scroll", (event) => {
				event.target?.contains(rootContext.trigger.value) && rootContext.onClose();
			}, { capture: !0 }), useEventListener(window, TOOLTIP_OPEN, rootContext.onClose);
		}), (_ctx, _cache) => (openBlock(), createBlock(unref(DismissableLayer_default), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: _cache[0] ||= ($event) => emits("escapeKeyDown", $event),
			onPointerDownOutside: _cache[1] ||= (event) => {
				unref(rootContext).disableClosingTrigger.value && unref(rootContext).trigger.value?.contains(event.target) && event.preventDefault(), emits("pointerDownOutside", event);
			},
			onFocusOutside: _cache[2] ||= withModifiers(() => {}, ["prevent"]),
			onDismiss: _cache[3] ||= ($event) => unref(rootContext).onClose()
		}, {
			default: withCtx(() => [createVNode(unref(PopperContent_default), mergeProps({
				ref: unref(forwardRef),
				"data-state": unref(rootContext).stateAttribute.value
			}, {
				..._ctx.$attrs,
				...popperContentProps.value
			}, { style: {
				"--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
				"--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
				"--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
			} }), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default"), createVNode(unref(VisuallyHidden_default), {
					id: unref(rootContext).contentId,
					role: "tooltip"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(ariaLabel.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
}), TooltipContentHoverable_default = defineComponent({
	__name: "TooltipContentHoverable",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	setup(__props) {
		let forwardedProps = useForwardProps(__props), { forwardRef, currentElement } = useForwardExpose(), { trigger, onClose } = injectTooltipRootContext(), providerContext = injectTooltipProviderContext(), { isPointerInTransit, onPointerExit } = useGraceArea(trigger, currentElement);
		return providerContext.isPointerInTransitRef = isPointerInTransit, onPointerExit(() => {
			onClose();
		}), (_ctx, _cache) => (openBlock(), createBlock(TooltipContentImpl_default, mergeProps({ ref: unref(forwardRef) }, unref(forwardedProps)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), TooltipContent_default = defineComponent({
	__name: "TooltipContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, rootContext = injectTooltipRootContext(), forwarded = useForwardPropsEmits(props, emits), { forwardRef } = useForwardExpose();
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(rootContext).open.value }, {
			default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(unref(rootContext).disableHoverableContent.value ? TooltipContentImpl_default : TooltipContentHoverable_default), mergeProps({ ref: unref(forwardRef) }, unref(forwarded)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), TooltipPortal_default = defineComponent({
	__name: "TooltipPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => (openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
			default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
			_: 3
		}, 16));
	}
}), TooltipTrigger_default = defineComponent({
	__name: "TooltipTrigger",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(__props) {
		let props = __props, rootContext = injectTooltipRootContext(), providerContext = injectTooltipProviderContext();
		rootContext.contentId ||= useId(void 0, "reka-tooltip-content");
		let { forwardRef, currentElement: triggerElement } = useForwardExpose(), isPointerDown = ref(!1), hasPointerMoveOpened = ref(!1), tooltipListeners = computed(() => rootContext.disabled.value ? {} : {
			click: handleClick,
			focus: handleFocus,
			pointermove: handlePointerMove,
			pointerleave: handlePointerLeave,
			pointerdown: handlePointerDown,
			blur: handleBlur
		});
		onMounted(() => {
			rootContext.onTriggerChange(triggerElement.value);
		});
		function handlePointerUp() {
			setTimeout(() => {
				isPointerDown.value = !1;
			}, 1);
		}
		function handlePointerDown() {
			rootContext.open && !rootContext.disableClosingTrigger.value && rootContext.onClose(), isPointerDown.value = !0, document.addEventListener("pointerup", handlePointerUp, { once: !0 });
		}
		function handlePointerMove(event) {
			event.pointerType !== "touch" && !hasPointerMoveOpened.value && !providerContext.isPointerInTransitRef.value && (rootContext.onTriggerEnter(), hasPointerMoveOpened.value = !0);
		}
		function handlePointerLeave() {
			rootContext.onTriggerLeave(), hasPointerMoveOpened.value = !1;
		}
		function handleFocus(event) {
			isPointerDown.value || rootContext.ignoreNonKeyboardFocus.value && !event.target.matches?.(":focus-visible") || rootContext.onOpen();
		}
		function handleBlur() {
			rootContext.onClose();
		}
		function handleClick() {
			rootContext.disableClosingTrigger.value || rootContext.onClose();
		}
		return (_ctx, _cache) => (openBlock(), createBlock(unref(PopperAnchor_default), {
			"as-child": "",
			reference: _ctx.reference
		}, {
			default: withCtx(() => [createVNode(unref(Primitive), mergeProps({
				ref: unref(forwardRef),
				"aria-describedby": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
				"data-state": unref(rootContext).stateAttribute.value,
				as: _ctx.as,
				"as-child": props.asChild,
				"data-grace-area-trigger": ""
			}, toHandlers(tooltipListeners.value)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"aria-describedby",
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
}), layoutVaribles = ref(new Map()), vLayoutVar = { mounted(el, binding) {
	let size = useElementSize(el, void 0, { box: "border-box" });
	for (let [key, name] of Object.entries(binding.value)) {
		let variable = useLayoutVar(name);
		watch(size[key], () => variable.value = `${size[key].value}px`, { immediate: !0 });
	}
} };
function useLayoutVar(name) {
	return computed({
		get: () => layoutVaribles.value.get(name) ?? "0px",
		set: (value) => {
			layoutVaribles.value.set(name, value), document.documentElement.style.setProperty(name, value);
		}
	});
}
//#endregion
//#region src/options_ui/components/OptionsUIFooter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$21 = {
	class: "bg-ao3",
	flex: "~ col gap2",
	"px-4": "",
	"py-12": "",
	text: "primary-fg sm"
}, OptionsUIFooter_default = defineComponent({
	__name: "OptionsUIFooter",
	setup(__props) {
		return (_ctx, _cache) => withDirectives((openBlock(), createElementBlock("footer", _hoisted_1$21, [..._cache[0] ||= [createBaseVNode("p", null, " Please note that AO3 Enhancements does not currently sync data and options between browsers. This means that you have to configure all devices that you install it on. ", -1), createBaseVNode("p", null, [
			createTextVNode(" If you find a bug or have a feature request please file an issue at the "),
			createBaseVNode("a", {
				class: "link",
				href: "https://github.com/jsmnbom/ao3-enhancements",
				target: "_blank"
			}, "github repository"),
			createTextVNode(". Or if you don't have a github account you can message me on twitter: "),
			createBaseVNode("a", {
				class: "link",
				href: "https://twitter.com/jsmnbom",
				target: "_blank"
			}, "@jsmnbom")
		], -1)]])), [[unref(vLayoutVar), { height: "--footer-height" }]]);
	}
}), SPLIT_LOWER_UPPER_RE = /([\p{Ll}\d])(\p{Lu})/gu, SPLIT_UPPER_UPPER_RE = /(\p{Lu})([\p{Lu}][\p{Ll}])/gu, SPLIT_SEPARATE_NUMBER_RE = /(\d)\p{Ll}|(\p{L})\d/u, DEFAULT_STRIP_REGEXP = /[^\p{L}\d]+/giu, SPLIT_REPLACE_VALUE = "$1\0$2", DEFAULT_PREFIX_SUFFIX_CHARACTERS = "";
function split(value) {
	let result = value.trim();
	result = result.replace(SPLIT_LOWER_UPPER_RE, SPLIT_REPLACE_VALUE).replace(SPLIT_UPPER_UPPER_RE, SPLIT_REPLACE_VALUE), result = result.replace(DEFAULT_STRIP_REGEXP, "\0");
	let start = 0, end = result.length;
	for (; result.charAt(start) === "\0";) start++;
	if (start === end) return [];
	for (; result.charAt(end - 1) === "\0";) end--;
	return result.slice(start, end).split(/\0/g);
}
function splitSeparateNumbers(value) {
	let words = split(value);
	for (let i = 0; i < words.length; i++) {
		let word = words[i], match = SPLIT_SEPARATE_NUMBER_RE.exec(word);
		if (match) {
			let offset = match.index + (match[1] ?? match[2]).length;
			words.splice(i, 1, word.slice(0, offset), word.slice(offset));
		}
	}
	return words;
}
function noCase(input, options) {
	let [prefix, words, suffix] = splitPrefixSuffix(input, options);
	return prefix + words.map(lowerFactory(options?.locale)).join(options?.delimiter ?? " ") + suffix;
}
function kebabCase(input, options) {
	return noCase(input, {
		delimiter: "-",
		...options
	});
}
function lowerFactory(locale) {
	return locale === !1 ? (input) => input.toLowerCase() : (input) => input.toLocaleLowerCase(locale);
}
function splitPrefixSuffix(input, options = {}) {
	let splitFn = options.split ?? (options.separateNumbers ? splitSeparateNumbers : split), prefixCharacters = options.prefixCharacters ?? DEFAULT_PREFIX_SUFFIX_CHARACTERS, suffixCharacters = options.suffixCharacters ?? DEFAULT_PREFIX_SUFFIX_CHARACTERS, prefixIndex = 0, suffixIndex = input.length;
	for (; prefixIndex < input.length;) {
		let char = input.charAt(prefixIndex);
		if (!prefixCharacters.includes(char)) break;
		prefixIndex++;
	}
	for (; suffixIndex > prefixIndex;) {
		let index = suffixIndex - 1, char = input.charAt(index);
		if (!suffixCharacters.includes(char)) break;
		suffixIndex = index;
	}
	return [
		input.slice(0, prefixIndex),
		splitFn(input.slice(prefixIndex, suffixIndex)),
		input.slice(suffixIndex)
	];
}
//#endregion
//#region src/options_ui/composables/useNav.ts
var nav = ref([]), intersectionMap = ref(new Map());
function useNav() {
	return { nav };
}
function useAddNav(name) {
	let id = ref(kebabCase(name));
	return onMounted(() => {
		let el = (getCurrentInstance()?.vnode).el;
		if (!el) return;
		let item = {
			active: computed(() => {
				for (let item of nav.value) if (intersectionMap.value.get(item.name)) return item.name === name;
				return !1;
			}),
			id: id.value,
			name,
			ref: el
		};
		nav.value.push(item);
		let headerHeightInPx = useLayoutVar("--header-height"), stop;
		watch(headerHeightInPx, () => {
			stop?.(), stop = useIntersectionObserver(el, ([{ isIntersecting }]) => {
				intersectionMap.value.set(name, isIntersecting);
			}, {
				rootMargin: `-${headerHeightInPx.value} 0px 0px 0px`,
				threshold: [
					0,
					.1,
					.9,
					1
				]
			}).stop;
		}, { immediate: !0 }), onUnmounted(() => {
			nav.value = nav.value.filter((item) => item.name !== name), stop?.();
		});
	}), { id };
}
//#endregion
//#region src/options_ui/components/OptionsUIHeader.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$20 = {
	pos: "sticky top-0 z-50",
	flex: "~ col"
}, _hoisted_2$12 = {
	bg: "default",
	text: "primary",
	flex: "~ row items-center",
	px: "2 sm:4",
	"h-13": ""
}, _hoisted_3$8 = {
	class: "nav-shadow bg-ao3",
	pl: "1 md:5"
}, _hoisted_4$6 = { flex: "~ row items-center wrap" }, _hoisted_5$6 = ["href", "data-state"], OptionsUIHeader_vue_vue_type_script_setup_true_lang_default = defineComponent({
	__name: "OptionsUIHeader",
	setup(__props) {
		let { nav } = useNav();
		return (_ctx, _cache) => {
			let _component_Icon = resolveComponent("Icon");
			return withDirectives((openBlock(), createElementBlock("header", _hoisted_1$20, [createBaseVNode("span", _hoisted_2$12, [createVNode(_component_Icon, {
				"i-ao3e-icon": "",
				"h-10": "",
				"w-10": "",
				"pr-2": ""
			}), _cache[0] ||= createBaseVNode("span", {
				text: "lg sm:xl md:2xl",
				lh: "4",
				font: "serif"
			}, " AO3 Enhancements Options ", -1)]), createBaseVNode("nav", _hoisted_3$8, [createBaseVNode("div", _hoisted_4$6, [(openBlock(!0), createElementBlock(Fragment$1, null, renderList(unref(nav), (item) => (openBlock(), createElementBlock("a", {
				key: item.name,
				href: `#${item.id}`,
				"data-state": item.active ? "active" : "inactive",
				class: "input-ring",
				"min-h": "7.5",
				px: "2 md:4",
				flex: "~ row items-center",
				"un-text": "sm primary-fg",
				bg: "transparent op0 state-active:accent state-active:op50 hover:accent hover:op60",
				transition: "colors duration-500 hover:duration-150",
				"z-52": "",
				block: "",
				"cursor-pointer": "",
				"decoration-none": ""
			}, [createBaseVNode("span", null, toDisplayString(item.name), 1)], 8, _hoisted_5$6))), 128))])])])), [[unref(vLayoutVar), { height: "--header-height" }]]);
		};
	}
}), _plugin_vue_export_helper_default = (sfc, props) => {
	let target = sfc.__vccOpts || sfc;
	for (let [key, val] of props) target[key] = val;
	return target;
}, OptionsUIHeader_default = _plugin_vue_export_helper_default(OptionsUIHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-402eae79"]]), _hoisted_1$19 = ["id"], _hoisted_2$11 = {
	flex: "~ row",
	"pb-2": "",
	"pt-3": ""
}, _hoisted_3$7 = { flex: "~ col grow-1" }, _hoisted_4$5 = {
	text: "2xl primary ",
	font: "serif 500"
}, _hoisted_5$5 = {
	text: "",
	font: "light",
	"max-w": "sm:80%"
}, _hoisted_6$4 = {
	text: "4xl op80",
	flex: "~ row items-end",
	"pl-6": ""
}, OptionCategory_default = defineComponent({
	__name: "OptionCategory",
	props: {
		title: {},
		subtitle: {}
	},
	setup(__props) {
		let props = __props, { id } = useAddNav(props.title);
		return (_ctx, _cache) => (openBlock(), createElementBlock("section", {
			id: unref(id),
			card: "",
			"px-2": "",
			"sm:px-8": "",
			style: { "scroll-margin-top": "calc(var(--header-height, 0))" }
		}, [
			createBaseVNode("div", _hoisted_2$11, [createBaseVNode("div", _hoisted_3$7, [createBaseVNode("h1", _hoisted_4$5, toDisplayString(props.title), 1), createBaseVNode("span", _hoisted_5$5, toDisplayString(props.subtitle), 1)]), createBaseVNode("div", _hoisted_6$4, [renderSlot(_ctx.$slots, "icon")])]),
			_cache[0] ||= createBaseVNode("div", { border: "b-1" }, null, -1),
			createBaseVNode("div", null, [renderSlot(_ctx.$slots, "default")])
		], 8, _hoisted_1$19));
	}
});
//#endregion
//#region src/options_ui/composables/createContext.ts
function createContext(contextName) {
	let injectionKey = Symbol(contextName);
	return {
		inject(fallback) {
			let context = inject(injectionKey, fallback);
			if (context) return context;
			if (context === null) return null;
			throw console.error(context), Error(`Injection \`${injectionKey.toString()}\` not found!`);
		},
		provide(contextValue) {
			return provide(injectionKey, contextValue), contextValue;
		}
	};
}
//#endregion
//#region src/options_ui/composables/context.ts
var OptionLabelId = createContext("OptionLabelId"), OptionRowHideTagsContext = createContext("OptionRowHideTags"), OptionRowHideAuthorsContext = createContext("OptionRowHideAuthors"), _hoisted_1$18 = {
	flex: "~ col justify-center",
	"pb-2": "",
	"pt-2": ""
}, _hoisted_2$10 = ["for"], _hoisted_3$6 = {
	flex: "~ col",
	"mr-4": ""
}, _hoisted_4$4 = {
	font: "leading-none 400",
	text: "base"
}, _hoisted_5$4 = { text: "sm muted-fg" }, _hoisted_6$3 = {
	flex: "~ col justify-center items-center",
	"h-full": "",
	"w-full": ""
}, OptionRow_default = defineComponent({
	__name: "OptionRow",
	props: {
		title: {},
		subtitle: {}
	},
	setup(__props) {
		let props = __props, id = useId();
		return OptionLabelId.provide(id), (_ctx, _cache) => (openBlock(), createElementBlock("div", _hoisted_1$18, [createBaseVNode("label", {
			"min-h": "10",
			for: unref(id),
			grid: "~ cols-[1fr_min-content] items-center"
		}, [createBaseVNode("div", _hoisted_3$6, [createBaseVNode("span", _hoisted_4$4, toDisplayString(props.title), 1), createBaseVNode("span", _hoisted_5$4, toDisplayString(props.subtitle), 1)]), createBaseVNode("div", _hoisted_6$3, [renderSlot(_ctx.$slots, "default", { id: unref(id) })])], 8, _hoisted_2$10), renderSlot(_ctx.$slots, "extra", { id: unref(id) })]));
	}
}), RadioBox_default = defineComponent({
	__name: "RadioBox",
	props: mergeModels({
		defaultValue: {},
		disabled: { type: Boolean },
		orientation: {},
		dir: {},
		loop: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		let forwarded = useForwardProps(__props), modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			let _component_RekaRadioGroupRoot = RadioGroupRoot_default;
			return openBlock(), createBlock(_component_RekaRadioGroupRoot, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, {
				"model-value": modelValue.value,
				"onUpdate:modelValue": _cache[0] ||= ($event) => modelValue.value = $event
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["model-value"]);
		};
	}
}), Tooltip_default = defineComponent({
	__name: "Tooltip",
	props: {
		content: {},
		width: {},
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		delayDuration: {},
		disableHoverableContent: { type: Boolean },
		disableClosingTrigger: { type: Boolean },
		disabled: { type: Boolean },
		ignoreNonKeyboardFocus: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, forwarded = useForwardPropsEmits(props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaTooltipTrigger = TooltipTrigger_default, _component_RekaTooltipContent = TooltipContent_default, _component_RekaTooltipPortal = TooltipPortal_default, _component_RekaTooltipRoot = TooltipRoot_default;
			return openBlock(), createBlock(_component_RekaTooltipRoot, mergeProps(unref(forwarded), { "disable-closing-trigger": "" }), {
				default: withCtx(() => [createVNode(_component_RekaTooltipTrigger, { "as-child": "" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}), createVNode(_component_RekaTooltipPortal, null, {
					default: withCtx(() => [createVNode(_component_RekaTooltipContent, mergeProps(_ctx.$attrs, {
						"side-offset": 4,
						class: "animate-tooltip popover",
						text: "sm",
						border: "1",
						"z-100": "",
						"rounded-sm": "",
						"px-2": "",
						"py-1": "",
						"shadow-md": "",
						style: { maxWidth: `${(props.width ?? 60) / 4}rem` }
					}), {
						default: withCtx(() => [createBaseVNode("div", null, [renderSlot(_ctx.$slots, "content", {}, () => [createBaseVNode("span", null, toDisplayString(props.content), 1)])])]),
						_: 3
					}, 16, ["style"])]),
					_: 3
				})]),
				_: 3
			}, 16);
		};
	}
}), RadioBoxItem_default = defineComponent({
	inheritAttrs: !1,
	__name: "RadioBoxItem",
	props: {
		value: {},
		label: {},
		id: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	setup(__props) {
		let forwarded = useForwardProps(__props);
		return (_ctx, _cache) => {
			let _component_RekaRadioGroupItem = RadioGroupItem_default, _component_Tooltip = Tooltip_default;
			return openBlock(), createBlock(_component_Tooltip, null, {
				content: withCtx(() => [createBaseVNode("span", null, toDisplayString(__props.label), 1)]),
				default: withCtx(() => [createVNode(_component_RekaRadioGroupItem, mergeProps({
					...unref(forwarded),
					..._ctx.$attrs
				}, {
					value: __props.value,
					class: "group border-1 p-[1px] input-ring aria-[checked=true]:p-[0] aria-[checked=true]:border-2! aria-[checked=true]:border-primary!",
					bg: "default",
					color: "primary",
					flex: "~ items-center justify-center",
					"cursor-pointer": "",
					"rounded-md": "",
					"shadow-sm": ""
				}), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16, ["value"])]),
				_: 3
			});
		};
	}
}), logger = createLogger("useOptions"), loading = !0, saving = !1, ready = ref(!1), scope = effectScope(!0), allOptions = reactive(options.defaults), changedOptions = new Set(), save = debounce(200, () => {
	if (loading) return !1;
	let toSet = Array.from(changedOptions).map((key) => [key, deepToRaw(allOptions[key])]);
	logger.log("Saving:", Object.fromEntries(toSet)), changedOptions.clear(), saving = !0, options.set(Object.fromEntries(toSet)).then(() => {
		toast("Options saved", { type: "success" }), setTimeout(() => saving = !1, 100);
	});
});
function update(id) {
	if (loading) return !1;
	logger.log("Update:", id), changedOptions.add(id), save();
}
function assign(id, value) {
	if (isReactive(allOptions[id])) {
		if (value == null) return;
		Object.assign(allOptions[id], value);
	} else allOptions[id] = value;
}
function useOption(id) {
	let val = allOptions[id];
	return isReactive(val) ? toRefs(val) : toRef(allOptions, id);
}
function useOptionsReady() {
	return ready;
}
function externalListener(change) {
	if (!(saving || loading)) {
		loading = !0, logger.info("[external] change:", change);
		for (let [id, value] of objectEntries(change)) assign(id, value);
		setTimeout(() => loading = !1, 100);
	}
}
function load() {
	loading = !0, logger.log("Loading..."), options.get().then((opts) => {
		scope.run(() => {
			for (let [id, value] of objectEntries(opts)) assign(id, value), watch(() => allOptions[id], () => update(id), { deep: !0 });
			logger.log("[external] Attaching listener"), options.addListener(externalListener), onScopeDispose(() => options.removeListener(externalListener)), ready.value = !0, logger.log("Ready!"), nextTick(() => loading = !1);
		});
	});
}
load();
//#endregion
//#region src/options_ui/components/options/OptionTheme.vue
var OptionTheme_default = defineComponent({
	__name: "OptionTheme",
	setup(__props) {
		let { chosen } = useOption("theme"), id = OptionLabelId.inject(), [DefineBox, Box] = createReusableTemplate();
		return (_ctx, _cache) => {
			let _component_RadioBoxItem = RadioBoxItem_default, _component_Icon = resolveComponent("Icon"), _component_RadioBox = RadioBox_default;
			return openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(DefineBox), null, {
				default: withCtx(({ $slots, value, label }) => [createVNode(_component_RadioBoxItem, {
					value,
					label,
					w: "16 sm:12",
					h: "10 sm:12",
					text: "xs"
				}, {
					default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent($slots.default)))]),
					_: 2
				}, 1032, ["value", "label"])]),
				_: 1
			}), createVNode(_component_RadioBox, {
				id: unref(id),
				modelValue: unref(chosen),
				"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(chosen) ? chosen.value = $event : null,
				flex: "~ col items-center gap-2 sm:row!"
			}, {
				default: withCtx(() => [
					createVNode(unref(Box), {
						value: "inherit",
						label: "Use theme from AO3"
					}, {
						default: withCtx(() => [createVNode(_component_Icon, {
							"i-ao3e-ao3": "",
							text: "2xl",
							label: "AO3"
						})]),
						_: 1
					}),
					createVNode(unref(Box), {
						value: "light",
						label: "Always use light theme"
					}, {
						default: withCtx(() => [..._cache[1] ||= [createBaseVNode("span", null, "Light", -1)]]),
						_: 1
					}),
					createVNode(unref(Box), {
						value: "dark",
						label: "Always use dark theme"
					}, {
						default: withCtx(() => [..._cache[2] ||= [createBaseVNode("span", null, "Dark", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["id", "modelValue"])], 64);
		};
	}
}), _sfc_main$6 = {}, _hoisted_1$17 = { border: "b-1 op5! primary" };
function _sfc_render$6(_ctx, _cache) {
	return openBlock(), createElementBlock("div", _hoisted_1$17);
}
var OptionDivider_default = _plugin_vue_export_helper_default(_sfc_main$6, [["render", _sfc_render$6]]), Slider_default = defineComponent({
	__name: "Slider",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		orientation: {},
		dir: {},
		inverted: { type: Boolean },
		min: {},
		max: {},
		step: {},
		minStepsBetweenThumbs: {},
		thumbAlignment: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "valueCommit"],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaSliderRange = SliderRange_default, _component_RekaSliderTrack = SliderTrack_default, _component_RekaSliderThumb = SliderThumb_default, _component_RekaSliderRoot = SliderRoot_default;
			return openBlock(), createBlock(_component_RekaSliderRoot, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, {
				flex: "~ items-center",
				relative: "",
				"w-full": "",
				"touch-none": "",
				"select-none": ""
			}), {
				default: withCtx(() => [createVNode(_component_RekaSliderTrack, {
					bg: "input",
					relative: "",
					"h-2": "",
					"w-full": "",
					grow: "",
					"overflow-hidden": "",
					"rounded-full": ""
				}, {
					default: withCtx(() => [createVNode(_component_RekaSliderRange, {
						bg: "primary",
						absolute: "",
						"h-full": ""
					})]),
					_: 1
				}), createVNode(_component_RekaSliderThumb, {
					class: "input-ring",
					"as-child": "",
					border: "2 primary",
					bg: "default",
					block: "",
					"h-5": "",
					"w-5": "",
					"rounded-full": "",
					"shadow-md": ""
				}, {
					default: withCtx(() => [..._cache[0] ||= [createBaseVNode("div", { tabindex: "-1" }, null, -1)]]),
					_: 1
				})]),
				_: 1
			}, 16);
		};
	}
}), _hoisted_1$16 = {
	relative: "",
	border: "1 input",
	"rounded-md": ""
}, _hoisted_2$9 = ["type"], Input_default = defineComponent({
	inheritAttrs: !1,
	__name: "Input",
	props: mergeModels({ type: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		let props = __props, modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => (openBlock(), createElementBlock("div", _hoisted_1$16, [withDirectives(createBaseVNode("input", mergeProps(_ctx.$attrs, {
			"onUpdate:modelValue": _cache[0] ||= ($event) => modelValue.value = $event,
			type: props.type,
			class: "default input-ring",
			"rounded-md": ""
		}), null, 16, _hoisted_2$9), [[vModelDynamic, modelValue.value]]), renderSlot(_ctx.$slots, "default")]));
	}
}), _hoisted_1$15 = {
	relative: "",
	"text-sm": ""
}, _hoisted_2$8 = { "h-1lh": "" }, _hoisted_3$5 = {
	text: "0.6rem",
	op50: ""
}, NumberInput_default = defineComponent({
	inheritAttrs: !1,
	__name: "NumberInput",
	props: mergeModels({ unit: {} }, {
		modelValue: { default: 0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		let modelValue = useModel(__props, "modelValue"), unitRef = ref(null), { width: unitWidth } = useElementSize(unitRef, void 0, { box: "border-box" });
		return (_ctx, _cache) => {
			let _component_Input = Input_default;
			return openBlock(), createElementBlock("div", _hoisted_1$15, [createVNode(_component_Input, mergeProps(_ctx.$attrs, {
				modelValue: modelValue.value,
				"onUpdate:modelValue": _cache[0] ||= ($event) => modelValue.value = $event,
				type: "number",
				style: {
					"--unit-width": `${unref(unitWidth)}px`,
					"--model-width": `${String(modelValue.value).length}ch`
				},
				"box-content": "",
				"h-8": "",
				"pl-2": "",
				"text-right": "",
				pr: "[var(--unit-width)]",
				w: "[var(--model-width)]"
			}), {
				default: withCtx(() => [__props.unit ? (openBlock(), createElementBlock("div", {
					key: 0,
					ref_key: "unitRef",
					ref: unitRef,
					pos: "absolute inset-y-0 inset-r-0",
					flex: "inline items-center",
					"pointer-events-none": "",
					"pr-2": ""
				}, [createBaseVNode("div", _hoisted_2$8, [createBaseVNode("span", _hoisted_3$5, toDisplayString(__props.unit), 1)])], 512)) : createCommentVNode("", !0)]),
				_: 1
			}, 16, ["modelValue", "style"])]);
		};
	}
}), OptionRowNumberSlider_default = defineComponent({
	__name: "OptionRowNumberSlider",
	props: {
		title: {},
		subtitle: {},
		optionEnabledId: {},
		optionId: {},
		unit: {},
		min: { default: () => -Infinity },
		max: { default: () => Infinity },
		sliderMin: {},
		sliderMax: {},
		sliderStep: { default: 1 }
	},
	setup(__props) {
		let optionEnabledValue = __props.optionEnabledId ? useOption(__props.optionEnabledId) : void 0, optionValue = useOption(__props.optionId), inputValue = ref(optionValue.value);
		watch(optionValue, () => inputValue.value = optionValue.value);
		let update = debounce(100, () => {
			optionValue.value = Math.min(Math.max(inputValue.value, __props.min), __props.max);
		}), sliderValue = computed({
			get: () => [Number(inputValue.value) || __props.min],
			set: (v) => {
				inputValue.value = v[0], update();
			}
		});
		return watch(optionValue, () => {
			optionEnabledValue && (optionEnabledValue.value = optionValue.value > 0);
		}), (_ctx, _cache) => {
			let _component_NumberInput = NumberInput_default, _component_Slider = Slider_default, _component_OptionRow = OptionRow_default;
			return openBlock(), createBlock(_component_OptionRow, {
				title: __props.title,
				subtitle: __props.subtitle
			}, {
				default: withCtx(({ id }) => [createVNode(_component_NumberInput, mergeProps(_ctx.$attrs, {
					id,
					modelValue: unref(inputValue),
					"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(inputValue) ? inputValue.value = $event : null,
					unit: __props.unit,
					onBlur: unref(update),
					onKeydown: unref(update)
				}), null, 16, [
					"id",
					"modelValue",
					"unit",
					"onBlur",
					"onKeydown"
				])]),
				extra: withCtx(() => [createVNode(_component_Slider, {
					"model-value": unref(sliderValue),
					"aria-hidden": "true",
					min: __props.sliderMin ?? __props.min,
					max: __props.sliderMax ?? __props.max,
					step: __props.sliderStep,
					"pb-1": "",
					"pt-3": "",
					"onUpdate:modelValue": _cache[1] ||= (v) => sliderValue.value = v
				}, null, 8, [
					"model-value",
					"min",
					"max",
					"step"
				])]),
				_: 1
			}, 8, ["title", "subtitle"]);
		};
	}
}), _sfc_main$5 = {};
function _sfc_render$5(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionRowNumberSlider = OptionRowNumberSlider_default, _component_OptionDivider = OptionDivider_default, _component_OptionTheme = OptionTheme_default, _component_OptionRow = OptionRow_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "About me",
		subtitle: "Personal preferences"
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-information": "" })]),
		default: withCtx(() => [
			createVNode(_component_OptionRowNumberSlider, {
				title: "Reading speed",
				subtitle: "In words per minute. Used to calculate reading times",
				"option-id": "wordsPerMinute",
				unit: "\xA0WPM",
				min: 0,
				"slider-min": 50,
				"slider-max": 1e3
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Preferred theme",
				subtitle: "Used for AO3 Enhancement pages only; AO3 option is based on your current site skin"
			}, {
				default: withCtx(() => [createVNode(_component_OptionTheme)]),
				_: 1
			})
		]),
		_: 1
	});
}
var AboutMe_default = _plugin_vue_export_helper_default(_sfc_main$5, [["render", _sfc_render$5]]), Switch_default = defineComponent({
	__name: "Switch",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		id: {},
		value: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaSwitchThumb = SwitchThumb_default, _component_RekaSwitchRoot = SwitchRoot_default;
			return openBlock(), createBlock(_component_RekaSwitchRoot, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, {
				class: "input-ring",
				bg: "state-checked:primary state-open:primary state-closed:input state-unchecked:input",
				border: "2 transparent",
				rounded: "full",
				cursor: "pointer disabled:not-allowed",
				op: "disabled:50",
				"h-6": "",
				"w-11": "",
				"inline-flex": "",
				"items-center": "",
				"shadow-sm": "",
				"transition-colors": ""
			}), {
				default: withCtx(() => [createVNode(_component_RekaSwitchThumb, {
					bg: "default",
					"translate-x": "state-checked:5 state-unchecked:0",
					"pointer-events-none": "",
					block: "",
					"h-5": "",
					"w-5": "",
					"rounded-full": "",
					"shadow-lg": "",
					"ring-0": "",
					"transition-transform": ""
				})]),
				_: 1
			}, 16);
		};
	}
}), OptionSwitch_default = defineComponent({
	__name: "OptionSwitch",
	props: { optionId: {} },
	setup(__props) {
		let optionValue = useOption(__props.optionId), id = OptionLabelId.inject();
		return (_ctx, _cache) => {
			let _component_Switch = Switch_default;
			return openBlock(), createBlock(_component_Switch, {
				id: unref(id),
				modelValue: unref(optionValue),
				"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(optionValue) ? optionValue.value = $event : null
			}, null, 8, ["id", "modelValue"]);
		};
	}
}), DropdownMenu_default = defineComponent({
	__name: "DropdownMenu",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		dir: {},
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaDropdownMenuRoot = DropdownMenuRoot_default;
			return openBlock(), createBlock(_component_RekaDropdownMenuRoot, normalizeProps(guardReactiveProps({
				...unref(forwarded),
				..._ctx.$attrs
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}), DropdownMenuContent_default = defineComponent({
	__name: "DropdownMenuContent",
	props: {
		forceMount: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaDropdownMenuContent = DropdownMenuContent_default$1, _component_RekaDropdownMenuPortal = DropdownMenuPortal_default;
			return openBlock(), createBlock(_component_RekaDropdownMenuPortal, null, {
				default: withCtx(() => [createVNode(_component_RekaDropdownMenuContent, mergeProps({
					...unref(forwarded),
					..._ctx.$attrs
				}, {
					class: "animate-popover popover",
					border: "1",
					"z-99": "",
					"min-w-32": "",
					"rounded-md": "",
					"shadow-lg": ""
				}), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16)]),
				_: 3
			});
		};
	}
}), DropdownMenuItem_default = defineComponent({
	__name: "DropdownMenuItem",
	props: {
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaDropdownMenuItem = DropdownMenuItem_default$1;
			return openBlock(), createBlock(_component_RekaDropdownMenuItem, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, {
				class: "input-ring",
				cursor: "pointer data-[disabled]:default data-[disabled]:pointer-events-none",
				op: "data-[disabled]:50",
				relative: "",
				"select-none": "",
				"rounded-sm": "",
				"text-sm": "",
				"transition-colors": "",
				"focus:bg-muted": ""
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}), DropdownMenuTrigger_default = defineComponent({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		let forwarded = useForwardProps(__props);
		return (_ctx, _cache) => {
			let _component_RekaDropdownMenuTrigger = DropdownMenuTrigger_default$1;
			return openBlock(), createBlock(_component_RekaDropdownMenuTrigger, mergeProps({
				...unref(forwarded),
				..._ctx.$attrs
			}, {
				"as-child": "",
				"outline-none": ""
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}), Button_default = defineComponent({
	__name: "Button",
	props: {
		variant: { default: "default" },
		size: { default: "default" },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(__props) {
		let props = __props, variants = {
			default: "bg-primary text-primary-fg hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-fg hover:bg-destructive/90",
			outline: "border-1 border-input bg-default text-default-fg hover:bg-input",
			secondary: "bg-secondary text-secondary-fg hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-fg",
			link: "text-primary underline-offset-4 hover:underline"
		}, sizes = {
			default: "h-10 px-4 py-2",
			sm: "h-9 px-3",
			lg: "h-11 px-8",
			icon: "h-10 w-10"
		};
		return (_ctx, _cache) => {
			let _component_RekaPrimitive = Primitive;
			return openBlock(), createBlock(_component_RekaPrimitive, {
				as: __props.as,
				"as-child": __props.asChild,
				class: normalizeClass([[variants[props.variant], props.variant === "link" ? [] : sizes[props.size]], "btn"]),
				"ws-nowrap": "",
				"text-sm": ""
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"as",
				"as-child",
				"class"
			]);
		};
	}
}), _hoisted_1$14 = { flex: "~ row items-center gap-3" }, _hoisted_2$7 = {
	"text-sm": "",
	"font-medium": "",
	"leading-none": ""
}, _hoisted_3$4 = {
	"line-clamp-2": "",
	"text-sm": "",
	"text-muted-fg": "",
	"leading-snug": ""
}, OptionRowImportExport_default = defineComponent({
	__name: "OptionRowImportExport",
	setup(__props) {
		let EXPORT_VARIANTS = [
			{
				fileSuffix: "",
				keyPrefix: "",
				title: "Export all",
				subtitle: "Recommended for backup"
			},
			{
				fileSuffix: "_options",
				keyPrefix: "option.",
				title: "Export options only",
				subtitle: "Recommended for sharing with others"
			},
			{
				fileSuffix: "_cache",
				keyPrefix: "cache.",
				title: "Export cache only",
				subtitle: "Not generally useful/recommended"
			}
		], { open: startImport, onChange: onImportFilesChanged } = useFileDialog({
			accept: "application/json",
			multiple: !1
		}), sizeUsed = ref("");
		onMounted(async () => {
			sizeUsed.value = (new TextEncoder().encode(Object.entries(await browser.storage.local.get()).map(([key, value]) => key + JSON.stringify(value)).join("")).length / 1024).toFixed(2);
		}), onImportFilesChanged((files) => {
			if (!files || files.length === 0) {
				toast("No file selected", { type: "error" });
				return;
			}
			let file = files[0], reader = new FileReader();
			reader.onload = (e) => {
				let text = e.target.result, obj = JSON.parse(text);
				browser.storage.local.set(obj).then(async () => {
					await api.runMigrations.sendToBackground();
				}).catch((e) => {
					toast("Failed to import data; see console for details", { type: "error" }), console.error(e);
				});
			}, reader.readAsText(file);
		});
		async function startExport({ keyPrefix, fileSuffix }) {
			let items = await browser.storage.local.get();
			keyPrefix && (items = objectMap(items, (k, v) => k.startsWith(keyPrefix) ? [k, v] : void 0));
			let now = new Date(), name = `AO3-Enhancements${fileSuffix}_${`${now.toISOString().slice(0, 10)}_${now.toISOString().slice(11, 19).replace(/:/g, "-")}`}.json`;
			saveAs(new Blob([JSON.stringify(items, null, 2)], { type: "application/json" }), name);
		}
		return (_ctx, _cache) => {
			let _component_Button = Button_default, _component_DropdownMenuTrigger = DropdownMenuTrigger_default, _component_DropdownMenuItem = DropdownMenuItem_default, _component_DropdownMenuContent = DropdownMenuContent_default, _component_DropdownMenu = DropdownMenu_default, _component_OptionRow = OptionRow_default;
			return openBlock(), createBlock(_component_OptionRow, {
				title: "Data import/export",
				subtitle: `Approximately ${unref(sizeUsed)}kB bytes used`
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$14, [createVNode(_component_Button, {
					variant: "outline",
					onClick: withModifiers(unref(startImport), ["prevent"])
				}, {
					default: withCtx(() => [..._cache[0] ||= [createTextVNode(" Import ", -1)]]),
					_: 1
				}, 8, ["onClick"]), createVNode(_component_DropdownMenu, { modal: !1 }, {
					default: withCtx(() => [createVNode(_component_DropdownMenuTrigger, null, {
						default: withCtx(() => [createVNode(_component_Button, { variant: "outline" }, {
							default: withCtx(() => [..._cache[1] ||= [createTextVNode(" Export ", -1)]]),
							_: 1
						})]),
						_: 1
					}), createVNode(_component_DropdownMenuContent, null, {
						default: withCtx(() => [(openBlock(), createElementBlock(Fragment$1, null, renderList(EXPORT_VARIANTS, (variant) => createVNode(_component_DropdownMenuItem, {
							key: variant.keyPrefix,
							flex: "~ col items-start gap-1",
							"px-4": "",
							"py-3": "",
							onClick: () => startExport(variant)
						}, {
							default: withCtx(() => [createBaseVNode("span", _hoisted_2$7, toDisplayString(variant.title), 1), createBaseVNode("span", _hoisted_3$4, toDisplayString(variant.subtitle), 1)]),
							_: 2
						}, 1032, ["onClick"])), 64))]),
						_: 1
					})]),
					_: 1
				})])]),
				_: 1
			}, 8, ["subtitle"]);
		};
	}
}), _sfc_main$4 = {};
function _sfc_render$4(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionRowImportExport = OptionRowImportExport_default, _component_OptionSwitch = OptionSwitch_default, _component_OptionRow = OptionRow_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "Advanced",
		subtitle: "Advanced settings most users don't need"
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-alert-decagram-outline": "" })]),
		default: withCtx(() => [createVNode(_component_OptionRowImportExport), createVNode(_component_OptionRow, {
			title: "Debug mode",
			subtitle: "Enable debug mode to see more information in the web developer console"
		}, {
			default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "verbose" })]),
			_: 1
		})]),
		_: 1
	});
}
var Advanced_default = _plugin_vue_export_helper_default(_sfc_main$4, [["render", _sfc_render$4]]), _sfc_main$3 = {};
function _sfc_render$3(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionSwitch = OptionSwitch_default, _component_OptionRow = OptionRow_default, _component_OptionDivider = OptionDivider_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "Blurb statistics",
		subtitle: "Add or improve stats for entire works."
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-chart-bar": "" })]),
		default: withCtx(() => [
			createVNode(_component_OptionRow, {
				title: "Reading time",
				subtitle: "Add estimated reading time to work stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showTotalTime" })]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Finish reading at",
				subtitle: "Add estimated finish time to work stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showTotalFinish" })]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Kudos/hits ratio",
				subtitle: "Add ratio of kudos to hits to work stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showKudosHitsRatio" })]),
				_: 1
			})
		]),
		_: 1
	});
}
var BlurbStats_default = _plugin_vue_export_helper_default(_sfc_main$3, [["render", _sfc_render$3]]), _sfc_main$2 = {};
function _sfc_render$2(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionSwitch = OptionSwitch_default, _component_OptionRow = OptionRow_default, _component_OptionDivider = OptionDivider_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "Chapter statistics",
		subtitle: "Add statistics to each chapter when reading. Shows a block for each chapter if any are enabled."
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-file-chart": "" })]),
		default: withCtx(() => [
			createVNode(_component_OptionRow, {
				title: "Word Count",
				subtitle: "Add word count to chapter stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showChapterWords" })]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Reading time",
				subtitle: "Add estimated reading time to chapter stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showChapterTime" })]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Finish reading at",
				subtitle: "Add estimated finish time to chapter stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showChapterFinish" })]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Updated date",
				subtitle: "Add last updated date to chapter stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showChapterDate" })]),
				_: 1
			})
		]),
		_: 1
	});
}
var ChapterStats_default = _plugin_vue_export_helper_default(_sfc_main$2, [["render", _sfc_render$2]]), _hoisted_1$13 = { px: "4" }, OptionRowCollapsable_default = defineComponent({
	__name: "OptionRowCollapsable",
	props: mergeModels({
		title: {},
		subtitle: {}
	}, {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(__props) {
		let props = __props, open = useModel(__props, "open"), forwarded = useForwardProps(props);
		return (_ctx, _cache) => {
			let _component_Switch = Switch_default, _component_RekaCollapsibleTrigger = CollapsibleTrigger_default, _component_RekaCollapsibleContent = CollapsibleContent_default, _component_OptionRow = OptionRow_default, _component_RekaCollapsibleRoot = CollapsibleRoot_default;
			return openBlock(), createBlock(_component_RekaCollapsibleRoot, { open: open.value }, {
				default: withCtx(() => [createVNode(_component_OptionRow, normalizeProps(guardReactiveProps(unref(forwarded))), {
					default: withCtx(({ id }) => [createVNode(_component_RekaCollapsibleTrigger, { "as-child": "" }, {
						default: withCtx(() => [createVNode(_component_Switch, {
							id,
							modelValue: open.value,
							"onUpdate:modelValue": _cache[0] ||= ($event) => open.value = $event
						}, null, 8, ["id", "modelValue"])]),
						_: 2
					}, 1024)]),
					extra: withCtx(() => [createVNode(_component_RekaCollapsibleContent, {
						mx: "-4",
						"animate-collapsible": "",
						"overflow-y-hidden": ""
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$13, [renderSlot(_ctx.$slots, "default")])]),
						_: 3
					})]),
					_: 3
				}, 16)]),
				_: 3
			}, 8, ["open"]);
		};
	}
}), DialogTrigger_default = DialogTrigger_default$1, Dialog_default = defineComponent({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean },
		detachedTrigger: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		let props = __props, emits = __emit, triggerProps = reactive({}), triggeredBy = ref(null);
		function DialogDetachedTriggerFakeTriggerImpl(props) {
			return Object.assign(triggerProps, props), h$1("button", {
				style: {
					position: "fixed",
					top: "-9999px",
					left: "-9999px"
				},
				onFocus: () => triggeredBy.value?.focus(),
				ariaHidden: !0,
				tabIndex: -1
			});
		}
		let forwarded = useForwardPropsEmits(props, emits), forward = computed(() => {
			let { detachedTrigger, ...rest } = forwarded.value;
			return rest;
		});
		return __expose({
			triggerProps,
			triggeredBy
		}), (_ctx, _cache) => {
			let _component_DialogTrigger = DialogTrigger_default, _component_RekaDialogRoot = DialogRoot_default;
			return openBlock(), createBlock(_component_RekaDialogRoot, normalizeProps(guardReactiveProps(unref(forward))), {
				default: withCtx(() => [__props.detachedTrigger ? (openBlock(), createBlock(_component_DialogTrigger, {
					key: 0,
					"as-child": ""
				}, {
					default: withCtx(() => [createVNode(DialogDetachedTriggerFakeTriggerImpl)]),
					_: 1
				})) : createCommentVNode("", !0), renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}), DialogContent_default = defineComponent({
	__name: "DialogContent",
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		let forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _cache) => {
			let _component_RekaDialogOverlay = DialogOverlay_default, _component_Icon = resolveComponent("Icon"), _component_RekaDialogClose = DialogClose_default, _component_RekaDialogContent = DialogContent_default$1, _component_RekaDialogPortal = DialogPortal_default;
			return openBlock(), createBlock(_component_RekaDialogPortal, null, {
				default: withCtx(() => [createVNode(_component_RekaDialogOverlay, {
					pos: "fixed inset-0 z-50",
					bg: "op30 black",
					class: "animate-overlay"
				}), createVNode(_component_RekaDialogContent, mergeProps({
					...unref(forwarded),
					..._ctx.$attrs
				}, {
					pos: "fixed left-1/2 top-1/2 z-50",
					translate: "x--1/2 y--1/2",
					flex: "~ col",
					rounded: "sm:lg",
					"max-w-lg": "",
					"w-full": "",
					border: "",
					"p-6": "",
					class: "animate-dialog card"
				}), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default"), createVNode(_component_RekaDialogClose, {
						class: "input-ring",
						absolute: "",
						"right-4": "",
						"top-4": "",
						"rounded-sm": ""
					}, {
						default: withCtx(() => [createVNode(_component_Icon, {
							"i-mdi-close": "",
							label: "Close"
						})]),
						_: 1
					})]),
					_: 3
				}, 16)]),
				_: 3
			});
		};
	}
}), _hoisted_1$12 = ["href"], ArchiveLink_default = defineComponent({
	__name: "ArchiveLink",
	props: {
		userPath: {},
		path: {}
	},
	setup(__props) {
		let props = __props, { userId } = useOption("user"), href = computed(() => {
			if (props.userPath) return userId?.value ? getArchiveLink(`/users/${userId.value}${props.userPath}`) : void 0;
			if (props.path) return getArchiveLink(props.path);
		});
		return (_ctx, _cache) => (openBlock(), createElementBlock("a", {
			href: unref(href),
			target: "_blank",
			rel: "noopener noreferrer",
			class: normalizeClass({ link: !!unref(href) })
		}, [renderSlot(_ctx.$slots, "default")], 10, _hoisted_1$12));
	}
}), _hoisted_1$11 = {
	font: "stretch-condensed",
	text: "nowrap"
}, ArchivePreferenceLink_default = defineComponent({
	__name: "ArchivePreferenceLink",
	props: {
		id: {},
		label: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			let _component_ArchiveLink = ArchiveLink_default;
			return openBlock(), createBlock(_component_ArchiveLink, { "user-path": `/preferences#preference_${__props.id}` }, {
				default: withCtx(() => [createBaseVNode("span", _hoisted_1$11, [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(__props.label), 1)])])]),
				_: 3
			}, 8, ["user-path"]);
		};
	}
}), DialogTitle_default = defineComponent({
	__name: "DialogTitle",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		let forwardedProps = useForwardProps(__props);
		return (_ctx, _cache) => {
			let _component_RekaDialogTitle = DialogTitle_default$1;
			return openBlock(), createBlock(_component_RekaDialogTitle, mergeProps({
				...unref(forwardedProps),
				..._ctx.$attrs
			}, {
				as: "h1",
				m: "x--6 t--6",
				p: "t-4 x-6 b-2",
				text: "primary",
				font: "serif 500",
				"text-lg": ""
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}), Select_default = defineComponent({
	__name: "Select",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		defaultValue: {},
		modelValue: {},
		nullableValue: {},
		by: { type: [String, Function] },
		dir: {},
		multiple: { type: Boolean },
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean },
		id: {}
	},
	emits: ["update:modelValue", "update:open"],
	setup(__props, { emit: __emit }) {
		let props = __props, emits = __emit, forward = useForwardPropsEmits(reactiveOmit(props, "id"), emits);
		return (_ctx, _cache) => {
			let _component_RekaSelectValue = SelectValue_default, _component_Icon = resolveComponent("Icon"), _component_RekaSelectIcon = SelectIcon_default, _component_RekaSelectTrigger = SelectTrigger_default, _component_RekaSelectScrollUpButton = SelectScrollUpButton_default, _component_RekaSelectViewport = SelectViewport_default, _component_RekaSelectScrollDownButton = SelectScrollDownButton_default, _component_RekaSelectContent = SelectContent_default, _component_RekaSelectPortal = SelectPortal_default, _component_RekaSelectRoot = SelectRoot_default;
			return openBlock(), createBlock(_component_RekaSelectRoot, normalizeProps(guardReactiveProps(unref(forward))), {
				default: withCtx(() => [createVNode(_component_RekaSelectTrigger, mergeProps({
					id: props.id,
					class: "whitespace-nowrap default input-ring disabled:cursor-not-allowed placeholder:text-muted-fg disabled:op50",
					flex: "~ items-center justify-between",
					border: "1 input",
					"rounded-md": "",
					"px-3": "",
					"py-2": "",
					"text-sm": ""
				}, _ctx.$attrs), {
					default: withCtx(() => [createVNode(_component_RekaSelectValue, null, {
						default: withCtx(({ modelValue, selectedLabel }) => [createBaseVNode("span", { class: normalizeClass({ "text-muted-fg": !modelValue }) }, toDisplayString(selectedLabel[0]), 3)]),
						_: 1
					}), createVNode(_component_RekaSelectIcon, { "as-child": "" }, {
						default: withCtx(() => [createVNode(_component_Icon, {
							"i-mdi-chevron-down": "",
							op50: "",
							text: "4"
						})]),
						_: 1
					})]),
					_: 1
				}, 16, ["id"]), createVNode(_component_RekaSelectPortal, null, {
					default: withCtx(() => [createVNode(_component_RekaSelectContent, {
						position: "popper",
						relative: "",
						"z-50": "",
						"max-h-96": "",
						"min-w-32": "",
						"overflow-hidden": "",
						border: "",
						"rounded-md": "",
						"shadow-md": "",
						class: "popover"
					}, {
						default: withCtx(() => [
							createVNode(_component_RekaSelectScrollUpButton, null, {
								default: withCtx(() => [createVNode(_component_Icon, { "i-mdi-chevron-up": "" })]),
								_: 1
							}),
							createVNode(_component_RekaSelectViewport, { class: "h-[--reka-select-trigger-height] min-w-[--reka-select-trigger-width] w-full" }, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
								_: 3
							}),
							createVNode(_component_RekaSelectScrollDownButton, null, {
								default: withCtx(() => [createVNode(_component_Icon, { "i-mdi-chevron-down": "" })]),
								_: 1
							})
						]),
						_: 3
					})]),
					_: 3
				})]),
				_: 3
			}, 16);
		};
	}
}), _hoisted_1$10 = { class: "absolute left-2 h-3.5 w-3.5 flex items-center justify-center" }, SelectItem_default = defineComponent({
	__name: "SelectItem",
	props: {
		value: {},
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(__props) {
		let props = __props;
		return (_ctx, _cache) => {
			let _component_RekaSelectItemText = SelectItemText_default, _component_Icon = resolveComponent("Icon"), _component_RekaSelectItemIndicator = SelectItemIndicator_default, _component_RekaSelectItem = SelectItem_default$1;
			return openBlock(), createBlock(_component_RekaSelectItem, mergeProps(props, {
				flex: "~ items-center",
				bg: "focus:input",
				text: "sm",
				relative: "",
				"w-full": "",
				"cursor-default": "",
				"select-none": "",
				"py-1.5": "",
				"pl-8": "",
				"pr-2": "",
				"outline-none": "",
				class: "data-[disabled]:pointer-events-none data-[disabled]:op-50"
			}), {
				default: withCtx(() => [createVNode(_component_RekaSelectItemText, null, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}), createBaseVNode("span", _hoisted_1$10, [createVNode(_component_RekaSelectItemIndicator, null, {
					default: withCtx(() => [createVNode(_component_Icon, { "i-mdi-check": "" })]),
					_: 1
				})])]),
				_: 3
			}, 16);
		};
	}
}), _hoisted_1$9 = {
	flex: "~ col gap-4",
	"pt-4": ""
}, _hoisted_2$6 = { flex: "~ col gap-1" }, _hoisted_3$3 = {
	absolute: "",
	"inset-y-0": "",
	"right-2": "",
	flex: "inline items-center"
}, _hoisted_4$3 = { flex: "~ col gap-1" }, _hoisted_5$3 = {
	text: "xs muted-fg",
	"pl-1": ""
}, _hoisted_6$2 = { text: "sm" }, _hoisted_7$2 = { flex: "~ gap-4 justify-end" }, OptionRowHideTagsEditDialog_default = defineComponent({
	__name: "OptionRowHideTagsEditDialog",
	setup(__props) {
		let context = OptionRowHideTagsContext.inject(), { filters } = useOption("hideTags"), open = ref(!1), MatcherTypes = [
			[
				"exact",
				"Exact",
				"Matches if the tag exactly equals the filter. (default)",
				"i-codicon-symbol-string"
			],
			[
				"contains",
				"Contains",
				"Matches if the tag contains the filter. Often used for matching one person in a Relationship tag.",
				"i-codicon-whole-word"
			],
			[
				"regex",
				"Regex",
				"Uses regular expressions to match the filter to the tag.",
				"i-codicon-regex"
			]
		], Blank = {
			name: "",
			type: void 0,
			invert: !1,
			matcher: "exact"
		}, initial = ref(Blank), name = ref(Blank.name), type = ref(Blank.type), invert = ref(Blank.invert), matcher = ref(Blank.matcher), creating = computed(() => toRaw(initial.value) === Blank);
		context.edit = (value) => {
			open.value = !0, initial.value = value ?? toRaw(Blank), name.value = initial.value.name, type.value = initial.value.type, invert.value = initial.value.invert, matcher.value = initial.value.matcher;
		}, context.remove = (value) => {
			filters.value.splice(filters.value.indexOf(value), 1);
		};
		function setDialogRef(ref) {
			context.editDialog.value = ref;
		}
		function save() {
			creating.value ? filters.value.push({
				name: name.value,
				type: type.value,
				invert: invert.value,
				matcher: matcher.value
			}) : (initial.value.name = name.value, initial.value.type = type.value, initial.value.invert = invert.value, initial.value.matcher = matcher.value), open.value = !1;
		}
		let typeModel = computed({
			get: () => type.value ?? null,
			set: (v) => type.value = v === null ? void 0 : v
		});
		return (_ctx, _cache) => {
			let _component_DialogTitle = DialogTitle_default, _component_Icon = resolveComponent("Icon"), _component_Tooltip = Tooltip_default, _component_RekaToggleGroupItem = ToggleGroupItem_default, _component_RekaToggleGroupRoot = ToggleGroupRoot_default, _component_Input = Input_default, _component_SelectItem = SelectItem_default, _component_Select = Select_default, _component_ArchiveLink = ArchiveLink_default, _component_Button = Button_default, _component_DialogContent = DialogContent_default, _component_Dialog = Dialog_default;
			return openBlock(), createBlock(_component_Dialog, {
				ref: setDialogRef,
				open: unref(open),
				"onUpdate:open": _cache[5] ||= ($event) => isRef(open) ? open.value = $event : null,
				"detached-trigger": ""
			}, {
				default: withCtx(() => [createVNode(_component_DialogContent, null, {
					default: withCtx(() => [createVNode(_component_DialogTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(creating) ? "Create" : "Edit") + " tag filter ", 1)]),
						_: 1
					}), createBaseVNode("div", _hoisted_1$9, [
						createBaseVNode("label", _hoisted_2$6, [_cache[6] ||= createBaseVNode("span", { text: "sm muted-fg" }, "Name filter", -1), createVNode(_component_Input, {
							modelValue: unref(name),
							"onUpdate:modelValue": _cache[1] ||= ($event) => isRef(name) ? name.value = $event : null,
							type: "text",
							text: "base",
							"h-10": "",
							"w-full": "",
							"py-2": "",
							"pl-2": "",
							"pr-15": ""
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_3$3, [createVNode(_component_RekaToggleGroupRoot, {
								"model-value": unref(matcher),
								type: "single",
								"onUpdate:modelValue": _cache[0] ||= (value) => matcher.value = value ?? unref(matcher)
							}, {
								default: withCtx(() => [(openBlock(), createElementBlock(Fragment$1, null, renderList(MatcherTypes, ([value, label, tooltip, icon]) => createVNode(_component_RekaToggleGroupItem, {
									key: value,
									value,
									"h-6": "",
									"w-6": "",
									"cursor-pointer": "",
									"rounded-md": "",
									border: "1 transparent state-on:primary",
									bg: "hover:input state-on:primary! state-on:op30!"
								}, {
									default: withCtx(() => [createVNode(_component_Tooltip, null, {
										content: withCtx(() => [createBaseVNode("span", null, toDisplayString(tooltip), 1)]),
										default: withCtx(() => [createBaseVNode("div", null, [createVNode(_component_Icon, mergeProps({ ref_for: !0 }, { [icon]: "" }, { label }), null, 16, ["label"])])]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["value"])), 64))]),
								_: 1
							}, 8, ["model-value"])])]),
							_: 1
						}, 8, ["modelValue"])]),
						createBaseVNode("label", _hoisted_4$3, [
							_cache[11] ||= createBaseVNode("span", { text: "sm muted-fg" }, "Restrict to type", -1),
							createVNode(_component_Select, {
								modelValue: unref(typeModel),
								"onUpdate:modelValue": _cache[2] ||= ($event) => isRef(typeModel) ? typeModel.value = $event : null,
								"h-10": "",
								"w-full": ""
							}, {
								default: withCtx(() => [createVNode(_component_SelectItem, { value: null }, {
									default: withCtx(() => [..._cache[7] ||= [createBaseVNode("span", { text: "muted-fg" }, "Any type (do not restrict)", -1)]]),
									_: 1
								}), (openBlock(!0), createElementBlock(Fragment$1, null, renderList(unref(TagType).values(), (t) => (openBlock(), createBlock(_component_SelectItem, {
									key: t,
									value: t
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(TagType).toDisplayString(t)), 1)]),
									_: 2
								}, 1032, ["value"]))), 128))]),
								_: 1
							}, 8, ["modelValue"]),
							createBaseVNode("p", _hoisted_5$3, [
								_cache[9] ||= createTextVNode(" See ", -1),
								createVNode(_component_ArchiveLink, { path: "/faq/tags#tagtypes" }, {
									default: withCtx(() => [..._cache[8] ||= [createTextVNode("this link", -1)]]),
									_: 1
								}),
								_cache[10] ||= createTextVNode(" for explanation of different tag types. It is okay to set as \"Any type\" if you're unsure what type your tag is. ", -1)
							])
						]),
						createBaseVNode("label", _hoisted_6$2, [_cache[12] ||= createBaseVNode("span", null, "Invert filter (will unhide works that match)", -1), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[3] ||= ($event) => isRef(invert) ? invert.value = $event : null,
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, unref(invert)]])]),
						createBaseVNode("div", _hoisted_7$2, [createVNode(_component_Button, {
							text: "sm",
							variant: "outline",
							onClick: _cache[4] ||= ($event) => open.value = !1
						}, {
							default: withCtx(() => [..._cache[13] ||= [createTextVNode(" Cancel ", -1)]]),
							_: 1
						}), createVNode(_component_Button, {
							text: "sm",
							variant: "default",
							onClick: save
						}, {
							default: withCtx(() => [..._cache[14] ||= [createTextVNode(" Save ", -1)]]),
							_: 1
						})])
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), DialogDetachedTrigger_default = defineComponent({
	__name: "DialogDetachedTrigger",
	props: { dialog: {} },
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		let props = __props, emit = __emit, attrs = useAttrs(), root = ref(null), triggerProps = computed(() => {
			let { onClick: _, ...rest } = props.dialog.triggerProps;
			return {
				...attrs,
				...rest
			};
		});
		function onClick(e) {
			emit("click", e);
			let dialog = props.dialog;
			dialog.triggeredBy = root.value, dialog.triggerProps.onClick?.(e);
		}
		return (_ctx, _cache) => (openBlock(), createElementBlock("button", mergeProps(unref(triggerProps), {
			ref_key: "root",
			ref: root,
			onClick
		}), [renderSlot(_ctx.$slots, "default")], 16));
	}
}), Render_default = defineComponent({
	name: "Render",
	props: { render: {
		type: null,
		required: !0
	} },
	setup(props) {
		return typeof props.render == "function" ? props.render : () => props.render;
	}
}), _DataTableColumnImpl_default = defineComponent({
	__name: "_DataTableColumnImpl",
	props: {
		header: {},
		id: {},
		accessor: {}
	},
	setup(__props, { expose: __expose }) {
		let props = __props, slots = useSlots();
		return __expose({
			props: {
				id: props.id ?? props.accessor ?? props.header ?? (() => {
					throw Error("Column must have an id, accessor, or header");
				})(),
				accessor: props.accessor,
				header: props.header
			},
			slots
		}), (_ctx, _cache) => null;
	}
}), _DataTableInfer_default = defineComponent({
	__name: "_DataTableInfer",
	props: {
		data: {},
		renderData: { type: Function },
		id: {}
	},
	setup(__props) {
		return () => {};
	}
}), isObject = (value) => {
	let type = typeof value;
	return value !== null && (type === "object" || type === "function");
}, disallowedKeys = new Set([
	"__proto__",
	"prototype",
	"constructor"
]), MAX_ARRAY_INDEX = 1e6, isDigit = (character) => character >= "0" && character <= "9";
function shouldCoerceToNumber(segment) {
	if (segment === "0") return !0;
	if (/^[1-9]\d*$/.test(segment)) {
		let parsedNumber = Number.parseInt(segment, 10);
		return parsedNumber <= 2 ** 53 - 1 && parsedNumber <= MAX_ARRAY_INDEX;
	}
	return !1;
}
function processSegment(segment, parts) {
	return disallowedKeys.has(segment) ? !1 : (segment && shouldCoerceToNumber(segment) ? parts.push(Number.parseInt(segment, 10)) : parts.push(segment), !0);
}
function parsePath(path) {
	if (typeof path != "string") throw TypeError(`Expected a string, got ${typeof path}`);
	let parts = [], currentSegment = "", currentPart = "start", isEscaping = !1, position = 0;
	for (let character of path) {
		if (position++, isEscaping) {
			currentSegment += character, isEscaping = !1;
			continue;
		}
		if (character === "\\") {
			if (currentPart === "index") throw Error(`Invalid character '${character}' in an index at position ${position}`);
			if (currentPart === "indexEnd") throw Error(`Invalid character '${character}' after an index at position ${position}`);
			isEscaping = !0, currentPart = currentPart === "start" ? "property" : currentPart;
			continue;
		}
		switch (character) {
			case ".":
				if (currentPart === "index") throw Error(`Invalid character '${character}' in an index at position ${position}`);
				if (currentPart === "indexEnd") {
					currentPart = "property";
					break;
				}
				if (!processSegment(currentSegment, parts)) return [];
				currentSegment = "", currentPart = "property";
				break;
			case "[":
				if (currentPart === "index") throw Error(`Invalid character '${character}' in an index at position ${position}`);
				if (currentPart === "indexEnd") {
					currentPart = "index";
					break;
				}
				if (currentPart === "property" || currentPart === "start") {
					if ((currentSegment || currentPart === "property") && !processSegment(currentSegment, parts)) return [];
					currentSegment = "";
				}
				currentPart = "index";
				break;
			case "]":
				if (currentPart === "index") {
					if (currentSegment === "") currentSegment = (parts.pop() || "") + "[]", currentPart = "property";
					else {
						let parsedNumber = Number.parseInt(currentSegment, 10);
						!Number.isNaN(parsedNumber) && Number.isFinite(parsedNumber) && parsedNumber >= 0 && parsedNumber <= 2 ** 53 - 1 && parsedNumber <= MAX_ARRAY_INDEX && currentSegment === String(parsedNumber) ? parts.push(parsedNumber) : parts.push(currentSegment), currentSegment = "", currentPart = "indexEnd";
					}
					break;
				}
				if (currentPart === "indexEnd") throw Error(`Invalid character '${character}' after an index at position ${position}`);
				currentSegment += character;
				break;
			default:
				if (currentPart === "index" && !isDigit(character)) throw Error(`Invalid character '${character}' in an index at position ${position}`);
				if (currentPart === "indexEnd") throw Error(`Invalid character '${character}' after an index at position ${position}`);
				currentPart === "start" && (currentPart = "property"), currentSegment += character;
		}
	}
	switch (isEscaping && (currentSegment += "\\"), currentPart) {
		case "property":
			if (!processSegment(currentSegment, parts)) return [];
			break;
		case "index": throw Error("Index was not closed");
		case "start":
			parts.push("");
			break;
	}
	return parts;
}
function normalizePath(path) {
	if (typeof path == "string") return parsePath(path);
	if (Array.isArray(path)) {
		let normalized = [];
		for (let [index, segment] of path.entries()) {
			if (typeof segment != "string" && typeof segment != "number") throw TypeError(`Expected a string or number for path segment at index ${index}, got ${typeof segment}`);
			if (typeof segment == "number" && !Number.isFinite(segment)) throw TypeError(`Path segment at index ${index} must be a finite number, got ${segment}`);
			if (disallowedKeys.has(segment)) return [];
			typeof segment == "string" && shouldCoerceToNumber(segment) ? normalized.push(Number.parseInt(segment, 10)) : normalized.push(segment);
		}
		return normalized;
	}
	return [];
}
function getProperty(object, path, value) {
	if (!isObject(object) || typeof path != "string" && !Array.isArray(path)) return value === void 0 ? object : value;
	let pathArray = normalizePath(path);
	if (pathArray.length === 0) return value;
	for (let index = 0; index < pathArray.length; index++) {
		let key = pathArray[index];
		if (object = object[key], object == null) {
			if (index !== pathArray.length - 1) return value;
			break;
		}
	}
	return object === void 0 ? value : object;
}
function setProperty(object, path, value) {
	if (!isObject(object) || typeof path != "string" && !Array.isArray(path)) return object;
	let root = object, pathArray = normalizePath(path);
	if (pathArray.length === 0) return object;
	for (let index = 0; index < pathArray.length; index++) {
		let key = pathArray[index];
		if (index === pathArray.length - 1) object[key] = value;
		else if (!isObject(object[key])) {
			let shouldCreateArray = typeof pathArray[index + 1] == "number";
			object[key] = shouldCreateArray ? [] : {};
		}
		object = object[key];
	}
	return root;
}
//#endregion
//#region src/options_ui/components/basic/DataTable/DataTableImpl.ts
function unwrapSlot(name, fromSlot) {
	if (fromSlot.length > 1) throw Error(`${name} must have a single root element!`);
	let vnode = fromSlot[0];
	return vnode.type === "th" || vnode.type === "td" || vnode.type === "tr" ? {
		attrs: vnode.props ?? {},
		type: vnode.type,
		inner: vnode.children
	} : { inner: vnode };
}
function renderItem({ name, defaultType, renderSlot, inner, attrs = {}, type = void 0 }) {
	let fromSlot = renderSlot(inner);
	if (fromSlot) {
		let unwrappedSlot = unwrapSlot(`DataTable v-slot:${name}`, fromSlot);
		type ??= unwrappedSlot.type, attrs = {
			...attrs,
			...unwrappedSlot.attrs
		}, inner = unwrappedSlot.inner;
	}
	return type ??= defaultType, h$1(type, attrs, inner);
}
function renderColumnItem({ name, defaultType, renderSlot, inner, attrs = {} }) {
	if (!inner) return [];
	let unwrapped = unwrapSlot(`DataTable.Column v-slot:${name}`, inner);
	return renderItem({
		name,
		defaultType,
		renderSlot,
		...unwrapped,
		attrs: {
			...attrs,
			...unwrapped.attrs
		}
	});
}
function createColumnContext(column) {
	return { props: column.props };
}
function createHeaderContext(id, column) {
	return {
		id,
		column
	};
}
function createRowContext(id, data, rowIndex) {
	return {
		id,
		data,
		rowIndex
	};
}
function createCellContext(id, column, row) {
	let baseContext = {
		id,
		column,
		row
	};
	return extendRef(column.props.accessor === void 0 ? {} : computed({
		get: () => getProperty(row.data, column.props.accessor),
		set: (v) => setProperty(row.data, column.props.accessor, v)
	}), baseContext, { unwrap: !1 });
}
var DataTableImpl_default = defineComponent({
	name: "DataTableImpl",
	inheritAttrs: !1,
	props: {
		..._DataTableInfer_default.props,
		columns: Array
	},
	setup(__props, ctx) {
		let props = __props, slots = ctx.slots;
		return () => {
			let columns = props.columns.map((column) => ({
				...column,
				context: createColumnContext(column)
			})), rows = props.renderData(props.data);
			return h$1("table", ctx.attrs, [h$1("thead", {}, [h$1("tr", {}, columns.map((column) => {
				let header = createHeaderContext(`${props.id}-header-${column.props.id}`, column.context);
				return renderColumnItem({
					name: "header",
					defaultType: "th",
					renderSlot: (inner) => slots.header?.({
						inner,
						header
					}),
					inner: column.slots.header?.(header) ?? (column.props.header === void 0 ? void 0 : [h$1(Text, column.props.header)]),
					attrs: { id: header.id }
				});
			}))]), h$1("tbody", {}, rows.map(([key, rowData], index) => {
				let rowBase = createRowContext(`${props.id}-row-${index}`, rowData, index), cells = columns.map((column) => ({
					column,
					cell: createCellContext(`${props.id}-cell-${column.props.id}-${index}`, column.context, rowBase)
				})), row = Object.assign(rowBase, { cells: Object.fromEntries(cells.map((cell) => [cell.column.props.id, cell.cell])) });
				return renderItem({
					name: "row",
					defaultType: "tr",
					renderSlot: (inner) => slots.row?.({
						inner,
						row
					}),
					inner: cells.map(({ column, cell }) => renderColumnItem({
						name: "cell",
						defaultType: "td",
						renderSlot: (inner) => slots.cell?.({
							inner,
							cell
						}),
						inner: column.slots.cell?.(cell) ?? (cell.value ? [h$1(Text, cell.value)] : (() => {
							throw Error(`No cell rendering for column ${column.props.id}`);
						})()),
						attrs: { id: cell.id }
					})),
					attrs: {
						id: row.id,
						key
					}
				});
			}))]);
		};
	}
}), DataTableWrapper_default = defineComponent({
	name: "DataTableWrapper",
	inheritAttrs: !1,
	props: _DataTableInfer_default.props,
	setup(props, ctx) {
		let [columnNodes, nodes] = partition(ctx.slots.default?.() ?? [], (vNode) => vNode.type === _DataTableColumnImpl_default), columns = ref([]);
		if (!columnNodes.length) throw Error("DataTable must have at least one column");
		return () => [
			...nodes,
			...columnNodes.map((vNode, index) => h$1(vNode, { ref: (column) => columns.value[index] = column })),
			h$1(DataTableImpl_default, {
				...props,
				...ctx.attrs,
				columns: columns.value
			}, {
				default: () => {},
				cell: ctx.slots.cell,
				row: ctx.slots.row,
				header: ctx.slots.header
			})
		];
	}
});
//#endregion
//#region src/options_ui/components/basic/DataTable/useDataTable.ts
function useDataTable() {
	return Object.assign(DataTableWrapper_default, { Column: _DataTableColumnImpl_default });
}
//#endregion
//#region src/options_ui/components/option_rows/OptionRowHideTagsTable.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$8 = {
	mx: "-4",
	relative: "",
	"mt-4": ""
}, _hoisted_2$5 = {
	mx: "sm:4",
	"max-h-96": "",
	"overflow-auto": "",
	border: "",
	"rounded-md": "",
	"bg-default": ""
}, _hoisted_3$2 = {
	scope: "col",
	sticky: "",
	"top-0": "",
	"z-10": "",
	"bg-default": "",
	"text-muted-fg": "",
	"font-medium": ""
}, _hoisted_4$2 = {
	flex: "~ items-center justify-center ",
	"h-8": "",
	"border-b": ""
}, _hoisted_5$2 = ["onDblclick"], _hoisted_6$1 = { "w-1": "" }, _hoisted_7$1 = {
	flex: "~ items-center justify-center",
	"h-full": "",
	"px-2": "",
	text: "4"
}, _hoisted_8$1 = { key: 0 }, _hoisted_9$1 = { key: 1 }, _hoisted_10$1 = { scope: "row" }, _hoisted_11$1 = {
	text: "start",
	flex: "~ items-center",
	"ws-nowrap": ""
}, _hoisted_12$1 = {
	font: "leading-[1em]",
	"my-0.5": "",
	"ws-pre-wrap": ""
}, _hoisted_13$1 = {
	flex: "~ items-center justify-center",
	"mx-1": "",
	"h-5": "",
	"w-5": "",
	"rounded-md": ""
}, _hoisted_14$1 = { key: 0 }, _hoisted_15$1 = { key: 1 }, _hoisted_16$1 = { key: 2 }, _hoisted_17 = { text: "xs tracking-tight center" }, _hoisted_18 = { "ws-nowrap": "" }, _hoisted_19 = { "w-2": "" }, _hoisted_20 = {
	"mx-2": "",
	"ws-nowrap": ""
}, _hoisted_21 = ["onClick"], OptionRowHideTagsTable_default = defineComponent({
	__name: "OptionRowHideTagsTable",
	setup(__props) {
		let FiltersDataTable = useDataTable(), { filters } = useOption("hideTags");
		function renderData(filters) {
			return filters.map((filter, index) => [index, filter]).sort(([_ai, a], [_bi, b]) => a.name.localeCompare(b.name));
		}
		let context = OptionRowHideTagsContext.inject();
		return (_ctx, _cache) => {
			let _component_Render = Render_default, _component_Icon = resolveComponent("Icon"), _component_Tooltip = Tooltip_default, _component_DialogDetachedTrigger = DialogDetachedTrigger_default;
			return openBlock(), createElementBlock("div", _hoisted_1$8, [createBaseVNode("div", _hoisted_2$5, [createVNode(unref(FiltersDataTable), {
				id: "hideTags-filters",
				data: unref(filters),
				"render-data": renderData,
				text: "sm",
				"w-full": "",
				class: "[&_td,&_th]:h-7 [&_td,&_th]:min-h-7 [&_td,&_th]:align-middle"
			}, {
				header: withCtx(({ inner }) => [createBaseVNode("th", _hoisted_3$2, [createBaseVNode("div", _hoisted_4$2, [createVNode(_component_Render, { render: inner }, null, 8, ["render"])])])]),
				row: withCtx(({ inner, row }) => [createBaseVNode("tr", {
					bg: "hover:muted/50",
					"transition-colors": "",
					class: "[&:not(:last-child)]:border-b",
					onDblclick: ($event) => unref(context).edit?.(row.data)
				}, [createVNode(_component_Render, { render: inner }, null, 8, ["render"])], 40, _hoisted_5$2)]),
				default: withCtx(() => [
					createVNode(unref(FiltersDataTable).Column, { accessor: "invert" }, {
						cell: withCtx((cell) => [createBaseVNode("td", _hoisted_6$1, [createVNode(_component_Tooltip, null, {
							content: withCtx(() => [cell.value ? (openBlock(), createElementBlock("span", _hoisted_8$1, "Always show works with matching tags - even if matched by other filters.")) : (openBlock(), createElementBlock("span", _hoisted_9$1, "Hide works with matching tags."))]),
							default: withCtx(() => [createBaseVNode("div", _hoisted_7$1, [cell.value ? (openBlock(), createBlock(_component_Icon, {
								key: 0,
								"i-tabler-eye-exclamation": "",
								op100: "",
								label: "Show"
							})) : (openBlock(), createBlock(_component_Icon, {
								key: 1,
								"i-tabler-eye-off": "",
								op40: "",
								label: "Hide"
							}))])]),
							_: 2
						}, 1024)])]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, { accessor: "name" }, {
						cell: withCtx((cell) => [createBaseVNode("th", _hoisted_10$1, [createBaseVNode("div", _hoisted_11$1, [createBaseVNode("pre", _hoisted_12$1, toDisplayString(cell.value), 1), createVNode(_component_Tooltip, null, {
							content: withCtx(() => [cell.row.data.matcher === "exact" ? (openBlock(), createElementBlock("span", _hoisted_14$1, "Matches if the tag exactly equals the filter. (default)")) : cell.row.data.matcher === "contains" ? (openBlock(), createElementBlock("span", _hoisted_15$1, "Matches if the tag contains the filter. Often used for matching one person in a Relationship tag.")) : cell.row.data.matcher === "regex" ? (openBlock(), createElementBlock("span", _hoisted_16$1, "Uses regular expressions to match the filter to the tag.")) : createCommentVNode("", !0)]),
							default: withCtx(() => [createBaseVNode("div", _hoisted_13$1, [cell.row.data.matcher === "exact" ? (openBlock(), createBlock(_component_Icon, {
								key: 0,
								"i-codicon-symbol-string": "",
								label: "Exact"
							})) : cell.row.data.matcher === "contains" ? (openBlock(), createBlock(_component_Icon, {
								key: 1,
								"i-codicon-whole-word": "",
								label: "Contains"
							})) : cell.row.data.matcher === "regex" ? (openBlock(), createBlock(_component_Icon, {
								key: 2,
								"i-codicon-regex": "",
								label: "Regex"
							})) : createCommentVNode("", !0)])]),
							_: 2
						}, 1024)])])]),
						header: withCtx(() => [..._cache[1] ||= [createBaseVNode("th", { colspan: "2" }, " Tag ", -1)]]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, {
						accessor: "type",
						header: "Type"
					}, {
						cell: withCtx((cell) => [createBaseVNode("div", _hoisted_17, [createBaseVNode("span", _hoisted_18, toDisplayString(cell.value ? unref(TagType).toDisplayString(cell.value) : "Any"), 1)])]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, { id: "actions" }, {
						cell: withCtx((cell) => [createBaseVNode("td", _hoisted_19, [createBaseVNode("div", _hoisted_20, [unref(context).editDialog.value ? (openBlock(), createBlock(_component_DialogDetachedTrigger, {
							key: 0,
							id: `${cell.id}.edit`,
							dialog: unref(context).editDialog.value,
							class: "input-ring",
							text: "4 muted-fg hover:default-fg",
							"aria-labelledby": `${cell.id}.edit ${cell.row.cells.name?.id}`,
							"mr-1": "",
							"cursor-pointer": "",
							"rounded-md": "",
							onClick: ($event) => unref(context).edit?.(cell.row.data)
						}, {
							default: withCtx(() => [createVNode(_component_Icon, {
								"i-codicon-edit": "",
								label: "Edit"
							})]),
							_: 1
						}, 8, [
							"id",
							"dialog",
							"aria-labelledby",
							"onClick"
						])) : createCommentVNode("", !0), createBaseVNode("button", {
							class: "input-ring",
							text: "4 muted-fg hover:default-fg",
							"cursor-pointer": "",
							"rounded-md": "",
							onClick: ($event) => unref(context).remove?.(cell.row.data)
						}, [createVNode(_component_Icon, {
							"i-codicon-trash": "",
							label: "Remove"
						})], 8, _hoisted_21)])])]),
						header: withCtx(() => [createBaseVNode("button", {
							class: "btn",
							text: "5 primary",
							"h-6": "",
							"w-6": "",
							onClick: _cache[0] ||= ($event) => unref(context).edit?.()
						}, [createVNode(_component_Icon, {
							"i-mdi-plus-box": "",
							label: "Add new filter"
						})])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["data"])])]);
		};
	}
}), _hoisted_1$7 = {
	flex: "~ col",
	class: "[&_h2]:text-lg [&_p]:text-sm [&_h2]:font-medium"
}, _hoisted_2$4 = { flex: "~ col gap-2" }, OptionRowHideTags_default = defineComponent({
	__name: "OptionRowHideTags",
	setup(__props) {
		let { enabled } = useOption("hideTags");
		return OptionRowHideTagsContext.provide({ editDialog: ref(null) }), (_ctx, _cache) => {
			let _component_OptionRowHideTagsTable = OptionRowHideTagsTable_default, _component_OptionRowHideTagsEditDialog = OptionRowHideTagsEditDialog_default, _component_Button = Button_default, _component_DialogTrigger = DialogTrigger_default, _component_DialogTitle = DialogTitle_default, _component_Icon = resolveComponent("Icon"), _component_ArchiveLink = ArchiveLink_default, _component_ArchivePreferenceLink = ArchivePreferenceLink_default, _component_DialogContent = DialogContent_default, _component_Dialog = Dialog_default, _component_OptionRowCollapsable = OptionRowCollapsable_default;
			return openBlock(), createBlock(_component_OptionRowCollapsable, {
				open: unref(enabled),
				"onUpdate:open": _cache[0] ||= ($event) => isRef(enabled) ? enabled.value = $event : null,
				title: "Tags",
				subtitle: "Hide tags based on the tags of the work"
			}, {
				default: withCtx(() => [
					createVNode(_component_OptionRowHideTagsTable),
					createVNode(_component_OptionRowHideTagsEditDialog),
					createVNode(_component_Dialog, null, {
						default: withCtx(() => [createVNode(_component_DialogTrigger, { "as-child": "" }, {
							default: withCtx(() => [createVNode(_component_Button, {
								variant: "link",
								"mb-2": "",
								"mt-2": ""
							}, {
								default: withCtx(() => [..._cache[1] ||= [createTextVNode(" Open notes/help on tag filtering. ", -1)]]),
								_: 1
							})]),
							_: 1
						}), createVNode(_component_DialogContent, null, {
							default: withCtx(() => [createVNode(_component_DialogTitle, null, {
								default: withCtx(() => [..._cache[2] ||= [createTextVNode(" Tag filtering notes ", -1)]]),
								_: 1
							}), createBaseVNode("div", _hoisted_1$7, [
								_cache[14] ||= createBaseVNode("h2", { "py-1": "" }, " How to use ", -1),
								createBaseVNode("p", null, [
									_cache[3] ||= createTextVNode(" Tag filtering works by hiding works that have tags that match the filters you set. Filtering works by first hiding works marked as ", -1),
									createVNode(_component_Icon, {
										"i-tabler-eye-off": "",
										op40: "",
										label: "Hide",
										title: "Hide"
									}),
									_cache[4] ||= createTextVNode(", then explicitly unhiding marked as ", -1),
									createVNode(_component_Icon, {
										"i-tabler-eye-exclamation": "",
										op100: "",
										label: "Show",
										title: "Show"
									}),
									_cache[5] ||= createTextVNode(". ", -1)
								]),
								_cache[15] ||= createBaseVNode("h2", {
									"mt-6": "",
									"py-1": ""
								}, " Limitations ", -1),
								createBaseVNode("div", _hoisted_2$4, [createBaseVNode("p", null, [
									_cache[7] ||= createTextVNode(" Note that AO3 enhancements currently has no way to properly resolve ", -1),
									createVNode(_component_ArchiveLink, { path: "/faq/tags#canonicalhow" }, {
										default: withCtx(() => [..._cache[6] ||= [createTextVNode("wrangled tags", -1)]]),
										_: 1
									}),
									_cache[8] ||= createTextVNode(". You may need to add multiple variants of the \"same\" tag. ", -1)
								]), createBaseVNode("p", null, [
									_cache[9] ||= createTextVNode(" Tags of the type `Warning` and `Additional Tag` will ", -1),
									_cache[10] ||= createBaseVNode("em", { font: "medium" }, "not", -1),
									_cache[11] ||= createTextVNode(" work if your AO3 account has ", -1),
									createVNode(_component_ArchivePreferenceLink, {
										id: "hide_warnings",
										label: "Hide warnings"
									}),
									_cache[12] ||= createTextVNode(" and ", -1),
									createVNode(_component_ArchivePreferenceLink, {
										id: "hide_freeform",
										label: "Hide additional tags"
									}),
									_cache[13] ||= createTextVNode(" preferences enabled respectively. ", -1)
								])])
							])]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$6 = {
	flex: "~ col gap-4",
	"pt-4": ""
}, _hoisted_2$3 = { flex: "~ col gap-1" }, _hoisted_3$1 = { flex: "~ col gap-1" }, _hoisted_4$1 = { text: "sm" }, _hoisted_5$1 = { flex: "~ gap-4 justify-end" }, OptionRowHideAuthorsEditDialog_default = defineComponent({
	__name: "OptionRowHideAuthorsEditDialog",
	setup(__props) {
		let context = OptionRowHideAuthorsContext.inject(), { filters } = useOption("hideAuthors"), open = ref(!1), Blank = {
			userId: "",
			pseud: "",
			invert: !1
		}, initial = ref(Blank), userId = ref(Blank.userId), pseud = ref(Blank.pseud), invert = ref(Blank.invert), creating = computed(() => toRaw(initial.value) === Blank);
		context.edit = (value) => {
			open.value = !0, initial.value = value ?? toRaw(Blank), userId.value = initial.value.userId, pseud.value = initial.value.pseud ?? "", invert.value = initial.value.invert ?? !1;
		}, context.remove = (value) => {
			filters.value.splice(filters.value.indexOf(value), 1);
		};
		function setDialogRef(ref) {
			context.editDialog.value = ref;
		}
		function save() {
			creating.value ? filters.value.push({
				userId: userId.value,
				pseud: pseud.value || void 0,
				invert: invert.value
			}) : (initial.value.userId = userId.value, initial.value.pseud = pseud.value || void 0, initial.value.invert = invert.value), open.value = !1;
		}
		return (_ctx, _cache) => {
			let _component_DialogTitle = DialogTitle_default, _component_Input = Input_default, _component_Button = Button_default, _component_DialogContent = DialogContent_default, _component_Dialog = Dialog_default;
			return openBlock(), createBlock(_component_Dialog, {
				ref: setDialogRef,
				open: unref(open),
				"onUpdate:open": _cache[4] ||= ($event) => isRef(open) ? open.value = $event : null,
				"detached-trigger": ""
			}, {
				default: withCtx(() => [createVNode(_component_DialogContent, null, {
					default: withCtx(() => [createVNode(_component_DialogTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(creating) ? "Create" : "Edit") + " author filter ", 1)]),
						_: 1
					}), createBaseVNode("div", _hoisted_1$6, [
						createBaseVNode("label", _hoisted_2$3, [_cache[5] ||= createBaseVNode("span", { text: "sm muted-fg" }, "User ID filter", -1), createVNode(_component_Input, {
							modelValue: unref(userId),
							"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(userId) ? userId.value = $event : null,
							type: "text",
							text: "base",
							"h-10": "",
							"w-full": "",
							"py-2": "",
							"pl-2": "",
							"pr-15": ""
						}, null, 8, ["modelValue"])]),
						createBaseVNode("label", _hoisted_3$1, [
							_cache[6] ||= createBaseVNode("span", { text: "sm muted-fg" }, "Pseud filter", -1),
							createVNode(_component_Input, {
								modelValue: unref(pseud),
								"onUpdate:modelValue": _cache[1] ||= ($event) => isRef(pseud) ? pseud.value = $event : null,
								type: "text",
								text: "base",
								"h-10": "",
								"w-full": "",
								"py-2": "",
								"pl-2": "",
								"pr-15": ""
							}, null, 8, ["modelValue"]),
							_cache[7] ||= createBaseVNode("p", {
								text: "xs muted-fg",
								"pl-1": ""
							}, " An author filter will by default match all that author's pseudonyms. If you want to restrict the filter to only match works by the author under a specific pseudonym, enter the pseudonym here. ", -1)
						]),
						createBaseVNode("label", _hoisted_4$1, [_cache[8] ||= createBaseVNode("span", null, "Invert filter (will unhide works that match)", -1), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[2] ||= ($event) => isRef(invert) ? invert.value = $event : null,
							type: "checkbox"
						}, null, 512), [[vModelCheckbox, unref(invert)]])]),
						createBaseVNode("div", _hoisted_5$1, [createVNode(_component_Button, {
							text: "sm",
							variant: "outline",
							onClick: _cache[3] ||= ($event) => open.value = !1
						}, {
							default: withCtx(() => [..._cache[9] ||= [createTextVNode(" Cancel ", -1)]]),
							_: 1
						}), createVNode(_component_Button, {
							text: "sm",
							variant: "default",
							onClick: save
						}, {
							default: withCtx(() => [..._cache[10] ||= [createTextVNode(" Save ", -1)]]),
							_: 1
						})])
					])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$5 = {
	mx: "-4",
	relative: "",
	"mt-4": ""
}, _hoisted_2$2 = {
	mx: "sm:4",
	"max-h-96": "",
	"overflow-auto": "",
	border: "",
	"rounded-md": "",
	"bg-default": ""
}, _hoisted_3 = {
	scope: "col",
	sticky: "",
	"top-0": "",
	"z-10": "",
	"bg-default": "",
	"text-muted-fg": "",
	"font-medium": ""
}, _hoisted_4 = {
	flex: "~ items-center justify-center ",
	"h-8": "",
	"border-b": ""
}, _hoisted_5 = ["onDblclick"], _hoisted_6 = {
	"w-1": "",
	scope: "row"
}, _hoisted_7 = {
	flex: "~ items-center justify-center",
	text: "4",
	"h-full": "",
	"w-min": "",
	"px-2": ""
}, _hoisted_8 = { key: 0 }, _hoisted_9 = { key: 1 }, _hoisted_10 = { scope: "row" }, _hoisted_11 = {
	text: "start",
	flex: "~ items-center",
	"ws-nowrap": ""
}, _hoisted_12 = {
	font: "leading-[1em]",
	"my-0.5": "",
	"ws-pre-wrap": ""
}, _hoisted_13 = { text: "xs tracking-tight center" }, _hoisted_14 = { "w-2": "" }, _hoisted_15 = {
	"mx-2": "",
	"ws-nowrap": ""
}, _hoisted_16 = ["onClick"], OptionRowHideAuthorsTable_default = defineComponent({
	__name: "OptionRowHideAuthorsTable",
	setup(__props) {
		let FiltersDataTable = useDataTable(), { filters } = useOption("hideAuthors");
		function renderData(filters) {
			return filters.map((filter, index) => [index, filter]).sort(([_ai, a], [_bi, b]) => a.userId.localeCompare(b.userId));
		}
		let context = OptionRowHideAuthorsContext.inject();
		return (_ctx, _cache) => {
			let _component_Render = Render_default, _component_Icon = resolveComponent("Icon"), _component_Tooltip = Tooltip_default, _component_DialogDetachedTrigger = DialogDetachedTrigger_default;
			return openBlock(), createElementBlock("div", _hoisted_1$5, [createBaseVNode("div", _hoisted_2$2, [createVNode(unref(FiltersDataTable), {
				id: "hideAuthors-filters",
				data: unref(filters),
				"render-data": renderData,
				text: "sm",
				"w-full": "",
				class: "[&_td,&_th]:h-7 [&_td,&_th]:min-h-7 [&_td,&_th]:align-middle"
			}, {
				header: withCtx(({ inner }) => [createBaseVNode("th", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createVNode(_component_Render, { render: inner }, null, 8, ["render"])])])]),
				row: withCtx(({ inner, row }) => [createBaseVNode("tr", {
					bg: "hover:muted/50",
					"transition-colors": "",
					class: "[&:not(:last-child)]:border-b",
					onDblclick: ($event) => unref(context).edit?.(row.data)
				}, [createVNode(_component_Render, { render: inner }, null, 8, ["render"])], 40, _hoisted_5)]),
				default: withCtx(() => [
					createVNode(unref(FiltersDataTable).Column, { accessor: "invert" }, {
						cell: withCtx((cell) => [createBaseVNode("th", _hoisted_6, [createVNode(_component_Tooltip, null, {
							content: withCtx(() => [cell.value ? (openBlock(), createElementBlock("span", _hoisted_8, "Always show works with matching authors - even if matched by other filters.")) : (openBlock(), createElementBlock("span", _hoisted_9, "Hide works with matching authors."))]),
							default: withCtx(() => [createBaseVNode("div", _hoisted_7, [cell.value ? (openBlock(), createBlock(_component_Icon, {
								key: 0,
								"i-tabler-eye-exclamation": "",
								op100: "",
								label: "Show"
							})) : (openBlock(), createBlock(_component_Icon, {
								key: 1,
								"i-tabler-eye-off": "",
								op40: "",
								label: "Hide"
							}))])]),
							_: 2
						}, 1024)])]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, { accessor: "userId" }, {
						cell: withCtx((cell) => [createBaseVNode("th", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("pre", _hoisted_12, toDisplayString(cell.value), 1)])])]),
						header: withCtx(() => [..._cache[1] ||= [createBaseVNode("th", { colspan: "2" }, " User ID ", -1)]]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, {
						accessor: "pseud",
						header: "Pseud"
					}, {
						cell: withCtx((cell) => [createBaseVNode("div", _hoisted_13, [createBaseVNode("pre", null, toDisplayString(cell.value), 1)])]),
						_: 1
					}),
					createVNode(unref(FiltersDataTable).Column, { id: "actions" }, {
						cell: withCtx((cell) => [createBaseVNode("td", _hoisted_14, [createBaseVNode("div", _hoisted_15, [unref(context).editDialog.value ? (openBlock(), createBlock(_component_DialogDetachedTrigger, {
							key: 0,
							id: `${cell.id}.edit`,
							dialog: unref(context).editDialog.value,
							class: "input-ring",
							text: "4 muted-fg hover:default-fg",
							"aria-labelledby": `${cell.id}.edit ${cell.row.cells.userId?.id}`,
							"mr-1": "",
							"cursor-pointer": "",
							"rounded-md": "",
							onClick: ($event) => unref(context).edit?.(cell.row.data)
						}, {
							default: withCtx(() => [createVNode(_component_Icon, {
								"i-codicon-edit": "",
								label: "Edit"
							})]),
							_: 1
						}, 8, [
							"id",
							"dialog",
							"aria-labelledby",
							"onClick"
						])) : createCommentVNode("", !0), createBaseVNode("button", {
							class: "input-ring",
							text: "4 muted-fg hover:default-fg",
							"cursor-pointer": "",
							"rounded-md": "",
							onClick: ($event) => unref(context).remove?.(cell.row.data)
						}, [createVNode(_component_Icon, {
							"i-codicon-trash": "",
							label: "Remove"
						})], 8, _hoisted_16)])])]),
						header: withCtx(() => [createBaseVNode("button", {
							class: "btn",
							text: "5 primary",
							"h-6": "",
							"w-6": "",
							onClick: _cache[0] ||= ($event) => unref(context).edit?.()
						}, [createVNode(_component_Icon, {
							"i-mdi-plus-box": "",
							label: "Add new filter"
						})])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["data"])])]);
		};
	}
}), OptionRowHideAuthors_default = defineComponent({
	__name: "OptionRowHideAuthors",
	setup(__props) {
		let { enabled } = useOption("hideAuthors");
		return OptionRowHideAuthorsContext.provide({ editDialog: ref(null) }), (_ctx, _cache) => {
			let _component_OptionRowHideAuthorsTable = OptionRowHideAuthorsTable_default, _component_OptionRowHideAuthorsEditDialog = OptionRowHideAuthorsEditDialog_default, _component_OptionRowCollapsable = OptionRowCollapsable_default;
			return openBlock(), createBlock(_component_OptionRowCollapsable, {
				open: unref(enabled),
				"onUpdate:open": _cache[0] ||= ($event) => isRef(enabled) ? enabled.value = $event : null,
				title: "Author",
				subtitle: "Hide works written by certain authors/pseudonyms"
			}, {
				default: withCtx(() => [createVNode(_component_OptionRowHideAuthorsTable), createVNode(_component_OptionRowHideAuthorsEditDialog)]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$4 = ["aria-expanded"], _hoisted_2$1 = {
	class: "flex items-center px-2",
	border: "1 input"
}, OptionLanguage_default = defineComponent({
	__name: "OptionLanguage",
	setup(__props) {
		let { show } = useOption("hideLanguages"), options = shallowRef([]), open = ref(!1);
		whenever(open, async () => {
			options.value = [...(await fetchAndParseDocument(getArchiveLink("/works/search"))).getElementById("work_search_language_id").options].filter((option) => option.value).map((option) => ({
				label: option.text,
				value: option.value
			}));
		}, { once: !0 });
		let query = ref(""), filteredOptions = computed(() => options.value.filter((option) => option.label.toLowerCase().includes(query.value.toLowerCase()) || option.value.toLowerCase().includes(query.value.toLowerCase())));
		return (_ctx, _cache) => {
			let _component_Icon = resolveComponent("Icon"), _component_RekaPopoverTrigger = PopoverTrigger_default, _component_RekaComboboxInput = ComboboxInput_default, _component_RekaComboboxEmpty = ComboboxEmpty_default, _component_RekaComboboxItemIndicator = ComboboxItemIndicator_default, _component_RekaComboboxItem = ComboboxItem_default, _component_RekaComboboxGroup = ComboboxGroup_default, _component_RekaComboboxContent = ComboboxContent_default, _component_RekaComboboxRoot = ComboboxRoot_default, _component_RekaPopoverContent = PopoverContent_default, _component_RekaPopoverPortal = PopoverPortal_default, _component_RekaPopoverRoot = PopoverRoot_default;
			return openBlock(), createBlock(_component_RekaPopoverRoot, {
				open: open.value,
				"onUpdate:open": _cache[2] ||= ($event) => open.value = $event
			}, {
				default: withCtx(() => [createVNode(_component_RekaPopoverTrigger, { "as-child": "" }, {
					default: withCtx(() => [createBaseVNode("button", {
						role: "combobox",
						"aria-expanded": open.value,
						class: "btn default",
						border: "1 input",
						"min-w": "200px",
						flex: "justify-between",
						text: "sm muted-fg",
						"min-h-8": "",
						"px-2": "",
						"py-2": ""
					}, [createTextVNode(toDisplayString(unref(show).map(({ label }) => label).join(", ") || "Select languages...") + " ", 1), open.value ? (openBlock(), createBlock(_component_Icon, {
						key: 0,
						"i-mdi-chevron-up": ""
					})) : (openBlock(), createBlock(_component_Icon, {
						key: 1,
						"i-mdi-chevron-down": ""
					}))], 8, _hoisted_1$4)]),
					_: 1
				}), createVNode(_component_RekaPopoverPortal, null, {
					default: withCtx(() => [createVNode(_component_RekaPopoverContent, {
						class: "animate-popover popover",
						border: "b-1",
						"z-99": "",
						"h-full": "",
						"w-full": "",
						"of-hidden": "",
						"rounded-md": "",
						"shadow-md": ""
					}, {
						default: withCtx(() => [createVNode(_component_RekaComboboxRoot, {
							modelValue: unref(show),
							"onUpdate:modelValue": _cache[1] ||= ($event) => isRef(show) ? show.value = $event : null,
							"ignore-filter": !0,
							flex: "~ col",
							"default-open": "",
							multiple: ""
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_2$1, [createVNode(_component_Icon, {
								"i-mdi-search": "",
								"mr-2": "",
								"w-4": "",
								"op-50": ""
							}), createVNode(_component_RekaComboboxInput, {
								modelValue: query.value,
								"onUpdate:modelValue": _cache[0] ||= ($event) => query.value = $event,
								"auto-focus": "",
								flex: "~",
								"h-8": "",
								"rounded-md": "",
								"py-3": "",
								"text-sm": "",
								"outline-none": ""
							}, null, 8, ["modelValue"])]), createVNode(_component_RekaComboboxContent, {
								"max-h": "300px",
								border: "1 input",
								"force-mount": "",
								"of-x-hidden": "",
								"of-y-auto": ""
							}, {
								default: withCtx(() => [createVNode(_component_RekaComboboxEmpty, {
									"py-6": "",
									"text-center": "",
									"text-sm": ""
								}, {
									default: withCtx(() => [..._cache[3] ||= [createTextVNode(" No results found ", -1)]]),
									_: 1
								}), createVNode(_component_RekaComboboxGroup, null, {
									default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment$1, null, renderList(unref(filteredOptions), (option, index) => (openBlock(), createBlock(_component_RekaComboboxItem, {
										key: index,
										class: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-input",
										value: option
									}, {
										default: withCtx(() => [createVNode(_component_RekaComboboxItemIndicator, null, {
											default: withCtx(() => [createVNode(_component_Icon, {
												"i-mdi-check": "",
												"mr-2": "",
												"w-4": ""
											})]),
											_: 1
										}), createTextVNode(" " + toDisplayString(option.label), 1)]),
										_: 2
									}, 1032, ["value"]))), 128))]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}, 8, ["modelValue"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$3 = {
	for: "hideWorks-languages",
	"py-1": "",
	flex: "~ row items-center gap-1"
}, OptionRowHideLanguages_default = defineComponent({
	__name: "OptionRowHideLanguages",
	setup(__props) {
		let { enabled } = useOption("hideLanguages");
		return (_ctx, _cache) => {
			let _component_OptionLanguage = OptionLanguage_default, _component_OptionRowCollapsable = OptionRowCollapsable_default;
			return openBlock(), createBlock(_component_OptionRowCollapsable, {
				open: unref(enabled),
				"onUpdate:open": _cache[0] ||= ($event) => isRef(enabled) ? enabled.value = $event : null,
				title: "Language",
				subtitle: "Hide works based on their language"
			}, {
				default: withCtx(() => [createBaseVNode("label", _hoisted_1$3, [_cache[1] ||= createBaseVNode("span", {
					font: "leading-none",
					text: "sm muted-fg"
				}, "Hide works that written in languages other than", -1), createVNode(_component_OptionLanguage)])]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$2 = {
	for: "hideWorks-crossovers",
	"py-1": "",
	flex: "~ row items-center gap-1"
}, _hoisted_2 = { flex: "~ row justify-center items-center gap-0.5" }, OptionRowHideCrossovers_default = defineComponent({
	__name: "OptionRowHideCrossovers",
	setup(__props) {
		let { enabled, maxFandoms: optionValue } = useOption("hideCrossovers"), inputValue = ref(optionValue.value);
		watch(optionValue, () => inputValue.value = optionValue.value);
		let [min, max] = [1, 10], update = debounce(100, () => {
			optionValue.value = Math.min(Math.max(inputValue.value, min), max);
		});
		return (_ctx, _cache) => {
			let _component_Icon = resolveComponent("Icon"), _component_NumberInput = NumberInput_default, _component_OptionRowCollapsable = OptionRowCollapsable_default;
			return openBlock(), createBlock(_component_OptionRowCollapsable, {
				open: unref(enabled),
				"onUpdate:open": _cache[3] ||= ($event) => isRef(enabled) ? enabled.value = $event : null,
				title: "Crossovers",
				subtitle: "Hide works with many fandoms (often crossovers or collections)"
			}, {
				default: withCtx(() => [createBaseVNode("label", _hoisted_1$2, [_cache[4] ||= createBaseVNode("span", {
					font: "leading-none",
					text: "sm muted-fg"
				}, "Hide when work has more than", -1), createBaseVNode("div", _hoisted_2, [
					createBaseVNode("button", {
						class: "btn",
						text: "5 primary",
						"z-10": "",
						"h-6": "",
						"w-5": "",
						onClick: _cache[0] ||= ($event) => {
							inputValue.value--, unref(update)();
						}
					}, [createVNode(_component_Icon, {
						"i-mdi-minus": "",
						label: "Decrease"
					})]),
					createVNode(_component_NumberInput, mergeProps({ id: "hideWorks-crossovers" }, _ctx.$attrs, {
						modelValue: unref(inputValue),
						"onUpdate:modelValue": _cache[1] ||= ($event) => isRef(inputValue) ? inputValue.value = $event : null,
						unit: "\xA0fandoms",
						onBlur: unref(update),
						onKeydown: unref(update)
					}), null, 16, [
						"modelValue",
						"onBlur",
						"onKeydown"
					]),
					createBaseVNode("button", {
						class: "btn",
						text: "5 primary",
						"z-10": "",
						"h-6": "",
						"w-5": "",
						onClick: _cache[2] ||= ($event) => {
							inputValue.value++, unref(update)();
						}
					}, [createVNode(_component_Icon, {
						"i-mdi-plus": "",
						label: "Increase"
					})])
				])])]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), _hoisted_1$1 = { "px-3": "" }, OptionHideReason_default = defineComponent({
	__name: "OptionHideReason",
	setup(__props) {
		let optionValue = useOption("hideShowReason"), id = OptionLabelId.inject(), value = computed({
			get: () => optionValue.value ? "true" : "false",
			set: (value) => optionValue.value = value === "true"
		}), [DefineBox, Box] = createReusableTemplate();
		return (_ctx, _cache) => {
			let _component_RadioBoxItem = RadioBoxItem_default, _component_RadioBox = RadioBox_default;
			return openBlock(), createElementBlock(Fragment$1, null, [createVNode(unref(DefineBox), null, {
				default: withCtx(({ $slots, value, label }) => [createVNode(_component_RadioBoxItem, {
					value,
					label,
					"h-12": "",
					text: "xs"
				}, {
					default: withCtx(() => [createBaseVNode("span", _hoisted_1$1, [(openBlock(), createBlock(resolveDynamicComponent($slots.default)))])]),
					_: 2
				}, 1032, ["value", "label"])]),
				_: 1
			}), createVNode(_component_RadioBox, {
				id: unref(id),
				modelValue: unref(value),
				"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(value) ? value.value = $event : null,
				grid: "~ grid-cols-[1fr] gap-2 sm:cols-[repeat(2,50%)]"
			}, {
				default: withCtx(() => [createVNode(unref(Box), {
					value: "true",
					label: "Show work as collapsed with a reason why it was hidden"
				}, {
					default: withCtx(() => [..._cache[1] ||= [createBaseVNode("span", null, "Show reason", -1)]]),
					_: 1
				}), createVNode(unref(Box), {
					value: "false",
					label: "Fully hide the work from view"
				}, {
					default: withCtx(() => [..._cache[2] ||= [createBaseVNode("span", null, "Hide fully", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["id", "modelValue"])], 64);
		};
	}
}), _sfc_main$1 = {};
function _sfc_render$1(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionHideReason = OptionHideReason_default, _component_OptionRow = OptionRow_default, _component_OptionDivider = OptionDivider_default, _component_OptionRowHideCrossovers = OptionRowHideCrossovers_default, _component_OptionRowHideLanguages = OptionRowHideLanguages_default, _component_OptionRowHideAuthors = OptionRowHideAuthors_default, _component_OptionRowHideTags = OptionRowHideTags_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "Hide works",
		subtitle: "Hide works based on criteria."
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-eye-off": "" })]),
		default: withCtx(() => [
			createVNode(_component_OptionRow, {
				title: "Collapse/hide matching works",
				subtitle: "For when you want to hide works but still see why they were hidden and have the option to show them."
			}, {
				default: withCtx(() => [createVNode(_component_OptionHideReason)]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRowHideCrossovers),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRowHideLanguages),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRowHideAuthors),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRowHideTags),
			createVNode(_component_OptionDivider)
		]),
		_: 1
	});
}
var HideWorks_default = _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1]]), OptionForceAlignment_default = defineComponent({
	__name: "OptionForceAlignment",
	setup(__props) {
		let optionValue = useOption("forceAlignment"), id = OptionLabelId.inject();
		return (_ctx, _cache) => {
			let _component_SelectItem = SelectItem_default, _component_Select = Select_default;
			return openBlock(), createBlock(_component_Select, {
				id: unref(id),
				modelValue: unref(optionValue),
				"onUpdate:modelValue": _cache[0] ||= ($event) => isRef(optionValue) ? optionValue.value = $event : null,
				"h-8": "",
				"w-40": ""
			}, {
				default: withCtx(() => [
					createVNode(_component_SelectItem, { value: null }, {
						default: withCtx(() => [..._cache[1] ||= [createBaseVNode("span", { text: "muted-fg" }, "Disabled", -1)]]),
						_: 1
					}),
					createVNode(_component_SelectItem, { value: "start" }, {
						default: withCtx(() => [..._cache[2] ||= [createTextVNode(" Left aligned ", -1)]]),
						_: 1
					}),
					createVNode(_component_SelectItem, { value: "end" }, {
						default: withCtx(() => [..._cache[3] ||= [createTextVNode(" Right aligned ", -1)]]),
						_: 1
					}),
					createVNode(_component_SelectItem, { value: "justify" }, {
						default: withCtx(() => [..._cache[4] ||= [createTextVNode(" Justified ", -1)]]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["id", "modelValue"]);
		};
	}
}), _sfc_main = {};
function _sfc_render(_ctx, _cache) {
	let _component_Icon = resolveComponent("Icon"), _component_OptionRowNumberSlider = OptionRowNumberSlider_default, _component_OptionDivider = OptionDivider_default, _component_OptionForceAlignment = OptionForceAlignment_default, _component_OptionRow = OptionRow_default, _component_OptionSwitch = OptionSwitch_default, _component_OptionCategory = OptionCategory_default;
	return openBlock(), createBlock(_component_OptionCategory, {
		title: "Style tweaks",
		subtitle: "Make reading easier!",
		icon: "mdi-format-paint"
	}, {
		icon: withCtx(() => [createVNode(_component_Icon, { "i-mdi-palette": "" })]),
		default: withCtx(() => [
			createVNode(_component_OptionRowNumberSlider, {
				title: "Decrease width of work text",
				subtitle: "Makes reading on wide screens easier; 0 to disable",
				"option-enabled-id": "styleWidthEnabled",
				"option-id": "styleWidth",
				unit: "%",
				min: 0,
				max: 100
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Force alignment of work text",
				subtitle: "Can sometimes help with readability"
			}, {
				default: withCtx(() => [createVNode(_component_OptionForceAlignment)]),
				_: 1
			}),
			createVNode(_component_OptionDivider),
			createVNode(_component_OptionRow, {
				title: "Show stats as columns",
				subtitle: "Applies to both work and chapter stats"
			}, {
				default: withCtx(() => [createVNode(_component_OptionSwitch, { "option-id": "showStatsColumns" })]),
				_: 1
			})
		]),
		_: 1
	});
}
var StyleTweaks_default = _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]), OptionsUICategories_default = defineComponent({
	__name: "OptionsUICategories",
	setup(__props) {
		let lastRef = ref(null), { height: lastHeight } = useElementSize(computed(() => lastRef.value?.$el), void 0, { box: "border-box" });
		return (_ctx, _cache) => (openBlock(), createElementBlock("div", {
			flex: "~ col gap8",
			px: "2 md:4",
			style: normalizeStyle({ marginBottom: `calc(max(0px, 100vh - ${unref(lastHeight)}px - var(--header-height) - var(--footer-height)))` })
		}, [
			createVNode(AboutMe_default),
			createVNode(BlurbStats_default),
			createVNode(ChapterStats_default),
			createVNode(HideWorks_default),
			createVNode(StyleTweaks_default),
			createVNode(Advanced_default, {
				ref_key: "lastRef",
				ref: lastRef
			}, null, 512)
		], 4));
	}
}), _hoisted_1 = {
	id: "main",
	container: "",
	"mx-auto": "",
	card: "",
	"shadow-md": "",
	"sm:pt-4": ""
};
//#endregion
//#region src/options_ui/options_ui.ts
createApp(defineComponent({
	__name: "OptionsUI",
	setup(__props) {
		let ready = useOptionsReady(), themeOption = useOption("theme");
		return watch(() => themeOption, () => {
			let current = themeOption.chosen.value === "inherit" ? themeOption.current.value : themeOption.chosen.value;
			document.body.classList.toggle("dark", current === "dark"), document.body.classList.toggle("light", current === "light");
		}, {
			deep: !0,
			immediate: !0
		}), watch(ready, () => document.body.classList.toggle("ready", ready.value), { immediate: !0 }), (_ctx, _cache) => {
			let _component_OptionsUIHeader = OptionsUIHeader_default, _component_OptionsUIFooter = OptionsUIFooter_default, _component_RekaTooltipProvider = TooltipProvider_default;
			return openBlock(), createBlock(_component_RekaTooltipProvider, { "delay-duration": 300 }, {
				default: withCtx(() => [unref(ready) ? (openBlock(), createElementBlock(Fragment$1, { key: 0 }, [
					createVNode(_component_OptionsUIHeader),
					createBaseVNode("main", _hoisted_1, [createVNode(OptionsUICategories_default)]),
					createVNode(_component_OptionsUIFooter)
				], 64)) : createCommentVNode("", !0)]),
				_: 1
			});
		};
	}
})).mount("#app");
//#endregion

//# sourceMappingURL=options_ui.js.map