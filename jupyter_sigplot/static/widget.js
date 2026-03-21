var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb2, mod) => function __require() {
  return mod || (0, cb2[__getOwnPropNames(cb2)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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

// node_modules/underscore/modules/_setup.js
var VERSION, root, ArrayProto, ObjProto, SymbolProto, push, slice, toString, hasOwnProperty, supportsArrayBuffer, supportsDataView, nativeIsArray, nativeKeys, nativeCreate, nativeIsView, _isNaN, _isFinite, hasEnumBug, nonEnumerableProps, MAX_ARRAY_INDEX;
var init_setup = __esm({
  "node_modules/underscore/modules/_setup.js"() {
    VERSION = "1.13.8";
    root = typeof self == "object" && self.self === self && self || typeof global == "object" && global.global === global && global || Function("return this")() || {};
    ArrayProto = Array.prototype;
    ObjProto = Object.prototype;
    SymbolProto = typeof Symbol !== "undefined" ? Symbol.prototype : null;
    push = ArrayProto.push;
    slice = ArrayProto.slice;
    toString = ObjProto.toString;
    hasOwnProperty = ObjProto.hasOwnProperty;
    supportsArrayBuffer = typeof ArrayBuffer !== "undefined";
    supportsDataView = typeof DataView !== "undefined";
    nativeIsArray = Array.isArray;
    nativeKeys = Object.keys;
    nativeCreate = Object.create;
    nativeIsView = supportsArrayBuffer && ArrayBuffer.isView;
    _isNaN = isNaN;
    _isFinite = isFinite;
    hasEnumBug = !{ toString: null }.propertyIsEnumerable("toString");
    nonEnumerableProps = [
      "valueOf",
      "isPrototypeOf",
      "toString",
      "propertyIsEnumerable",
      "hasOwnProperty",
      "toLocaleString"
    ];
    MAX_ARRAY_INDEX = Math.pow(2, 53) - 1;
  }
});

// node_modules/underscore/modules/restArguments.js
function restArguments(func, startIndex) {
  startIndex = startIndex == null ? func.length - 1 : +startIndex;
  return function() {
    var length = Math.max(arguments.length - startIndex, 0), rest2 = Array(length), index = 0;
    for (; index < length; index++) {
      rest2[index] = arguments[index + startIndex];
    }
    switch (startIndex) {
      case 0:
        return func.call(this, rest2);
      case 1:
        return func.call(this, arguments[0], rest2);
      case 2:
        return func.call(this, arguments[0], arguments[1], rest2);
    }
    var args = Array(startIndex + 1);
    for (index = 0; index < startIndex; index++) {
      args[index] = arguments[index];
    }
    args[startIndex] = rest2;
    return func.apply(this, args);
  };
}
var init_restArguments = __esm({
  "node_modules/underscore/modules/restArguments.js"() {
  }
});

// node_modules/underscore/modules/isObject.js
function isObject(obj) {
  var type = typeof obj;
  return type === "function" || type === "object" && !!obj;
}
var init_isObject = __esm({
  "node_modules/underscore/modules/isObject.js"() {
  }
});

// node_modules/underscore/modules/isNull.js
function isNull(obj) {
  return obj === null;
}
var init_isNull = __esm({
  "node_modules/underscore/modules/isNull.js"() {
  }
});

// node_modules/underscore/modules/isUndefined.js
function isUndefined(obj) {
  return obj === void 0;
}
var init_isUndefined = __esm({
  "node_modules/underscore/modules/isUndefined.js"() {
  }
});

// node_modules/underscore/modules/isBoolean.js
function isBoolean(obj) {
  return obj === true || obj === false || toString.call(obj) === "[object Boolean]";
}
var init_isBoolean = __esm({
  "node_modules/underscore/modules/isBoolean.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/isElement.js
function isElement(obj) {
  return !!(obj && obj.nodeType === 1);
}
var init_isElement = __esm({
  "node_modules/underscore/modules/isElement.js"() {
  }
});

// node_modules/underscore/modules/_tagTester.js
function tagTester(name) {
  var tag = "[object " + name + "]";
  return function(obj) {
    return toString.call(obj) === tag;
  };
}
var init_tagTester = __esm({
  "node_modules/underscore/modules/_tagTester.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/isString.js
var isString_default;
var init_isString = __esm({
  "node_modules/underscore/modules/isString.js"() {
    init_tagTester();
    isString_default = tagTester("String");
  }
});

// node_modules/underscore/modules/isNumber.js
var isNumber_default;
var init_isNumber = __esm({
  "node_modules/underscore/modules/isNumber.js"() {
    init_tagTester();
    isNumber_default = tagTester("Number");
  }
});

// node_modules/underscore/modules/isDate.js
var isDate_default;
var init_isDate = __esm({
  "node_modules/underscore/modules/isDate.js"() {
    init_tagTester();
    isDate_default = tagTester("Date");
  }
});

// node_modules/underscore/modules/isRegExp.js
var isRegExp_default;
var init_isRegExp = __esm({
  "node_modules/underscore/modules/isRegExp.js"() {
    init_tagTester();
    isRegExp_default = tagTester("RegExp");
  }
});

// node_modules/underscore/modules/isError.js
var isError_default;
var init_isError = __esm({
  "node_modules/underscore/modules/isError.js"() {
    init_tagTester();
    isError_default = tagTester("Error");
  }
});

// node_modules/underscore/modules/isSymbol.js
var isSymbol_default;
var init_isSymbol = __esm({
  "node_modules/underscore/modules/isSymbol.js"() {
    init_tagTester();
    isSymbol_default = tagTester("Symbol");
  }
});

// node_modules/underscore/modules/isArrayBuffer.js
var isArrayBuffer_default;
var init_isArrayBuffer = __esm({
  "node_modules/underscore/modules/isArrayBuffer.js"() {
    init_tagTester();
    isArrayBuffer_default = tagTester("ArrayBuffer");
  }
});

// node_modules/underscore/modules/isFunction.js
var isFunction, nodelist, isFunction_default;
var init_isFunction = __esm({
  "node_modules/underscore/modules/isFunction.js"() {
    init_tagTester();
    init_setup();
    isFunction = tagTester("Function");
    nodelist = root.document && root.document.childNodes;
    if (typeof /./ != "function" && typeof Int8Array != "object" && typeof nodelist != "function") {
      isFunction = function(obj) {
        return typeof obj == "function" || false;
      };
    }
    isFunction_default = isFunction;
  }
});

// node_modules/underscore/modules/_hasObjectTag.js
var hasObjectTag_default;
var init_hasObjectTag = __esm({
  "node_modules/underscore/modules/_hasObjectTag.js"() {
    init_tagTester();
    hasObjectTag_default = tagTester("Object");
  }
});

// node_modules/underscore/modules/_stringTagBug.js
var hasDataViewBug, isIE11;
var init_stringTagBug = __esm({
  "node_modules/underscore/modules/_stringTagBug.js"() {
    init_setup();
    init_hasObjectTag();
    hasDataViewBug = supportsDataView && (!/\[native code\]/.test(String(DataView)) || hasObjectTag_default(new DataView(new ArrayBuffer(8))));
    isIE11 = typeof Map !== "undefined" && hasObjectTag_default(/* @__PURE__ */ new Map());
  }
});

// node_modules/underscore/modules/isDataView.js
function alternateIsDataView(obj) {
  return obj != null && isFunction_default(obj.getInt8) && isArrayBuffer_default(obj.buffer);
}
var isDataView, isDataView_default;
var init_isDataView = __esm({
  "node_modules/underscore/modules/isDataView.js"() {
    init_tagTester();
    init_isFunction();
    init_isArrayBuffer();
    init_stringTagBug();
    isDataView = tagTester("DataView");
    isDataView_default = hasDataViewBug ? alternateIsDataView : isDataView;
  }
});

// node_modules/underscore/modules/isArray.js
var isArray_default;
var init_isArray = __esm({
  "node_modules/underscore/modules/isArray.js"() {
    init_setup();
    init_tagTester();
    isArray_default = nativeIsArray || tagTester("Array");
  }
});

// node_modules/underscore/modules/_has.js
function has(obj, key) {
  return obj != null && hasOwnProperty.call(obj, key);
}
var init_has = __esm({
  "node_modules/underscore/modules/_has.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/isArguments.js
var isArguments, isArguments_default;
var init_isArguments = __esm({
  "node_modules/underscore/modules/isArguments.js"() {
    init_tagTester();
    init_has();
    isArguments = tagTester("Arguments");
    (function() {
      if (!isArguments(arguments)) {
        isArguments = function(obj) {
          return has(obj, "callee");
        };
      }
    })();
    isArguments_default = isArguments;
  }
});

// node_modules/underscore/modules/isFinite.js
function isFinite2(obj) {
  return !isSymbol_default(obj) && _isFinite(obj) && !isNaN(parseFloat(obj));
}
var init_isFinite = __esm({
  "node_modules/underscore/modules/isFinite.js"() {
    init_setup();
    init_isSymbol();
  }
});

// node_modules/underscore/modules/isNaN.js
function isNaN2(obj) {
  return isNumber_default(obj) && _isNaN(obj);
}
var init_isNaN = __esm({
  "node_modules/underscore/modules/isNaN.js"() {
    init_setup();
    init_isNumber();
  }
});

// node_modules/underscore/modules/constant.js
function constant(value) {
  return function() {
    return value;
  };
}
var init_constant = __esm({
  "node_modules/underscore/modules/constant.js"() {
  }
});

// node_modules/underscore/modules/_createSizePropertyCheck.js
function createSizePropertyCheck(getSizeProperty) {
  return function(collection) {
    var sizeProperty = getSizeProperty(collection);
    return typeof sizeProperty == "number" && sizeProperty >= 0 && sizeProperty <= MAX_ARRAY_INDEX;
  };
}
var init_createSizePropertyCheck = __esm({
  "node_modules/underscore/modules/_createSizePropertyCheck.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/_shallowProperty.js
function shallowProperty(key) {
  return function(obj) {
    return obj == null ? void 0 : obj[key];
  };
}
var init_shallowProperty = __esm({
  "node_modules/underscore/modules/_shallowProperty.js"() {
  }
});

// node_modules/underscore/modules/_getByteLength.js
var getByteLength_default;
var init_getByteLength = __esm({
  "node_modules/underscore/modules/_getByteLength.js"() {
    init_shallowProperty();
    getByteLength_default = shallowProperty("byteLength");
  }
});

// node_modules/underscore/modules/_isBufferLike.js
var isBufferLike_default;
var init_isBufferLike = __esm({
  "node_modules/underscore/modules/_isBufferLike.js"() {
    init_createSizePropertyCheck();
    init_getByteLength();
    isBufferLike_default = createSizePropertyCheck(getByteLength_default);
  }
});

// node_modules/underscore/modules/isTypedArray.js
function isTypedArray(obj) {
  return nativeIsView ? nativeIsView(obj) && !isDataView_default(obj) : isBufferLike_default(obj) && typedArrayPattern.test(toString.call(obj));
}
var typedArrayPattern, isTypedArray_default;
var init_isTypedArray = __esm({
  "node_modules/underscore/modules/isTypedArray.js"() {
    init_setup();
    init_isDataView();
    init_constant();
    init_isBufferLike();
    typedArrayPattern = /\[object ((I|Ui)nt(8|16|32)|Float(32|64)|Uint8Clamped|Big(I|Ui)nt64)Array\]/;
    isTypedArray_default = supportsArrayBuffer ? isTypedArray : constant(false);
  }
});

// node_modules/underscore/modules/_getLength.js
var getLength_default;
var init_getLength = __esm({
  "node_modules/underscore/modules/_getLength.js"() {
    init_shallowProperty();
    getLength_default = shallowProperty("length");
  }
});

// node_modules/underscore/modules/_collectNonEnumProps.js
function emulatedSet(keys2) {
  var hash = {};
  for (var l = keys2.length, i = 0; i < l; ++i) hash[keys2[i]] = true;
  return {
    contains: function(key) {
      return hash[key] === true;
    },
    push: function(key) {
      hash[key] = true;
      return keys2.push(key);
    }
  };
}
function collectNonEnumProps(obj, keys2) {
  keys2 = emulatedSet(keys2);
  var nonEnumIdx = nonEnumerableProps.length;
  var constructor = obj.constructor;
  var proto = isFunction_default(constructor) && constructor.prototype || ObjProto;
  var prop = "constructor";
  if (has(obj, prop) && !keys2.contains(prop)) keys2.push(prop);
  while (nonEnumIdx--) {
    prop = nonEnumerableProps[nonEnumIdx];
    if (prop in obj && obj[prop] !== proto[prop] && !keys2.contains(prop)) {
      keys2.push(prop);
    }
  }
}
var init_collectNonEnumProps = __esm({
  "node_modules/underscore/modules/_collectNonEnumProps.js"() {
    init_setup();
    init_isFunction();
    init_has();
  }
});

// node_modules/underscore/modules/keys.js
function keys(obj) {
  if (!isObject(obj)) return [];
  if (nativeKeys) return nativeKeys(obj);
  var keys2 = [];
  for (var key in obj) if (has(obj, key)) keys2.push(key);
  if (hasEnumBug) collectNonEnumProps(obj, keys2);
  return keys2;
}
var init_keys = __esm({
  "node_modules/underscore/modules/keys.js"() {
    init_isObject();
    init_setup();
    init_has();
    init_collectNonEnumProps();
  }
});

// node_modules/underscore/modules/isEmpty.js
function isEmpty(obj) {
  if (obj == null) return true;
  var length = getLength_default(obj);
  if (typeof length == "number" && (isArray_default(obj) || isString_default(obj) || isArguments_default(obj))) return length === 0;
  return getLength_default(keys(obj)) === 0;
}
var init_isEmpty = __esm({
  "node_modules/underscore/modules/isEmpty.js"() {
    init_getLength();
    init_isArray();
    init_isString();
    init_isArguments();
    init_keys();
  }
});

// node_modules/underscore/modules/isMatch.js
function isMatch(object2, attrs) {
  var _keys = keys(attrs), length = _keys.length;
  if (object2 == null) return !length;
  var obj = Object(object2);
  for (var i = 0; i < length; i++) {
    var key = _keys[i];
    if (attrs[key] !== obj[key] || !(key in obj)) return false;
  }
  return true;
}
var init_isMatch = __esm({
  "node_modules/underscore/modules/isMatch.js"() {
    init_keys();
  }
});

// node_modules/underscore/modules/underscore.js
function _(obj) {
  if (obj instanceof _) return obj;
  if (!(this instanceof _)) return new _(obj);
  this._wrapped = obj;
}
var init_underscore = __esm({
  "node_modules/underscore/modules/underscore.js"() {
    init_setup();
    _.VERSION = VERSION;
    _.prototype.value = function() {
      return this._wrapped;
    };
    _.prototype.valueOf = _.prototype.toJSON = _.prototype.value;
    _.prototype.toString = function() {
      return String(this._wrapped);
    };
  }
});

// node_modules/underscore/modules/_toBufferView.js
function toBufferView(bufferSource) {
  return new Uint8Array(
    bufferSource.buffer || bufferSource,
    bufferSource.byteOffset || 0,
    getByteLength_default(bufferSource)
  );
}
var init_toBufferView = __esm({
  "node_modules/underscore/modules/_toBufferView.js"() {
    init_getByteLength();
  }
});

// node_modules/underscore/modules/isEqual.js
function isEqual(a, b) {
  var todo = [{ a, b }];
  var aStack = [], bStack = [];
  while (todo.length) {
    var frame = todo.pop();
    if (frame === true) {
      aStack.pop();
      bStack.pop();
      continue;
    }
    a = frame.a;
    b = frame.b;
    if (a === b) {
      if (a !== 0 || 1 / a === 1 / b) continue;
      return false;
    }
    if (a == null || b == null) return false;
    if (a !== a) {
      if (b !== b) continue;
      return false;
    }
    var type = typeof a;
    if (type !== "function" && type !== "object" && typeof b != "object") return false;
    if (a instanceof _) a = a._wrapped;
    if (b instanceof _) b = b._wrapped;
    var className = toString.call(a);
    if (className !== toString.call(b)) return false;
    if (hasDataViewBug && className == "[object Object]" && isDataView_default(a)) {
      if (!isDataView_default(b)) return false;
      className = tagDataView;
    }
    switch (className) {
      // These types are compared by value.
      case "[object RegExp]":
      // RegExps are coerced to strings for comparison (Note: '' + /a/i === '/a/i')
      case "[object String]":
        if ("" + a === "" + b) continue;
        return false;
      case "[object Number]":
        todo.push({ a: +a, b: +b });
        continue;
      case "[object Date]":
      case "[object Boolean]":
        if (+a === +b) continue;
        return false;
      case "[object Symbol]":
        if (SymbolProto.valueOf.call(a) === SymbolProto.valueOf.call(b)) continue;
        return false;
      case "[object ArrayBuffer]":
      case tagDataView:
        todo.push({ a: toBufferView(a), b: toBufferView(b) });
        continue;
    }
    var areArrays = className === "[object Array]";
    if (!areArrays && isTypedArray_default(a)) {
      var byteLength = getByteLength_default(a);
      if (byteLength !== getByteLength_default(b)) return false;
      if (a.buffer === b.buffer && a.byteOffset === b.byteOffset) continue;
      areArrays = true;
    }
    if (!areArrays) {
      if (typeof a != "object" || typeof b != "object") return false;
      var aCtor = a.constructor, bCtor = b.constructor;
      if (aCtor !== bCtor && !(isFunction_default(aCtor) && aCtor instanceof aCtor && isFunction_default(bCtor) && bCtor instanceof bCtor) && ("constructor" in a && "constructor" in b)) {
        return false;
      }
    }
    var length = aStack.length;
    while (length--) {
      if (aStack[length] === a) {
        if (bStack[length] === b) break;
        return false;
      }
    }
    if (length >= 0) continue;
    aStack.push(a);
    bStack.push(b);
    todo.push(true);
    if (areArrays) {
      length = a.length;
      if (length !== b.length) return false;
      while (length--) {
        todo.push({ a: a[length], b: b[length] });
      }
    } else {
      var _keys = keys(a), key;
      length = _keys.length;
      if (keys(b).length !== length) return false;
      while (length--) {
        key = _keys[length];
        if (!has(b, key)) return false;
        todo.push({ a: a[key], b: b[key] });
      }
    }
  }
  return true;
}
var tagDataView;
var init_isEqual = __esm({
  "node_modules/underscore/modules/isEqual.js"() {
    init_underscore();
    init_setup();
    init_getByteLength();
    init_isTypedArray();
    init_isFunction();
    init_stringTagBug();
    init_isDataView();
    init_keys();
    init_has();
    init_toBufferView();
    tagDataView = "[object DataView]";
  }
});

// node_modules/underscore/modules/allKeys.js
function allKeys(obj) {
  if (!isObject(obj)) return [];
  var keys2 = [];
  for (var key in obj) keys2.push(key);
  if (hasEnumBug) collectNonEnumProps(obj, keys2);
  return keys2;
}
var init_allKeys = __esm({
  "node_modules/underscore/modules/allKeys.js"() {
    init_isObject();
    init_setup();
    init_collectNonEnumProps();
  }
});

// node_modules/underscore/modules/_methodFingerprint.js
function ie11fingerprint(methods) {
  var length = getLength_default(methods);
  return function(obj) {
    if (obj == null) return false;
    var keys2 = allKeys(obj);
    if (getLength_default(keys2)) return false;
    for (var i = 0; i < length; i++) {
      if (!isFunction_default(obj[methods[i]])) return false;
    }
    return methods !== weakMapMethods || !isFunction_default(obj[forEachName]);
  };
}
var forEachName, hasName, commonInit, mapTail, mapMethods, weakMapMethods, setMethods;
var init_methodFingerprint = __esm({
  "node_modules/underscore/modules/_methodFingerprint.js"() {
    init_getLength();
    init_isFunction();
    init_allKeys();
    forEachName = "forEach";
    hasName = "has";
    commonInit = ["clear", "delete"];
    mapTail = ["get", hasName, "set"];
    mapMethods = commonInit.concat(forEachName, mapTail);
    weakMapMethods = commonInit.concat(mapTail);
    setMethods = ["add"].concat(commonInit, forEachName, hasName);
  }
});

// node_modules/underscore/modules/isMap.js
var isMap_default;
var init_isMap = __esm({
  "node_modules/underscore/modules/isMap.js"() {
    init_tagTester();
    init_stringTagBug();
    init_methodFingerprint();
    isMap_default = isIE11 ? ie11fingerprint(mapMethods) : tagTester("Map");
  }
});

// node_modules/underscore/modules/isWeakMap.js
var isWeakMap_default;
var init_isWeakMap = __esm({
  "node_modules/underscore/modules/isWeakMap.js"() {
    init_tagTester();
    init_stringTagBug();
    init_methodFingerprint();
    isWeakMap_default = isIE11 ? ie11fingerprint(weakMapMethods) : tagTester("WeakMap");
  }
});

// node_modules/underscore/modules/isSet.js
var isSet_default;
var init_isSet = __esm({
  "node_modules/underscore/modules/isSet.js"() {
    init_tagTester();
    init_stringTagBug();
    init_methodFingerprint();
    isSet_default = isIE11 ? ie11fingerprint(setMethods) : tagTester("Set");
  }
});

// node_modules/underscore/modules/isWeakSet.js
var isWeakSet_default;
var init_isWeakSet = __esm({
  "node_modules/underscore/modules/isWeakSet.js"() {
    init_tagTester();
    isWeakSet_default = tagTester("WeakSet");
  }
});

// node_modules/underscore/modules/values.js
function values(obj) {
  var _keys = keys(obj);
  var length = _keys.length;
  var values2 = Array(length);
  for (var i = 0; i < length; i++) {
    values2[i] = obj[_keys[i]];
  }
  return values2;
}
var init_values = __esm({
  "node_modules/underscore/modules/values.js"() {
    init_keys();
  }
});

// node_modules/underscore/modules/pairs.js
function pairs(obj) {
  var _keys = keys(obj);
  var length = _keys.length;
  var pairs2 = Array(length);
  for (var i = 0; i < length; i++) {
    pairs2[i] = [_keys[i], obj[_keys[i]]];
  }
  return pairs2;
}
var init_pairs = __esm({
  "node_modules/underscore/modules/pairs.js"() {
    init_keys();
  }
});

// node_modules/underscore/modules/invert.js
function invert(obj) {
  var result2 = {};
  var _keys = keys(obj);
  for (var i = 0, length = _keys.length; i < length; i++) {
    result2[obj[_keys[i]]] = _keys[i];
  }
  return result2;
}
var init_invert = __esm({
  "node_modules/underscore/modules/invert.js"() {
    init_keys();
  }
});

// node_modules/underscore/modules/functions.js
function functions(obj) {
  var names = [];
  for (var key in obj) {
    if (isFunction_default(obj[key])) names.push(key);
  }
  return names.sort();
}
var init_functions = __esm({
  "node_modules/underscore/modules/functions.js"() {
    init_isFunction();
  }
});

// node_modules/underscore/modules/_createAssigner.js
function createAssigner(keysFunc, defaults) {
  return function(obj) {
    var length = arguments.length;
    if (defaults) obj = Object(obj);
    if (length < 2 || obj == null) return obj;
    for (var index = 1; index < length; index++) {
      var source = arguments[index], keys2 = keysFunc(source), l = keys2.length;
      for (var i = 0; i < l; i++) {
        var key = keys2[i];
        if (!defaults || obj[key] === void 0) obj[key] = source[key];
      }
    }
    return obj;
  };
}
var init_createAssigner = __esm({
  "node_modules/underscore/modules/_createAssigner.js"() {
  }
});

// node_modules/underscore/modules/extend.js
var extend_default;
var init_extend = __esm({
  "node_modules/underscore/modules/extend.js"() {
    init_createAssigner();
    init_allKeys();
    extend_default = createAssigner(allKeys);
  }
});

// node_modules/underscore/modules/extendOwn.js
var extendOwn_default;
var init_extendOwn = __esm({
  "node_modules/underscore/modules/extendOwn.js"() {
    init_createAssigner();
    init_keys();
    extendOwn_default = createAssigner(keys);
  }
});

// node_modules/underscore/modules/defaults.js
var defaults_default;
var init_defaults = __esm({
  "node_modules/underscore/modules/defaults.js"() {
    init_createAssigner();
    init_allKeys();
    defaults_default = createAssigner(allKeys, true);
  }
});

// node_modules/underscore/modules/_baseCreate.js
function ctor() {
  return function() {
  };
}
function baseCreate(prototype) {
  if (!isObject(prototype)) return {};
  if (nativeCreate) return nativeCreate(prototype);
  var Ctor = ctor();
  Ctor.prototype = prototype;
  var result2 = new Ctor();
  Ctor.prototype = null;
  return result2;
}
var init_baseCreate = __esm({
  "node_modules/underscore/modules/_baseCreate.js"() {
    init_isObject();
    init_setup();
  }
});

// node_modules/underscore/modules/create.js
function create(prototype, props) {
  var result2 = baseCreate(prototype);
  if (props) extendOwn_default(result2, props);
  return result2;
}
var init_create = __esm({
  "node_modules/underscore/modules/create.js"() {
    init_baseCreate();
    init_extendOwn();
  }
});

// node_modules/underscore/modules/clone.js
function clone(obj) {
  if (!isObject(obj)) return obj;
  return isArray_default(obj) ? obj.slice() : extend_default({}, obj);
}
var init_clone = __esm({
  "node_modules/underscore/modules/clone.js"() {
    init_isObject();
    init_isArray();
    init_extend();
  }
});

// node_modules/underscore/modules/tap.js
function tap(obj, interceptor) {
  interceptor(obj);
  return obj;
}
var init_tap = __esm({
  "node_modules/underscore/modules/tap.js"() {
  }
});

// node_modules/underscore/modules/toPath.js
function toPath(path) {
  return isArray_default(path) ? path : [path];
}
var init_toPath = __esm({
  "node_modules/underscore/modules/toPath.js"() {
    init_underscore();
    init_isArray();
    _.toPath = toPath;
  }
});

// node_modules/underscore/modules/_toPath.js
function toPath2(path) {
  return _.toPath(path);
}
var init_toPath2 = __esm({
  "node_modules/underscore/modules/_toPath.js"() {
    init_underscore();
    init_toPath();
  }
});

// node_modules/underscore/modules/_deepGet.js
function deepGet(obj, path) {
  var length = path.length;
  for (var i = 0; i < length; i++) {
    if (obj == null) return void 0;
    obj = obj[path[i]];
  }
  return length ? obj : void 0;
}
var init_deepGet = __esm({
  "node_modules/underscore/modules/_deepGet.js"() {
  }
});

// node_modules/underscore/modules/get.js
function get(object2, path, defaultValue) {
  var value = deepGet(object2, toPath2(path));
  return isUndefined(value) ? defaultValue : value;
}
var init_get = __esm({
  "node_modules/underscore/modules/get.js"() {
    init_toPath2();
    init_deepGet();
    init_isUndefined();
  }
});

// node_modules/underscore/modules/has.js
function has2(obj, path) {
  path = toPath2(path);
  var length = path.length;
  for (var i = 0; i < length; i++) {
    var key = path[i];
    if (!has(obj, key)) return false;
    obj = obj[key];
  }
  return !!length;
}
var init_has2 = __esm({
  "node_modules/underscore/modules/has.js"() {
    init_has();
    init_toPath2();
  }
});

// node_modules/underscore/modules/identity.js
function identity(value) {
  return value;
}
var init_identity = __esm({
  "node_modules/underscore/modules/identity.js"() {
  }
});

// node_modules/underscore/modules/matcher.js
function matcher(attrs) {
  attrs = extendOwn_default({}, attrs);
  return function(obj) {
    return isMatch(obj, attrs);
  };
}
var init_matcher = __esm({
  "node_modules/underscore/modules/matcher.js"() {
    init_extendOwn();
    init_isMatch();
  }
});

// node_modules/underscore/modules/property.js
function property(path) {
  path = toPath2(path);
  return function(obj) {
    return deepGet(obj, path);
  };
}
var init_property = __esm({
  "node_modules/underscore/modules/property.js"() {
    init_deepGet();
    init_toPath2();
  }
});

// node_modules/underscore/modules/_optimizeCb.js
function optimizeCb(func, context, argCount) {
  if (context === void 0) return func;
  switch (argCount == null ? 3 : argCount) {
    case 1:
      return function(value) {
        return func.call(context, value);
      };
    // The 2-argument case is omitted because we’re not using it.
    case 3:
      return function(value, index, collection) {
        return func.call(context, value, index, collection);
      };
    case 4:
      return function(accumulator, value, index, collection) {
        return func.call(context, accumulator, value, index, collection);
      };
  }
  return function() {
    return func.apply(context, arguments);
  };
}
var init_optimizeCb = __esm({
  "node_modules/underscore/modules/_optimizeCb.js"() {
  }
});

// node_modules/underscore/modules/_baseIteratee.js
function baseIteratee(value, context, argCount) {
  if (value == null) return identity;
  if (isFunction_default(value)) return optimizeCb(value, context, argCount);
  if (isObject(value) && !isArray_default(value)) return matcher(value);
  return property(value);
}
var init_baseIteratee = __esm({
  "node_modules/underscore/modules/_baseIteratee.js"() {
    init_identity();
    init_isFunction();
    init_isObject();
    init_isArray();
    init_matcher();
    init_property();
    init_optimizeCb();
  }
});

// node_modules/underscore/modules/iteratee.js
function iteratee(value, context) {
  return baseIteratee(value, context, Infinity);
}
var init_iteratee = __esm({
  "node_modules/underscore/modules/iteratee.js"() {
    init_underscore();
    init_baseIteratee();
    _.iteratee = iteratee;
  }
});

// node_modules/underscore/modules/_cb.js
function cb(value, context, argCount) {
  if (_.iteratee !== iteratee) return _.iteratee(value, context);
  return baseIteratee(value, context, argCount);
}
var init_cb = __esm({
  "node_modules/underscore/modules/_cb.js"() {
    init_underscore();
    init_baseIteratee();
    init_iteratee();
  }
});

// node_modules/underscore/modules/mapObject.js
function mapObject(obj, iteratee2, context) {
  iteratee2 = cb(iteratee2, context);
  var _keys = keys(obj), length = _keys.length, results = {};
  for (var index = 0; index < length; index++) {
    var currentKey = _keys[index];
    results[currentKey] = iteratee2(obj[currentKey], currentKey, obj);
  }
  return results;
}
var init_mapObject = __esm({
  "node_modules/underscore/modules/mapObject.js"() {
    init_cb();
    init_keys();
  }
});

// node_modules/underscore/modules/noop.js
function noop() {
}
var init_noop = __esm({
  "node_modules/underscore/modules/noop.js"() {
  }
});

// node_modules/underscore/modules/propertyOf.js
function propertyOf(obj) {
  if (obj == null) return noop;
  return function(path) {
    return get(obj, path);
  };
}
var init_propertyOf = __esm({
  "node_modules/underscore/modules/propertyOf.js"() {
    init_noop();
    init_get();
  }
});

// node_modules/underscore/modules/times.js
function times(n, iteratee2, context) {
  var accum = Array(Math.max(0, n));
  iteratee2 = optimizeCb(iteratee2, context, 1);
  for (var i = 0; i < n; i++) accum[i] = iteratee2(i);
  return accum;
}
var init_times = __esm({
  "node_modules/underscore/modules/times.js"() {
    init_optimizeCb();
  }
});

// node_modules/underscore/modules/random.js
function random(min2, max2) {
  if (max2 == null) {
    max2 = min2;
    min2 = 0;
  }
  return min2 + Math.floor(Math.random() * (max2 - min2 + 1));
}
var init_random = __esm({
  "node_modules/underscore/modules/random.js"() {
  }
});

// node_modules/underscore/modules/now.js
var now_default;
var init_now = __esm({
  "node_modules/underscore/modules/now.js"() {
    now_default = Date.now || function() {
      return (/* @__PURE__ */ new Date()).getTime();
    };
  }
});

// node_modules/underscore/modules/_createEscaper.js
function createEscaper(map2) {
  var escaper = function(match) {
    return map2[match];
  };
  var source = "(?:" + keys(map2).join("|") + ")";
  var testRegexp = RegExp(source);
  var replaceRegexp = RegExp(source, "g");
  return function(string) {
    string = string == null ? "" : "" + string;
    return testRegexp.test(string) ? string.replace(replaceRegexp, escaper) : string;
  };
}
var init_createEscaper = __esm({
  "node_modules/underscore/modules/_createEscaper.js"() {
    init_keys();
  }
});

// node_modules/underscore/modules/_escapeMap.js
var escapeMap_default;
var init_escapeMap = __esm({
  "node_modules/underscore/modules/_escapeMap.js"() {
    escapeMap_default = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#x27;",
      "`": "&#x60;"
    };
  }
});

// node_modules/underscore/modules/escape.js
var escape_default;
var init_escape = __esm({
  "node_modules/underscore/modules/escape.js"() {
    init_createEscaper();
    init_escapeMap();
    escape_default = createEscaper(escapeMap_default);
  }
});

// node_modules/underscore/modules/_unescapeMap.js
var unescapeMap_default;
var init_unescapeMap = __esm({
  "node_modules/underscore/modules/_unescapeMap.js"() {
    init_invert();
    init_escapeMap();
    unescapeMap_default = invert(escapeMap_default);
  }
});

// node_modules/underscore/modules/unescape.js
var unescape_default;
var init_unescape = __esm({
  "node_modules/underscore/modules/unescape.js"() {
    init_createEscaper();
    init_unescapeMap();
    unescape_default = createEscaper(unescapeMap_default);
  }
});

// node_modules/underscore/modules/templateSettings.js
var templateSettings_default;
var init_templateSettings = __esm({
  "node_modules/underscore/modules/templateSettings.js"() {
    init_underscore();
    templateSettings_default = _.templateSettings = {
      evaluate: /<%([\s\S]+?)%>/g,
      interpolate: /<%=([\s\S]+?)%>/g,
      escape: /<%-([\s\S]+?)%>/g
    };
  }
});

// node_modules/underscore/modules/template.js
function escapeChar(match) {
  return "\\" + escapes[match];
}
function template(text, settings, oldSettings) {
  if (!settings && oldSettings) settings = oldSettings;
  settings = defaults_default({}, settings, _.templateSettings);
  var matcher2 = RegExp([
    (settings.escape || noMatch).source,
    (settings.interpolate || noMatch).source,
    (settings.evaluate || noMatch).source
  ].join("|") + "|$", "g");
  var index = 0;
  var source = "__p+='";
  text.replace(matcher2, function(match, escape, interpolate, evaluate, offset) {
    source += text.slice(index, offset).replace(escapeRegExp, escapeChar);
    index = offset + match.length;
    if (escape) {
      source += "'+\n((__t=(" + escape + "))==null?'':_.escape(__t))+\n'";
    } else if (interpolate) {
      source += "'+\n((__t=(" + interpolate + "))==null?'':__t)+\n'";
    } else if (evaluate) {
      source += "';\n" + evaluate + "\n__p+='";
    }
    return match;
  });
  source += "';\n";
  var argument = settings.variable;
  if (argument) {
    if (!bareIdentifier.test(argument)) throw new Error(
      "variable is not a bare identifier: " + argument
    );
  } else {
    source = "with(obj||{}){\n" + source + "}\n";
    argument = "obj";
  }
  source = "var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n" + source + "return __p;\n";
  var render2;
  try {
    render2 = new Function(argument, "_", source);
  } catch (e) {
    e.source = source;
    throw e;
  }
  var template2 = function(data) {
    return render2.call(this, data, _);
  };
  template2.source = "function(" + argument + "){\n" + source + "}";
  return template2;
}
var noMatch, escapes, escapeRegExp, bareIdentifier;
var init_template = __esm({
  "node_modules/underscore/modules/template.js"() {
    init_defaults();
    init_underscore();
    init_templateSettings();
    noMatch = /(.)^/;
    escapes = {
      "'": "'",
      "\\": "\\",
      "\r": "r",
      "\n": "n",
      "\u2028": "u2028",
      "\u2029": "u2029"
    };
    escapeRegExp = /\\|'|\r|\n|\u2028|\u2029/g;
    bareIdentifier = /^\s*(\w|\$)+\s*$/;
  }
});

// node_modules/underscore/modules/result.js
function result(obj, path, fallback) {
  path = toPath2(path);
  var length = path.length;
  if (!length) {
    return isFunction_default(fallback) ? fallback.call(obj) : fallback;
  }
  for (var i = 0; i < length; i++) {
    var prop = obj == null ? void 0 : obj[path[i]];
    if (prop === void 0) {
      prop = fallback;
      i = length;
    }
    obj = isFunction_default(prop) ? prop.call(obj) : prop;
  }
  return obj;
}
var init_result = __esm({
  "node_modules/underscore/modules/result.js"() {
    init_isFunction();
    init_toPath2();
  }
});

// node_modules/underscore/modules/uniqueId.js
function uniqueId(prefix) {
  var id = ++idCounter + "";
  return prefix ? prefix + id : id;
}
var idCounter;
var init_uniqueId = __esm({
  "node_modules/underscore/modules/uniqueId.js"() {
    idCounter = 0;
  }
});

// node_modules/underscore/modules/chain.js
function chain(obj) {
  var instance = _(obj);
  instance._chain = true;
  return instance;
}
var init_chain = __esm({
  "node_modules/underscore/modules/chain.js"() {
    init_underscore();
  }
});

// node_modules/underscore/modules/_executeBound.js
function executeBound(sourceFunc, boundFunc, context, callingContext, args) {
  if (!(callingContext instanceof boundFunc)) return sourceFunc.apply(context, args);
  var self2 = baseCreate(sourceFunc.prototype);
  var result2 = sourceFunc.apply(self2, args);
  if (isObject(result2)) return result2;
  return self2;
}
var init_executeBound = __esm({
  "node_modules/underscore/modules/_executeBound.js"() {
    init_baseCreate();
    init_isObject();
  }
});

// node_modules/underscore/modules/partial.js
var partial, partial_default;
var init_partial = __esm({
  "node_modules/underscore/modules/partial.js"() {
    init_restArguments();
    init_executeBound();
    init_underscore();
    partial = restArguments(function(func, boundArgs) {
      var placeholder = partial.placeholder;
      var bound = function() {
        var position = 0, length = boundArgs.length;
        var args = Array(length);
        for (var i = 0; i < length; i++) {
          args[i] = boundArgs[i] === placeholder ? arguments[position++] : boundArgs[i];
        }
        while (position < arguments.length) args.push(arguments[position++]);
        return executeBound(func, bound, this, this, args);
      };
      return bound;
    });
    partial.placeholder = _;
    partial_default = partial;
  }
});

// node_modules/underscore/modules/bind.js
var bind_default;
var init_bind = __esm({
  "node_modules/underscore/modules/bind.js"() {
    init_restArguments();
    init_isFunction();
    init_executeBound();
    bind_default = restArguments(function(func, context, args) {
      if (!isFunction_default(func)) throw new TypeError("Bind must be called on a function");
      var bound = restArguments(function(callArgs) {
        return executeBound(func, bound, context, this, args.concat(callArgs));
      });
      return bound;
    });
  }
});

// node_modules/underscore/modules/_isArrayLike.js
var isArrayLike_default;
var init_isArrayLike = __esm({
  "node_modules/underscore/modules/_isArrayLike.js"() {
    init_createSizePropertyCheck();
    init_getLength();
    isArrayLike_default = createSizePropertyCheck(getLength_default);
  }
});

// node_modules/underscore/modules/_flatten.js
function flatten(input, depth, strict) {
  if (!depth && depth !== 0) depth = Infinity;
  var output = [], idx = 0, i = 0, length = getLength_default(input) || 0, stack = [];
  while (true) {
    if (i >= length) {
      if (!stack.length) break;
      var frame = stack.pop();
      i = frame.i;
      input = frame.v;
      length = getLength_default(input);
      continue;
    }
    var value = input[i++];
    if (stack.length >= depth) {
      output[idx++] = value;
    } else if (isArrayLike_default(value) && (isArray_default(value) || isArguments_default(value))) {
      stack.push({ i, v: input });
      i = 0;
      input = value;
      length = getLength_default(input);
    } else if (!strict) {
      output[idx++] = value;
    }
  }
  return output;
}
var init_flatten = __esm({
  "node_modules/underscore/modules/_flatten.js"() {
    init_getLength();
    init_isArrayLike();
    init_isArray();
    init_isArguments();
  }
});

// node_modules/underscore/modules/bindAll.js
var bindAll_default;
var init_bindAll = __esm({
  "node_modules/underscore/modules/bindAll.js"() {
    init_restArguments();
    init_flatten();
    init_bind();
    bindAll_default = restArguments(function(obj, keys2) {
      keys2 = flatten(keys2, false, false);
      var index = keys2.length;
      if (index < 1) throw new Error("bindAll must be passed function names");
      while (index--) {
        var key = keys2[index];
        obj[key] = bind_default(obj[key], obj);
      }
      return obj;
    });
  }
});

// node_modules/underscore/modules/memoize.js
function memoize(func, hasher) {
  var memoize2 = function(key) {
    var cache = memoize2.cache;
    var address = "" + (hasher ? hasher.apply(this, arguments) : key);
    if (!has(cache, address)) cache[address] = func.apply(this, arguments);
    return cache[address];
  };
  memoize2.cache = {};
  return memoize2;
}
var init_memoize = __esm({
  "node_modules/underscore/modules/memoize.js"() {
    init_has();
  }
});

// node_modules/underscore/modules/delay.js
var delay_default;
var init_delay = __esm({
  "node_modules/underscore/modules/delay.js"() {
    init_restArguments();
    delay_default = restArguments(function(func, wait, args) {
      return setTimeout(function() {
        return func.apply(null, args);
      }, wait);
    });
  }
});

// node_modules/underscore/modules/defer.js
var defer_default;
var init_defer = __esm({
  "node_modules/underscore/modules/defer.js"() {
    init_partial();
    init_delay();
    init_underscore();
    defer_default = partial_default(delay_default, _, 1);
  }
});

// node_modules/underscore/modules/throttle.js
function throttle(func, wait, options) {
  var timeout, context, args, result2;
  var previous = 0;
  if (!options) options = {};
  var later = function() {
    previous = options.leading === false ? 0 : now_default();
    timeout = null;
    result2 = func.apply(context, args);
    if (!timeout) context = args = null;
  };
  var throttled = function() {
    var _now = now_default();
    if (!previous && options.leading === false) previous = _now;
    var remaining = wait - (_now - previous);
    context = this;
    args = arguments;
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = _now;
      result2 = func.apply(context, args);
      if (!timeout) context = args = null;
    } else if (!timeout && options.trailing !== false) {
      timeout = setTimeout(later, remaining);
    }
    return result2;
  };
  throttled.cancel = function() {
    clearTimeout(timeout);
    previous = 0;
    timeout = context = args = null;
  };
  return throttled;
}
var init_throttle = __esm({
  "node_modules/underscore/modules/throttle.js"() {
    init_now();
  }
});

// node_modules/underscore/modules/debounce.js
function debounce(func, wait, immediate) {
  var timeout, previous, args, result2, context;
  var later = function() {
    var passed = now_default() - previous;
    if (wait > passed) {
      timeout = setTimeout(later, wait - passed);
    } else {
      timeout = null;
      if (!immediate) result2 = func.apply(context, args);
      if (!timeout) args = context = null;
    }
  };
  var debounced = restArguments(function(_args) {
    context = this;
    args = _args;
    previous = now_default();
    if (!timeout) {
      timeout = setTimeout(later, wait);
      if (immediate) result2 = func.apply(context, args);
    }
    return result2;
  });
  debounced.cancel = function() {
    clearTimeout(timeout);
    timeout = args = context = null;
  };
  return debounced;
}
var init_debounce = __esm({
  "node_modules/underscore/modules/debounce.js"() {
    init_restArguments();
    init_now();
  }
});

// node_modules/underscore/modules/wrap.js
function wrap(func, wrapper) {
  return partial_default(wrapper, func);
}
var init_wrap = __esm({
  "node_modules/underscore/modules/wrap.js"() {
    init_partial();
  }
});

// node_modules/underscore/modules/negate.js
function negate(predicate) {
  return function() {
    return !predicate.apply(this, arguments);
  };
}
var init_negate = __esm({
  "node_modules/underscore/modules/negate.js"() {
  }
});

// node_modules/underscore/modules/compose.js
function compose() {
  var args = arguments;
  var start = args.length - 1;
  return function() {
    var i = start;
    var result2 = args[start].apply(this, arguments);
    while (i--) result2 = args[i].call(this, result2);
    return result2;
  };
}
var init_compose = __esm({
  "node_modules/underscore/modules/compose.js"() {
  }
});

// node_modules/underscore/modules/after.js
function after(times2, func) {
  return function() {
    if (--times2 < 1) {
      return func.apply(this, arguments);
    }
  };
}
var init_after = __esm({
  "node_modules/underscore/modules/after.js"() {
  }
});

// node_modules/underscore/modules/before.js
function before(times2, func) {
  var memo;
  return function() {
    if (--times2 > 0) {
      memo = func.apply(this, arguments);
    }
    if (times2 <= 1) func = null;
    return memo;
  };
}
var init_before = __esm({
  "node_modules/underscore/modules/before.js"() {
  }
});

// node_modules/underscore/modules/once.js
var once_default;
var init_once = __esm({
  "node_modules/underscore/modules/once.js"() {
    init_partial();
    init_before();
    once_default = partial_default(before, 2);
  }
});

// node_modules/underscore/modules/findKey.js
function findKey(obj, predicate, context) {
  predicate = cb(predicate, context);
  var _keys = keys(obj), key;
  for (var i = 0, length = _keys.length; i < length; i++) {
    key = _keys[i];
    if (predicate(obj[key], key, obj)) return key;
  }
}
var init_findKey = __esm({
  "node_modules/underscore/modules/findKey.js"() {
    init_cb();
    init_keys();
  }
});

// node_modules/underscore/modules/_createPredicateIndexFinder.js
function createPredicateIndexFinder(dir) {
  return function(array, predicate, context) {
    predicate = cb(predicate, context);
    var length = getLength_default(array);
    var index = dir > 0 ? 0 : length - 1;
    for (; index >= 0 && index < length; index += dir) {
      if (predicate(array[index], index, array)) return index;
    }
    return -1;
  };
}
var init_createPredicateIndexFinder = __esm({
  "node_modules/underscore/modules/_createPredicateIndexFinder.js"() {
    init_cb();
    init_getLength();
  }
});

// node_modules/underscore/modules/findIndex.js
var findIndex_default;
var init_findIndex = __esm({
  "node_modules/underscore/modules/findIndex.js"() {
    init_createPredicateIndexFinder();
    findIndex_default = createPredicateIndexFinder(1);
  }
});

// node_modules/underscore/modules/findLastIndex.js
var findLastIndex_default;
var init_findLastIndex = __esm({
  "node_modules/underscore/modules/findLastIndex.js"() {
    init_createPredicateIndexFinder();
    findLastIndex_default = createPredicateIndexFinder(-1);
  }
});

// node_modules/underscore/modules/sortedIndex.js
function sortedIndex(array, obj, iteratee2, context) {
  iteratee2 = cb(iteratee2, context, 1);
  var value = iteratee2(obj);
  var low = 0, high = getLength_default(array);
  while (low < high) {
    var mid = Math.floor((low + high) / 2);
    if (iteratee2(array[mid]) < value) low = mid + 1;
    else high = mid;
  }
  return low;
}
var init_sortedIndex = __esm({
  "node_modules/underscore/modules/sortedIndex.js"() {
    init_cb();
    init_getLength();
  }
});

// node_modules/underscore/modules/_createIndexFinder.js
function createIndexFinder(dir, predicateFind, sortedIndex2) {
  return function(array, item, idx) {
    var i = 0, length = getLength_default(array);
    if (typeof idx == "number") {
      if (dir > 0) {
        i = idx >= 0 ? idx : Math.max(idx + length, i);
      } else {
        length = idx >= 0 ? Math.min(idx + 1, length) : idx + length + 1;
      }
    } else if (sortedIndex2 && idx && length) {
      idx = sortedIndex2(array, item);
      return array[idx] === item ? idx : -1;
    }
    if (item !== item) {
      idx = predicateFind(slice.call(array, i, length), isNaN2);
      return idx >= 0 ? idx + i : -1;
    }
    for (idx = dir > 0 ? i : length - 1; idx >= 0 && idx < length; idx += dir) {
      if (array[idx] === item) return idx;
    }
    return -1;
  };
}
var init_createIndexFinder = __esm({
  "node_modules/underscore/modules/_createIndexFinder.js"() {
    init_getLength();
    init_setup();
    init_isNaN();
  }
});

// node_modules/underscore/modules/indexOf.js
var indexOf_default;
var init_indexOf = __esm({
  "node_modules/underscore/modules/indexOf.js"() {
    init_sortedIndex();
    init_findIndex();
    init_createIndexFinder();
    indexOf_default = createIndexFinder(1, findIndex_default, sortedIndex);
  }
});

// node_modules/underscore/modules/lastIndexOf.js
var lastIndexOf_default;
var init_lastIndexOf = __esm({
  "node_modules/underscore/modules/lastIndexOf.js"() {
    init_findLastIndex();
    init_createIndexFinder();
    lastIndexOf_default = createIndexFinder(-1, findLastIndex_default);
  }
});

// node_modules/underscore/modules/find.js
function find(obj, predicate, context) {
  var keyFinder = isArrayLike_default(obj) ? findIndex_default : findKey;
  var key = keyFinder(obj, predicate, context);
  if (key !== void 0 && key !== -1) return obj[key];
}
var init_find = __esm({
  "node_modules/underscore/modules/find.js"() {
    init_isArrayLike();
    init_findIndex();
    init_findKey();
  }
});

// node_modules/underscore/modules/findWhere.js
function findWhere(obj, attrs) {
  return find(obj, matcher(attrs));
}
var init_findWhere = __esm({
  "node_modules/underscore/modules/findWhere.js"() {
    init_find();
    init_matcher();
  }
});

// node_modules/underscore/modules/each.js
function each(obj, iteratee2, context) {
  iteratee2 = optimizeCb(iteratee2, context);
  var i, length;
  if (isArrayLike_default(obj)) {
    for (i = 0, length = obj.length; i < length; i++) {
      iteratee2(obj[i], i, obj);
    }
  } else {
    var _keys = keys(obj);
    for (i = 0, length = _keys.length; i < length; i++) {
      iteratee2(obj[_keys[i]], _keys[i], obj);
    }
  }
  return obj;
}
var init_each = __esm({
  "node_modules/underscore/modules/each.js"() {
    init_optimizeCb();
    init_isArrayLike();
    init_keys();
  }
});

// node_modules/underscore/modules/map.js
function map(obj, iteratee2, context) {
  iteratee2 = cb(iteratee2, context);
  var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length, results = Array(length);
  for (var index = 0; index < length; index++) {
    var currentKey = _keys ? _keys[index] : index;
    results[index] = iteratee2(obj[currentKey], currentKey, obj);
  }
  return results;
}
var init_map = __esm({
  "node_modules/underscore/modules/map.js"() {
    init_cb();
    init_isArrayLike();
    init_keys();
  }
});

// node_modules/underscore/modules/_createReduce.js
function createReduce(dir) {
  var reducer = function(obj, iteratee2, memo, initial2) {
    var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length, index = dir > 0 ? 0 : length - 1;
    if (!initial2) {
      memo = obj[_keys ? _keys[index] : index];
      index += dir;
    }
    for (; index >= 0 && index < length; index += dir) {
      var currentKey = _keys ? _keys[index] : index;
      memo = iteratee2(memo, obj[currentKey], currentKey, obj);
    }
    return memo;
  };
  return function(obj, iteratee2, memo, context) {
    var initial2 = arguments.length >= 3;
    return reducer(obj, optimizeCb(iteratee2, context, 4), memo, initial2);
  };
}
var init_createReduce = __esm({
  "node_modules/underscore/modules/_createReduce.js"() {
    init_isArrayLike();
    init_keys();
    init_optimizeCb();
  }
});

// node_modules/underscore/modules/reduce.js
var reduce_default;
var init_reduce = __esm({
  "node_modules/underscore/modules/reduce.js"() {
    init_createReduce();
    reduce_default = createReduce(1);
  }
});

// node_modules/underscore/modules/reduceRight.js
var reduceRight_default;
var init_reduceRight = __esm({
  "node_modules/underscore/modules/reduceRight.js"() {
    init_createReduce();
    reduceRight_default = createReduce(-1);
  }
});

// node_modules/underscore/modules/filter.js
function filter(obj, predicate, context) {
  var results = [];
  predicate = cb(predicate, context);
  each(obj, function(value, index, list) {
    if (predicate(value, index, list)) results.push(value);
  });
  return results;
}
var init_filter = __esm({
  "node_modules/underscore/modules/filter.js"() {
    init_cb();
    init_each();
  }
});

// node_modules/underscore/modules/reject.js
function reject(obj, predicate, context) {
  return filter(obj, negate(cb(predicate)), context);
}
var init_reject = __esm({
  "node_modules/underscore/modules/reject.js"() {
    init_filter();
    init_negate();
    init_cb();
  }
});

// node_modules/underscore/modules/every.js
function every(obj, predicate, context) {
  predicate = cb(predicate, context);
  var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length;
  for (var index = 0; index < length; index++) {
    var currentKey = _keys ? _keys[index] : index;
    if (!predicate(obj[currentKey], currentKey, obj)) return false;
  }
  return true;
}
var init_every = __esm({
  "node_modules/underscore/modules/every.js"() {
    init_cb();
    init_isArrayLike();
    init_keys();
  }
});

// node_modules/underscore/modules/some.js
function some(obj, predicate, context) {
  predicate = cb(predicate, context);
  var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length;
  for (var index = 0; index < length; index++) {
    var currentKey = _keys ? _keys[index] : index;
    if (predicate(obj[currentKey], currentKey, obj)) return true;
  }
  return false;
}
var init_some = __esm({
  "node_modules/underscore/modules/some.js"() {
    init_cb();
    init_isArrayLike();
    init_keys();
  }
});

// node_modules/underscore/modules/contains.js
function contains(obj, item, fromIndex, guard) {
  if (!isArrayLike_default(obj)) obj = values(obj);
  if (typeof fromIndex != "number" || guard) fromIndex = 0;
  return indexOf_default(obj, item, fromIndex) >= 0;
}
var init_contains = __esm({
  "node_modules/underscore/modules/contains.js"() {
    init_isArrayLike();
    init_values();
    init_indexOf();
  }
});

// node_modules/underscore/modules/invoke.js
var invoke_default;
var init_invoke = __esm({
  "node_modules/underscore/modules/invoke.js"() {
    init_restArguments();
    init_isFunction();
    init_map();
    init_deepGet();
    init_toPath2();
    invoke_default = restArguments(function(obj, path, args) {
      var contextPath, func;
      if (isFunction_default(path)) {
        func = path;
      } else {
        path = toPath2(path);
        contextPath = path.slice(0, -1);
        path = path[path.length - 1];
      }
      return map(obj, function(context) {
        var method = func;
        if (!method) {
          if (contextPath && contextPath.length) {
            context = deepGet(context, contextPath);
          }
          if (context == null) return void 0;
          method = context[path];
        }
        return method == null ? method : method.apply(context, args);
      });
    });
  }
});

// node_modules/underscore/modules/pluck.js
function pluck(obj, key) {
  return map(obj, property(key));
}
var init_pluck = __esm({
  "node_modules/underscore/modules/pluck.js"() {
    init_map();
    init_property();
  }
});

// node_modules/underscore/modules/where.js
function where(obj, attrs) {
  return filter(obj, matcher(attrs));
}
var init_where = __esm({
  "node_modules/underscore/modules/where.js"() {
    init_filter();
    init_matcher();
  }
});

// node_modules/underscore/modules/max.js
function max(obj, iteratee2, context) {
  var result2 = -Infinity, lastComputed = -Infinity, value, computed;
  if (iteratee2 == null || typeof iteratee2 == "number" && typeof obj[0] != "object" && obj != null) {
    obj = isArrayLike_default(obj) ? obj : values(obj);
    for (var i = 0, length = obj.length; i < length; i++) {
      value = obj[i];
      if (value != null && value > result2) {
        result2 = value;
      }
    }
  } else {
    iteratee2 = cb(iteratee2, context);
    each(obj, function(v, index, list) {
      computed = iteratee2(v, index, list);
      if (computed > lastComputed || computed === -Infinity && result2 === -Infinity) {
        result2 = v;
        lastComputed = computed;
      }
    });
  }
  return result2;
}
var init_max = __esm({
  "node_modules/underscore/modules/max.js"() {
    init_isArrayLike();
    init_values();
    init_cb();
    init_each();
  }
});

// node_modules/underscore/modules/min.js
function min(obj, iteratee2, context) {
  var result2 = Infinity, lastComputed = Infinity, value, computed;
  if (iteratee2 == null || typeof iteratee2 == "number" && typeof obj[0] != "object" && obj != null) {
    obj = isArrayLike_default(obj) ? obj : values(obj);
    for (var i = 0, length = obj.length; i < length; i++) {
      value = obj[i];
      if (value != null && value < result2) {
        result2 = value;
      }
    }
  } else {
    iteratee2 = cb(iteratee2, context);
    each(obj, function(v, index, list) {
      computed = iteratee2(v, index, list);
      if (computed < lastComputed || computed === Infinity && result2 === Infinity) {
        result2 = v;
        lastComputed = computed;
      }
    });
  }
  return result2;
}
var init_min = __esm({
  "node_modules/underscore/modules/min.js"() {
    init_isArrayLike();
    init_values();
    init_cb();
    init_each();
  }
});

// node_modules/underscore/modules/toArray.js
function toArray(obj) {
  if (!obj) return [];
  if (isArray_default(obj)) return slice.call(obj);
  if (isString_default(obj)) {
    return obj.match(reStrSymbol);
  }
  if (isArrayLike_default(obj)) return map(obj, identity);
  return values(obj);
}
var reStrSymbol;
var init_toArray = __esm({
  "node_modules/underscore/modules/toArray.js"() {
    init_isArray();
    init_setup();
    init_isString();
    init_isArrayLike();
    init_map();
    init_identity();
    init_values();
    reStrSymbol = /[^\ud800-\udfff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;
  }
});

// node_modules/underscore/modules/sample.js
function sample(obj, n, guard) {
  if (n == null || guard) {
    if (!isArrayLike_default(obj)) obj = values(obj);
    return obj[random(obj.length - 1)];
  }
  var sample2 = toArray(obj);
  var length = getLength_default(sample2);
  n = Math.max(Math.min(n, length), 0);
  var last2 = length - 1;
  for (var index = 0; index < n; index++) {
    var rand = random(index, last2);
    var temp = sample2[index];
    sample2[index] = sample2[rand];
    sample2[rand] = temp;
  }
  return sample2.slice(0, n);
}
var init_sample = __esm({
  "node_modules/underscore/modules/sample.js"() {
    init_isArrayLike();
    init_values();
    init_getLength();
    init_random();
    init_toArray();
  }
});

// node_modules/underscore/modules/shuffle.js
function shuffle(obj) {
  return sample(obj, Infinity);
}
var init_shuffle = __esm({
  "node_modules/underscore/modules/shuffle.js"() {
    init_sample();
  }
});

// node_modules/underscore/modules/sortBy.js
function sortBy(obj, iteratee2, context) {
  var index = 0;
  iteratee2 = cb(iteratee2, context);
  return pluck(map(obj, function(value, key, list) {
    return {
      value,
      index: index++,
      criteria: iteratee2(value, key, list)
    };
  }).sort(function(left, right) {
    var a = left.criteria;
    var b = right.criteria;
    if (a !== b) {
      if (a > b || a === void 0) return 1;
      if (a < b || b === void 0) return -1;
    }
    return left.index - right.index;
  }), "value");
}
var init_sortBy = __esm({
  "node_modules/underscore/modules/sortBy.js"() {
    init_cb();
    init_pluck();
    init_map();
  }
});

// node_modules/underscore/modules/_group.js
function group(behavior, partition) {
  return function(obj, iteratee2, context) {
    var result2 = partition ? [[], []] : {};
    iteratee2 = cb(iteratee2, context);
    each(obj, function(value, index) {
      var key = iteratee2(value, index, obj);
      behavior(result2, value, key);
    });
    return result2;
  };
}
var init_group = __esm({
  "node_modules/underscore/modules/_group.js"() {
    init_cb();
    init_each();
  }
});

// node_modules/underscore/modules/groupBy.js
var groupBy_default;
var init_groupBy = __esm({
  "node_modules/underscore/modules/groupBy.js"() {
    init_group();
    init_has();
    groupBy_default = group(function(result2, value, key) {
      if (has(result2, key)) result2[key].push(value);
      else result2[key] = [value];
    });
  }
});

// node_modules/underscore/modules/indexBy.js
var indexBy_default;
var init_indexBy = __esm({
  "node_modules/underscore/modules/indexBy.js"() {
    init_group();
    indexBy_default = group(function(result2, value, key) {
      result2[key] = value;
    });
  }
});

// node_modules/underscore/modules/countBy.js
var countBy_default;
var init_countBy = __esm({
  "node_modules/underscore/modules/countBy.js"() {
    init_group();
    init_has();
    countBy_default = group(function(result2, value, key) {
      if (has(result2, key)) result2[key]++;
      else result2[key] = 1;
    });
  }
});

// node_modules/underscore/modules/partition.js
var partition_default;
var init_partition = __esm({
  "node_modules/underscore/modules/partition.js"() {
    init_group();
    partition_default = group(function(result2, value, pass) {
      result2[pass ? 0 : 1].push(value);
    }, true);
  }
});

// node_modules/underscore/modules/size.js
function size(obj) {
  if (obj == null) return 0;
  return isArrayLike_default(obj) ? obj.length : keys(obj).length;
}
var init_size = __esm({
  "node_modules/underscore/modules/size.js"() {
    init_isArrayLike();
    init_keys();
  }
});

// node_modules/underscore/modules/_keyInObj.js
function keyInObj(value, key, obj) {
  return key in obj;
}
var init_keyInObj = __esm({
  "node_modules/underscore/modules/_keyInObj.js"() {
  }
});

// node_modules/underscore/modules/pick.js
var pick_default;
var init_pick = __esm({
  "node_modules/underscore/modules/pick.js"() {
    init_restArguments();
    init_isFunction();
    init_optimizeCb();
    init_allKeys();
    init_keyInObj();
    init_flatten();
    pick_default = restArguments(function(obj, keys2) {
      var result2 = {}, iteratee2 = keys2[0];
      if (obj == null) return result2;
      if (isFunction_default(iteratee2)) {
        if (keys2.length > 1) iteratee2 = optimizeCb(iteratee2, keys2[1]);
        keys2 = allKeys(obj);
      } else {
        iteratee2 = keyInObj;
        keys2 = flatten(keys2, false, false);
        obj = Object(obj);
      }
      for (var i = 0, length = keys2.length; i < length; i++) {
        var key = keys2[i];
        var value = obj[key];
        if (iteratee2(value, key, obj)) result2[key] = value;
      }
      return result2;
    });
  }
});

// node_modules/underscore/modules/omit.js
var omit_default;
var init_omit = __esm({
  "node_modules/underscore/modules/omit.js"() {
    init_restArguments();
    init_isFunction();
    init_negate();
    init_map();
    init_flatten();
    init_contains();
    init_pick();
    omit_default = restArguments(function(obj, keys2) {
      var iteratee2 = keys2[0], context;
      if (isFunction_default(iteratee2)) {
        iteratee2 = negate(iteratee2);
        if (keys2.length > 1) context = keys2[1];
      } else {
        keys2 = map(flatten(keys2, false, false), String);
        iteratee2 = function(value, key) {
          return !contains(keys2, key);
        };
      }
      return pick_default(obj, iteratee2, context);
    });
  }
});

// node_modules/underscore/modules/initial.js
function initial(array, n, guard) {
  return slice.call(array, 0, Math.max(0, array.length - (n == null || guard ? 1 : n)));
}
var init_initial = __esm({
  "node_modules/underscore/modules/initial.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/first.js
function first(array, n, guard) {
  if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
  if (n == null || guard) return array[0];
  return initial(array, array.length - n);
}
var init_first = __esm({
  "node_modules/underscore/modules/first.js"() {
    init_initial();
  }
});

// node_modules/underscore/modules/rest.js
function rest(array, n, guard) {
  return slice.call(array, n == null || guard ? 1 : n);
}
var init_rest = __esm({
  "node_modules/underscore/modules/rest.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/last.js
function last(array, n, guard) {
  if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
  if (n == null || guard) return array[array.length - 1];
  return rest(array, Math.max(0, array.length - n));
}
var init_last = __esm({
  "node_modules/underscore/modules/last.js"() {
    init_rest();
  }
});

// node_modules/underscore/modules/compact.js
function compact(array) {
  return filter(array, Boolean);
}
var init_compact = __esm({
  "node_modules/underscore/modules/compact.js"() {
    init_filter();
  }
});

// node_modules/underscore/modules/flatten.js
function flatten2(array, depth) {
  return flatten(array, depth, false);
}
var init_flatten2 = __esm({
  "node_modules/underscore/modules/flatten.js"() {
    init_flatten();
  }
});

// node_modules/underscore/modules/difference.js
var difference_default;
var init_difference = __esm({
  "node_modules/underscore/modules/difference.js"() {
    init_restArguments();
    init_flatten();
    init_filter();
    init_contains();
    difference_default = restArguments(function(array, rest2) {
      rest2 = flatten(rest2, true, true);
      return filter(array, function(value) {
        return !contains(rest2, value);
      });
    });
  }
});

// node_modules/underscore/modules/without.js
var without_default;
var init_without = __esm({
  "node_modules/underscore/modules/without.js"() {
    init_restArguments();
    init_difference();
    without_default = restArguments(function(array, otherArrays) {
      return difference_default(array, otherArrays);
    });
  }
});

// node_modules/underscore/modules/uniq.js
function uniq(array, isSorted, iteratee2, context) {
  if (!isBoolean(isSorted)) {
    context = iteratee2;
    iteratee2 = isSorted;
    isSorted = false;
  }
  if (iteratee2 != null) iteratee2 = cb(iteratee2, context);
  var result2 = [];
  var seen = [];
  for (var i = 0, length = getLength_default(array); i < length; i++) {
    var value = array[i], computed = iteratee2 ? iteratee2(value, i, array) : value;
    if (isSorted && !iteratee2) {
      if (!i || seen !== computed) result2.push(value);
      seen = computed;
    } else if (iteratee2) {
      if (!contains(seen, computed)) {
        seen.push(computed);
        result2.push(value);
      }
    } else if (!contains(result2, value)) {
      result2.push(value);
    }
  }
  return result2;
}
var init_uniq = __esm({
  "node_modules/underscore/modules/uniq.js"() {
    init_isBoolean();
    init_cb();
    init_getLength();
    init_contains();
  }
});

// node_modules/underscore/modules/union.js
var union_default;
var init_union = __esm({
  "node_modules/underscore/modules/union.js"() {
    init_restArguments();
    init_uniq();
    init_flatten();
    union_default = restArguments(function(arrays) {
      return uniq(flatten(arrays, true, true));
    });
  }
});

// node_modules/underscore/modules/intersection.js
function intersection(array) {
  var result2 = [];
  var argsLength = arguments.length;
  for (var i = 0, length = getLength_default(array); i < length; i++) {
    var item = array[i];
    if (contains(result2, item)) continue;
    var j;
    for (j = 1; j < argsLength; j++) {
      if (!contains(arguments[j], item)) break;
    }
    if (j === argsLength) result2.push(item);
  }
  return result2;
}
var init_intersection = __esm({
  "node_modules/underscore/modules/intersection.js"() {
    init_getLength();
    init_contains();
  }
});

// node_modules/underscore/modules/unzip.js
function unzip(array) {
  var length = array && max(array, getLength_default).length || 0;
  var result2 = Array(length);
  for (var index = 0; index < length; index++) {
    result2[index] = pluck(array, index);
  }
  return result2;
}
var init_unzip = __esm({
  "node_modules/underscore/modules/unzip.js"() {
    init_max();
    init_getLength();
    init_pluck();
  }
});

// node_modules/underscore/modules/zip.js
var zip_default;
var init_zip = __esm({
  "node_modules/underscore/modules/zip.js"() {
    init_restArguments();
    init_unzip();
    zip_default = restArguments(unzip);
  }
});

// node_modules/underscore/modules/object.js
function object(list, values2) {
  var result2 = {};
  for (var i = 0, length = getLength_default(list); i < length; i++) {
    if (values2) {
      result2[list[i]] = values2[i];
    } else {
      result2[list[i][0]] = list[i][1];
    }
  }
  return result2;
}
var init_object = __esm({
  "node_modules/underscore/modules/object.js"() {
    init_getLength();
  }
});

// node_modules/underscore/modules/range.js
function range(start, stop, step) {
  if (stop == null) {
    stop = start || 0;
    start = 0;
  }
  if (!step) {
    step = stop < start ? -1 : 1;
  }
  var length = Math.max(Math.ceil((stop - start) / step), 0);
  var range2 = Array(length);
  for (var idx = 0; idx < length; idx++, start += step) {
    range2[idx] = start;
  }
  return range2;
}
var init_range = __esm({
  "node_modules/underscore/modules/range.js"() {
  }
});

// node_modules/underscore/modules/chunk.js
function chunk(array, count) {
  if (count == null || count < 1) return [];
  var result2 = [];
  var i = 0, length = array.length;
  while (i < length) {
    result2.push(slice.call(array, i, i += count));
  }
  return result2;
}
var init_chunk = __esm({
  "node_modules/underscore/modules/chunk.js"() {
    init_setup();
  }
});

// node_modules/underscore/modules/_chainResult.js
function chainResult(instance, obj) {
  return instance._chain ? _(obj).chain() : obj;
}
var init_chainResult = __esm({
  "node_modules/underscore/modules/_chainResult.js"() {
    init_underscore();
  }
});

// node_modules/underscore/modules/mixin.js
function mixin(obj) {
  each(functions(obj), function(name) {
    var func = _[name] = obj[name];
    _.prototype[name] = function() {
      var args = [this._wrapped];
      push.apply(args, arguments);
      return chainResult(this, func.apply(_, args));
    };
  });
  return _;
}
var init_mixin = __esm({
  "node_modules/underscore/modules/mixin.js"() {
    init_underscore();
    init_each();
    init_functions();
    init_setup();
    init_chainResult();
  }
});

// node_modules/underscore/modules/underscore-array-methods.js
var underscore_array_methods_default;
var init_underscore_array_methods = __esm({
  "node_modules/underscore/modules/underscore-array-methods.js"() {
    init_underscore();
    init_each();
    init_setup();
    init_chainResult();
    each(["pop", "push", "reverse", "shift", "sort", "splice", "unshift"], function(name) {
      var method = ArrayProto[name];
      _.prototype[name] = function() {
        var obj = this._wrapped;
        if (obj != null) {
          method.apply(obj, arguments);
          if ((name === "shift" || name === "splice") && obj.length === 0) {
            delete obj[0];
          }
        }
        return chainResult(this, obj);
      };
    });
    each(["concat", "join", "slice"], function(name) {
      var method = ArrayProto[name];
      _.prototype[name] = function() {
        var obj = this._wrapped;
        if (obj != null) obj = method.apply(obj, arguments);
        return chainResult(this, obj);
      };
    });
    underscore_array_methods_default = _;
  }
});

// node_modules/underscore/modules/index.js
var modules_exports = {};
__export(modules_exports, {
  VERSION: () => VERSION,
  after: () => after,
  all: () => every,
  allKeys: () => allKeys,
  any: () => some,
  assign: () => extendOwn_default,
  before: () => before,
  bind: () => bind_default,
  bindAll: () => bindAll_default,
  chain: () => chain,
  chunk: () => chunk,
  clone: () => clone,
  collect: () => map,
  compact: () => compact,
  compose: () => compose,
  constant: () => constant,
  contains: () => contains,
  countBy: () => countBy_default,
  create: () => create,
  debounce: () => debounce,
  default: () => underscore_array_methods_default,
  defaults: () => defaults_default,
  defer: () => defer_default,
  delay: () => delay_default,
  detect: () => find,
  difference: () => difference_default,
  drop: () => rest,
  each: () => each,
  escape: () => escape_default,
  every: () => every,
  extend: () => extend_default,
  extendOwn: () => extendOwn_default,
  filter: () => filter,
  find: () => find,
  findIndex: () => findIndex_default,
  findKey: () => findKey,
  findLastIndex: () => findLastIndex_default,
  findWhere: () => findWhere,
  first: () => first,
  flatten: () => flatten2,
  foldl: () => reduce_default,
  foldr: () => reduceRight_default,
  forEach: () => each,
  functions: () => functions,
  get: () => get,
  groupBy: () => groupBy_default,
  has: () => has2,
  head: () => first,
  identity: () => identity,
  include: () => contains,
  includes: () => contains,
  indexBy: () => indexBy_default,
  indexOf: () => indexOf_default,
  initial: () => initial,
  inject: () => reduce_default,
  intersection: () => intersection,
  invert: () => invert,
  invoke: () => invoke_default,
  isArguments: () => isArguments_default,
  isArray: () => isArray_default,
  isArrayBuffer: () => isArrayBuffer_default,
  isBoolean: () => isBoolean,
  isDataView: () => isDataView_default,
  isDate: () => isDate_default,
  isElement: () => isElement,
  isEmpty: () => isEmpty,
  isEqual: () => isEqual,
  isError: () => isError_default,
  isFinite: () => isFinite2,
  isFunction: () => isFunction_default,
  isMap: () => isMap_default,
  isMatch: () => isMatch,
  isNaN: () => isNaN2,
  isNull: () => isNull,
  isNumber: () => isNumber_default,
  isObject: () => isObject,
  isRegExp: () => isRegExp_default,
  isSet: () => isSet_default,
  isString: () => isString_default,
  isSymbol: () => isSymbol_default,
  isTypedArray: () => isTypedArray_default,
  isUndefined: () => isUndefined,
  isWeakMap: () => isWeakMap_default,
  isWeakSet: () => isWeakSet_default,
  iteratee: () => iteratee,
  keys: () => keys,
  last: () => last,
  lastIndexOf: () => lastIndexOf_default,
  map: () => map,
  mapObject: () => mapObject,
  matcher: () => matcher,
  matches: () => matcher,
  max: () => max,
  memoize: () => memoize,
  methods: () => functions,
  min: () => min,
  mixin: () => mixin,
  negate: () => negate,
  noop: () => noop,
  now: () => now_default,
  object: () => object,
  omit: () => omit_default,
  once: () => once_default,
  pairs: () => pairs,
  partial: () => partial_default,
  partition: () => partition_default,
  pick: () => pick_default,
  pluck: () => pluck,
  property: () => property,
  propertyOf: () => propertyOf,
  random: () => random,
  range: () => range,
  reduce: () => reduce_default,
  reduceRight: () => reduceRight_default,
  reject: () => reject,
  rest: () => rest,
  restArguments: () => restArguments,
  result: () => result,
  sample: () => sample,
  select: () => filter,
  shuffle: () => shuffle,
  size: () => size,
  some: () => some,
  sortBy: () => sortBy,
  sortedIndex: () => sortedIndex,
  tail: () => rest,
  take: () => first,
  tap: () => tap,
  template: () => template,
  templateSettings: () => templateSettings_default,
  throttle: () => throttle,
  times: () => times,
  toArray: () => toArray,
  toPath: () => toPath,
  transpose: () => unzip,
  unescape: () => unescape_default,
  union: () => union_default,
  uniq: () => uniq,
  unique: () => uniq,
  uniqueId: () => uniqueId,
  unzip: () => unzip,
  values: () => values,
  where: () => where,
  without: () => without_default,
  wrap: () => wrap,
  zip: () => zip_default
});
var init_modules = __esm({
  "node_modules/underscore/modules/index.js"() {
    init_setup();
    init_restArguments();
    init_isObject();
    init_isNull();
    init_isUndefined();
    init_isBoolean();
    init_isElement();
    init_isString();
    init_isNumber();
    init_isDate();
    init_isRegExp();
    init_isError();
    init_isSymbol();
    init_isArrayBuffer();
    init_isDataView();
    init_isArray();
    init_isFunction();
    init_isArguments();
    init_isFinite();
    init_isNaN();
    init_isTypedArray();
    init_isEmpty();
    init_isMatch();
    init_isEqual();
    init_isMap();
    init_isWeakMap();
    init_isSet();
    init_isWeakSet();
    init_keys();
    init_allKeys();
    init_values();
    init_pairs();
    init_invert();
    init_functions();
    init_extend();
    init_extendOwn();
    init_defaults();
    init_create();
    init_clone();
    init_tap();
    init_get();
    init_has2();
    init_mapObject();
    init_identity();
    init_constant();
    init_noop();
    init_toPath();
    init_property();
    init_propertyOf();
    init_matcher();
    init_times();
    init_random();
    init_now();
    init_escape();
    init_unescape();
    init_templateSettings();
    init_template();
    init_result();
    init_uniqueId();
    init_chain();
    init_iteratee();
    init_partial();
    init_bind();
    init_bindAll();
    init_memoize();
    init_delay();
    init_defer();
    init_throttle();
    init_debounce();
    init_wrap();
    init_negate();
    init_compose();
    init_after();
    init_before();
    init_once();
    init_findKey();
    init_findIndex();
    init_findLastIndex();
    init_sortedIndex();
    init_indexOf();
    init_lastIndexOf();
    init_find();
    init_findWhere();
    init_each();
    init_map();
    init_reduce();
    init_reduceRight();
    init_filter();
    init_reject();
    init_every();
    init_some();
    init_contains();
    init_invoke();
    init_pluck();
    init_where();
    init_max();
    init_min();
    init_shuffle();
    init_sample();
    init_sortBy();
    init_groupBy();
    init_indexBy();
    init_countBy();
    init_partition();
    init_toArray();
    init_size();
    init_pick();
    init_omit();
    init_first();
    init_initial();
    init_last();
    init_rest();
    init_compact();
    init_flatten2();
    init_without();
    init_uniq();
    init_union();
    init_intersection();
    init_difference();
    init_unzip();
    init_zip();
    init_object();
    init_range();
    init_chunk();
    init_mixin();
    init_underscore_array_methods();
  }
});

// node_modules/underscore/modules/index-default.js
var _2, index_default_default;
var init_index_default = __esm({
  "node_modules/underscore/modules/index-default.js"() {
    init_modules();
    init_modules();
    _2 = mixin(modules_exports);
    _2._ = _2;
    index_default_default = _2;
  }
});

// node_modules/underscore/modules/index-all.js
var index_all_exports = {};
__export(index_all_exports, {
  VERSION: () => VERSION,
  after: () => after,
  all: () => every,
  allKeys: () => allKeys,
  any: () => some,
  assign: () => extendOwn_default,
  before: () => before,
  bind: () => bind_default,
  bindAll: () => bindAll_default,
  chain: () => chain,
  chunk: () => chunk,
  clone: () => clone,
  collect: () => map,
  compact: () => compact,
  compose: () => compose,
  constant: () => constant,
  contains: () => contains,
  countBy: () => countBy_default,
  create: () => create,
  debounce: () => debounce,
  default: () => index_default_default,
  defaults: () => defaults_default,
  defer: () => defer_default,
  delay: () => delay_default,
  detect: () => find,
  difference: () => difference_default,
  drop: () => rest,
  each: () => each,
  escape: () => escape_default,
  every: () => every,
  extend: () => extend_default,
  extendOwn: () => extendOwn_default,
  filter: () => filter,
  find: () => find,
  findIndex: () => findIndex_default,
  findKey: () => findKey,
  findLastIndex: () => findLastIndex_default,
  findWhere: () => findWhere,
  first: () => first,
  flatten: () => flatten2,
  foldl: () => reduce_default,
  foldr: () => reduceRight_default,
  forEach: () => each,
  functions: () => functions,
  get: () => get,
  groupBy: () => groupBy_default,
  has: () => has2,
  head: () => first,
  identity: () => identity,
  include: () => contains,
  includes: () => contains,
  indexBy: () => indexBy_default,
  indexOf: () => indexOf_default,
  initial: () => initial,
  inject: () => reduce_default,
  intersection: () => intersection,
  invert: () => invert,
  invoke: () => invoke_default,
  isArguments: () => isArguments_default,
  isArray: () => isArray_default,
  isArrayBuffer: () => isArrayBuffer_default,
  isBoolean: () => isBoolean,
  isDataView: () => isDataView_default,
  isDate: () => isDate_default,
  isElement: () => isElement,
  isEmpty: () => isEmpty,
  isEqual: () => isEqual,
  isError: () => isError_default,
  isFinite: () => isFinite2,
  isFunction: () => isFunction_default,
  isMap: () => isMap_default,
  isMatch: () => isMatch,
  isNaN: () => isNaN2,
  isNull: () => isNull,
  isNumber: () => isNumber_default,
  isObject: () => isObject,
  isRegExp: () => isRegExp_default,
  isSet: () => isSet_default,
  isString: () => isString_default,
  isSymbol: () => isSymbol_default,
  isTypedArray: () => isTypedArray_default,
  isUndefined: () => isUndefined,
  isWeakMap: () => isWeakMap_default,
  isWeakSet: () => isWeakSet_default,
  iteratee: () => iteratee,
  keys: () => keys,
  last: () => last,
  lastIndexOf: () => lastIndexOf_default,
  map: () => map,
  mapObject: () => mapObject,
  matcher: () => matcher,
  matches: () => matcher,
  max: () => max,
  memoize: () => memoize,
  methods: () => functions,
  min: () => min,
  mixin: () => mixin,
  negate: () => negate,
  noop: () => noop,
  now: () => now_default,
  object: () => object,
  omit: () => omit_default,
  once: () => once_default,
  pairs: () => pairs,
  partial: () => partial_default,
  partition: () => partition_default,
  pick: () => pick_default,
  pluck: () => pluck,
  property: () => property,
  propertyOf: () => propertyOf,
  random: () => random,
  range: () => range,
  reduce: () => reduce_default,
  reduceRight: () => reduceRight_default,
  reject: () => reject,
  rest: () => rest,
  restArguments: () => restArguments,
  result: () => result,
  sample: () => sample,
  select: () => filter,
  shuffle: () => shuffle,
  size: () => size,
  some: () => some,
  sortBy: () => sortBy,
  sortedIndex: () => sortedIndex,
  tail: () => rest,
  take: () => first,
  tap: () => tap,
  template: () => template,
  templateSettings: () => templateSettings_default,
  throttle: () => throttle,
  times: () => times,
  toArray: () => toArray,
  toPath: () => toPath,
  transpose: () => unzip,
  unescape: () => unescape_default,
  union: () => union_default,
  uniq: () => uniq,
  unique: () => uniq,
  uniqueId: () => uniqueId,
  unzip: () => unzip,
  values: () => values,
  where: () => where,
  without: () => without_default,
  wrap: () => wrap,
  zip: () => zip_default
});
var init_index_all = __esm({
  "node_modules/underscore/modules/index-all.js"() {
    init_index_default();
    init_modules();
  }
});

// node_modules/spin/spin.js
var require_spin = __commonJS({
  "node_modules/spin/spin.js"(exports, module) {
    var prefixes = ["webkit", "Moz", "ms", "O"];
    var animations = {};
    var useCssAnimations;
    function createEl(tag, prop) {
      var el = document.createElement(tag || "div");
      var n;
      for (n in prop) {
        el[n] = prop[n];
      }
      return el;
    }
    function ins(parent) {
      for (var i = 1, n = arguments.length; i < n; i++) {
        parent.appendChild(arguments[i]);
      }
      return parent;
    }
    var sheet = function() {
      var el = createEl("style");
      ins(document.getElementsByTagName("head")[0], el);
      return el.sheet || el.styleSheet;
    }();
    function addAnimation(alpha, trail, i, lines) {
      var name = ["opacity", trail, ~~(alpha * 100), i, lines].join("-");
      var start = 0.01 + i / lines * 100;
      var z = Math.max(1 - (1 - alpha) / trail * (100 - start), alpha);
      var prefix = useCssAnimations.substring(0, useCssAnimations.indexOf("Animation")).toLowerCase();
      var pre = prefix && "-" + prefix + "-" || "";
      if (!animations[name]) {
        sheet.insertRule(
          "@" + pre + "keyframes " + name + "{0%{opacity:" + z + "}" + start + "%{opacity:" + alpha + "}" + (start + 0.01) + "%{opacity:1}" + (start + trail) % 100 + "%{opacity:" + alpha + "}100%{opacity:" + z + "}}",
          0
        );
        animations[name] = 1;
      }
      return name;
    }
    function vendor(el, prop) {
      var s = el.style;
      var pp;
      var i;
      if (s[prop] !== void 0) return prop;
      prop = prop.charAt(0).toUpperCase() + prop.slice(1);
      for (i = 0; i < prefixes.length; i++) {
        pp = prefixes[i] + prop;
        if (s[pp] !== void 0) return pp;
      }
    }
    function css(el, prop) {
      for (var n in prop) {
        el.style[vendor(el, n) || n] = prop[n];
      }
      return el;
    }
    function merge(obj) {
      for (var i = 1; i < arguments.length; i++) {
        var def = arguments[i];
        for (var n in def) {
          if (obj[n] === void 0) obj[n] = def[n];
        }
      }
      return obj;
    }
    function pos(el) {
      var o = { x: el.offsetLeft, y: el.offsetTop };
      while (el = el.offsetParent) {
        o.x += el.offsetLeft;
        o.y += el.offsetTop;
      }
      return o;
    }
    var defaults = {
      lines: 12,
      // The number of lines to draw
      length: 7,
      // The length of each line
      width: 5,
      // The line thickness
      radius: 10,
      // The radius of the inner circle
      rotate: 0,
      // rotation offset
      color: "#000",
      // #rgb or #rrggbb
      speed: 1,
      // Rounds per second
      trail: 100,
      // Afterglow percentage
      opacity: 1 / 4,
      // Opacity of the lines
      fps: 20,
      // Frames per second when using setTimeout()
      zIndex: 2e9,
      // Use a high z-index by default
      className: "spinner",
      // CSS class to assign to the element
      top: "auto",
      // center vertically
      left: "auto"
      // center horizontally
    };
    var Spinner = function Spinner2(o) {
      if (!this.spin) return new Spinner2(o);
      this.opts = merge(o || {}, Spinner2.defaults, defaults);
    };
    Spinner.defaults = {};
    merge(Spinner.prototype, {
      spin: function(target) {
        this.stop();
        var self2 = this;
        var o = self2.opts;
        var el = self2.el = css(createEl(0, { className: o.className }), { position: "relative", zIndex: o.zIndex });
        var mid = o.radius + o.length + o.width;
        var ep;
        var tp;
        if (target) {
          target.insertBefore(el, target.firstChild || null);
          tp = pos(target);
          ep = pos(el);
          css(el, {
            left: (o.left == "auto" ? tp.x - ep.x + (target.offsetWidth >> 1) : o.left + mid) + "px",
            top: (o.top == "auto" ? tp.y - ep.y + (target.offsetHeight >> 1) : o.top + mid) + "px"
          });
        }
        el.setAttribute("aria-role", "progressbar");
        self2.lines(el, self2.opts);
        if (!useCssAnimations) {
          var i = 0;
          var fps = o.fps;
          var f = fps / o.speed;
          var ostep = (1 - o.opacity) / (f * o.trail / 100);
          var astep = f / o.lines;
          !function anim() {
            i++;
            for (var s = o.lines; s; s--) {
              var alpha = Math.max(1 - (i + s * astep) % f * ostep, o.opacity);
              self2.opacity(el, o.lines - s, alpha, o);
            }
            self2.timeout = self2.el && setTimeout(anim, ~~(1e3 / fps));
          }();
        }
        return self2;
      },
      stop: function() {
        var el = this.el;
        if (el) {
          clearTimeout(this.timeout);
          if (el.parentNode) el.parentNode.removeChild(el);
          this.el = void 0;
        }
        return this;
      },
      lines: function(el, o) {
        var i = 0;
        var seg;
        function fill(color, shadow) {
          return css(createEl(), {
            position: "absolute",
            width: o.length + o.width + "px",
            height: o.width + "px",
            background: color,
            boxShadow: shadow,
            transformOrigin: "left",
            transform: "rotate(" + ~~(360 / o.lines * i + o.rotate) + "deg) translate(" + o.radius + "px,0)",
            borderRadius: (o.width >> 1) + "px"
          });
        }
        for (; i < o.lines; i++) {
          seg = css(createEl(), {
            position: "absolute",
            top: 1 + ~(o.width / 2) + "px",
            transform: o.hwaccel ? "translate3d(0,0,0)" : "",
            opacity: o.opacity,
            animation: useCssAnimations && addAnimation(o.opacity, o.trail, i, o.lines) + " " + 1 / o.speed + "s linear infinite"
          });
          if (o.shadow) ins(seg, css(fill("#000", "0 0 4px #000"), { top: "2px" }));
          ins(el, ins(seg, fill(o.color, "0 0 1px rgba(0,0,0,.1)")));
        }
        return el;
      },
      opacity: function(el, i, val) {
        if (i < el.childNodes.length) el.childNodes[i].style.opacity = val;
      }
    });
    !function() {
      function vml(tag, attr) {
        return createEl("<" + tag + ' xmlns="urn:schemas-microsoft.com:vml" class="spin-vml">', attr);
      }
      var s = css(createEl("group"), { behavior: "url(#default#VML)" });
      if (!vendor(s, "transform") && s.adj) {
        sheet.addRule(".spin-vml", "behavior:url(#default#VML)");
        Spinner.prototype.lines = function(el, o) {
          var r = o.length + o.width;
          var s2 = 2 * r;
          function grp() {
            return css(vml("group", { coordsize: s2 + " " + s2, coordorigin: -r + " " + -r }), { width: s2, height: s2 });
          }
          var margin = -(o.width + o.length) * 2 + "px";
          var g = css(grp(), { position: "absolute", top: margin, left: margin });
          var i;
          function seg(i2, dx, filter2) {
            ins(
              g,
              ins(
                css(grp(), { rotation: 360 / o.lines * i2 + "deg", left: ~~dx }),
                ins(
                  css(vml("roundrect", { arcsize: 1 }), {
                    width: r,
                    height: o.width,
                    left: o.radius,
                    top: -o.width >> 1,
                    filter: filter2
                  }),
                  vml("fill", { color: o.color, opacity: o.opacity }),
                  vml("stroke", { opacity: 0 })
                  // transparent stroke to fix color bleeding upon opacity change
                )
              )
            );
          }
          if (o.shadow) {
            for (i = 1; i <= o.lines; i++) {
              seg(i, -2, "progid:DXImageTransform.Microsoft.Blur(pixelradius=2,makeshadow=1,shadowopacity=.3)");
            }
          }
          for (i = 1; i <= o.lines; i++) seg(i);
          return ins(el, g);
        };
        Spinner.prototype.opacity = function(el, i, val, o) {
          var c = el.firstChild;
          o = o.shadow && o.lines || 0;
          if (c && i + o < c.childNodes.length) {
            c = c.childNodes[i + o];
            c = c && c.firstChild;
            c = c && c.firstChild;
            if (c) c.opacity = val;
          }
        };
      } else {
        useCssAnimations = vendor(s, "animation");
      }
    }();
    module.exports = Spinner;
  }
});

// node_modules/sigplot/js/common.js
var require_common = __commonJS({
  "node_modules/sigplot/js/common.js"(exports, module) {
    (function() {
      module.exports = {};
      if (window.ArrayBuffer) {
        if (!ArrayBuffer.prototype.slice) {
          ArrayBuffer.prototype.slice = function(start, end) {
            var that = new Uint8Array(this);
            if (end === void 0) {
              end = that.length;
            }
            var result2 = new ArrayBuffer(end - start);
            var resultArray = new Uint8Array(result2);
            for (var i = 0; i < resultArray.length; i++) {
              resultArray[i] = that[i + start];
            }
            return result2;
          };
        }
        if (!ArrayBuffer["isView"]) {
          ArrayBuffer.isView = function(a) {
            return a !== null && typeof a === "object" && a["buffer"] instanceof ArrayBuffer;
          };
        }
      }
      window.requestAnimFrame = function(callback) {
        return window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame || function(callback2) {
          return window.setTimeout(callback2, 1e3 / 60);
        };
      }();
      window.cancelAnimFrame = function(callback) {
        return window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.oCancelAnimationFrame || window.msCanelAnimationFrame || function(timeoutID) {
          window.clearTimeout(timeoutID);
        };
      }();
      module.exports.dashOn = function(ctx, on, off) {
        if (ctx.setLineDash) {
          ctx.setLineDash([on, off]);
          return true;
        } else if (ctx.mozDash !== void 0) {
          ctx.mozDash = [on, off];
          return true;
        } else if (ctx.webkitLineDash && ctx.webkitLineDash.length === 0) {
          ctx.webkitLineDash = [on, off];
          return true;
        }
        return false;
      };
      module.exports.dashOff = function(ctx) {
        if (ctx.setLineDash) {
          ctx.setLineDash([]);
        } else if (ctx.mozDash) {
          ctx.mozDash = null;
        } else if (ctx.webkitLineDash) {
          ctx.webkitLineDash = [];
        }
      };
      module.exports.getKeyCode = function(e) {
        e = window.event || e;
        e = e.charCode || e.keyCode;
        return e;
      };
      module.exports.setKeypressHandler = function(handler) {
        if (window.addEventListener) {
          window.addEventListener("keypress", handler, false);
        } else if (window.attachEvent) {
          window.attachEvent("onkeypress", handler);
        }
      };
      if (!String.prototype.endsWith) {
        String.prototype.endsWith = function(search, this_len) {
          if (this_len === void 0 || this_len > this.length) {
            this_len = this.length;
          }
          return this.substring(this_len - search.length, this_len) === search;
        };
      }
      if (!Uint8Array.prototype.slice) {
        Object.defineProperty(Uint8Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Int8Array.prototype.slice) {
        Object.defineProperty(Int8Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Int16Array.prototype.slice) {
        Object.defineProperty(Int16Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Int32Array.prototype.slice) {
        Object.defineProperty(Int32Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Float32Array.prototype.slice) {
        Object.defineProperty(Float32Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Float64Array.prototype.slice) {
        Object.defineProperty(Float64Array.prototype, "slice", {
          value: Array.prototype.slice
        });
      }
      if (!Array.isArray) {
        Array.isArray = function(obj) {
          return Object.prototype.toString.call(obj) === "[object Array]";
        };
      }
      if (!window.Float64Array) {
        window.Float64Array = function() {
          return window.Float64Array || function(buffer, byteOffset, length) {
            if (!(buffer instanceof ArrayBuffer)) {
              throw "Invalid type";
            }
            var dv = new DataView(buffer);
            var b = [];
            var maxlength = (buffer.byteLength - byteOffset) / 8;
            if (length === void 0) {
              b.length = maxlength;
            } else {
              b.length = Math.min(length, maxlength);
            }
            for (var i = 0; i < b.length; i++) {
              b[i] = dv.getFloat64(i * 8 + byteOffset, true);
            }
            b.subarray = function(begin, end) {
              return b.slice(begin, end);
            };
            return b;
          };
        }();
      }
      if (!ArrayBuffer.transfer) {
        ArrayBuffer.transfer = function(source, length) {
          if (!(source instanceof ArrayBuffer)) {
            throw new TypeError("Source must be an instance of ArrayBuffer");
          }
          if (length <= source.byteLength) {
            return source.slice(0, length);
          }
          var sourceView = new Uint8Array(source), destView = new Uint8Array(new ArrayBuffer(length));
          destView.set(sourceView);
          return destView.buffer;
        };
      }
      (function() {
        var f = function() {
        };
        if (!window.console) {
          window.console = {
            log: f,
            info: f,
            warn: f,
            debug: f,
            error: f
          };
        }
        if (new Int8Array([0, 1, 0]).subarray(1).subarray(1)[0]) {
          var subarray = function(begin, end) {
            if (arguments.length === 0) {
              begin = 0;
              end = this.length;
            } else {
              if (begin < 0) {
                begin += this.length;
              }
              begin = Math.max(0, Math.min(this.length, begin));
              if (arguments.length === 1) {
                end = this.length;
              } else {
                if (end < 0) {
                  end += this.length;
                }
                end = Math.max(begin, Math.min(this.length, end));
              }
            }
            var byteOffset = this.byteOffset + begin * this.BYTES_PER_ELEMENT;
            return new this.constructor(this.buffer, byteOffset, end - begin);
          };
          var typedArrays = [
            Int8Array,
            Uint8Array,
            Int16Array,
            Uint16Array,
            Int32Array,
            Uint32Array,
            Float32Array,
            Float64Array
          ];
          typedArrays.forEach(function(cls) {
            cls.prototype.subarray = subarray;
          });
        }
      })();
      (function(window2, document2) {
        var prefix = "", _addEventListener, onwheel, support;
        if (window2.addEventListener) {
          _addEventListener = "addEventListener";
        } else {
          _addEventListener = "attachEvent";
          prefix = "on";
        }
        support = "onwheel" in document2.createElement("div") ? "wheel" : (
          // Modern browsers support "wheel"
          document2.onmousewheel !== void 0 ? "mousewheel" : (
            // Webkit and IE support at least "mousewheel"
            "DOMMouseScroll"
          )
        );
        window2.addWheelListener = function(elem, callback, useCapture) {
          _addWheelListener(elem, support, callback, useCapture);
          if (support === "DOMMouseScroll") {
            _addWheelListener(elem, "MozMousePixelScroll", callback, useCapture);
          }
        };
        function _addWheelListener(elem, eventName, callback, useCapture) {
          elem[_addEventListener](prefix + eventName, support === "wheel" ? callback : function(originalEvent) {
            !originalEvent && (originalEvent = window2.event);
            var event2 = {
              // keep a ref to the original event object
              originalEvent,
              target: originalEvent.target || originalEvent.srcElement,
              type: "wheel",
              deltaMode: originalEvent.type === "MozMousePixelScroll" ? 0 : 1,
              deltaX: 0,
              delatZ: 0,
              preventDefault: function() {
                originalEvent.preventDefault ? originalEvent.preventDefault() : originalEvent.returnValue = false;
              }
            };
            if (support === "mousewheel") {
              event2.deltaY = -1 / 40 * originalEvent.wheelDelta;
              originalEvent.wheelDeltaX && (event2.deltaX = -1 / 40 * originalEvent.wheelDeltaX);
            } else {
              event2.deltaY = originalEvent.detail;
            }
            return callback(event2);
          }, { capture: useCapture || false, passive: false });
        }
      })(window, document);
      if (!window.Proxy) {
        (function() {
          function l() {
            function n(a) {
              return a ? "object" === typeof a || "function" === typeof a : false;
            }
            var p = null;
            var g = function(a, b) {
              function f() {
              }
              if (!n(a) || !n(b)) throw new TypeError("Cannot create proxy with a non-object as target or handler");
              p = function() {
                f = function(a2) {
                  throw new TypeError("Cannot perform '" + a2 + "' on a proxy that has been revoked");
                };
              };
              var e = b;
              b = { get: null, set: null, apply: null, construct: null };
              for (var k in e) {
                if (!(k in b)) throw new TypeError("Proxy polyfill does not support trap '" + k + "'");
                b[k] = e[k];
              }
              "function" === typeof e && (b.apply = e.apply.bind(e));
              var c = this, g2 = false, q = false;
              "function" === typeof a ? (c = function() {
                var h = this && this.constructor === c, d = Array.prototype.slice.call(arguments);
                f(h ? "construct" : "apply");
                return h && b.construct ? b.construct.call(this, a, d) : !h && b.apply ? b.apply(a, this, d) : h ? (d.unshift(a), new (a.bind.apply(a, d))()) : a.apply(this, d);
              }, g2 = true) : a instanceof Array && (c = [], q = true);
              var r = b.get ? function(a2) {
                f("get");
                return b.get(this, a2, c);
              } : function(a2) {
                f("get");
                return this[a2];
              }, v = b.set ? function(a2, d) {
                f("set");
                b.set(
                  this,
                  a2,
                  d,
                  c
                );
              } : function(a2, b2) {
                f("set");
                this[a2] = b2;
              }, t = {};
              Object.getOwnPropertyNames(a).forEach(function(b2) {
                if (!((g2 || q) && b2 in c)) {
                  var d = { enumerable: !!Object.getOwnPropertyDescriptor(a, b2).enumerable, get: r.bind(a, b2), set: v.bind(a, b2) };
                  Object.defineProperty(c, b2, d);
                  t[b2] = true;
                }
              });
              e = true;
              Object.setPrototypeOf ? Object.setPrototypeOf(c, Object.getPrototypeOf(a)) : c.__proto__ ? c.__proto__ = a.__proto__ : e = false;
              if (b.get || !e) for (var m in a) t[m] || Object.defineProperty(c, m, { get: r.bind(a, m) });
              Object.seal(a);
              Object.seal(c);
              return c;
            };
            g.revocable = function(a, b) {
              return { proxy: new g(a, b), revoke: p };
            };
            return g;
          }
          ;
          var u = "undefined" !== typeof process && "[object process]" === {}.toString.call(process) || "undefined" !== typeof navigator && "ReactNative" === navigator.product ? global : self;
          u.Proxy || (u.Proxy = l(), u.Proxy.revocable = u.Proxy.revocable);
        })();
      }
      module.exports.update = function update(dst, src) {
        for (var prop in src) {
          var val = src[prop];
          if (typeof val === "object") {
            update(dst[prop], val);
          } else {
            dst[prop] = val;
          }
        }
        return dst;
      };
      module.exports.debounce = function debounce2(func, wait, immediate) {
        var timeout;
        return function() {
          var context = this, args = arguments;
          var later = function() {
            timeout = null;
            if (!immediate) {
              func.apply(context, args);
            }
          };
          var callNow = immediate && !timeout;
          clearTimeout(timeout);
          timeout = setTimeout(later, wait);
          if (callNow) {
            func.apply(context, args);
          }
        };
      };
      module.exports.uuidv4 = function uuidv4() {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
          var r = Math.random() * 16 | 0, v = c === "x" ? r : r & 3 | 8;
          return v.toString(16);
        });
      };
    })();
  }
});

// node_modules/sigfile/dist/sigfile.js
var require_sigfile = __commonJS({
  "node_modules/sigfile/dist/sigfile.js"(exports, module) {
    !function(t, e) {
      "object" == typeof exports && "object" == typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define([], e) : "object" == typeof exports ? exports.sigfile = e() : t.sigfile = e();
    }(window, function() {
      return function(t) {
        var e = {};
        function n(r) {
          if (e[r]) return e[r].exports;
          var i = e[r] = { i: r, l: false, exports: {} };
          return t[r].call(i.exports, i, i.exports, n), i.l = true, i.exports;
        }
        return n.m = t, n.c = e, n.d = function(t2, e2, r) {
          n.o(t2, e2) || Object.defineProperty(t2, e2, { enumerable: true, get: r });
        }, n.r = function(t2) {
          "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
        }, n.t = function(t2, e2) {
          if (1 & e2 && (t2 = n(t2)), 8 & e2) return t2;
          if (4 & e2 && "object" == typeof t2 && t2 && t2.__esModule) return t2;
          var r = /* @__PURE__ */ Object.create(null);
          if (n.r(r), Object.defineProperty(r, "default", { enumerable: true, value: t2 }), 2 & e2 && "string" != typeof t2) for (var i in t2) n.d(r, i, function(e3) {
            return t2[e3];
          }.bind(null, i));
          return r;
        }, n.n = function(t2) {
          var e2 = t2 && t2.__esModule ? function() {
            return t2.default;
          } : function() {
            return t2;
          };
          return n.d(e2, "a", e2), e2;
        }, n.o = function(t2, e2) {
          return Object.prototype.hasOwnProperty.call(t2, e2);
        }, n.p = "", n(n.s = 1);
      }([function(t) {
        t.exports = JSON.parse('{"a":"0.1.9"}');
      }, function(t, e, n) {
        t.exports = n(2);
      }, function(t, e, n) {
        "use strict";
        n.r(e), n.d(e, "bluefile", function() {
          return r;
        }), n.d(e, "matfile", function() {
          return i;
        }), n.d(e, "version", function() {
          return j.a;
        });
        var r = {};
        n.r(r), n.d(r, "BlueHeader", function() {
          return w;
        }), n.d(r, "BlueFileReader", function() {
          return I;
        });
        var i = {};
        function a(t2, e2) {
          for (var n2 = 0; n2 < e2.length; n2++) {
            var r2 = e2[n2];
            r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(t2, r2.key, r2);
          }
        }
        n.r(i), n.d(i, "MatHeader", function() {
          return C;
        }), n.d(i, "MatFileReader", function() {
          return L;
        });
        var o = function() {
          function t2(e3) {
            return function(t3, e4) {
              if (!(t3 instanceof e4)) throw new TypeError("Cannot call a class as a function");
            }(this, t2), e3 instanceof ArrayBuffer || "number" != typeof e3 ? (this.buffer = e3, this.u8 = new Uint8Array(e3)) : (this.buffer = new ArrayBuffer(e3 / 8), this.u8 = new Uint8Array(this.buffer)), new Proxy(this, { get: function(t3, e4) {
              return t3[e4] ? t3[e4] : t3.getBit(e4);
            }, set: function(t3, e4, n3) {
              var r3 = parseInt(e4);
              return !isNaN(r3) && (t3.setBit(e4, n3), true);
            } });
          }
          var e2, n2, r2;
          return e2 = t2, (n2 = [{ key: "set", value: function(t3) {
            this.setArray(t3);
          } }, { key: "getBit", value: function(t3) {
            return this.u8[t3 >> 3] >> 7 - (7 & t3) & 1;
          } }, { key: "setBit", value: function(t3, e3) {
            var n3 = 7 & t3;
            e3 ? this.u8[t3 >> 3] |= 128 >> n3 : this.u8[t3 >> 3] &= ~(128 >> n3);
          } }, { key: "setArray", value: function(t3) {
            for (var e3 = t3.length, n3 = 0; n3 < e3; n3++) this.setBit(n3, t3[n3]);
          } }, { key: "subarray", value: function(t3, e3) {
            var n3 = [];
            t3 = (t3 = t3 || 0) < 0 ? 0 : t3, e3 = (e3 = e3 || this.length) > this.length ? this.length : e3;
            for (var r3 = t3; r3 < e3; r3++) n3.push(this.getBit(r3));
            return n3;
          } }, { key: "length", get: function() {
            return 8 * this.u8.byteLength;
          } }]) && a(e2.prototype, n2), r2 && a(e2, r2), t2;
        }();
        function s(t2, e2) {
          return function(t3) {
            if (Array.isArray(t3)) return t3;
          }(t2) || function(t3, e3) {
            if ("undefined" == typeof Symbol || !(Symbol.iterator in Object(t3))) return;
            var n2 = [], r2 = true, i2 = false, a2 = void 0;
            try {
              for (var o2, s2 = t3[Symbol.iterator](); !(r2 = (o2 = s2.next()).done) && (n2.push(o2.value), !e3 || n2.length !== e3); r2 = true) ;
            } catch (t4) {
              i2 = true, a2 = t4;
            } finally {
              try {
                r2 || null == s2.return || s2.return();
              } finally {
                if (i2) throw a2;
              }
            }
            return n2;
          }(t2, e2) || function(t3, e3) {
            if (!t3) return;
            if ("string" == typeof t3) return u(t3, e3);
            var n2 = Object.prototype.toString.call(t3).slice(8, -1);
            "Object" === n2 && t3.constructor && (n2 = t3.constructor.name);
            if ("Map" === n2 || "Set" === n2) return Array.from(n2);
            if ("Arguments" === n2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2)) return u(t3, e3);
          }(t2, e2) || function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }();
        }
        function u(t2, e2) {
          (null == e2 || e2 > t2.length) && (e2 = t2.length);
          for (var n2 = 0, r2 = new Array(e2); n2 < e2; n2++) r2[n2] = t2[n2];
          return r2;
        }
        function f() {
          var t2 = new ArrayBuffer(4), e2 = new Uint32Array(t2), n2 = new Uint8Array(t2);
          if (e2[0] = 3735928559, 239 === n2[0]) return "LE";
          if (222 === n2[0]) return "BE";
          throw new Error("unknown endianness");
        }
        function l(t2, e2, n2) {
          var r2 = Math.pow(2, 53), i2 = s(n2 ? [4, 0] : [0, 4], 2), a2 = i2[0], o2 = i2[1], u2 = t2.getInt32(e2 + a2, n2), f2 = t2.getInt32(e2 + o2, n2) + h(32) * u2;
          return f2 >= r2 ? (console.warn("Int is bigger than JS can represent."), 1 / 0) : f2;
        }
        function c(t2, e2) {
          var n2 = new Uint8Array(t2);
          return void 0 === c._applySupportsTypedArray && (c._applySupportsTypedArray = void 0 !== e2 ? e2 : function() {
            try {
              var t3 = new Uint8Array(new ArrayBuffer(4));
              if (t3[0] = 66, t3[1] = 76, t3[2] = 85, t3[3] = 69, "BLUE" !== String.fromCharCode.apply(null, t3)) return false;
            } catch (t4) {
              return false;
            }
            return true;
          }()), c._applySupportsTypedArray ? String.fromCharCode.apply(null, n2) : n2.reduce(function(t3, e3) {
            return t3 + String.fromCharCode(e3);
          }, "");
        }
        function h(t2) {
          return t2 >= 0 && t2 < 31 ? 1 << t2 : h[t2] || (h[t2] = Math.pow(2, t2));
        }
        function y(t2) {
          var e2 = document.createElement("a");
          return e2.href = t2, { source: t2, protocol: e2.protocol.replace(":", ""), host: e2.hostname, port: e2.port, query: e2.search, params: function() {
            for (var t3 = {}, n2 = e2.search.replace(/^\?/, "").split("&"), r2 = n2.length, i2 = 0; i2 < r2; i2++) if (n2[i2]) {
              var a2 = n2[i2].split("=");
              t3[a2[0]] = a2[1];
            }
            return t3;
          }(), file: (e2.pathname.match(/\/([^/?#]+)$/i) || [null, ""])[1], hash: e2.hash.replace("#", ""), path: e2.pathname.replace(/^([^/])/, "/$1"), relative: (e2.href.match(/tps?:\/\/[^/]+(.+)/) || [null, ""])[1], segments: e2.pathname.replace(/^\//, "").split("/") };
        }
        function p(t2, e2) {
          for (var n2 = 0; n2 < e2.length; n2++) {
            var r2 = e2[n2];
            r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(t2, r2.key, r2);
          }
        }
        var d = function() {
          function t2(e3, n3) {
            !function(t3, e4) {
              if (!(t3 instanceof e4)) throw new TypeError("Cannot call a class as a function");
            }(this, t2), this.header_class = e3, this.options = n3;
          }
          var e2, n2, r2;
          return e2 = t2, (n2 = [{ key: "_read", value: function(t3, e3, n3) {
            var r3 = this, i2 = new FileReader(), a2 = void 0 === t3.webkitSlice ? "slice" : "webkitSlice", o2 = n3 ? t3[a2](0, 512) : t3;
            i2.onloadend = /* @__PURE__ */ function(t4) {
              return function(n4) {
                if (n4.target.error) e3(null);
                else {
                  var a3 = i2.result, o3 = new r3.header_class(a3, r3.options);
                  o3.file = t4, o3.file_name = t4.name, e3(o3);
                }
              };
            }(t3), i2.readAsArrayBuffer(o2);
          } }, { key: "readheader", value: function(t3, e3) {
            this._read(t3, e3, true);
          } }, { key: "read", value: function(t3, e3) {
            this._read(t3, e3, false);
          } }, { key: "read_http", value: function(t3, e3) {
            var n3 = this, r3 = new XMLHttpRequest();
            return r3.open("GET", t3, true), r3.responseType = "arraybuffer", r3.overrideMimeType("text/plain; charset=x-user-defined"), r3.onload = function(i2) {
              if (4 !== r3.readyState || 200 !== r3.status && 0 !== r3.status) e3(null);
              else {
                var a2 = null;
                if (r3.response) {
                  a2 = r3.response;
                  var o2 = new n3.header_class(a2, n3.options), s2 = y(t3);
                  o2.file_name = s2.file, e3(o2);
                } else r3.responseText && function(t4, e4, n4) {
                  n4 = n4 || 1024;
                  var r4 = 0, i3 = new ArrayBuffer(t4.length), a3 = new Uint8Array(i3);
                  setTimeout(function o3() {
                    for (var s3 = r4 + n4; r4 < s3; r4++) a3[r4] = 255 & t4.charCodeAt(r4);
                    r4 >= t4.length ? e4(i3) : setTimeout(o3, 0);
                  }, 0);
                }(r3.responseText, function(r4) {
                  var i3 = new n3.header_class(r4, n3.options), a3 = y(t3);
                  i3.file_name = a3.file, e3(i3);
                });
              }
            }, r3.onerror = function(t4) {
              e3(null);
            }, r3.send(null), r3;
          } }]) && p(e2.prototype, n2), r2 && p(e2, r2), t2;
        }();
        function m(t2, e2) {
          return (m = Object.setPrototypeOf || function(t3, e3) {
            return t3.__proto__ = e3, t3;
          })(t2, e2);
        }
        function v(t2, e2) {
          return !e2 || "object" !== A(e2) && "function" != typeof e2 ? function(t3) {
            if (void 0 === t3) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return t3;
          }(t2) : e2;
        }
        function b() {
          if ("undefined" == typeof Reflect || !Reflect.construct) return false;
          if (Reflect.construct.sham) return false;
          if ("function" == typeof Proxy) return true;
          try {
            return Date.prototype.toString.call(Reflect.construct(Date, [], function() {
            })), true;
          } catch (t2) {
            return false;
          }
        }
        function g(t2) {
          return (g = Object.setPrototypeOf ? Object.getPrototypeOf : function(t3) {
            return t3.__proto__ || Object.getPrototypeOf(t3);
          })(t2);
        }
        function A(t2) {
          return (A = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
            return typeof t3;
          } : function(t3) {
            return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
          })(t2);
        }
        function _3(t2, e2) {
          if (!(t2 instanceof e2)) throw new TypeError("Cannot call a class as a function");
        }
        function T(t2, e2) {
          for (var n2 = 0; n2 < e2.length; n2++) {
            var r2 = e2[n2];
            r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(t2, r2.key, r2);
          }
        }
        function S(t2, e2, n2) {
          return e2 in t2 ? Object.defineProperty(t2, e2, { value: n2, enumerable: true, configurable: true, writable: true }) : t2[e2] = n2, t2;
        }
        var w = function() {
          function t2(e3, n3) {
            if (_3(this, t2), void 0 === n3 && (n3 = {}), this.options = Object.assign({ ext_header_type: "dict" }, n3), this.buf = e3, null != this.buf) {
              this.setHeader();
              var r3 = this.data_start, i2 = this.data_start + this.data_size;
              this.setData(this.buf, r3, i2, this.littleEndianData);
            }
          }
          var e2, n2, r2;
          return e2 = t2, (n2 = [{ key: "setHeader", value: function() {
            var t3 = new DataView(this.buf);
            this.version = c(this.buf.slice(0, 4)), this.headrep = c(this.buf.slice(4, 8)), this.datarep = c(this.buf.slice(8, 12));
            var e3 = "EEEI" === this.headrep;
            this.littleEndianData = "EEEI" === this.datarep, this.ext_start = t3.getInt32(24, e3), this.ext_size = t3.getInt32(28, e3), this.type = t3.getUint32(48, e3), this.class = this.type / 1e3, this.format = c(this.buf.slice(52, 54)), this.timecode = t3.getFloat64(56, e3), 1 === this.class ? (this.xstart = t3.getFloat64(256, e3), this.xdelta = t3.getFloat64(264, e3), this.xunits = t3.getInt32(272, e3), this.yunits = t3.getInt32(296, e3), this.subsize = 1) : 2 === this.class && (this.xstart = t3.getFloat64(256, e3), this.xdelta = t3.getFloat64(264, e3), this.xunits = t3.getInt32(272, e3), this.subsize = t3.getInt32(276, e3), this.ystart = t3.getFloat64(280, e3), this.ydelta = t3.getFloat64(288, e3), this.yunits = t3.getInt32(296, e3)), this.data_start = t3.getFloat64(32, e3), this.data_size = t3.getFloat64(40, e3), this.ext_size && (this.ext_header = this.unpack_keywords(this.buf, this.ext_size, 512 * this.ext_start, e3));
          } }, { key: "setData", value: function(e3, n3, r3, i2) {
            void 0 === i2 && (i2 = "LE" === t2.ARRAY_BUFFER_ENDIANNESS), this.spa = t2._SPA[this.format[0]], this.bps = t2._BPS[this.format[1]], this.bpa = this.spa * this.bps, 1 === this.class ? this.ape = 1 : 2 === this.class && (this.ape = this.subsize), this.bpe = this.ape * this.bpa;
            var a2 = "LE" === t2.ARRAY_BUFFER_ENDIANNESS, o2 = "BE" === t2.ARRAY_BUFFER_ENDIANNESS;
            if (a2 && !i2 || o2 && this.littleEndianData) throw "Not supported ".concat(t2.ARRAY_BUFFER_ENDIANNESS, " ").concat(i2);
            if (e3) {
              if (n3 && r3) {
                var s2 = (r3 - n3) / this.bps;
                this.dview = this.createArray(e3, n3, s2);
              } else this.dview = this.createArray(e3);
              this.size = this.dview.length / (this.spa * this.ape);
            } else this.dview = this.createArray(null, null, this.size);
          } }, { key: "unpack_keywords", value: function(e3, n3, r3, i2) {
            var a2, o2, s2, u2, f2, l2, h2, y2, p2, d2 = [], m2 = {}, v2 = {}, b2 = 0;
            e3 = e3.slice(r3, e3.byteLength);
            var g2 = new DataView(e3);
            for (e3 = c(e3); b2 < n3; ) {
              if (p2 = b2 + 8, a2 = g2.getUint32(b2, i2), o2 = g2.getInt16(b2 + 4, i2), s2 = g2.getInt8(b2 + 6), u2 = e3.slice(b2 + 7, b2 + 8), y2 = p2 + (h2 = a2 - o2), f2 = e3.slice(y2, y2 + s2), "A" === u2) l2 = e3.slice(p2, p2 + h2);
              else {
                if (!t2._XM_TO_DATAVIEW[u2]) throw "Unsupported keyword format ".concat(u2, " for tag ").concat(f2);
                var _4 = t2._XM_TO_DATAVIEW[u2];
                l2 = "string" == typeof _4 ? g2[_4](p2, i2) : _4(g2, p2, i2);
              }
              void 0 === m2[f2] ? m2[f2] = 1 : (m2[f2]++, f2 = "" + f2 + m2[f2]), v2[f2] = l2, d2.push({ tag: f2, value: l2 }), b2 += a2;
            }
            var T2 = ["dict", "json", {}, "XMTable", "JSON", "DICT"], S2 = this.options.ext_header_type;
            if ("object" === A(S2) && null !== S2 && 0 === Object.keys(S2).length && S2.constructor === Object) return v2;
            for (var w2 in T2) if (T2[w2] === S2) return v2;
            return d2;
          } }, { key: "createArray", value: function(e3, n3, r3) {
            var i2, a2 = t2._XM_TO_TYPEDARRAY[this.format[1]];
            if (void 0 === a2) throw "unknown format ".concat(this.format[1]);
            if (void 0 === n3 && (n3 = 0), void 0 === r3 && (r3 = e3.length || e3.byteLength / t2._BPS[this.format[1]]), e3) if (Array.isArray(e3) && Array.isArray(e3[0])) i2 = new a2(e3 = [].concat.apply([], e3), n3, r3 = e3.length * e3[0].length);
            else if (Array.isArray(e3) && ArrayBuffer.isView(e3[0])) {
              i2 = new a2(r3 = e3.length * e3[0].length);
              for (var o2 = 0; o2 < e3.length; ++o2) i2.set(e3[o2], o2 * e3[0].length);
            } else i2 = new a2(e3, n3, r3);
            else i2 = new a2(r3);
            return i2;
          } }]) && T(e2.prototype, n2), r2 && T(e2, r2), t2;
        }();
        S(w, "ARRAY_BUFFER_ENDIANNESS", f()), S(w, "_SPA", { S: 1, C: 2, V: 3, Q: 4, M: 9, X: 10, T: 16, U: 1, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }), S(w, "_BPS", { P: 0.125, A: 1, O: 1, B: 1, I: 2, L: 4, X: 8, F: 4, D: 8 }), S(w, "_XM_TO_TYPEDARRAY", { P: o, A: null, O: Uint8Array, B: Int8Array, I: Int16Array, L: Int32Array, X: null, F: Float32Array, D: Float64Array }), S(w, "_XM_TO_DATAVIEW", { P: null, A: null, O: "getUint8", B: "getInt8", I: "getInt16", L: "getInt32", X: l, F: "getFloat32", D: "getFloat64" });
        var I = function(t2) {
          !function(t3, e3) {
            if ("function" != typeof e3 && null !== e3) throw new TypeError("Super expression must either be null or a function");
            t3.prototype = Object.create(e3 && e3.prototype, { constructor: { value: t3, writable: true, configurable: true } }), e3 && m(t3, e3);
          }(r2, t2);
          var e2, n2 = (e2 = r2, function() {
            var t3, n3 = g(e2);
            if (b()) {
              var r3 = g(this).constructor;
              t3 = Reflect.construct(n3, arguments, r3);
            } else t3 = n3.apply(this, arguments);
            return v(this, t3);
          });
          function r2(t3) {
            return _3(this, r2), n2.call(this, w, t3);
          }
          return r2;
        }(d);
        function E(t2) {
          return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
            return typeof t3;
          } : function(t3) {
            return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
          })(t2);
        }
        function O(t2, e2) {
          return (O = Object.setPrototypeOf || function(t3, e3) {
            return t3.__proto__ = e3, t3;
          })(t2, e2);
        }
        function N(t2, e2) {
          return !e2 || "object" !== E(e2) && "function" != typeof e2 ? function(t3) {
            if (void 0 === t3) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return t3;
          }(t2) : e2;
        }
        function U() {
          if ("undefined" == typeof Reflect || !Reflect.construct) return false;
          if (Reflect.construct.sham) return false;
          if ("function" == typeof Proxy) return true;
          try {
            return Date.prototype.toString.call(Reflect.construct(Date, [], function() {
            })), true;
          } catch (t2) {
            return false;
          }
        }
        function x(t2) {
          return (x = Object.setPrototypeOf ? Object.getPrototypeOf : function(t3) {
            return t3.__proto__ || Object.getPrototypeOf(t3);
          })(t2);
        }
        function B(t2, e2) {
          if (!(t2 instanceof e2)) throw new TypeError("Cannot call a class as a function");
        }
        function D(t2, e2) {
          for (var n2 = 0; n2 < e2.length; n2++) {
            var r2 = e2[n2];
            r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(t2, r2.key, r2);
          }
        }
        function R(t2, e2, n2) {
          return e2 in t2 ? Object.defineProperty(t2, e2, { value: n2, enumerable: true, configurable: true, writable: true }) : t2[e2] = n2, t2;
        }
        var C = function() {
          function t2(e3) {
            if (B(this, t2), this.file = null, this.file_name = null, this.buf = e3, null != this.buf) {
              var n3 = new DataView(this.buf);
              this.headerStr = c(this.buf.slice(t2.headerTextBegin - 1, t2.headerTextEnd)), this.datarep = c(this.buf.slice(t2.endianCharsBegin - 1, t2.endianCharsEnd));
              var r3 = "IM" === this.datarep, i2 = "IM" === this.datarep;
              this.headerList = this.headerStr.split(",").map(function(t3) {
                return t3.trim();
              }), this.matfile = this.headerList[0], this.platform = this.headerList[1], this.createdOn = this.headerList[2], this.subsystemOffset = c(this.buf.slice(t2.subsysOffsetBegin - 1, t2.subsysOffsetEnd)), this.version = n3.getUint16(t2.versionOffsetBegin - 1, r3), this.versionName = t2.versionNames[this.version], this.dataType = n3.getUint32(t2.firstDataTypeOffsetBegin - 1, r3), this.dataTypeName = t2.dataTypeNames[this.dataType].name, this.arraySize = n3.getUint32(t2.numBytesOffsetBegin - 1, r3);
              t2.numBytesOffsetEnd;
              var a2 = t2.numBytesOffsetEnd + 1, o2 = n3.getUint32(a2 - 1, r3), s2 = t2.dataTypeNames[o2].name, u2 = t2.dataTypeNames[o2].size;
              a2 += 4;
              this.getDataWithType(n3, s2, a2 - 1, i2);
              a2 += u2;
              var f2 = this.getDataWithType(n3, s2, a2 - 1, i2);
              a2 += u2;
              var l2 = 15 & f2;
              t2.arrayClassNames[l2];
              a2 += u2;
              var h2 = n3.getUint32(a2 - 1, i2);
              a2 += 4;
              var y2 = t2.dataTypeNames[h2].name, p2 = t2.dataTypeNames[h2].size;
              n3.getUint32(a2 - 1, i2);
              a2 += 4;
              var d2 = this.getDataWithType(n3, y2, a2 - 1, i2);
              a2 += p2, d2 > 1 && console.warn("Only 1D arrays are currently supported.");
              this.getDataWithType(n3, y2, a2 - 1, i2);
              a2 += u2;
              var m2 = n3.getUint32(a2 - 1, i2);
              a2 += 4;
              var v2 = 0, b2 = false;
              m2 > 15 && (m2 &= 255, b2 = true, v2 = n3.getUint16(a2 - 5, i2));
              var g2 = t2.dataTypeNames[m2].name;
              t2.dataTypeNames[m2].size;
              b2 || (v2 = this.getDataWithType(n3, g2, a2 - 1, i2), a2 += 4), a2 += v2 + (b2 ? (4 - v2 % 4) % 4 : (8 - v2 % 8) % 8), this.setData(this.buf, n3, a2, i2);
            }
          }
          var e2, n2, r2;
          return e2 = t2, (n2 = [{ key: "createArray", value: function(e3, n3, r3, i2) {
            var a2 = t2._MAT_TO_TYPEDARRAY[i2];
            if (void 0 === a2) throw "unknown type ".concat(i2);
            return void 0 === n3 && (n3 = 0), void 0 === r3 && (r3 = e3.length), new a2(e3, n3, r3);
          } }, { key: "getDataWithType", value: function(e3, n3, r3, i2) {
            var a2 = t2._MAT_TO_DATAVIEW[n3];
            if (void 0 === a2) throw "Type name ".concat(n3, " is not supported");
            return e3[a2](r3, i2);
          } }, { key: "setData", value: function(e3, n3, r3, i2) {
            var a2, o2 = n3.getUint32(r3 - 1, i2), s2 = false;
            o2 > 15 ? (o2 &= 255, s2 = true, a2 = n3.getUint16(r3 + 1, 2, i2)) : r3 += 4;
            var u2 = t2.dataTypeNames[o2].name, f2 = t2.dataTypeNames[o2].size;
            s2 || (a2 = n3.getUint32(r3 - 1, i2), s2 = false), r3 += 4, this.dview = this.createArray(e3, r3 - 1, a2 / f2, u2);
          } }]) && D(e2.prototype, n2), r2 && D(e2, r2), t2;
        }();
        R(C, "ARRAY_BUFFER_ENDIANNESS", f()), R(C, "versionNames", { 256: "MAT-file" }), R(C, "_MAT_TO_TYPEDARRAY", { miINT8: Int8Array, miUINT8: Uint8Array, miInt16: Int16Array, miUINT16: Uint16Array, miINT32: Int32Array, miUINT32: Uint32Array, miDOUBLE: Float64Array }), R(C, "_MAT_TO_DATAVIEW", { miINT8: "getInt8", miUINT8: "getUint8", miINT16: "getInt16", miUINT16: "getUint16", miINT32: "getInt32", miUINT32: "getUint32", miSINGLE: "getFloat32", miDOUBLE: "getFloat64", miINT64: l }), R(C, "dataTypeNames", { 1: { name: "miINT8", size: 1 }, 2: { name: "miUINT8", size: 1 }, 3: { name: "miINT16", size: 2 }, 4: { name: "miUINT16", size: 2 }, 5: { name: "miINT32", size: 4 }, 6: { name: "miUINT32", size: 4 }, 7: { name: "miSINGLE", size: 4 }, 9: { name: "miDOUBLE", size: 8 }, 12: { name: "miINT64", size: 8 }, 13: { name: "miUINT64", size: 8 }, 14: { name: "miMATRIX", size: null }, 15: { name: "miCOMPRESSED", size: null }, 16: { name: "miUTF8", size: null }, 17: { name: "miUTF16", size: null }, 18: { name: "miUTF32", size: null } }), R(C, "arrayClassNames", { 1: "mxCELL_CLASS", 2: "mxSTRUCT_CLASS", 3: "mxOBJECT_CLASS", 4: "mxCHAR_CLASS", 5: "mxSPARSE_CLASS", 6: "mxDOUBLE_CLASS", 7: "mxSINGLE_CLASS", 8: "mxINT8_CLASS", 9: "mxUINT8_CLASS", 10: "mxINT16_CLASS", 11: "mxUINT16_CLASS", 12: "mxINT32_CLASS", 13: "mxUINT32_CLASS", 14: "mxINT64_CLASS", 15: "mxUINT64_CLASS" }), R(C, "headerTextBegin", 1), R(C, "headerTextEnd", 116), R(C, "subsysOffsetBegin", 117), R(C, "subsysOffsetEnd", 124), R(C, "versionOffsetBegin", 125), R(C, "versionOffsetEnd", 126), R(C, "endianCharsBegin", 127), R(C, "endianCharsEnd", 128), R(C, "firstDataTypeOffsetBegin", 129), R(C, "firstDataTypeOffsetEnd", 132), R(C, "numBytesOffsetBegin", 133), R(C, "numBytesOffsetEnd", 136);
        var L = function(t2) {
          !function(t3, e3) {
            if ("function" != typeof e3 && null !== e3) throw new TypeError("Super expression must either be null or a function");
            t3.prototype = Object.create(e3 && e3.prototype, { constructor: { value: t3, writable: true, configurable: true } }), e3 && O(t3, e3);
          }(r2, t2);
          var e2, n2 = (e2 = r2, function() {
            var t3, n3 = x(e2);
            if (U()) {
              var r3 = x(this).constructor;
              t3 = Reflect.construct(n3, arguments, r3);
            } else t3 = n3.apply(this, arguments);
            return N(this, t3);
          });
          function r2(t3) {
            return B(this, r2), n2.call(this, t3, C);
          }
          return r2;
        }(d), j = n(0);
      }]);
    });
  }
});

// node_modules/loglevel/lib/loglevel.js
var require_loglevel = __commonJS({
  "node_modules/loglevel/lib/loglevel.js"(exports, module) {
    (function(root2, definition) {
      "use strict";
      if (typeof define === "function" && define.amd) {
        define(definition);
      } else if (typeof module === "object" && module.exports) {
        module.exports = definition();
      } else {
        root2.log = definition();
      }
    })(exports, function() {
      "use strict";
      var noop2 = function() {
      };
      var undefinedType = "undefined";
      var isIE = typeof window !== undefinedType && typeof window.navigator !== undefinedType && /Trident\/|MSIE /.test(window.navigator.userAgent);
      var logMethods = [
        "trace",
        "debug",
        "info",
        "warn",
        "error"
      ];
      var _loggersByName = {};
      var defaultLogger = null;
      function bindMethod(obj, methodName) {
        var method = obj[methodName];
        if (typeof method.bind === "function") {
          return method.bind(obj);
        } else {
          try {
            return Function.prototype.bind.call(method, obj);
          } catch (e) {
            return function() {
              return Function.prototype.apply.apply(method, [obj, arguments]);
            };
          }
        }
      }
      function traceForIE() {
        if (console.log) {
          if (console.log.apply) {
            console.log.apply(console, arguments);
          } else {
            Function.prototype.apply.apply(console.log, [console, arguments]);
          }
        }
        if (console.trace) console.trace();
      }
      function realMethod(methodName) {
        if (methodName === "debug") {
          methodName = "log";
        }
        if (typeof console === undefinedType) {
          return false;
        } else if (methodName === "trace" && isIE) {
          return traceForIE;
        } else if (console[methodName] !== void 0) {
          return bindMethod(console, methodName);
        } else if (console.log !== void 0) {
          return bindMethod(console, "log");
        } else {
          return noop2;
        }
      }
      function replaceLoggingMethods() {
        var level = this.getLevel();
        for (var i = 0; i < logMethods.length; i++) {
          var methodName = logMethods[i];
          this[methodName] = i < level ? noop2 : this.methodFactory(methodName, level, this.name);
        }
        this.log = this.debug;
        if (typeof console === undefinedType && level < this.levels.SILENT) {
          return "No console available for logging";
        }
      }
      function enableLoggingWhenConsoleArrives(methodName) {
        return function() {
          if (typeof console !== undefinedType) {
            replaceLoggingMethods.call(this);
            this[methodName].apply(this, arguments);
          }
        };
      }
      function defaultMethodFactory(methodName, _level, _loggerName) {
        return realMethod(methodName) || enableLoggingWhenConsoleArrives.apply(this, arguments);
      }
      function Logger(name, factory) {
        var self2 = this;
        var inheritedLevel;
        var defaultLevel;
        var userLevel;
        var storageKey = "loglevel";
        if (typeof name === "string") {
          storageKey += ":" + name;
        } else if (typeof name === "symbol") {
          storageKey = void 0;
        }
        function persistLevelIfPossible(levelNum) {
          var levelName = (logMethods[levelNum] || "silent").toUpperCase();
          if (typeof window === undefinedType || !storageKey) return;
          try {
            window.localStorage[storageKey] = levelName;
            return;
          } catch (ignore) {
          }
          try {
            window.document.cookie = encodeURIComponent(storageKey) + "=" + levelName + ";";
          } catch (ignore) {
          }
        }
        function getPersistedLevel() {
          var storedLevel;
          if (typeof window === undefinedType || !storageKey) return;
          try {
            storedLevel = window.localStorage[storageKey];
          } catch (ignore) {
          }
          if (typeof storedLevel === undefinedType) {
            try {
              var cookie = window.document.cookie;
              var cookieName = encodeURIComponent(storageKey);
              var location = cookie.indexOf(cookieName + "=");
              if (location !== -1) {
                storedLevel = /^([^;]+)/.exec(
                  cookie.slice(location + cookieName.length + 1)
                )[1];
              }
            } catch (ignore) {
            }
          }
          if (self2.levels[storedLevel] === void 0) {
            storedLevel = void 0;
          }
          return storedLevel;
        }
        function clearPersistedLevel() {
          if (typeof window === undefinedType || !storageKey) return;
          try {
            window.localStorage.removeItem(storageKey);
          } catch (ignore) {
          }
          try {
            window.document.cookie = encodeURIComponent(storageKey) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
          } catch (ignore) {
          }
        }
        function normalizeLevel(input) {
          var level = input;
          if (typeof level === "string" && self2.levels[level.toUpperCase()] !== void 0) {
            level = self2.levels[level.toUpperCase()];
          }
          if (typeof level === "number" && level >= 0 && level <= self2.levels.SILENT) {
            return level;
          } else {
            throw new TypeError("log.setLevel() called with invalid level: " + input);
          }
        }
        self2.name = name;
        self2.levels = {
          "TRACE": 0,
          "DEBUG": 1,
          "INFO": 2,
          "WARN": 3,
          "ERROR": 4,
          "SILENT": 5
        };
        self2.methodFactory = factory || defaultMethodFactory;
        self2.getLevel = function() {
          if (userLevel != null) {
            return userLevel;
          } else if (defaultLevel != null) {
            return defaultLevel;
          } else {
            return inheritedLevel;
          }
        };
        self2.setLevel = function(level, persist) {
          userLevel = normalizeLevel(level);
          if (persist !== false) {
            persistLevelIfPossible(userLevel);
          }
          return replaceLoggingMethods.call(self2);
        };
        self2.setDefaultLevel = function(level) {
          defaultLevel = normalizeLevel(level);
          if (!getPersistedLevel()) {
            self2.setLevel(level, false);
          }
        };
        self2.resetLevel = function() {
          userLevel = null;
          clearPersistedLevel();
          replaceLoggingMethods.call(self2);
        };
        self2.enableAll = function(persist) {
          self2.setLevel(self2.levels.TRACE, persist);
        };
        self2.disableAll = function(persist) {
          self2.setLevel(self2.levels.SILENT, persist);
        };
        self2.rebuild = function() {
          if (defaultLogger !== self2) {
            inheritedLevel = normalizeLevel(defaultLogger.getLevel());
          }
          replaceLoggingMethods.call(self2);
          if (defaultLogger === self2) {
            for (var childName in _loggersByName) {
              _loggersByName[childName].rebuild();
            }
          }
        };
        inheritedLevel = normalizeLevel(
          defaultLogger ? defaultLogger.getLevel() : "WARN"
        );
        var initialLevel = getPersistedLevel();
        if (initialLevel != null) {
          userLevel = normalizeLevel(initialLevel);
        }
        replaceLoggingMethods.call(self2);
      }
      defaultLogger = new Logger();
      defaultLogger.getLogger = function getLogger(name) {
        if (typeof name !== "symbol" && typeof name !== "string" || name === "") {
          throw new TypeError("You must supply a name when creating a logger.");
        }
        var logger = _loggersByName[name];
        if (!logger) {
          logger = _loggersByName[name] = new Logger(
            name,
            defaultLogger.methodFactory
          );
        }
        return logger;
      };
      var _log = typeof window !== undefinedType ? window.log : void 0;
      defaultLogger.noConflict = function() {
        if (typeof window !== undefinedType && window.log === defaultLogger) {
          window.log = _log;
        }
        return defaultLogger;
      };
      defaultLogger.getLoggers = function getLoggers() {
        return _loggersByName;
      };
      defaultLogger["default"] = defaultLogger;
      return defaultLogger;
    });
  }
});

// node_modules/sigplot/js/m.js
var require_m = __commonJS({
  "node_modules/sigplot/js/m.js"(exports, module) {
    (function() {
      "use strict";
      var bluefile = require_sigfile().bluefile;
      var loglevel = require_loglevel();
      function m() {
      }
      m.log = loglevel;
      var PointArray = null;
      var iOS = navigator.userAgent.match(/(iPad|iPhone|iPod)/i) ? true : false;
      if (iOS || // iOS doesn't support Float64
      typeof Float64Array === "undefined" || // If it's undefined it's obviously not supported
      Float64Array.emulated || // If it's emulated, don't waste time on extra precision
      !Float64Array.BYTES_PER_ELEMENT) {
        m.PointArray = Float32Array;
      } else {
        m.PointArray = Float64Array;
      }
      var UNITS = {
        0: ["None", "U", true, true],
        1: ["Time", "sec", true, true],
        2: ["Delay", "sec", true, false],
        3: ["Frequency", "Hz", true, true],
        4: ["Time code format", "", true, false],
        5: ["Distance", "m", true, true],
        6: ["Speed", "m/s", true, true],
        7: ["Acceleration", "m/sec^2", true, true],
        8: ["Jerk", "m/sec^3", true, true],
        9: ["Doppler", "Hz", true, false],
        10: ["Doppler rate", "Hz/sec", true, true],
        11: ["Energy", "J", true, true],
        12: ["Power", "W", true, true],
        13: ["Mass", "g", true, true],
        14: ["Volume", "l", true, true],
        15: ["Angular power density", "W/ster", true, true],
        16: ["Integrated power density", "W/rad", true, true],
        17: ["Spatial power density", "W/m^2", true, true],
        18: ["Integrated power density", "W/m", false, true],
        19: ["Spectral power density", "W/MHz", true, true],
        20: ["Amplitude", "U", true, false],
        21: ["Real", "U", true, false],
        22: ["Imaginary", "U", true, false],
        23: ["Phase", "rad", true, true],
        24: ["Phase", "deg", false, true],
        25: ["Phase", "cycles", false, true],
        26: ["10*Log", "U", true, false],
        27: ["20*Log", "U", true, false],
        28: ["Magnitude", "U", true, false],
        29: ["Unknown", "U", true, false],
        30: ["Unknown", "U", false, false],
        31: ["General dimensionless", "", true, true],
        32: ["Counts", "", true, false],
        33: ["Angle", "rad", true, false],
        34: ["Angle", "deg", false, false],
        35: ["Relative power", "dB", true, true],
        36: ["Relative power", "dBm", false, true],
        37: ["Relative power", "dBW", false, true],
        38: ["Solid angle", "ster", true, true],
        40: ["Distance", "ft", false, true],
        41: ["Distance", "nmi", false, true],
        42: ["Speed", "ft/sec", false, true],
        43: ["Speed", "nmi/sec", false, true],
        44: ["Speed", "knots=nmi/hr", false, true],
        45: ["Acceleration", "ft/sec^2", false, true],
        46: ["Acceleration", "nmi/sec^2", false, true],
        47: ["Acceleration", "knots/sec", false, true],
        48: ["Acceleration", "G", false, true],
        49: ["Jerk", "G/sec", false, true],
        50: ["Rotation", "rps", true, false],
        51: ["Rotation", "rpm", false, false],
        52: ["Angular velocity", "rad/sec", true, true],
        53: ["Angular velocity", "deg/sec", false, true],
        54: ["Angular acceleration", "rad/sec^2", true, true],
        55: ["Angular acceleration", "deg/sec^2", false, true],
        60: ["Latitude", "deg", true, false],
        61: ["Longitude", "deg", true, false],
        62: ["Altitude", "ft", true, false],
        63: ["Altitude", "m", false, false]
      };
      m.UNITS = UNITS;
      m.Mc = {
        // Colormaps are stored as 7 element tables which are then
        //	interpolated to the number of colors actually used in a graphics routine
        //	call to MX$COLORMAP.
        // There are 4 colormap tables stored in the environment: A GREYSCALE,
        // COLORRAMP, COLORWHEEL, COLORSPECTRUM, or SUNSET.  The specific values that
        // are listed here are from xcolordef.prm (use the XCOLORMAP widget).
        //
        // The actual values are a result of tribal knowledge and years of experience
        colormap: [
          {
            name: "Greyscale",
            colors: [{
              pos: 0,
              red: 0,
              green: 0,
              blue: 0
            }, {
              pos: 60,
              red: 50,
              green: 50,
              blue: 50
            }, {
              pos: 100,
              red: 100,
              green: 100,
              blue: 100
            }, {
              pos: 100,
              red: 0,
              green: 0,
              blue: 0
            }, {
              pos: 100,
              red: 0,
              green: 0,
              blue: 0
            }, {
              pos: 100,
              red: 0,
              green: 0,
              blue: 0
            }, {
              pos: 100,
              red: 0,
              green: 0,
              blue: 0
            }]
          },
          {
            name: "Ramp Colormap",
            colors: [{
              pos: 0,
              red: 0,
              green: 0,
              blue: 15
            }, {
              pos: 10,
              red: 0,
              green: 0,
              blue: 50
            }, {
              pos: 31,
              red: 0,
              green: 65,
              blue: 75
            }, {
              pos: 50,
              red: 0,
              green: 85,
              blue: 0
            }, {
              pos: 70,
              red: 75,
              green: 80,
              blue: 0
            }, {
              pos: 83,
              red: 100,
              green: 60,
              blue: 0
            }, {
              pos: 100,
              red: 100,
              green: 0,
              blue: 0
            }]
          },
          {
            name: "Color Wheel",
            colors: [{
              pos: 0,
              red: 100,
              green: 100,
              blue: 0
            }, {
              pos: 20,
              red: 0,
              green: 80,
              blue: 40
            }, {
              pos: 30,
              red: 0,
              green: 100,
              blue: 100
            }, {
              pos: 50,
              red: 10,
              green: 10,
              blue: 0
            }, {
              pos: 65,
              red: 100,
              green: 0,
              blue: 0
            }, {
              pos: 88,
              red: 100,
              green: 40,
              blue: 0
            }, {
              pos: 100,
              red: 100,
              green: 100,
              blue: 0
            }]
          },
          {
            name: "Spectrum",
            colors: [{
              pos: 0,
              red: 0,
              green: 75,
              blue: 0
            }, {
              pos: 22,
              red: 0,
              green: 90,
              blue: 90
            }, {
              pos: 37,
              red: 0,
              green: 0,
              blue: 85
            }, {
              pos: 49,
              red: 90,
              green: 0,
              blue: 85
            }, {
              pos: 68,
              red: 90,
              green: 0,
              blue: 0
            }, {
              pos: 80,
              red: 90,
              green: 90,
              blue: 0
            }, {
              pos: 100,
              red: 95,
              green: 95,
              blue: 95
            }]
          },
          {
            name: "calewhite",
            colors: [{
              pos: 0,
              red: 100,
              green: 100,
              blue: 100
            }, {
              pos: 16.666,
              red: 0,
              green: 0,
              blue: 100
            }, {
              pos: 33.333,
              red: 0,
              green: 100,
              blue: 100
            }, {
              pos: 50,
              red: 0,
              green: 100,
              blue: 0
            }, {
              pos: 66.666,
              red: 100,
              green: 100,
              blue: 0
            }, {
              pos: 83.333,
              red: 100,
              green: 0,
              blue: 0
            }, {
              pos: 100,
              red: 100,
              green: 0,
              blue: 100
            }]
          },
          {
            name: "HotDesat",
            colors: [{
              pos: 0,
              red: 27.84,
              green: 27.84,
              blue: 85.88
            }, {
              pos: 14.2857,
              red: 0,
              green: 0,
              blue: 35.69
            }, {
              pos: 28.571,
              red: 0,
              green: 100,
              blue: 100
            }, {
              pos: 42.857,
              red: 0,
              green: 49.8,
              blue: 0
            }, {
              pos: 57.14286,
              red: 100,
              green: 100,
              blue: 0
            }, {
              pos: 71.42857,
              red: 100,
              green: 37.65,
              blue: 0
            }, {
              pos: 85.7143,
              red: 41.96,
              green: 0,
              blue: 0
            }, {
              pos: 100,
              red: 87.84,
              green: 29.8,
              blue: 29.8
            }]
          },
          {
            name: "Sunset",
            colors: [{
              pos: 0,
              red: 10,
              green: 0,
              blue: 23
            }, {
              pos: 18,
              red: 34,
              green: 0,
              blue: 60
            }, {
              pos: 36,
              red: 58,
              green: 20,
              blue: 47
            }, {
              pos: 55,
              red: 74,
              green: 20,
              blue: 28
            }, {
              pos: 72,
              red: 90,
              green: 43,
              blue: 0
            }, {
              pos: 87,
              red: 100,
              green: 72,
              blue: 0
            }, {
              pos: 100,
              red: 100,
              green: 100,
              blue: 76
            }]
          },
          {
            name: "Hot",
            colors: ["#000000", "#7f0000", "#b30000", "#d7301f", "#ef6548", "#fc8d59", "#fdbb84", "#fdd49e", "#fee8c8", "#fff7ec", "#ffffff"]
          },
          {
            name: "Cold",
            colors: ["#000000", "#023858", "#045a8d", "#0570b0", "#3690c0", "#74a9cf", "#a6bddb", "#d0d1e6", "#ece7f2", "#fff7fb", "#ffffff"]
          },
          {
            name: "Purple",
            colors: ["#230022", "#4d004b", "#810f7c", "#88419d", "#8c6bb1", "#8c96c6", "#9ebcda", "#bfd3e6", "#e0ecf4", "#f7fcfd"]
          },
          {
            name: "BuGn",
            colors: ["#f7fcfd", "#e5f5f9", "#ccece6", "#99d8c9", "#66c2a4", "#41ae76", "#238b45", "#006d2c", "#00441b"]
          },
          {
            name: "YlOrBr",
            colors: ["#ffffe5", "#fff7bc", "#fee391", "#fec44f", "#fe9929", "#ec7014", "#cc4c02", "#993404", "#662506"]
          },
          {
            name: "YlGnBu",
            colors: ["#ffffd9", "#edf8b1", "#c7e9b4", "#7fcdbb", "#41b6c4", "#1d91c0", "#225ea8", "#253494", "#081d58"]
          },
          {
            name: "YlOrRd",
            colors: ["#000000", "#662506", "#993404", "#cc4c02", "#ec7014", "#fe9929", "#fec44f", "#fee391", "#fff7bc", "#ffffe5", "#ffffff"]
          },
          {
            name: "GreyNRed",
            colors: ["#67001f", "#b2182b", "#d6604d", "#f4a582", "#fddbc7", "#ffffff", "#e0e0e0", "#bababa", "#878787", "#4d4d4d", "#1a1a1a"].reverse()
          }
        ]
      };
      m.PIPESIZE = 1024 * 1024;
      m.unit_lookup = function(unitInput) {
        for (var i = 0; i < 64; i++) {
          var u;
          if (UNITS[i] === void 0) {
            u = UNITS[0];
          } else {
            u = UNITS[i];
          }
          var first2 = u[0];
          var second = u[1];
          var comparer1 = u[0] + " " + u[1];
          var comparer2 = u[0] + "_" + u[1];
          if (unitInput === first2) {
            if (u[2]) {
              return i;
            }
          } else if (unitInput === second) {
            if (u[3]) {
              return i;
            }
          } else if (unitInput === comparer1 || unitInput === comparer2) {
            return i;
          }
        }
        return unitInput;
      };
      m.initialize = function(data, overrides, cleanup) {
        var hcb = new bluefile.BlueHeader(null);
        hcb.version = "BLUE";
        hcb.size = 0;
        hcb.type = 1e3;
        hcb.format = "SF";
        hcb.timecode = 0;
        hcb.xstart = 0;
        hcb.xdelta = 1;
        hcb.xunits = 0;
        hcb.subsize = 1;
        hcb.ystart = 0;
        hcb.ydelta = 1;
        hcb.yunits = 0;
        hcb.enabled_streaming_pcut = false;
        hcb.cleanup = cleanup;
        if (!overrides) {
          overrides = {};
        }
        for (var field in overrides) {
          hcb[field] = overrides[field];
        }
        hcb["xunits"] = m.unit_lookup(hcb["xunits"]);
        hcb["yunits"] = m.unit_lookup(hcb["yunits"]);
        if (hcb["subsize"] > 1) {
          hcb.type = 2e3;
        } else if (Array.isArray(data) && (Array.isArray(data[0]) || ArrayBuffer.isView(data[0]))) {
          hcb.type = 2e3;
          hcb.subsize = data[0].length;
          hcb.size = data.length;
        }
        hcb["class"] = hcb.type / 1e3;
        if (hcb["class"] === 2 && hcb["subsize"] === void 0) {
          throw "subsize must be provided with type 2000 files";
        }
        if (!overrides.pipe) {
          hcb.setData(data);
        } else {
          hcb.pipe = true;
          hcb.in_byte = 0;
          hcb.out_byte = 0;
          var pipesize = overrides.pipesize || m.PIPESIZE;
          hcb.buf = new ArrayBuffer(pipesize);
          hcb.setData(hcb.buf);
          hcb.data_free = hcb.dview.length;
        }
        return hcb;
      };
      m.force1000 = function(hcb) {
        if (hcb["class"] === 2) {
          if (hcb.size && !hcb.pipe) {
            hcb.size = hcb.subsize * hcb.size;
          } else {
            hcb.size = 0;
          }
          hcb.bpe = hcb.bpe / hcb.subsize;
          hcb.ape = 1;
        }
      };
      m.grab = function(hcb, bufview, start, nget) {
        if (!hcb.dview) {
          return 0;
        }
        if (hcb.format[0] === "C") {
          start = start * 2;
        }
        nget = hcb.ape * nget;
        var ngot = Math.min(bufview.length, hcb.dview.length - start);
        if (bufview.set === void 0) {
          for (var i = 0; i < ngot; i++) {
            bufview[i] = hcb.dview[start + i];
          }
        } else {
          bufview.set(hcb.dview.subarray(start, start + ngot));
        }
        if (hcb.format[0] === "C") {
          ngot = ngot / 2;
        }
        return ngot;
      };
      m.filad = function(hcb, data, sync) {
        if (hcb.data_free < data.length) {
          throw "Pipe full";
        }
        var sidx = hcb.in_byte / hcb.dview.BYTES_PER_ELEMENT;
        var eidx = sidx + data.length;
        if (eidx > hcb.dview.length) {
          var head = hcb.dview.length - sidx;
          var tail = data.length - head;
          if (data.subarray) {
            hcb.dview.set(data.subarray(0, head), sidx);
            hcb.dview.set(data.subarray(head, data.length), 0);
          } else {
            hcb.dview.set(data.slice(0, head), sidx);
            hcb.dview.set(data.slice(head, data.length), 0);
          }
          hcb.in_byte = tail * hcb.dview.BYTES_PER_ELEMENT;
        } else {
          hcb.dview.set(data, sidx);
          hcb.in_byte = eidx * hcb.dview.BYTES_PER_ELEMENT % hcb.buf.byteLength;
        }
        hcb.data_free -= data.length;
        if (hcb.onwritelisteners) {
          for (var i = 0; i < hcb.onwritelisteners.length; i++) {
            if (!sync) {
              window.setTimeout(hcb.onwritelisteners[i], 0);
            } else {
              hcb.onwritelisteners[i]();
            }
          }
        }
      };
      m.pavail = function(hcb) {
        return hcb.dview.length - hcb.data_free;
      };
      m.grabx = function(hcb, dview, nget, offset) {
        var navail = hcb.dview.length - hcb.data_free;
        if (offset === void 0) {
          offset = 0;
        }
        if (!nget) {
          nget = Math.min(dview.length - offset, navail);
        } else if (nget > dview.length - offset) {
          throw "m.grabx : nget larger then available buffer space";
        }
        if (nget < 0) {
          throw "m.grabx : nget cannot be negative";
        }
        if (nget > navail) {
          return 0;
        }
        var sidx = hcb.out_byte / hcb.dview.BYTES_PER_ELEMENT;
        var eidx = sidx + nget;
        if (eidx >= hcb.dview.length) {
          var head = hcb.dview.length - sidx;
          eidx = eidx - hcb.dview.length;
          dview.set(hcb.dview.subarray(sidx, hcb.dview.length), offset);
          dview.set(hcb.dview.subarray(0, eidx), offset + head);
        } else {
          dview.set(hcb.dview.subarray(sidx, eidx), offset);
        }
        hcb.out_byte = eidx * hcb.dview.BYTES_PER_ELEMENT % hcb.buf.byteLength;
        hcb.data_free += nget;
        var ngot = nget;
        return ngot;
      };
      m.addPipeWriteListener = function(hcb, onwrite) {
        if (!hcb.onwritelisteners) {
          hcb.onwritelisteners = [];
        }
        if (hcb.onwritelisteners.indexOf(onwrite) === -1) {
          hcb.onwritelisteners.push(onwrite);
        }
      };
      m.units_name = function(units) {
        var u = UNITS[units];
        return u[0] + " (" + u[1] + ")";
      };
      m.trim_name = function(pathfilename) {
        var i = pathfilename.indexOf("]");
        if (i === -1) {
          i = pathfilename.indexOf("/");
        }
        if (i === -1) {
          i = pathfilename.indexOf(":");
        }
        var j = pathfilename.substr(i + 1, pathfilename.length).indexOf(".");
        if (j < 0) {
          j = pathfilename.length - i;
        }
        var filename = pathfilename.substr(i + 1, i + j + 1);
        return filename;
      };
      m.label = function(units, mult) {
        var u = ["Unknown", "U"];
        if (typeof units === "string") {
          u = [units, null];
        } else if (Array.isArray(units)) {
          u = units;
        } else {
          u = UNITS[units];
          if (u === void 0) {
            u = ["Unknown", "U"];
          }
        }
        var prefix = m.mult_prefix(mult);
        if (u[1]) {
          return u[0] + " (" + prefix + u[1] + ")";
        } else {
          return u[0];
        }
      };
      m.bound = function(a, b, c) {
        return a < b ? b : a > c ? c : a;
      };
      m.touch_distance = function(touchA, touchB) {
        var xd = touchA.pageX - touchB.pageX;
        var yd = touchA.pageY - touchB.pageY;
        return Math.sqrt(xd * xd + yd * yd);
      };
      m.mult_prefix = function(mult) {
        var prefix = "?";
        if (mult == 1) {
          prefix = "";
        } else if (mult == 10) {
          prefix = "da";
        } else if (mult == 0.1) {
          prefix = "d";
        } else if (mult == 100) {
          prefix = "h";
        } else if (mult == 0.01) {
          prefix = "c";
        } else if (mult == 1e3) {
          prefix = "K";
        } else if (mult == 1e-3) {
          prefix = "m";
        } else if (mult == 1e6) {
          prefix = "M";
        } else if (mult == 1e-6) {
          prefix = "u";
        } else if (mult == 1e9) {
          prefix = "G";
        } else if (mult == 1e-9) {
          prefix = "n";
        } else if (mult == 1e12) {
          prefix = "T";
        } else if (mult == 1e-12) {
          prefix = "p";
        }
        return prefix;
      };
      var VECTOR = {
        MV: "F",
        // vector type
        MS: "F",
        // scalar type...not really necessary in javascript
        nbpt: 4,
        view: void 0
      };
      m.vstype = function(ctype) {
        VECTOR.MS = ctype;
        VECTOR.MV = ctype;
        if (VECTOR.MV === "D") {
          VECTOR.nbpt = 8;
        } else if (VECTOR.MV === "L" || VECTOR.MV === "F") {
          VECTOR.nbpt = 4;
        } else if (VECTOR.MV === "I") {
          VECTOR.nbpt = 2;
        } else if (VECTOR.MV === "B") {
          VECTOR.nbpt = 1;
        } else {
          alert("Unsupported vector type");
        }
      };
      m.log10 = function(v, lo_thresh) {
        if (lo_thresh === void 0) {
          lo_thresh = 1e-20;
        }
        return Math.log(Math.max(v, lo_thresh)) / Math.log(10);
      };
      m.vlog10 = function(src, lo_thresh, dst) {
        if (lo_thresh === void 0) {
          lo_thresh = 1e-20;
        }
        if (dst === void 0) {
          dst = src;
        }
        for (var i = 0; i < src.length; i++) {
          if (dst.length <= i) {
            break;
          }
          dst[i] = Math.log(Math.max(src[i], lo_thresh)) / Math.log(10);
        }
      };
      m.vlogscale = function(src, lo_thresh, dbscale, dst) {
        if (lo_thresh === void 0) {
          lo_thresh = 1e-20;
        }
        if (dbscale === void 0) {
          dbscale = 1;
        }
        if (dst === void 0) {
          dst = src;
        }
        for (var i = 0; i < src.length; i++) {
          if (dst.length <= i) {
            break;
          }
          dst[i] = Math.log(Math.abs(Math.max(src[i], lo_thresh))) / Math.log(10);
          dst[i] = dst[i] * dbscale;
        }
      };
      m.cvmag2logscale = function(src, lo_thresh, dbscale, dst) {
        if (lo_thresh === void 0) {
          lo_thresh = 1e-20;
        }
        if (dbscale === void 0) {
          dbscale = 1;
        }
        if (dst === void 0) {
          dst = src;
        }
        var j = 0;
        for (var i = 0; i < dst.length; i++) {
          j = 2 * i + 1;
          if (j >= src.length) {
            break;
          }
          dst[i] = src[j - 1] * src[j - 1] + src[j] * src[j];
          dst[i] = Math.log(Math.abs(Math.max(dst[i], lo_thresh))) / Math.log(10);
          dst[i] = dst[i] * dbscale;
        }
      };
      m.vsmul = function(src, mul, dst, count) {
        if (dst === void 0) {
          dst = src;
        }
        if (count === void 0) {
          count = dst.length;
        }
        count = Math.min(dst.length, count);
        count = Math.min(src.length, count);
        for (var i = 0; i < count; i++) {
          if (dst.length <= i) {
            break;
          }
          dst[i] = src[i] * mul;
        }
      };
      m.vmxmn = function(vec, size2) {
        var smax = vec[0];
        var smin = vec[0];
        var imax = 0;
        var imin = 0;
        size2 = Math.min(size2, vec.length);
        for (var i = 0; i < size2; i++) {
          if (vec[i] > smax) {
            smax = vec[i];
            imax = i;
          }
          if (vec[i] < smin) {
            smin = vec[i];
            imin = i;
          }
        }
        return {
          smax,
          smin,
          imax,
          imin
        };
      };
      m.vmov = function(src, sstride, dest, dstride, count) {
        if (count === void 0) {
          count = src.length;
        }
        count = Math.min(src.length, count);
        for (var i = 0; i < count; i++) {
          var s = i * sstride;
          var d = i * dstride;
          if (s >= src.length) {
            break;
          }
          if (d >= dest.length) {
            break;
          }
          dest[d] = src[s];
        }
      };
      m.vmovmax = function(src, sstart, sstride, dest, dstart, dstride, count, decay) {
        if (count === void 0) {
          count = src.length;
        }
        count = Math.min(src.length, count);
        let adjust = 0;
        for (var i = 0; i < count; i++) {
          var s = i * sstride + sstart;
          var d = i * dstride + dstart;
          if (s >= src.length) {
            break;
          }
          if (d >= dest.length) {
            break;
          }
          adjust = (src[s] - dest[d]) * (1 - Math.exp(-decay));
          dest[d] = Number.isNaN(dest[d] + adjust) ? src[s] : dest[d] + adjust;
          dest[d] = Math.max(dest[d], src[s]);
        }
      };
      m.vfill = function(vec, inpval, count) {
        if (count === void 0) {
          count = vec.length;
        }
        count = Math.min(vec.length, count);
        for (var i = 0; i < count; i++) {
          vec[i] = inpval;
        }
      };
      m.vabs = function(vec, dest, count) {
        if (count === void 0) {
          count = vec.length;
        }
        if (dest === void 0) {
          dest = vec;
        }
        for (var i = 0; i < count; i++) {
          dest[i] = Math.abs(vec[i]);
        }
      };
      m.cvmag = function(cxvec, dest, count) {
        if (count === void 0) {
          count = dest.length;
        }
        count = Math.min(dest.length, count);
        for (var i = 0; i < count; i++) {
          var j = 2 * i + 1;
          if (j >= cxvec.length) {
            break;
          }
          dest[i] = Math.sqrt(cxvec[j - 1] * cxvec[j - 1] + cxvec[j] * cxvec[j]);
        }
      };
      m.cvmag2 = function(cxvec, dest, count) {
        if (count === void 0) {
          count = dest.length;
        }
        count = Math.min(dest.length, count);
        var j = 0;
        for (var i = 0; i < count; i++) {
          j = 2 * i + 1;
          if (j >= cxvec.length) {
            break;
          }
          dest[i] = cxvec[j - 1] * cxvec[j - 1] + cxvec[j] * cxvec[j];
        }
      };
      m.cvpha = function(cxvec, dest, count) {
        if (count === void 0) {
          count = dest.length;
        }
        count = Math.min(dest.length, count);
        var j = 0;
        var re = 0;
        var im = 0;
        for (var i = 0; i < count; i++) {
          j = 2 * i + 1;
          if (j >= cxvec.length) {
            break;
          }
          re = cxvec[j - 1];
          im = cxvec[j];
          if (re === 0 && im === 0) {
            re = 1;
          }
          dest[i] = Math.atan2(im, re);
        }
      };
      m.cvphad = function(cxvec, dest, count) {
        if (count === void 0) {
          count = dest.length;
        }
        count = Math.min(dest.length, count);
        var j = 0;
        var re = 0;
        var im = 0;
        for (var i = 0; i < count; i++) {
          j = 2 * i + 1;
          if (j >= cxvec.length) {
            break;
          }
          re = cxvec[j - 1];
          im = cxvec[j];
          if (re === 0 && im === 0) {
            re = 1;
          }
          dest[i] = Math.atan2(im, re) * (180 / Math.PI);
        }
      };
      m.trunc = function(n) {
        return n - n % 1;
      };
      m.sign = function(a1, a2) {
        if (a2 >= 0) {
          return Math.abs(a1);
        } else {
          return -Math.abs(a1);
        }
      };
      function pad2(number) {
        return (number < 10 ? "0" : "") + number;
      }
      m.sec2tod = function(sec, trim_trailing_zeros) {
        var tod = "";
        var j1950 = Date.UTC(1950, 0, 1);
        var j1950Date = new Date(j1950);
        var d = /* @__PURE__ */ new Date();
        var midnightToday = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
        var diffDaySecs = 86400;
        var diffYearSecs = 31536e3;
        var negDiffYearSecs = -1 * diffYearSecs;
        if (sec >= 0) {
          if (sec < diffDaySecs) {
            var millisecs = midnightToday.getTime() + sec * 1e3;
            var d = new Date(millisecs);
            tod = pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
          } else if (sec === 86400) {
            tod = "24:00:00";
          } else if (sec < diffYearSecs) {
            var days = sec / diffDaySecs;
            days = [days > 0 ? Math.floor(days) : Math.ceil(days)];
            var seconds = Math.floor(sec % diffDaySecs);
            var hours = Math.floor(seconds / 3600);
            var minutes = Math.floor(seconds / 60 % 60);
            seconds %= 60;
            tod = days.toString() + "::" + pad2(hours) + ":" + pad2(minutes) + ":" + pad2(seconds);
          } else {
            var secMilli = Math.floor(sec * 1e3) + j1950;
            d = new Date(secMilli);
            tod = d.getUTCFullYear() + ":" + pad2(d.getUTCMonth() + 1) + ":" + pad2(d.getUTCDate()) + "::" + pad2(d.getUTCHours()) + ":" + pad2(d.getUTCMinutes()) + ":" + pad2(d.getUTCSeconds());
          }
        } else {
          if (sec > negDiffYearSecs) {
            var days = sec / diffDaySecs;
            days = days <= 0 ? Math.ceil(days) : Math.floor(days);
            var seconds = Math.floor(Math.abs(sec) % diffDaySecs);
            var hours = Math.floor(seconds / 3600);
            var minutes = Math.floor(seconds / 60 % 60);
            seconds %= 60;
            if (days === 0) {
              days = "-0";
            } else {
              days = days.toString();
            }
            tod = days + "::" + pad2(hours) + ":" + pad2(minutes) + ":" + pad2(seconds);
          } else {
            var secMilli = Math.floor(sec * 1e3) + j1950;
            d = new Date(secMilli);
            tod = d.getUTCFullYear() + ":" + pad2(d.getUTCMonth() + 1) + ":" + pad2(d.getUTCDate()) + "::" + pad2(d.getUTCHours()) + ":" + pad2(d.getUTCMinutes()) + ":" + pad2(d.getUTCSeconds());
          }
        }
        var fractional = sec % 1;
        if (fractional === 0) {
          tod += ".000000";
        } else {
          tod += "." + Math.abs(sec % 1).toPrecision(6).slice(2, 8);
        }
        if (trim_trailing_zeros) {
          var dloc = tod.indexOf(".");
          var zloc = -1;
          if (dloc !== -1) {
            zloc = tod.substr(dloc, tod.length).indexOf("0");
          }
          if (zloc !== -1) {
            tod = tod.substr(0, dloc + zloc);
          }
        }
        return tod;
      };
      var j1950offset = (20 * 365 + 5) * (24 * 3600);
      m.sec2tspec = function(sec, mode, trim_trailing_zeros) {
        mode = mode || "";
        if (sec >= 0 && sec <= 86400) {
          return m.sec2tod(sec, trim_trailing_zeros);
        } else {
          sec = sec % 86400;
          if (mode !== "delta" && sec <= 0) {
            return m.sec2tod(sec + 86400, trim_trailing_zeros);
          } else if (mode === "delta" && sec <= 0) {
            return "-" + m.sec2tod(-1 * sec, trim_trailing_zeros);
          } else {
            return m.sec2tod(sec, trim_trailing_zeros);
          }
        }
      };
      m.sec2tod_j1970 = function(sec) {
        var tod = "";
        var d;
        if (sec >= 0 && sec < 86400) {
          d = new Date(sec * 1e3);
          tod = pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
        } else if (sec < 0 && sec > -31536e3) {
          var days = -1 * (sec / (24 * 60 * 60));
          d = new Date(sec * 1e3);
          tod = days.toString() + "::" + pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
        } else {
          d = new Date((sec - j1950offset) * 1e3);
          tod = d.getFullYear() + ":" + pad2(d.getMonth()) + ":" + pad2(d.getDate()) + "::" + pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
        }
        if (sec % 1 !== 0) {
          tod += "." + (sec % 1).toPrecision(6).slice(2, 8);
        }
        return tod;
      };
      m.j1970toj1950 = function(t) {
        if (t.getTime !== void 0) {
          return t.getTime() / 1e3 + j1950offset;
        } else {
          return t + j1950offset;
        }
      };
      m.j1950toj1970 = function(t) {
        return t - j1950offset;
      };
      m.throttle = function(delay, callback) {
        var previousCall = (/* @__PURE__ */ new Date()).getTime();
        return function() {
          var time = (/* @__PURE__ */ new Date()).getTime();
          if (time - previousCall >= delay) {
            previousCall = time;
            callback.apply(null, arguments);
          }
        };
      };
      m.pad = function(value, padamt) {
        if (!padamt) {
          return 0;
        }
        if (typeof padamt === "string") {
          if (padamt.endsWith("%")) {
            padamt = value * (parseFloat(padamt) / 100);
          } else {
            padamt = parseFloat(padamt);
          }
        }
        return padamt;
      };
      module.exports = m;
    })();
  }
});

// node_modules/tinycolor2/cjs/tinycolor.js
var require_tinycolor = __commonJS({
  "node_modules/tinycolor2/cjs/tinycolor.js"(exports, module) {
    (function(global2, factory) {
      typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global2 = typeof globalThis !== "undefined" ? globalThis : global2 || self, global2.tinycolor = factory());
    })(exports, function() {
      "use strict";
      function _typeof(obj) {
        "@babel/helpers - typeof";
        return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(obj2) {
          return typeof obj2;
        } : function(obj2) {
          return obj2 && "function" == typeof Symbol && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
        }, _typeof(obj);
      }
      var trimLeft = /^\s+/;
      var trimRight = /\s+$/;
      function tinycolor(color, opts) {
        color = color ? color : "";
        opts = opts || {};
        if (color instanceof tinycolor) {
          return color;
        }
        if (!(this instanceof tinycolor)) {
          return new tinycolor(color, opts);
        }
        var rgb = inputToRGB(color);
        this._originalInput = color, this._r = rgb.r, this._g = rgb.g, this._b = rgb.b, this._a = rgb.a, this._roundA = Math.round(100 * this._a) / 100, this._format = opts.format || rgb.format;
        this._gradientType = opts.gradientType;
        if (this._r < 1) this._r = Math.round(this._r);
        if (this._g < 1) this._g = Math.round(this._g);
        if (this._b < 1) this._b = Math.round(this._b);
        this._ok = rgb.ok;
      }
      tinycolor.prototype = {
        isDark: function isDark() {
          return this.getBrightness() < 128;
        },
        isLight: function isLight() {
          return !this.isDark();
        },
        isValid: function isValid() {
          return this._ok;
        },
        getOriginalInput: function getOriginalInput() {
          return this._originalInput;
        },
        getFormat: function getFormat() {
          return this._format;
        },
        getAlpha: function getAlpha() {
          return this._a;
        },
        getBrightness: function getBrightness() {
          var rgb = this.toRgb();
          return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3;
        },
        getLuminance: function getLuminance() {
          var rgb = this.toRgb();
          var RsRGB, GsRGB, BsRGB, R, G, B;
          RsRGB = rgb.r / 255;
          GsRGB = rgb.g / 255;
          BsRGB = rgb.b / 255;
          if (RsRGB <= 0.03928) R = RsRGB / 12.92;
          else R = Math.pow((RsRGB + 0.055) / 1.055, 2.4);
          if (GsRGB <= 0.03928) G = GsRGB / 12.92;
          else G = Math.pow((GsRGB + 0.055) / 1.055, 2.4);
          if (BsRGB <= 0.03928) B = BsRGB / 12.92;
          else B = Math.pow((BsRGB + 0.055) / 1.055, 2.4);
          return 0.2126 * R + 0.7152 * G + 0.0722 * B;
        },
        setAlpha: function setAlpha(value) {
          this._a = boundAlpha(value);
          this._roundA = Math.round(100 * this._a) / 100;
          return this;
        },
        toHsv: function toHsv() {
          var hsv = rgbToHsv(this._r, this._g, this._b);
          return {
            h: hsv.h * 360,
            s: hsv.s,
            v: hsv.v,
            a: this._a
          };
        },
        toHsvString: function toHsvString() {
          var hsv = rgbToHsv(this._r, this._g, this._b);
          var h = Math.round(hsv.h * 360), s = Math.round(hsv.s * 100), v = Math.round(hsv.v * 100);
          return this._a == 1 ? "hsv(" + h + ", " + s + "%, " + v + "%)" : "hsva(" + h + ", " + s + "%, " + v + "%, " + this._roundA + ")";
        },
        toHsl: function toHsl() {
          var hsl = rgbToHsl(this._r, this._g, this._b);
          return {
            h: hsl.h * 360,
            s: hsl.s,
            l: hsl.l,
            a: this._a
          };
        },
        toHslString: function toHslString() {
          var hsl = rgbToHsl(this._r, this._g, this._b);
          var h = Math.round(hsl.h * 360), s = Math.round(hsl.s * 100), l = Math.round(hsl.l * 100);
          return this._a == 1 ? "hsl(" + h + ", " + s + "%, " + l + "%)" : "hsla(" + h + ", " + s + "%, " + l + "%, " + this._roundA + ")";
        },
        toHex: function toHex(allow3Char) {
          return rgbToHex(this._r, this._g, this._b, allow3Char);
        },
        toHexString: function toHexString(allow3Char) {
          return "#" + this.toHex(allow3Char);
        },
        toHex8: function toHex8(allow4Char) {
          return rgbaToHex(this._r, this._g, this._b, this._a, allow4Char);
        },
        toHex8String: function toHex8String(allow4Char) {
          return "#" + this.toHex8(allow4Char);
        },
        toRgb: function toRgb() {
          return {
            r: Math.round(this._r),
            g: Math.round(this._g),
            b: Math.round(this._b),
            a: this._a
          };
        },
        toRgbString: function toRgbString() {
          return this._a == 1 ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
        },
        toPercentageRgb: function toPercentageRgb() {
          return {
            r: Math.round(bound01(this._r, 255) * 100) + "%",
            g: Math.round(bound01(this._g, 255) * 100) + "%",
            b: Math.round(bound01(this._b, 255) * 100) + "%",
            a: this._a
          };
        },
        toPercentageRgbString: function toPercentageRgbString() {
          return this._a == 1 ? "rgb(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%)" : "rgba(" + Math.round(bound01(this._r, 255) * 100) + "%, " + Math.round(bound01(this._g, 255) * 100) + "%, " + Math.round(bound01(this._b, 255) * 100) + "%, " + this._roundA + ")";
        },
        toName: function toName() {
          if (this._a === 0) {
            return "transparent";
          }
          if (this._a < 1) {
            return false;
          }
          return hexNames[rgbToHex(this._r, this._g, this._b, true)] || false;
        },
        toFilter: function toFilter(secondColor) {
          var hex8String = "#" + rgbaToArgbHex(this._r, this._g, this._b, this._a);
          var secondHex8String = hex8String;
          var gradientType = this._gradientType ? "GradientType = 1, " : "";
          if (secondColor) {
            var s = tinycolor(secondColor);
            secondHex8String = "#" + rgbaToArgbHex(s._r, s._g, s._b, s._a);
          }
          return "progid:DXImageTransform.Microsoft.gradient(" + gradientType + "startColorstr=" + hex8String + ",endColorstr=" + secondHex8String + ")";
        },
        toString: function toString2(format) {
          var formatSet = !!format;
          format = format || this._format;
          var formattedString = false;
          var hasAlpha = this._a < 1 && this._a >= 0;
          var needsAlphaFormat = !formatSet && hasAlpha && (format === "hex" || format === "hex6" || format === "hex3" || format === "hex4" || format === "hex8" || format === "name");
          if (needsAlphaFormat) {
            if (format === "name" && this._a === 0) {
              return this.toName();
            }
            return this.toRgbString();
          }
          if (format === "rgb") {
            formattedString = this.toRgbString();
          }
          if (format === "prgb") {
            formattedString = this.toPercentageRgbString();
          }
          if (format === "hex" || format === "hex6") {
            formattedString = this.toHexString();
          }
          if (format === "hex3") {
            formattedString = this.toHexString(true);
          }
          if (format === "hex4") {
            formattedString = this.toHex8String(true);
          }
          if (format === "hex8") {
            formattedString = this.toHex8String();
          }
          if (format === "name") {
            formattedString = this.toName();
          }
          if (format === "hsl") {
            formattedString = this.toHslString();
          }
          if (format === "hsv") {
            formattedString = this.toHsvString();
          }
          return formattedString || this.toHexString();
        },
        clone: function clone2() {
          return tinycolor(this.toString());
        },
        _applyModification: function _applyModification(fn, args) {
          var color = fn.apply(null, [this].concat([].slice.call(args)));
          this._r = color._r;
          this._g = color._g;
          this._b = color._b;
          this.setAlpha(color._a);
          return this;
        },
        lighten: function lighten() {
          return this._applyModification(_lighten, arguments);
        },
        brighten: function brighten() {
          return this._applyModification(_brighten, arguments);
        },
        darken: function darken() {
          return this._applyModification(_darken, arguments);
        },
        desaturate: function desaturate() {
          return this._applyModification(_desaturate, arguments);
        },
        saturate: function saturate() {
          return this._applyModification(_saturate, arguments);
        },
        greyscale: function greyscale() {
          return this._applyModification(_greyscale, arguments);
        },
        spin: function spin() {
          return this._applyModification(_spin, arguments);
        },
        _applyCombination: function _applyCombination(fn, args) {
          return fn.apply(null, [this].concat([].slice.call(args)));
        },
        analogous: function analogous() {
          return this._applyCombination(_analogous, arguments);
        },
        complement: function complement() {
          return this._applyCombination(_complement, arguments);
        },
        monochromatic: function monochromatic() {
          return this._applyCombination(_monochromatic, arguments);
        },
        splitcomplement: function splitcomplement() {
          return this._applyCombination(_splitcomplement, arguments);
        },
        // Disabled until https://github.com/bgrins/TinyColor/issues/254
        // polyad: function (number) {
        //   return this._applyCombination(polyad, [number]);
        // },
        triad: function triad() {
          return this._applyCombination(polyad, [3]);
        },
        tetrad: function tetrad() {
          return this._applyCombination(polyad, [4]);
        }
      };
      tinycolor.fromRatio = function(color, opts) {
        if (_typeof(color) == "object") {
          var newColor = {};
          for (var i in color) {
            if (color.hasOwnProperty(i)) {
              if (i === "a") {
                newColor[i] = color[i];
              } else {
                newColor[i] = convertToPercentage(color[i]);
              }
            }
          }
          color = newColor;
        }
        return tinycolor(color, opts);
      };
      function inputToRGB(color) {
        var rgb = {
          r: 0,
          g: 0,
          b: 0
        };
        var a = 1;
        var s = null;
        var v = null;
        var l = null;
        var ok = false;
        var format = false;
        if (typeof color == "string") {
          color = stringInputToObject(color);
        }
        if (_typeof(color) == "object") {
          if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
            rgb = rgbToRgb(color.r, color.g, color.b);
            ok = true;
            format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
          } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
            s = convertToPercentage(color.s);
            v = convertToPercentage(color.v);
            rgb = hsvToRgb(color.h, s, v);
            ok = true;
            format = "hsv";
          } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
            s = convertToPercentage(color.s);
            l = convertToPercentage(color.l);
            rgb = hslToRgb(color.h, s, l);
            ok = true;
            format = "hsl";
          }
          if (color.hasOwnProperty("a")) {
            a = color.a;
          }
        }
        a = boundAlpha(a);
        return {
          ok,
          format: color.format || format,
          r: Math.min(255, Math.max(rgb.r, 0)),
          g: Math.min(255, Math.max(rgb.g, 0)),
          b: Math.min(255, Math.max(rgb.b, 0)),
          a
        };
      }
      function rgbToRgb(r, g, b) {
        return {
          r: bound01(r, 255) * 255,
          g: bound01(g, 255) * 255,
          b: bound01(b, 255) * 255
        };
      }
      function rgbToHsl(r, g, b) {
        r = bound01(r, 255);
        g = bound01(g, 255);
        b = bound01(b, 255);
        var max2 = Math.max(r, g, b), min2 = Math.min(r, g, b);
        var h, s, l = (max2 + min2) / 2;
        if (max2 == min2) {
          h = s = 0;
        } else {
          var d = max2 - min2;
          s = l > 0.5 ? d / (2 - max2 - min2) : d / (max2 + min2);
          switch (max2) {
            case r:
              h = (g - b) / d + (g < b ? 6 : 0);
              break;
            case g:
              h = (b - r) / d + 2;
              break;
            case b:
              h = (r - g) / d + 4;
              break;
          }
          h /= 6;
        }
        return {
          h,
          s,
          l
        };
      }
      function hslToRgb(h, s, l) {
        var r, g, b;
        h = bound01(h, 360);
        s = bound01(s, 100);
        l = bound01(l, 100);
        function hue2rgb(p2, q2, t) {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1 / 6) return p2 + (q2 - p2) * 6 * t;
          if (t < 1 / 2) return q2;
          if (t < 2 / 3) return p2 + (q2 - p2) * (2 / 3 - t) * 6;
          return p2;
        }
        if (s === 0) {
          r = g = b = l;
        } else {
          var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
          var p = 2 * l - q;
          r = hue2rgb(p, q, h + 1 / 3);
          g = hue2rgb(p, q, h);
          b = hue2rgb(p, q, h - 1 / 3);
        }
        return {
          r: r * 255,
          g: g * 255,
          b: b * 255
        };
      }
      function rgbToHsv(r, g, b) {
        r = bound01(r, 255);
        g = bound01(g, 255);
        b = bound01(b, 255);
        var max2 = Math.max(r, g, b), min2 = Math.min(r, g, b);
        var h, s, v = max2;
        var d = max2 - min2;
        s = max2 === 0 ? 0 : d / max2;
        if (max2 == min2) {
          h = 0;
        } else {
          switch (max2) {
            case r:
              h = (g - b) / d + (g < b ? 6 : 0);
              break;
            case g:
              h = (b - r) / d + 2;
              break;
            case b:
              h = (r - g) / d + 4;
              break;
          }
          h /= 6;
        }
        return {
          h,
          s,
          v
        };
      }
      function hsvToRgb(h, s, v) {
        h = bound01(h, 360) * 6;
        s = bound01(s, 100);
        v = bound01(v, 100);
        var i = Math.floor(h), f = h - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s), mod = i % 6, r = [v, q, p, p, t, v][mod], g = [t, v, v, q, p, p][mod], b = [p, p, t, v, v, q][mod];
        return {
          r: r * 255,
          g: g * 255,
          b: b * 255
        };
      }
      function rgbToHex(r, g, b, allow3Char) {
        var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];
        if (allow3Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1)) {
          return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
        }
        return hex.join("");
      }
      function rgbaToHex(r, g, b, a, allow4Char) {
        var hex = [pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16)), pad2(convertDecimalToHex(a))];
        if (allow4Char && hex[0].charAt(0) == hex[0].charAt(1) && hex[1].charAt(0) == hex[1].charAt(1) && hex[2].charAt(0) == hex[2].charAt(1) && hex[3].charAt(0) == hex[3].charAt(1)) {
          return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
        }
        return hex.join("");
      }
      function rgbaToArgbHex(r, g, b, a) {
        var hex = [pad2(convertDecimalToHex(a)), pad2(Math.round(r).toString(16)), pad2(Math.round(g).toString(16)), pad2(Math.round(b).toString(16))];
        return hex.join("");
      }
      tinycolor.equals = function(color1, color2) {
        if (!color1 || !color2) return false;
        return tinycolor(color1).toRgbString() == tinycolor(color2).toRgbString();
      };
      tinycolor.random = function() {
        return tinycolor.fromRatio({
          r: Math.random(),
          g: Math.random(),
          b: Math.random()
        });
      };
      function _desaturate(color, amount) {
        amount = amount === 0 ? 0 : amount || 10;
        var hsl = tinycolor(color).toHsl();
        hsl.s -= amount / 100;
        hsl.s = clamp01(hsl.s);
        return tinycolor(hsl);
      }
      function _saturate(color, amount) {
        amount = amount === 0 ? 0 : amount || 10;
        var hsl = tinycolor(color).toHsl();
        hsl.s += amount / 100;
        hsl.s = clamp01(hsl.s);
        return tinycolor(hsl);
      }
      function _greyscale(color) {
        return tinycolor(color).desaturate(100);
      }
      function _lighten(color, amount) {
        amount = amount === 0 ? 0 : amount || 10;
        var hsl = tinycolor(color).toHsl();
        hsl.l += amount / 100;
        hsl.l = clamp01(hsl.l);
        return tinycolor(hsl);
      }
      function _brighten(color, amount) {
        amount = amount === 0 ? 0 : amount || 10;
        var rgb = tinycolor(color).toRgb();
        rgb.r = Math.max(0, Math.min(255, rgb.r - Math.round(255 * -(amount / 100))));
        rgb.g = Math.max(0, Math.min(255, rgb.g - Math.round(255 * -(amount / 100))));
        rgb.b = Math.max(0, Math.min(255, rgb.b - Math.round(255 * -(amount / 100))));
        return tinycolor(rgb);
      }
      function _darken(color, amount) {
        amount = amount === 0 ? 0 : amount || 10;
        var hsl = tinycolor(color).toHsl();
        hsl.l -= amount / 100;
        hsl.l = clamp01(hsl.l);
        return tinycolor(hsl);
      }
      function _spin(color, amount) {
        var hsl = tinycolor(color).toHsl();
        var hue = (hsl.h + amount) % 360;
        hsl.h = hue < 0 ? 360 + hue : hue;
        return tinycolor(hsl);
      }
      function _complement(color) {
        var hsl = tinycolor(color).toHsl();
        hsl.h = (hsl.h + 180) % 360;
        return tinycolor(hsl);
      }
      function polyad(color, number) {
        if (isNaN(number) || number <= 0) {
          throw new Error("Argument to polyad must be a positive number");
        }
        var hsl = tinycolor(color).toHsl();
        var result2 = [tinycolor(color)];
        var step = 360 / number;
        for (var i = 1; i < number; i++) {
          result2.push(tinycolor({
            h: (hsl.h + i * step) % 360,
            s: hsl.s,
            l: hsl.l
          }));
        }
        return result2;
      }
      function _splitcomplement(color) {
        var hsl = tinycolor(color).toHsl();
        var h = hsl.h;
        return [tinycolor(color), tinycolor({
          h: (h + 72) % 360,
          s: hsl.s,
          l: hsl.l
        }), tinycolor({
          h: (h + 216) % 360,
          s: hsl.s,
          l: hsl.l
        })];
      }
      function _analogous(color, results, slices) {
        results = results || 6;
        slices = slices || 30;
        var hsl = tinycolor(color).toHsl();
        var part = 360 / slices;
        var ret = [tinycolor(color)];
        for (hsl.h = (hsl.h - (part * results >> 1) + 720) % 360; --results; ) {
          hsl.h = (hsl.h + part) % 360;
          ret.push(tinycolor(hsl));
        }
        return ret;
      }
      function _monochromatic(color, results) {
        results = results || 6;
        var hsv = tinycolor(color).toHsv();
        var h = hsv.h, s = hsv.s, v = hsv.v;
        var ret = [];
        var modification = 1 / results;
        while (results--) {
          ret.push(tinycolor({
            h,
            s,
            v
          }));
          v = (v + modification) % 1;
        }
        return ret;
      }
      tinycolor.mix = function(color1, color2, amount) {
        amount = amount === 0 ? 0 : amount || 50;
        var rgb1 = tinycolor(color1).toRgb();
        var rgb2 = tinycolor(color2).toRgb();
        var p = amount / 100;
        var rgba = {
          r: (rgb2.r - rgb1.r) * p + rgb1.r,
          g: (rgb2.g - rgb1.g) * p + rgb1.g,
          b: (rgb2.b - rgb1.b) * p + rgb1.b,
          a: (rgb2.a - rgb1.a) * p + rgb1.a
        };
        return tinycolor(rgba);
      };
      tinycolor.readability = function(color1, color2) {
        var c1 = tinycolor(color1);
        var c2 = tinycolor(color2);
        return (Math.max(c1.getLuminance(), c2.getLuminance()) + 0.05) / (Math.min(c1.getLuminance(), c2.getLuminance()) + 0.05);
      };
      tinycolor.isReadable = function(color1, color2, wcag2) {
        var readability = tinycolor.readability(color1, color2);
        var wcag2Parms, out;
        out = false;
        wcag2Parms = validateWCAG2Parms(wcag2);
        switch (wcag2Parms.level + wcag2Parms.size) {
          case "AAsmall":
          case "AAAlarge":
            out = readability >= 4.5;
            break;
          case "AAlarge":
            out = readability >= 3;
            break;
          case "AAAsmall":
            out = readability >= 7;
            break;
        }
        return out;
      };
      tinycolor.mostReadable = function(baseColor, colorList, args) {
        var bestColor = null;
        var bestScore = 0;
        var readability;
        var includeFallbackColors, level, size2;
        args = args || {};
        includeFallbackColors = args.includeFallbackColors;
        level = args.level;
        size2 = args.size;
        for (var i = 0; i < colorList.length; i++) {
          readability = tinycolor.readability(baseColor, colorList[i]);
          if (readability > bestScore) {
            bestScore = readability;
            bestColor = tinycolor(colorList[i]);
          }
        }
        if (tinycolor.isReadable(baseColor, bestColor, {
          level,
          size: size2
        }) || !includeFallbackColors) {
          return bestColor;
        } else {
          args.includeFallbackColors = false;
          return tinycolor.mostReadable(baseColor, ["#fff", "#000"], args);
        }
      };
      var names = tinycolor.names = {
        aliceblue: "f0f8ff",
        antiquewhite: "faebd7",
        aqua: "0ff",
        aquamarine: "7fffd4",
        azure: "f0ffff",
        beige: "f5f5dc",
        bisque: "ffe4c4",
        black: "000",
        blanchedalmond: "ffebcd",
        blue: "00f",
        blueviolet: "8a2be2",
        brown: "a52a2a",
        burlywood: "deb887",
        burntsienna: "ea7e5d",
        cadetblue: "5f9ea0",
        chartreuse: "7fff00",
        chocolate: "d2691e",
        coral: "ff7f50",
        cornflowerblue: "6495ed",
        cornsilk: "fff8dc",
        crimson: "dc143c",
        cyan: "0ff",
        darkblue: "00008b",
        darkcyan: "008b8b",
        darkgoldenrod: "b8860b",
        darkgray: "a9a9a9",
        darkgreen: "006400",
        darkgrey: "a9a9a9",
        darkkhaki: "bdb76b",
        darkmagenta: "8b008b",
        darkolivegreen: "556b2f",
        darkorange: "ff8c00",
        darkorchid: "9932cc",
        darkred: "8b0000",
        darksalmon: "e9967a",
        darkseagreen: "8fbc8f",
        darkslateblue: "483d8b",
        darkslategray: "2f4f4f",
        darkslategrey: "2f4f4f",
        darkturquoise: "00ced1",
        darkviolet: "9400d3",
        deeppink: "ff1493",
        deepskyblue: "00bfff",
        dimgray: "696969",
        dimgrey: "696969",
        dodgerblue: "1e90ff",
        firebrick: "b22222",
        floralwhite: "fffaf0",
        forestgreen: "228b22",
        fuchsia: "f0f",
        gainsboro: "dcdcdc",
        ghostwhite: "f8f8ff",
        gold: "ffd700",
        goldenrod: "daa520",
        gray: "808080",
        green: "008000",
        greenyellow: "adff2f",
        grey: "808080",
        honeydew: "f0fff0",
        hotpink: "ff69b4",
        indianred: "cd5c5c",
        indigo: "4b0082",
        ivory: "fffff0",
        khaki: "f0e68c",
        lavender: "e6e6fa",
        lavenderblush: "fff0f5",
        lawngreen: "7cfc00",
        lemonchiffon: "fffacd",
        lightblue: "add8e6",
        lightcoral: "f08080",
        lightcyan: "e0ffff",
        lightgoldenrodyellow: "fafad2",
        lightgray: "d3d3d3",
        lightgreen: "90ee90",
        lightgrey: "d3d3d3",
        lightpink: "ffb6c1",
        lightsalmon: "ffa07a",
        lightseagreen: "20b2aa",
        lightskyblue: "87cefa",
        lightslategray: "789",
        lightslategrey: "789",
        lightsteelblue: "b0c4de",
        lightyellow: "ffffe0",
        lime: "0f0",
        limegreen: "32cd32",
        linen: "faf0e6",
        magenta: "f0f",
        maroon: "800000",
        mediumaquamarine: "66cdaa",
        mediumblue: "0000cd",
        mediumorchid: "ba55d3",
        mediumpurple: "9370db",
        mediumseagreen: "3cb371",
        mediumslateblue: "7b68ee",
        mediumspringgreen: "00fa9a",
        mediumturquoise: "48d1cc",
        mediumvioletred: "c71585",
        midnightblue: "191970",
        mintcream: "f5fffa",
        mistyrose: "ffe4e1",
        moccasin: "ffe4b5",
        navajowhite: "ffdead",
        navy: "000080",
        oldlace: "fdf5e6",
        olive: "808000",
        olivedrab: "6b8e23",
        orange: "ffa500",
        orangered: "ff4500",
        orchid: "da70d6",
        palegoldenrod: "eee8aa",
        palegreen: "98fb98",
        paleturquoise: "afeeee",
        palevioletred: "db7093",
        papayawhip: "ffefd5",
        peachpuff: "ffdab9",
        peru: "cd853f",
        pink: "ffc0cb",
        plum: "dda0dd",
        powderblue: "b0e0e6",
        purple: "800080",
        rebeccapurple: "663399",
        red: "f00",
        rosybrown: "bc8f8f",
        royalblue: "4169e1",
        saddlebrown: "8b4513",
        salmon: "fa8072",
        sandybrown: "f4a460",
        seagreen: "2e8b57",
        seashell: "fff5ee",
        sienna: "a0522d",
        silver: "c0c0c0",
        skyblue: "87ceeb",
        slateblue: "6a5acd",
        slategray: "708090",
        slategrey: "708090",
        snow: "fffafa",
        springgreen: "00ff7f",
        steelblue: "4682b4",
        tan: "d2b48c",
        teal: "008080",
        thistle: "d8bfd8",
        tomato: "ff6347",
        turquoise: "40e0d0",
        violet: "ee82ee",
        wheat: "f5deb3",
        white: "fff",
        whitesmoke: "f5f5f5",
        yellow: "ff0",
        yellowgreen: "9acd32"
      };
      var hexNames = tinycolor.hexNames = flip(names);
      function flip(o) {
        var flipped = {};
        for (var i in o) {
          if (o.hasOwnProperty(i)) {
            flipped[o[i]] = i;
          }
        }
        return flipped;
      }
      function boundAlpha(a) {
        a = parseFloat(a);
        if (isNaN(a) || a < 0 || a > 1) {
          a = 1;
        }
        return a;
      }
      function bound01(n, max2) {
        if (isOnePointZero(n)) n = "100%";
        var processPercent = isPercentage(n);
        n = Math.min(max2, Math.max(0, parseFloat(n)));
        if (processPercent) {
          n = parseInt(n * max2, 10) / 100;
        }
        if (Math.abs(n - max2) < 1e-6) {
          return 1;
        }
        return n % max2 / parseFloat(max2);
      }
      function clamp01(val) {
        return Math.min(1, Math.max(0, val));
      }
      function parseIntFromHex(val) {
        return parseInt(val, 16);
      }
      function isOnePointZero(n) {
        return typeof n == "string" && n.indexOf(".") != -1 && parseFloat(n) === 1;
      }
      function isPercentage(n) {
        return typeof n === "string" && n.indexOf("%") != -1;
      }
      function pad2(c) {
        return c.length == 1 ? "0" + c : "" + c;
      }
      function convertToPercentage(n) {
        if (n <= 1) {
          n = n * 100 + "%";
        }
        return n;
      }
      function convertDecimalToHex(d) {
        return Math.round(parseFloat(d) * 255).toString(16);
      }
      function convertHexToDecimal(h) {
        return parseIntFromHex(h) / 255;
      }
      var matchers = function() {
        var CSS_INTEGER = "[-\\+]?\\d+%?";
        var CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
        var CSS_UNIT = "(?:" + CSS_NUMBER + ")|(?:" + CSS_INTEGER + ")";
        var PERMISSIVE_MATCH3 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
        var PERMISSIVE_MATCH4 = "[\\s|\\(]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")[,|\\s]+(" + CSS_UNIT + ")\\s*\\)?";
        return {
          CSS_UNIT: new RegExp(CSS_UNIT),
          rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
          rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
          hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
          hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
          hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
          hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
          hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
          hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
          hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
          hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
        };
      }();
      function isValidCSSUnit(color) {
        return !!matchers.CSS_UNIT.exec(color);
      }
      function stringInputToObject(color) {
        color = color.replace(trimLeft, "").replace(trimRight, "").toLowerCase();
        var named = false;
        if (names[color]) {
          color = names[color];
          named = true;
        } else if (color == "transparent") {
          return {
            r: 0,
            g: 0,
            b: 0,
            a: 0,
            format: "name"
          };
        }
        var match;
        if (match = matchers.rgb.exec(color)) {
          return {
            r: match[1],
            g: match[2],
            b: match[3]
          };
        }
        if (match = matchers.rgba.exec(color)) {
          return {
            r: match[1],
            g: match[2],
            b: match[3],
            a: match[4]
          };
        }
        if (match = matchers.hsl.exec(color)) {
          return {
            h: match[1],
            s: match[2],
            l: match[3]
          };
        }
        if (match = matchers.hsla.exec(color)) {
          return {
            h: match[1],
            s: match[2],
            l: match[3],
            a: match[4]
          };
        }
        if (match = matchers.hsv.exec(color)) {
          return {
            h: match[1],
            s: match[2],
            v: match[3]
          };
        }
        if (match = matchers.hsva.exec(color)) {
          return {
            h: match[1],
            s: match[2],
            v: match[3],
            a: match[4]
          };
        }
        if (match = matchers.hex8.exec(color)) {
          return {
            r: parseIntFromHex(match[1]),
            g: parseIntFromHex(match[2]),
            b: parseIntFromHex(match[3]),
            a: convertHexToDecimal(match[4]),
            format: named ? "name" : "hex8"
          };
        }
        if (match = matchers.hex6.exec(color)) {
          return {
            r: parseIntFromHex(match[1]),
            g: parseIntFromHex(match[2]),
            b: parseIntFromHex(match[3]),
            format: named ? "name" : "hex"
          };
        }
        if (match = matchers.hex4.exec(color)) {
          return {
            r: parseIntFromHex(match[1] + "" + match[1]),
            g: parseIntFromHex(match[2] + "" + match[2]),
            b: parseIntFromHex(match[3] + "" + match[3]),
            a: convertHexToDecimal(match[4] + "" + match[4]),
            format: named ? "name" : "hex8"
          };
        }
        if (match = matchers.hex3.exec(color)) {
          return {
            r: parseIntFromHex(match[1] + "" + match[1]),
            g: parseIntFromHex(match[2] + "" + match[2]),
            b: parseIntFromHex(match[3] + "" + match[3]),
            format: named ? "name" : "hex"
          };
        }
        return false;
      }
      function validateWCAG2Parms(parms) {
        var level, size2;
        parms = parms || {
          level: "AA",
          size: "small"
        };
        level = (parms.level || "AA").toUpperCase();
        size2 = (parms.size || "small").toLowerCase();
        if (level !== "AA" && level !== "AAA") {
          level = "AA";
        }
        if (size2 !== "small" && size2 !== "large") {
          size2 = "small";
        }
        return {
          level,
          size: size2
        };
      }
      return tinycolor;
    });
  }
});

// node_modules/sigplot/js/ColorMap.js
var require_ColorMap = __commonJS({
  "node_modules/sigplot/js/ColorMap.js"(exports, module) {
    (function() {
      var tinycolor = require_tinycolor();
      if (typeof Object.assign !== "function") {
        Object.defineProperty(Object, "assign", {
          value: function assign(target, varArgs) {
            "use strict";
            if (target == null) {
              throw new TypeError("Cannot convert undefined or null to object");
            }
            var to = Object(target);
            for (var index = 1; index < arguments.length; index++) {
              var nextSource = arguments[index];
              if (nextSource != null) {
                for (var nextKey in nextSource) {
                  if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
                    to[nextKey] = nextSource[nextKey];
                  }
                }
              }
            }
            return to;
          },
          writable: true,
          configurable: true
        });
      }
      var ColorMap = window.ColorMap = function(colors, options) {
        this.options = {
          ncolors: 500,
          alpha: 255
        };
        this.options = Object.assign(this.options, options);
        this.map = [];
        var _min = 0;
        this._low = 0;
        this._high = 1;
        var ncolors = this.options.ncolors;
        this._fscale = ncolors / (this._high - this._low);
        var colorindex = 1;
        var colorBlockIndex = 1;
        colors = JSON.parse(JSON.stringify(colors));
        colors = this._parseColors(colors);
        this.colors = colors;
        var col1 = colors[0];
        var col2 = colors[1];
        var colorStop = colors[1].pos - colors[0].pos;
        var colorsInBlock = ncolors * (colorStop / 100);
        var factorStep = 1 / colorsInBlock;
        for (var n = 0; n < ncolors - 2; n++) {
          if (colorBlockIndex > colorsInBlock) {
            col1 = colors[colorindex];
            col2 = colors[colorindex + 1];
            if (col2 === void 0) {
              break;
            }
            if (col1.pos >= 100 && col2.pos >= 100) {
              break;
            }
            var colorStop = col2.pos - col1.pos;
            var colorsInBlock = ncolors * (colorStop / 100);
            var factorStep = 1 / colorsInBlock;
            var colorBlockIndex = 1;
            colorindex += 1;
          }
          this._addColor(this.interpolate(col1, col2, factorStep * colorBlockIndex));
          colorBlockIndex += 1;
        }
        this._addColor(colors[colorindex]);
        this._addColor(colors[0], true);
      };
      ColorMap.prototype = {
        _addColor: function(color, front) {
          color.hex = this._rgbToHex(color.red, color.green, color.blue);
          color.color = color.alpha << 24 | // alpha
          color.blue << 16 | // blue
          color.green << 8 | // green
          color.red;
          if (front) {
            this.map.unshift(color);
          } else {
            this.map.push(color);
          }
        },
        _parseColors: function(colors) {
          for (var i = 0, c = colors.length; i < c; i++) {
            var color = colors[i];
            if (typeof color === "string") {
              colors[i] = this._hexToRgb(color);
              color = tinycolor(color);
              color = color.toRgb();
              colors[i] = { red: color.r, green: color.g, blue: color.b, alpha: this.options.alpha };
            } else if (color.hasOwnProperty("color")) {
              var newColor = tinycolor(color.color);
              newColor = newColor.toRgb();
              newColor = { red: newColor.r, green: newColor.g, blue: newColor.b, alpha: this.options.alpha };
              if (color.hasOwnProperty("pos")) {
                newColor.pos = color.pos;
              }
              colors[i] = newColor;
            } else {
              if (color.red === void 0 && color.green === void 0 && color.blue === void 0) {
                colors[i].red = Math.floor(Math.round(255 * color[0]));
                colors[i].green = Math.floor(Math.round(255 * color[1]));
                colors[i].blue = Math.floor(Math.round(255 * color[2]));
              } else {
                colors[i].red = Math.floor(Math.round(255 * (color.red / 100)));
                colors[i].green = Math.floor(Math.round(255 * (color.green / 100)));
                colors[i].blue = Math.floor(Math.round(255 * (color.blue / 100)));
              }
            }
            if (!colors[i].hasOwnProperty("alpha")) {
              colors[i].alpha = this.options.alpha;
            }
          }
          return this._checkColorStops(colors);
        },
        _checkColorStops: function(colors) {
          var lastStop = 0;
          var colorsWithNoStops = 0;
          for (var i = 0, c = colors.length; i < c; i++) {
            var color = colors[i];
            if (!color.hasOwnProperty("pos")) {
              colorsWithNoStops += 1;
            } else {
              if (colorsWithNoStops) {
                var stopSize = (color.pos - lastStop) / colorsWithNoStops;
                var currentPos = color.pos;
                for (var z = 1; z <= colorsWithNoStops; z++) {
                  colors[i - z].pos = currentPos - stopSize;
                  currentPos -= stopSize;
                }
              }
              colorsWithNoStops = 0;
            }
          }
          if (colorsWithNoStops) {
            var currentPos = 100;
            colors[colors.length - 1].pos = currentPos;
            if (lastStop === 0) {
              colors[0].pos = 0;
              colorsWithNoStops -= 1;
            }
            var stopSize = (currentPos - lastStop) / colorsWithNoStops;
            var i = colors.length - 1;
            for (var z = 1; z < colorsWithNoStops; z++) {
              colors[i - z].pos = currentPos - stopSize;
              currentPos -= stopSize;
            }
          }
          return colors;
        },
        _componentToHex: function(c) {
          var hex = c.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        },
        _rgbToHex: function(r, g, b) {
          return "#" + this._componentToHex(r) + this._componentToHex(g) + this._componentToHex(b);
        },
        _hexToRgb: function(hex) {
          var result2 = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
          return result2 ? {
            red: parseInt(result2[1], 16),
            green: parseInt(result2[2], 16),
            blue: parseInt(result2[3], 16)
          } : null;
        },
        getColor: function(number) {
          var colorindex = this.getColorIndex(number);
          return this.map[colorindex];
        },
        getColorByIndex: function(colorindex) {
          return this.map[colorindex];
        },
        getColorIndex: function(number) {
          var n = (number - this._low) * this._fscale;
          var colorindex = ~~n;
          if (colorindex > this.map.length - 1) {
            colorindex = this.map.length - 1;
          } else if (colorindex < 0) {
            colorindex = 0;
          }
          return colorindex;
        },
        getNColors: function() {
          return this.map.length;
        },
        setRange: function(low, high) {
          if (this._low !== low || this._high !== high) {
            this._low = low;
            this._high = high;
            this._fscale = this.map.length / Math.abs(this._high - this._low);
          }
        },
        interpolate: function(col1, col2, factor) {
          return {
            red: col1.red + factor * (col2.red - col1.red),
            green: col1.green + factor * (col2.green - col1.green),
            blue: col1.blue + factor * (col2.blue - col1.blue),
            alpha: col1.alpha + factor * (col2.alpha - col1.alpha)
          };
        }
      };
      module.exports = ColorMap;
    })();
  }
});

// node_modules/sigplot/js/CanvasInput.js
var require_CanvasInput = __commonJS({
  "node_modules/sigplot/js/CanvasInput.js"(exports, module) {
    (function() {
      var inputs = [];
      var CanvasInput = window.CanvasInput = function(o) {
        var self2 = this;
        o = o ? o : {};
        self2._canvas = o.canvas || null;
        self2._ctx = self2._canvas ? self2._canvas.getContext("2d") : null;
        self2._x = o.x || 0;
        self2._y = o.y || 0;
        self2._extraX = o.extraX || 0;
        self2._extraY = o.extraY || 0;
        self2._fontSize = o.fontSize || 14;
        self2._fontFamily = o.fontFamily || "Arial";
        self2._fontColor = o.fontColor || "#000";
        self2._placeHolderColor = o.placeHolderColor || "#bfbebd";
        self2._fontWeight = o.fontWeight || "normal";
        self2._fontStyle = o.fontStyle || "normal";
        self2._readonly = o.readonly || false;
        self2._maxlength = o.maxlength || null;
        self2._width = o.width || 150;
        self2._height = o.height || self2._fontSize;
        self2._padding = o.padding >= 0 ? o.padding : 5;
        self2._borderWidth = o.borderWidth >= 0 ? o.borderWidth : 1;
        self2._borderColor = o.borderColor || "#959595";
        self2._borderRadius = o.borderRadius >= 0 ? o.borderRadius : 3;
        self2._backgroundImage = o.backgroundImage || "";
        self2._boxShadow = o.boxShadow || "1px 1px 0px rgba(255, 255, 255, 1)";
        self2._innerShadow = o.innerShadow || "0px 0px 4px rgba(0, 0, 0, 0.4)";
        self2._selectionColor = o.selectionColor || "rgba(179, 212, 253, 0.8)";
        self2._placeHolder = o.placeHolder || "";
        self2._value = o.value || self2._placeHolder;
        self2._onsubmit = o.onsubmit || function() {
        };
        self2._onkeydown = o.onkeydown || function() {
        };
        self2._onkeyup = o.onkeyup || function() {
        };
        self2._onfocus = o.onfocus || function() {
        };
        self2._onblur = o.onblur || function() {
        };
        self2._cursor = false;
        self2._cursorPos = 0;
        self2._hasFocus = false;
        self2._selection = [0, 0];
        self2._wasOver = false;
        self2._renderOnReturn = o.renderOnReturn !== void 0 ? o.renderOnReturn : true;
        self2._disableBlur = o.disableBlur || false;
        self2._tabToClear = o.tabToClear || false;
        self2.boxShadow(self2._boxShadow, true);
        self2._calcWH();
        self2._renderCanvas = document.createElement("canvas");
        self2._renderCanvas.setAttribute("width", self2.outerW);
        self2._renderCanvas.setAttribute("height", self2.outerH);
        self2._renderCtx = self2._renderCanvas.getContext("2d");
        self2._shadowCanvas = document.createElement("canvas");
        self2._shadowCanvas.setAttribute("width", self2._width + self2._padding * 2);
        self2._shadowCanvas.setAttribute("height", self2._height + self2._padding * 2);
        self2._shadowCtx = self2._shadowCanvas.getContext("2d");
        if (typeof o.backgroundGradient !== "undefined") {
          self2._backgroundColor = self2._renderCtx.createLinearGradient(
            0,
            0,
            0,
            self2.outerH
          );
          self2._backgroundColor.addColorStop(0, o.backgroundGradient[0]);
          self2._backgroundColor.addColorStop(1, o.backgroundGradient[1]);
        } else {
          self2._backgroundColor = o.backgroundColor || "#fff";
        }
        if (self2._canvas) {
          self2.mousemoveCanvasListener = function(e) {
            e = e || window.event;
            self2.mousemove(e, self2);
          };
          self2._canvas.addEventListener("mousemove", self2.mousemoveCanvasListener, false);
          self2.mousedownCanvasListener = function(e) {
            e = e || window.event;
            self2.mousedown(e, self2);
          };
          self2._canvas.addEventListener("mousedown", self2.mousedownCanvasListener, false);
          self2.mouseupCanvasListener = function(e) {
            e = e || window.event;
            self2.mouseup(e, self2);
          };
          self2._canvas.addEventListener("mouseup", self2.mouseupCanvasListener, false);
        }
        self2.mouseupWindowListener = function(e) {
          e = e || window.event;
          if (self2._hasFocus && !self2._mouseDown) {
            self2.blur();
          }
        };
        window.addEventListener("mouseup", self2.mouseupWindowListener, true);
        self2.keydownWindowListener = function(e) {
          e = e || window.event;
          if (self2._hasFocus) {
            self2.keydown(e, self2);
          }
        };
        window.addEventListener("keydown", self2.keydownWindowListener, false);
        self2.keyupWindowListener = function(e) {
          e = e || window.event;
          if (self2._hasFocus) {
            self2._onkeyup(e, self2);
          }
        };
        window.addEventListener("keyup", self2.keyupWindowListener, false);
        self2.pasteWindowListener = function(e) {
          e = e || window.event;
          if (self2._hasFocus) {
            var text = e.clipboardData.getData("text/plain"), startText = self2._value.substr(0, self2._cursorPos), endText = self2._value.substr(self2._cursorPos);
            self2._value = startText + text + endText;
            self2._cursorPos += text.length;
            self2.render();
          }
        };
        window.addEventListener("paste", self2.pasteWindowListener, false);
        inputs.push(self2);
        self2._inputsIndex = inputs.length - 1;
        self2.render();
      };
      CanvasInput.prototype = {
        /**
         * Get/set the main canvas.
         * @param  {Object} data Canvas reference.
         * @return {Mixed}      CanvasInput or current canvas.
         */
        canvas: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._canvas = data;
            self2._ctx = self2._canvas.getContext("2d");
            return self2.render();
          } else {
            return self2._canvas;
          }
        },
        /**
         * Get/set the x-position.
         * @param  {Number} data The pixel position along the x-coordinate.
         * @return {Mixed}      CanvasInput or current x-value.
         */
        x: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._x = data;
            return self2.render();
          } else {
            return self2._x;
          }
        },
        /**
         * Get/set the y-position.
         * @param  {Number} data The pixel position along the y-coordinate.
         * @return {Mixed}      CanvasInput or current y-value.
         */
        y: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._y = data;
            return self2.render();
          } else {
            return self2._y;
          }
        },
        /**
         * Get/set the extra x-position (generally used when no canvas is specified).
         * @param  {Number} data The pixel position along the x-coordinate.
         * @return {Mixed}      CanvasInput or current x-value.
         */
        extraX: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._extraX = data;
            return self2.render();
          } else {
            return self2._extraX;
          }
        },
        /**
         * Get/set the extra y-position (generally used when no canvas is specified).
         * @param  {Number} data The pixel position along the y-coordinate.
         * @return {Mixed}      CanvasInput or current y-value.
         */
        extraY: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._extraY = data;
            return self2.render();
          } else {
            return self2._extraY;
          }
        },
        /**
         * Get/set the font size.
         * @param  {Number} data Font size.
         * @return {Mixed}      CanvasInput or current font size.
         */
        fontSize: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._fontSize = data;
            return self2.render();
          } else {
            return self2._fontSize;
          }
        },
        /**
         * Get/set the font family.
         * @param  {String} data Font family.
         * @return {Mixed}      CanvasInput or current font family.
         */
        fontFamily: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._fontFamily = data;
            return self2.render();
          } else {
            return self2._fontFamily;
          }
        },
        /**
         * Get/set the font color.
         * @param  {String} data Font color.
         * @return {Mixed}      CanvasInput or current font color.
         */
        fontColor: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._fontColor = data;
            return self2.render();
          } else {
            return self2._fontColor;
          }
        },
        /**
         * Get/set the place holder font color.
         * @param  {String} data Font color.
         * @return {Mixed}      CanvasInput or current place holder font color.
         */
        placeHolderColor: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._placeHolderColor = data;
            return self2.render();
          } else {
            return self2._placeHolderColor;
          }
        },
        /**
         * Get/set the font weight.
         * @param  {String} data Font weight.
         * @return {Mixed}      CanvasInput or current font weight.
         */
        fontWeight: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._fontWeight = data;
            return self2.render();
          } else {
            return self2._fontWeight;
          }
        },
        /**
         * Get/set the font style.
         * @param  {String} data Font style.
         * @return {Mixed}      CanvasInput or current font style.
         */
        fontStyle: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._fontStyle = data;
            return self2.render();
          } else {
            return self2._fontStyle;
          }
        },
        /**
         * Get/set the width of the text box.
         * @param  {Number} data Width in pixels.
         * @return {Mixed}      CanvasInput or current width.
         */
        width: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._width = data;
            self2._calcWH();
            self2._updateCanvasWH();
            return self2.render();
          } else {
            return self2._width;
          }
        },
        /**
         * Get/set the height of the text box.
         * @param  {Number} data Height in pixels.
         * @return {Mixed}      CanvasInput or current height.
         */
        height: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._height = data;
            self2._calcWH();
            self2._updateCanvasWH();
            return self2.render();
          } else {
            return self2._height;
          }
        },
        /**
         * Get/set the padding of the text box.
         * @param  {Number} data Padding in pixels.
         * @return {Mixed}      CanvasInput or current padding.
         */
        padding: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._padding = data;
            self2._calcWH();
            self2._updateCanvasWH();
            return self2.render();
          } else {
            return self2._padding;
          }
        },
        /**
         * Get/set the border width.
         * @param  {Number} data Border width.
         * @return {Mixed}      CanvasInput or current border width.
         */
        borderWidth: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._borderWidth = data;
            self2._calcWH();
            self2._updateCanvasWH();
            return self2.render();
          } else {
            return self2._borderWidth;
          }
        },
        /**
         * Get/set the border color.
         * @param  {String} data Border color.
         * @return {Mixed}      CanvasInput or current border color.
         */
        borderColor: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._borderColor = data;
            return self2.render();
          } else {
            return self2._borderColor;
          }
        },
        /**
         * Get/set the border radius.
         * @param  {Number} data Border radius.
         * @return {Mixed}      CanvasInput or current border radius.
         */
        borderRadius: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._borderRadius = data;
            return self2.render();
          } else {
            return self2._borderRadius;
          }
        },
        /**
         * Get/set the background color.
         * @param  {Number} data Background color.
         * @return {Mixed}      CanvasInput or current background color.
         */
        backgroundColor: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._backgroundColor = data;
            return self2.render();
          } else {
            return self2._backgroundColor;
          }
        },
        /**
         * Get/set the background gradient.
         * @param  {Number} data Background gradient.
         * @return {Mixed}      CanvasInput or current background gradient.
         */
        backgroundGradient: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._backgroundColor = self2._renderCtx.createLinearGradient(
              0,
              0,
              0,
              self2.outerH
            );
            self2._backgroundColor.addColorStop(0, data[0]);
            self2._backgroundColor.addColorStop(1, data[1]);
            return self2.render();
          } else {
            return self2._backgroundColor;
          }
        },
        /**
         * Get/set the box shadow.
         * @param  {String} data     Box shadow in CSS format (1px 1px 1px rgba(0, 0, 0.5)).
         * @param  {Boolean} doReturn (optional) True to prevent a premature render.
         * @return {Mixed}          CanvasInput or current box shadow.
         */
        boxShadow: function(data, doReturn) {
          var self2 = this;
          if (typeof data !== "undefined") {
            var boxShadow = data.split("px ");
            self2._boxShadow = {
              x: self2._boxShadow === "none" ? 0 : parseInt(boxShadow[0], 10),
              y: self2._boxShadow === "none" ? 0 : parseInt(boxShadow[1], 10),
              blur: self2._boxShadow === "none" ? 0 : parseInt(boxShadow[2], 10),
              color: self2._boxShadow === "none" ? "" : boxShadow[3]
            };
            if (self2._boxShadow.x < 0) {
              self2.shadowL = Math.abs(self2._boxShadow.x) + self2._boxShadow.blur;
              self2.shadowR = self2._boxShadow.blur + self2._boxShadow.x;
            } else {
              self2.shadowL = Math.abs(self2._boxShadow.blur - self2._boxShadow.x);
              self2.shadowR = self2._boxShadow.blur + self2._boxShadow.x;
            }
            if (self2._boxShadow.y < 0) {
              self2.shadowT = Math.abs(self2._boxShadow.y) + self2._boxShadow.blur;
              self2.shadowB = self2._boxShadow.blur + self2._boxShadow.y;
            } else {
              self2.shadowT = Math.abs(self2._boxShadow.blur - self2._boxShadow.y);
              self2.shadowB = self2._boxShadow.blur + self2._boxShadow.y;
            }
            self2.shadowW = self2.shadowL + self2.shadowR;
            self2.shadowH = self2.shadowT + self2.shadowB;
            self2._calcWH();
            if (!doReturn) {
              self2._updateCanvasWH();
              return self2.render();
            }
          } else {
            return self2._boxShadow;
          }
        },
        /**
         * Get/set the inner shadow.
         * @param  {String} data In the format of a CSS box shadow (1px 1px 1px rgba(0, 0, 0.5)).
         * @return {Mixed}          CanvasInput or current inner shadow.
         */
        innerShadow: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._innerShadow = data;
            return self2.render();
          } else {
            return self2._innerShadow;
          }
        },
        /**
         * Get/set the text selection color.
         * @param  {String} data Color.
         * @return {Mixed}      CanvasInput or current selection color.
         */
        selectionColor: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._selectionColor = data;
            return self2.render();
          } else {
            return self2._selectionColor;
          }
        },
        /**
         * Get/set the place holder text.
         * @param  {String} data Place holder text.
         * @return {Mixed}      CanvasInput or current place holder text.
         */
        placeHolder: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._placeHolder = data;
            return self2.render();
          } else {
            return self2._placeHolder;
          }
        },
        /**
         * Get/set the current text box value.
         * @param  {String} data Text value.
         * @return {Mixed}      CanvasInput or current text value.
         */
        value: function(data) {
          var self2 = this;
          if (typeof data !== "undefined") {
            self2._value = data;
            return self2.focus();
          } else {
            return self2._value;
          }
        },
        /**
         * Set or fire the onsubmit event.
         * @param  {Function} fn Custom callback.
         */
        onsubmit: function(fn) {
          var self2 = this;
          if (typeof fn !== "undefined") {
            self2._onsubmit = fn;
            return self2;
          } else {
            self2._onsubmit();
          }
        },
        /**
         * Set or fire the onkeydown event.
         * @param  {Function} fn Custom callback.
         */
        onkeydown: function(fn) {
          var self2 = this;
          if (typeof fn !== "undefined") {
            self2._onkeydown = fn;
            return self2;
          } else {
            self2._onkeydown();
          }
        },
        /**
         * Set or fire the onkeyup event.
         * @param  {Function} fn Custom callback.
         */
        onkeyup: function(fn) {
          var self2 = this;
          if (typeof fn !== "undefined") {
            self2._onkeyup = fn;
            return self2;
          } else {
            self2._onkeyup();
          }
        },
        /**
         * Place focus on the CanvasInput box, placing the cursor
         * either at the end of the text or where the user clicked.
         * @param  {Number} pos (optional) The position to place the cursor.
         * @return {CanvasInput}
         */
        focus: function(pos) {
          var self2 = this, input;
          if (self2._readonly) {
            return;
          }
          if (!self2._hasFocus) {
            self2._onfocus(self2);
          }
          if (!self2._selectionUpdated) {
            self2._selection = [0, 0];
          } else {
            delete self2._selectionUpdated;
          }
          self2._cursorPos = typeof pos === "number" ? pos : self2._clipText().length;
          if (self2._placeHolder === self2._value) {
            self2._value = "";
          }
          self2._hasFocus = true;
          self2._cursor = true;
          if (self2._cursorInterval) {
            clearInterval(self2._cursorInterval);
          }
          self2._cursorInterval = setInterval(function() {
            self2._cursor = !self2._cursor;
            self2.render();
          }, 500);
          var nav = navigator.userAgent.toLowerCase(), isChromeMobile = nav.indexOf("chrome") >= 0 && nav.indexOf("mobile") >= 0 && nav.indexOf("android") >= 0;
          var isMobile = typeof window.orientation !== "undefined";
          if (isMobile && !isChromeMobile && document && document.createElement && (input = document.createElement("input"))) {
            input.type = "text";
            input.style.opacity = 0;
            input.style.position = "absolute";
            input.style.left = self2._x + self2._extraX + (self2._canvas ? self2._canvas.offsetLeft : 0) + "px";
            input.style.top = self2._y + self2._extraY + (self2._canvas ? self2._canvas.offsetTop : 0) + "px";
            input.style.width = self2._width;
            input.style.height = 0;
            document.body.appendChild(input);
            input.focus();
            input.addEventListener("blur", function() {
              self2.blur(self2);
            }, false);
          } else if (isMobile) {
            self2.value(prompt(self2._placeHolder) || "");
          }
          return self2.render();
        },
        /**
         * Removes focus from the CanvasInput box.
         * @param  {Object} _this Reference to this.
         * @return {CanvasInput}
         */
        blur: function(_this) {
          var self2 = _this || this;
          if (!self2._disableBlur) {
            self2._onblur(self2);
            if (self2._cursorInterval) {
              clearInterval(self2._cursorInterval);
            }
            self2._hasFocus = false;
            self2._cursor = false;
            self2._selection = [0, 0];
            if (self2._value === "") {
              self2._value = self2._placeHolder;
            }
          }
          return self2.render();
        },
        /**
         * Maintains continual focus on the CanvasInput by disabling blur.
         * @param {Object} _this Reference to this.
         */
        disableBlur: function(_this) {
          var self2 = _this || this;
          self2._disableBlur = true;
        },
        /**
         * Allows the CanvasInput to blur or focus by re-enabling blur.
         * @param {Object} _this Reference to this.
         */
        enableBlur: function(_this) {
          var self2 = _this || this;
          self2._disableBlur = false;
        },
        /**
         * Fired with the keydown event to draw the typed characters.
         * @param  {Event}       e    The keydown event.
         * @param  {CanvasInput} self
         * @return {CanvasInput}
         */
        keydown: function(e, self2) {
          var keyCode = e.which, isShift = e.shiftKey, key = null, startText, endText;
          if (!self2._hasFocus) {
            return;
          }
          self2._onkeydown(e, self2);
          if (keyCode === 65 && (e.ctrlKey || e.metaKey)) {
            self2._selection = [0, self2._value.length];
            e.preventDefault();
            return self2.render();
          }
          if (keyCode === 17 || e.metaKey || e.ctrlKey) {
            return self2;
          }
          e.preventDefault();
          if (keyCode === 8) {
            if (!self2._clearSelection()) {
              if (self2._cursorPos > 0) {
                startText = self2._value.substr(0, self2._cursorPos - 1);
                endText = self2._value.substr(self2._cursorPos, self2._value.length);
                self2._value = startText + endText;
                self2._cursorPos--;
              }
            }
          } else if (keyCode === 37) {
            if (self2._cursorPos > 0) {
              self2._cursorPos--;
              self2._cursor = true;
              self2._selection = [0, 0];
            }
          } else if (keyCode === 39) {
            if (self2._cursorPos < self2._value.length) {
              self2._cursorPos++;
              self2._cursor = true;
              self2._selection = [0, 0];
            }
          } else if (keyCode === 13) {
            self2._onsubmit(e, self2);
          } else if (keyCode === 9) {
            if (self2._tabToClear) {
              self2._value = "";
              self2._cursorPos = 0;
            } else {
              var next = inputs[self2._inputsIndex + 1] ? self2._inputsIndex + 1 : 0;
              if (next !== self2._inputsIndex) {
                self2.blur();
                setTimeout(function() {
                  inputs[next].focus();
                }, 10);
              }
            }
          } else if (key = self2._mapCodeToKey(isShift, keyCode)) {
            self2._clearSelection();
            if (self2._maxlength && self2._maxlength <= self2._value.length) {
              return;
            }
            startText = self2._value ? self2._value.substr(0, self2._cursorPos) : "";
            endText = self2._value ? self2._value.substr(self2._cursorPos) : "";
            self2._value = startText + key + endText;
            self2._cursorPos++;
          }
          if (keyCode == 13 && self2._renderOnReturn || keyCode !== 13) {
            return self2.render();
          } else {
            return function() {
            };
          }
        },
        /**
         * Fired with the click event on the canvas, and puts focus on/off
         * based on where the user clicks.
         * @param  {Event}       e    The click event.
         * @param  {CanvasInput} self
         * @return {CanvasInput}
         */
        click: function(e, self2) {
          var mouse = self2._mousePos(e), x = mouse.x, y = mouse.y;
          if (self2._endSelection) {
            delete self2._endSelection;
            delete self2._selectionUpdated;
            return;
          }
          if (self2._canvas && self2._overInput(x, y) || !self2._canvas) {
            if (self2._mouseDown) {
              self2._mouseDown = false;
              self2.click(e, self2);
              return self2.focus(self2._clickPos(x, y));
            }
          } else {
            return self2.blur();
          }
        },
        /**
         * Fired with the mousemove event to update the default cursor.
         * @param  {Event}       e    The mousemove event.
         * @param  {CanvasInput} self
         * @return {CanvasInput}
         */
        mousemove: function(e, self2) {
          var mouse = self2._mousePos(e), x = mouse.x, y = mouse.y, isOver = self2._overInput(x, y);
          if (isOver && self2._canvas) {
            self2._canvas.style.cursor = "text";
            self2._wasOver = true;
          } else if (self2._wasOver && self2._canvas) {
            self2._canvas.style.cursor = "default";
            self2._wasOver = false;
          }
          if (self2._hasFocus && self2._selectionStart >= 0) {
            var curPos = self2._clickPos(x, y), start = Math.min(self2._selectionStart, curPos), end = Math.max(self2._selectionStart, curPos);
            if (!isOver) {
              self2._selectionUpdated = true;
              self2._endSelection = true;
              delete self2._selectionStart;
              self2.render();
              return;
            }
            if (self2._selection[0] !== start || self2._selection[1] !== end) {
              self2._selection = [start, end];
              self2.render();
            }
          }
        },
        /**
         * Fired with the mousedown event to start a selection drag.
         * @param  {Event} e    The mousedown event.
         * @param  {CanvasInput} self
         */
        mousedown: function(e, self2) {
          var mouse = self2._mousePos(e), x = mouse.x, y = mouse.y, isOver = self2._overInput(x, y);
          self2._mouseDown = isOver;
          if (self2._hasFocus && isOver) {
            self2._selectionStart = self2._clickPos(x, y);
          }
        },
        /**
         * Fired with the mouseup event to end a selection drag.
         * @param  {Event} e    The mouseup event.
         * @param  {CanvasInput} self
         */
        mouseup: function(e, self2) {
          var mouse = self2._mousePos(e), x = mouse.x, y = mouse.y;
          var isSelection = self2._clickPos(x, y) !== self2._selectionStart;
          if (self2._hasFocus && self2._selectionStart >= 0 && self2._overInput(x, y) && isSelection) {
            self2._selectionUpdated = true;
            delete self2._selectionStart;
            self2.render();
          } else {
            delete self2._selectionStart;
          }
          self2.click(e, self2);
        },
        /**
         * Helper method to get the off-DOM canvas.
         * @return {Object} Reference to the canvas.
         */
        renderCanvas: function() {
          return this._renderCanvas;
        },
        /**
         * Helper method to remove all event listeners, stop the blinking cursor and
         * reset the cursor style.
         */
        cleanup: function() {
          this._canvas.removeEventListener("mouseup", this.mouseupCanvasListener, false);
          this._canvas.removeEventListener("mousedown", this.mousedownCanvasListener, false);
          this._canvas.removeEventListener("mousemove", this.mousemoveCanvasListener, false);
          window.removeEventListener("keydown", this.keydownWindowListener, false);
          window.removeEventListener("keyup", this.keyupWindowListener, false);
          window.removeEventListener("mouseup", this.mouseupWindowListener, true);
          window.removeEventListener("paste", this.pasteWindowListener, false);
          clearInterval(this._cursorInterval);
          this._canvas.style.cursor = "default";
          for (var i = inputs.length - 1; i >= 0; i--) {
            if (inputs[i] === this) {
              inputs.splice(i, 1);
            }
          }
        },
        /**
         * Clears and redraws the CanvasInput on an off-DOM canvas,
         * and if a main canvas is provided, draws it all onto that.
         * @return {CanvasInput}
         */
        render: function() {
          var self2 = this, ctx = self2._renderCtx, w = self2.outerW, h = self2.outerH, br = self2._borderRadius, bw = self2._borderWidth, sw = self2.shadowW, sh = self2.shadowH;
          ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
          ctx.shadowOffsetX = self2._boxShadow.x;
          ctx.shadowOffsetY = self2._boxShadow.y;
          ctx.shadowBlur = self2._boxShadow.blur;
          ctx.shadowColor = self2._boxShadow.color;
          if (self2._borderWidth > 0) {
            ctx.fillStyle = self2._borderColor;
            self2._roundedRect(ctx, self2.shadowL, self2.shadowT, w - sw, h - sh, br);
            ctx.fill();
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            ctx.shadowBlur = 0;
          }
          self2._drawTextBox(function() {
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            ctx.shadowBlur = 0;
            var text = self2._clipText();
            var paddingBorder = self2._padding + self2._borderWidth + self2.shadowT;
            if (self2._selection[1] > 0) {
              var selectOffset = self2._textWidth(text.substring(0, self2._selection[0])), selectWidth = self2._textWidth(text.substring(self2._selection[0], self2._selection[1]));
              ctx.fillStyle = self2._selectionColor;
              ctx.fillRect(paddingBorder + selectOffset, paddingBorder, selectWidth, self2._height);
            }
            ctx.fillStyle = self2._placeHolder === self2._value && self2._value !== "" ? self2._placeHolderColor : self2._fontColor;
            if (self2._cursor) {
              var cursorOffset = self2._textWidth(text.substring(0, self2._cursorPos));
              ctx.fillRect(paddingBorder + cursorOffset, paddingBorder, 1, self2._height);
            }
            var textX = self2._padding + self2._borderWidth + self2.shadowL, textY = Math.round(paddingBorder + self2._height / 2);
            ctx.font = self2._fontStyle + " " + self2._fontWeight + " " + self2._fontSize + "px " + self2._fontFamily;
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(text, textX, textY);
            var innerShadow = self2._innerShadow.split("px "), isOffsetX = self2._innerShadow === "none" ? 0 : parseInt(innerShadow[0], 10), isOffsetY = self2._innerShadow === "none" ? 0 : parseInt(innerShadow[1], 10), isBlur = self2._innerShadow === "none" ? 0 : parseInt(innerShadow[2], 10), isColor = self2._innerShadow === "none" ? "" : innerShadow[3];
            if (isBlur > 0) {
              var shadowCtx = self2._shadowCtx, scw = shadowCtx.canvas.width, sch = shadowCtx.canvas.height;
              shadowCtx.clearRect(0, 0, scw, sch);
              shadowCtx.shadowBlur = isBlur;
              shadowCtx.shadowColor = isColor;
              shadowCtx.shadowOffsetX = 0;
              shadowCtx.shadowOffsetY = isOffsetY;
              shadowCtx.fillRect(-1 * w, -100, 3 * w, 100);
              shadowCtx.shadowOffsetX = isOffsetX;
              shadowCtx.shadowOffsetY = 0;
              shadowCtx.fillRect(scw, -1 * h, 100, 3 * h);
              shadowCtx.shadowOffsetX = 0;
              shadowCtx.shadowOffsetY = isOffsetY;
              shadowCtx.fillRect(-1 * w, sch, 3 * w, 100);
              shadowCtx.shadowOffsetX = isOffsetX;
              shadowCtx.shadowOffsetY = 0;
              shadowCtx.fillRect(-100, -1 * h, 100, 3 * h);
              self2._roundedRect(ctx, bw + self2.shadowL, bw + self2.shadowT, w - bw * 2 - sw, h - bw * 2 - sh, br);
              ctx.clip();
              ctx.drawImage(self2._shadowCanvas, 0, 0, scw, sch, bw + self2.shadowL, bw + self2.shadowT, scw, sch);
            }
            if (self2._ctx) {
              self2._ctx.clearRect(self2._x, self2._y, ctx.canvas.width, ctx.canvas.height);
              self2._ctx.drawImage(self2._renderCanvas, self2._x, self2._y);
            }
            return self2;
          });
        },
        /**
         * Draw the text box area with either an image or background color.
         * @param  {Function} fn Callback.
         */
        _drawTextBox: function(fn) {
          var self2 = this, ctx = self2._renderCtx, w = self2.outerW, h = self2.outerH, br = self2._borderRadius, bw = self2._borderWidth, sw = self2.shadowW, sh = self2.shadowH;
          if (self2._backgroundImage === "") {
            ctx.fillStyle = self2._backgroundColor;
            self2._roundedRect(ctx, bw + self2.shadowL, bw + self2.shadowT, w - bw * 2 - sw, h - bw * 2 - sh, br);
            ctx.fill();
            fn();
          } else {
            var img = new Image();
            img.src = self2._backgroundImage;
            img.onload = function() {
              ctx.drawImage(img, 0, 0, img.width, img.height, bw + self2.shadowL, bw + self2.shadowT, w, h);
              fn();
            };
          }
        },
        /**
         * Deletes selected text in selection range and repositions cursor.
         * @return {Boolean} true if text removed.
         */
        _clearSelection: function() {
          var self2 = this;
          if (self2._selection[1] > 0) {
            var start = self2._selection[0], end = self2._selection[1];
            self2._value = self2._value.substr(0, start) + self2._value.substr(end);
            self2._cursorPos = start;
            self2._cursorPos = self2._cursorPos < 0 ? 0 : self2._cursorPos;
            self2._selection = [0, 0];
            return true;
          }
          return false;
        },
        /**
         * Clip the text string to only return what fits in the visible text box.
         * @param  {String} value The text to clip.
         * @return {String} The clipped text.
         */
        _clipText: function(value) {
          var self2 = this;
          value = typeof value === "undefined" ? self2._value : value;
          var textWidth = self2._textWidth(value), fillPer = textWidth / (self2._width - self2._padding), text = fillPer > 1 ? value.substr(-1 * Math.floor(value.length / fillPer)) : value;
          return text + "";
        },
        /**
         * Gets the pixel with of passed text.
         * @param  {String} text The text to measure.
         * @return {Number}      The measured width.
         */
        _textWidth: function(text) {
          var self2 = this, ctx = self2._renderCtx;
          ctx.font = self2._fontStyle + " " + self2._fontWeight + " " + self2._fontSize + "px " + self2._fontFamily;
          ctx.textAlign = "left";
          return ctx.measureText(text).width;
        },
        /**
         * Recalculate the outer with and height of the text box.
         */
        _calcWH: function() {
          var self2 = this;
          self2.outerW = self2._width + self2._padding * 2 + self2._borderWidth * 2 + self2.shadowW;
          self2.outerH = self2._height + self2._padding * 2 + self2._borderWidth * 2 + self2.shadowH;
        },
        /**
         * Update the width and height of the off-DOM canvas when attributes are changed.
         */
        _updateCanvasWH: function() {
          var self2 = this, oldW = self2._renderCanvas.width, oldH = self2._renderCanvas.height;
          self2._renderCanvas.setAttribute("width", self2.outerW);
          self2._renderCanvas.setAttribute("height", self2.outerH);
          self2._shadowCanvas.setAttribute("width", self2._width + self2._padding * 2);
          self2._shadowCanvas.setAttribute("height", self2._height + self2._padding * 2);
          if (self2._ctx) {
            self2._ctx.clearRect(self2._x, self2._y, oldW, oldH);
          }
        },
        /**
         * Creates the path for a rectangle with rounded corners.
         * Must call ctx.fill() after calling this to draw the rectangle.
         * @param  {Object} ctx Canvas context.
         * @param  {Number} x   x-coordinate to draw from.
         * @param  {Number} y   y-coordinate to draw from.
         * @param  {Number} w   Width of rectangle.
         * @param  {Number} h   Height of rectangle.
         * @param  {Number} r   Border radius.
         */
        _roundedRect: function(ctx, x, y, w, h, r) {
          if (w < 2 * r) r = w / 2;
          if (h < 2 * r) r = h / 2;
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.lineTo(x + w - r, y);
          ctx.quadraticCurveTo(x + w, y, x + w, y + r);
          ctx.lineTo(x + w, y + h - r);
          ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
          ctx.lineTo(x + r, y + h);
          ctx.quadraticCurveTo(x, y + h, x, y + h - r);
          ctx.lineTo(x, y + r);
          ctx.quadraticCurveTo(x, y, x + r, y);
          ctx.closePath();
        },
        /**
         * Checks if a coordinate point is over the input box.
         * @param  {Number} x x-coordinate position.
         * @param  {Number} y y-coordinate position.
         * @return {Boolean}   True if it is over the input box.
         */
        _overInput: function(x, y) {
          var self2 = this, xLeft = x >= self2._x + self2._extraX, xRight = x <= self2._x + self2._extraX + self2._width + self2._padding * 2, yTop = y >= self2._y + self2._extraY, yBottom = y <= self2._y + self2._extraY + self2._height + self2._padding * 2;
          return xLeft && xRight && yTop && yBottom;
        },
        /**
         * Use the mouse's x & y coordinates to determine
         * the position clicked in the text.
         * @param  {Number} x X-coordinate.
         * @param  {Number} y Y-coordinate.
         * @return {Number}   Cursor position.
         */
        _clickPos: function(x, y) {
          var self2 = this, value = self2._value;
          if (self2._value === self2._placeHolder) {
            value = "";
          }
          var text = self2._clipText(value), totalW = 0, pos = text.length;
          if (x - (self2._x + self2._extraX) < self2._textWidth(text)) {
            for (var i = 0; i < text.length; i++) {
              totalW += self2._textWidth(text[i]);
              if (totalW >= x - (self2._x + self2._extraX)) {
                pos = i;
                break;
              }
            }
          }
          return pos;
        },
        /**
         * Calculate the mouse position based on the event callback and the elements on the page.
         * @param  {Event} e
         * @return {Object}   x & y values
         */
        _mousePos: function(e) {
          var elm = e.target, style = document.defaultView.getComputedStyle(elm, void 0), paddingLeft = parseInt(style["paddingLeft"], 10) || 0, paddingTop = parseInt(style["paddingLeft"], 10) || 0, borderLeft = parseInt(style["borderLeftWidth"], 10) || 0, borderTop = parseInt(style["borderLeftWidth"], 10) || 0, htmlTop = document.body.parentNode.offsetTop || 0, htmlLeft = document.body.parentNode.offsetLeft || 0, offsetX = 0, offsetY = 0, x, y;
          if (typeof elm.offsetParent !== "undefined") {
            do {
              offsetX += elm.offsetLeft;
              offsetY += elm.offsetTop;
            } while (elm = elm.offsetParent);
          }
          offsetX += paddingLeft + borderLeft + htmlLeft;
          offsetY += paddingTop + borderTop + htmlTop;
          return {
            x: e.pageX - offsetX,
            y: e.pageY - offsetY
          };
        },
        /**
         * Translate a keycode into the correct keyboard character.
         * @param  {Boolean} isShift True if the shift key is being pressed.
         * @param  {Number}  keyCode The character code.
         * @return {String}          The translated character.
         */
        _mapCodeToKey: function(isShift, keyCode) {
          var self2 = this, blockedKeys = [8, 9, 13, 16, 17, 18, 20, 27, 91, 92], key = "";
          for (var i = 0; i < blockedKeys.length; i++) {
            if (keyCode === blockedKeys[i]) {
              return;
            }
          }
          if (typeof isShift !== "boolean" || typeof keyCode !== "number") {
            return;
          }
          var charMap = {
            32: " ",
            48: ")",
            49: "!",
            50: "@",
            51: "#",
            52: "$",
            53: "%",
            54: "^",
            55: "&",
            56: "*",
            57: "(",
            59: ":",
            107: "+",
            173: "_",
            // firefox uses 173 instead of 189
            189: "_",
            186: ":",
            187: "+",
            188: "<",
            190: ">",
            191: "?",
            192: "~",
            219: "{",
            220: "|",
            221: "}",
            222: '"'
          };
          if (isShift) {
            key = keyCode >= 65 && keyCode <= 90 ? String.fromCharCode(keyCode) : charMap[keyCode];
          } else {
            if (keyCode >= 65 && keyCode <= 90) {
              key = String.fromCharCode(keyCode).toLowerCase();
            } else {
              if (keyCode === 96) {
                key = "0";
              } else if (keyCode === 97) {
                key = "1";
              } else if (keyCode === 98) {
                key = "2";
              } else if (keyCode === 99) {
                key = "3";
              } else if (keyCode === 100) {
                key = "4";
              } else if (keyCode === 101) {
                key = "5";
              } else if (keyCode === 102) {
                key = "6";
              } else if (keyCode === 103) {
                key = "7";
              } else if (keyCode === 104) {
                key = "8";
              } else if (keyCode === 105) {
                key = "9";
              } else if (keyCode === 188) {
                key = ",";
              } else if (keyCode === 190) {
                key = ".";
              } else if (keyCode === 191) {
                key = "/";
              } else if (keyCode === 192) {
                key = "`";
              } else if (keyCode === 220) {
                key = "\\";
              } else if (keyCode === 187) {
                key = "=";
              } else if (keyCode === 189 || keyCode === 173) {
                key = "-";
              } else if (keyCode === 222) {
                key = "'";
              } else if (keyCode === 186) {
                key = ";";
              } else if (keyCode === 219) {
                key = "[";
              } else if (keyCode === 221) {
                key = "]";
              } else {
                key = String.fromCharCode(keyCode);
              }
            }
          }
          return key;
        }
      };
      module.exports = CanvasInput;
    })();
  }
});

// node_modules/sigplot/js/mx.dommenu.js
var require_mx_dommenu = __commonJS({
  "node_modules/sigplot/js/mx.dommenu.js"(exports, module) {
    (function() {
      var common = require_common();
      var DomMenu = function(Mx, menu, options) {
        this.options = {
          itemClass: "sigplot-menu-item"
        };
        common.update(this.options, options);
        this._Mx = Mx;
        this._container = Mx.root;
        this._menu = document.createElement("div");
        var style = "z-index:2;float:left;position:relative;left:" + Mx.xpos + "px;top:" + Mx.ypos + "px;";
        this._menu.classList.add("sigplot-menu");
        var d = /* @__PURE__ */ new Date();
        this._menuId = "menu-" + d.getSeconds() + d.getMilliseconds();
        this._menu.classList.add(this._menuId);
        this._menu.style = style;
        this._items = [];
        this.setCSS();
        this.createMenu(menu);
      };
      DomMenu.prototype = {
        createMenu: function(menu) {
          var self2 = this;
          var Mx = this._Mx;
          var originalFinalize = menu.finalize;
          menu.finalize = function() {
            self2.remove();
            originalFinalize();
          };
          this.finalize = menu.finalize;
          var title = document.createElement("div");
          title.addEventListener("mousedown", function(e) {
            e.preventDefault();
            self2._movingOffsetX = e.offsetX;
            self2._movingOffsetY = e.offsetY;
            self2._moving = true;
          });
          title.addEventListener("mouseup", function(e) {
            e.preventDefault();
            self2._moving = false;
          });
          self2._moveMenu = function(e) {
            if (self2._moving) {
              self2._menu.style.position = "fixed";
              self2._menu.style.top = e.clientY - self2._movingOffsetY + "px";
              self2._menu.style.left = e.clientX - self2._movingOffsetX + "px";
            }
          };
          document.body.addEventListener("mousemove", self2._moveMenu);
          title.classList.add("sigplot-menu-title");
          title.innerText = menu.title;
          this._menu.append(title);
          var list = document.createElement("ul");
          list.classList.add("sigplot-menu-list");
          menu.items.forEach(function(item) {
            var li = self2._createMenuItem(item, menu);
            list.append(li);
          });
          this._menu.append(list);
          this._container.append(this._menu);
          this._menu.addEventListener("contextmenu", function(e) {
            e.preventDefault();
            self2.finalize();
          });
          Mx.menu = this;
          Mx.widget = {
            type: "MENU",
            callback: function(event2) {
              if (event2.type === "mousedown") {
                if (event2.which === 1 || event2.which === 2 || event2.which === 3) {
                  if (self2._Mx.menu === self2 && !event2.target.classList.contains(self2.options.itemClass)) {
                    self2.finalize();
                  }
                  if (!self2._Mx.menu) {
                    self2.finalize();
                  }
                }
              }
              if (event2.type === "mouseup") {
                self2._moving = false;
              }
              if (event2.type === "keydown") {
                self2._handleKeyEvents(event2);
              }
            }
          };
        },
        _handleKeyEvents: function(event2) {
          var self2 = this;
          if (event2.key === "ArrowDown") {
            event2.preventDefault();
            if (!self2._active) {
              self2._setActive(self2._items[0]);
            } else {
              var target = self2._items.indexOf(self2._active) + 1;
              if (target > self2._items.length - 1) {
                return;
              }
              self2._setActive(self2._items[target]);
            }
          }
          if (event2.key === "ArrowUp") {
            event2.preventDefault();
            if (!self2._active) {
              self2._setActive(self2._items[0]);
            } else {
              var target = self2._items.indexOf(self2._active) - 1;
              if (target < 0) {
                return;
              }
              self2._setActive(self2._items[target]);
            }
          }
          if (event2.key === "Enter") {
            event2.preventDefault();
            if (!self2._active) {
              self2._setActive(self2._items[0]);
            }
            var el = self2._active;
            if (el.onclick) {
              el.onclick();
            } else if (el.click) {
              el.click();
            }
          }
        },
        _setActive: function(li) {
          if (this._active) {
            this._clearActive();
          }
          this._active = li;
          li.classList.add("active");
        },
        _clearActive: function() {
          this._active.classList.remove("active");
          this._active = null;
        },
        _createMenuItem: function(item, menu) {
          var self2 = this;
          var Mx = this._Mx;
          var li = document.createElement("li");
          li.className += " " + self2.options.itemClass;
          li.innerText = item.text;
          if (item.style) {
            li.className += " " + item.style;
          }
          if (item.hasOwnProperty("checked")) {
            li.className += " sigplot-menu-checkbox";
            if (item.checked) {
              li.className += " checked";
            }
          }
          li.addEventListener("click", function() {
            self2.remove();
            Mx.menu = void 0;
            Mx.widget = null;
            if (item.handler) {
              item.handler();
            } else if (item.menu) {
              var newmenu = item.menu;
              if (typeof item.menu === "function") {
                newmenu = item.menu();
              }
              newmenu.finalize = menu.finalize;
              new DomMenu(Mx, newmenu);
            }
            if (!Mx.menu && menu.finalize) {
              menu.finalize();
            }
          });
          li.addEventListener("mouseenter", function(e) {
            self2._setActive(e.target);
          });
          li.addEventListener("mouseleave", function(e) {
            self2._clearActive();
          });
          self2._items.push(li);
          return li;
        },
        remove: function() {
          var Mx = this._Mx;
          Mx.menu = void 0;
          Mx.widget = null;
          this._menu.remove();
          document.body.removeEventListener("mousemove", this._moveMenu);
        },
        setCSS: function() {
          var Mx = this._Mx;
          var cssId = "mx-menu-css";
          var style = document.createElement("style");
          var textContent;
          style.id = cssId;
          textContent = "." + this._menuId + "{\nbackground-color: " + Mx.xwbg + ";\nfont: " + Mx.font.font + ";\ncolor:" + Mx.xwfg + "\n}   \n.sigplot-menu-list {\n    margin: 0px;\n    list-style: none;\n    padding: 0px;\n}\n." + this._menuId + ">div {\n    cursor: move;\n    text-align: center;\n    border-bottom: 2px solid " + Mx.xwts + ";\n}\n." + this._menuId + ">ul>li{\n    border-top: 2px solid " + Mx.bg + ";\n    background-color: " + Mx.xwlo + ";\n    padding: 1px;\n    padding-right: 5px;\n    padding-left: 5px;\n    cursor:default;\n}\n." + this._menuId + ">ul>li.active{\n    background-color: " + Mx.hi + ";\n}\n." + this._menuId + " {\n    position: relative;\n    color: white;\n    float: left;\n    border-radius: 5px;\n    padding: 3px;\n    font: " + Mx.font.font + ";\n    color:" + Mx.xwfg + "\n}\n." + this._menuId + ">ul>li.separator {\n    background-color: " + Mx.xwbs + ";\n}\n.sigplot-menu-checkbox:before{\n    margin-right: 3px; \n}\n.sigplot-menu-checkbox.checked:before {\n    content: '\\25b8';\n    width: 2px;\n    height: 3px;\n}\n.sigplot-menu-checkbox.checkbox:before {\n    content: '\\25A1';\n    width: 2px;\n    height: 3px;\n}\n.sigplot-menu-checkbox.checkbox.checked:before {\n    content: '\\25A3';\n    width: 2px;\n    height: 3px;\n}\n";
          if (!this._container.getElementsByTagName("style").length) {
            var style = document.createElement("style");
            style.textContent = textContent;
            this._container.appendChild(style);
          } else {
            var style = this._container.getElementsByTagName("style")[0];
            style.textContent = textContent;
          }
        }
      };
      module.exports = DomMenu;
    })();
  }
});

// node_modules/sigplot/js/mx.js
var require_mx = __commonJS({
  "node_modules/sigplot/js/mx.js"(exports, module) {
    (function() {
      var tinycolor = require_tinycolor();
      var ColorMap = require_ColorMap();
      var common = require_common();
      var CanvasInput = require_CanvasInput();
      var m = require_m();
      function mx() {
      }
      mx.DomMenu = require_mx_dommenu();
      mx.XW_INIT = -3;
      mx.XW_DRAW = 1;
      mx.XW_EVENT = 2;
      mx.XW_UPDATE = 3;
      mx.XW_COMMAND = 5;
      mx.SB_EXPAND = 1;
      mx.SB_SHRINK = 2;
      mx.SB_FULL = 3;
      mx.SB_STEPINC = 4;
      mx.SB_STEPDEC = 5;
      mx.SB_PAGEINC = 6;
      mx.SB_PAGEDEC = 7;
      mx.SB_DRAG = 8;
      mx.SB_WHEELUP = 9;
      mx.SB_WHEELDOWN = 10;
      mx.L_ArrowLeft = 1001;
      mx.L_ArrowRight = 1002;
      mx.L_ArrowUp = 1003;
      mx.L_ArrowDown = 1004;
      mx.L_dashed = 801;
      mx.GBorder = 3;
      mx.L_RModeOff = 900;
      mx.L_RModeOn = 901;
      mx.L_PixelSymbol = 1;
      mx.L_CircleSymbol = 2;
      mx.L_SquareSymbol = 3;
      mx.L_PlusSymbol = 4;
      mx.L_XSymbol = 5;
      mx.L_TriangleSymbol = 6;
      mx.L_ITriangleSymbol = 7;
      mx.L_HLineSymbol = 8;
      mx.L_VLineSymbol = 9;
      mx.LEGACY_RENDER = false;
      mx.LEGACY_BEHAVIOR = false;
      mx.MAX_ZOOM = 9;
      mx.STKSTRUCT = function() {
        this.xmin = 0;
        this.xmax = 0;
        this.ymin = 0;
        this.ymax = 0;
        this.xscl = 0;
        this.yscl = 0;
        this.x1 = 0;
        this.y1 = 0;
        this.x2 = 0;
        this.y2 = 0;
      };
      mx.SCROLLBAR = function() {
        this.flag = null;
        this.action = null;
        this.smin = null;
        this.srange = null;
        this.tmin = null;
        this.trange = null;
        this.step = null;
        this.page = null;
        this.scale = null;
        this.dragoutline = null;
        this.initial_pause = null;
        this.repeat_pause = null;
        this.x = null;
        this.y = null;
        this.w = null;
        this.h = null;
        this.s1 = null;
        this.sw = null;
        this.swmin = null;
        this.soff = null;
        this.a1 = null;
        this.a2 = null;
        this.arrow = null;
        this.mxevent = null;
        this.origin = null;
        this.repeat_count = null;
      };
      function WARPBOX() {
        this.xo = 0;
        this.yo = 0;
        this.xl = 0;
        this.yl = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.ymin = 0;
        this.ymax = 0;
        this.func = void 0;
        this.mode = void 0;
      }
      function MX(element) {
        this.root = element;
        this.parent = document.createElement("div");
        this.parent.style.position = "relative";
        this.parent.width = element.clientWidth;
        this.parent.height = element.clientHeight;
        element.appendChild(this.parent);
        this.canvas = document.createElement("canvas");
        this.canvas.style.position = "absolute";
        this.canvas.style.top = "0px";
        this.canvas.style.left = "0px";
        this.canvas.width = element.clientWidth;
        this.canvas.height = element.clientHeight;
        this.parent.appendChild(this.canvas);
        this.active_canvas = this.canvas;
        this.wid_canvas = document.createElement("canvas");
        this.wid_canvas.style.position = "absolute";
        this.wid_canvas.style.top = "0px";
        this.wid_canvas.style.left = "0px";
        this.wid_canvas.style.zIndex = 1;
        this.wid_canvas.width = element.clientWidth;
        this.wid_canvas.height = element.clientHeight;
        this.parent.appendChild(this.wid_canvas);
        this.font = void 0;
        this.font_family = "Courier New, monospace";
        this.font_width = 8;
        this.font_scaled = false;
        this.text_w = 0;
        this.text_h = 0;
        this.level = 0;
        this.width = this.parent.width;
        this.height = this.parent.height;
        this.xpos = 0;
        this.ypos = 0;
        this.xmrk = 0;
        this.ymrk = 0;
        this.origin = 1;
        this.stk = [new mx.STKSTRUCT()];
        this.mouseOver = false;
        mx.setbgfg(this, "black", "white");
        this.event_cb = void 0;
        this.warpbox = void 0;
        this.rmode = false;
        this.linewidth = 1;
        this.style = void 0;
        this.xi = false;
        this.button_release = 0;
        this.button_press = 0;
        this.state_mask = 0;
        this.l = 0;
        this.r = this.width;
        this.t = 0;
        this.b = this.height;
        this.scrollbar_x = new mx.SCROLLBAR();
        this.scrollbar_y = new mx.SCROLLBAR();
        this.prompt = void 0;
        this.pixel = void 0;
        this._renderCanvas = document.createElement("canvas");
        this._syncRender = false;
      }
      function in_fill_range(ele, range_begin, range_end) {
        var left = false;
        var right = false;
        if (ele >= range_begin) {
          left = true;
        }
        if (ele <= range_end) {
          right = true;
        }
        if (left === true && right === true) {
          return true;
        } else {
          return false;
        }
      }
      mx.open = function(element) {
        var Mx = new MX(element);
        Mx.wid_canvas.oncontextmenu = function(event2) {
          event2.preventDefault();
          return false;
        };
        this._ctx = Mx.active_canvas.getContext("2d");
        Mx.onmousemove = /* @__PURE__ */ function(Mx2) {
          return function(e) {
            var rect = e.target.getBoundingClientRect();
            Mx2.x = e.x || e.clientX;
            Mx2.y = e.y || e.clientY;
            Mx2.xpos = e.offsetX === void 0 ? e.pageX - rect.left - window.scrollX : e.offsetX;
            Mx2.ypos = e.offsetY === void 0 ? e.pageY - rect.top - window.scrollY : e.offsetY;
            if (Mx2.warpbox) {
              if ((e.ctrlKey || e.metaKey) && Mx2.warpbox.alt_style !== void 0) {
                Mx2.warpbox.style = Mx2.warpbox.alt_style;
              } else {
                Mx2.warpbox.style = Mx2.warpbox.def_style;
              }
              mx.redraw_warpbox(Mx2);
            }
            mx.widget_callback(Mx2, e);
          };
        }(Mx);
        Mx.onmouseup = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            if (Mx2.warpbox) {
              mx.onWidgetLayer(Mx2, function() {
                mx.erase_window(Mx2);
              });
              var old_warpbox = Mx2.warpbox;
              Mx2.warpbox = void 0;
              if (event2.which === 1 || event2.which === 3) {
                if (old_warpbox.func) {
                  var xo = old_warpbox.xo;
                  var yo = old_warpbox.yo;
                  var xl = old_warpbox.xl;
                  var yl = old_warpbox.yl;
                  if (old_warpbox.mode === "vertical") {
                    xo = Mx2.l;
                    xl = Mx2.r;
                  } else if (old_warpbox.mode === "horizontal") {
                    yo = Mx2.t;
                    yl = Mx2.b;
                  }
                  old_warpbox.func(
                    event2,
                    xo,
                    yo,
                    xl,
                    yl,
                    old_warpbox.style.return_value,
                    old_warpbox.mode
                  );
                }
              }
            }
            mx.widget_callback(Mx2, event2);
          };
        }(Mx);
        Mx.onmousedown = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            event2.preventDefault();
            mx.widget_callback(Mx2, event2);
            return false;
          };
        }(Mx);
        Mx.onmouseover = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            Mx2.mouseOver = true;
            return false;
          };
        }(Mx);
        Mx.onmouseleave = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            Mx2.mouseOver = false;
            return false;
          };
        }(Mx);
        Mx.onkeydown = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            if (Mx2.warpbox) {
              var keyCode = common.getKeyCode(event2);
              if ((keyCode === 17 || // Ctrl
              keyCode === 224 || // Mac Command Firefox
              keyCode === 91 || // Safari/Chrome Left-command
              keyCode === 93) && // Safari/Chrome Right-command
              Mx2.warpbox.style !== Mx2.warpbox.alt_style) {
                Mx2.warpbox.style = Mx2.warpbox.alt_style;
                mx.redraw_warpbox(Mx2);
              }
            }
            mx.widget_callback(Mx2, event2);
          };
        }(Mx);
        Mx.onkeyup = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            if (Mx2.warpbox) {
              var keyCode = common.getKeyCode(event2);
              if ((keyCode === 17 || // Ctrl
              keyCode === 224 || // Mac Command Firefox
              keyCode === 91 || // Safari/Chrome Left-command
              keyCode === 93) && // Safari/Chrome Right-command
              Mx2.warpbox.style !== Mx2.warpbox.def_style) {
                Mx2.warpbox.style = Mx2.warpbox.def_style;
                mx.redraw_warpbox(Mx2);
              }
            }
          };
        }(Mx);
        Mx.ontouchend = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            Mx2.onmouseup({
              which: 1
            });
          };
        }(Mx);
        Mx.ontouchmove = /* @__PURE__ */ function(Mx2) {
          return function(event2) {
            var element2 = Mx2.canvas;
            var offsetX = 0;
            var offsetY = 0;
            if (element2.offsetParent !== void 0) {
              do {
                offsetX += element2.offsetLeft;
                offsetY += element2.offsetTop;
              } while (element2 = element2.offsetParent);
            }
            Mx2.xpos = event2.targetTouches[0].pageX - offsetX;
            Mx2.ypos = event2.targetTouches[0].pageY - offsetY;
            mx.redraw_warpbox(Mx2);
          };
        }(Mx);
        mx.enableListeners(Mx);
        return Mx;
      };
      mx.enableListeners = function(Mx) {
        mx.addEventListener(Mx, "mousemove", Mx.onmousemove, false);
        window.addEventListener("mouseup", Mx.onmouseup, false);
        mx.addEventListener(Mx, "mousedown", Mx.onmousedown, false);
        mx.addEventListener(Mx, "mouseover", Mx.onmouseover, false);
        mx.addEventListener(Mx, "mouseleave", Mx.onmouseleave, false);
        window.addEventListener("keydown", Mx.onkeydown, false);
        window.addEventListener("keyup", Mx.onkeyup, false);
      };
      mx.disableListeners = function(Mx) {
        mx.removeEventListener(Mx, "mousemove", Mx.onmousemove, false);
        window.removeEventListener("mouseup", Mx.onmouseup, false);
        mx.removeEventListener(Mx, "mousedown", Mx.onmousedown, false);
        mx.removeEventListener(Mx, "mouseover", Mx.onmouseover, false);
        mx.removeEventListener(Mx, "mouseleave", Mx.onmouseleave, false);
        window.removeEventListener("keydown", Mx.onkeydown, false);
        window.removeEventListener("keyup", Mx.onkeyup, false);
      };
      mx.addEventListener = function(Mx, event2, callback, useCapture) {
        return Mx.wid_canvas.addEventListener(event2, callback, useCapture);
      };
      mx.removeEventListener = function(Mx, event2, callback, useCapture) {
        return Mx.wid_canvas.removeEventListener(event2, callback, useCapture);
      };
      mx.dispatchEvent = function(Mx, event2) {
        return Mx.wid_canvas.dispatchEvent(event2);
      };
      mx.onWidgetLayer = function(Mx, func) {
        mx.onCanvas(Mx, Mx.wid_canvas, func);
      };
      mx.onCanvas = function(Mx, canvas, func) {
        var current_active = Mx.active_canvas;
        Mx.active_canvas = canvas;
        try {
          if (func) {
            return func();
          }
        } finally {
          Mx.active_canvas = current_active;
        }
      };
      mx.withWidgetLayer = function(Mx, func) {
        var f = function() {
          mx.onWidgetLayer(Mx, func);
        };
        return f;
      };
      mx.render = function(Mx, func) {
        if (!func) {
          return;
        }
        var active_canvas = Mx.active_canvas;
        if (Mx._syncRender === false) {
          if (!active_canvas._animationFrameHandle) {
            active_canvas._animationFrameHandle = requestAnimFrame(function() {
              active_canvas._animationFrameHandle = void 0;
              func();
            });
          }
        } else {
          func();
        }
      };
      mx.fullscreen = function(Mx, value) {
        if (value === void 0) {
          value = !Mx.fullscreen;
        }
        if (value) {
          Mx.fullscreen = {
            position: Mx.root.style.position,
            height: Mx.root.style.height,
            width: Mx.root.style.width,
            left: Mx.root.style.left,
            top: Mx.root.style.top,
            zIndex: Mx.root.style.zIndex
          };
          Mx.root.style.position = "fixed";
          Mx.root.style.height = "100%";
          Mx.root.style.width = "100%";
          Mx.root.style.left = "0px";
          Mx.root.style.top = "0px";
          Mx.root.style.zIndex = 16777271;
        } else {
          Mx.root.style.position = Mx.fullscreen.position;
          Mx.root.style.height = Mx.fullscreen.height;
          Mx.root.style.width = Mx.fullscreen.width;
          Mx.root.style.left = Mx.fullscreen.left;
          Mx.root.style.top = Mx.fullscreen.top;
          Mx.root.style.zIndex = Mx.fullscreen.zIndex;
          Mx.fullscreen = void 0;
        }
        mx.checkresize(Mx);
      };
      mx.checkresize = function(Mx) {
        var canvas = Mx.canvas;
        if (canvas.height !== Mx.root.clientHeight || canvas.width !== Mx.root.clientWidth) {
          Mx.height = Mx.root.clientHeight;
          Mx.width = Mx.root.clientWidth;
          Mx.canvas.height = Mx.height;
          Mx.canvas.width = Mx.width;
          Mx.wid_canvas.height = Mx.height;
          Mx.wid_canvas.width = Mx.width;
          return true;
        }
        return false;
      };
      mx.invertbgfg = function(Mx) {
        mx.setbgfg(Mx, Mx.fg, Mx.bg, !Mx.xi);
      };
      mx.mixcolor = function(color1, color2, perc1to2) {
        var c1 = tinycolor(color1).toRgb();
        var c2 = tinycolor(color2).toRgb();
        var mix = 1 - perc1to2;
        c2.r = c1.r * mix + c2.r * perc1to2;
        c2.g = c1.g * mix + c2.g * perc1to2;
        c2.b = c1.b * mix + c2.b * perc1to2;
        return tinycolor(c2).toHexString(true);
      };
      mx.linear_gradient = function(Mx, x, y, w, h, fillStyle) {
        var ctx = Mx.active_canvas.getContext("2d");
        var step_size = 1 / fillStyle.length;
        var lingrad = ctx.createLinearGradient(x, y, w, h);
        for (var i = 0; i < fillStyle.length - 1; i++) {
          lingrad.addColorStop(step_size * i, fillStyle[i]);
        }
        lingrad.addColorStop(1, fillStyle[fillStyle.length - 1]);
        return lingrad;
      };
      mx.setbgfg = function(Mx, bg, fg, xi) {
        Mx.bg = tinycolor(bg).toHexString();
        Mx.fg = tinycolor(fg).toHexString();
        Mx.xi = tinycolor(xi).toHexString();
        if (tinycolor.equals(Mx.bg, "black") && tinycolor.equals(Mx.fg, "white")) {
          Mx.xwfg = Mx.fg;
          Mx.xwbg = "rgb(35%,35%,30%)";
          Mx.xwts = "rgb(60%,60%,55%)";
          Mx.xwbs = "rgb(25%,25%,20%)";
          Mx.xwms = mx.mixcolor(Mx.xwts, Mx.xwbs, 0.5);
          Mx.xwlo = "rgb(15%,15%,10%)";
          Mx.hi = Mx.xwts;
        } else if (tinycolor.equals(Mx.bg, "white") && tinycolor.equals(Mx.fg, "black")) {
          Mx.xwfg = Mx.fg;
          Mx.xwbg = "rgb(60%,60%,55%)";
          Mx.xwts = "rgb(80%,80%,75%)";
          Mx.xwbs = "rgb(40%,40%,35%)";
          Mx.xwms = mx.mixcolor(Mx.xwts, Mx.xwbs, 0.5);
          Mx.xwlo = "rgb(70%,70%,65%)";
          Mx.hi = Mx.xwbs;
        } else {
          var clr = tinycolor(Mx.bg).toRgb();
          var hsp = Math.sqrt(
            // HSP equation from http://alienryderflex.com/hsp.html
            0.299 * (clr.r * clr.r) + 0.587 * (clr.g * clr.g) + 0.114 * (clr.b * clr.b)
          );
          if (hsp > 127.5) {
            Mx.xwfg = "black";
            Mx.xwbg = "rgb(60%,60%,55%)";
            Mx.xwts = "rgb(80%,80%,75%)";
            Mx.xwbs = "rgb(40%,40%,35%)";
            Mx.xwms = mx.mixcolor(Mx.xwts, Mx.xwbs, 0.5);
            Mx.xwlo = "rgb(70%,70%,65%)";
            Mx.hi = Mx.xwts;
          } else {
            Mx.xwfg = "white";
            Mx.xwbg = "rgb(35%,35%,30%)";
            Mx.xwts = "rgb(60%,60%,55%)";
            Mx.xwbs = "rgb(25%,25%,20%)";
            Mx.xwms = mx.mixcolor(Mx.xwts, Mx.xwbs, 0.5);
            Mx.xwlo = "rgb(15%,15%,10%)";
            Mx.hi = Mx.xwbs;
          }
        }
      };
      mx.settheme = function(Mx, theme) {
        Mx.bg = theme.bg;
        Mx.fg = theme.fg;
        Mx.xi = theme.xi;
        Mx.xwfg = theme.xwfg;
        Mx.xwbg = theme.xwbg;
        Mx.xwts = theme.xwts;
        Mx.xwbs = theme.xwbs;
        Mx.xwlo = theme.xwlo;
        Mx.hi = theme.hi;
      };
      mx.close = function(Mx) {
        var canvas = Mx.wid_canvas;
        canvas.removeEventListener("mousemove", Mx.onmousemove, false);
        canvas.removeEventListener("mouseup", Mx.onmouseup, false);
        if (Mx.parent && Mx.parent.parentNode) {
          Mx.parent.parentNode.removeChild(Mx.parent);
        }
      };
      mx.scrollbar = function(Mx, sb, xs, xe, ys, ye, out, qs, qe, mouseEvent, scrollbarState) {
        var mode;
        var action;
        var origin;
        var stat = 0;
        var step;
        var page;
        var scale;
        var sblocal = new mx.SCROLLBAR();
        mode = sb.flag !== void 0 ? sb.flag : sb;
        action = Math.abs(mode);
        if (ye - ys > xe - xs) {
          if (Mx.origin < 3) {
            origin = 2;
          } else {
            origin = 4;
          }
        } else {
          if (Mx.origin & 2) {
            origin = 3;
          } else {
            origin = 1;
          }
        }
        if (action < 10) {
          sb = sblocal;
        }
        if (action < 10 || sb.action === 0) {
          mx.scroll(Mx, sb, mx.XW_INIT, void 0, scrollbarState);
          sb.flag = mode;
          sb.initial_pause = -1;
          mx.scroll_loc(sb, xs, ys, xe - xs + 1, ye - ys + 1, origin, scrollbarState);
        }
        sb.srange = out.pe - out.ps;
        switch (action) {
          case 0:
            step = page = scale = 1;
            break;
          case 1:
          case 11:
            step = page = 0.9 * sb.srange;
            scale = 2;
            break;
          case 2:
          case 12:
            step = 0.1 * sb.srange;
            page = 9 * step;
            scale = 2;
            break;
          case 3:
          case 13:
            step = 1;
            page = sb.srange - 1;
            scale = 1;
            break;
          default:
            return 0;
        }
        mx.scroll_vals(sb, out.ps, sb.srange, qs, qe - qs, step, page, scale, scrollbarState);
        if (mode === 0) {
          mx.scroll(Mx, sb, mx.XW_DRAW, void 0, void 0);
        } else {
          if (mx.scroll(Mx, sb, mx.XW_EVENT, mouseEvent, scrollbarState)) {
            if (out.ps !== sb.smin) {
              out.ps = sb.smin;
              stat += 1;
            }
            if (out.pe !== sb.smin + sb.srange) {
              out.pe = sb.smin + sb.srange;
              stat += 2;
            }
          }
        }
        return stat;
      };
      mx.scroll = function(Mx, sv, op, mouseEvent, scrollbarState) {
        var btn;
        var smin;
        var srange;
        var s;
        if (sv === void 0) {
          return false;
        }
        switch (op) {
          case mx.XW_INIT:
            mx.scroll_loc(sv, 0, 0, Mx.width, 20, 1, scrollbarState);
            mx.scroll_vals(sv, 0, 10, 0, 100, 1, 10, 1, scrollbarState);
            sv.flag = 0;
            sv.action = 0;
            sv.initial_pause = 0.25;
            sv.repeat_pause = 0.05;
            sv.mxevent = true;
            sv.repeat_count = 0;
            break;
          case mx.XW_EVENT:
            btn = 0;
            if (sv.mxevent) {
              btn = Mx.button_release ? -Mx.button_release : Mx.button_press;
            } else if (mouseEvent.type === "mousedown" || mouseEvent.type === "mouseup") {
              switch (mouseEvent.which) {
                case 1:
                  btn = 1;
                  break;
                case 2:
                  btn = 2;
                  break;
                case 3:
                  btn = 3;
                  break;
                /* Add these cases for the mouse wheel */
                case 4:
                  btn = 4;
                  break;
                case 5:
                  btn = 5;
                  break;
              }
              if (mouseEvent.type === "mouseup") {
                btn = -btn;
              }
            } else if (mouseEvent.type === "mousewheel" || mouseEvent.type === "DOM-MouseScroll") {
              if (mouseEvent.wheelDelta && mouseEvent.wheelDelta > 0) {
                btn = 4;
              } else if (mouseEvent.wheelDelta && mouseEvent.wheelDelta < 0) {
                btn = 5;
              }
            }
            if (sv.action === 0) {
              if (btn === 4 || btn === 5) {
                Mx.xpos = sv.x;
              }
              if (btn !== 1 && btn !== 2 && btn !== 4 && btn !== 5 || Mx.xpos < sv.x || Mx.ypos < sv.y || Mx.xpos > sv.x + sv.w || Mx.ypos > sv.y + sv.h) {
                return false;
              }
            } else if (btn < 0) {
              sv.action = sv.repeat_count = 0;
              return true;
            }
            if (sv.origin & 1) {
              s = Mx.xpos - sv.x;
              if (sv.origin & 2) {
                s = sv.w - s;
              }
            } else {
              s = Mx.ypos - sv.y;
              if (sv.origin <= 2) {
                s = sv.h - s;
              }
            }
            if (sv.action === 0) {
              sv.repeat_count = 0;
              var scrollReal2PixOut = mx.scroll_real2pix(sv);
              sv.s1 = scrollbarState.s1 = scrollReal2PixOut.s1;
              sv.sw = scrollbarState.sw = scrollReal2PixOut.sw;
              sv.soff = scrollbarState.soff = s - sv.s1;
              if (sv.trange === 0) {
                sv.smin = scrollbarState.smin = sv.tmin;
                sv.srange = scrollbarState.srange = 0;
              } else switch (btn) {
                case 1:
                  if (s > sv.a1 && s < sv.a2) {
                    sv.action = sv.soff > 0 ? mx.SB_PAGEINC : mx.SB_PAGEDEC;
                  } else {
                    sv.action = sv.soff > 0 ? mx.SB_STEPINC : mx.SB_STEPDEC;
                  }
                  break;
                case 4:
                  sv.action = mx.SB_WHEELUP;
                  break;
                case 5:
                  sv.action = mx.SB_WHEELDOWN;
                  break;
              }
            } else {
              switch (sv.action) {
                case mx.SB_WHEELUP:
                case mx.SB_WHEELDOWN:
                case mx.SB_EXPAND:
                /* we don't want to repeat these */
                case mx.SB_SHRINK:
                case mx.SB_FULL:
                  sv.action = sv.repeat_count = 0;
              }
            }
          /* FALL THROUGH!!! */
          /* jshint -W086 */
          case mx.XW_COMMAND:
            smin = sv.smin;
            srange = sv.srange;
            switch (sv.action) {
              case mx.SB_STEPINC:
                smin += sv.step;
                break;
              case mx.SB_STEPDEC:
                smin -= sv.step;
                break;
              case mx.SB_PAGEINC:
                smin += sv.page;
                break;
              case mx.SB_PAGEDEC:
                smin -= sv.page;
                break;
              case mx.SB_FULL:
                smin = sv.tmin;
                srange = sv.trange;
                break;
              case mx.SB_EXPAND:
                srange = srange * sv.scale;
                if (smin <= 0 && smin + sv.srange >= 0) {
                  smin *= sv.scale;
                } else {
                  smin -= (srange - sv.srange) / 2;
                }
                break;
              case mx.SB_SHRINK:
                srange = srange / sv.scale;
                if (smin < 0 && smin + sv.srange >= 0) {
                  smin += srange / sv.scale;
                } else if (smin === 0 && smin + sv.srange >= 0) {
                  smin = srange / sv.scale;
                } else {
                  smin += (sv.srange - srange) / 2;
                }
                break;
              /* The mouse wheel needs to scroll 1 page at a time, if you want an
              application to scroll differently, change sv.page with
              mx_scroll_vals in the application code */
              case mx.SB_WHEELUP:
                smin -= sv.page;
                break;
              case mx.SB_WHEELDOWN:
                smin += sv.page;
                break;
            }
            if (sv.trange > 0) {
              smin = Math.max(sv.tmin, Math.min(smin, sv.tmin + sv.trange - srange));
              srange = Math.min(srange, sv.trange);
            } else {
              smin = Math.min(sv.tmin, Math.max(smin, sv.tmin + sv.trange - srange));
              srange = Math.max(srange, sv.trange);
            }
            if (sv.smin === smin && sv.srange === srange) {
              if (sv.action !== mx.SB_DRAG) {
                sv.action = sv.repeat_count = 0;
              }
            } else {
              sv.smin = scrollbarState.smin = smin;
              sv.srange = scrollbarState.srange = srange;
              sv.repeat_count++;
            }
            if (op === mx.XW_COMMAND) {
              mx.scroll(Mx, sv, mx.XW_UPDATE, void 0);
              sv.action = 0;
            }
            break;
          case mx.XW_DRAW:
          case mx.XW_UPDATE:
            mx.redrawScrollbar(sv, Mx, op);
        }
        return true;
      };
      mx.scroll_loc = function(sv, x, y, w, h, origin, scrollbarState) {
        if (sv === void 0) {
          return;
        }
        sv.x = scrollbarState.x = x;
        sv.y = scrollbarState.y = y;
        sv.w = scrollbarState.w = w;
        sv.h = scrollbarState.h = h;
        sv.origin = scrollbarState.origin = Math.max(1, Math.min(4, origin));
        if (sv.origin & 1) {
          sv.a2 = scrollbarState.a2 = sv.w;
          sv.arrow = scrollbarState.arrow = Math.min(m.trunc((sv.w - m.trunc(2 * mx.GBorder)) / 3), sv.h + mx.GBorder);
        } else {
          sv.a2 = scrollbarState.a2 = sv.h;
          sv.arrow = scrollbarState.arrow = Math.min(m.trunc((sv.h - m.trunc(2 * mx.GBorder)) / 3), sv.w + mx.GBorder);
        }
        sv.a1 = scrollbarState.a1 = sv.arrow + mx.GBorder;
        sv.a2 -= sv.arrow + mx.GBorder;
        scrollbarState.a2 -= sv.arrow + mx.GBorder;
        sv.swmin = scrollbarState.swmin = Math.min(10, sv.a2 - sv.a1);
        sv.s1 = scrollbarState.s1 = 0;
        sv.sw = scrollbarState.sw = 0;
        sv.action = scrollbarState.action = 0;
      };
      mx.scroll_vals = function(sv, smin, srange, tmin, trange, step, page, scale, scrollbarState) {
        if (sv === void 0) {
          return;
        }
        sv.smin = scrollbarState.smin = smin;
        sv.srange = scrollbarState.srange = srange;
        sv.tmin = scrollbarState.tmin = tmin;
        sv.trange = scrollbarState.trange = trange;
        sv.step = scrollbarState.step = step;
        sv.page = scrollbarState.page = page;
        sv.scale = scrollbarState.scale = Math.max(scale, 1);
      };
      mx.draw_symbol = function(Mx, ic, x, y, symbol, rr, n) {
        var ctx = Mx.active_canvas.getContext("2d");
        var r = 0;
        var d = 0;
        var d2 = 0;
        var rmode = false;
        var fill = false;
        var tri = [];
        for (var cnt = 0; cnt < 4; cnt++) {
          tri[cnt] = {
            x: 0,
            y: 0
          };
        }
        var c = "";
        fill = rr < 0;
        r = Math.abs(rr);
        d = r * 2;
        ctx.fillStyle = ic;
        ctx.strokeStyle = ic;
        if (typeof symbol === "function") {
          symbol(ctx, n, x, y);
        } else {
          switch (symbol) {
            case mx.L_CircleSymbol:
              ctx.beginPath();
              if (fill) {
                ctx.arc(x, y, r, 0, 360);
                ctx.fill();
              } else {
                ctx.arc(x, y, r, 0, 360);
                ctx.stroke();
              }
              break;
            case mx.L_SquareSymbol:
              if (fill) {
                fill_rectangle(ctx, x - r, y - r, d, d);
              } else {
                draw_rectangle(ctx, x - r, y - r, d, d);
              }
              break;
            case mx.L_PixelSymbol:
              d = 1;
              ctx.beginPath();
              ctx.arc(x, y, 1, 0, 2 * Math.PI, true);
              ctx.fill();
              break;
            case mx.L_ITriangleSymbol:
              r = -r;
            // TODO Refactor without switch fall-through?
            /* jshint -W086 */
            case mx.L_TriangleSymbol:
              d = m.trunc(r * 1.5);
              d2 = m.trunc(r * 0.8);
              tri[1].x = -d2;
              tri[1].y = d;
              tri[2].x = d2 * 2;
              tri[2].y = 0;
              tri[3].x = -d2;
              tri[3].y = -d;
              var tempTri = [];
              for (var cnt = 0; cnt < 4; cnt++) {
                tempTri[cnt] = {
                  x: 0,
                  y: 0
                };
              }
              if (fill) {
                tempTri[0].x = x;
                tempTri[0].y = y - r;
                tempTri[1].x = tempTri[0].x + tri[1].x;
                tempTri[1].y = tempTri[0].y + tri[1].y;
                tempTri[2].x = tempTri[1].x + tri[2].x;
                tempTri[2].y = tempTri[1].y + tri[2].y;
                tempTri[3].x = tempTri[2].x + tri[3].x;
                tempTri[3].y = tempTri[2].y + tri[3].y;
                fill_poly(ctx, tempTri);
              } else {
                tempTri[0].x = x;
                tempTri[0].y = y - r;
                tempTri[1].x = tempTri[0].x + tri[1].x;
                tempTri[1].y = tempTri[0].y + tri[1].y;
                tempTri[2].x = tempTri[1].x + tri[2].x;
                tempTri[2].y = tempTri[1].y + tri[2].y;
                tempTri[3].x = tempTri[2].x + tri[3].x;
                tempTri[3].y = tempTri[2].y + tri[3].y;
                draw_poly(ctx, tempTri);
              }
              break;
            case mx.L_PlusSymbol:
              draw_line(ctx, x, y + r, x, y - r);
              draw_line(ctx, x + r, y, x - r, y);
              break;
            case mx.L_HLineSymbol:
              draw_line(ctx, x + r, y, x - r, y);
              break;
            case mx.L_VLineSymbol:
              draw_line(ctx, x, y + r, x, y - r);
              break;
            case mx.L_XSymbol:
              draw_line(ctx, x - r, y - r, x + r, y + r);
              draw_line(ctx, x + r, y - r, x - r, y + r);
              break;
            default:
              c = symbol;
              r = m.trunc(Mx.text_w / 2);
              if (fill && !rmode) {
                ctx.fillText(c.substring(0, 2), x - r, y + r);
              }
              break;
          }
        }
      };
      mx.draw_symbols = function(Mx, ic, pixx, pixy, npix, symbol, rr, istart) {
        for (var i = 0; i < npix; i++) {
          mx.draw_symbol(Mx, ic, pixx[i], pixy[i], symbol, rr, i + istart);
        }
      };
      function isLeft(p_x, p_y, e_x1, e_y1, e_x2, e_y2) {
        return (e_x1 - p_x) * (e_y2 - p_y) - (e_x2 - p_x) * (e_y1 - p_y);
      }
      function update_winding_number(wn, p_x, p_y, e_x1, e_y1, e_x2, e_y2) {
        if (e_y1 <= p_y) {
          if (e_y2 > p_y) {
            if (isLeft(p_x, p_y, e_x1, e_y1, e_x2, e_y2) > 0) {
              wn += 1;
            }
          }
        } else {
          if (e_y2 <= p_y) {
            if (isLeft(p_x, p_y, e_x1, e_y1, e_x2, e_y2) < 0) {
              wn -= 1;
            }
          }
        }
        return wn;
      }
      mx.trace = function(Mx, color, xpoint, ypoint, npts, istart, skip, line, symb, rad, options) {
        if (xpoint === void 0 || ypoint === void 0) {
          throw "mx.trace requires xpoint and ypoint";
        }
        if (skip === void 0) {
          skip = 1;
        }
        if (line === void 0) {
          line = 1;
        }
        if (symb === void 0) {
          symb = 0;
        }
        if (rad === void 0) {
          rad = 0;
        }
        if (options === void 0) {
          options = {};
        }
        if (npts <= 0) {
          m.log.warn("No points to draw");
          return;
        }
        if (line === 0 && symb === 0) {
          m.log.warn("No line or symbol to draw");
          return;
        }
        var style;
        if (options.dashed) {
          style = {
            mode: "dashed",
            on: 4,
            off: 4
          };
        }
        var stk4 = mx.origin(Mx.origin, 4, Mx.stk[Mx.level]);
        if (stk4.xscl === 0 || stk4.yscl === 0) {
          return;
        }
        var left = stk4.x1;
        var top = stk4.y1;
        var xxmin = stk4.xmin;
        var xscl = 1 / stk4.xscl;
        var yymin = stk4.ymin;
        var yscl = 1 / stk4.yscl;
        if (!options.noclip) {
          mx.clip(Mx, left, top, stk4.x2 - left + 1, stk4.y2 - top + 1);
        }
        var dx = Math.abs(stk4.xmax - stk4.xmin);
        var dy = Math.abs(stk4.ymax - stk4.ymin);
        var xmin = Math.min(stk4.xmin, stk4.xmax);
        var ymin = Math.min(stk4.ymin, stk4.ymax);
        var xmax = xmin + dx;
        var ymax = ymin + dy;
        if (options.pixels) {
          xscl = 1;
          xxmin = 0;
          yscl = 1;
          yymin = 0;
          xmin = 0;
          ymin = 0;
          xmax = Math.round(Mx.r - Mx.l);
          ymax = Math.round(Mx.b - Mx.t);
        }
        var bufsize = 4 * Math.ceil(2 * xpoint.length);
        var pixx = new Int32Array(new ArrayBuffer(bufsize));
        var pixy = new Int32Array(new ArrayBuffer(bufsize));
        var ib = 0;
        if (line === 0 && symb !== 0) {
          for (var n = skip - 1; n < npts; n += skip) {
            var x = xpoint[n];
            var y = ypoint[n];
            var lvisible = x >= xmin && x <= xmax && y >= ymin && y <= ymax;
            if (lvisible) {
              pixx[0] = Math.round((x - xxmin) * xscl) + left;
              pixy[0] = Math.round((y - yymin) * yscl) + top;
              mx.draw_symbol(Mx, color, pixx[0], pixy[0], symb, rad, istart + n);
            }
          }
        }
        if (options.vertsym === true) {
          for (var n = skip - 1; n < npts; n += skip) {
            var x = xpoint[n];
            var y = ypoint[n];
            if (x >= xmin && x <= xmax) {
              var i = Math.round((x - xxmin) * xscl) + left;
              mx.draw_line(Mx, color, i, 0, i, Mx.height);
              if (y >= ymin && y <= ymax) {
                pixx[0] = i;
                pixy[0] = Math.round((y - yymin) * yscl) + top;
                mx.draw_symbol(Mx, color, pixx[0], pixy[0], symb, rad, istart + n);
              }
            }
          }
        }
        if (options.horzsym === true) {
          for (var n = skip - 1; n < npts; n += skip) {
            var x = xpoint[n];
            var y = ypoint[n];
            if (y >= ymin && y <= ymax) {
              var i = Math.round((y - yymin) * yscl) + top;
              mx.draw_line(Mx, color, 0, i, Mx.width, i);
              if (x >= xmin && x <= xmax) {
                pixx[0] = Math.round((x - xxmin) * xscl) + left;
                pixy[0] = i;
                mx.draw_symbol(Mx, color, pixx[0], pixy[0], symb, rad, istart + n);
              }
            }
          }
        } else if (line !== 0) {
          var colors;
          if (options && options.highlight) {
            colors = [];
            for (var sn = 0; sn < options.highlight.length; sn++) {
              if (options.highlight[sn].xstart >= xmax) {
                continue;
              }
              if (options.highlight[sn].xend <= xmin) {
                continue;
              }
              var xs = Math.max(options.highlight[sn].xstart, xmin);
              var xe = Math.min(options.highlight[sn].xend, xmax);
              if (xs < xe) {
                var rxs = Math.round((xs - xxmin) * xscl) + left;
                var rxe = Math.round((xe - xxmin) * xscl) + left;
                for (var cn = colors.length - 1; cn >= 0; cn--) {
                  if (rxs <= colors[cn].start && rxe >= colors[cn].end) {
                    colors.splice(cn, 1);
                    continue;
                  } else if (rxs >= colors[cn].start && rxe <= colors[cn].end) {
                    colors.push({
                      start: rxe,
                      end: colors[cn].end,
                      color: colors[cn].color
                    });
                    colors[cn].end = rxs;
                  } else if (rxs <= colors[cn].start && rxe >= colors[cn].start) {
                    colors[cn].start = rxe;
                  } else if (rxs <= colors[cn].end && rxe >= colors[cn].end) {
                    colors[cn].end = rxs;
                  }
                  if (colors[cn].end <= colors[cn].start) {
                    colors.splice(cn, 1);
                  }
                }
                colors.push({
                  start: rxs,
                  end: rxe,
                  color: options.highlight[sn].color
                });
              }
            }
            colors.push({
              start: left,
              color
            });
            colors.sort(function(a, b) {
              return a.start - b.start;
            });
          } else {
            colors = color;
          }
          var wn = 0;
          var mid_x = (Mx.stk[Mx.level].xmax + Mx.stk[Mx.level].xmin) / 2;
          var mid_y = (Mx.stk[Mx.level].ymax + Mx.stk[Mx.level].ymin) / 2;
          var x = xpoint[0];
          var y = ypoint[0];
          wn = update_winding_number(wn, mid_x, mid_y, Mx.stk[Mx.level].xmin, Mx.stk[Mx.level].ymin, x, y);
          var lvisible = x >= xmin && x <= xmax && y >= ymin && y <= ymax;
          if (lvisible) {
            pixx[ib] = Math.round((x - xxmin) * xscl) + left;
            pixy[ib] = Math.round((y - yymin) * yscl) + top;
            ib += 1;
            if (symb !== 0) {
              mx.draw_symbols(Mx, color, pixx, pixy, 1, symb, rad, istart);
            }
          } else {
            ib = 0;
          }
          var ie = 0;
          var visible = false;
          for (var n = skip; n <= skip * (npts - 1); n += skip) {
            var lx = x;
            var ly = y;
            x = xpoint[n];
            y = ypoint[n];
            wn = update_winding_number(wn, mid_x, mid_y, lx, ly, x, y);
            visible = x >= xmin && x <= xmax && y >= ymin && y <= ymax;
            if (lvisible && visible) {
              pixx[ib] = Math.round((x - xxmin) * xscl) + left;
              pixy[ib] = Math.round((y - yymin) * yscl) + top;
              ib += 1;
            } else {
              lvisible = visible;
              dx = lx - x;
              dy = ly - y;
              if (dx !== 0 || dy !== 0) {
                var o = {
                  tL: 1,
                  tE: 0
                };
                if (clipt(dx, xmin - x, o)) {
                  if (clipt(-dx, x - xmax, o)) {
                    if (clipt(dy, ymin - y, o)) {
                      if (clipt(-dy, y - ymax, o)) {
                        if (o.tL < 1) {
                          pixx[ib] = Math.round((x - xxmin + o.tL * dx) * xscl) + left;
                          pixy[ib] = Math.round((y - yymin + o.tL * dy) * yscl) + top;
                          ib += 1;
                        }
                        if (o.tE > 0) {
                          pixx[ib] = Math.round((x - xxmin + o.tE * dx) * xscl) + left;
                          pixy[ib] = Math.round((y - yymin + o.tE * dy) * yscl) + top;
                          ib += 1;
                          mx.draw_lines(Mx, colors, pixx.subarray(ie, ib), pixy.subarray(ie, ib), ib - ie, line, style);
                          if (symb !== 0 && ib - ie > 2) {
                            mx.draw_symbols(
                              Mx,
                              color,
                              pixx.subarray(ie + 1, ib - 1),
                              pixy.subarray(ie + 1, ib - 1),
                              ib - ie - 2,
                              symb,
                              rad,
                              istart + n - (ib - ie - 2)
                            );
                          }
                          ie = ib;
                        } else {
                          pixx[ib] = Math.round((x - xxmin) * xscl) + left;
                          pixy[ib] = Math.round((y - yymin) * yscl) + top;
                          ib += 1;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          wn = update_winding_number(wn, mid_x, mid_y, x, y, Mx.stk[Mx.level].xmax, Mx.stk[Mx.level].ymin);
          wn = update_winding_number(wn, mid_x, mid_y, Mx.stk[Mx.level].xmax, Mx.stk[Mx.level].ymin, Mx.stk[Mx.level].xmin, Mx.stk[Mx.level].ymin);
          if (ib - ie > 0) {
            mx.draw_lines(Mx, colors, pixx.subarray(ie, ib), pixy.subarray(ie, ib), ib - ie, line, style);
            if (visible) {
              ie = ie + 1;
            }
            if (symb !== 0 && ib - ie > 1) {
              mx.draw_symbols(
                Mx,
                color,
                pixx.subarray(ie, ib),
                pixy.subarray(ie, ib),
                ib - ie,
                symb,
                rad,
                n - ib + istart
              );
            }
          }
          if (options.fillStyle && !Mx.fillMin && !Mx.fillMax) {
            if (ib > 1 || wn !== 0) {
              mx.fill_trace(Mx, options.fillStyle, pixx, pixy, ib);
            }
          }
          if (options.highlight) {
            for (var i = 0; i < options.highlight.length; i++) {
              var highlight = options.highlight[i];
              if (!highlight.fill) {
                continue;
              }
              var x_start = highlight.xstart;
              var x_end = highlight.xend;
              console.log("x start ", x_start);
              console.log("x end ", x_end);
              if (x_start >= Mx.stk[Mx.level].xmax) {
                continue;
              }
              if (x_end <= Mx.stk[Mx.level].xmin) {
                continue;
              }
              if (ib > 1 || wn !== 0) {
                var xstart_pixel_value = mx.real_to_pixel(Mx, x_start, 0);
                var xend_pixel_value = mx.real_to_pixel(Mx, x_end, 0);
                var pi_start = xstart_pixel_value.x;
                var pi_end = xend_pixel_value.x;
                var pixx_new = [];
                var pixy_new = [];
                for (var q = 0; q < ib; q++) {
                  var this_point = pixx[q];
                  var this_point_y = pixy[q];
                  if (in_fill_range(this_point, pi_start, pi_end) === true) {
                    pixx_new.push(this_point);
                    pixy_new.push(this_point_y);
                  }
                }
                if (pixx_new.length > 0 || wn !== 0) {
                  pi_start = Math.max(pi_start, pixx_new[0]);
                  pi_end = Math.min(pi_end, pixx_new[pixx_new.length - 1]);
                  mx.fill_trace(Mx, highlight.fill, pixx_new, pixy_new, pixx_new.length, pi_start, pi_end);
                }
              }
            }
          }
        }
        if (!options.noclip) {
          mx.clip(Mx, 0, 0, 0, 0);
        }
      };
      mx.draw_mode = function(Mx, linewidth, style) {
        Mx.linewidth = linewidth === void 0 ? 1 : linewidth;
        Mx.style = style;
      };
      mx.draw_line = function(Mx, color, x1, y1, x2, y2, linewidth, style) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (linewidth === void 0) {
          linewidth = Mx.linewidth;
        }
        if (style === void 0) {
          style = Mx.style;
        }
        if (typeof color === "number") {
          if (!Mx.pixel) {
            m.log.warn("COLORMAP not initialized, defaulting to foreground");
            color = Mx.fg;
          } else {
            if (isNaN(color)) {
              color = 0;
            }
            var cidx = Math.max(0, Math.min(Mx.pixel.map.length, color));
            color = Mx.pixel.getColor(color);
            color = to_rgb(
              color.red,
              color.green,
              color.blue
            );
          }
        }
        draw_line(ctx, x1, y1, x2, y2, style, color, linewidth);
      };
      mx.rubberline = function(Mx, x1, y1, x2, y2) {
        var ctx = Mx.active_canvas.getContext("2d");
        draw_line(ctx, x1, y1, x2, y2, {
          mode: "xor"
        }, "white", 1);
      };
      mx.fill_trace = function(Mx, fillStyle, pixx, pixy, npts, l, r) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (Array.isArray(fillStyle)) {
          ctx.fillStyle = mx.linear_gradient(Mx, 0, 0, 0, Mx.b - Mx.t, fillStyle);
        } else {
          ctx.fillStyle = fillStyle;
        }
        if (npts < 1) {
          ctx.fillRect(Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t);
          return;
        }
        if (l === void 0) {
          l = Mx.l;
        }
        if (r === void 0) {
          r = Mx.r;
        }
        if (fillStyle) {
          var x = pixx[0];
          var y = pixy[0];
          ctx.beginPath();
          if (y === Mx.t) {
            ctx.lineTo(l, Mx.t);
          } else {
            ctx.lineTo(l, Mx.b);
          }
          ctx.lineTo(x, y);
          for (var i = 1; i < npts; i++) {
            x = pixx[i];
            y = pixy[i];
            ctx.lineTo(x, y);
          }
          if (y === Mx.t) {
            ctx.lineTo(r, Mx.t);
          }
          ctx.lineTo(r, Mx.b);
          if (pixy[0] === Mx.t) {
            ctx.lineTo(l, Mx.b);
          }
          ctx.closePath();
          ctx.fill("evenodd");
        }
      };
      mx.draw_lines = function(Mx, colors, pixx, pixy, npts, linewidth, style) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (npts < 1) {
          return;
        }
        var x = pixx[0];
        var y = pixy[0];
        if (linewidth === void 0) {
          linewidth = Mx.linewidth;
        }
        if (style === void 0) {
          style = Mx.style;
        }
        if (style && style.mode === "dashed") {
          var dash_supported = common.dashOn(ctx, style.on, style.off);
          if (!dash_supported) {
            m.log.warn("WARNING: Dashed lines aren't supported on your browser");
          }
        }
        ctx.lineWidth = linewidth;
        var current_color = 0;
        if (typeof colors === "string") {
          colors = [{
            start: 0,
            color: colors
          }];
        } else if (!(colors instanceof Array)) {
          if (colors.start === void 0) {
            colors.start = 0;
          }
          colors = [colors];
        }
        var n;
        for (n = colors.length - 1; n >= 0; n--) {
          if (colors[n].end != null && colors[n].end < x) {
            colors.splice(n, 1);
          }
        }
        for (n = 0; n < colors.length; n++) {
          if (colors[n].start < x) {
            current_color = n;
          }
        }
        ctx.strokeStyle = colors[current_color].color;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (var i = 0; i < npts; i++) {
          if (x === pixx[i] && y === pixy[i]) {
            continue;
          }
          x = pixx[i];
          y = pixy[i];
          var newcolor = false;
          if (current_color > 0 && colors[current_color].end != null && colors[current_color].end < x) {
            newcolor = true;
            while (colors[current_color].end != null && colors[current_color].end < x) {
              colors.splice(current_color, 1);
              current_color -= 1;
              if (current_color === 0) {
                break;
              }
            }
          }
          if (current_color + 1 < colors.length && colors[current_color + 1].start <= x) {
            newcolor = true;
            while (current_color + 1 < colors.length && colors[current_color + 1].start <= x) {
              current_color++;
            }
          }
          ctx.lineTo(x, y);
          if (newcolor) {
            ctx.stroke();
            ctx.strokeStyle = colors[current_color].color;
            ctx.beginPath();
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        common.dashOff(ctx);
        ctx.beginPath();
      };
      mx.clip = function(Mx, left, top, width, height) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (left === 0 && top === 0 && width === 0 && height === 0) {
          ctx.restore();
          return;
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(left, top, width, height);
        ctx.clip();
      };
      mx.clear_window = function(Mx) {
        var ctx = Mx.active_canvas.getContext("2d");
        ctx.fillStyle = Mx.bg;
        ctx.fillRect(0, 0, Mx.width, Mx.height);
      };
      mx.erase_window = function(Mx) {
        var ctx = Mx.active_canvas.getContext("2d");
        ctx.clearRect(0, 0, Mx.width, Mx.height);
      };
      mx.rubberbox = function(Mx, func, mode, def_style, alt_style) {
        mx.warpbox(Mx, Mx.xpos, Mx.ypos, Mx.xpos, Mx.ypos, 0, Mx.width, 0, Mx.height, func, mode, def_style, alt_style);
      };
      mx.warpbox = function(Mx, xo, yo, xl, yl, xmin, xmax, ymin, ymax, func, mode, def_style, alt_style) {
        if (!def_style) {
          def_style = {};
        }
        Mx.warpbox = new WARPBOX();
        Mx.warpbox.xo = xo;
        Mx.warpbox.yo = yo;
        Mx.warpbox.xl = xl;
        Mx.warpbox.yl = yl;
        Mx.warpbox.xmin = xmin;
        Mx.warpbox.xmax = xmax;
        Mx.warpbox.ymin = ymin;
        Mx.warpbox.ymax = ymax;
        Mx.warpbox.func = func;
        Mx.warpbox.mode = mode;
        Mx.warpbox.style = def_style;
        Mx.warpbox.def_style = def_style;
        Mx.warpbox.alt_style = alt_style;
      };
      mx.origin = function(inorigin, outorigin, instk) {
        inorigin = Math.max(1, inorigin);
        outorigin = Math.max(1, outorigin);
        var outstk = new mx.STKSTRUCT();
        outstk.xmin = instk.xmin;
        outstk.xmax = instk.xmax;
        outstk.ymin = instk.ymin;
        outstk.ymax = instk.ymax;
        outstk.xscl = instk.xscl;
        outstk.yscl = instk.yscl;
        outstk.x1 = instk.x1;
        outstk.y1 = instk.y1;
        outstk.x2 = instk.x2;
        outstk.y2 = instk.y2;
        if (inorigin !== outorigin) {
          var diff = Math.abs(outorigin - inorigin);
          var sum = outorigin + inorigin;
          if (diff === 2 || sum !== 5) {
            outstk.xmin = instk.xmax;
            outstk.xmax = instk.xmin;
            outstk.xscl = -instk.xscl;
          }
          if (diff === 2 || sum === 5) {
            outstk.ymin = instk.ymax;
            outstk.ymax = instk.ymin;
            outstk.yscl = -instk.yscl;
          }
        }
        return outstk;
      };
      mx.mult = function(end1, end2) {
        var absmax = Math.max(Math.abs(end1), Math.abs(end2));
        if (absmax === 0) {
          return 1;
        }
        var kengr = 0.1447648 * Math.log(absmax);
        kengr = kengr | kengr;
        if (absmax < 1) {
          kengr = kengr - 1;
        }
        if (kengr < 0) {
          return 1 / Math.pow(10, -3 * kengr);
        } else {
          return Math.pow(10, 3 * kengr);
        }
      };
      mx.widget_callback = function(Mx, event2) {
        if (Mx.prompt) {
          if (event2.which === 3) {
            Mx.prompt.input.onsubmit();
          }
        }
        if (Mx.widget) {
          if (event2.type === "mouseup" && Mx.mouseUpLatch) {
            Mx.mouseUpLatch = void 0;
          } else {
            Mx.widget.callback(event2);
          }
        }
      };
      mx.prompt = function(Mx, promptText, isValid, onSuccess, refresh, inputValue, xpos, ypos, errorTimeout) {
        if (inputValue !== void 0) {
          var inputValid = isValid(inputValue);
          if (!inputValid.valid) {
            throw "Prompt default input value not valid due to '" + inputValid.reason + "'";
          }
        }
        mx.onWidgetLayer(Mx, function() {
          var ctx = Mx.active_canvas.getContext("2d");
          var maxNumChars = 30;
          var pxIndex = ctx.font.indexOf("px");
          var fontIndex = pxIndex + 3;
          var fontSize = ctx.font.substr(0, pxIndex);
          var fontFamily = ctx.font.substr(fontIndex, ctx.font.length).toString();
          var canvasInput = new CanvasInput({
            height: Mx.text_h,
            fontFamily,
            /* jshint -W053 */
            fontSize: new Number(fontSize),
            /* jshint +W053 */
            backgroundColor: Mx.bg,
            fontColor: Mx.fg,
            borderWidth: 0,
            borderRadius: 0,
            padding: 0,
            boxShadow: "none",
            innerShadow: "none",
            width: Mx.text_w * maxNumChars,
            value: inputValue !== void 0 ? inputValue.toString() : "",
            disableBlur: true,
            renderOnReturn: false,
            tabToClear: true
          });
          var subHandlerCreator = function(messageX, messageY) {
            return function() {
              var newValue = this.value();
              var inputValid2 = isValid(newValue);
              if (!inputValid2.valid) {
                mx.message(Mx, "Value: '" + newValue + "' isn't valid due to '" + inputValid2.reason + "' - RETRY", void 0, messageX, messageY);
                setTimeout(function() {
                  mx.onWidgetLayer(Mx, function() {
                    mx.erase_window(Mx);
                  });
                  Mx.widget = null;
                }, errorTimeout != null ? errorTimeout : 4e3);
              } else {
                Mx.prompt = void 0;
                this.cleanup();
                mx.onWidgetLayer(Mx, function() {
                  mx.erase_window(Mx);
                });
                onSuccess(newValue);
              }
            };
          };
          var redrawPromptCreator = function(Mx2, input, promptText2) {
            return function(xpos2, ypos2) {
              mx.onWidgetLayer(Mx2, function() {
                var GBorder = 3;
                var xssPrompt = (promptText2.length + 2) * Mx2.text_w;
                var xss = xssPrompt + (maxNumChars + 1) * Mx2.text_w;
                var yss = 2 * Mx2.text_h;
                var xs = xss + 2 * GBorder;
                var ys = yss + 2 * GBorder;
                if (!xpos2) {
                  xpos2 = Mx2.xpos;
                }
                if (!ypos2) {
                  ypos2 = Mx2.ypos;
                }
                var xc = Math.max(0, Math.min(xpos2, Mx2.width - xs));
                var yc = Math.max(0, Math.min(ypos2, Mx2.height - ys));
                var xcc = xc + GBorder;
                var ycc = yc + GBorder;
                var yPos = ycc + Mx2.text_h * 1.5;
                var inputXPos = xcc + Mx2.text_w;
                mx.widgetbox(Mx2, xc, yc, xs, ys, xcc, ycc, 0, "");
                mx.text(Mx2, inputXPos, yPos, promptText2);
                var inputYPos = yPos - Mx2.text_h * 1.15;
                input.x(xcc + Mx2.text_w + xssPrompt - Mx2.text_w);
                input.y(inputYPos);
                input.onsubmit(subHandlerCreator(xc, inputYPos - 75));
                if (!input.canvas()) {
                  input.canvas(Mx2.active_canvas);
                } else {
                  input.render();
                }
              });
            };
          };
          var redrawPrompt = redrawPromptCreator(Mx, canvasInput, promptText);
          redrawPrompt(xpos, ypos);
          canvasInput.focus();
          Mx.prompt = {
            redraw: redrawPrompt,
            input: canvasInput
          };
        });
      };
      mx.floatValidator = function(value, strict) {
        if (!((strict === void 0 || strict === false) && value === "") && isNaN(parseFloat(value)) || !isFinite(value)) {
          return {
            valid: false,
            reason: "Failed float validation: not a valid floating point number"
          };
        }
        return {
          valid: true,
          reason: ""
        };
      };
      mx.intValidator = function(value, strict) {
        if ((strict === void 0 || strict === false) && value === "" || parseFloat(value) === parseInt(value, 10) && !isNaN(value)) {
          return {
            valid: true,
            reason: ""
          };
        } else {
          return {
            valid: false,
            reason: "Failed integer validation: not a valid integer"
          };
        }
      };
      mx.hexValidator = function(value, strict) {
        var regColorcode = /^(#)?([0-9a-fA-F]{3})([0-9a-fA-F]{3})?$/;
        if ((strict === void 0 || strict === false) && value === "" || regColorcode.test(value) !== false) {
          return {
            valid: true,
            reason: ""
          };
        } else {
          return {
            valid: false,
            reason: "Failed hexcode validation: not a valid hexcode"
          };
        }
      };
      mx.message = function(Mx, msg, time, xpos, ypos, type) {
        mx.onWidgetLayer(Mx, function() {
          mx.render_message_box(Mx, msg, xpos, ypos);
          Mx.widget = {
            type: type || "ONESHOT",
            callback: function(event2) {
              if (event2.type === "mousedown" || event2.type === "keydown") {
                Mx.widget = null;
                mx.onWidgetLayer(Mx, function() {
                  mx.erase_window(Mx);
                });
              }
            }
          };
        });
      };
      mx.render_message_box = function(Mx, msg, xpos, ypos, textColor) {
        var GBorder = 3;
        var beg = msg.split(/\r\n|\r|\n/g);
        var linel = 0;
        var center;
        if (beg.length === 1) {
          beg = [];
          var MESSWIDTH = 40;
          linel = Math.min((Mx.width - 2 * GBorder) / Mx.text_w - 2, msg.length);
          if (linel <= 0) {
            return;
          }
          while (linel > MESSWIDTH && 2.5 * Mx.text_h * msg.length < Mx.height * linel) {
            linel -= 5;
          }
          var cur = 0;
          var bg = 0;
          var i = 0;
          var j = 0;
          var end = 0;
          var brk = 0;
          var beg = [];
          center = true;
          while (bg < msg.length) {
            end = bg + linel - 1;
            brk = end = Math.min(end, msg.length - 1);
            var endinreturn = false;
            for (cur = bg; cur <= end && !endinreturn; cur++) {
              switch (msg[cur]) {
                case ",":
                case ";":
                case " ":
                case ":":
                  brk = cur;
                  break;
                case "-":
                case "/":
                  if (brk !== cur - 1) {
                    brk = cur;
                  }
                  break;
                case "@":
                case "\n":
                case "\r":
                  center = false;
                  endinreturn = true;
                  brk = cur;
                  break;
              }
            }
            if (cur === msg.length) {
              brk = end;
            }
            if (endinreturn) {
              beg.push(msg.substring(bg, brk));
            } else {
              var s = msg.substring(bg, brk + 1).replace(/^\s+/, "");
              beg.push(s);
            }
            bg = brk + 1;
            j = Math.max(j, beg[i].length);
          }
        } else {
          for (var i = 0; i < beg.length; i++) {
            linel = Math.min((Mx.width - 2 * GBorder) / Mx.text_w - 2, Math.max(linel, beg[i].length));
          }
        }
        var lines = beg.length;
        if (lines > 6) {
          center = false;
        }
        var cur = 0;
        var winlines = Math.max(1, Mx.height / Mx.text_h);
        var lastline = Math.min(lines, cur + winlines - 1);
        var xss = (linel + 2) * Mx.text_w;
        var yss = (lastline - cur + 1) * Mx.text_h;
        var xs = xss + 2 * GBorder;
        var ys = yss + 2 * GBorder;
        if (!xpos) {
          xpos = Mx.xpos;
        }
        if (!ypos) {
          ypos = Mx.ypos;
        }
        var xc = Math.max(Mx.l, Math.min(xpos, Mx.r - xs));
        var yc = Math.max(Mx.t, Math.min(ypos, Mx.b - ys));
        var xcc = xc + GBorder;
        var ycc = yc + GBorder;
        mx.widgetbox(Mx, xc, yc, xs, ys, xcc, ycc, 0, "");
        var j = ycc + Mx.text_h / 3;
        var i = xcc + Mx.text_w;
        while (cur < lastline) {
          j += Mx.text_h;
          if (center) {
            i = xc + xs / 2 - beg[cur].length * Mx.text_w / 2;
          }
          mx.text(Mx, i, j, beg[cur], textColor);
          cur++;
        }
      };
      mx.draw_round_box = function(Mx, color, x, y, w, h, fill_opacity, fill_color, radius) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (!radius) {
          radius = 5;
        }
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + w - radius, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        ctx.lineTo(x + w, y + h - radius);
        ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        ctx.lineTo(x + radius, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = color;
        ctx.stroke();
        if (fill_opacity !== void 0 && fill_opacity > 0) {
          var oldAlpha = ctx.globalAlpha;
          ctx.globalAlpha = fill_opacity;
          if (fill_color) {
            ctx.fillStyle = fill_color;
          } else {
            ctx.fillStyle = color;
          }
          ctx.fill();
          ctx.globalAlpha = oldAlpha;
        }
      };
      mx.draw_box = function(Mx, color, x, y, w, h, fill_opacity, fill_color) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (color !== "xor") {
          ctx.lineWidth = 1;
          ctx.strokeStyle = color;
          ctx.strokeRect(x, y, w, h);
        } else {
          if (typeof Uint8ClampedArray === "undefined") {
            ctx.lineWidth = 1;
            ctx.strokeStyle = Mx.fg;
            ctx.strokeRect(x, y, w, h);
          } else {
            x = Math.floor(x);
            y = Math.floor(y);
            w = Math.floor(w);
            h = Math.floor(h);
            var dctx = Mx.canvas.getContext("2d");
            var imgd = dctx.getImageData(x, y, w, 1);
            var pix = imgd.data;
            for (var c = 0; c < imgd.data.length; c++) {
              pix[c * 4] = 255 - pix[c * 4];
              pix[c * 4 + 1] = 255 - pix[c * 4 + 1];
              pix[c * 4 + 2] = 255 - pix[c * 4 + 2];
              pix[c * 4 + 3] = 255;
            }
            ctx.putImageData(imgd, x, y);
            imgd = dctx.getImageData(x, y + h, w, 1);
            pix = imgd.data;
            for (var c = 0; c < imgd.data.length; c++) {
              pix[c * 4] = 255 - pix[c * 4];
              pix[c * 4 + 1] = 255 - pix[c * 4 + 1];
              pix[c * 4 + 2] = 255 - pix[c * 4 + 2];
              pix[c * 4 + 3] = 255;
            }
            ctx.putImageData(imgd, x, y + h);
            var imgd = dctx.getImageData(x, y, 1, h);
            var pix = imgd.data;
            for (var c = 0; c < h; c++) {
              pix[c * 4] = 255 - pix[c * 4];
              pix[c * 4 + 1] = 255 - pix[c * 4 + 1];
              pix[c * 4 + 2] = 255 - pix[c * 4 + 2];
              pix[c * 4 + 3] = 255;
            }
            ctx.putImageData(imgd, x, y);
            imgd = dctx.getImageData(x + w, y, 1, h);
            pix = imgd.data;
            for (var c = 0; c < h; c++) {
              pix[c * 4] = 255 - pix[c * 4];
              pix[c * 4 + 1] = 255 - pix[c * 4 + 1];
              pix[c * 4 + 2] = 255 - pix[c * 4 + 2];
              pix[c * 4 + 3] = 255;
            }
            ctx.putImageData(imgd, x + w, y);
          }
        }
        if (fill_opacity !== void 0 && fill_opacity > 0) {
          var oldAlpha = ctx.globalAlpha;
          ctx.globalAlpha = fill_opacity;
          if (fill_color) {
            ctx.fillStyle = fill_color;
          } else {
            ctx.fillStyle = color;
          }
          ctx.fillRect(x + 1, y + 1, w - 1, h - 1);
          ctx.globalAlpha = oldAlpha;
        }
      };
      mx.set_font = function(Mx, width) {
        var ctx = Mx.canvas.getContext("2d");
        var ctx_wid = Mx.wid_canvas.getContext("2d");
        if (Mx.font && Mx.font.width === width) {
          ctx.font = Mx.font.font;
          ctx_wid.font = Mx.font.font;
        } else {
          var text_h = 1;
          do {
            text_h = text_h + 1;
            ctx.font = text_h + "px " + Mx.font_family;
            ctx_wid.font = text_h + "px " + Mx.font_family;
            var font_size = ctx.measureText("M");
            Mx.text_w = font_size.width;
            Mx.text_h = text_h;
          } while (Mx.text_w < width);
          Mx.font = {
            font: text_h + "px " + Mx.font_family,
            width
          };
        }
      };
      mx.textline = function(Mx, xstart, ystart, xend, yend, style) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (!style) {
          style = {};
        }
        if (!style.color) {
          style.color = Mx.fg;
        }
        if (!style.width) {
          style.width = 1;
        }
        draw_line(ctx, xstart, ystart, xend, yend, style, style.color, style.width);
      };
      mx.tics = function(dmin, dmax, ndiv, timecode) {
        var dtic = 1;
        var dtic1 = dmin;
        if (dmax === dmin) {
          return {
            dtic: 1,
            dtic1: dmin
          };
        }
        var dran = Math.abs(dmax - dmin);
        var df = dran / ndiv;
        var sig = log10(Math.max(df, 1e-36));
        var nsig;
        if (sig < 0) {
          nsig = Math.ceil(sig);
          nsig = nsig - 1;
        } else {
          nsig = Math.floor(sig);
        }
        var ddf = df * Math.pow(10, -nsig);
        sig = Math.pow(10, nsig);
        var dft = ddf * sig;
        if (timecode && (dft >= 5 && dft <= 59.5 * 3600 * 24)) {
          var dscl;
          if (dft < 17.5) {
            dscl = 5;
          } else if (dft < 37.5) {
            dscl = 15;
          } else if (dft < 4.5 * 60) {
            dscl = 60;
          } else if (dft < 17.5 * 60) {
            dscl = 5 * 60;
          } else if (dft < 37.5 * 60) {
            dscl = 15 * 60;
          } else if (dft < 2 * 3600) {
            dscl = 1 * 3600;
          } else if (dft < 4.5 * 3600) {
            dscl = 3 * 3600;
          } else if (dft < 9 * 3600) {
            dscl = 6 * 3600;
          } else if (dft < 1.5 * 3600 * 24) {
            dscl = 12 * 3600;
          } else if (dft < 6 * 3600 * 24) {
            dscl = 1 * 3600 * 24;
          } else {
            dscl = 1 * 3600 * 24 * 7;
          }
          dtic = Math.round(dft / dscl) * dscl;
        } else {
          if (ddf < 1.75) {
            dtic = sig;
          } else if (ddf < 2.25) {
            dtic = 2 * sig;
          } else if (ddf < 3.5) {
            dtic = 2.5 * sig;
          } else if (ddf < 7) {
            dtic = 5 * sig;
          } else {
            dtic = 10 * sig;
          }
        }
        if (dtic === 0) {
          dtic = 1;
        }
        var nseg;
        if (dmax >= dmin) {
          if (dmin >= 0) {
            nseg = dmin / dtic + 0.995;
          } else {
            nseg = dmin / dtic - 5e-3;
          }
          nseg = Math.floor(nseg);
          dtic1 = nseg * dtic;
        } else {
          if (dmin >= 0) {
            nseg = dmin / dtic + 5e-3;
          } else {
            nseg = dmin / dtic - 0.995;
          }
          nseg = Math.floor(nseg);
          dtic1 = nseg * dtic;
          dtic = -1 * dtic;
        }
        if (dtic1 + dtic === dtic1) {
          dtic = dmax - dmin;
        }
        return {
          dtic,
          dtic1
        };
      };
      mx.drawaxis = function(Gx, Mx, xdiv, ydiv, xlab, ylab, flags) {
        var stk1 = mx.origin(Mx.origin, 1, Mx.stk[Mx.level]);
        var iscl = 0;
        var isct = 0;
        var iscr = 0;
        var iscb = 0;
        var width = 0;
        var height = 0;
        xlab = xlab === void 0 ? 30 : xlab;
        ylab = ylab === void 0 ? 30 : ylab;
        if (flags.exactbox) {
          iscl = Math.floor(stk1.x1);
          isct = Math.floor(stk1.y1);
          iscr = Math.floor(stk1.x2);
          iscb = Math.floor(stk1.y2);
          width = iscr - iscl;
          height = iscb - isct;
        } else {
          iscl = Math.max(Math.floor(stk1.x1) - 2, 0);
          isct = Math.max(Math.floor(stk1.y1) - 2, 0);
          iscr = Math.min(Math.floor(stk1.x2) + 2, Mx.width);
          iscb = Math.min(Math.floor(stk1.y2) + 2, Mx.height);
          width = iscr - iscl - 4;
          height = iscb - isct - 4;
        }
        var ctx = Mx.active_canvas.getContext("2d");
        if (flags.fillStyle) {
          if (Array.isArray(flags.fillStyle)) {
            ctx.fillStyle = mx.linear_gradient(Mx, 0, 0, 0, iscb - isct, flags.fillStyle);
          } else {
            ctx.fillStyle = flags.fillStyle;
          }
        } else {
          ctx.fillStyle = Mx.bg;
        }
        ctx.fillRect(iscl, isct, iscr - iscl, iscb - isct);
        if (!flags.noaxisbox) {
          mx.textline(Mx, iscl, isct, iscr, isct);
          mx.textline(Mx, iscr, isct, iscr, iscb);
          mx.textline(Mx, iscr, iscb, iscl, iscb);
          mx.textline(Mx, iscl, iscb, iscl, isct);
        }
        var xTIC = {
          dtic: 0,
          dtic1: 0
        };
        var yTIC = {
          dtic: 0,
          dtic1: 0
        };
        if (xdiv < 0) {
          xTIC.dtic1 = stk1.xmin;
          xTIC.dtic = (stk1.xmin - stk1.xmax) / xdiv;
        } else {
          xTIC = mx.tics(stk1.xmin, stk1.xmax, xdiv, flags.xtimecode);
        }
        var _xmult = 1;
        if (flags.xmult) {
          _xmult = flags.xmult;
        } else if (!flags.xtimecode) {
          _xmult = mx.mult(stk1.xmin, stk1.xmax);
        }
        if (ydiv < 0) {
          yTIC.dtic1 = stk1.ymin;
          yTIC.dtic = (stk1.ymin - stk1.ymax) / ydiv;
        } else {
          yTIC = mx.tics(stk1.ymin, stk1.ymax, ydiv, flags.ytimecode);
        }
        var _ymult = 1;
        if (flags.ymult) {
          _ymult = flags.ymult;
        } else if (!flags.ytimecode) {
          _ymult = mx.mult(stk1.ymin, stk1.ymax);
        }
        var xticlabels = !flags.noxtlab;
        var yticlabels = !flags.noytlab;
        var ix = Math.max(0, iscl - 4 * Mx.text_w);
        var iy = 0;
        if (flags.ontop) {
          iy = Math.min(Mx.height, Math.floor(iscb + 1.5 * Mx.text_h));
        } else {
          iy = Math.max(Mx.text_h, Math.floor(isct - 0.5 * Mx.text_h));
        }
        var xlabel;
        var ylabel;
        if (iy > 0) {
          var ly = 0;
          if (!flags.noyplab) {
            if (flags.ylabel instanceof Function) {
              ylabel = flags.ylabel(ylab, _ymult);
            } else if (flags.ylabel !== void 0) {
              ylabel = flags.ylabel;
            } else {
              ylabel = m.label(ylab, _ymult);
            }
          }
          if (!flags.noxplab) {
            if (flags.xlabel instanceof Function) {
              xlabel = flags.xlabel(xlab, _xmult);
            } else if (flags.xlabel !== void 0) {
              xlabel = flags.xlabel;
            } else {
              xlabel = m.label(xlab, _xmult);
            }
          }
        }
        if (xlabel && ylabel) {
          mx.text(Mx, ix, iy, ylabel + " vs " + xlabel);
        } else if (xlabel) {
          mx.text(Mx, ix, iy, xlabel);
        } else if (ylabel) {
          mx.text(Mx, ix, iy, ylabel);
        }
        var itext = 5.5 * Mx.text_w;
        var jtext = 0;
        if (flags.ontop) {
          if (flags.inside) {
            jtext = isct + 1 * Mx.text_h;
          } else {
            jtext = isct - 0.2 * Mx.text_h;
          }
        } else {
          if (flags.inside) {
            jtext = iscb - 0.5 * Mx.text_h;
          } else {
            jtext = iscb + 1 * Mx.text_h + 2;
          }
        }
        var fact;
        if (stk1.xmin !== stk1.xmax) {
          fact = width / (stk1.xmax - stk1.xmin);
        } else {
          fact = width / 1;
        }
        var fmul;
        if (_xmult !== 0) {
          fmul = 1 / _xmult;
        } else {
          fmul = 1;
        }
        var xlbl_maxlen = Math.min(12, Math.round(fact * xTIC.dtic) / Mx.text_w);
        var endticx;
        if (stk1.xmax >= stk1.xmin) {
          endticx = function(val) {
            return val <= stk1.xmax;
          };
        } else {
          endticx = function(val) {
            return val >= stk1.xmax;
          };
        }
        var sp = 1;
        var x;
        var xlbl = "";
        if (xticlabels) {
          if (flags.xtimecode) {
            xlbl = m.sec2tod(xTIC.dtic1);
            sp = xlbl.length * Mx.text_w < (iscr - iscl) / 2;
          } else {
            var last_xlbl;
            for (x = xTIC.dtic1; endticx(x); x = x + xTIC.dtic) {
              xlbl = mx.format_f(x * fmul, xlbl_maxlen, xlbl_maxlen / 2);
              if (xlbl === last_xlbl) {
                sp = 0;
                break;
              }
              last_xlbl = xlbl;
            }
          }
        }
        if (xTIC.dtic === 0) {
          xTIC.dtic = stk1.xmax - xTIC.dtic1 + 1;
        }
        var i;
        ix = 0;
        xlbl = "";
        for (x = xTIC.dtic1; endticx(x); x = x + xTIC.dtic) {
          i = iscl + Math.round(fact * (x - stk1.xmin)) + 2;
          if (i < iscl) {
            continue;
          }
          if (flags.grid && flags.grid !== "y") {
            if (!flags.gridStyle) {
              if (mx.LEGACY_RENDER) {
                flags.gridStyle = {
                  mode: "dashed",
                  on: 1,
                  off: 3
                };
              } else {
                flags.gridStyle = {
                  "color": Mx.xwms,
                  mode: "dashed",
                  on: 1,
                  off: 3
                };
              }
            }
            mx.textline(Mx, i, iscb, i, isct, flags.gridStyle);
          } else {
            mx.textline(Mx, i, iscb - 2, i, iscb + 2);
            mx.textline(Mx, i, isct - 2, i, isct + 2);
          }
          if (xticlabels) {
            if (sp) {
              xlbl = null;
              if (flags.xtimecode) {
                if (i > ix) {
                  xlbl = m.sec2tod(x, true);
                  ix = i + Mx.text_w * (xlbl.length + 1);
                }
              } else {
                xlbl = mx.format_f(x * fmul, xlbl_maxlen, xlbl_maxlen / 2);
                xlbl = trimlabel(xlbl, true);
              }
              if (xlbl) {
                var itexti = Math.round(xlbl.length / 2) * Mx.text_w;
                if (flags.inside) {
                  i = Math.max(iscl + itexti, i);
                  i = Math.min(iscr - itexti, i);
                }
                if (i - itexti >= 0) {
                  mx.text(Mx, i - itexti, jtext, xlbl);
                }
              }
            } else if (x === xTIC.dtic1) {
              if (flags.xtimecode) {
                xlbl = m.sec2tod(x, true);
                if (flags.inside) {
                  i = Math.floor(Math.max(iscl + itext, i));
                }
                mx.text(Mx, i - itext, jtext, xlbl + " +\u0394 " + m.sec2tod(xTIC.dtic));
              } else {
                xlbl = (xTIC.dtic1 * fmul).toString();
                if (flags.inside) {
                  i = Math.floor(Math.max(iscl + itext, i));
                }
                mx.text(Mx, i - itext, jtext, xlbl + " +\u0394 " + xTIC.dtic * fmul);
              }
            }
          }
        }
        if (flags.yonright) {
          if (flags.inside) {
            itext = Math.min(iscr - 6 * Mx.text_w, Mx.width - 5 * Mx.text_w);
          } else {
            itext = Math.min(iscr + Mx.text_w, Mx.width - 5 * Mx.text_w);
          }
        } else {
          if (flags.inside) {
            itext = Math.max(0, iscl + Mx.text_w);
          } else {
            itext = Math.max(0, Math.floor(iscl - (Mx.l - 0.5) * Mx.text_w));
          }
        }
        jtext = 0.4 * Mx.text_h;
        if (stk1.ymin !== stk1.ymax) {
          fact = -height / (stk1.ymax - stk1.ymin);
        } else {
          fact = -height / 1;
        }
        if (_ymult !== 0) {
          fmul = 1 / _ymult;
        } else {
          fmul = 1;
        }
        var ytic, ytic1, endticy;
        if (yTIC.dtic === 0) {
          ytic = stk1.ymax - ytic1 + 1;
        }
        if (stk1.ymax >= stk1.ymin) {
          endticy = function(val) {
            return val <= stk1.ymax;
          };
        } else {
          endticy = function(val) {
            return val >= stk1.ymax;
          };
        }
        var ylbl;
        for (var y = yTIC.dtic1; endticy(y); y = y + yTIC.dtic) {
          i = iscb + Math.round(fact * (y - stk1.ymin)) - 2;
          if (i > iscb) {
            continue;
          }
          if (flags.grid && flags.grid !== "x") {
            if (!flags.gridStyle) {
              flags.gridStyle = {
                mode: "dashed",
                on: 1,
                off: 3
              };
            }
            mx.textline(Mx, iscl, i, iscr, i, flags.gridStyle);
          } else {
            mx.textline(Mx, iscl - 2, i, iscl + 2, i);
            mx.textline(Mx, iscr - 2, i, iscr + 2, i);
          }
          if (yticlabels) {
            if (flags.inside && (i < isct + Mx.text_h || i > iscb - Mx.text_h * 2)) {
            } else if (flags.ytimecode) {
              ylbl = m.sec2tod(y);
              var k = i + jtext - Mx.text_h;
              var sep = ylbl.indexOf("::");
              if (sep !== -1) {
                if (k > isct && k < iscb) {
                  mx.text(Mx, itext, k, ylbl.substring(0, sep));
                }
                sep += 1;
              }
              mx.text(Mx, itext, Math.min(iscb, i + jtext), ylbl.substring(sep + 1, sep + 6));
              k = i + jtext + Mx.text_h;
              if (k > isct && k < iscb) {
                if (ylbl.substring(sep + 7, sep + 9) !== "00") {
                  ylbl = ylbl + ".00";
                  mx.text(Mx, itext, k, ylbl.substring(sep + 7, sep + 12));
                }
              }
            } else {
              ylbl = mx.format_f(y * fmul, 12, 6);
              ylbl = trimlabel(ylbl, flags.inside);
              mx.text(Mx, itext, Math.min(iscb, i + jtext), ylbl);
            }
          }
        }
      };
      mx.inrect = function(x, y, rect_x, rect_y, rect_width, rect_height) {
        return x >= rect_x && x <= rect_x + rect_width && y >= rect_y && y <= rect_y + rect_height;
      };
      var MENU_CONSTANTS = {
        GBorder: 3,
        sidelab: 0,
        toplab: 1,
        n_show: 0
      };
      function _menu_redraw(Mx, menu) {
        if (menu.animationFrameHandle) {
          return;
        }
        var plot_height = Mx.canvas.height;
        var buffer_sz = 35;
        var avail_space = plot_height - 2 * buffer_sz;
        var menu_item_height = Mx.text_h * 1.5;
        var n_items = Math.floor(avail_space / menu_item_height);
        if (n_items >= menu.items.length) {
          MENU_CONSTANTS.n_show = menu.items.length;
        } else {
          MENU_CONSTANTS.n_show = n_items;
        }
        menu.animationFrameHandle = requestAnimFrame(mx.withWidgetLayer(Mx, function() {
          mx.erase_window(Mx);
          menu.animationFrameHandle = void 0;
          var yb = Mx.text_h * 1.5;
          menu.x = Math.max(menu.x, 0);
          menu.y = Math.max(menu.y, 0);
          menu.x = Math.min(menu.x, Mx.width - menu.w);
          menu.y = Math.min(menu.y, Mx.height - menu.h);
          var xcc = menu.x + MENU_CONSTANTS.GBorder + Math.max(0, MENU_CONSTANTS.sidelab);
          var ycc = menu.y + MENU_CONSTANTS.GBorder + MENU_CONSTANTS.toplab * (yb + MENU_CONSTANTS.GBorder);
          var xss = menu.w - 2 * MENU_CONSTANTS.GBorder - Math.abs(MENU_CONSTANTS.sidelab);
          var yss = menu.h - 2 * MENU_CONSTANTS.GBorder - MENU_CONSTANTS.toplab * (yb + MENU_CONSTANTS.GBorder);
          mx.widgetbox(Mx, menu.x, menu.y, menu.w, menu.h, xcc, ycc, xss, yss, menu.title);
          var ctx = Mx.wid_canvas.getContext("2d");
          ctx.lineWidth = 1;
          ctx.strokeStyle = Mx.xwbs;
          ctx.beginPath();
          ctx.moveTo(xcc, ycc - 4 + 0.5);
          ctx.lineTo(xcc + xss - 1, ycc - 4 + 0.5);
          ctx.stroke();
          ctx.strokeStyle = Mx.xwts;
          ctx.beginPath();
          ctx.moveTo(xcc, ycc - 3 + 0.5);
          ctx.lineTo(xcc + xss - 1, ycc - 3 + 0.5);
          ctx.stroke();
          var i_begin = menu.queue[0];
          var i_end = menu.queue[MENU_CONSTANTS.n_show - 1];
          if (i_end === 0) {
            for (var q = 0; q < MENU_CONSTANTS.n_show; q++) {
              menu.queue[q] = q;
            }
            i_begin = menu.queue[0];
            i_end = menu.queue[MENU_CONSTANTS.n_show - 1];
          }
          var menu_counter = 0;
          for (var i = i_begin; i <= i_end; i++) {
            var item = menu.items[i];
            var y = ycc + yb * menu_counter;
            menu_counter = menu_counter + 1;
            if (item.style === "separator") {
              ctx.fillStyle = Mx.xwbs;
              ctx.fillRect(xcc, y, xss, yb);
              ctx.beginPath();
              ctx.moveTo(xcc, y + 0.5);
              ctx.lineTo(xcc + xss, y + 0.5);
              ctx.stroke();
              ctx.textBaseline = "middle";
              ctx.textAlign = "left";
              ctx.fillStyle = Mx.xwfg;
              ctx.fillText(" " + item.text + " ", xcc + Mx.text_w * 2, y + yb / 2);
            } else {
              if (mx.LEGACY_RENDER) {
                ctx.fillStyle = Mx.xwlo;
                ctx.fillRect(xcc, y, xss, yb);
                ctx.beginPath();
                ctx.moveTo(xcc, y + 0.5);
                ctx.lineTo(xcc + xss, y + 0.5);
                ctx.stroke();
                if (item.selected) {
                  mx.shadowbox(Mx, xcc - 1, y, xss + 2, yb, 1, 2, "", 0.75);
                }
              } else {
                ctx.save();
                ctx.globalAlpha = 0.75;
                if (item.selected) {
                  ctx.fillStyle = Mx.xwts;
                } else {
                  ctx.fillStyle = Mx.xwlo;
                }
                ctx.fillRect(xcc, y, xss, yb);
                ctx.restore();
                ctx.strokeStyle = Mx.bg;
                ctx.beginPath();
                ctx.moveTo(xcc, y + 0.5);
                ctx.lineTo(xcc + xss, y + 0.5);
                ctx.stroke();
              }
              ctx.textBaseline = "middle";
              ctx.textAlign = "left";
              ctx.fillStyle = Mx.xwfg;
              if (item.style === "checkbox") {
                ctx.fillText(" " + item.text + " ", xcc + Mx.text_w * 2, y + yb / 2);
                ctx.strokeStyle = Mx.xwfg;
                ctx.strokeRect(xcc + 1 + Mx.text_w, y + (yb - Mx.text_w) / 2, Mx.text_w, Mx.text_w);
                if (item.checked) {
                  ctx.beginPath();
                  ctx.moveTo(xcc + 1 + Mx.text_w, y + (yb - Mx.text_w) / 2);
                  ctx.lineTo(xcc + 1 + Mx.text_w + Mx.text_w, y + (yb - Mx.text_w) / 2 + Mx.text_w);
                  ctx.stroke();
                  ctx.beginPath();
                  ctx.moveTo(xcc + 1 + Mx.text_w + Mx.text_w, y + (yb - Mx.text_w) / 2);
                  ctx.lineTo(xcc + 1 + Mx.text_w, y + (yb - Mx.text_w) / 2 + Mx.text_w);
                  ctx.stroke();
                }
              } else {
                ctx.fillText(" " + item.text + " ", xcc, y + yb / 2);
                if (item.checked) {
                  ctx.beginPath();
                  ctx.moveTo(xcc + 1, y + Mx.text_h / 4);
                  ctx.lineTo(xcc + 1 + Mx.text_w - 2, y + Mx.text_h / 4 + Mx.text_h / 2);
                  ctx.lineTo(xcc + 1, y + Mx.text_h / 4 + Mx.text_h);
                  ctx.lineTo(xcc + 1, y + Mx.text_h / 4);
                  ctx.fill();
                }
              }
            }
          }
        }));
      }
      function _menu_takeaction(Mx, menu) {
        mx.onWidgetLayer(Mx, function() {
          mx.erase_window(Mx);
        });
        Mx.menu = void 0;
        Mx.widget = null;
        for (var i = 0; i < menu.items.length; i++) {
          var item = menu.items[i];
          if (item.selected) {
            if (item.handler) {
              item.handler();
            } else if (item.menu) {
              var newmenu = item.menu;
              if (typeof item.menu === "function") {
                newmenu = item.menu();
              }
              newmenu.finalize = menu.finalize;
              mx.menu(Mx, newmenu);
            }
            break;
          }
        }
        if (!Mx.menu && menu.finalize) {
          menu.finalize();
        }
      }
      function _menu_dismiss(Mx, menu) {
        mx.onWidgetLayer(Mx, function() {
          mx.erase_window(Mx);
        });
        if (Mx.useDomMenu) {
          Mx.menu.remove();
        }
        Mx.menu = void 0;
        Mx.widget = null;
        if (!Mx.menu && menu.finalize) {
          menu.finalize();
        }
      }
      function _menu_callback(Mx, menu, event2) {
        var i_begin = menu.queue[0];
        var i_end = menu.queue[MENU_CONSTANTS.n_show - 1];
        if (event2 === void 0) {
          _menu_redraw(Mx, menu);
        } else if (event2.type === "mousemove") {
          if (menu.drag_x !== void 0 && menu.drag_y !== void 0 && Math.abs(Mx.xpos - menu.drag_x) > 2 && Math.abs(Mx.ypos - menu.drag_y) > 2) {
            menu.x += Mx.xpos - menu.drag_x;
            menu.y += Mx.ypos - menu.drag_y;
            menu.drag_x = Mx.xpos;
            menu.drag_y = Mx.ypos;
          }
          var xcc = menu.x + MENU_CONSTANTS.GBorder + Math.max(0, MENU_CONSTANTS.sidelab);
          var xss = menu.w - 2 * MENU_CONSTANTS.GBorder - Math.abs(MENU_CONSTANTS.sidelab);
          var yb = Mx.text_h * 1.5;
          var ycc = menu.y + MENU_CONSTANTS.GBorder + MENU_CONSTANTS.toplab * (yb + MENU_CONSTANTS.GBorder);
          for (var i = i_begin; i <= i_end; i++) {
            var y = ycc + yb * i;
            var item = menu.items[i];
            item.selected = false;
            if (mx.inrect(Mx.xpos, Mx.ypos, xcc, y, xss, yb)) {
              item.selected = true;
            }
          }
          _menu_redraw(Mx, menu);
        } else if (event2.type === "mouseup") {
          if (event2.which === 1) {
            if (menu.drag_x !== void 0 && menu.drag_y !== void 0) {
              menu.drag_x = void 0;
              menu.drag_y = void 0;
            } else {
              _menu_takeaction(Mx, menu);
            }
          } else if (event2.which === 3) {
            _menu_dismiss(Mx, menu);
          }
        } else if (event2.type === "mousedown") {
          event2.preventDefault();
          if (event2.which === 1) {
            if (Mx.xpos > menu.x && Mx.xpos < menu.x + menu.w && Mx.ypos > menu.y && Mx.ypos < menu.y + Mx.text_h * 1.5) {
              menu.drag_x = Mx.xpos;
              menu.drag_y = Mx.ypos;
            }
          } else if (event2.which === 2) {
            _menu_takeaction(Mx, menu);
          }
        } else if (event2.type === "keydown") {
          if (Mx.menu) {
            var menu = Mx.menu;
            event2.preventDefault();
            var keyCode = common.getKeyCode(event2);
            if (keyCode === 13) {
              _menu_takeaction(Mx, menu);
            } else if (keyCode === 38) {
              for (var i = i_begin; i < i_end; i++) {
                var item = menu.items[i];
                if (item.selected) {
                  item.selected = false;
                  if (menu.items[i - 1] !== void 0) {
                    menu.items[i - 1].selected = true;
                  }
                  break;
                } else if (i === i_begin && i_begin !== 0) {
                  menu.queue.pop();
                  menu.queue.unshift(i_begin - 1);
                  _menu_redraw(Mx, menu);
                  menu.items[i_end - 1].selected = true;
                } else if (i_begin === 0 && menu.items[i_begin].selected === true) {
                  _menu_redraw(Mx, menu);
                  menu.items[0].selected = true;
                }
              }
              _menu_redraw(Mx, menu);
            } else if (keyCode === 40) {
              for (var i = i_begin; i < i_end; i++) {
                var item = menu.items[i];
                if (item.selected) {
                  item.selected = false;
                  if (menu.items[i + 1] !== void 0) {
                    menu.items[i + 1].selected = true;
                  }
                  break;
                } else if (i === i_end - 1) {
                  var next_item = i_end + 1;
                  if (i_end + 1 === menu.items.length) {
                    next_item = 0;
                  }
                  menu.queue.shift();
                  menu.queue.push(next_item);
                  menu.items[i_end].selected = false;
                  menu.items[next_item].selected = true;
                  _menu_redraw(Mx, menu);
                }
              }
              _menu_redraw(Mx, menu);
            } else if (keyCode >= 48 && keyCode <= 57 || keyCode >= 65 && keyCode <= 90) {
              var inp = String.fromCharCode(keyCode).toUpperCase();
              if (menu.keypresses === void 0) {
                menu.keypresses = inp;
              } else {
                menu.keypresses = menu.keypresses + inp;
              }
              var matches = 0;
              for (var i = 0; i < menu.items.length; i++) {
                var item = menu.items[i];
                item.selected = false;
                if (!item.text) {
                  continue;
                }
                if (item.text.toUpperCase().indexOf(menu.keypresses) === 0) {
                  if (matches === 0) {
                    item.selected = true;
                  }
                  matches++;
                }
              }
              if (matches === 0) {
                menu.keypresses = void 0;
                _menu_redraw(Mx, menu);
              } else if (matches === 1) {
                _menu_takeaction(Mx, menu);
              } else {
                _menu_redraw(Mx, menu);
              }
            }
          }
        }
      }
      mx.menu = function(Mx, menu) {
        if (Mx.useDomMenu) {
          new mx.DomMenu(Mx, menu);
          return;
        }
        var yb = Mx.text_h * 1.5;
        var plot_height = Mx.canvas.height;
        var buffer_sz = 35;
        var avail_space = plot_height - 2 * buffer_sz;
        var menu_item_height = Mx.text_h * 1.5;
        var n_items = Math.floor(avail_space / menu_item_height);
        if (n_items >= menu.items.length) {
          MENU_CONSTANTS.n_show = menu.items.length;
        } else {
          MENU_CONSTANTS.n_show = n_items;
        }
        if (menu) {
          if (!Mx.widget) {
            menu.x = Mx.xpos;
            menu.y = Mx.ypos;
            menu.val = 0;
            menu.h = MENU_CONSTANTS.GBorder * 2 + yb * MENU_CONSTANTS.n_show + MENU_CONSTANTS.toplab * (yb + MENU_CONSTANTS.GBorder) - 1;
            menu.y = menu.y - ((MENU_CONSTANTS.toplab + Math.max(1, menu.val) - 0.5) * yb + (1 + MENU_CONSTANTS.toplab) * MENU_CONSTANTS.GBorder) + 1;
            var xb = menu.title.length;
            var yadj = 0;
            for (var i = 0; i < menu.items.length; i++) {
              var item = menu.items[i];
              xb = Math.max(xb, item.text.length);
              if (item.style === "checkbox") {
                xb += 2;
              }
              if (item.style === "separator") {
                xb += 2;
              }
              if (item.checked && item.style !== "checkbox") {
                yadj = yb * i;
              }
            }
            menu.queue = [];
            for (var q = 0; q < MENU_CONSTANTS.n_show; q++) {
              menu.queue.push(q);
            }
            menu.y = menu.y - yadj;
            xb += 2;
            xb = xb * Mx.text_w;
            menu.w = MENU_CONSTANTS.GBorder * 2 + Math.abs(MENU_CONSTANTS.sidelab) + xb - 1;
            menu.x = menu.x - menu.w / 2;
            Mx.menu = menu;
            Mx.widget = {
              type: "MENU",
              callback: function(event2) {
                _menu_callback(Mx, menu, event2);
              }
            };
          }
          _menu_redraw(Mx, menu);
        }
      };
      mx.widgetbox = function(Mx, x, y, w, h, inx, iny, inw, inh, name) {
        var GBorder = 3;
        mx.shadowbox(Mx, x, y, w, h, 1, 2, "", 0.75);
        if (name) {
          var length = name.length;
          length = Math.min(length, w / Mx.text_w);
          length = Math.max(length, 1);
          var xt = x + (w - length * Mx.text_w) / 2;
          y += GBorder;
          var yt = y + (iny - y + 0.7 * Mx.text_h) / 2;
          mx.text(Mx, xt, yt, name, Mx.xwfg);
        }
        if (inw > 0 && inh > 0) {
          var ctx = Mx.active_canvas.getContext("2d");
          if (mx.LEGACY_RENDER) {
            ctx.fillStyle = Mx.bg;
            ctx.fillRect(inx, iny, inw, inh);
          } else {
            ctx.save();
            ctx.globalAlpha = 0.1;
            ctx.fillStyle = Mx.bg;
            ctx.fillRect(inx, iny, inw, inh);
            ctx.restore();
          }
        }
      };
      mx.text = function(Mx, x, y, lbl, color) {
        var ctx = Mx.active_canvas.getContext("2d");
        x = Math.max(0, x);
        y = Math.max(0, y);
        if (x < 0 || y < 0) {
          throw "On No!";
        }
        ctx.textBaseline = "bottom";
        ctx.textAlign = "left";
        ctx.font = Mx.font.font;
        if (color === void 0) {
          ctx.fillStyle = Mx.fg;
        } else {
          ctx.fillStyle = color;
        }
        ctx.fillText(lbl, x, y);
      };
      function clipt(denom, num, o) {
        var accept = true;
        var t;
        t = num / denom;
        if (denom > 0) {
          if (t > o.tL) {
            accept = false;
          } else if (t > o.tE) {
            o.tE = t;
          }
        } else if (denom < 0) {
          if (t < o.tE) {
            accept = false;
          } else if (t < o.tL) {
            o.tL = t;
          }
        } else {
          if (num > 0) {
            accept = false;
          }
        }
        return accept;
      }
      function draw_line(ctx, x1, y1, x2, y2, style, color, width) {
        if (x1 < 0) {
          x1 = 0;
        }
        if (y1 < 0) {
          y1 = 0;
        }
        if (x2 < 0) {
          x2 = 0;
        }
        if (y2 < 0) {
          y2 = 0;
        }
        if (width) {
          ctx.lineWidth = width;
        }
        if (color) {
          ctx.strokeStyle = color;
        }
        if (ctx.lineWidth % 2 === 1) {
          if (x1 === x2) {
            x1 = Math.floor(x1) + 0.5;
            x2 = x1;
          }
          if (y1 === y2) {
            y1 = Math.floor(y1) + 0.5;
            y2 = y1;
          }
        }
        if (!style || !style.mode) {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.beginPath();
        } else if (style.mode === "dashed") {
          var dash_supported = common.dashOn(ctx, style.on, style.off);
          if (dash_supported) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            common.dashOff(ctx);
            ctx.beginPath();
          } else {
            ctx.beginPath();
            if (y1 === y2) {
              var x = Math.min(x1, x2);
              x2 = Math.max(x1, x2);
              while (x < x2) {
                ctx.moveTo(x, y1);
                ctx.lineTo(x + style.on, y1);
                ctx.stroke();
                x += style.on + style.off;
              }
            } else if (x1 === x2) {
              var y = Math.min(y1, y2);
              y2 = Math.max(y1, y2);
              while (y < y2) {
                ctx.moveTo(x1, y);
                ctx.lineTo(x1, y + style.on);
                ctx.stroke();
                y += style.on + style.off;
              }
            } else {
              throw "Only horizontal or vertical dashed lines are supported";
            }
            ctx.beginPath();
          }
        } else if (style.mode === "xor") {
          if (typeof Uint8ClampedArray === "undefined") {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.beginPath();
          } else {
            var w = 0;
            var h = 0;
            if (y1 === y2) {
              w = Math.abs(x2 - x1);
              h = width;
              x1 = Math.min(x1, x2);
            } else if (x1 === x2) {
              w = width;
              h = Math.abs(y2 - y1);
              y1 = Math.min(y1, y2);
            } else {
              throw "Only horizontal and vertical lines can be drawn with XOR";
            }
            if (w === 0 || h === 0) {
              return;
            }
            x1 = Math.floor(x1);
            y1 = Math.floor(y1);
            var imgd = ctx.getImageData(x1, y1, w, h);
            var pix = imgd.data;
            for (var i = 0, n = pix.length; i < n; i += 4) {
              pix[i] = 255 - pix[i];
              pix[i + 1] = 255 - pix[i + 1];
              pix[i + 2] = 255 - pix[i + 2];
              pix[i + 3] = 255;
            }
            ctx.putImageData(imgd, x1, y1);
            ctx.clearRect(0, 0, 1, 1);
          }
        }
      }
      function draw_poly(ctx, pix, color, width) {
        start_poly(ctx, pix, width);
        if (color) {
          ctx.strokeStyle = color;
        }
        ctx.stroke();
        ctx.closePath();
      }
      function fill_poly(ctx, pix, lineColor, fillColor, width) {
        start_poly(ctx, pix, width);
        if (lineColor) {
          ctx.strokeStyle = lineColor;
        }
        if (fillColor) {
          ctx.fillStyle = fillColor;
        }
        ctx.fill();
        ctx.closePath();
      }
      function start_poly(ctx, pix, width) {
        if (pix.length < 1) {
          return;
        }
        var x = pix[0].x;
        var y = pix[0].y;
        if (width) {
          ctx.lineWidth = width;
        } else {
          ctx.lineWidth = 1;
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (var i = 0; i < pix.length; i++) {
          x = pix[i].x;
          y = pix[i].y;
          ctx.lineTo(x, y);
        }
      }
      function draw_rectangle(ctx, x, y, width, height, color, lineWidth) {
        if (lineWidth) {
          ctx.lineWidth = lineWidth;
        }
        if (color) {
          ctx.strokeStyle = color;
        }
        ctx.strokeRect(x, y, width, height);
      }
      function fill_rectangle(ctx, x, y, width, height, fillColor, strokeColor, lineWidth) {
        if (lineWidth) {
          ctx.lineWidth = lineWidth;
        }
        if (strokeColor) {
          ctx.strokeStyle = strokeColor;
        }
        if (fillColor) {
          ctx.fillStyle = fillColor;
        }
        ctx.fillRect(x, y, width, height);
      }
      function pc2px(perc) {
        return Math.floor(Math.round(255 * (perc / 100)));
      }
      function to_rgb(red, green, blue) {
        return "rgb(" + Math.round(red) + ", " + Math.round(green) + ", " + Math.round(blue) + ")";
      }
      mx.getcolor = function(Mx, map2, z) {
        var iz = 0;
        for (; iz < 6 && map2[iz + 1].pos === 0; iz++) {
        }
        while (z > map2[iz].pos && iz < 6) {
          iz++;
        }
        if (iz === 0 || z >= map2[iz].pos) {
          return to_rgb(
            pc2px(map2[iz].red),
            pc2px(map2[iz].green),
            pc2px(map2[iz].blue)
          );
        } else {
          var pf = (z - map2[iz - 1].pos) / (map2[iz].pos - map2[iz - 1].pos);
          var zf = pc2px(pf * 100);
          var zf1 = 255 - zf;
          return to_rgb(
            zf * (map2[iz].red / 100) + zf1 * (map2[iz - 1].red / 100),
            zf * (map2[iz].green / 100) + zf1 * (map2[iz - 1].green / 100),
            zf * (map2[iz].blue / 100) + zf1 * (map2[iz - 1].blue / 100)
          );
        }
      };
      function trimlabel(lbl, inside) {
        var k;
        var j;
        if (lbl.substring(5, 8) === ".000000") {
          k = 4;
        } else {
          k = lbl.length - 1;
          while (lbl[k] === "0") {
            k = k - 1;
          }
        }
        j = 0;
        while (lbl[j] === " " && (k - j + 1 > 5 || inside)) {
          j = j + 1;
        }
        var res = lbl.substring(j, k + 1);
        if (res.indexOf(".") === -1) {
          res += ".";
        }
        return res;
      }
      mx.redraw_warpbox = function(Mx) {
        if (Mx.warpbox) {
          if (Mx._animationFrameHandle) {
            cancelAnimFrame(Mx._animationFrameHandle);
          }
          Mx._animationFrameHandle = requestAnimFrame(function() {
            display_warpbox(Mx);
          });
        }
      };
      function display_warpbox(Mx) {
        Mx._animationFrameHandle = void 0;
        var warpbox = Mx.warpbox;
        var ctx = Mx.active_canvas.getContext("2d");
        if (!warpbox) {
          return;
        }
        if (Mx.xpos >= warpbox.xmin && Mx.xpos <= warpbox.xmax && (Mx.ypos >= warpbox.ymin && Mx.ypos <= warpbox.ymax)) {
          if (mx.LEGACY_BEHAVIOR) {
            warpbox.xl = Mx.xpos;
            warpbox.yl = Mx.ypos;
          } else {
            warpbox.xl = Math.min(Mx.r, Math.max(Mx.xpos, Mx.l));
            warpbox.yl = Math.min(Mx.b, Math.max(Mx.ypos, Mx.t));
          }
          var x = Math.min(warpbox.xo, warpbox.xl);
          var y = Math.min(warpbox.yo, warpbox.yl);
          var w = Math.abs(warpbox.xl - warpbox.xo);
          var h = Math.abs(warpbox.yl - warpbox.yo);
          if (w === 0 || h === 0) {
            return;
          }
          if (warpbox.mode === "vertical") {
            x = Mx.l;
            w = Mx.r - Mx.l;
          } else if (warpbox.mode === "horizontal") {
            y = Mx.t;
            h = Mx.b - Mx.t;
          }
          mx.onWidgetLayer(Mx, function() {
            mx.erase_window(Mx);
            mx.draw_box(Mx, "xor", x, y, w, h, warpbox.style.opacity, warpbox.style.fill_color);
          });
        }
      }
      function log10(val) {
        return Math.log(val) / Math.log(10);
      }
      mx.format_g = function(num, w, d, leading_nonzero) {
        var w = Math.min(w, d + 7);
        var f = Math.abs(num).toString();
        var decloc = f.indexOf(".");
        if (decloc === -1) {
          f = f + ".";
          decloc = f.length;
        }
        var exp = 0;
        var eloc = f.indexOf("e");
        if (eloc !== -1) {
          exp = parseInt(f.slice(eloc + 1, f.length), 10);
          f = f.slice(0, eloc);
        }
        var dz = Math.min(d - (f.length - decloc) + 1, d);
        for (var i = 0; i < dz; i++) {
          f = f + "0";
        }
        if (num !== 0) {
          if (Math.abs(num) < 1) {
            if (f.slice(0, 2) === "0.") {
              for (var i = 2; i < f.length; i++) {
                if (f[i] === "0") {
                  exp -= 1;
                } else {
                  f = "0." + f.slice(i, i + d);
                  break;
                }
              }
            } else {
              f = f.slice(0, d + 2);
            }
          } else if (decloc > d) {
            var exp = Math.max(0, decloc - 1);
            f = f[0] + "." + f.slice(1, d + 1);
          } else {
            f = f.slice(0, d + 2);
          }
        }
        if (exp === 0) {
          f = f + "    ";
        } else {
          var e = mx.pad(Math.abs(exp).toString(), 2, "0");
          if (exp < 0) {
            f = f + "E-" + e;
          } else {
            f = f + "E+" + e;
          }
        }
        if (num < 0) {
          f = "-" + f;
        } else {
          f = " " + f;
        }
        return f;
      };
      mx.format_f = function(num, s, d) {
        d = Math.max(Math.min(d, 20), 0);
        var f = num.toFixed(d).toString();
        f = mx.pad(f, s + d, " ");
        return f;
      };
      mx.pad = function(s, size2, c) {
        while (s.length < size2) {
          s = c + s;
        }
        return s;
      };
      mx.legacy_shadowbox = function(Mx, x, y, w, h, shape, func, label) {
        var length = label.length;
        var xt = 0;
        var yt = 0;
        var bw = 0;
        var pix = [];
        for (var cnt = 0; cnt < 11; cnt++) {
          pix[cnt] = {
            x: 0,
            y: 0
          };
        }
        var fill = !(func === 1 || func === -1);
        var j = shape === mx.L_ArrowLeft || shape === mx.L_ArrowUp ? 1 : 2;
        if (func !== 0 && mx.GBorder > 0) {
          bw = m.trunc(Math.min(w, h) / 3);
          bw = Math.max(1, Math.min(bw, mx.GBorder));
        }
        if (bw > 0) {
          pix[0].x = pix[1].x = x;
          pix[8].x = pix[9].x = x + w;
          pix[1].y = pix[8].y = y;
          pix[0].y = pix[9].y = y + h;
          switch (shape) {
            case mx.L_ArrowLeft:
              pix[0].y = pix[1].y = y + m.trunc(h / 2);
              x += 2;
              --w;
              break;
            case mx.L_ArrowRight:
              pix[8].y = pix[9].y = y + m.trunc(h / 2);
              --x;
              --w;
              break;
            case mx.L_ArrowUp:
              pix[1].x = pix[8].x = x + m.trunc(w / 2);
              y += 2;
              --h;
              break;
            case mx.L_ArrowDown:
              pix[0].x = pix[9].x = x + m.trunc(w / 2);
              --y;
              --h;
              break;
          }
          pix[2] = pix[8];
          pix[10] = pix[0];
          x += bw;
          y += bw;
          w -= 2 * bw;
          h -= 2 * bw;
        }
        pix[4].x = pix[5].x = x;
        pix[3].x = pix[6].x = x + w;
        pix[3].y = pix[4].y = y;
        pix[5].y = pix[6].y = y + h;
        switch (shape) {
          case mx.L_ArrowLeft:
            pix[4].y = pix[5].y = y + m.trunc(h / 2);
            break;
          case mx.L_ArrowRight:
            pix[3].y = pix[6].y = y + m.trunc(h / 2);
            break;
          case mx.L_ArrowUp:
            pix[3].x = pix[4].x = x + m.trunc(w / 2);
            break;
          case mx.L_ArrowDown:
            pix[5].x = pix[6].x = x + m.trunc(w / 2);
            break;
        }
        pix[7] = pix[3];
        var ctx = Mx.active_canvas.getContext("2d");
        if (bw > 0) {
          ctx.fillStyle = func > 0 ? Mx.xwts : Mx.xwbs;
          fill_poly(ctx, pix.slice(0, 7));
          ctx.fillStyle = func < 0 ? Mx.xwts : Mx.xwbs;
          fill_poly(ctx, pix.slice(5, 11));
        }
        if (fill) {
          ctx.fillStyle = Mx.xwbg;
          fill_poly(ctx, pix.slice(3, 8));
        }
        ctx.fillStyle = Mx.xwfg;
        ctx.textBaseline = "alphabetic";
        if (fill && length > 0) {
          length = Math.min(length, m.trunc(w / Mx.text_w));
          length = Math.max(length, 1);
          xt = x + m.trunc((w - length * Mx.text_w) / 2);
          yt = y + m.trunc((h + 0.7 * Mx.text_h) / 2);
          ctx.fillText(label, xt, yt);
        }
      };
      mx.sigplot_shadowbox = function(Mx, x, y, w, h, shape, func, label, alpha) {
        var ctx = Mx.active_canvas.getContext("2d");
        var length = label.length;
        var color = func < 0 ? Mx.xwts : Mx.xwbs;
        alpha = alpha || 1;
        var pix = [];
        for (var cnt = 0; cnt < 11; cnt++) {
          pix[cnt] = {
            x: 0,
            y: 0
          };
        }
        switch (shape) {
          case mx.L_ArrowLeft:
          case mx.L_ArrowRight:
          case mx.L_ArrowUp:
          case mx.L_ArrowDown:
            var pix = mx.chevron(shape, x, y, w, h);
            ctx.fillStyle = func > 0 ? Mx.xwts : Mx.xwbs;
            fill_poly(ctx, pix.slice(0, 6));
            break;
          default:
            mx.draw_round_box(Mx, color, x, y, w, h, alpha, Mx.xwbg, 5, Mx.xwbs);
            break;
        }
        ctx.fillStyle = Mx.xwfg;
        ctx.textBaseline = "alphabetic";
        var fill = !(func === 1 || func === -1);
        if (fill && length > 0) {
          length = Math.min(length, m.trunc(w / Mx.text_w));
          length = Math.max(length, 1);
          var xt = x + m.trunc((w - length * Mx.text_w) / 2);
          var yt = y + m.trunc((h + 0.7 * Mx.text_h) / 2);
          ctx.fillText(label, xt, yt);
        }
      };
      if (mx.LEGACY_RENDER) {
        mx.shadowbox = mx.legacy_shadowbox;
      } else {
        mx.shadowbox = mx.sigplot_shadowbox;
      }
      mx.chevron = function(shape, x, y, w, h, e) {
        var q = Math.min(w, h);
        if (!e) {
          e = q * 0.25;
        }
        var pix = [];
        for (var cnt = 0; cnt < 6; cnt++) {
          pix[cnt] = {
            x: 0,
            y: 0
          };
        }
        var x_offset = m.trunc((w - q) / 2 + q / 4 - e / (2 * 1.414));
        var y_offset = m.trunc((h - q) / 2 + q / 4 - e / (2 * 1.414));
        switch (shape) {
          case mx.L_ArrowLeft:
            pix[0].x = x + x_offset;
            pix[0].y = y + m.trunc(q / 2);
            pix[1].x = x + x_offset + m.trunc(q / 2);
            pix[1].y = y;
            pix[2].x = x + x_offset + m.trunc(q / 2 + e / 1.414);
            pix[2].y = y + m.trunc(e / 1.414);
            pix[3].x = x + x_offset + m.trunc(2 * e / 1.414);
            pix[3].y = y + m.trunc(q / 2);
            pix[4].x = x + x_offset + m.trunc(q / 2 + e / 1.414);
            pix[4].y = y + h - m.trunc(e / 1.414);
            pix[5].x = x + x_offset + m.trunc(q / 2);
            pix[5].y = y + q;
            break;
          case mx.L_ArrowRight:
            pix[0].x = x + w - x_offset;
            pix[0].y = y + m.trunc(q / 2);
            pix[1].x = x + w - x_offset - m.trunc(q / 2);
            pix[1].y = y;
            pix[2].x = x + w - x_offset - m.trunc(q / 2 + e / 1.414);
            pix[2].y = y + m.trunc(e / 1.414);
            pix[3].x = x + w - x_offset - m.trunc(2 * e / 1.414);
            pix[3].y = y + m.trunc(q / 2);
            pix[4].x = x + w - x_offset - m.trunc(q / 2 + e / 1.414);
            pix[4].y = y + h - m.trunc(e / 1.414);
            pix[5].x = x + w - x_offset - m.trunc(q / 2);
            pix[5].y = y + q;
            break;
          case mx.L_ArrowUp:
            pix[0].x = x + m.trunc(q / 2);
            pix[0].y = y + y_offset;
            pix[1].x = x;
            pix[1].y = y + y_offset + m.trunc(q / 2);
            pix[2].x = x + m.trunc(e / 1.414);
            pix[2].y = y + y_offset + m.trunc(q / 2 + e / 1.414);
            pix[3].x = x + m.trunc(q / 2);
            pix[3].y = y + y_offset + m.trunc(2 * e / 1.414);
            pix[4].x = x + w - m.trunc(e / 1.414);
            pix[4].y = y + y_offset + m.trunc(q / 2 + e / 1.414);
            pix[5].x = x + q;
            pix[5].y = y + y_offset + m.trunc(q / 2);
            break;
          case mx.L_ArrowDown:
            pix[0].x = x + m.trunc(q / 2);
            pix[0].y = y + h - y_offset;
            pix[1].x = x;
            pix[1].y = y + h - y_offset - m.trunc(q / 2);
            pix[2].x = x + m.trunc(e / 1.414);
            pix[2].y = y + h - y_offset - m.trunc(q / 2 + e / 1.414);
            pix[3].x = x + m.trunc(q / 2);
            pix[3].y = y + h - y_offset - m.trunc(2 * e / 1.414);
            pix[4].x = x + w - m.trunc(e / 1.414);
            pix[4].y = y + h - y_offset - m.trunc(q / 2 + e / 1.414);
            pix[5].x = x + q;
            pix[5].y = y + h - y_offset - m.trunc(q / 2);
            break;
        }
        return pix;
      };
      mx.ifevent = function(Mx, mouseEvent) {
        Mx.button_press = 0;
        Mx.button_release = 0;
        Mx.state_mask = 0;
        var rect = mouseEvent.target.getBoundingClientRect();
        var eventXPos = mouseEvent.offsetX === void 0 ? mouseEvent.pageX - rect.left - window.scrollX : mouseEvent.offsetX;
        var eventYPos = mouseEvent.offsetX === void 0 ? mouseEvent.pageY - rect.top - window.scrollY : mouseEvent.offsetY;
        switch (mouseEvent.type) {
          case "mousedown":
            Mx.xpos = m.bound(eventXPos, 0, Mx.width);
            Mx.ypos = m.bound(eventYPos, 0, Mx.height);
            switch (mouseEvent.which) {
              case 1:
                Mx.button_press = 1;
                break;
              case 2:
                Mx.button_press = 2;
                break;
              case 3:
                Mx.button_press = 3;
                break;
              case 4:
                Mx.button_press = 4;
                break;
              case 5:
                Mx.button_press = 5;
            }
            break;
          case "mouseup":
            Mx.xpos = m.bound(eventXPos, 0, Mx.width);
            Mx.ypos = m.bound(eventYPos, 0, Mx.height);
            switch (mouseEvent.which) {
              case 1:
                Mx.button_release = 1;
                break;
              case 2:
                Mx.button_release = 2;
                break;
              case 3:
                Mx.button_release = 3;
                break;
              case 4:
                Mx.button_release = 4;
                break;
              case 5:
                Mx.button_release = 5;
            }
            break;
        }
      };
      mx.scroll_real2pix = function(sv) {
        if (sv.range === 0) {
          return {
            s1: sv.a1,
            sw: sv.a2 - sv.a1
          };
        } else {
          var dv;
          var ts1;
          var ts2;
          dv = (sv.a2 - sv.a1) / sv.trange;
          ts1 = sv.a1 + Math.floor(0.5 + (sv.smin - sv.tmin) * dv);
          ts2 = ts1 + Math.floor(0.5 + sv.srange * dv);
          if (ts1 > sv.a2 - sv.swmin) {
            ts1 = sv.a2 - sv.swmin;
          } else {
            ts1 = Math.max(ts1, sv.a1);
          }
          if (ts2 < sv.a1 + sv.swmin) {
            ts2 = sv.a1 + sv.swmin;
          } else {
            ts2 = Math.min(ts2, sv.a2);
          }
          return {
            s1: ts1,
            sw: Math.max(ts2 - ts1, sv.swmin)
          };
        }
      };
      mx.redrawScrollbar = function(sv, Mx, op) {
        var x;
        var y;
        var xcc;
        var ycc;
        var xss;
        var yss;
        var p1;
        var op1;
        var s1;
        var sw;
        var ctx = Mx.active_canvas.getContext("2d");
        var scrollReal2PixOut = mx.scroll_real2pix(sv);
        s1 = scrollReal2PixOut.s1;
        sw = scrollReal2PixOut.sw;
        p1 = s1;
        op1 = sv.s1;
        xcc = sv.x;
        ycc = sv.y;
        xss = sv.w;
        yss = sv.h;
        if (sv.origin & 1) {
          y = ycc + yss / 2;
          if (sv.origin & 2) {
            op1 = xss - op1 - sv.sw;
            p1 = xss - p1 - sw;
          }
          if (op === mx.XW_DRAW) {
            var arrow = sv.arrow;
            mx.shadowbox(Mx, xcc, ycc, arrow, yss - 1, mx.L_ArrowLeft, 2, "", 0);
            mx.shadowbox(Mx, xcc + xss - arrow, ycc, arrow - 1, yss, mx.L_ArrowRight, 2, "", 0);
          }
          if (mx.LEGACY_RENDER) {
            mx.draw_line(Mx, Mx.fg, xcc + sv.a1, y, xcc + sv.a2, y);
            mx.shadowbox(Mx, xcc + p1, ycc, sw + 1, yss, 1, 2, "", 0);
          } else {
            var lingrad = ctx.createLinearGradient(xcc + sv.a1, 0, xcc + sv.a2, 0);
            lingrad.addColorStop(0, Mx.xwbs);
            lingrad.addColorStop(0.5, Mx.xwts);
            lingrad.addColorStop(1, Mx.xwbs);
            mx.draw_line(Mx, lingrad, xcc + sv.a1, y, xcc + sv.a2, y, 1);
            var lingrad = ctx.createLinearGradient(0, ycc, 0, ycc + yss);
            lingrad.addColorStop(0.1, Mx.xwts);
            lingrad.addColorStop(0.75, Mx.xwbs);
            mx.draw_round_box(Mx, Mx.xwbg, xcc + p1, ycc, sw + 1, yss, 1, lingrad, 8, Mx.xwbs);
          }
        } else {
          x = xcc + m.trunc(xss / 2);
          if (sv.origin <= 2) {
            op1 = yss - op1 - sv.sw;
            p1 = yss - p1 - sw;
          }
          if (op === mx.XW_DRAW) {
            var arrow = sv.arrow;
            mx.shadowbox(Mx, xcc, ycc, xss - 1, arrow, mx.L_ArrowUp, 2, "", 0);
            mx.shadowbox(Mx, xcc, ycc + yss - arrow, xss - 1, arrow, mx.L_ArrowDown, 2, "", 0);
          }
          if (mx.LEGACY_RENDER) {
            mx.draw_line(Mx, Mx.fg, x, ycc + sv.a1, x, ycc + sv.a2);
            mx.shadowbox(Mx, xcc, ycc + p1, xss, sw + 1, 1, 2, "", 0);
          } else {
            var lingrad = ctx.createLinearGradient(0, ycc + sv.a1, 0, ycc + sv.a2);
            lingrad.addColorStop(0, Mx.xwbs);
            lingrad.addColorStop(0.5, Mx.xwts);
            lingrad.addColorStop(1, Mx.xwbs);
            mx.draw_line(Mx, lingrad, x, ycc + sv.a1, x, ycc + sv.a2, 1);
            var lingrad = ctx.createLinearGradient(xcc, 0, xcc + xss, 0);
            lingrad.addColorStop(0.1, Mx.xwts);
            lingrad.addColorStop(0.75, Mx.xwbs);
            mx.draw_round_box(Mx, Mx.xwbg, xcc - 1, ycc + p1, xss, sw + 1, 1, lingrad, 8, Mx.xwbs);
          }
        }
        sv.s1 = s1;
        sv.sw = sw;
      };
      mx.real_distance_to_pixel = function(Mx, x1, y1, x2, y2, clip) {
        var pos1 = mx.real_to_pixel(Mx, x1, y1, clip);
        var pos2 = mx.real_to_pixel(Mx, x2, y2, clip);
        var dx = pos2.x - pos1.x;
        var dy = pos2.y - pos1.y;
        return {
          x: dx,
          y: dy,
          d: Math.sqrt(dx * dx + dy * dy),
          clipped: pos1.clipped || pos2.clipped
        };
      };
      mx.real_box_to_pixel = function(Mx, x, y, w, h, clip) {
        var ul, lr;
        if (Mx.origin === 1) {
          ul = mx.real_to_pixel(Mx, x, y, clip);
          lr = mx.real_to_pixel(Mx, x + w, y - h, clip);
        } else if (Mx.origin === 2) {
          ul = mx.real_to_pixel(Mx, x, y, clip);
          lr = mx.real_to_pixel(Mx, x - w, y - h, clip);
        } else if (Mx.origin === 3) {
          ul = mx.real_to_pixel(Mx, x, y, clip);
          lr = mx.real_to_pixel(Mx, x - w, y + h, clip);
        } else if (Mx.origin === 4) {
          ul = mx.real_to_pixel(Mx, x, y, clip);
          lr = mx.real_to_pixel(Mx, x + w, y + h, clip);
        }
        return {
          ul,
          lr,
          w: lr.x - ul.x,
          h: lr.y - ul.y,
          clipped: ul.clipped || lr.clipped
        };
      };
      mx.real_to_pixel = function(Mx, x, y, clip) {
        var stk4 = mx.origin(Mx.origin, 4, Mx.stk[Mx.level]);
        if (stk4.xscl === 0 || stk4.yscl === 0) {
          return {
            x: 0,
            y: 0
          };
        }
        var left = stk4.x1;
        var top = stk4.y1;
        var xxmin = stk4.xmin;
        var xscl = 1 / stk4.xscl;
        var yymin = stk4.ymin;
        var yscl = 1 / stk4.yscl;
        var clipped_x = false;
        var clipped_y = false;
        if (x !== null) {
          if (Mx.origin === 1 || Mx.origin === 4) {
            clipped_x = x > stk4.xmax || x < stk4.xmin;
            if (clip) {
              x = Math.min(x, stk4.xmax);
              x = Math.max(x, stk4.xmin);
            }
          } else {
            clipped_x = x < stk4.xmax || x > stk4.xmin;
            if (clip) {
              x = Math.max(x, stk4.xmax);
              x = Math.min(x, stk4.xmin);
            }
          }
          x = Math.round((x - xxmin) * xscl) + left;
        }
        if (y !== null) {
          if (Mx.origin === 1 || Mx.origin === 2) {
            clipped_y = y > stk4.ymin || y < stk4.ymax;
            if (clip) {
              y = Math.min(y, stk4.ymin);
              y = Math.max(y, stk4.ymax);
            }
          } else {
            clipped_y = y < stk4.ymin || y > stk4.ymax;
            if (clip) {
              y = Math.max(y, stk4.ymin);
              y = Math.min(y, stk4.ymax);
            }
          }
          y = Math.round((y - yymin) * yscl) + top;
        }
        x = Math.round(x);
        y = Math.round(y);
        return {
          x,
          y,
          clipped_x,
          clipped_y,
          clipped: clipped_x || clipped_y
        };
      };
      mx.pixel_to_real = function(Mx, xpos, ypos) {
        var iretx = Math.min(Mx.r, Math.max(Mx.l, xpos));
        var irety = Math.min(Mx.b, Math.max(Mx.t, ypos));
        var retx;
        var rety;
        var k = Mx.level;
        if (Mx.origin !== 2 && Mx.origin !== 3) {
          retx = Mx.stk[k].xmin + (iretx - Mx.stk[k].x1) * Mx.stk[k].xscl;
        } else {
          retx = Mx.stk[k].xmin + (Mx.stk[k].x2 - iretx) * Mx.stk[k].xscl;
        }
        if (Mx.origin > 2) {
          rety = Mx.stk[k].ymin + (irety - Mx.stk[k].y1) * Mx.stk[k].yscl;
        } else {
          rety = Mx.stk[k].ymin + (Mx.stk[k].y2 - irety) * Mx.stk[k].yscl;
        }
        return {
          x: retx,
          y: rety
        };
      };
      mx.colormap = function(Mx, map2, ncolors) {
        Mx.pixel = new ColorMap(map2, {
          ncolors
        });
        return;
      };
      mx.colorbar = function(Mx, x, y, w, h) {
        if (!Mx.pixel) {
          m.log.warn("COLORMAP not initialized, cannot draw colorbar");
          return;
        }
        Mx.pixel.setRange(0, Mx.pixel.map.length);
        for (var j = 1; j < h; j++) {
          var cidx = Math.floor(Mx.pixel.map.length * (j - 1) / h);
          mx.draw_line(Mx, cidx, x, y + h - j, x + w, y + h - j);
        }
        mx.draw_box(Mx, Mx.fg, x + 0.5, y, w, h);
      };
      mx.legend_colorbar = function(Mx, x, y, w, h) {
        if (!Mx.pixel) {
          m.log.warn("COLORMAP not initialized, cannot draw colorbar");
          return;
        }
        Mx.pixel.setRange(0, Mx.pixel.map.length);
        for (var j = 1; j < w; j++) {
          var cidx = Math.floor(Mx.pixel.map.length * (j - 1) / w);
          mx.draw_line(Mx, cidx, x + w - j, y, x + w - j, y + h);
        }
        mx.draw_box(Mx, Mx.fg, x + 0.5, y, w, h);
      };
      function renderImageNoTypedArrays(Mx, ctx, buf, opacity, downscaling, smoothing, x, y, w, h, sx, sy, sw, sh, rotationAngle) {
        if (sx === void 0) {
          sx = 0;
        }
        if (sy === void 0) {
          sy = 0;
        }
        if (sw === void 0) {
          sw = buf.width - sx;
        }
        if (sh === void 0) {
          sh = buf.height - sy;
        }
        Mx._renderCanvas.width = buf.width;
        Mx._renderCanvas.height = buf.height;
        var imgctx = Mx._renderCanvas.getContext("2d");
        var imgd = imgctx.createImageData(Mx._renderCanvas.width, Mx._renderCanvas.height);
        var src = new Uint32Array(buf);
        for (var ii = 0; ii < src.length; ++ii) {
          var index = ii * 4;
          var color = Mx.pixel.getColorByIndex(src[ii]);
          imgd.data[index] = color.red;
          imgd.data[index + 1] = color.green;
          imgd.data[index + 2] = color.blue;
          imgd.data[index + 3] = 255;
        }
        imgctx.putImageData(imgd, 0, 0);
        ctx.save();
        ctx.globalAlpha = opacity;
        if (!smoothing) {
          ctx.imageSmoothingEnabled = false;
          ctx.mozImageSmoothingEnabled = false;
          ctx.webkitImageSmoothingEnabled = false;
        }
        if (rotationAngle) {
          ctx.translate(x + w / 2, y + h / 2);
          ctx.rotate(-Math.PI / 2);
          ctx.translate(-(x + h / 2), -(y + w / 2));
          ctx.drawImage(Mx._renderCanvas, sx, sy, sw, sh, x, y, h, w);
        } else {
          ctx.drawImage(Mx._renderCanvas, sx, sy, sw, sh, x, y, w, h);
        }
        ctx.restore();
      }
      function renderImageTypedArrays(Mx, ctx, buf, opacity, downscaling, smoothing, x, y, w, h, sx, sy, sw, sh, rotationAngle) {
        if (sx === void 0) {
          sx = 0;
        }
        if (sy === void 0) {
          sy = 0;
        }
        if (sw === void 0) {
          sw = buf.width - sx;
        }
        if (sh === void 0) {
          sh = buf.height - sy;
        }
        if (buf.width < 32768 && buf.height < 32768) {
          Mx._renderCanvas.width = buf.width;
          Mx._renderCanvas.height = buf.height;
          var imgctx = Mx._renderCanvas.getContext("2d");
          var imgd = imgctx.createImageData(Mx._renderCanvas.width, Mx._renderCanvas.height);
          var src = new Uint32Array(buf);
          var dst = new Uint32Array(imgd.data.buffer);
          if (buf.contents !== "rgba") {
            for (var ii = 0; ii < src.length; ii++) {
              dst[ii] = Mx.pixel.getColorByIndex(src[ii]).color;
            }
          } else {
            for (var ii = 0; ii < src.length; ii++) {
              dst[ii] = src[ii];
            }
          }
          imgctx.putImageData(imgd, 0, 0);
        } else {
          if (!downscaling) {
            if (sw < 32767 && sh < 32767) {
              Mx._renderCanvas.width = sw;
              Mx._renderCanvas.height = sh;
              scaleImage(Mx, Mx._renderCanvas, buf, sx, sy, sw, sh);
            } else {
              Mx._renderCanvas.width = Math.min(w * 2, buf.width);
              Mx._renderCanvas.height = Math.min(h * 2, buf.height);
              scaleImage(Mx, Mx._renderCanvas, buf, sx, sy, sw, sh);
              sw = Mx._renderCanvas.width;
              sh = Mx._renderCanvas.height;
            }
          } else {
            Mx._renderCanvas.width = w;
            Mx._renderCanvas.height = h;
            scaleImage(Mx, Mx._renderCanvas, buf, sx, sy, sw, sh, downscaling);
            sw = Mx._renderCanvas.width;
            sh = Mx._renderCanvas.height;
          }
          sx = 0;
          sy = 0;
        }
        ctx.save();
        ctx.globalAlpha = opacity;
        if (!smoothing) {
          ctx.imageSmoothingEnabled = false;
          ctx.mozImageSmoothingEnabled = false;
          ctx.webkitImageSmoothingEnabled = false;
        }
        if (rotationAngle) {
          ctx.translate(x + w / 2, y + h / 2);
          ctx.rotate(rotationAngle);
          ctx.translate(-(x + h / 2), -(y + w / 2));
          ctx.drawImage(Mx._renderCanvas, sx, sy, sw, sh, x, y, h, w);
        } else {
          ctx.drawImage(Mx._renderCanvas, sx, sy, sw, sh, x, y, w, h);
        }
        ctx.restore();
      }
      function scaleImage(Mx, img, buf, sx, sy, sw, sh, downscaling) {
        let colorMap = Mx.pixel;
        var src = new Uint32Array(buf);
        if (!sw) {
          sw = buf.width;
        }
        if (!sh) {
          sh = buf.height;
        }
        if (!sx) {
          sx = 0;
        }
        if (!sy) {
          sy = 0;
        }
        var w = img.width;
        var h = img.height;
        var imgctx = img.getContext("2d");
        if (!Mx.scaledImgd || Mx.scaledImgd.width !== w || Mx.scaledImgd.height !== h) {
          Mx.scaledImgd = imgctx.createImageData(w, h);
        }
        var dest = new Uint32Array(Mx.scaledImgd.data.buffer);
        var width_scaling = sw / w;
        var height_scaling = sh / h;
        var xx = 0;
        var yy = 0;
        var jj = 0;
        var value;
        var colorOffset = colorMap.getNColors() / 2;
        if (!downscaling || buf.contents === "rgba") {
          for (var ii = 0; ii < dest.length; ii++) {
            xx = Math.floor(ii % w * width_scaling) + sx;
            yy = Math.floor(ii / w * height_scaling) + sy;
            jj = Math.floor(yy * buf.width + xx);
            value = src[jj];
            if (buf.contents !== "rgba") {
              dest[ii] = colorMap.getColorByIndex(value).color;
            } else {
              dest[ii] = src[jj];
            }
          }
        } else {
          for (var ii = 0; ii < dest.length; ii++) {
            xx = Math.floor(ii % w * width_scaling) + sx;
            yy = Math.floor(ii / w * height_scaling) + sy;
            jj = Math.floor(yy * buf.width + xx);
            value = src[jj];
            if (downscaling === "avg") {
              for (var j = 1; j < width_scaling; j++) {
                value += src[jj + j];
              }
              value = Math.round(value / width_scaling);
            } else if (downscaling === "min") {
              for (var j = 1; j < width_scaling; j++) {
                value = Math.min(value, src[jj + j]);
              }
            } else if (downscaling === "max") {
              for (var j = 1; j < width_scaling; j++) {
                value = Math.max(value, src[jj + j]);
              }
            } else if (downscaling === "minmax") {
              for (var j = 1; j < width_scaling; j++) {
                value = Math.abs(value - colorOffset) > Math.abs(src[jj + j] - colorOffset) ? value : src[jj + j];
              }
            }
            dest[ii] = colorMap.getColorByIndex(value).color;
          }
        }
        imgctx.putImageData(Mx.scaledImgd, 0, 0);
      }
      var renderImage = typeof Uint8ClampedArray === "undefined" ? renderImageNoTypedArrays : renderImageTypedArrays;
      mx.shift_image_rows = function(Mx, buf, shift, zerofill) {
        var imgd = new Uint32Array(buf);
        if (shift > 0) {
          shift = shift * buf.width;
          imgd.set(imgd.subarray(0, imgd.length - shift), shift);
          if (zerofill) {
            imgd.fill(0, 0, shift);
          }
        } else if (shift < 0) {
          shift = Math.abs(shift) * buf.width;
          imgd.set(imgd.subarray(shift));
          if (zerofill) {
            imgd.fill(0, imgd.length - shift);
          }
        }
        return buf;
      };
      mx.update_image_row = function(Mx, buf, data, row, zmin, zmax, xcompression) {
        var imgd = new Uint32Array(buf, row * buf.width * 4, buf.width);
        Mx.pixel.setRange(zmin, zmax);
        var xc = Math.max(1, data.length / buf.width);
        for (var i = 0; i < buf.width; i++) {
          var didx = Math.floor(i * xc);
          var value = data[didx];
          if (xc > 1) {
            if (xcompression === 1) {
              for (var j = 1; j < xc; j++) {
                value += data[didx + j];
              }
              value = value / xc;
            } else if (xcompression === 2) {
              for (var j = 1; j < xc; j++) {
                value = Math.min(value, data[didx + j]);
              }
            } else if (xcompression === 3) {
              for (var j = 1; j < xc; j++) {
                value = Math.max(value, data[didx + j]);
              }
            } else if (xcompression === 4) {
              value = data[i];
            } else if (xcompression === 5) {
              for (var j = 1; j < xc; j++) {
                value = Math.max(Math.abs(value), Math.abs(data[didx + j]));
              }
            }
          }
          var colorIdx = Mx.pixel.getColorIndex(value);
          imgd[i] = colorIdx;
        }
        return imgd;
      };
      mx.update_image_col = function(Mx, buf, data, col, zmin, zmax, xcompression) {
        var imgd = new Uint32Array(buf);
        Mx.pixel.setRange(zmin, zmax);
        var xc = Math.max(1, data.length / buf.height);
        for (var i = 0; i < buf.height; i++) {
          var didx = Math.floor(i * xc);
          var value = data[didx];
          if (xc > 1) {
            if (xcompression === 1) {
              for (var j = 1; j < xc; j++) {
                value += data[didx + j];
              }
              value = value / xc;
            } else if (xcompression === 2) {
              for (var j = 1; j < xc; j++) {
                value = Math.min(value, data[didx + j]);
              }
            } else if (xcompression === 3) {
              for (var j = 1; j < xc; j++) {
                value = Math.max(value, data[didx + j]);
              }
            } else if (xcompression === 4) {
              value = data[i];
            } else if (xcompression === 5) {
              for (var j = 1; j < xc; j++) {
                value = Math.max(Math.abs(value), Math.abs(data[didx + j]));
              }
            }
          }
          var colorIdx = Mx.pixel.getColorIndex(value);
          imgd[(buf.height - i) * buf.width + col] = colorIdx;
        }
        return imgd;
      };
      mx.create_image = function(Mx, data, subsize, w, h, zmin, zmax, xcompression, drawdirection) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (!Mx.pixel) {
          console.log("COLORMAP not initialized, defaulting to foreground");
          Mx.pixel = new ColorMap(m.Mc.colormap[1].colors);
        }
        if (drawdirection === "horizontal") {
          let tmp = w;
          w = h;
          h = tmp;
        }
        Mx.pixel.setRange(zmin, zmax);
        w = Math.ceil(w);
        h = Math.ceil(h);
        var buf = new ArrayBuffer(w * h * 4);
        buf.width = w;
        buf.height = h;
        var nxc;
        if (drawdirection !== "horizontal") {
          nxc = Math.max(1, subsize / w);
        } else {
          nxc = Math.max(1, subsize / h);
        }
        var imgd = new Uint32Array(buf);
        if (data) {
          for (var i = 0; i < imgd.length; i++) {
            var ix;
            var iy;
            var didx;
            if (Mx.origin === 1 || Mx.origin === 4) {
              ix = Math.floor(i % w);
            } else {
              ix = w - Math.floor(i % w) - 1;
            }
            if (Mx.origin === 3 || Mx.origin === 4) {
              iy = Math.floor(i / w);
            } else {
              iy = h - Math.floor(i / w) - 1;
            }
            if (drawdirection !== "horizontal") {
              didx = iy * subsize + Math.floor(ix * nxc);
            } else {
              didx = ix * subsize + Math.floor(iy * nxc);
            }
            var value = data[didx];
            if (nxc > 1) {
              if (xcompression === 1) {
                for (var j = 1; j < nxc; j++) {
                  value += data[didx + j];
                }
                value = value / nxc;
              } else if (xcompression === 2) {
                for (var j = 1; j < nxc; j++) {
                  value = Math.min(value, data[didx + j]);
                }
              } else if (xcompression === 3) {
                for (var j = 1; j < nxc; j++) {
                  value = Math.max(value, data[didx + j]);
                }
              } else if (xcompression === 4) {
                value = data[didx];
              } else if (xcompression === 5) {
                for (var j = 1; j < nxc; j++) {
                  value = Math.max(Math.abs(value), Math.abs(data[didx + j]));
                }
              }
            }
            var colorIdx = Mx.pixel.getColorIndex(value);
            imgd[i] = colorIdx;
          }
        }
        return buf;
      };
      mx.resize_image_height = function(Mx, buf, h) {
        if (buf.height === h) {
          return buf;
        }
        var buf2 = ArrayBuffer.transfer(buf, buf.width * h * 4);
        Object.assign(buf2, buf);
        buf2.height = h;
        return buf2;
      };
      mx.put_image = function(Mx, data, nx, ny, nex, ney, xd, yd, level, opacity, smoothing, downscaling) {
        var ctx = Mx.active_canvas.getContext("2d");
        if (!Mx.pixel) {
          m.log.warn("COLORMAP not initialized, defaulting to foreground");
          Mx.pixel = new ColorMap(m.Mc.colormap[1].colors);
        }
        var w;
        var h;
        if (nex > 0) {
          w = nx * nex;
        } else {
          w = -nex;
        }
        w = Math.floor(w);
        h = Math.floor(ny * ney);
        var buf = new ArrayBuffer(w * h * 4);
        buf.width = w;
        buf.height = h;
        var imgd = new Uint32Array(buf);
        for (var i = 0; i < imgd.length; i++) {
          var color = Mx.pixel.getColorIndex(data[i]);
          if (color) {
            imgd[i] = color.color;
          }
        }
        renderImage(Mx, ctx, buf, opacity, downscaling, smoothing, xd, yd, w, h);
        return buf;
      };
      mx.draw_image = function(Mx, buf, xmin, ymin, xmax, ymax, opacity, smoothing, downscaling, rotationAngle, strokeStyle, text) {
        var view_xmin = Math.max(xmin, Mx.stk[Mx.level].xmin);
        var view_xmax = Math.min(xmax, Mx.stk[Mx.level].xmax);
        var view_ymin = Math.max(ymin, Mx.stk[Mx.level].ymin);
        var view_ymax = Math.min(ymax, Mx.stk[Mx.level].ymax);
        if (view_xmax < view_xmin) {
          return;
        }
        if (view_ymax < view_ymin) {
          return;
        }
        if (buf.width <= 1 || Math.abs(xmax - xmin) === 0) {
          return;
        }
        if (buf.height <= 1 || Math.abs(ymax - ymin) === 0) {
          return;
        }
        var rx = buf.width / (xmax - xmin);
        var ry = buf.height / (ymax - ymin);
        var ul, lr;
        var sy, sx, sw, sh;
        var render_xmin, render_xmax, render_ymin, render_ymax;
        if (Mx.origin === 1) {
          if (!rotationAngle) {
            sy = Math.max(0, Math.floor((ymax - view_ymax) * ry));
            sh = Math.min(buf.height - sy, Math.ceil((view_ymax - view_ymin) * ry) + 1);
            sx = Math.max(0, Math.floor((view_xmin - xmin) * rx));
            sw = Math.min(buf.width - sx, Math.ceil((view_xmax - view_xmin) * rx) + 1);
            render_xmin = sx / rx + xmin;
            render_xmax = (sx + sw) / rx + xmin;
            render_ymin = ymax - (sy + sh) / ry;
            render_ymax = ymax - sy / ry;
            ul = mx.real_to_pixel(Mx, render_xmin, render_ymax);
            lr = mx.real_to_pixel(Mx, render_xmax, render_ymin);
          } else if (Math.abs(rotationAngle - -Math.PI / 2) < 1e-12) {
            rx = buf.height / (xmax - xmin);
            ry = buf.width / (ymax - ymin);
            sx = Math.max(0, Math.floor((view_ymin - ymin) * ry));
            sw = Math.min(buf.width - sx, Math.ceil((view_ymax - view_ymin) * ry) + 1);
            sy = Math.max(0, Math.floor((view_xmin - xmin) * rx));
            sh = Math.min(buf.height - sy, Math.ceil((view_xmax - view_xmin) * rx) + 1);
            render_ymin = sx / ry + ymin;
            render_ymax = (sx + sw) / ry + ymin;
            render_xmin = sy / rx + xmin;
            render_xmax = (sy + sh) / rx + xmin;
            ul = mx.real_to_pixel(Mx, render_xmin, render_ymax);
            lr = mx.real_to_pixel(Mx, render_xmax, render_ymin);
          } else {
            throw new RangeError(`Rotation angle ${rotationAngle} rad not supported. Must be -Math.PI/2.`);
          }
        } else if (Mx.origin === 2) {
          sy = Math.max(0, Math.floor((ymax - view_ymax) * ry));
          sh = Math.min(buf.height - sy, Math.ceil((view_ymax - view_ymin) * ry) + 1);
          sx = Math.max(0, Math.floor((view_xmax - xmax) * rx));
          sw = Math.min(buf.width - sx, Math.floor((view_xmax - view_xmin) * rx));
          render_xmin = xmax - (sx + sw) / rx;
          render_xmax = xmax - sx / rx;
          render_ymin = ymax - (sy + sh) / ry;
          render_ymax = ymax - sy / ry;
          ul = mx.real_to_pixel(Mx, render_xmax, render_ymax);
          lr = mx.real_to_pixel(Mx, render_xmin, render_ymin);
        } else if (Mx.origin === 3) {
          sy = Math.max(0, Math.floor((view_ymin - ymin) * ry));
          sh = Math.min(buf.height - sy, Math.ceil((view_ymax - view_ymin) * ry) + 1);
          sx = Math.max(0, Math.floor((view_xmax - xmax) * rx));
          sw = Math.min(buf.width - sx, Math.ceil((view_xmax - view_xmin) * rx) + 1);
          render_xmin = xmax - (sx + sw) / rx;
          render_xmax = xmax - sx / rx;
          render_ymin = sy / ry + ymin;
          render_ymax = (sy + sh) / ry + ymin;
          ul = mx.real_to_pixel(Mx, render_xmax, render_ymin);
          lr = mx.real_to_pixel(Mx, render_xmin, render_ymax);
        } else if (Mx.origin === 4) {
          sy = Math.max(0, Math.floor((view_ymin - ymin) * ry));
          sh = Math.min(buf.height - sy, Math.ceil((view_ymax - view_ymin) * ry) + 1);
          sx = Math.max(0, Math.floor((view_xmin - xmin) * rx));
          sw = Math.min(buf.width - sx, Math.ceil((view_xmax - view_xmin) * rx) + 1);
          render_xmin = sx / rx + xmin;
          render_xmax = (sx + sw) / rx + xmin;
          render_ymin = sy / ry + ymin;
          render_ymax = (sy + sh) / ry + ymin;
          ul = mx.real_to_pixel(Mx, render_xmin, render_ymin);
          lr = mx.real_to_pixel(Mx, render_xmax, render_ymax);
        }
        var iw = lr.x - ul.x;
        var ih = lr.y - ul.y;
        sw = Math.max(1, sw);
        sh = Math.max(1, sh);
        if (typeof smoothing === "number") {
          var ratio = (Mx.r - Mx.l) / sw;
          smoothing = ratio <= smoothing;
        }
        var ctx = Mx.active_canvas.getContext("2d");
        ctx.save();
        ctx.beginPath();
        ctx.rect(Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t);
        ctx.clip();
        renderImage(Mx, ctx, buf, opacity, downscaling, smoothing, ul.x, ul.y, iw, ih, sx, sy, sw, sh, rotationAngle);
        if (strokeStyle) {
          ctx.strokeStyle = strokeStyle;
          ctx.strokeRect(ul.x, ul.y, iw, ih);
        }
        if (text) {
          mx.text(
            Mx,
            ul.x,
            ul.y + Mx.text_h,
            text,
            Mx.fg
          );
        }
        ctx.restore();
      };
      module.exports = mx;
    })();
  }
});

// node_modules/sigplot/js/sigplot.layer1d.js
var require_sigplot_layer1d = __commonJS({
  "node_modules/sigplot/js/sigplot.layer1d.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var Layer1D = function(plot) {
        this.plot = plot;
        this.xbuf = void 0;
        this.ybuf = void 0;
        this.offset = 0;
        this.xstart = 0;
        this.xdelta = 0;
        this.imin = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.name = "";
        this.cx = false;
        this.hcb = void 0;
        this.size = 0;
        this.mode = "XDELTA";
        this.display = true;
        this.color = 0;
        this.line = 3;
        this.thick = 1;
        this.symbol = 0;
        this.radius = 3;
        this.skip = 0;
        this.xsub = 0;
        this.ysub = 0;
        this.xdata = false;
        this.modified = false;
        this.opacity = 1;
        this.fillStyle = null;
        this.preferred_origin = 1;
        this.pointbufsize = 0;
        this.xptr = null;
        this.yptr = null;
        this.mhptr = null;
        this.xpoint = null;
        this.ypoint = null;
        this.mhpoint = null;
        this.firstpush = false;
        this.options = {};
      };
      Layer1D.prototype = {
        /**
         * Initializes the layer to display the provided data.
         *
         * @param hcb
         *            {BlueHeader} an opened BlueHeader file
         * @param lyrn
         *          the index of the added layer
         *
         * @memberOf Layer1D
         * @private
         */
        init: function(hcb, options) {
          var Gx = this.plot._Gx;
          this.hcb = hcb;
          this.hcb.buf_type = "D";
          this.offset = 0;
          this.size = 0;
          this.xbufn = 0;
          this.ybufn = 0;
          if (!this.hcb.pipe) {
            if (hcb["class"] === 2) {
              m.force1000(hcb);
              this.size = hcb.subsize;
            } else {
              this.size = hcb.size;
            }
          } else {
            if (hcb["class"] === 2) {
              m.force1000(hcb);
              this.size = hcb.subsize;
            }
          }
          if (options.framesize) {
            this.size = options.framesize;
          }
          if (options.mode) {
            this.mode = options.mode;
          }
          if (options.maxhold !== void 0) {
            this.maxhold = options.maxhold;
            if (this.maxhold.decay === void 0) {
              this.maxhold.decay = 0;
            }
          }
          if (this.hcb.pipe && !this.size) {
            throw "1D layer could not determine appropriate size for pipe, use framesize option";
          }
          if (hcb["class"] <= 2) {
            this.xsub = -1;
            this.ysub = 1;
            this.cx = hcb.format[0] === "C";
          } else {
          }
          this.skip = 1;
          if (this.cx || this.mode === "XY") {
            this.skip = 2;
          }
          this.xstart = hcb.xstart;
          this.xdelta = hcb.xdelta;
          if (this.size > 0 && this.mode === "XDELTA") {
            var d = hcb.xstart + hcb.xdelta * (this.size - 1);
            this.xmin = Math.min(hcb.xstart, d);
            this.xmax = Math.max(hcb.xstart, d);
          } else {
            this.xmin = 0;
            this.xmax = 0;
          }
          this.xlab = hcb.xunits;
          this.ylab = hcb.yunits;
          if (this.hcb.pipe) {
            this.drawmode = "scrolling";
            this.position = 0;
            this.tle = options.tl;
            this.ybufn = this.size * Math.max(this.skip * m.PointArray.BYTES_PER_ELEMENT, m.PointArray.BYTES_PER_ELEMENT);
            this.ybuf = new ArrayBuffer(this.ybufn);
            var self2 = this;
            m.addPipeWriteListener(this.hcb, function() {
              self2._onpipewrite();
            });
          }
        },
        _onpipewrite: function() {
          var ybuf = new m.PointArray(this.ybuf);
          var tle = this.tle;
          if (tle === void 0) {
            tle = Math.floor(m.pavail(this.hcb)) / this.hcb.spa;
          }
          var tl = tle * this.hcb.spa;
          while (m.pavail(this.hcb) >= tl) {
            if (this.drawmode === "lefttoright") {
              this.position = 0;
              ybuf.set(ybuf.subarray(0, this.size - tl), tl);
            } else if (this.drawmode === "righttoleft") {
              this.position = this.size - tle;
              ybuf.set(ybuf.subarray(tl), 0);
            } else if (this.drawmode === "scrolling") {
            } else {
              throw "Invalid draw mode";
            }
            var ngot = m.grabx(
              this.hcb,
              ybuf,
              Math.min(tle, this.size - this.position) * this.hcb.spa,
              this.position * this.hcb.spa
            );
            if (ngot === 0) {
              break;
            }
            this.position = this.position + tle;
            if (this.position >= this.size && this.firstpush === false) {
              this.firstpush = true;
              if (this.mhpoint) {
                this.mhpoint.fill(-Infinity);
              }
            }
            this.position = this.position % this.size;
            if (this.tle === void 0) {
              tle = Math.floor(m.pavail(this.hcb)) / this.hcb.spa;
            }
            tl = tle * this.hcb.spa;
          }
        },
        get_data: function(xmin, xmax) {
          var Gx = this.plot._Gx;
          var HCB = this.hcb;
          var skip = this.skip;
          var size2 = this.size;
          var imin = 0;
          var imax = 0;
          if (Gx.index) {
            imin = Math.floor(xmin);
            imax = Math.floor(xmax + 0.5);
          } else if (this.mode === "XY") {
            imin = 0;
            imax = size2 - 1;
          } else if (HCB.xdelta >= 0) {
            imin = Math.floor((xmin - HCB.xstart) / HCB.xdelta) - 1;
            imax = Math.floor((xmax - HCB.xstart) / HCB.xdelta + 0.5);
          } else {
            imin = Math.floor((xmax - HCB.xstart) / HCB.xdelta) - 1;
            imax = Math.floor((xmin - HCB.xstart) / HCB.xdelta + 0.5);
          }
          imin = Math.max(0, imin);
          imax = Math.min(size2 - 1, imax);
          var npts = Math.max(0, Math.min(imax - imin + 1, Gx.bufmax));
          if (HCB.xdelta < 0) {
            imin = imax - npts + 1;
          }
          if (imin >= this.imin && imin + npts <= this.imin + this.size && this.ybuf !== void 0 && this.ybufn !== void 0) {
          } else if (this.modified) {
          } else if (HCB["class"] <= 2) {
            var start = this.offset + imin;
            var skip = this.skip;
            this.ybufn = npts * Math.max(
              skip * m.PointArray.BYTES_PER_ELEMENT,
              m.PointArray.BYTES_PER_ELEMENT
            );
            if (this.ybuf === void 0 || this.ybuf.byteLength < this.ybufn) {
              this.ybuf = new ArrayBuffer(this.ybufn);
            }
            var ybuf = new m.PointArray(this.ybuf);
            var ngot = m.grab(HCB, ybuf, start, npts);
            this.imin = imin;
            this.xstart = HCB.xstart + imin * this.xdelta;
            this.size = ngot;
          } else {
          }
        },
        change_settings: function(settings) {
          if (settings.index !== void 0) {
            if (settings.index) {
              this.xstart = 1;
              this.xdelta = 1;
              this.xmin = 1;
              this.xmax = this.size;
            } else {
              this.xstart = this.hcb.xstart + this.imin * this.xdelta;
              this.xdelta = this.hcb.xdelta;
              var d = this.hcb.xstart + this.hcb.xdelta * (this.size - 1);
              this.xmin = Math.min(this.hcb.xstart, d);
              this.xmax = Math.max(this.hcb.xstart, d);
            }
          }
          if (settings.drawmode !== void 0) {
            this.drawmode = settings.drawmode;
            this.position = 0;
            this.ybufn = this.size * Math.max(this.skip * m.PointArray.BYTES_PER_ELEMENT, m.PointArray.BYTES_PER_ELEMENT);
            this.ybuf = new ArrayBuffer(this.ybufn);
          }
          if (settings.maxhold !== void 0) {
            this.maxhold = settings.maxhold;
            if (this.maxhold.decay === void 0) {
              this.maxhold.decay = 0;
            }
            if (this.mhpoint) {
              this.mhpoint.fill(-Infinity);
            } else {
              this.mhptr = new ArrayBuffer(this.pointbufsize);
              this.mhpoint = new m.PointArray(this.mhptr);
              this.mhpoint.fill(-Infinity);
            }
          } else if (settings.maxhold === null) {
            this.maxhold = void 0;
            this.mhpoint = void 0;
          }
          if (settings.framesize !== void 0) {
            this.size = settings.framesize;
            this.xstart = this.hcb.xstart + this.imin * this.xdelta;
            this.xdelta = this.hcb.xdelta;
            var d = this.hcb.xstart + this.hcb.xdelta * (this.size - 1);
            this.xmin = Math.min(this.hcb.xstart, d);
            this.xmax = Math.max(this.hcb.xstart, d);
            this.ybufn = this.size * Math.max(this.skip * m.PointArray.BYTES_PER_ELEMENT, m.PointArray.BYTES_PER_ELEMENT);
            this.ybuf = new ArrayBuffer(this.ybufn);
            if (this.maxhold) {
              this.mhptr = new ArrayBuffer(this.pointbufsize);
              this.mhpoint = new m.PointArray(this.mhptr);
              this.mhpoint.fill(-Infinity);
            }
          }
          if (settings.color !== void 0) {
            this.color = settings.color;
          }
        },
        reload: function(data, hdrmod) {
          if (this.hcb.pipe) {
            throw "reload cannot be used with pipe, use push instead";
          }
          var axis_change = this.hcb.dview.length !== data.length || hdrmod;
          if (hdrmod) {
            for (var k in hdrmod) {
              this.hcb[k] = hdrmod[k];
              if (k === "xstart" || k === "xdelta") {
                axis_change = true;
              }
            }
          }
          this.hcb.setData(data);
          this.ybufn = void 0;
          this.imin = -1;
          this.size = this.hcb.size;
          var xmin = this.xmin;
          var xmax = this.xmax;
          if (axis_change) {
            if (this.hcb["class"] === 2) {
              m.force1000(this.hcb);
            }
            var d = this.hcb.xstart + this.hcb.xdelta * (this.hcb.size - 1);
            this.xmin = Math.min(this.hcb.xstart, d);
            this.xmax = Math.max(this.hcb.xstart, d);
            this.xdelta = this.hcb.xdelta;
            this.xstart = this.hcb.xstart;
            xmin = void 0;
            xmax = void 0;
          }
          return {
            xmin,
            xmax
          };
        },
        push: function(data, hdrmod, sync) {
          if (hdrmod) {
            for (var k in hdrmod) {
              this.hcb[k] = hdrmod[k];
              if (k === "type") {
                this.hcb["class"] = hdrmod[k] / 1e3;
              }
            }
            if (hdrmod.subsize && hdrmod.subsize !== this.size) {
              if (this.hcb["class"] === 2) {
                m.force1000(this.hcb);
                this.size = this.hcb.subsize;
                this.position = null;
                this.ybufn = this.size * Math.max(this.skip * m.PointArray.BYTES_PER_ELEMENT, m.PointArray.BYTES_PER_ELEMENT);
                this.ybuf = new ArrayBuffer(this.ybufn);
                this.ymin = null;
                this.ymax = null;
              }
              this.firstpush = false;
            }
            this.xdelta = this.hcb.xdelta;
            this.xstart = this.hcb.xstart + this.imin * this.xdelta;
            var d = this.hcb.xstart + this.hcb.xdelta * (this.size - 1);
            this.xmin = Math.min(this.hcb.xstart, d);
            this.xmax = Math.max(this.hcb.xstart, d);
          }
          if (data.length > 0) {
            m.filad(this.hcb, data, sync);
          }
          if (this.firstpush === false) {
            hdrmod = true;
          }
          return hdrmod ? true : false;
        },
        prep: function(xmin, xmax) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          this.get_data(xmin, xmax);
          var npts = Math.ceil(this.size);
          if (this.mode === "XY") {
            npts = Math.floor(npts / 2);
          }
          var skip = this.skip;
          if (npts === 0) {
            return {
              num: 0,
              start: 0,
              end: 0
            };
          }
          if (npts * m.PointArray.BYTES_PER_ELEMENT > this.pointbufsize) {
            this.pointbufsize = npts * m.PointArray.BYTES_PER_ELEMENT;
            this.xptr = new ArrayBuffer(this.pointbufsize);
            this.yptr = new ArrayBuffer(this.pointbufsize);
            this.xpoint = new m.PointArray(this.xptr);
            this.ypoint = new m.PointArray(this.yptr);
            this.mhptr = null;
            this.mhpoint = null;
            if (this.maxhold) {
              this.mhptr = new ArrayBuffer(this.pointbufsize);
              this.mhpoint = new m.PointArray(this.mhptr);
              this.mhpoint.fill(-Infinity);
            }
          }
          var dbuf = new m.PointArray(this.ybuf);
          var qmin = this.xmin;
          var qmax = this.xmax;
          var n1, n2;
          var mxmn;
          if (Gx.cmode === 5 || this.xsub > 0 || this.mode === "XY") {
            if (npts <= 0) {
              qmin = Gx.panxmin;
              qmax = Gx.panxmax;
            } else if (Gx.cmode !== 5 && this.mode === "XDELTA") {
              this.xpoint = new m.PointArray(this.xbuf);
            } else if (this.cx || this.mode === "XY") {
              m.vmov(dbuf, skip, this.xpoint, 1, npts);
            } else if (this.line !== 0) {
              mxmn = m.vmxmn(dbuf, npts);
              this.xpoint[0] = mxmn.smax;
              this.xpoint[1] = mxmn.smin;
              n1 = 0;
              n2 = 2;
              npts = 2;
            } else {
              this.xpoint = dbuf;
            }
            if (npts > 0) {
              mxmn = m.vmxmn(this.xpoint, npts);
              qmax = mxmn.smax;
              qmin = mxmn.smin;
              n1 = 0;
              n2 = npts;
            }
            if (this.cx || this.mode === "XY") {
              this.xmin = qmin;
              this.xmax = qmax;
            }
          } else if (npts > 0) {
            var xstart = this.xstart;
            var xdelta = this.xdelta;
            var d = npts;
            if (Gx.index) {
              n1 = 0;
              n2 = npts - 1;
            } else if (xdelta >= 0) {
              n1 = Math.max(1, Math.min(d, Math.round((xmin - xstart) / xdelta))) - 1;
              n2 = Math.max(1, Math.min(d, Math.round((xmax - xstart) / xdelta) + 2)) - 1;
            } else {
              n1 = Math.max(1, Math.min(d, Math.round((xmax - xstart) / xdelta) - 1)) - 1;
              n2 = Math.max(1, Math.min(d, Math.round((xmin - xstart) / xdelta) + 2)) - 1;
            }
            npts = n2 - n1 + 1;
            if (npts < 0) {
              m.log.debug("Nothing to plot");
              npts = 0;
            }
            dbuf = new m.PointArray(this.ybuf).subarray(n1 * skip);
            xstart = xstart + xdelta * n1;
            for (var i = 0; i < npts; i++) {
              if (Gx.index) {
                this.xpoint[i] = this.imin + i + 1;
              } else {
                this.xpoint[i] = xstart + i * xdelta;
              }
            }
          }
          if (npts <= 0) {
            m.log.debug("Nothing to plot");
            return {
              num: npts,
              start: n1,
              end: n2
            };
          }
          if (this.cx) {
            if (Gx.cmode === 1) {
              m.cvmag(dbuf, this.ypoint, npts);
            } else if (Gx.cmode === 2) {
              if (Gx.plab === 25) {
                m.cvpha(dbuf, this.ypoint, npts);
                m.vsmul(this.ypoint, 1 / (2 * Math.PI), this.ypoint, npts);
              } else if (Gx.plab !== 24) {
                m.cvpha(dbuf, this.ypoint, npts);
              } else {
                m.cvphad(dbuf, this.ypoint, npts);
              }
            } else if (Gx.cmode === 3) {
              m.vmov(dbuf, skip, this.ypoint, 1, npts);
            } else if (Gx.cmode >= 6) {
              m.cvmag2(dbuf, this.ypoint, npts);
            } else if (Gx.cmode >= 4) {
              m.vmov(dbuf.subarray(1), skip, this.ypoint, 1, npts);
            }
          } else if (this.mode === "XY") {
            m.vmov(dbuf.subarray(1), skip, this.ypoint, 1, npts);
          } else {
            if (Gx.cmode === 5) {
              m.vfill(this.ypoint, 0, npts);
            } else if (Gx.cmode === 1 || Gx.cmode >= 6) {
              for (var i = 0; i < npts; i++) {
                this.ypoint[i] = Math.abs(dbuf[i]);
              }
            } else {
              for (var i = 0; i < npts; i++) {
                this.ypoint[i] = dbuf[i];
              }
            }
          }
          if (Gx.cmode >= 6) {
            m.vlog10(this.ypoint, Gx.dbmin, this.ypoint);
            var dbscale = 10;
            if (Gx.cmode === 7) {
              dbscale = 20;
            }
            if (Gx.lyr.length > 0 && Gx.lyr[0].cx) {
              dbscale = dbscale / 2;
            }
            m.vsmul(this.ypoint, dbscale, this.ypoint);
          }
          mxmn = m.vmxmn(this.ypoint, npts);
          if (this.maxhold && this.mhpoint) {
            m.vmovmax(this.ypoint, 0, 1, this.mhpoint, n1, 1, npts, this.maxhold.decay);
          }
          qmax = mxmn.smax;
          qmin = mxmn.smin;
          var yran = qmax - qmin;
          if (yran < 0) {
            qmax = qmin;
            qmin = qmax + yran;
            yran = -yran;
          }
          if (yran <= 1e-20) {
            qmin = qmin - 1;
            qmax = qmax + 1;
          } else {
            qmin = qmin - 0.02 * yran;
            qmax = qmax + 0.02 * yran;
          }
          return {
            num: npts,
            start: n1,
            end: n2,
            panxmin: this.xmin,
            panxmax: this.xmax,
            panymin: qmin,
            panymax: qmax
          };
        },
        /**
         * Get the pan-boundaries for the layer.
         * 
         * @param {*} view 
         *   - a specific view to calculate the bounds against
         */
        get_pan_bounds: function(view) {
          var Mx = this.plot._Mx;
          var Gx = this.plot._Gx;
          var xmin;
          var xmax;
          if (this.xdelta >= 0) {
            xmin = this.xmin;
            xmax = Math.min(
              xmin + this.size * this.xdelta,
              xmin + Gx.bufmax * this.xdelta
            );
          } else {
            xmax = this.xmax;
            xmin = Math.max(
              xmax + this.size * this.xdelta,
              xmax + Gx.bufmax * this.xdelta
            );
          }
          if (view) {
            xmin = view.xmin;
            xmax = view.xmax;
          } else if (Gx.all && Gx.expand) {
            xmin = this.xmin;
            xmax = this.xmax;
          }
          let panymin;
          let panymax;
          let num = 0;
          while (xmin < xmax) {
            let prep = this.prep(xmin, xmax);
            panymin = panymin === void 0 ? prep.panymin : Math.min(panymin, prep.panymin);
            panymax = panymax === void 0 ? prep.panymax : Math.max(panymax, prep.panymax);
            num += prep.num;
            if (Gx.all) {
              if (this.size === 0) {
                xmin = xmax;
              } else {
                if (Gx.index) {
                  xmin = xmin + prep.num;
                } else {
                  if (this.xdelta >= 0) {
                    xmin = xmin + prep.num * this.xdelta;
                  } else {
                    xmax = xmax + prep.num * this.xdelta;
                  }
                }
              }
            } else {
              xmin = xmax;
            }
          }
          if (panymin === void 0) {
            panymin = 0;
          }
          if (panymax === void 0) {
            panymax = 0;
          }
          this.ymin = panymin;
          this.ymax = panymax;
          return {
            num,
            xmin: this.xmin,
            xmax: this.xmax,
            ymin: this.ymin,
            ymax: this.ymax
          };
        },
        draw: function() {
          var Mx = this.plot._Mx;
          var Gx = this.plot._Gx;
          var ic = this.color;
          var symbol = this.symbol;
          var rad = this.radius;
          var mask = 0;
          var line = 0;
          var traceoptions = {};
          if (this.fillStyle) {
            traceoptions.fillStyle = this.fillStyle;
          } else if (Gx.fillStyle) {
            traceoptions.fillStyle = Gx.fillStyle;
          }
          if (this.options) {
            traceoptions.highlight = this.options.highlight;
            traceoptions.noclip = this.options.noclip;
          }
          if (this.line === 0) {
            line = 0;
          } else {
            line = 1;
            if (this.thick > 0) {
              line = this.thick;
            } else if (this.thick < 0) {
              line = Math.abs(this.thick);
              traceoptions.dashed = true;
            }
            if (this.line === 1) {
              traceoptions.vertsym = true;
            }
            if (this.line === 2) {
              traceoptions.horzsym = true;
            }
            if (this.line === 4) {
              traceoptions.horzsym = true;
              traceoptions.vertsym = true;
            }
          }
          var segment = Gx.segment && Gx.cmode !== 5 && this.xsub > 0 && mask === 0;
          var xdelta = this.xdelta;
          var xmin;
          var xmax;
          if (this.xdata) {
            xmin = this.xmin;
            xmax = this.xmax;
          } else {
            xmin = Math.max(this.xmin, Mx.stk[Mx.level].xmin);
            xmax = Math.min(this.xmax, Mx.stk[Mx.level].xmax);
            if (xmin >= xmax) {
              Gx.panxmin = Math.min(Gx.panxmin, this.xmin);
              Gx.panxmax = Math.max(Gx.panxmax, this.xmax);
            }
          }
          if (line === 0 && symbol === 0) {
            return {
              num: 0
            };
          }
          let panymin;
          let panymax;
          let num = 0;
          while (xmin < xmax) {
            var pts = this.prep(xmin, xmax);
            panymin = panymin === void 0 ? pts.panymin : Math.min(panymin, pts.panymin);
            panymax = panymax === void 0 ? pts.panymax : Math.max(panymax, pts.panymax);
            num += pts.num;
            if (pts.num > 0) {
              if (segment) {
              } else {
                mx.trace(
                  Mx,
                  ic,
                  new m.PointArray(this.xptr),
                  new m.PointArray(this.yptr),
                  pts.num,
                  pts.start,
                  1,
                  line,
                  symbol,
                  rad,
                  traceoptions
                );
                if (this.maxhold) {
                  mx.trace(
                    Mx,
                    this.maxhold.color,
                    new m.PointArray(this.xptr),
                    this.mhpoint.slice(pts.start, pts.end),
                    pts.num,
                    pts.start,
                    1,
                    this.maxhold.line,
                    this.maxhold.symbol,
                    this.maxhold.rad,
                    this.maxhold.traceoptions
                  );
                }
              }
            }
            if (this.size === 0) {
              xmin = xmax;
            } else {
              if (Gx.index) {
                xmin = xmin + pts.num;
              } else {
                if (xdelta >= 0) {
                  xmin = xmin + this.size * xdelta;
                } else {
                  xmax = xmax + this.size * xdelta;
                }
              }
            }
          }
          if (this.position && this.drawmode === "scrolling") {
            var pnt = mx.real_to_pixel(Mx, this.position * this.xdelta, 0);
            if (pnt.x > Mx.l && pnt.x < Mx.r) {
              mx.draw_line(Mx, "white", pnt.x, Mx.t, pnt.x, Mx.b);
            }
          }
          this.ymin = panymin;
          this.ymax = panymax;
          return {
            num,
            xmin: this.xmin,
            xmax: this.xmax,
            ymin: this.ymin,
            ymax: this.ymax
          };
        },
        /**
         * Add a highlight to a specific layer.
         *
         * @param {Number}
         *            n the layer to add the highlight to
         * @param highlight
         *            the highlight to add
         * @param {Number}
         *            highlight.xstart x value to start the highlight
         *            at
         * @param {Number}
         *            highlight.xend the maximum x value to end the highlight
         *            at
         * @param {String}
         *            hightlight.color the color to use for the highlight
         *
         * @param {String}
         *            hightlight.id the id for the highlight
         */
        add_highlight: function(highlight) {
          if (!this.options.highlight) {
            this.options.highlight = [];
          }
          var xmin = highlight.xstart;
          var xmax = highlight.xend;
          var min_nan = isNaN(xmin);
          var max_nan = isNaN(xmax);
          if (min_nan === true || xmin === null || xmin === void 0) {
            this.options.highlight = [];
          }
          if (max_nan === true || xmax === null || xmax === void 0) {
            this.options.highlight = [];
          }
          if (highlight instanceof Array) {
            this.options.highlight.push.apply(
              this.options.highlight,
              highlight
            );
          } else {
            this.options.highlight.push(highlight);
          }
          this.plot.refresh();
        },
        /**
         * Remove a highlight from the layer.
         *
         * @param {String} {Object}
         *             the id of the highlight to remove
         *             or the highlight object itself
         */
        remove_highlight: function(highlight) {
          if (this.options.highlight) {
            var i = this.options.highlight.length;
            while (i--) {
              if (highlight === this.options.highlight[i] || highlight === this.options.highlight[i].id) {
                this.options.highlight.splice(i, 1);
              }
            }
            this.plot.refresh();
          }
        },
        get_highlights: function() {
          if (this.options.highlight) {
            return this.options.highlight.slice(0);
          } else {
            return [];
          }
        },
        /**
         * Clear all highlights from the layer.
         */
        clear_highlights: function() {
          if (this.options.highlight) {
            this.options.highlight = void 0;
            this.plot.refresh();
          }
        }
      };
      var mixc = [0, 53, 27, 80, 13, 40, 67, 93, 7, 60, 33, 87, 20, 47, 73, 100];
      Layer1D.overlay = function(plot, hcb, layerOptions) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (hcb["class"] === 2) {
          m.force1000(hcb);
        }
        hcb.buf_type = "D";
        var n1 = 0;
        var n2 = 1;
        if (hcb["class"] === 2 && hcb.size > 0) {
          var num_rows = hcb.size / hcb.subsize;
          n2 = Math.min(num_rows, 16 - Gx.lyr.length);
        }
        var layer_name_override = layerOptions["name"];
        delete layerOptions["name"];
        var layers = [];
        for (var i = n1; i < n2; i++) {
          var layer = new Layer1D(plot);
          layer.init(hcb, layerOptions);
          var n = Gx.lyr.length % mixc.length;
          layer.color = mx.getcolor(Mx, m.Mc.colormap[3].colors, mixc[n]);
          if (hcb["class"] === 2) {
            if (layer_name_override !== void 0) {
              if (Array.isArray(layer_name_override)) {
                layer.name = layer_name_override[i];
              } else {
                layer.name = layer_name_override;
                layer.name = layer.name + "." + mx.pad((i + 1).toString(), 3, "0");
              }
            }
            if (!layer.name) {
              if (hcb.file_name) {
                layer.name = m.trim_name(hcb.file_name);
              } else {
                layer.name = "layer_" + Gx.lyr.length;
              }
              layer.name = layer.name + "." + mx.pad((i + 1).toString(), 3, "0");
            }
            layer.offset = i * hcb.subsize;
          } else {
            if (layer_name_override !== void 0) {
              layer.name = layer_name_override;
            } else if (hcb.file_name) {
              layer.name = m.trim_name(hcb.file_name);
            } else {
              layer.name = "layer_" + Gx.lyr.length;
            }
            layer.offset = 0;
          }
          for (var layerOption in layerOptions) {
            if (layer[layerOption] !== void 0) {
              layer[layerOption] = layerOptions[layerOption];
            }
          }
          if (plot.add_layer(layer)) {
            layers.push(layer);
          }
        }
        return layers;
      };
      module.exports = Layer1D;
    })();
  }
});

// node_modules/sigplot/js/sigplot.layer2d.js
var require_sigplot_layer2d = __commonJS({
  "node_modules/sigplot/js/sigplot.layer2d.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var Layer2D = function(plot) {
        this.plot = plot;
        this.offset = 0;
        this.xstart = 0;
        this.xdelta = 0;
        this.ystart = 0;
        this.ydelta = 0;
        this.imin = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.name = "";
        this.cx = false;
        this.drawmode = "scrolling";
        this.hcb = void 0;
        this.display = true;
        this.color = 0;
        this.line = 3;
        this.thick = 1;
        this.symbol = 0;
        this.radius = 3;
        this.skip = 0;
        this.xsub = 0;
        this.ysub = 0;
        this.xdata = false;
        this.modified = false;
        this.preferred_origin = 4;
        this.opacity = 1;
        this.xcompression = plot._Gx.xcompression;
        this.downscale = plot._Gx.rasterDownscale;
        this.lpb = void 0;
        this.yc = 1;
        this.options = {};
      };
      Layer2D.prototype = {
        /**
         * Initializes the layer to display the provided data.
         *
         * @param hcb
         *            {BlueHeader} an opened BlueHeader file
         * @param lyrn
         *          the index of the added layer
         *
         * @memberOf Layer2D
         * @private
         */
        init: function(hcb) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          this.hcb = hcb;
          this.hcb.buf_type = "D";
          if (this.hcb.pipe) {
            var self2 = this;
            this.position = 0;
            this.frame = 0;
            if (this.drawdirection !== "horizontal") {
              this.lps = this.hcb.lps || Math.ceil(Math.max(1, Mx.b - Mx.t));
            } else {
              this.lps = this.hcb.lps || Math.ceil(Math.max(1, Mx.r - Mx.l));
            }
            m.addPipeWriteListener(this.hcb, function() {
              self2._onpipewrite();
            });
          } else {
            this.lps = this.hcb.lps || Math.ceil(hcb.size);
          }
          this.offset = 0;
          this.xbufn = 0;
          this.ybufn = 0;
          if (hcb["class"] <= 2) {
            this.xsub = -1;
            this.ysub = 1;
            this.cx = hcb.format[0] === "C";
          } else {
          }
          this.skip = 1;
          if (this.cx) {
            this.skip = 2;
          }
          this.init_axes();
        },
        init_axes: function() {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          if (Gx.index) {
            this.xstart = 1;
            this.xdelta = 1;
            this.xmin = 1;
            this.ystart = 1;
            this.ydelta = 1;
            this.ymin = 1;
            if (this.drawdirection !== "horizontal") {
              this.xmax = this.hcb.subsize;
              this.ymax = this.size;
            } else {
              this.xmax = this.size;
              this.ymax = this.hcb.subsize;
            }
          } else {
            if (this.drawdirection !== "horizontal") {
              this.xstart = this.hcb.xstart;
              this.xdelta = this.hcb.xdelta;
              var d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
              this.xmin = this.hcb.xmin || Math.min(this.hcb.xstart, d);
              this.xmax = this.hcb.xmax || Math.max(this.hcb.xstart, d);
              if (this.hcb.class === 1) {
                this.ystart = this.hcb.xstart;
                this.ydelta = this.hcb.xdelta * this.hcb.subsize;
              } else {
                this.ystart = this.hcb.ystart;
                this.ydelta = this.hcb.ydelta;
              }
              var d = this.ystart + this.ydelta * this.lps;
              this.ymin = this.hcb.ymin || Math.min(this.ystart, d);
              this.ymax = this.hcb.ymax || Math.max(this.ystart, d);
            } else {
              this.ystart = this.hcb.xstart;
              this.ydelta = this.hcb.xdelta;
              var d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
              this.ymin = this.hcb.xmin || Math.min(this.hcb.xstart, d);
              this.ymax = this.hcb.xmax || Math.max(this.hcb.xstart, d);
              if (this.hcb.class === 1) {
                this.xstart = this.hcb.xstart;
                this.xdelta = this.hcb.xdelta * this.hcb.subsize;
              } else {
                this.xstart = this.hcb.ystart;
                this.xdelta = this.hcb.ydelta;
              }
              var d = this.xstart + this.xdelta * this.lps;
              this.xmin = this.hcb.ymin || Math.min(this.hcb.ystart, d);
              this.xmax = this.hcb.ymax || Math.max(this.hcb.ystart, d);
            }
          }
          this.xframe = this.hcb.subsize;
          this.yframe = this.lps * this.hcb.subsize / this.xframe;
          if (this.lpb === 0) {
            this.lpb = this.yframe;
          }
          if (!this.lpb || this.lpb <= 0) {
            this.lpb = 16;
          }
          this.lpb = Math.max(1, this.lpb / this.yc) * this.yc;
          if (this.drawdirection !== "horizontal") {
            this.xlab = this.hcb.xunits;
            this.ylab = this.hcb.yunits;
          } else {
            this.xlab = this.hcb.yunits;
            this.ylab = this.hcb.xunits;
          }
          if (this.drawmode === "falling" || this.drawdirection === "horizontal") {
            this.plot._Mx.origin = 1;
            this.preferred_origin = 1;
          } else {
            this.plot._Mx.origin = 4;
            this.preferred_origin = 4;
          }
        },
        _onpipewrite: function() {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          while (m.pavail(this.hcb) >= this.hcb.subsize * this.hcb.spa) {
            if (this.drawmode !== "scrolling") {
              this.hcb.ystart += this.hcb.ydelta;
              this.ystart = this.hcb.ystart;
              this.ymin = this.hcb.ystart - this.hcb.ydelta * this.lps;
              this.ymax = this.hcb.ystart;
            }
            if (this.drawmode === "falling" && this.drawdirection !== "horizontal") {
              this.position = 0;
              if (this.img) {
                mx.shift_image_rows(Mx, this.img, 1);
              }
            } else if (this.drawmode === "rising" && this.drawdirection !== "horizontal") {
              this.position = this.lps - 1;
              if (this.img) {
                mx.shift_image_rows(Mx, this.img, -1);
              }
            } else if (this.drawmode === "scrolling") {
              var ylength = Math.abs(this.ymax - this.ymin);
              this.ystart = 0;
              this.ymin = 0;
              this.ymax = ylength;
              if (this.position >= this.lps) {
                this.position = 0;
              }
            } else {
              throw "Invalid draw mode";
            }
            if (!this.buf) {
              return;
            }
            var ngot = m.grabx(this.hcb, this.buf, this.hcb.subsize * this.hcb.spa);
            if (ngot === 0) {
              m.log.error("Internal error");
              return;
            }
            var zpoint = new m.PointArray(this.hcb.subsize);
            if (this.cx) {
              if (Gx.cmode === 1) {
                m.cvmag(this.buf, zpoint, zpoint.length);
              } else if (Gx.cmode === 2) {
                if (Gx.plab === 25) {
                  m.cvpha(this.buf, zpoint, zpoint.length);
                  m.vsmul(zpoint, 1 / (2 * Math.PI), zpoint, zpoint.length);
                } else if (Gx.plab !== 24) {
                  m.cvpha(this.buf, zpoint, zpoint.length);
                } else {
                  m.cvphad(this.buf, zpoint, zpoint.length);
                }
              } else if (Gx.cmode === 3) {
                m.vmov(this.buf, this.skip, zpoint, 1, zpoint.length);
              } else if (Gx.cmode === 4) {
                m.vmov(this.buf.subarray(1), this.skip, zpoint, 1, zpoint.length);
              } else if (Gx.cmode === 5) {
                m.vfill(zpoint, 0, zpoint.length);
              } else if (Gx.cmode === 6) {
                m.cvmag2logscale(this.buf, Gx.dbmin, 10, zpoint);
              } else if (Gx.cmode === 7) {
                m.cvmag2logscale(this.buf, Gx.dbmin, 20, zpoint);
              }
            } else {
              if (Gx.cmode === 1) {
                m.vabs(this.buf, zpoint);
              } else if (Gx.cmode === 2) {
                m.vfill(zpoint, 0, zpoint.length);
              } else if (Gx.cmode === 3) {
                m.vmov(this.buf, this.skip, zpoint, 1, zpoint.length);
              } else if (Gx.cmode === 4) {
                m.vfill(zpoint, 0, zpoint.length);
              } else if (Gx.cmode === 5) {
                m.vfill(zpoint, 0, zpoint.length);
              } else if (Gx.cmode === 6) {
                m.vlogscale(this.buf, Gx.dbmin, 10, zpoint);
              } else if (Gx.cmode === 7) {
                m.vlogscale(this.buf, Gx.dbmin, 20, zpoint);
              }
            }
            var min2 = zpoint[0];
            var max2 = zpoint[0];
            for (var i = 0; i < zpoint.length; i++) {
              if (zpoint[i] < min2) {
                min2 = zpoint[i];
              }
              if (zpoint[i] > max2) {
                max2 = zpoint[i];
              }
            }
            var zmin, zmax;
            if (Gx.autol === 1) {
              zmin = min2;
              zmax = max2;
            } else if (Gx.autol > 1) {
              var fac = 1 / Math.max(Gx.autol, 1);
              zmin = Gx.zmin * fac + min2 * (1 - fac);
              zmax = Gx.zmax * fac + max2 * (1 - fac);
            } else if (Gx.autol < 0) {
              var fac = 1 / Math.max(5, 1);
              zmin = Gx.zmin * fac + min2 * (1 - fac);
              zmax = Gx.zmax * fac + max2 * (1 - fac);
            }
            if ((Gx.autoz & 1) !== 0) {
              Gx.zmin = zmin;
            }
            if ((Gx.autoz & 2) !== 0) {
              Gx.zmax = zmax;
            }
            if (Gx.p_cuts) {
              if (this.drawmode === "scrolling") {
                var start_write = this.position * this.hcb.subsize;
                var stop_write = start_write + this.hcb.subsize;
                var b = 0;
                for (var i = start_write; i < stop_write; i++) {
                  this.zbuf[i] = zpoint[b];
                  b++;
                }
              }
              if (this.drawmode === "falling") {
                var cut_off = (this.lps - 1) * this.hcb.subsize;
                var tmp = this.zbuf.slice(0, cut_off);
                this.zbuf = [];
                for (var i = 0; i < this.hcb.subsize; i++) {
                  this.zbuf.push(zpoint[i]);
                }
                this.zbuf.push.apply(this.zbuf, tmp);
                tmp = [];
              }
              if (this.drawmode === "rising") {
                var cut_off = this.lps * this.hcb.subsize;
                var tmp = this.zbuf.slice(this.hcb.subsize, cut_off);
                this.zbuf = [];
                this.zbuf.push.apply(this.zbuf, tmp);
                for (var i = 0; i < this.hcb.subsize; i++) {
                  this.zbuf.push(zpoint[i]);
                }
                tmp = [];
              }
            }
            if (this.img) {
              if (this.drawdirection !== "horizontal") {
                mx.update_image_row(Mx, this.img, zpoint, this.position, Gx.zmin, Gx.zmax, this.xcompression);
              } else {
                mx.update_image_col(Mx, this.img, zpoint, this.position, Gx.zmin, Gx.zmax, this.xcompression);
              }
            }
            this.frame += 1;
            if (this.drawmode === "scrolling") {
              this.position = (this.position + 1) % this.lps;
            }
            if (Mx.level === 0) {
              Gx.panymin = this.ymin;
              Gx.panymax = this.ymax;
              Mx.stk[0].ymin = this.ymin;
              Mx.stk[0].ymax = this.ymax;
            }
          }
        },
        get_data: function() {
          var HCB = this.hcb;
          if (!this.buf) {
            if (this.hcb.pipe) {
              this.buf = this.hcb.createArray(null, 0, this.hcb.subsize * this.hcb.spa);
              this.zbuf = new m.PointArray(this.hcb.subsize);
            } else {
              this.buf = this.hcb.createArray(null, 0, this.lps * this.hcb.subsize * this.hcb.spa);
              this.zbuf = new m.PointArray(this.lps * this.hcb.subsize);
            }
          }
          if (!this.hcb.pipe) {
            m.grab(HCB, this.buf, 0, HCB.subsize);
          }
        },
        /**
         * Provisional API
         *
         * @private
         * @param x
         * @param y
         */
        get_z: function(x, y) {
          var ix = Math.floor(x / this.hcb.xdelta);
          var iy = Math.floor(y / this.hcb.ydelta);
          var zidx = iy * this.hcb.subsize + ix;
          return this.zbuf[zidx];
        },
        change_settings: function(settings) {
          var Gx = this.plot._Gx;
          if (settings.subsize) {
            this.hcb.subsize = settings.subsize;
            this.hcb.ape = settings.subsize;
            this.hcb.size = this.hcb.dview.length / (this.hcb.spa * this.hcb.ape);
            this.lps = Math.ceil(this.hcb.size);
            var d = this.hcb.ystart + this.hcb.ydelta * this.lps;
            this.ymin = this.hcb.ymin || Math.min(this.hcb.ystart, d);
            this.ymax = this.hcb.ymax || Math.max(this.hcb.ystart, d);
          }
          if (settings.cmode !== void 0) {
            this.img = void 0;
            if ((Gx.autoz & 1) !== 0) {
              Gx.zmin = void 0;
            }
            if ((Gx.autoz & 2) !== 0) {
              Gx.zmax = void 0;
            }
          }
          if (settings.zmin !== void 0 || settings.zmax !== void 0 || settings.autoz !== void 0) {
            this.img = void 0;
          }
          if (settings.drawmode !== void 0) {
            this.drawmode = settings.drawmode;
          }
          if (settings.drawdirection !== void 0) {
            this.drawdirection = settings.drawdirection;
          }
          if (settings.drawmode !== void 0 || settings.xmin !== void 0 || settings.xmax !== void 0 || settings.xdelta !== void 0 || settings.xstart !== void 0 || settings.drawdirection !== void 0) {
            this.position = 0;
            this.frame = 0;
            if (this.hcb.pipe) {
              this.buf = this.hcb.createArray(null, 0, this.hcb.subsize * this.hcb.spa);
              this.zbuf = new m.PointArray(this.hcb.subsize);
            } else {
              this.buf = this.hcb.createArray(null, 0, this.lps * this.hcb.subsize * this.hcb.spa);
              this.zbuf = new m.PointArray(this.lps * this.hcb.subsize);
            }
            this.img = void 0;
            this.init_axes();
          }
          if (settings.opacity !== void 0) {
            this.opacity = settings.opacity;
          }
          if (settings.p_cuts !== void 0) {
            var p_cuts = Gx.p_cuts;
            if (settings.p_cuts === null) {
              p_cuts = !p_cuts;
            } else {
              p_cuts = settings.p_cuts;
            }
            if (this.hcb.pipe) {
              if (p_cuts) {
                this.buf = this.hcb.createArray(null, 0, this.lps * this.hcb.subsize * this.hcb.spa);
                this.zbuf = new m.PointArray(this.lps * this.hcb.subsize);
              } else {
                this.buf = this.hcb.createArray(null, 0, this.hcb.subsize * this.hcb.spa);
                this.zbuf = new m.PointArray(this.hcb.subsize);
              }
            }
          }
          if (settings.xcmp !== void 0) {
            if (settings.xcmp === "smooth") {
              this.xcompression = 0;
            } else if (settings.xcmp === "avg") {
              this.xcompression = 1;
            } else if (settings.xcmp === "min") {
              this.xcompression = 2;
            } else if (settings.xcmp === "max") {
              this.xcompression = 3;
            } else if (settings.xcmp === "first") {
              this.xcompression = 4;
            } else if (settings.xcmp === "maxabs") {
              this.xcompression = 5;
            } else {
              this.xcompression = settings.xcmp;
            }
          }
          if (settings.name !== void 0) {
            this.name = settings.name;
          }
          if (settings.downscale !== void 0) {
            this.downscale = settings.downscale;
          }
        },
        reload: function(data, hdrmod) {
          if (this.hcb.pipe) {
            throw "reload cannot be used with pipe, use push instead";
          }
          var axis_change = this.hcb.dview.length !== data.length || hdrmod;
          if (hdrmod) {
            for (var k in hdrmod) {
              this.hcb[k] = hdrmod[k];
              if (k === "xstart" || k === "xdelta" | k === "ystart" || k === "ydelta" || k === "subsize") {
                axis_change = true;
              }
            }
          }
          if (Array.isArray(data) && Array.isArray(data[0])) {
            this.hcb.type = 2e3;
            this.hcb["class"] = 2;
            this.hcb.subsize = data[0].length;
            this.hcb.size = data.length;
            axis_change = true;
          }
          this.hcb.setData(data);
          this.init(this.hcb);
          this.img = null;
          this.buf = null;
          var xmin = this.xmin;
          var xmax = this.xmax;
          if (axis_change) {
            var d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
            this.xmin = Math.min(this.hcb.xstart, d);
            this.xmax = Math.max(this.hcb.xstart, d);
            this.xdelta = this.hcb.xdelta;
            this.xstart = this.hcb.xstart;
            xmin = void 0;
            xmax = void 0;
          }
          return {
            xmin,
            xmax
          };
        },
        push: function(data, hdrmod, sync) {
          var Gx = this.plot._Gx;
          var rescale = false;
          var timestamp = null;
          if (hdrmod) {
            if (hdrmod.timestamp) {
              timestamp = hdrmod.timestamp;
              delete hdrmod["timestamp"];
            }
            if (hdrmod.subsize && hdrmod.subsize !== this.hcb.subsize) {
              this.hcb.subsize = hdrmod.subsize;
              if (this.hcb.pipe && !Gx.p_cuts) {
                this.buf = this.hcb.createArray(null, 0, this.hcb.subsize * this.hcb.spa);
                this.zbuf = new m.PointArray(this.hcb.subsize);
                this.img = void 0;
              } else {
                this.buf = this.hcb.createArray(null, 0, this.lps * this.hcb.subsize * this.hcb.spa);
                this.zbuf = new m.PointArray(this.lps * this.hcb.subsize);
                this.img = void 0;
              }
              rescale = true;
            }
            for (var k in hdrmod) {
              if (this.hcb[k] !== hdrmod[k]) {
                this.hcb[k] = hdrmod[k];
                if (k === "type") {
                  this.hcb["class"] = hdrmod[k] / 1e3;
                }
                rescale = true;
              }
            }
            if (hdrmod.lps) {
              this.lps = hdrmod.lps;
            }
            if (rescale) {
              var d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
              this.xmin = Math.min(this.hcb.xstart, d);
              this.xmax = Math.max(this.hcb.xstart, d);
              this.xdelta = this.hcb.xdelta;
              this.xstart = this.hcb.xstart;
              this.ystart = this.hcb.ystart;
              this.ydelta = this.hcb.ydelta;
              var d = this.hcb.ystart + this.hcb.ydelta * this.lps;
              this.ymin = Math.min(this.hcb.ystart, d);
              this.ymax = Math.max(this.hcb.ystart, d);
            }
          }
          if (this.hcb.yunits === 1 || this.hcb.yunits === 4) {
            if (!this.hcb["timecode"] && timestamp) {
              this.hcb.timecode = m.j1970toj1950(timestamp);
              this.hcb.ystart = 0;
              rescale = true;
            } else {
            }
          }
          if (data.length > 0) {
            m.filad(this.hcb, data, sync);
          }
          return rescale;
        },
        get_pan_bounds: function(view) {
          let prep = this.prep();
          if (prep) {
            return {
              num: prep.num,
              xmin: this.xmin,
              xmax: this.xmax,
              ymin: this.ymin,
              ymax: this.ymax
            };
          } else {
            return {
              num: 0
            };
          }
        },
        prep: function(xmin, xmax) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var npts = this.lps;
          var skip = this.skip;
          var qmin = this.xmin;
          var qmax = this.xmax;
          var n1, n2;
          var xsize = this.hcb.subsize;
          if (this.xcompression > 0) {
            if (this.drawdirection !== "horizontal") {
              xsize = Math.min(this.hcb.subsize, Math.ceil(Mx.r - Mx.l));
            } else {
              xsize = Math.min(this.hcb.subsize, Math.ceil(Mx.t - Mx.b));
            }
          }
          this.get_data();
          if (!this.hcb.pipe) {
            if (Gx.cmode === 5 || this.xsub > 0) {
            } else if (npts > 0) {
              var xstart = this.xstart;
              var xdelta = this.xdelta;
              var d = npts;
              if (Gx.index) {
                n1 = 0;
                n2 = npts - 1;
              } else if (xdelta >= 0) {
                n1 = Math.max(1, Math.min(d, Math.round((xmin - xstart) / xdelta))) - 1;
                n2 = Math.max(1, Math.min(d, Math.round((xmax - xstart) / xdelta) + 2)) - 1;
              } else {
                n1 = Math.max(1, Math.min(d, Math.round((xmax - xstart) / xdelta) - 1)) - 1;
                n2 = Math.max(1, Math.min(d, Math.round((xmin - xstart) / xdelta) + 2)) - 1;
              }
              npts = n2 - n1 + 1;
              if (npts < 0) {
                m.log.debug("Nothing to plot");
                npts = 0;
              }
            }
            if (npts <= 0) {
              m.log.debug("Nothing to plot");
              return;
            }
            if (Gx.cmode === 5 || this.ysub > 0) {
            } else if (npts > 0) {
              var ystart = this.ystart;
              var ydelta = this.ydelta;
              var d = npts;
              if (Gx.index) {
                n1 = 0;
                n2 = npts - 1;
              } else if (ydelta >= 0) {
                n1 = Math.max(1, Math.min(d, Math.round((xmin - ystart) / ydelta))) - 1;
                n2 = Math.max(1, Math.min(d, Math.round((xmax - ystart) / ydelta) + 2)) - 1;
              } else {
                n1 = Math.max(1, Math.min(d, Math.round((xmax - ystart) / ydelta) - 1)) - 1;
                n2 = Math.max(1, Math.min(d, Math.round((xmin - ystart) / ydelta) + 2)) - 1;
              }
              npts = n2 - n1 + 1;
              if (npts < 0) {
                m.log.debug("Nothing to plot");
                npts = 0;
              }
            }
            if (this.cx) {
              if (Gx.cmode === 1) {
                m.cvmag(this.buf, this.zbuf, this.zbuf.length);
              } else if (Gx.cmode === 2) {
                if (Gx.plab === 25) {
                  m.cvpha(this.buf, this.zbuf, this.zbuf.length);
                  m.vsmul(this.zbuf, 1 / (2 * Math.PI), this.zbuf, this.zbuf.length);
                } else if (Gx.plab !== 24) {
                  m.cvpha(this.buf, this.zbuf, this.zbuf.length);
                } else {
                  m.cvphad(this.buf, this.zbuf, this.zbuf.length);
                }
              } else if (Gx.cmode === 3) {
                m.vmov(this.buf, this.skip, this.zbuf, 1, this.zbuf.length);
              } else if (Gx.cmode === 4) {
                m.vmov(this.buf.subarray(1), this.skip, this.zbuf, 1, this.zbuf.length);
              } else if (Gx.cmode === 5) {
                m.vfill(this.zbuf, 0, this.zbuf.length);
              } else if (Gx.cmode === 6) {
                m.cvmag2logscale(this.buf, Gx.dbmin, 10, this.zbuf);
              } else if (Gx.cmode === 7) {
                m.cvmag2logscale(this.buf, Gx.dbmin, 20, this.zbuf);
              }
            } else {
              if (Gx.cmode === 1) {
                m.vabs(this.buf, this.zbuf);
              } else if (Gx.cmode === 2) {
                m.vfill(this.zbuf, 0, this.zbuf.length);
              } else if (Gx.cmode === 3) {
                m.vmov(this.buf, this.skip, this.zbuf, 1, this.zbuf.length);
              } else if (Gx.cmode === 4) {
                m.vfill(this.zbuf, 0, this.zbuf.length);
              } else if (Gx.cmode === 5) {
                m.vfill(this.zbuf, 0, this.zbuf.length);
              } else if (Gx.cmode === 6) {
                m.vlogscale(this.buf, Gx.dbmin, 10, this.zbuf);
              } else if (Gx.cmode === 7) {
                m.vlogscale(this.buf, Gx.dbmin, 20, this.zbuf);
              }
            }
            var zpoint = this.zbuf;
            var min2 = 0;
            var max2 = 0;
            if (Gx.autol <= 0 || this.hcb.pipe) {
              if (zpoint.length > 0) {
                min2 = zpoint[0];
                max2 = zpoint[0];
                for (var i = 0; i < zpoint.length; i++) {
                  if (i / this.xframe >= this.lpb) {
                    break;
                  }
                  if (zpoint[i] < min2) {
                    min2 = zpoint[i];
                  }
                  if (zpoint[i] > max2) {
                    max2 = zpoint[i];
                  }
                }
              }
              if ((Gx.autoz & 1) !== 0) {
                if (Gx.zmin !== void 0) {
                  Gx.zmin = Math.min(Gx.zmin, min2);
                } else {
                  Gx.zmin = min2;
                }
              }
              if ((Gx.autoz & 2) !== 0) {
                if (Gx.zmax !== void 0) {
                  Gx.zmax = Math.min(Gx.zmax, max2);
                } else {
                  Gx.zmax = max2;
                }
              }
              this.img = mx.create_image(
                Mx,
                this.zbuf,
                this.hcb.subsize,
                xsize,
                this.lps,
                Gx.zmin + Gx.zoff,
                Gx.zmax + Gx.zoff,
                this.xcompression,
                this.drawdirection
              );
            } else {
              var nny = this.hcb.size;
              var fac = 1 / Math.max(Gx.autol, 1);
              if (!this.img) {
                this.img = mx.create_image(
                  Mx,
                  this.zbuf,
                  this.hcb.subsize,
                  xsize,
                  this.lps,
                  Gx.zmin + Gx.zoff,
                  Gx.zmax + Gx.zoff,
                  this.drawdirection
                );
              }
              Gx.zmin = 0;
              Gx.zmax = 0;
              if (zpoint.length > 0) {
                for (var yy = 0; yy < nny; yy++) {
                  var noff = yy * this.xframe;
                  var min2 = zpoint[noff];
                  var max2 = zpoint[noff];
                  for (var i = 0; i < this.xframe; i++) {
                    min2 = Math.min(zpoint[noff + i], min2);
                    max2 = Math.max(zpoint[noff + i], max2);
                  }
                  if (Gx.autoz !== 2 && min2 !== void 0) {
                    Gx.zmin = min2 * fac + Gx.zmin * (1 - fac);
                  }
                  if (Gx.autoz !== 1 && max2 !== void 0) {
                    Gx.zmax = max2 * fac + Gx.zmax * (1 - fac);
                  }
                  mx.update_image_row(
                    Mx,
                    this.img,
                    zpoint.subarray(noff, noff + this.xframe),
                    yy,
                    Gx.zmin,
                    Gx.zmax
                  );
                }
              }
            }
          } else {
            if (!this.img) {
              if (Gx.zmin === void 0) {
                Gx.zmin = 0;
              }
              if (Gx.zmax === void 0) {
                Gx.zmax = 0;
              }
              this.img = mx.create_image(
                Mx,
                null,
                this.hcb.subsize,
                xsize,
                this.lps,
                Gx.zmin + Gx.zoff,
                Gx.zmax + Gx.zoff,
                this.xcompression,
                this.drawdirection
              );
            }
          }
          this.img.cmode = Gx.cmode;
          this.img.cmap = Gx.cmap;
          this.img.origin = Mx.origin;
          if (this.hcb.pipe && this.frame < this.lps) {
            var imgd = new Uint32Array(this.img);
            if (this.drawdirection !== "horizontal") {
              if (this.drawmode === "rising") {
                for (var i = 0; i < imgd.length - this.frame * xsize; i++) {
                  imgd[i] = 0;
                }
              } else {
                for (var i = this.frame * xsize; i < imgd.length; i++) {
                  imgd[i] = 0;
                }
              }
            } else {
              for (var j = this.frame; j < this.lps; j++) {
                for (var i = 0; i < this.img.height; i++) {
                  imgd[i * this.img.width + j] = 0;
                }
              }
            }
          }
          return {
            num: npts,
            panxmin: this.xmin,
            panxmax: this.xmax,
            panymin: this.ymin,
            panymax: this.ymax
          };
        },
        xCutData: function(ypos, zData) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var height = this.lps;
          var width = this.xframe;
          var i;
          if (this.hcb.pipe && !Gx.p_cuts) {
            return null;
          }
          var x_cut_data;
          if (this.drawdirection !== "horizontal") {
            var row;
            if (!this.hcb.pipe) {
              row = Math.floor((ypos - this.ystart) / this.ydelta);
            } else {
              row = Math.floor(height * (Mx.ypos - Mx.t) / (Mx.b - Mx.t));
            }
            if (row < 0 || row > this.lps) {
              return null;
            }
            var start = row * width;
            var finish = start + width;
            if (zData || this.hcb.pipe) {
              x_cut_data = this.zbuf.slice(start, finish);
            } else {
              x_cut_data = this.buf.slice(start, finish);
            }
          } else {
            x_cut_data = [];
            var col = Math.round((ypos - this.ystart) / this.ydelta);
            for (i = col; i < width * height; i += width) {
              if (zData || this.hcb.pipe) {
                x_cut_data.push(this.zbuf[i]);
              } else {
                x_cut_data.push(this.buf[i]);
              }
            }
          }
          return x_cut_data;
        },
        /**
         * Display an xCut
         *
         * @param ypos
         *     the y-position to extract the x-cut, leave undefined to
         *     leave xCut
         */
        xCut: function(ypos) {
          var Mx = this.plot._Mx;
          var Gx = this.plot._Gx;
          if (ypos !== void 0) {
            this.cut_stash = {};
            this.cut_stash.ylabel = Gx.ylabel;
            this.cut_stash.xlabel = Gx.xlabel;
            this.cut_stash.level = Mx.level;
            this.cut_stash.stk = JSON.parse(JSON.stringify(Mx.stk));
            this.cut_stash.panymin = Gx.panymin;
            this.cut_stash.panymax = Gx.panymax;
            this.cut_stash.panxmin = Gx.panxmin;
            this.cut_stash.panxmax = Gx.panxmax;
            var x_cut_data = this.xCutData(ypos);
            if (!x_cut_data) {
              return;
            }
            this.old_drawmode = this.drawmode;
            this.old_autol = Gx.autol;
            this.plot.change_settings({
              drawmode: "undefined",
              autol: -1
            });
            var cx = Gx.lyr.length > 0 && this.cx;
            if (Gx.cmode === 1) {
              Gx.ylabel = m.UNITS[28][0];
            } else if (Gx.cmode === 2) {
              Gx.ylabel = Gx.plab;
            } else if (Gx.cmode === 3 && cx) {
              Gx.ylabel = m.UNITS[21][0];
            } else if (Gx.cmode === 4) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 5) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 6) {
              Gx.ylabel = m.UNITS[26][0];
            } else if (Gx.cmode === 7) {
              Gx.ylabel = m.UNITS[27][0];
            } else {
              Gx.ylabel = "Intensity";
            }
            if (m.UNITS[Gx.xlab][0] !== "None" && m.UNITS[Gx.xlab][0] !== "Unknown") {
              Gx.xlabel = m.UNITS[Gx.xlab][0];
            } else {
              Gx.xlabel = "Frequency";
            }
            Gx.xlabel += "    CURRENTLY IN X_CUT MODE";
            Mx.origin = 1;
            this.xcut_layer = this.plot.overlay_array(x_cut_data, {
              xstart: this.xstart,
              xdelta: this.xdelta
            }, {
              name: "x_cut_data",
              line: 3
            });
            var xcut_lyrn = this.plot.get_lyrn(this.xcut_layer);
            for (var i = 0; i < Gx.lyr.length; i++) {
              if (i !== xcut_lyrn) {
                Gx.lyr[i].display = !Gx.lyr[i].display;
              }
            }
            Gx.x_cut_press_on = true;
            var mxmn = m.vmxmn(x_cut_data, this.xframe);
            var ymax = mxmn.smax;
            var ymin = mxmn.smin;
            var yran = ymax - ymin;
            if (yran < 0) {
              ymax = ymin;
              ymin = ymax + yran;
              yran = -yran;
            }
            if (yran <= 1e-20) {
              ymin = ymin - 1;
              ymax = ymax + 1;
            } else {
              ymin = ymin - 0.02 * yran;
              ymax = ymax + 0.02 * yran;
            }
            Gx.panymin = mxmn.smin;
            Gx.panymax = mxmn.smax;
            for (var h = 1; h < Mx.level + 1; h++) {
              Mx.stk[h].ymin = ymin;
              Mx.stk[h].ymax = ymax;
              Mx.stk[h].yscl = (Mx.stk[h].ymax - Mx.stk[h].ymin) / (Mx.b - Mx.t);
            }
            this.plot.rescale();
          } else if (Gx.x_cut_press_on) {
            Gx.x_cut_press_on = false;
            for (var h = 0; h < Gx.lyr.length; h++) {
              if (h !== this.xcut_layer) {
                Gx.lyr[h].display = !Gx.lyr[h].display;
              }
              this.plot.deoverlay(this.xcut_layer);
              Gx.xlabel = this.cut_stash.xlabel;
              Gx.ylabel = this.cut_stash.ylabel;
              Mx.level = this.cut_stash.level;
              Mx.stk = JSON.parse(JSON.stringify(this.cut_stash.stk));
              Gx.panymin = this.cut_stash.panymin;
              Gx.panymax = this.cut_stash.panymax;
              Gx.panxmin = this.cut_stash.panxmin;
              Gx.panxmax = this.cut_stash.panxmax;
              this.cut_stash = void 0;
              this.plot.rescale();
              this.plot.refresh();
              this.xcut_layer = void 0;
              this.plot.change_settings({
                drawmode: this.old_drawmode,
                autol: this.old_autol
              });
            }
          }
        },
        yCutData: function(xpos, zData) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var height = this.lps;
          var width = this.xframe;
          var i = 0;
          if (this.hcb.pipe && !Gx.p_cuts) {
            return null;
          }
          var y_cut_data;
          if (this.drawdirection !== "horizontal") {
            y_cut_data = [];
            var col;
            if (!this.hcb.pipe || zData) {
              col = Math.floor((xpos - this.xstart) / this.xdelta);
              if (zData) {
                for (i = col; i < width * height; i += width) {
                  y_cut_data.push(this.zbuf[i]);
                }
              } else {
                for (i = col; i < width * height; i += width) {
                  y_cut_data.push(this.buf[i]);
                }
              }
            } else {
              col = Math.floor(width * (Mx.xpos - Mx.l) / (Mx.r - Mx.l));
              for (i = col; i < width * height; i += width) {
                y_cut_data.push(this.zbuf[i]);
              }
            }
          } else {
            var row = Math.round((xpos - this.xstart) / this.xdelta);
            if (row < 0 || row > this.lps) {
              return;
            }
            var start = row * width;
            var finish = start + width;
            if (!this.hcb.pipe || zData) {
              y_cut_data = this.zbuf.slice(start, finish);
            } else {
              y_cut_data = this.buf.slice(start, finish);
            }
          }
          return y_cut_data;
        },
        /**
         * Display an yCut
         *
         * @param xpos
         *     the x-position to extract the y-cut, leave undefined to
         *     leave yCut
         */
        yCut: function(xpos) {
          var Mx = this.plot._Mx;
          var Gx = this.plot._Gx;
          if (xpos !== void 0) {
            this.cut_stash = {};
            this.cut_stash.xlabel = Gx.xlabel;
            this.cut_stash.ylabel = Gx.ylabel;
            this.cut_stash.level = Mx.level;
            this.cut_stash.stk = JSON.parse(JSON.stringify(Mx.stk));
            this.cut_stash.ymax = Mx.stk[Mx.level].ymax;
            this.cut_stash.panymin = Gx.panymin;
            this.cut_stash.panymax = Gx.panymax;
            this.cut_stash.panxmin = Gx.panxmin;
            this.cut_stash.panxmax = Gx.panxmax;
            var y_cut_data = this.yCutData(xpos);
            this.old_drawmode = this.drawmode;
            this.old_autol = Gx.autol;
            this.plot.change_settings({
              drawmode: "undefined",
              autol: -1
            });
            var cx = Gx.lyr.length > 0 && this.cx;
            if (Gx.cmode === 1) {
              Gx.ylabel = m.UNITS[28][0];
            } else if (Gx.cmode === 2) {
              Gx.ylabel = Gx.plab;
            } else if (Gx.cmode === 3 && cx) {
              Gx.ylabel = m.UNITS[21][0];
            } else if (Gx.cmode === 4) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 5) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 6) {
              Gx.ylabel = m.UNITS[26][0];
            } else if (Gx.cmode === 7) {
              Gx.ylabel = m.UNITS[27][0];
            } else {
              Gx.ylabel = "Intensity";
            }
            if (m.UNITS[Gx.ylab][0] !== "None" && m.UNITS[Gx.ylab][0] !== "Unknown") {
              Gx.xlabel = m.UNITS[Gx.ylab][0];
            } else {
              Gx.xlabel = "Time";
            }
            Gx.xlabel += "    CURRENTLY IN Y_CUT MODE";
            Mx.origin = 1;
            this.ycut_layer = this.plot.overlay_array(y_cut_data, {
              xstart: this.ystart,
              xdelta: this.ydelta
            }, {
              name: "y_cut_data",
              line: 3
            });
            var ycut_lyrn = this.plot.get_lyrn(this.ycut_layer);
            for (var k = 0; k < Gx.lyr.length; k++) {
              if (k !== ycut_lyrn) {
                Gx.lyr[k].display = !Gx.lyr[k].display;
              }
            }
            Gx.y_cut_press_on = true;
            var mxmn = m.vmxmn(y_cut_data, this.lps);
            var ymax = mxmn.smax;
            var ymin = mxmn.smin;
            var yran = ymax - ymin;
            if (yran < 0) {
              ymax = ymin;
              ymin = ymax + yran;
              yran = -yran;
            }
            if (yran <= 1e-20) {
              ymin = ymin - 1;
              ymax = ymax + 1;
            } else {
              ymin = ymin - 0.02 * yran;
              ymax = ymax + 0.02 * yran;
            }
            Gx.panymin = mxmn.smin;
            Gx.panymax = mxmn.smax;
            for (var h = 1; h < Mx.level + 1; h++) {
              Mx.stk[h].xmin = Mx.stk[h].ymin;
              Mx.stk[h].xmax = Mx.stk[h].ymax;
              Mx.stk[h].xscl = (Mx.stk[h].xmax - Mx.stk[h].xmin) / (Mx.r - Mx.t);
              Mx.stk[h].ymin = ymin;
              Mx.stk[h].ymax = ymax;
              Mx.stk[h].yscl = (Mx.stk[h].ymax - Mx.stk[h].ymin) / (Mx.b - Mx.t);
            }
            this.plot.rescale();
          } else if (Gx.y_cut_press_on) {
            Gx.y_cut_press_on = false;
            for (var j = 0; j < Gx.lyr.length; j++) {
              if (j !== this.ycut_layer) {
                Gx.lyr[j].display = !Gx.lyr[j].display;
              }
              this.plot.deoverlay(this.ycut_layer);
              Gx.xlabel = this.cut_stash.xlabel;
              Gx.ylabel = this.cut_stash.ylabel;
              Mx.level = this.cut_stash.level;
              Mx.stk = JSON.parse(JSON.stringify(this.cut_stash.stk));
              Gx.panymin = this.cut_stash.panymin;
              Gx.panymax = this.cut_stash.panymax;
              Gx.panxmin = this.cut_stash.panxmin;
              Gx.panxmax = this.cut_stash.panxmax;
              this.cut_stash = void 0;
              this.plot.rescale();
              this.plot.refresh();
              this.ycut_layer = void 0;
              this.plot.change_settings({
                drawmode: this.old_drawmode,
                autol: this.old_autol
              });
            }
          }
        },
        draw: function() {
          var Mx = this.plot._Mx;
          var Gx = this.plot._Gx;
          var HCB = this.hcb;
          if (this.hcb.pipe && this.img) {
            var lps;
            if (this.drawdirection !== "horizontal") {
              lps = this.hcb.lps || Math.ceil(Math.max(1, Mx.b - Mx.t));
            } else {
              lps = this.lps;
            }
            if (lps !== this.lps && this.buf) {
              var lps_delta = lps - this.lps;
              this.lps = lps;
              if (this.position >= this.lps) {
                this.position = 0;
              }
              if (this.drawmode === "scrolling") {
                if (this.drawdirection !== "horizontal") {
                  var d = HCB.ystart + HCB.ydelta * this.lps;
                  this.ymin = Math.min(HCB.ystart, d);
                  this.ymax = Math.max(HCB.ystart, d);
                  this.img = mx.resize_image_height(Mx, this.img, this.lps);
                }
              } else if (this.drawmode === "falling") {
                this.ymax = this.ymin + HCB.ydelta * this.lps;
                this.img = mx.resize_image_height(Mx, this.img, this.lps);
              } else if (this.drawmode === "rising") {
                this.ymin = this.ymax - HCB.ydelta * this.lps;
                if (lps_delta > 0) {
                  this.img = mx.resize_image_height(Mx, this.img, this.lps);
                  mx.shift_image_rows(Mx, this.img, lps_delta, true);
                } else {
                  mx.shift_image_rows(Mx, this.img, lps_delta, true);
                  this.img = mx.resize_image_height(Mx, this.img, this.lps);
                }
              }
              this.plot.rescale();
            }
          }
          var xmin = Math.max(this.xmin, Mx.stk[Mx.level].xmin);
          var xmax = Math.min(this.xmax, Mx.stk[Mx.level].xmax);
          if (xmin >= xmax) {
            Gx.panxmin = Math.min(Gx.panxmin, this.xmin);
            Gx.panxmax = Math.max(Gx.panxmax, this.xmax);
            return;
          }
          var ymin = Math.max(this.ymin, Mx.stk[Mx.level].ymin);
          var ymax = Math.min(this.ymax, Mx.stk[Mx.level].ymax);
          var w = Math.abs(xmax - xmin) + 1;
          var h = Math.abs(ymax - ymin) + 1;
          w = Math.floor(w / HCB.xdelta);
          h = Math.floor(h / HCB.ydelta);
          w = Math.min(w, HCB.subsize);
          h = Math.min(h, HCB.size);
          var ul = mx.real_to_pixel(Mx, xmin, ymin);
          var lr = mx.real_to_pixel(Mx, xmax, ymax);
          var iw = lr.x - ul.x;
          var ih = lr.y - ul.y;
          var rx = iw / w;
          var ry = ih / h;
          Gx.xe = Math.max(1, Math.round(rx));
          Gx.ye = Math.max(1, Math.round(ry));
          if (!this.img || !this.buf || Gx.cmode !== this.img.cmode || Mx.origin !== this.img.origin) {
            this.prep(xmin, xmax);
          }
          if (this.img) {
            mx.draw_image(Mx, this.img, this.xmin, this.ymin, this.xmax, this.ymax, this.opacity, Gx.rasterSmoothing, this.downscale);
          }
          if (this.position !== null && this.drawmode === "scrolling") {
            var pnt;
            if (this.drawdirection !== "horizontal") {
              pnt = mx.real_to_pixel(Mx, 0, this.position * this.ydelta);
              if (pnt.y > Mx.t && pnt.y < Mx.b) {
                mx.draw_line(Mx, "white", Mx.l, pnt.y, Mx.r, pnt.y);
              }
            } else {
              pnt = mx.real_to_pixel(Mx, this.position * this.xdelta, 0);
              if (pnt.x > Mx.l && pnt.x < Mx.r) {
                mx.draw_line(Mx, "white", pnt.x, Mx.t, pnt.x, Mx.b);
              }
            }
          }
        }
      };
      Layer2D.overlay = function(plot, hcb, layerOptions) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        hcb.buf_type = "D";
        if (!hcb.ystart) {
          hcb.ystart = 0;
        }
        if (!hcb.ydelta) {
          hcb.ydelta = 1;
        }
        var layer = new Layer2D(plot);
        layer.init(hcb);
        if (hcb.file_name) {
          layer.name = m.trim_name(hcb.file_name);
        } else {
          layer.name = "layer_" + Gx.lyr.length;
        }
        layer.change_settings(layerOptions);
        for (var layerOption in layerOptions) {
          if (layer[layerOption] !== void 0) {
            layer[layerOption] = layerOptions[layerOption];
          }
        }
        var layers = [];
        if (plot.add_layer(layer)) {
          layers.push(layer);
        }
        return layers;
      };
      module.exports = Layer2D;
    })();
  }
});

// node_modules/events/events.js
var require_events = __commonJS({
  "node_modules/events/events.js"(exports, module) {
    function EventEmitter() {
      this._events = this._events || {};
      this._maxListeners = this._maxListeners || void 0;
    }
    module.exports = EventEmitter;
    EventEmitter.EventEmitter = EventEmitter;
    EventEmitter.prototype._events = void 0;
    EventEmitter.prototype._maxListeners = void 0;
    EventEmitter.defaultMaxListeners = 10;
    EventEmitter.prototype.setMaxListeners = function(n) {
      if (!isNumber(n) || n < 0 || isNaN(n))
        throw TypeError("n must be a positive number");
      this._maxListeners = n;
      return this;
    };
    EventEmitter.prototype.emit = function(type) {
      var er, handler, len, args, i, listeners;
      if (!this._events)
        this._events = {};
      if (type === "error") {
        if (!this._events.error || isObject2(this._events.error) && !this._events.error.length) {
          er = arguments[1];
          if (er instanceof Error) {
            throw er;
          } else {
            var err = new Error('Uncaught, unspecified "error" event. (' + er + ")");
            err.context = er;
            throw err;
          }
        }
      }
      handler = this._events[type];
      if (isUndefined2(handler))
        return false;
      if (isFunction2(handler)) {
        switch (arguments.length) {
          // fast cases
          case 1:
            handler.call(this);
            break;
          case 2:
            handler.call(this, arguments[1]);
            break;
          case 3:
            handler.call(this, arguments[1], arguments[2]);
            break;
          // slower
          default:
            args = Array.prototype.slice.call(arguments, 1);
            handler.apply(this, args);
        }
      } else if (isObject2(handler)) {
        args = Array.prototype.slice.call(arguments, 1);
        listeners = handler.slice();
        len = listeners.length;
        for (i = 0; i < len; i++)
          listeners[i].apply(this, args);
      }
      return true;
    };
    EventEmitter.prototype.addListener = function(type, listener) {
      var m;
      if (!isFunction2(listener))
        throw TypeError("listener must be a function");
      if (!this._events)
        this._events = {};
      if (this._events.newListener)
        this.emit(
          "newListener",
          type,
          isFunction2(listener.listener) ? listener.listener : listener
        );
      if (!this._events[type])
        this._events[type] = listener;
      else if (isObject2(this._events[type]))
        this._events[type].push(listener);
      else
        this._events[type] = [this._events[type], listener];
      if (isObject2(this._events[type]) && !this._events[type].warned) {
        if (!isUndefined2(this._maxListeners)) {
          m = this._maxListeners;
        } else {
          m = EventEmitter.defaultMaxListeners;
        }
        if (m && m > 0 && this._events[type].length > m) {
          this._events[type].warned = true;
          console.error(
            "(node) warning: possible EventEmitter memory leak detected. %d listeners added. Use emitter.setMaxListeners() to increase limit.",
            this._events[type].length
          );
          if (typeof console.trace === "function") {
            console.trace();
          }
        }
      }
      return this;
    };
    EventEmitter.prototype.on = EventEmitter.prototype.addListener;
    EventEmitter.prototype.once = function(type, listener) {
      if (!isFunction2(listener))
        throw TypeError("listener must be a function");
      var fired = false;
      function g() {
        this.removeListener(type, g);
        if (!fired) {
          fired = true;
          listener.apply(this, arguments);
        }
      }
      g.listener = listener;
      this.on(type, g);
      return this;
    };
    EventEmitter.prototype.removeListener = function(type, listener) {
      var list, position, length, i;
      if (!isFunction2(listener))
        throw TypeError("listener must be a function");
      if (!this._events || !this._events[type])
        return this;
      list = this._events[type];
      length = list.length;
      position = -1;
      if (list === listener || isFunction2(list.listener) && list.listener === listener) {
        delete this._events[type];
        if (this._events.removeListener)
          this.emit("removeListener", type, listener);
      } else if (isObject2(list)) {
        for (i = length; i-- > 0; ) {
          if (list[i] === listener || list[i].listener && list[i].listener === listener) {
            position = i;
            break;
          }
        }
        if (position < 0)
          return this;
        if (list.length === 1) {
          list.length = 0;
          delete this._events[type];
        } else {
          list.splice(position, 1);
        }
        if (this._events.removeListener)
          this.emit("removeListener", type, listener);
      }
      return this;
    };
    EventEmitter.prototype.removeAllListeners = function(type) {
      var key, listeners;
      if (!this._events)
        return this;
      if (!this._events.removeListener) {
        if (arguments.length === 0)
          this._events = {};
        else if (this._events[type])
          delete this._events[type];
        return this;
      }
      if (arguments.length === 0) {
        for (key in this._events) {
          if (key === "removeListener") continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = {};
        return this;
      }
      listeners = this._events[type];
      if (isFunction2(listeners)) {
        this.removeListener(type, listeners);
      } else if (listeners) {
        while (listeners.length)
          this.removeListener(type, listeners[listeners.length - 1]);
      }
      delete this._events[type];
      return this;
    };
    EventEmitter.prototype.listeners = function(type) {
      var ret;
      if (!this._events || !this._events[type])
        ret = [];
      else if (isFunction2(this._events[type]))
        ret = [this._events[type]];
      else
        ret = this._events[type].slice();
      return ret;
    };
    EventEmitter.prototype.listenerCount = function(type) {
      if (this._events) {
        var evlistener = this._events[type];
        if (isFunction2(evlistener))
          return 1;
        else if (evlistener)
          return evlistener.length;
      }
      return 0;
    };
    EventEmitter.listenerCount = function(emitter, type) {
      return emitter.listenerCount(type);
    };
    function isFunction2(arg) {
      return typeof arg === "function";
    }
    function isNumber(arg) {
      return typeof arg === "number";
    }
    function isObject2(arg) {
      return typeof arg === "object" && arg !== null;
    }
    function isUndefined2(arg) {
      return arg === void 0;
    }
  }
});

// node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS({
  "node_modules/inherits/inherits_browser.js"(exports, module) {
    if (typeof Object.create === "function") {
      module.exports = function inherits(ctor2, superCtor) {
        if (superCtor) {
          ctor2.super_ = superCtor;
          ctor2.prototype = Object.create(superCtor.prototype, {
            constructor: {
              value: ctor2,
              enumerable: false,
              writable: true,
              configurable: true
            }
          });
        }
      };
    } else {
      module.exports = function inherits(ctor2, superCtor) {
        if (superCtor) {
          ctor2.super_ = superCtor;
          var TempCtor = function() {
          };
          TempCtor.prototype = superCtor.prototype;
          ctor2.prototype = new TempCtor();
          ctor2.prototype.constructor = ctor2;
        }
      };
    }
  }
});

// node_modules/lru/index.js
var require_lru = __commonJS({
  "node_modules/lru/index.js"(exports, module) {
    var events = require_events();
    var inherits = require_inherits_browser();
    module.exports = LRU;
    function LRU(opts) {
      if (!(this instanceof LRU)) return new LRU(opts);
      if (typeof opts === "number") opts = { max: opts };
      if (!opts) opts = {};
      events.EventEmitter.call(this);
      this.cache = {};
      this.head = this.tail = null;
      this.length = 0;
      this.max = opts.max || 1e3;
      this.maxAge = opts.maxAge || 0;
    }
    inherits(LRU, events.EventEmitter);
    Object.defineProperty(LRU.prototype, "keys", {
      get: function() {
        return Object.keys(this.cache);
      }
    });
    LRU.prototype.clear = function() {
      this.cache = {};
      this.head = this.tail = null;
      this.length = 0;
    };
    LRU.prototype.remove = function(key) {
      if (typeof key !== "string") key = "" + key;
      if (!this.cache.hasOwnProperty(key)) return;
      var element = this.cache[key];
      delete this.cache[key];
      this._unlink(key, element.prev, element.next);
      return element.value;
    };
    LRU.prototype._unlink = function(key, prev, next) {
      this.length--;
      if (this.length === 0) {
        this.head = this.tail = null;
      } else {
        if (this.head === key) {
          this.head = prev;
          this.cache[this.head].next = null;
        } else if (this.tail === key) {
          this.tail = next;
          this.cache[this.tail].prev = null;
        } else {
          this.cache[prev].next = next;
          this.cache[next].prev = prev;
        }
      }
    };
    LRU.prototype.peek = function(key) {
      if (!this.cache.hasOwnProperty(key)) return;
      var element = this.cache[key];
      if (!this._checkAge(key, element)) return;
      return element.value;
    };
    LRU.prototype.set = function(key, value) {
      if (typeof key !== "string") key = "" + key;
      var element;
      if (this.cache.hasOwnProperty(key)) {
        element = this.cache[key];
        element.value = value;
        if (this.maxAge) element.modified = Date.now();
        if (key === this.head) return value;
        this._unlink(key, element.prev, element.next);
      } else {
        element = { value, modified: 0, next: null, prev: null };
        if (this.maxAge) element.modified = Date.now();
        this.cache[key] = element;
        if (this.length === this.max) this.evict();
      }
      this.length++;
      element.next = null;
      element.prev = this.head;
      if (this.head) this.cache[this.head].next = key;
      this.head = key;
      if (!this.tail) this.tail = key;
      return value;
    };
    LRU.prototype._checkAge = function(key, element) {
      if (this.maxAge && Date.now() - element.modified > this.maxAge) {
        this.remove(key);
        this.emit("evict", { key, value: element.value });
        return false;
      }
      return true;
    };
    LRU.prototype.get = function(key) {
      if (typeof key !== "string") key = "" + key;
      if (!this.cache.hasOwnProperty(key)) return;
      var element = this.cache[key];
      if (!this._checkAge(key, element)) return;
      if (this.head !== key) {
        if (key === this.tail) {
          this.tail = element.next;
          this.cache[this.tail].prev = null;
        } else {
          this.cache[element.prev].next = element.next;
        }
        this.cache[element.next].prev = element.prev;
        this.cache[this.head].next = key;
        element.prev = this.head;
        element.next = null;
        this.head = key;
      }
      return element.value;
    };
    LRU.prototype.evict = function() {
      if (!this.tail) return;
      var key = this.tail;
      var value = this.remove(this.tail);
      this.emit("evict", { key, value });
    };
  }
});

// node_modules/sigplot/js/sigplot.layer1dSDS.js
var require_sigplot_layer1dSDS = __commonJS({
  "node_modules/sigplot/js/sigplot.layer1dSDS.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var common = require_common();
      var LRU = require_lru();
      var Layer1DSDS = function(plot) {
        this.plot = plot;
        this.options = {};
        this.size = 0;
        this.color = 0;
        this.line = 3;
        this.thick = 1;
        this.opacity = 1;
        this.fillStyle = null;
        this.symbol = 0;
        this.radius = 3;
        this.display = true;
        this.xptr = null;
        this.yptr = null;
        this.xpoint = null;
        this.ypoint = null;
        this.server_data = null;
        this.ymax = -1;
        this.ymin = 0;
        this.localpanymin = 0;
        this.localpanymax = -1;
        this.xmax = -1;
        this.xmin = 0;
        this.localpanxmin = 0;
        this.localpanxmax = -1;
        this.xlab = 0;
        this.ylab = 0;
        this.mode = "lds";
        this.xypos_index = 0;
        this.y_value_change = false;
        this.pendingurl = "";
      };
      Layer1DSDS.prototype = {
        /**
         * Initializes the layer to display the provided data.
         *
         * @param hcb
         *            {BlueHeader} an opened BlueHeader file
         * @param lyrn
         *          the index of the added layer
         *
         * @memberOf Layer1D
         * @private
         */
        init: function(hcb, options) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          this.hcb = hcb;
          this.hcb.buf_type = "I";
          if (hcb["file_type"] === 2e3) {
            m.force1000(hcb);
            this.size = hcb.subsize;
          } else {
            this.size = hcb.size;
          }
          if (this.mode === "lds" || this.mode === "xcut") {
            this.xmin = this.hcb.xstart;
            this.xmax = this.hcb.xstart + this.hcb.xdelta * this.size;
          } else if (this.mode === "ycut") {
            this.xmin = this.hcb.ystart;
            if (hcb["file_type"] === 2e3) {
              this.xmax = this.hcb.ystart + this.hcb.ydelta * this.hcb.size;
            } else {
              this.xmax = this.hcb.ystart + this.hcb.ydelta * (this.hcb.size / this.hcb.subsize);
            }
          }
          this.set_pan_values();
          this.cache = new LRU(20);
          this.debounceSend = common.debounce(function(oReq) {
            oReq.send(null);
          }, 100, false);
        },
        get_data: function() {
        },
        change_settings: function(settings) {
          var Gx = this.plot._Gx;
          if (settings.cmode !== void 0) {
            if ((Gx.autoz & 1) !== 0) {
              this.ymin = 0;
              this.localpanymin = 0;
            }
            if ((Gx.autoz & 2) !== 0) {
              this.ymax = -1;
              this.localpanymax = -1;
            }
          }
        },
        reload: function(data, hdrmod) {
        },
        push: function(data, hdrmod, sync) {
        },
        set_pan_values() {
          if (this.localpanxmin > this.localpanxmax) {
            this.localpanxmin = this.xmin;
            this.localpanxmax = this.xmax;
          } else {
            this.localpanxmin = Math.min(this.localpanxmin, this.xmin);
            this.localpanxmax = Math.max(this.localpanxmax, this.xmax);
          }
          if (this.localpanymin > this.localpanymax) {
            this.localpanymin = this.ymin;
            this.localpanymax = this.ymax;
          } else {
            this.localpanymin = Math.min(this.localpanymin, this.ymin);
            this.localpanymax = Math.max(this.localpanymax, this.ymax);
          }
        },
        prep: function(xmin, xmax) {
        },
        make_request_url: function(x1, y1, x2, y2, zmin, zmax) {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var url;
          var urlsplit = this.hcb.url.split("/sds/hdr/");
          var url = "";
          if (this.mode === "lds") {
            url = urlsplit[0] + "/sds/lds/" + x1 + "/" + x2 + "/" + Math.round(Mx.r - Mx.l) + "/" + Math.round(Mx.b - Mx.t) + "/" + urlsplit[1];
          } else if (this.mode === "xcut") {
            url = urlsplit[0] + "/sds/rdsxcut/" + x1 + "/" + this.xypos_index + "/" + x2 + "/" + Math.round(this.xypos_index + 1) + "/" + Math.round(Mx.r - Mx.l) + "/" + Math.round(Mx.b - Mx.t) + "/" + urlsplit[1];
          } else if (this.mode === "ycut") {
            url = urlsplit[0] + "/sds/rdsycut/" + this.xypos_index + "/" + y1 + "/" + Math.round(this.xypos_index + 1) + "/" + y2 + "/" + Math.round(Mx.r - Mx.l) + "/" + Math.round(Mx.b - Mx.t) + "/" + urlsplit[1];
          }
          if (zmin !== void 0) {
            if (url.includes("?")) {
              url = url + "&zmin=" + zmin;
            } else {
              url = url + "?zmin=" + zmin;
            }
          }
          if (zmax !== void 0) {
            if (url.includes("?")) {
              url = url + "&zmax=" + zmax;
            } else {
              url = url + "?zmax=" + zmax;
            }
          }
          if (Gx.cmode !== void 0) {
            var cxm = ["Ma", "Ph", "Re", "Im", "IR", "Lo", "L2"];
            if (url.includes("?")) {
              url = url + "&cxmode=" + cxm[Gx.cmode - 1];
            } else {
              url = url + "?cxmode=" + cxm[Gx.cmode - 1];
            }
          }
          return url;
        },
        send_request_to_server: function(url) {
          if (this.pendingurl === url) {
            return;
          }
          var oReq;
          oReq = new XMLHttpRequest();
          oReq.open("GET", url, true);
          oReq.responseType = "arraybuffer";
          oReq.overrideMimeType("text/plain; charset=x-user-defined");
          var that = this;
          oReq.onload = function(oEvent) {
            that.load_data_from_server(url, this, oEvent);
          };
          oReq.onerror = function(oEvent) {
          };
          this.debounceSend(oReq);
          this.pendingurl = url;
        },
        load_data_from_server: function(url, oReq, oEvent) {
          var Mx = this.plot._Mx;
          if (oReq.readyState === 4) {
            if (oReq.status === 200 || oReq.status === 0) {
              var Mx = this.plot._Mx;
              var Gx = this.plot._Gx;
              var arrayBuffer = null;
              if (oReq.response) {
                arrayBuffer = oReq.response;
              }
              this.server_data = new Int16Array(arrayBuffer);
              var ymin = parseFloat(oReq.getResponseHeader("Zmin"));
              var ymax = parseFloat(oReq.getResponseHeader("Zmax"));
              this.ymin = ymin;
              this.ymax = ymax;
              this.set_pan_values();
              arrayBuffer.zmin = this.ymin;
              arrayBuffer.zmax = this.ymax;
              this.cache.set(url, arrayBuffer);
              this.plot.refresh();
            }
          }
        },
        process_plot_data: function() {
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var numPixels = this.server_data.length / 2;
          this.xptr = new ArrayBuffer(numPixels * 2);
          this.yptr = new ArrayBuffer(numPixels * 2);
          this.xpoint = new Int16Array(this.xptr);
          this.ypoint = new Int16Array(this.yptr);
          m.vmov(this.server_data, 1, this.xpoint, 1, numPixels);
          m.vmov(this.server_data.subarray(numPixels), 1, this.ypoint, 1, numPixels);
          var traceoptions = {};
          if (this.fillStyle) {
            traceoptions.fillStyle = this.fillStyle;
          } else if (Gx.fillStyle) {
            traceoptions.fillStyle = Gx.fillStyle;
          }
          if (this.options) {
            traceoptions.highlight = this.options.highlight;
            traceoptions.noclip = this.options.noclip;
          }
          var line = 0;
          if (this.line === 0) {
            line = 0;
          } else {
            line = 1;
            if (this.thick > 0) {
              line = this.thick;
            } else if (this.thick < 0) {
              line = Math.abs(this.thick);
              traceoptions.dashed = true;
            }
            if (this.line === 1) {
              traceoptions.vertsym = true;
            }
            if (this.line === 2) {
              traceoptions.horzsym = true;
            }
            if (this.line === 4) {
              traceoptions.horzsym = true;
              traceoptions.vertsym = true;
            }
          }
          traceoptions.pixels = true;
          mx.trace(
            Mx,
            this.color,
            this.xpoint,
            this.ypoint,
            this.xpoint.length,
            0,
            1,
            line,
            this.symbol,
            this.radius,
            traceoptions
          );
        },
        get_pan_bounds: function(view) {
          var cacheData = this.get_data_from_cache();
          if (cacheData.plotData) {
            this.ymin = cacheData.plotData.zmin;
            this.ymax = cacheData.plotData.zmax;
            this.set_pan_values();
          }
          var xmin, xmax, ymin, ymax;
          if (this.localpanxmin < this.localpanxmax) {
            xmin = this.localpanxmin;
            xmax = this.localpanxmax;
          }
          if (this.localpanymin < this.localpanymax) {
            ymin = this.localpanymin;
            ymax = this.localpanymax;
          }
          return {
            xmin,
            xmax,
            ymin,
            ymax
          };
        },
        get_data_from_cache() {
          var Mx = this.plot._Mx;
          var x1 = Math.round((Mx.stk[Mx.level].xmin - this.xmin) / this.hcb.xdelta);
          var x2 = Math.round((Mx.stk[Mx.level].xmax - this.xmin) / this.hcb.xdelta);
          var y1 = Math.round((Mx.stk[Mx.level].xmin - this.xmin) / this.hcb.ydelta);
          var y2 = Math.round((Mx.stk[Mx.level].xmax - this.xmin) / this.hcb.ydelta);
          var ymin;
          var ymax;
          if (Mx.stk[Mx.level].ymin < Mx.stk[Mx.level].ymax) {
            ymin = Mx.stk[Mx.level].ymin;
            ymax = Mx.stk[Mx.level].ymax;
          }
          var url;
          url = this.make_request_url(x1, y1, x2, y2, ymin, ymax);
          var plotData = this.cache.get(url);
          if (!plotData) {
            var urlb = this.make_request_url(x1, y1, x2, y2, void 0, void 0);
            var plotData = this.cache.get(urlb);
            if (plotData) {
              if (plotData.zmin !== ymin || plotData.zmax !== ymax) {
                plotData = void 0;
              }
            }
          }
          return {
            url,
            plotData
          };
        },
        draw: function() {
          var cacheData = this.get_data_from_cache();
          if (cacheData.plotData) {
            this.server_data = new Int16Array(cacheData.plotData);
            this.ymin = cacheData.plotData.zmin;
            this.ymax = cacheData.plotData.zmax;
            this.set_pan_values();
            this.process_plot_data();
            return {
              xmin: this.xmin,
              xmax: this.xmax,
              ymin: this.ymin,
              ymax: this.ymax
            };
          } else {
            this.send_request_to_server(cacheData.url);
          }
        }
      };
      var mixc = [0, 53, 27, 80, 13, 40, 67, 93, 7, 60, 33, 87, 20, 47, 73, 100];
      Layer1DSDS.overlay = function(plot, hcb, layerOptions) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (hcb["class"] === 2) {
          m.force1000(hcb);
        }
        hcb.buf_type = "I";
        var layer_name_override = layerOptions["name"];
        delete layerOptions["name"];
        var layers = [];
        var layer = new Layer1DSDS(plot);
        var n = Gx.lyr.length % mixc.length;
        layer.color = mx.getcolor(Mx, m.Mc.colormap[3].colors, mixc[n]);
        if (layer_name_override !== void 0) {
          layer.name = layer_name_override;
        } else if (hcb.file_name) {
          layer.name = m.trim_name(hcb.file_name);
        } else {
          layer.name = "layer_" + Gx.lyr.length;
        }
        layer.offset = 0;
        for (var layerOption in layerOptions) {
          if (layer[layerOption] !== void 0) {
            layer[layerOption] = layerOptions[layerOption];
          }
        }
        layer.init(hcb, layerOptions);
        if (plot.add_layer(layer)) {
          layers.push(layer);
        }
        return layers;
      };
      module.exports = Layer1DSDS;
    })();
  }
});

// node_modules/sigplot/js/sigplot.layer2dSDS.js
var require_sigplot_layer2dSDS = __commonJS({
  "node_modules/sigplot/js/sigplot.layer2dSDS.js"(exports, module) {
    (function() {
      const m = require_m();
      const mx = require_mx();
      const common = require_common();
      const decimationModeLookup = {
        1: 1,
        2: 2,
        4: 3,
        8: 4,
        16: 5,
        32: 6,
        64: 7,
        128: 8,
        256: 9,
        512: 10
      };
      const decimationPossibilities = [512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
      const LayerSDS = function(plot) {
        this.plot = plot;
        this.offset = 0;
        this.xstart = 0;
        this.xdelta = 0;
        this.ystart = 0;
        this.ydelta = 0;
        this.imin = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.name = "";
        this.cx = false;
        this.hcb = void 0;
        this.display = true;
        this.color = 0;
        this.line = 3;
        this.thick = 1;
        this.symbol = 0;
        this.radius = 3;
        this.skip = 0;
        this.xsub = 0;
        this.ysub = 0;
        this.xdata = false;
        this.modified = false;
        this.preferred_origin = 4;
        this.opacity = 1;
        this.xcompression = plot._Gx.xcompression;
        this.lpb = void 0;
        this.yc = 1;
        this.options = {};
        this.pendingURLs = {};
      };
      LayerSDS.prototype = {
        /**
         * Initializes the layer to display the provided data.
         *
         * @param hcb
         *            {BlueHeader} an opened BlueHeader file
         * @param lyrn
         *          the index of the added layer
         *
         * @memberOf LayerSDS
         * @private
         */
        init: function(hcb) {
          this.debounceSend = common.debounce(
            function(oReq) {
              oReq.send(null);
            },
            100,
            false
          );
          this.hcb = hcb;
          this.hcb.buf_type = "D";
          if (hcb.file_type === 1e3) {
            this.lps = this.hcb.lps || Math.ceil(hcb.size / hcb.subsize);
          } else {
            this.lps = this.hcb.lps || Math.ceil(hcb.size);
          }
          this.hcb.class = 2;
          const LRU = require_lru();
          this.cache = new LRU(500);
          this.init_axes();
        },
        init_axes: function() {
          const Gx = this.plot._Gx;
          if (Gx.index) {
            this.xstart = 1;
            this.xdelta = 1;
            this.xmin = 1;
            this.ystart = 1;
            this.ydelta = 1;
            this.ymin = 1;
            if (this.hcb.file_type === 1e3) {
              this.ymax = this.hcb.size / this.hcb.subsize;
            } else {
              if (this.drawdirection !== "horizontal") {
                this.xmax = this.hcb.subsize;
                this.ymax = this.size;
              } else {
                this.xmax = this.size;
                this.ymax = this.hcb.subsize;
              }
            }
          } else {
            let d;
            if (this.drawdirection !== "horizontal") {
              this.xstart = this.hcb.xstart;
              this.xdelta = this.hcb.xdelta;
              d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
              this.xmin = this.hcb.xmin || Math.min(this.hcb.xstart, d);
              this.xmax = this.hcb.xmax || Math.max(this.hcb.xstart, d);
              this.ystart = this.hcb.ystart;
              this.ydelta = this.hcb.ydelta;
              d = this.hcb.ystart + this.hcb.ydelta * this.lps;
              this.ymin = this.hcb.ymin || Math.min(this.hcb.ystart, d);
              this.ymax = this.hcb.ymax || Math.max(this.hcb.ystart, d);
            } else {
              this.ystart = this.hcb.xstart;
              this.ydelta = this.hcb.xdelta;
              d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
              this.ymin = this.hcb.xmin || Math.min(this.hcb.xstart, d);
              this.ymax = this.hcb.xmax || Math.max(this.hcb.xstart, d);
              this.xstart = this.hcb.ystart;
              this.xdelta = this.hcb.ydelta;
              d = this.hcb.ystart + this.hcb.ydelta * this.lps;
              this.xmin = this.hcb.ymin || Math.min(this.hcb.ystart, d);
              this.xmax = this.hcb.ymax || Math.max(this.hcb.ystart, d);
            }
          }
          this.xframe = this.hcb.subsize;
          this.yframe = this.lps * this.hcb.subsize / this.xframe;
          if (this.lpb === 0) {
            this.lpb = this.yframe;
          }
          if (!this.lpb || this.lpb <= 0) {
            this.lpb = 16;
          }
          this.lpb = Math.max(1, this.lpb / this.yc) * this.yc;
          if (this.drawdirection !== "horizontal") {
            this.xlab = this.hcb.xunits;
            this.ylab = this.hcb.yunits;
          } else {
            this.xlab = this.hcb.yunits;
            this.ylab = this.hcb.xunits;
          }
          if (this.drawdirection === "horizontal") {
            this.plot._Mx.origin = 1;
            this.preferred_origin = 1;
          } else {
            this.plot._Mx.origin = 4;
            this.preferred_origin = 4;
          }
        },
        get_data: function() {
        },
        /**
         * Provisional API
         *
         * @private
         * @param x
         * @param y
         */
        get_z: function(x, y) {
        },
        change_settings: function(settings) {
          const Gx = this.plot._Gx;
          if (settings.subsize) {
            this.hcb.subsize = settings.subsize;
            this.hcb.ape = settings.subsize;
            if (this.hcb.file_type === 1e3) {
              this.lps = Math.ceil(this.hcb.size / this.hcb.subsize);
            } else {
              this.lps = Math.ceil(this.hcb.size);
            }
            let d = this.hcb.xstart + this.hcb.xdelta * this.hcb.subsize;
            this.xmin = this.hcb.xmin || Math.min(this.hcb.xstart, d);
            this.xmax = this.hcb.xmax || Math.max(this.hcb.xstart, d);
            d = this.hcb.ystart + this.hcb.ydelta * this.lps;
            this.ymin = this.hcb.ymin || Math.min(this.hcb.ystart, d);
            this.ymax = this.hcb.ymax || Math.max(this.hcb.ystart, d);
          }
          if (settings.debug) {
            this.debug = settings.debug;
          }
          if (settings.cmode !== void 0) {
            this.img = void 0;
            if ((Gx.autoz & 1) !== 0) {
              Gx.zmin = void 0;
            }
            if ((Gx.autoz & 2) !== 0) {
              Gx.zmax = void 0;
            }
          }
          if (settings.drawdirection !== void 0) {
            this.drawdirection = settings.drawdirection;
          }
          if (settings.origin !== void 0) {
            this.plot._Mx.origin = settings.origin;
            this.preferred_origin = settings.origin;
          }
          if (this.drawdirection === "horizontal") {
            this.plot._Mx.origin = 1;
            this.preferred_origin = 1;
            this.init_axes();
          }
          if (settings.xcmp !== void 0) {
            if (settings.xcmp === "smooth") {
              this.xcompression = 0;
            } else if (settings.xcmp === "avg") {
              this.xcompression = 1;
            } else if (settings.xcmp === "min") {
              this.xcompression = 2;
            } else if (settings.xcmp === "max") {
              this.xcompression = 3;
            } else if (settings.xcmp === "first") {
              this.xcompression = 4;
            } else if (settings.xcmp === "maxabs") {
              this.xcompression = 5;
            } else {
              this.xcompression = settings.xcmp;
            }
          }
          if (settings.usetiles !== void 0) {
            this.usetiles = settings.usetiles;
          }
          if (settings.opacity !== void 0) {
            this.opacity = settings.opacity;
          }
        },
        reload: function(data, hdrmod) {
        },
        prep: function(xmin, xmax) {
          return this.lps;
        },
        get_pan_bounds: function(view) {
          let xmin, xmax, ymin, ymax;
          if (this.xmin < this.xmax) {
            xmin = this.xmin;
            xmax = this.xmax;
          }
          if (this.ymin < this.ymax) {
            ymin = this.ymin;
            ymax = this.ymax;
          }
          return {
            xmin,
            xmax,
            ymin,
            ymax
          };
        },
        load_tile: function(url, oReq, oEvent) {
          if (oReq.readyState === 4) {
            if (oReq.status === 200 || oReq.status === 0) {
              let arrayBuffer = null;
              if (oReq.response) {
                arrayBuffer = oReq.response;
              }
              const xmin = parseFloat(oReq.getResponseHeader("Xmin"));
              const xmax = parseFloat(oReq.getResponseHeader("Xmax"));
              const ymin = parseFloat(oReq.getResponseHeader("Ymin"));
              const ymax = parseFloat(oReq.getResponseHeader("Ymax"));
              arrayBuffer.width = oReq.getResponseHeader("Outxsize");
              arrayBuffer.height = oReq.getResponseHeader("Outysize");
              arrayBuffer.contents = "rgba";
              arrayBuffer.xmin = xmin;
              arrayBuffer.ymin = ymin;
              arrayBuffer.xmax = xmax;
              arrayBuffer.ymax = ymax;
              this.cache.set(url, arrayBuffer);
              this.plot.refresh();
            }
          }
        },
        /**
         * Build SDS Tile API URL
         *
         * @param {number} tileXsize
         * @param {number} tileYsize
         * @param {number} decx
         * @param {number} decy
         * @param {number} tileX
         * @param {number} tileY
         * @returns {string}
         */
        make_tile_request_url: function(tileXsize, tileYsize, decx, decy, tileX, tileY) {
          const Gx = this.plot._Gx;
          const cxm = ["Ma", "Ph", "Re", "Im", "IR", "Lo", "L2"];
          const xcmp = ["first", "mean", "min", "max", "first", "absmax"];
          const urlsplit = this.hcb.url.split("/sds/hdr/");
          let url = urlsplit[0] + "/sds/rdstile/" + tileXsize + "/" + tileYsize + "/" + decx + "/" + decy + "/" + tileX + "/" + tileY + "/" + urlsplit[1] + "?outfmt=RGBA&colormap=" + m.Mc.colormap[Gx.cmap].name + "&subsize=" + this.hcb.subsize;
          if (Gx.zmin !== void 0) {
            url = url + "&zmin=" + Gx.zmin;
          }
          if (Gx.zmax !== void 0) {
            url = url + "&zmax=" + Gx.zmax;
          }
          if (Gx.cmode !== void 0) {
            url = url + "&cxmode=" + cxm[Gx.cmode - 1];
          }
          if (this.xcompression !== void 0) {
            url = url + "&transform=" + xcmp[this.xcompression];
          }
          return url;
        },
        /**
         * Performs the HTTP GET to Sigplot Data Service
         * for the requested tile
         *
         * @param url
         */
        sendTileRequest: function(url) {
          var Mx = this.plot._Mx;
          if (this.pendingURLs[url]) {
            return;
          }
          if (Object.keys(this.pendingURLs).length === 0) {
            var evt = new Event("sds_tiles_loading");
            evt.layer = this;
            var executeDefault = mx.dispatchEvent(Mx, evt);
            if (executeDefault) {
              this.plot.show_spinner();
            }
          }
          const oReq = new XMLHttpRequest();
          this.pendingURLs[url] = oReq;
          oReq.open("GET", url, true);
          oReq.responseType = "arraybuffer";
          oReq.overrideMimeType("text/plain; charset=x-user-defined");
          const that = this;
          oReq.onload = function(oEvent) {
            delete that.pendingURLs[url];
            that.load_tile(url, this, oEvent);
            if (Object.keys(that.pendingURLs).length === 0) {
              var evt2 = new Event("sds_tiles_loaded");
              evt2.layer = this;
              mx.dispatchEvent(Mx, evt2);
              that.plot.hide_spinner();
            }
          };
          oReq.onerror = function(oEvent) {
            delete that.pendingURLs[url];
            if (Object.keys(that.pendingURLs).length === 0) {
              var evt2 = new Event("sds_tiles_loaded");
              evt2.layer = this;
              mx.dispatchEvent(Mx, evt2);
              that.plot.hide_spinner();
            }
          };
          oReq.send(null);
        },
        draw: function() {
          const Mx = this.plot._Mx;
          const Gx = this.plot._Gx;
          const HCB = this.hcb;
          let horizontal_min, horizontal_max, vertical_min, vertical_max;
          if (this.drawdirection !== "horizontal") {
            horizontal_min = Math.max(this.xmin, Mx.stk[Mx.level].xmin);
            horizontal_max = Math.min(this.xmax, Mx.stk[Mx.level].xmax);
            if (horizontal_min >= horizontal_max) {
              return;
            }
            vertical_min = Math.max(this.ymin, Mx.stk[Mx.level].ymin);
            vertical_max = Math.min(this.ymax, Mx.stk[Mx.level].ymax);
          } else {
            horizontal_min = Math.max(this.ymin, Mx.stk[Mx.level].ymin);
            horizontal_max = Math.min(this.ymax, Mx.stk[Mx.level].ymax);
            if (horizontal_min >= horizontal_max) {
              return;
            }
            vertical_min = Math.max(this.xmin, Mx.stk[Mx.level].xmin);
            vertical_max = Math.min(this.xmax, Mx.stk[Mx.level].xmax);
          }
          let w, h;
          if (this.drawmode !== "horizontal") {
            w = Math.abs(horizontal_max - horizontal_min);
            h = Math.abs(vertical_max - vertical_min);
          } else {
            w = Math.abs(vertical_max - vertical_min);
            h = Math.abs(horizontal_max - horizontal_min);
          }
          w = Math.ceil(w / HCB.xdelta);
          h = Math.ceil(h / HCB.ydelta);
          w = Math.min(w, HCB.subsize);
          if (HCB.file_type === 1e3) {
            h = Math.min(h, HCB.size / HCB.subsize);
          } else {
            h = Math.min(h, HCB.size);
          }
          let ul, lr, out_x_pixel_size, out_y_pixel_size;
          if (this.drawdirection !== "horizontal") {
            ul = mx.real_to_pixel(Mx, horizontal_min, vertical_min);
            lr = mx.real_to_pixel(Mx, horizontal_max, vertical_max);
            out_x_pixel_size = Math.abs(lr.x - ul.x);
            out_y_pixel_size = Math.abs(lr.y - ul.y);
          } else {
            lr = mx.real_to_pixel(Mx, vertical_min, horizontal_min);
            ul = mx.real_to_pixel(Mx, vertical_max, horizontal_max);
            out_y_pixel_size = Math.abs(lr.x - ul.x);
            out_x_pixel_size = Math.abs(lr.y - ul.y);
          }
          const x1 = Math.floor((horizontal_min - HCB.xstart) / HCB.xdelta);
          const y1 = Math.floor((vertical_min - HCB.ystart) / HCB.ydelta);
          const x2 = x1 + w;
          const y2 = y1 + h;
          const rotationAngle = this.drawdirection === "horizontal" ? -Math.PI / 2 : null;
          if (this.usetiles) {
            const maxtileXsize = Math.min(
              Math.max(Math.ceil(out_x_pixel_size / 300) * 100, 100),
              500
            );
            const maxtileYsize = Math.min(
              Math.max(Math.ceil(out_y_pixel_size / 300) * 100, 100),
              500
            );
            const requestedDecx = Math.max(1, w / out_x_pixel_size);
            const requestedDecy = Math.max(1, h / out_y_pixel_size);
            let i = 0;
            while (decimationPossibilities[i] > requestedDecx) {
              i++;
            }
            const decfactorx = decimationPossibilities[i];
            i = 0;
            while (decimationPossibilities[i] > requestedDecy) {
              i++;
            }
            const decfactory = decimationPossibilities[i];
            const decx = decimationModeLookup[decfactorx];
            const decy = decimationModeLookup[decfactory];
            const tilexsize = maxtileXsize * decfactorx;
            const tileysize = maxtileYsize * decfactory;
            const maxcol = Math.ceil(HCB.subsize / tilexsize);
            const maxrow = Math.ceil(HCB.size / tileysize);
            const firstcolumn = Math.max(0, Math.floor(x1 / tilexsize));
            const firstrow = Math.max(0, Math.floor(y1 / tileysize));
            const lastcolumn = Math.min(maxcol, Math.ceil(x2 / tilexsize) + 1);
            const lastrow = Math.min(maxrow, Math.ceil(y2 / tileysize) + 1);
            for (let tileY = firstrow; tileY < lastrow; tileY++) {
              for (let tileX = firstcolumn; tileX < lastcolumn; tileX++) {
                const url = this.make_tile_request_url(
                  maxtileXsize,
                  maxtileYsize,
                  decx,
                  decy,
                  tileX,
                  tileY
                );
                const img = this.cache.get(url);
                if (img) {
                  let strokeStyle, text;
                  if (this.debug) {
                    strokeStyle = Mx.fg;
                    text = tileX.toString() + "," + tileY.toString();
                  }
                  if (this.drawdirection !== "horizontal") {
                    mx.draw_image(
                      Mx,
                      img,
                      img.xmin,
                      // horizontal_min
                      img.ymin,
                      // vertical_min
                      img.xmax,
                      // horizontal_max
                      img.ymax,
                      // vertical_max
                      this.opacity,
                      false,
                      true,
                      rotationAngle,
                      strokeStyle,
                      text
                    );
                  } else {
                    mx.draw_image(
                      Mx,
                      img,
                      img.ymin,
                      // horizontal_min
                      img.xmin,
                      // vertical_min
                      img.ymax,
                      // horizontal_max
                      img.xmax,
                      // vertical_max
                      this.opacity,
                      false,
                      true,
                      rotationAngle,
                      strokeStyle,
                      text
                    );
                  }
                } else {
                  this.sendTileRequest(url);
                }
              }
            }
          } else {
            const oReq = new XMLHttpRequest();
            const [sds_host, filepath] = this.hcb.url.split("/sds/hdr/");
            const base_url = `${sds_host}/sds`;
            const url_params = `rds/${x1}/${y1}/${x2}/${y2}/${out_x_pixel_size}/${out_y_pixel_size}/${filepath}`;
            let query_string = `?outfmt=RGBA&colormap=${m.Mc.colormap[Gx.cmap].name}&subsize=${HCB.subsize}`;
            if (Gx.zmin !== void 0) {
              query_string = `${query_string}&zmin=${Gx.zmin}`;
            }
            if (Gx.zmax !== void 0) {
              query_string = `${query_string}&zmax=${Gx.zmax}`;
            }
            if (Gx.cmode !== void 0) {
              const cxm = ["Ma", "Ph", "Re", "Im", "IR", "Lo", "L2"];
              query_string = `${query_string}&cxmode=${cxm[Gx.cmode - 1]}`;
            }
            if (this.xcompression !== void 0) {
              const xcmp = [
                "first",
                "mean",
                "min",
                "max",
                "first",
                "absmax"
              ];
              query_string = `${query_string}&transform=${xcmp[this.xcompression]}`;
            }
            const url = `${base_url}/${url_params}${query_string}`;
            const img = this.cache.get(url);
            if (img) {
              if (this.drawdirection !== "horizontal") {
                mx.draw_image(
                  Mx,
                  img,
                  horizontal_min,
                  // xmin
                  vertical_min,
                  // ymin
                  horizontal_max,
                  // xmax
                  vertical_max,
                  // ymax
                  this.opacity,
                  false,
                  true,
                  rotationAngle
                );
              } else {
                mx.draw_image(
                  Mx,
                  img,
                  vertical_min,
                  // xmin
                  horizontal_min,
                  // ymin
                  vertical_max,
                  // xmax
                  horizontal_max,
                  // ymax
                  this.opacity,
                  false,
                  true,
                  rotationAngle
                );
              }
            } else {
              oReq.open("GET", url, true);
              oReq.responseType = "arraybuffer";
              oReq.overrideMimeType("text/plain; charset=x-user-defined");
              const that = this;
              oReq.onload = function(oEvent) {
                if (oReq.readyState === 4) {
                  if (oReq.status === 200 || oReq.status === 0) {
                    const zmin = oReq.getResponseHeader("Zmin");
                    const zmax = oReq.getResponseHeader("Zmax");
                    if (Mx.level === 0 && Gx.zmin === void 0) {
                      if ((Gx.autoz & 1) !== 0) {
                        Gx.zmin = zmin;
                      }
                    }
                    if (Mx.level === 0 && Gx.zmax === void 0) {
                      if ((Gx.autoz & 2) !== 0) {
                        Gx.zmax = zmax;
                      }
                    }
                    let arrayBuffer = null;
                    if (oReq.response) {
                      arrayBuffer = oReq.response;
                    }
                    arrayBuffer.width = out_x_pixel_size;
                    arrayBuffer.height = out_y_pixel_size;
                    arrayBuffer.contents = "rgba";
                    that.cache.set(url, arrayBuffer);
                    if (that.drawdirection !== "horizontal") {
                      mx.draw_image(
                        Mx,
                        arrayBuffer,
                        horizontal_min,
                        // xmin
                        vertical_min,
                        // ymin
                        horizontal_max,
                        // xmax
                        vertical_max,
                        // ymax
                        that.opacity,
                        false,
                        true,
                        rotationAngle
                      );
                    } else {
                      mx.draw_image(
                        Mx,
                        arrayBuffer,
                        vertical_min,
                        // xmin
                        horizontal_min,
                        // ymin
                        vertical_max,
                        // xmax
                        horizontal_max,
                        // ymax
                        that.opacity,
                        false,
                        true,
                        rotationAngle
                      );
                    }
                  }
                }
              };
              oReq.onerror = function(oEvent) {
              };
              this.debounceSend(oReq);
            }
          }
          return {
            xmin: this.xmin,
            xmax: this.xmax,
            ymin: this.ymin,
            ymax: this.ymax
          };
        },
        /**
         * Display an xCut for a given Y (axis) value
         *
         * @param {number?} ypos  the y-position to extract the x-cut, leave undefined to
         *                       leave xCut
         */
        xCut: function(ypos) {
          const Mx = this.plot._Mx;
          const Gx = this.plot._Gx;
          if (ypos !== void 0) {
            this.cut_stash = {
              ylabel: Gx.ylabel,
              xlabel: Gx.xlabel,
              xlab: Gx.xlab,
              ylab: Gx.ylab,
              level: Mx.level,
              stk: JSON.parse(JSON.stringify(Mx.stk)),
              panymin: Gx.panymin,
              panymax: Gx.panymax,
              panxmin: Gx.panxmin,
              panxmax: Gx.panxmax
            };
            const row = Math.round((ypos - this.ystart) / this.ydelta);
            if (row < 0 || row > this.lps) {
              return;
            }
            for (let stk_num = 0; stk_num < Mx.stk.length; stk_num++) {
              Mx.stk[stk_num].ymin = void 0;
              Mx.stk[stk_num].ymax = void 0;
            }
            Gx.panymax = void 0;
            Gx.panymin = void 0;
            let name, mode;
            if (this.drawdirection !== "horizontal") {
              name = "x_cut_data";
              mode = "xcut";
            } else {
              name = "y_cut_data";
              mode = "ycut";
            }
            var cx = Gx.lyr.length > 0 && this.cx;
            if (Gx.cmode === 1) {
              Gx.ylabel = m.UNITS[28][0];
            } else if (Gx.cmode === 2) {
              Gx.ylabel = Gx.plab;
            } else if (Gx.cmode === 3 && cx) {
              Gx.ylabel = m.UNITS[21][0];
            } else if (Gx.cmode === 4) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 5) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 6) {
              Gx.ylabel = m.UNITS[26][0];
            } else if (Gx.cmode === 7) {
              Gx.ylabel = m.UNITS[27][0];
            } else {
              Gx.ylabel = "Intensity";
            }
            if (m.UNITS[Gx.xlab][0] !== "None" && m.UNITS[Gx.xlab][0] !== "Unknown") {
              Gx.xlabel = m.UNITS[Gx.xlab][0];
            } else {
              Gx.xlabel = "Frequency";
            }
            Gx.xlabel += "    CURRENTLY IN X_CUT MODE";
            Mx.origin = 1;
            this.xcut_layer = this.plot.overlay_href(
              this.hcb.url,
              null,
              {
                name,
                layerType: "1DSDS",
                mode,
                xypos_index: row,
                bottom_level: Mx.level
              },
              {}
            );
            Mx.origin = 1;
            const xcut_lyrn = this.plot.get_lyrn(this.xcut_layer);
            for (let i = 0; i < Gx.lyr.length; i++) {
              if (i !== xcut_lyrn) {
                Gx.lyr[i].display = !Gx.lyr[i].display;
              }
            }
            Gx.x_cut_press_on = true;
            this.plot.rescale();
          } else if (Gx.x_cut_press_on) {
            Gx.x_cut_press_on = false;
            const xcut_lyrn = this.plot.get_lyrn(this.xcut_layer);
            for (let h = 0; h < Gx.lyr.length; h++) {
              if (h !== xcut_lyrn) {
                Gx.lyr[h].display = !Gx.lyr[h].display;
              }
              this.plot.deoverlay(this.xcut_layer);
              Gx.xlab = this.cut_stash.xlab;
              Gx.ylab = this.cut_stash.ylab;
              Gx.xlabel = this.cut_stash.xlabel;
              Gx.ylabel = this.cut_stash.ylabel;
              Mx.level = this.cut_stash.level;
              Mx.stk = JSON.parse(JSON.stringify(this.cut_stash.stk));
              Gx.panymin = this.cut_stash.panymin;
              Gx.panymax = this.cut_stash.panymax;
              Gx.panxmin = this.cut_stash.panxmin;
              Gx.panxmax = this.cut_stash.panxmax;
              this.cut_stash = void 0;
              Mx.origin = 4;
              this.plot.rescale();
              this.plot.refresh();
              this.xcut_layer = void 0;
              this.plot.change_settings({
                drawmode: this.old_drawmode,
                autol: this.old_autol
              });
            }
          }
        },
        /**
         * Display an yCut for a given X (axis) value
         *
         * @param {number?} xpos  the x-position to extract the y-cut, leave undefined to
         *                        leave yCut
         */
        yCut: function(xpos) {
          const Mx = this.plot._Mx;
          const Gx = this.plot._Gx;
          if (xpos !== void 0) {
            this.cut_stash = {
              xlabel: Gx.xlabel,
              ylabel: Gx.ylabel,
              xlab: Gx.xlab,
              ylab: Gx.ylab,
              level: Mx.level,
              stk: JSON.parse(JSON.stringify(Mx.stk)),
              ymax: Mx.stk[Mx.level].ymax,
              panymin: Gx.panymin,
              panymax: Gx.panymax,
              panxmin: Gx.panxmin,
              panxmax: Gx.panxmax
            };
            const column = Math.round((xpos - this.xstart) / this.xdelta);
            if (column < 0) {
              return;
            }
            for (let stk_num = 0; stk_num < Mx.stk.length; stk_num++) {
              Mx.stk[stk_num].xmin = Mx.stk[stk_num].ymin;
              Mx.stk[stk_num].xmax = Mx.stk[stk_num].ymax;
              Mx.stk[stk_num].xscl = Mx.stk[stk_num].yscl;
              Mx.stk[stk_num].ymin = void 0;
              Mx.stk[stk_num].ymax = void 0;
              Mx.stk[stk_num].yscl = void 0;
            }
            Gx.panymax = void 0;
            Gx.panymin = void 0;
            let name, mode;
            if (this.drawdirection !== "horizontal") {
              name = "y_cut_data";
              mode = "ycut";
            } else {
              name = "x_cut_data";
              mode = "xcut";
            }
            var cx = Gx.lyr.length > 0 && this.cx;
            if (Gx.cmode === 1) {
              Gx.ylabel = m.UNITS[28][0];
            } else if (Gx.cmode === 2) {
              Gx.ylabel = Gx.plab;
            } else if (Gx.cmode === 3 && cx) {
              Gx.ylabel = m.UNITS[21][0];
            } else if (Gx.cmode === 4) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 5) {
              Gx.ylabel = m.UNITS[22][0];
            } else if (Gx.cmode === 6) {
              Gx.ylabel = m.UNITS[26][0];
            } else if (Gx.cmode === 7) {
              Gx.ylabel = m.UNITS[27][0];
            } else {
              Gx.ylabel = "Intensity";
            }
            if (m.UNITS[Gx.ylab][0] !== "None" && m.UNITS[Gx.ylab][0] !== "Unknown") {
              Gx.xlabel = m.UNITS[Gx.ylab][0];
            } else {
              Gx.xlabel = "Time";
            }
            Gx.xlabel += "    CURRENTLY IN Y_CUT MODE";
            Mx.origin = 1;
            this.ycut_layer = this.plot.overlay_href(
              this.hcb.url,
              null,
              {
                name,
                layerType: "1DSDS",
                mode,
                xypos_index: column,
                bottom_level: Mx.level
              },
              {}
            );
            Mx.origin = 1;
            const ycut_lyrn = this.plot.get_lyrn(this.ycut_layer);
            for (let k = 0; k < Gx.lyr.length; k++) {
              if (k !== ycut_lyrn) {
                Gx.lyr[k].display = !Gx.lyr[k].display;
              }
            }
            Gx.y_cut_press_on = true;
          } else if (Gx.y_cut_press_on) {
            Gx.y_cut_press_on = false;
            for (let j = 0; j < Gx.lyr.length; j++) {
              if (j !== this.ycut_layer) {
                Gx.lyr[j].display = !Gx.lyr[j].display;
              }
              this.plot.deoverlay(this.ycut_layer);
              Gx.xlab = this.cut_stash.xlab;
              Gx.ylab = this.cut_stash.ylab;
              Gx.xlabel = this.cut_stash.xlabel;
              Gx.ylabel = this.cut_stash.ylabel;
              Mx.level = this.cut_stash.level;
              Mx.stk = JSON.parse(JSON.stringify(this.cut_stash.stk));
              Gx.panymin = this.cut_stash.panymin;
              Gx.panymax = this.cut_stash.panymax;
              Gx.panxmin = this.cut_stash.panxmin;
              Gx.panxmax = this.cut_stash.panxmax;
              this.cut_stash = void 0;
              Mx.origin = 4;
              this.plot.rescale();
              this.plot.refresh();
              this.ycut_layer = void 0;
              this.plot.change_settings({
                drawmode: this.old_drawmode,
                autol: this.old_autol
              });
            }
          }
        }
      };
      LayerSDS.overlay = function(plot, hcb, layerOptions) {
        const Gx = plot._Gx;
        hcb.buf_type = "D";
        const layer = new LayerSDS(plot);
        layer.init(hcb);
        if (hcb.file_name) {
          layer.name = m.trim_name(hcb.file_name);
        } else {
          layer.name = "layer_" + Gx.lyr.length;
        }
        layer.change_settings(layerOptions);
        for (var layerOption in layerOptions) {
          if (layer[layerOption] !== void 0) {
            layer[layerOption] = layerOptions[layerOption];
          }
        }
        const layers = [];
        if (plot.add_layer(layer)) {
          layers.push(layer);
        }
        return layers;
      };
      module.exports = LayerSDS;
    })();
  }
});

// node_modules/sigplot/js/sigplot.plugin.js
var require_sigplot_plugin = __commonJS({
  "node_modules/sigplot/js/sigplot.plugin.js"(exports, module) {
    (function() {
      var mx = require_mx();
      var common = require_common();
      class Plugin {
        /**
         * Plugins implement pluginConstructor to define properties (via this.defineProperty)
         * and any local variables.
         */
        pluginConstructor() {
        }
        /**
         * pluginInit is called afer the plugin has been added to
         * a plot.
         * 
         * @param {object} plot
         *     The plot the plugin was added to.
         */
        pluginInit() {
        }
        /**
         * pluginDispose is called after then plugin has been removed
         * from a plot.
         */
        pluginDispose() {
        }
        /**
         * pluginRefresh is called whenever the plugin need to redraw.
         * 
         * Plugins should render their current state to this.canvas.  The canvas
         * is entirely under the control of the plugin can can be cleared or
         * completely filled
         */
        pluginRefresh() {
        }
        /**
         * pluginGetMenu is called to obtain the menu structure for the
         * plugin.
         * 
         * If a plugin does not have a menu, it does not need to implement this.
         */
        pluginGetMenu() {
        }
        /**
         * Construct the plugin.
         * 
         * @param {object} properties
         *     The properties for this plugin.
         */
        constructor(properties) {
          this.initial_properties = properties;
          this.properties = {};
          this._plot = void 0;
          this._canvas = void 0;
          this.defineProperty("display", {
            defaultValue: true,
            refreshOnChange: true,
            help: "changes if the plugin is rendered on the plot or not"
          });
          this.pluginSetup();
          return this;
        }
        /**
         * Called when the plugin is added to the plot.
         *  @param plot
         *      The plot the plugin is attahced to 
         *  @param canvas
         *      The canvas the plugin should render to
         */
        init(plot, canvas) {
          if (this._plot) {
            throw "Plugins can only be added to one plot at a time";
          }
          this._plot = plot;
          this._canvas = canvas;
          this.properties = {};
          this.resetProperties(this.initial_properties);
          this.pluginInit();
        }
        /**
         * Get's the plot
         */
        get plot() {
          return this._plot;
        }
        get Mx() {
          return this._plot ? this._plot._Mx : null;
        }
        get Gx() {
          return this._plot ? this._plot._Gx : null;
        }
        get canvas() {
          return this._canvas;
        }
        get Context() {
          return this._canvas ? this._canvas.getContext("2d") : null;
        }
        /**
         * Called when the plugin is removed from the plot.
         */
        dispose() {
          this.pluginDispose();
          this._plot = void 0;
          this._canvas = void 0;
          this.properties = {};
        }
        /**
         * Refresh is called when the plugin needs to redraw itself.
         */
        refresh() {
          if (!this._plot || !this._canvas) {
            return;
          }
          if (!this.properties.display) {
            return;
          }
          this.pluginRefresh(this.canvas);
        }
        /**
         * Provides the menu for the plugin
         *
         * @returns
         *    A mx.menu compatible object or a function that creates one
         */
        menu() {
          return this.pluginGetMenu();
        }
        /**
         * Defines a new Property that the Plugin exposes.
         * 
         * @param {string} PropertyName 
         * @param {object} definition 
         */
        defineProperty(PropertyName, definition) {
          if (this.definedproperties === void 0) {
            this.definedproperties = {};
          }
          definition = definition || {};
          this.definedproperties[PropertyName] = definition;
          this[PropertyName] = function() {
            if (!arguments.length) {
              return this.properties[PropertyName];
            }
            if (definition.readonly) {
              throw "property " + PropertyName + " is readonly";
            }
            if (this.properties[PropertyName] !== arguments[0]) {
              this.properties[PropertyName] = arguments[0];
              if (definition.callback) {
                definition.callback(arguments[0]);
              }
              if (definition.refreshOnChange) {
                this.refresh();
              }
              return this;
            }
          };
        }
        resetProperties(overrides) {
          for (let propName in this.definedproperties) {
            this.properties[propName] = this.definedproperties[propName].defaultValue;
          }
          this.assignProperties(overrides);
        }
        /**
         * Updates the Plugin's properties with new values.
         * 
         * @param {object} properties 
         */
        assignProperties(properties) {
          let refresh = false;
          for (let propName in properties) {
            if (!this.definedproperties.hasOwnProperty(propName)) {
              continue;
            }
            if (this.properties[propName] === properties[propName]) {
              continue;
            }
            if (this.definedproperties[propName].readonly) {
              throw "property " + propName + " is readonly";
            }
            this.properties[propName] = properties[propName];
            if (this.definedproperties[propName].callback) {
              this.definedproperties[propName].callback(properties[propName]);
            }
            if (this.definedproperties[propName].refreshOnChange === true) {
              refresh = true;
            }
          }
          if (refresh) {
            this.refresh();
          }
        }
        /**
         * Register to receive a plugin specific event
         *
         * @param type
         *    The type of event
         * @param fn
         *    The function callback
         *  @param context
         *     Context that will be provided to the callback
         */
        on(type, fn, context) {
          if (!this._events) {
            this._events = {};
          }
          if (!this._events[type]) {
            this._events[type] = [];
          }
          if (context === this) {
            context = void 0;
          }
          this._events[type].push({
            cb: fn,
            ctx: context
          });
        }
        /**
         * Emit a plugin event.
         */
        emit(type, data) {
          var event2 = Object.assign({}, data, {
            type,
            target: this
          });
          if (this._events) {
            var listeners = this._events[type];
            if (listeners) {
              for (var i = 0, len = listeners.length; i < len; i++) {
                var l = listeners[i];
                l.cb.call(l.ctx || this, event2);
              }
            }
          }
          return this;
        }
        /**
         * Unregister callback for a plugin specific event
         *
         * @param type
         *    The type of event
         * @param fn
         *    The function callback
         *  @param context
         *     Context that will be provided to the callback
         */
        off(type, fn, context) {
          var listeners, i, len;
          if (!type) {
            delete this._events;
          }
          if (!this._events) {
            return;
          }
          listeners = this._events[type];
          if (!listeners) {
            return;
          }
          if (context === this) {
            context = void 0;
          }
          if (listeners) {
            for (i = 0, len = listeners.length; i < len; i++) {
              var l = listeners[i];
              if (l.ctx !== context) {
                continue;
              }
              if (l.fn === fn) {
                listeners.splice(i, 1);
                return;
              }
            }
          }
          return this;
        }
        /**
         * Add a listener to a Plot event
         */
        addListener(what, callback) {
          if (!this.Mx) {
            throw "listeners cannot be added until pluginInit is called";
          }
          mx.addEventListener(this.Mx, what, callback, false);
        }
        /**
         * Remove a listener from the Plot
         */
        removeListener(what, callback) {
          if (!this.Mx) {
            throw "listeners cannot be removed until pluginInit is called";
          }
          mx.removeEventListener(this.Mx, what, callback, false);
        }
      }
      module.exports = {
        Plugin
      };
    })();
  }
});

// node_modules/sigplot/js/sigplot.accordion.js
var require_sigplot_accordion = __commonJS({
  "node_modules/sigplot/js/sigplot.accordion.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var plugin = require_sigplot_plugin();
      class AccordionPlugin extends plugin.Plugin {
        pluginSetup() {
          this.defineProperty("center_line_style", {
            defaultValue: {},
            refreshOnChange: true
          });
          this.defineProperty("edge_line_style", {
            defaultValue: {},
            refreshOnChange: true
          });
          this.defineProperty("fill_style", {
            defaultValue: {},
            refreshOnChange: true
          });
          this.defineProperty("direction", {
            defaultValue: "vertical",
            refreshOnChange: true
          });
          this.defineProperty("mode", {
            defaultValue: "absolute",
            refreshOnChange: true
          });
          this.defineProperty("draw_center_line", {
            defaultValue: true,
            refreshOnChange: true
          });
          this.defineProperty("prevent_drag", {
            defaultValue: false,
            refreshOnChange: true
          });
          this.defineProperty("prevent_move", {
            defaultValue: false,
            refreshOnChange: true
          });
          this.defineProperty("prevent_resize", {
            defaultValue: false,
            refreshOnChange: true
          });
          this.defineProperty("discrete_widths", {
            defaultValue: void 0,
            refreshOnChange: true
          });
          this.defineProperty("min_width", {
            defaultValue: void 0,
            refreshOnChange: true
          });
          this.defineProperty("max_width", {
            defaultValue: void 0,
            refreshOnChange: true
          });
          this.defineProperty("shade_area", {
            defaultValue: void 0,
            refreshOnChange: true
          });
          this.defineProperty("draw_edge_lines", {
            defaultValue: true,
            refreshOnChange: true
          });
          this.defineProperty("draw_center_line", {
            defaultValue: true,
            refreshOnChange: true
          });
          this.defineProperty("center", {
            refreshOnChange: true,
            callback: (value) => {
              this._onCenterChange(value);
            },
            help: "center of the accordion in plot units (not pixels)"
          });
          this.defineProperty("highlight", {
            refreshOnChange: true,
            help: "highlight the center of the accordion"
          });
          this.defineProperty("edge_highlight", {
            refreshOnChange: true,
            help: "highlight the edges of the accordion"
          });
          this.defineProperty("width", {
            refreshOnChange: true,
            callback: (value) => {
              this._onWidthChange(value);
            },
            help: "width of the accordion in plot units (not pixels)"
          });
          this.defineProperty("center_location", {
            refreshOnChange: true,
            help: "center of the accordion in pixels"
          });
          this.defineProperty("loc_1", {
            refreshOnChange: true,
            help: "location of one of the accordion bars in pixels"
          });
          this.defineProperty("loc_2", {
            refreshOnChange: true,
            help: "location of one of the accordion bars in pixels"
          });
          this.defineProperty("text", {
            defaultValue: null,
            refreshOnChange: true
          });
          this.defineProperty("textFont", {
            defaultValue: null,
            refreshOnChange: true
          });
          this.defineProperty("textStokeStyle", {
            defaultValue: null,
            refreshOnChange: true
          });
          this.defineProperty("textPosition", {
            defaultValue: {
              horizontal: "middle",
              vertical: "middle"
            },
            refreshOnChange: true
          });
        }
        pluginInit() {
          this.addListener("mmove", (evt) => {
            this._onMouseMove(evt);
          });
          this.addListener("mdown", (evt) => {
            this._onMouseDown(evt);
          });
          document.addEventListener("mouseup", () => {
            this._onDocMouseUp();
          }, false);
        }
        pluginDispose() {
        }
        pluginRefresh() {
          if (this.properties.center === void 0 || this.properties.width === void 0) {
            return;
          }
          let Mx = this.Mx;
          let ctx = this.Context;
          ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          let center_pxl;
          if (this.properties.mode === "absolute") {
            center_pxl = mx.real_to_pixel(Mx, this.properties.center, this.properties.center);
          } else if (this.properties.mode === "relative") {
            if (this.properties.direction === "vertical") {
              let c = Mx.stk[0].x1 + (Mx.stk[0].x2 - Mx.stk[0].x1) * this.properties.center;
              center_pxl = mx.real_to_pixel(Mx, mx.pixel_to_real(Mx, c, c).x, mx.pixel_to_real(Mx, c, c).y);
            } else if (this.properties.direction === "horizontal") {
              let c = Mx.stk[0].y1 + (Mx.stk[0].y2 - Mx.stk[0].y1) * this.properties.center;
              center_pxl = mx.real_to_pixel(Mx, mx.pixel_to_real(Mx, c, c).x, mx.pixel_to_real(Mx, c, c).y);
            }
          }
          let pxl_1, pxl_2;
          if (this.properties.mode === "absolute") {
            pxl_1 = mx.real_to_pixel(Mx, this.properties.center - this.properties.width / 2, this.properties.center - this.properties.width / 2);
            pxl_2 = mx.real_to_pixel(Mx, this.properties.center + this.properties.width / 2, this.properties.center + this.properties.width / 2);
          } else if (this.properties.mode === "relative") {
            let w = Mx.stk[0].x2 - Mx.stk[0].x1;
            let h = Mx.stk[0].y2 - Mx.stk[0].y1;
            pxl_1 = {
              x: center_pxl.x - this.properties.width * w / 2,
              y: center_pxl.y - this.properties.width * h / 2
            };
            pxl_2 = {
              x: center_pxl.x + this.properties.width * w / 2,
              y: center_pxl.y + this.properties.width * h / 2
            };
          }
          if (this.properties.direction === "vertical") {
            this.properties.center_location = center_pxl.x;
            this.properties.loc_1 = Math.max(Mx.l, pxl_1.x);
            this.properties.loc_2 = Math.min(Mx.r, pxl_2.x);
          } else if (this.properties.direction === "horizontal") {
            this.properties.center_location = center_pxl.y;
            this.properties.loc_1 = Math.max(Mx.t, pxl_2.y);
            this.properties.loc_2 = Math.min(Mx.b, pxl_1.y);
          }
          if (this.properties.shade_area && Math.abs(this.properties.loc_2 - this.properties.loc_1) > 0) {
            let oldAlpha = ctx.globalAlpha;
            ctx.globalAlpha = this.properties.fill_style.opacity !== void 0 ? this.properties.fill_style.opacity : 0.4;
            ctx.fillStyle = this.properties.fill_style.fillStyle !== void 0 ? this.properties.fill_style.fillStyle : Mx.hi;
            if (this.properties.direction === "vertical") {
              ctx.fillRect(this.properties.loc_1, Mx.t, this.properties.loc_2 - this.properties.loc_1, Mx.b - Mx.t);
            } else if (this.properties.direction === "horizontal") {
              ctx.fillRect(Mx.l, this.properties.loc_1, Mx.r - Mx.l, this.properties.loc_2 - this.properties.loc_1);
            }
            ctx.globalAlpha = oldAlpha;
          }
          if (this.properties.draw_edge_lines || this.properties.edge_highlight || this.edge_dragging) {
            ctx.lineWidth = this.properties.edge_line_style.lineWidth !== void 0 ? this.properties.edge_line_style.lineWidth : 1;
            ctx.lineCap = this.properties.edge_line_style.lineCap !== void 0 ? this.properties.edge_line_style.lineCap : "square";
            ctx.strokeStyle = this.properties.edge_line_style.strokeStyle !== void 0 ? this.properties.edge_line_style.strokeStyle : Mx.fg;
            if (this.edge_dragging || this.properties.edge_highlight) {
              ctx.lineWidth = Math.ceil(ctx.lineWidth * 1.2);
            }
            if (this.properties.direction === "vertical") {
              ctx.beginPath();
              ctx.moveTo(this.properties.loc_1 + 0.5, Mx.t);
              ctx.lineTo(this.properties.loc_1 + 0.5, Mx.b);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(this.properties.loc_2 + 0.5, Mx.t);
              ctx.lineTo(this.properties.loc_2 + 0.5, Mx.b);
              ctx.stroke();
            } else if (this.properties.direction === "horizontal") {
              ctx.beginPath();
              ctx.moveTo(Mx.l, this.properties.loc_1 + 0.5);
              ctx.lineTo(Mx.r, this.properties.loc_1 + 0.5);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(Mx.l, this.properties.loc_2 + 0.5);
              ctx.lineTo(Mx.r, this.properties.loc_2 + 0.5);
              ctx.stroke();
            }
          }
          if (this.properties.draw_center_line) {
            ctx.lineWidth = this.properties.center_line_style.lineWidth !== void 0 ? this.properties.center_line_style.lineWidth : 1;
            ctx.lineCap = this.properties.center_line_style.lineCap !== void 0 ? this.properties.center_line_style.lineCap : "square";
            ctx.strokeStyle = this.properties.center_line_style.strokeStyle !== void 0 ? this.properties.center_line_style.strokeStyle : Mx.fg;
            if (this.dragging || this.properties.highlight) {
              ctx.lineWidth = Math.ceil(ctx.lineWidth * 1.2);
            }
            if (this.properties.direction === "vertical") {
              ctx.beginPath();
              ctx.moveTo(this.properties.center_location + 0.5, Mx.t);
              ctx.lineTo(this.properties.center_location + 0.5, Mx.b);
              ctx.stroke();
            } else if (this.properties.direction === "horizontal") {
              ctx.beginPath();
              ctx.moveTo(Mx.l, this.properties.center_location + 0.5);
              ctx.lineTo(Mx.r, this.properties.center_location + 0.5);
              ctx.stroke();
            }
          }
          if (this.properties.text) {
            ctx.save();
            ctx.font = this.properties.textFont || Mx.text_h + "px Courier New, monospace";
            ctx.globalAlpha = 1;
            ctx.fillStyle = this.properties.textStrokeStyle || Mx.fg;
            let text_w = ctx.measureText("M").width;
            let text_h = text_w;
            let x, y;
            if (this.properties.direction === "vertical") {
              if (this.properties.textPosition.horizontal === "left") {
                ctx.textAlign = "end";
                x = this.properties.center_location - Mx.text_w;
              } else if (this.properties.textPosition.horizontal === "right") {
                x = this.properties.center_location + Mx.text_w;
              } else if (this.properties.textPosition.horizontal === "middle") {
                ctx.textAlign = "center";
                x = this.properties.center_location;
              }
              if (this.properties.textPosition.vertical === "top") {
                y = Mx.t + text_h * 2;
              } else if (this.properties.textPosition.vertical === "middle") {
                y = Math.floor(Mx.t + Mx.b) / 2;
              } else if (this.properties.textPosition.vertical === "bottom") {
                y = Mx.b - text_h;
              }
            } else if (this.properties.direction === "horizontal") {
              if (this.properties.textPosition.horizontal === "left") {
                x = Mx.l + Mx.text_w;
              } else if (this.properties.textPosition.horizontal === "right") {
                ctx.textAlign = "end";
                x = Mx.r - Mx.text_w;
              } else if (this.properties.textPosition.horizontal === "middle") {
                ctx.textAlign = "center";
                x = Math.floor(Mx.r + Mx.l) / 2;
              }
              if (this.properties.textPosition.vertical === "top") {
                y = this.properties.center_location - text_h;
              } else if (this.properties.textPosition.vertical === "middle") {
                y = this.properties.center_location;
              } else if (this.properties.textPosition.vertical === "bottom") {
                y = this.properties.center_location + text_h * 2;
              }
            }
            ctx.rect(Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t);
            ctx.clip();
            ctx.fillText(this.properties.text, x, y);
            ctx.restore();
          }
        }
        mimic(acc) {
          if (acc instanceof AccordionPlugin) {
            acc.on("change", (evt) => {
              this.properties.width = evt.width;
              this.properties.center = evt.center;
              this.plot.redraw();
            });
          }
        }
        _onMouseMove(evt) {
          const Mx = this.Mx;
          if (this.properties.center_location === void 0) {
            return;
          }
          if (this.properties.prevent_drag) {
            return;
          }
          if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
            this.properties.highlight = false;
            return;
          }
          if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
            this.properties.highlight = false;
            return;
          }
          let lineWidth = this.properties.center_line_style.lineWidth !== void 0 ? this.properties.center_line_style.lineWidth : 1;
          let elineWidth = this.properties.edge_line_style.lineWidth !== void 0 ? this.properties.edge_line_style.lineWidth : 1;
          if (!this.dragging && !this.edge_dragging) {
            if (Mx.warpbox) {
              return;
            }
            if (this.properties.direction === "vertical") {
              if (!this.properties.prevent_move) {
                if (Math.abs(this.properties.center_location - evt.xpos) < lineWidth + 5) {
                  this.properties.highlight = true;
                } else {
                  this.properties.highlight = false;
                }
              }
              if (!this.properties.prevent_resize) {
                if (Math.abs(this.properties.loc_1 - evt.xpos) < elineWidth + 5 || Math.abs(this.properties.loc_2 - evt.xpos) < elineWidth + 5) {
                  this.properties.edge_highlight = true;
                } else {
                  this.properties.edge_highlight = false;
                }
              }
            } else if (this.properties.direction === "horizontal") {
              if (!this.properties.prevent_move) {
                if (Math.abs(this.properties.center_location - evt.ypos) < lineWidth + 5) {
                  this.properties.highlight = true;
                } else {
                  this.properties.highlight = false;
                }
              }
              if (!this.properties.prevent_resize) {
                if (Math.abs(this.properties.loc_1 - evt.ypos) < elineWidth + 5 || Math.abs(this.properties.loc_2 - evt.ypos) < elineWidth + 5) {
                  this.properties.edge_highlight = true;
                } else {
                  this.properties.edge_highlight = false;
                }
              }
            }
            return;
          }
          if (this.dragging) {
            var pos = mx.pixel_to_real(Mx, evt.xpos, evt.ypos);
            if (this.properties.direction === "vertical") {
              this.properties.center_location = evt.xpos;
              if (this.properties.mode === "absolute") {
                this.properties.center = pos.x;
              } else if (this.properties.mode === "relative") {
                this.properties.center = (evt.xpos - Mx.l) / (Mx.r - Mx.l);
              }
            } else if (this.properties.direction === "horizontal") {
              this.properties.center_location = evt.ypos;
              if (this.properties.mode === "absolute") {
                this.properties.center = pos.y;
              } else if (this.properties.mode === "relative") {
                this.properties.center = (evt.ypos - Mx.t) / (Mx.b - Mx.t);
              }
            }
          }
          if (this.edge_dragging) {
            var pos = mx.pixel_to_real(Mx, evt.xpos, evt.ypos);
            if (this.properties.direction === "vertical") {
              if (this.properties.mode === "absolute") {
                this.properties.width = 2 * Math.abs(this.properties.center - pos.x);
              } else if (this.properties.mode === "relative") {
                this.properties.width = 2 * Math.abs(this.properties.center_location - evt.xpos) / (Mx.r - Mx.l);
              }
            } else if (this.properties.direction === "horizontal") {
              if (this.properties.mode === "absolute") {
                this.properties.width = 2 * Math.abs(this.properties.center - pos.y);
              } else if (this.properties.mode === "relative") {
                this.properties.width = 2 * Math.abs(this.properties.center_location - evt.ypos) / (Mx.b - Mx.t);
              }
            }
            if (this.properties.discrete_widths) {
              let nearestIdx = 0;
              let minDiff = Math.abs(this.properties.width - this.properties.discrete_widths[0]);
              let tmpDiff = 0;
              for (let idx = 1; idx < this.properties.discrete_widths.length; idx++) {
                tmpDiff = Math.abs(this.properties.width - this.properties.discrete_widths[idx]);
                if (tmpDiff < minDiff) {
                  nearestIdx = idx;
                  minDiff = tmpDiff;
                }
              }
              if (this.properties.min_width) {
                this.properties.width = Math.max(this.properties.width, this.properties.min_width);
              }
              if (this.properties.max_width) {
                this.properties.width = Math.min(this.properties.width, this.properties.max_width);
              }
            }
          }
          if (this.plot) {
            this.plot.refresh();
          }
          evt.preventDefault();
        }
        _onMouseDown(evt) {
          const Mx = this.Mx;
          if (this.properties.center_location === void 0) {
            return;
          }
          if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
            return;
          }
          if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
            return;
          }
          if (this.properties.prevent_drag) {
            return;
          }
          let lineWidth = this.properties.center_line_style.lineWidth !== void 0 ? this.properties.center_line_style.lineWidth : 1;
          let elineWidth = this.properties.edge_line_style.lineWidth !== void 0 ? this.properties.edge_line_style.lineWidth : 1;
          if (this.properties.direction === "vertical") {
            if (Math.abs(this.properties.loc_1 - evt.xpos) < elineWidth + 5 || Math.abs(this.properties.loc_2 - evt.xpos) < elineWidth + 5) {
              this.edge_dragging = !this.properties.prevent_resize;
              evt.preventDefault();
            } else if (Math.abs(this.properties.center_location - evt.xpos) < lineWidth + 5) {
              this.dragging = !this.properties.prevent_move;
              evt.preventDefault();
            }
          } else if (this.properties.direction === "horizontal") {
            if (Math.abs(this.properties.loc_1 - evt.ypos) < elineWidth + 5 || Math.abs(this.properties.loc_2 - evt.ypos) < elineWidth + 5) {
              this.edge_dragging = !this.properties.prevent_resize;
              evt.preventDefault();
            } else if (Math.abs(this.properties.center_location - evt.ypos) < lineWidth + 5) {
              this.dragging = !this.properties.prevent_move;
              evt.preventDefault();
            }
          }
        }
        _onDocMouseUp() {
          const Mx = this.Mx;
          if (!this.dragging || !this.edge_dragging) {
            return;
          }
          this.dragging = false;
          this.edge_dragging = false;
          let evt = document.createEvent("Event");
          evt.initEvent("accordiontag", true, true);
          evt.center = this.properties.center;
          evt.width = this.properties.width;
          mx.dispatchEvent(Mx, evt);
          this.emit("change", {
            center: this.properties.center,
            width: this.properties.width
          });
        }
        _onCenterChange(center) {
          if (this.plot) {
            var Mx = this.Mx;
            var evt = document.createEvent("Event");
            evt.initEvent("accordiontag", true, true);
            this.emit("change", {
              center: this.properties.center,
              width: this.properties.width
            });
            evt.center = this.properties.center;
            evt.width = this.properties.width;
            mx.dispatchEvent(Mx, evt);
            this.plot.redraw();
          }
        }
        _onWidthChange(width) {
          if (this.plot) {
            var Mx = this.Mx;
            var evt = document.createEvent("Event");
            evt.initEvent("accordiontag", true, true);
            this.emit("change", {
              center: this.properties.center,
              width: this.properties.width
            });
            evt.center = this.properties.center;
            evt.width = this.properties.width;
            mx.dispatchEvent(Mx, evt);
            this.plot.redraw();
          }
        }
        /**
         * @deprecated use .center(value)
         */
        set_center(width) {
          this.center(width);
        }
        /**
         * @deprecated use .width(value)
         */
        set_width(width) {
          this.width(width);
        }
        /**
         * @deprecated use .highlight(value) instead
         */
        set_highlight(ishighlight) {
          this.highlight(ishighlight);
        }
        /**
         * @deprecated use .edge_highlight(value) instead
         */
        set_edge_highlight(ishighlight) {
          this.edge_highlight(ishighlight);
        }
        /**
         * @deprecated use .display(value)
         */
        set_visible(isVisible) {
          this.display(false);
        }
        /**
         * @deprecated use .mode(value)
         */
        set_mode(mode) {
          this.mode(mode);
        }
        /**
         * @deprecated use .center()
         */
        get_center() {
          return this.properties.center();
        }
        /**
         * @deprecated use .width()
         */
        get_width() {
          return this.properties.width();
        }
      }
      module.exports = AccordionPlugin;
    })();
  }
});

// node_modules/sigplot/js/sigplot.annotations.js
var require_sigplot_annotations = __commonJS({
  "node_modules/sigplot/js/sigplot.annotations.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var AnnotationPlugin = function(options) {
        this.options = options === void 0 ? {} : options;
        if (this.options.display === void 0) {
          this.options.display = true;
        }
        this.options.textBaseline = this.options.textBaseline || "alphabetic";
        this.options.textAlign = this.options.textAlign || "left";
        this.annotations = [];
      };
      AnnotationPlugin.prototype = {
        init: function(plot) {
          var self2 = this;
          this.plot = plot;
          var Mx = this.plot._Mx;
          this.onmousemove = function(evt) {
            if (self2.annotations.length === 0) {
              return;
            }
            if (self2.options.prevent_hover) {
              return;
            }
            if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
              self2.set_highlight(false);
              return;
            }
            if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
              self2.set_highlight(false);
              return;
            }
            var need_refresh = false;
            for (var i = 0; i < self2.annotations.length; i++) {
              var annotation = self2.annotations[i];
              var pxl = {
                x: void 0,
                y: void 0
              };
              if (annotation.absolute_placement) {
                pxl.x = annotation.x;
                pxl.y = annotation.y;
              }
              if (annotation.pxl_x !== void 0) {
                pxl.x = annotation.pxl_x;
              }
              if (annotation.pxl_y !== void 0) {
                pxl.y = annotation.pxl_y;
              }
              var res = mx.real_to_pixel(Mx, annotation.x, annotation.y);
              if (pxl.x === void 0) {
                pxl.x = res.x;
              }
              if (pxl.y === void 0) {
                pxl.y = res.y;
              }
              var rect_upperleft = {
                x: pxl.x,
                y: pxl.y
              };
              if (annotation.value instanceof HTMLImageElement || annotation.value instanceof HTMLCanvasElement || typeof HTMLVideoElement !== "undefined" && annotation.value instanceof HTMLVideoElement) {
                rect_upperleft.x -= annotation.width / 2;
                rect_upperleft.y -= annotation.height / 2;
              } else {
                rect_upperleft.y -= annotation.height;
              }
              if (mx.inrect(evt.xpos, evt.ypos, rect_upperleft.x, rect_upperleft.y, annotation.width, annotation.height)) {
                if (!annotation.highlight) {
                  self2.set_highlight(true, [annotation], pxl.x, pxl.y);
                  need_refresh = true;
                }
              } else {
                if (annotation.highlight) {
                  self2.set_highlight(false, [annotation]);
                  need_refresh = true;
                }
                annotation.selected = void 0;
              }
            }
            if (self2.plot && need_refresh) {
              self2.plot.refresh();
            }
          };
          this.plot.addListener("mmove", this.onmousemove);
          this.onmousedown = function(evt) {
            for (var i = 0; i < self2.annotations.length; i++) {
              if (self2.annotations[i].highlight) {
                self2.annotations[i].selected = true;
              }
            }
          };
          this.plot.addListener("mdown", this.onmousedown);
          this.onmouseup = function(evt) {
            for (var i = 0; i < self2.annotations.length; i++) {
              if (self2.annotations[i].selected) {
                var evt = document.createEvent("Event");
                evt.initEvent("annotationclick", true, true);
                evt.annotation = self2.annotations[i];
                var executeDefault = mx.dispatchEvent(self2.plot._Mx, evt);
                if (executeDefault && self2.annotations[i].onclick) {
                  self2.annotations[i].onclick();
                }
              }
              self2.annotations[i].selected = void 0;
            }
          };
          document.addEventListener("mouseup", this.onmouseup, false);
        },
        set_highlight: function(state, annotations, x, y) {
          var _annotations = annotations || this.annotations;
          for (var i = 0; i < _annotations.length; i++) {
            var evt = document.createEvent("Event");
            evt.initEvent("annotationhighlight", true, true);
            evt.annotation = _annotations[i];
            evt.state = state;
            evt.x = x;
            evt.y = y;
            var executeDefault = mx.dispatchEvent(this.plot._Mx, evt);
            if (executeDefault) {
              _annotations[i].highlight = state;
            }
          }
        },
        menu: function() {
          var _display_handler = /* @__PURE__ */ function(self2) {
            return function() {
              self2.options.display = !self2.options.display;
              self2.plot.redraw();
            };
          }(this);
          var _clearall_handler = /* @__PURE__ */ function(self2) {
            return function() {
              self2.annotations = [];
              self2.plot.redraw();
            };
          }(this);
          return {
            text: "Annotations...",
            menu: {
              title: "ANNOTATIONS",
              items: [{
                text: "Display",
                checked: this.options.display,
                style: "checkbox",
                handler: _display_handler
              }, {
                text: "Clear All",
                handler: _clearall_handler
              }]
            }
          };
        },
        add_annotation: function(annotation) {
          this.annotations.push(annotation);
          this.plot.redraw();
          return this.annotations.length;
        },
        clear_annotations: function() {
          this.annotations = [];
          this.plot.redraw();
        },
        refresh: function(canvas) {
          if (!this.options.display) {
            return;
          }
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var ctx = canvas.getContext("2d");
          var self2 = this;
          ctx.save();
          ctx.beginPath();
          ctx.rect(Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t);
          ctx.clip();
          mx.onCanvas(Mx, canvas, function() {
            for (var i = self2.annotations.length - 1; i >= 0; i--) {
              var annotation = self2.annotations[i];
              var pxl = {
                x: void 0,
                y: void 0
              };
              if (annotation.absolute_placement) {
                pxl.x = annotation.x;
                pxl.y = annotation.y;
              }
              if (annotation.pxl_x !== void 0) {
                pxl.x = annotation.pxl_x;
              }
              if (annotation.pxl_y !== void 0) {
                pxl.y = annotation.pxl_y;
              }
              var res = mx.real_to_pixel(Mx, annotation.x, annotation.y);
              if (pxl.x === void 0) {
                pxl.x = res.x;
              }
              if (pxl.y === void 0) {
                pxl.y = res.y;
              }
              if (!mx.inrect(pxl.x, pxl.y, Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t)) {
                continue;
              }
              if (annotation.value instanceof HTMLImageElement || annotation.value instanceof HTMLCanvasElement || typeof HTMLVideoElement !== "undefined" && annotation.value instanceof HTMLVideoElement) {
                annotation.width = annotation.value.width;
                annotation.height = annotation.value.height;
                ctx.drawImage(annotation.value, pxl.x - annotation.width / 2, pxl.y - annotation.height / 2);
              } else {
                ctx.font = annotation.font || "bold italic 20px new century schoolbook";
                if (!annotation.highlight) {
                  ctx.fillStyle = annotation.color || Mx.fg;
                } else {
                  ctx.fillStyle = annotation.highlight_color || Mx.hi;
                }
                ctx.globalAlpha = 1;
                annotation.width = ctx.measureText(annotation.value).width;
                annotation.height = ctx.measureText("M").width;
                ctx.textBaseline = annotation.textBaseline || self2.options.textBaseline;
                ctx.textAlign = annotation.textAlign || self2.options.textAlign;
                ctx.fillText(annotation.value, pxl.x, pxl.y);
              }
              if (annotation.highlight && annotation.popup) {
                mx.render_message_box(Mx, annotation.popup, pxl.x + 5, pxl.y + 5, annotation.popupTextColor);
              }
            }
          });
          ctx.restore();
        },
        dispose: function() {
          this.plot = void 0;
          this.annotations = void 0;
        }
      };
      module.exports = AnnotationPlugin;
    })();
  }
});

// node_modules/sigplot/js/sigplot.boxes.js
var require_sigplot_boxes = __commonJS({
  "node_modules/sigplot/js/sigplot.boxes.js"(exports, module) {
    (function() {
      var _3 = (init_index_all(), __toCommonJS(index_all_exports));
      var common = require_common();
      var m = require_m();
      var mx = require_mx();
      class BoxesPlugin {
        /**
         * @constructor
         * 
         * @param {Object} options - options for the plugin
         * @param {Boolean} options.display - controls if boxes should be displayed or hidden
         * @param {Boolean} options.enableSelect - controls if boxes can be selected with the mouse
         * @param {Boolean} options.enableMove - controls if boxes can be moved with the mouse
         * @param {Boolean} options.enableResize - controls if boxes can be resized with the mouse
         * @param {Number} options.lineWidth - the line width (in pixels) for drawing the box
         * @param {Number} options.alpha - the transparency for drawing the box fill
         * @param {Boolean} options.fill - if boxes should be filled or not
         * @param {*} options.strokeStyle - the canvas style to be used for the line and box text
         * @param {*} options.fillStyle - the canvas style to be used for the box fill
         * @param {Boolean} options.absolutePlacement - if boxes x,y,w,h are in pixels instead of real coordinates
         * 
         * @returns {BoxesPlugin}
         */
        constructor({
          display = true,
          enableSelect = false,
          enableMove = false,
          enableResize = false,
          lineWidth = 1,
          alpha = 0.5,
          font,
          fill = false,
          strokeStyle,
          fillStyle,
          absolutePlacement = false
        } = {}) {
          this.options = {};
          this.options.display = display;
          this.options.enableSelect = enableSelect;
          this.options.enableMove = enableMove;
          this.options.enableResize = enableResize;
          this.options.lineWidth = lineWidth;
          this.options.alpha = alpha;
          this.options.font = font;
          this.options.fill = fill;
          this.options.strokeStyle = strokeStyle;
          this.options.fillStyle = fillStyle;
          this.options.absolutePlacement = absolutePlacement;
        }
        /**
         * Initializer called when plot.add_plugin() is used.
         * This should not be called directly.
         */
        init(plot) {
          this.plot = plot;
          this.boxes = [];
          this._clickTimer = null;
          this._onMouseDown = this._onMouseDown.bind(this);
          this._onMouseMove = this._onMouseMove.bind(this);
          this._onMouseClick = this._onMouseClick.bind(this);
          this.plot.addListener("mdown", this._onMouseDown);
          this.plot.addListener("mmove", this._onMouseMove);
          this.plot.addListener("mup", this._onMouseClick);
          this.plot.addListener("mdblclick", this._onMouseClick);
        }
        //////////////////////////////////////////////////////////////////////
        // Public Methods
        /**
         * Get/Set display property.
         */
        display(val) {
          if (val === void 0) {
            return this.options.display;
          } else {
            this.options.display = val;
            this.plot.refresh();
          }
        }
        /**
         * Get/Set enableSelect property.
         */
        enableSelect(val) {
          if (val === void 0) {
            return this.options.enableSelect;
          } else {
            this.options.enableSelect = val;
            if (this.options.enableSelect === false) {
              _3.each(this.boxes, (box) => {
                box.selected = void 0;
              });
            }
            this.plot.refresh();
          }
        }
        /**
         * Get/Set enableMove property.
         */
        enableMove(val) {
          if (val === void 0) {
            return this.options.enableMove;
          } else {
            this.options.enableMove = val;
            this.plot.refresh();
          }
        }
        /**
         * Get/Set enableResize property.
         */
        enableResize(val) {
          if (val === void 0) {
            return this.options.enableResize;
          } else {
            this.options.enableResize = val;
            this.plot.refresh();
          }
        }
        /**
         * Get list of all boxes.
         */
        getBoxes() {
          return this.boxes;
        }
        /**
         * Add a new box.
         *
         * @param {Object} box - the box to add
         
         * @param {Number} box.x - upper left corner x position of box
         * @param {Number} box.y - upper left corner y position of box
         * @param {Number} box.w - the width of the box along the x-dimension
         * @param {Number} box.h - the height of the box along the x-dimension
         * @param {string} box.text - a text label for the box
         * @param {Boolen} box.fill - true if you want the box to be filled in
         * @param {string} box.fillStyle - the fillStyle to use, defaults to strokeStyle
         * @param {string} box.strokeStyle - the strokeStyle to use, defaults to the default fore-ground color
         * @param {Number} box.alpha - the alpha transparency to use
         * @param {Number} box.lineWidth - the width for the box outline
         * @param {Boolen} box.absolutePlacement - true if you want the box x,y,w,h coordinates to be pixel instead of real
         * 
         * @returns the unique id for the box
         */
        addBox(box) {
          const Mx = this.plot._Mx;
          const _box = {
            x: box.x,
            y: box.y,
            w: box.w,
            h: box.h,
            text: box.text,
            id: common.uuidv4(),
            fill: box.fill,
            fillStyle: box.fillStyle,
            alpha: box.alpha,
            strokeStyle: box.strokeStyle,
            lineWidth: box.lineWidth,
            absolutePlacement: box.absolutePlacement
          };
          if (box.absolute_placement) {
            _box.absolutePlacement = box.absolute_placement;
          }
          this.boxes.push(_box);
          this.plot.redraw();
          const evt = document.createEvent("Event");
          evt.box = _box;
          evt.initEvent("boxadd", true, true);
          mx.dispatchEvent(Mx, evt);
          return _box.id;
        }
        /**
         * Brings a box to the front of the z-order
         * 
         * @param {string} id - the unique id of the box to remove
         */
        getSelectedBoxes() {
          const selectedBoxes = [];
          let box;
          let ii;
          for (ii = this.boxes.length - 1; ii > -1; ii--) {
            box = this.boxes[ii];
            if (box.selected) {
              selectedBoxes.push(box);
            }
          }
          return selectedBoxes;
        }
        /**
         * Brings a box to the front of the z-order
         * 
         * @param {string} id - the unique id of the box to remove
         */
        bringBoxToFront(id) {
          let box;
          let ii;
          for (ii = this.boxes.length - 1; ii > -1; ii--) {
            box = this.boxes[ii];
            if (box.id === id) {
              this.boxes.splice(ii, 1);
              this.boxes.push(box);
              break;
            }
          }
        }
        /**
         * Sends a box to the back of the z-order
         * 
         * @param {string} id - the unique id of the box to remove
         */
        sendBoxToBack(id) {
          let box;
          let ii;
          for (ii = this.boxes.length - 1; ii > -1; ii--) {
            box = this.boxes[ii];
            if (box.id === id) {
              this.boxes.splice(ii, 1);
              this.boxes.splice(0, 0, box);
              break;
            }
          }
        }
        /**
         * Removes a box.
         * 
         * @param {string} id - the unique id of the box to remove
         */
        removeBox(id) {
          const Mx = this.plot._Mx;
          let box;
          let ii;
          for (ii = this.boxes.length - 1; ii > -1; ii--) {
            box = this.boxes[ii];
            if (box.id === id) {
              this.boxes.splice(ii, 1);
              const evt = document.createEvent("Event");
              evt.box = box;
              evt.initEvent("boxremove", true, true);
              mx.dispatchEvent(Mx, evt);
              break;
            }
          }
          this.plot.redraw();
        }
        /**
         * Removes all boxes
         */
        clearBoxes() {
          const Mx = this.plot._Mx;
          let box;
          let ii;
          for (ii = this.boxes.length - 1; ii > -1; ii--) {
            box = this.boxes[ii];
            this.boxes.splice(ii, 1);
            const evt = document.createEvent("Event");
            evt.box = box;
            evt.initEvent("boxremove", true, true);
            mx.dispatchEvent(Mx, evt);
          }
          this.plot.redraw();
        }
        //////////////////////////////////////////////////////////////////////
        // Deprecated APIs
        add_box(box) {
          return this.addBox(box);
        }
        remove_box(id) {
          return this.removeBox(id);
        }
        clear_boxes(box) {
          return this.clearBoxes();
        }
        //////////////////////////////////////////////////////////////////////
        // Internal Methods
        _getControlPoints(box) {
          const rect = mx.real_box_to_pixel(this.plot._Mx, box.x, box.y, box.w, box.h);
          const ul = rect.ul;
          const lr = rect.lr;
          const ll = {
            x: ul.x,
            y: lr.y
          };
          const ur = {
            x: lr.x,
            y: ul.y
          };
          const um = {
            x: (ul.x + lr.x) / 2,
            y: ul.y
          };
          const lm = {
            x: (ul.x + lr.x) / 2,
            y: lr.y
          };
          const ml = {
            x: ul.x,
            y: (ul.y + lr.y) / 2
          };
          const mr = {
            x: lr.x,
            y: (ul.y + lr.y) / 2
          };
          return {
            ul,
            lr,
            ll,
            ur,
            um,
            lm,
            ml,
            mr
          };
        }
        // Checks if the xpos/ypos is within a box
        _isWithinBox(xpos, ypos, box) {
          const rect = mx.real_box_to_pixel(this.plot._Mx, box.x, box.y, box.w, box.h);
          const in_x = rect.ul.x <= xpos && xpos <= rect.lr.x;
          const in_y = rect.ul.y <= ypos && ypos <= rect.lr.y;
          return in_x && in_y;
        }
        // Checks if the xpos/ypos is over a box control point
        _isOverControlPoint(xpos, ypos, box) {
          const controlPoints = this._getControlPoints(box);
          for (const [key, value] of Object.entries(controlPoints)) {
            const dist_x = Math.abs(value.x - xpos);
            const dist_y = Math.abs(value.y - ypos);
            if (dist_x < 5 && dist_y < 5) {
              return key;
            }
          }
          return null;
        }
        // TODO convert this to using real-world coordinates
        _selectBoxes(xpos, ypos, multi_select) {
          const boxes_selected = [];
          for (let ii = this.boxes.length - 1; ii > -1; ii--) {
            const box = this.boxes[ii];
            const rect = mx.real_box_to_pixel(this.plot._Mx, box.x, box.y, box.w, box.h);
            const in_x = rect.ul.x <= xpos && xpos <= rect.lr.x;
            const in_y = rect.ul.y <= ypos && ypos <= rect.lr.y;
            if ((multi_select || boxes_selected.length === 0) && (in_x && in_y)) {
              boxes_selected.push(box);
              if (this.options.enableSelect) {
                box.selected = true;
              }
            } else if (multi_select || this._isOverControlPoint(xpos, ypos, box)) {
              boxes_selected.push(box);
              if (this.options.enableSelect) {
                box.selected = true;
              }
            } else {
              box.selected = void 0;
            }
          }
          return boxes_selected;
        }
        // Mouse down handler
        _onMouseDown(evt) {
          const Mx = this.plot._Mx;
          if (evt.which === 2) {
            return;
          }
          if (this.boxes.length === 0) {
            return;
          }
          if (!this.options.enableSelect && !this.options.enableMove && !this.options.enableResize) {
            return;
          }
          if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
            return;
          }
          if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
            return;
          }
          const boxes_selected = this._selectBoxes(evt.xpos, evt.ypos, false);
          if (boxes_selected.length > 0) {
            if (this.options.enableSelect) {
              boxes_selected[0].selected = true;
            }
            let controlPoint;
            if (this.options.enableResize) {
              controlPoint = this._isOverControlPoint(evt.xpos, evt.ypos, boxes_selected[0]);
            }
            this._selected = {
              x: evt.x,
              y: evt.y,
              orig_box: Object.assign({}, boxes_selected[0]),
              box: boxes_selected[0],
              controlPoint,
              which: evt.which
            };
            evt.preventDefault();
          }
        }
        _onMouseMove(evt) {
          const Mx = this.plot._Mx;
          if (this.boxes.length === 0) {
            return;
          }
          if (!this.options.enableMove && !this.options.enableResize) {
            return;
          }
          if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
            return;
          }
          if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
            return;
          }
          if (this._selected && this._selected.which === 1) {
            const pos = mx.pixel_to_real(Mx, evt.xpos - this._selected.xpos, evt.ypos - this._selected.ypos);
            const xdelta = evt.x - this._selected.x;
            const ydelta = evt.y - this._selected.y;
            if (this.options.enableMove) {
              if (!this._selected.controlPoint) {
                this._selected.box.x = this._selected.orig_box.x + xdelta;
                this._selected.box.y = this._selected.orig_box.y + ydelta;
              }
            }
            if (this.options.enableResize) {
              if (this._selected.controlPoint === "ul" || this._selected.controlPoint === "um" || this._selected.controlPoint === "ur") {
                if (Mx.origin === 1 || Mx.origin === 2) {
                  this._selected.box.y = this._selected.orig_box.y + ydelta;
                  this._selected.box.h = this._selected.orig_box.h + ydelta;
                } else {
                  this._selected.box.y = this._selected.orig_box.y + ydelta;
                  this._selected.box.h = this._selected.orig_box.h - ydelta;
                }
              } else if (this._selected.controlPoint === "ll" || this._selected.controlPoint === "lm" || this._selected.controlPoint === "lr") {
                if (Mx.origin === 1 || Mx.origin === 2) {
                  this._selected.box.h = this._selected.orig_box.h - ydelta;
                } else {
                  this._selected.box.h = this._selected.orig_box.h + ydelta;
                }
              }
              if (this._selected.controlPoint === "ul" || this._selected.controlPoint === "ml" || this._selected.controlPoint === "ll") {
                if (Mx.origin === 1 || Mx.origin === 4) {
                  this._selected.box.x = this._selected.orig_box.x + xdelta;
                  this._selected.box.w = this._selected.orig_box.w - xdelta;
                } else {
                  this._selected.box.x = this._selected.orig_box.x + xdelta;
                  this._selected.box.x = this._selected.orig_box.w - xdelta;
                }
              } else if (this._selected.controlPoint === "ur" || this._selected.controlPoint === "mr" || this._selected.controlPoint === "lr") {
                if (Mx.origin === 1 || Mx.origin === 4) {
                  this._selected.box.w = this._selected.orig_box.w + xdelta;
                } else {
                  this._selected.box.w = this._selected.orig_box.w - xdelta;
                }
              }
            }
            this.plot.redraw();
            evt.preventDefault();
          } else {
            let box, controlPoint, withinBox;
            let ii;
            let cursor = "default";
            for (ii = 0; ii < this.boxes.length; ii++) {
              box = this.boxes[ii];
              withinBox = this._isWithinBox(evt.xpos, evt.ypos, box);
              if (withinBox && this.options.enableMove) {
                cursor = "move";
              }
              controlPoint = this._isOverControlPoint(evt.xpos, evt.ypos, box);
              if (controlPoint && this.options.enableResize) {
                if (controlPoint === "ul" || controlPoint === "lr") {
                  cursor = "nw-resize";
                } else if (controlPoint === "ll" || controlPoint === "ur") {
                  cursor = "ne-resize";
                } else if (controlPoint === "lm" || controlPoint === "um") {
                  cursor = "ns-resize";
                } else if (controlPoint === "ml" || controlPoint === "mr") {
                  cursor = "ew-resize";
                }
                box.highlight = true;
              } else if (!controlPoint && box.highlight) {
                box.highlight = void 0;
              }
            }
            if (cursor !== Mx.root.style.cursor) {
              Mx.root.style.cursor = cursor;
            }
            this.plot.redraw();
          }
        }
        // Mouse click handler
        _onMouseClick(evt) {
          const Mx = this.plot._Mx;
          let allowDefault = true;
          if (this.options.enableSelect || this.options.enableMove || this.options.enableResize) {
            if (!this._selected) {
              const boxes_selected = this._selectBoxes(evt.xpos, evt.ypos, false);
              if (boxes_selected.length > 0) {
                if (this.options.enableSelect) {
                  boxes_selected[0].selected = true;
                }
                let controlPoint;
                if (this.options.enableResize) {
                  controlPoint = this._isOverControlPoint(evt.xpos, evt.ypos, boxes_selected[0]);
                }
                this._selected = {
                  x: evt.x,
                  y: evt.y,
                  orig_box: Object.assign({}, boxes_selected[0]),
                  box: boxes_selected[0],
                  controlPoint,
                  which: evt.which
                };
              }
            }
            const selected = this._selected;
            if (!selected) {
              return;
            }
            this._selected = void 0;
            const move_dist = mx.real_distance_to_pixel(
              this.plot._Mx,
              selected.orig_box.x,
              selected.orig_box.y,
              selected.box.x,
              selected.box.y
            );
            const size_dist = mx.real_distance_to_pixel(
              this.plot._Mx,
              selected.orig_box.x + selected.orig_box.w,
              selected.orig_box.y + selected.orig_box.h,
              selected.box.x + selected.box.w,
              selected.box.y + selected.box.h
            );
            if (Math.abs(move_dist.x) > 3 || Math.abs(move_dist.y) > 3 || Math.abs(size_dist.x) > 3 || Math.abs(size_dist.y) > 3) {
              if (selected.box.w < 0) {
                if (Mx.origin === 1 || Mx.origin === 4) {
                  selected.box.x = selected.box.x + selected.box.w;
                  selected.box.w = Math.abs(selected.box.w);
                } else {
                  selected.box.x = selected.box.x - selected.box.w;
                  selected.box.w = Math.abs(selected.box.w);
                }
              }
              if (selected.box.h < 0) {
                if (Mx.origin === 1 || Mx.origin === 2) {
                  selected.box.y = selected.box.y - selected.box.h;
                  selected.box.h = Math.abs(selected.box.h);
                } else {
                  selected.box.y = selected.box.y + selected.box.h;
                  selected.box.h = Math.abs(selected.box.h);
                }
              }
              const sevt = document.createEvent("Event");
              sevt.source = this;
              sevt.box = selected.box;
              sevt.action = evt.type;
              sevt.initEvent("boxmove", true, true);
              mx.dispatchEvent(Mx, sevt);
              evt.preventDefault();
              this.plot.redraw();
              return;
            } else {
              selected.box.x = selected.orig_box.x;
              selected.box.y = selected.orig_box.y;
              selected.box.w = selected.orig_box.w;
              selected.box.h = selected.orig_box.h;
            }
            const selected_boxes = [selected.box];
            if (this._clickTimer) {
              clearTimeout(this._clickTimer);
            }
            if (selected_boxes.length > 0 && this.options.enableSelect) {
              evt.preventDefault();
              allowDefault = false;
              this._clickTimer = setTimeout(() => {
                const sevt = document.createEvent("Event");
                sevt.source = this;
                sevt.boxes = selected_boxes;
                sevt.action = evt.type;
                sevt.which = evt.which;
                sevt.initEvent("boxselect", true, true);
                mx.dispatchEvent(Mx, sevt);
                this.plot.redraw();
              }, 200);
            }
          }
          this._selected = void 0;
          return allowDefault;
        }
        //////////////////////////////////////////////////////////////////////
        // Implementation of Plugin API
        /**
         * Return the Plugin menu to be contributed to the SigPlot main menu.
         */
        menu() {
          return {
            text: "Boxes...",
            menu: {
              title: "BOXES",
              items: [{
                text: "Display",
                checked: this.display(),
                style: "checkbox",
                handler: () => this.display(!this.display())
              }, {
                text: "Enable Select",
                checked: this.enableSelect(),
                style: "checkbox",
                handler: () => this.enableSelect(!this.enableSelect())
              }, {
                text: "Enable Move",
                checked: this.enableMove(),
                style: "checkbox",
                handler: () => this.enableMove(!this.enableMove())
              }, {
                text: "Enable Resize",
                checked: this.enableResize(),
                style: "checkbox",
                handler: () => this.enableResize(!this.enableResize())
              }, {
                text: "Clear All",
                handler: () => this.clearBoxes()
              }]
            }
          };
        }
        /**
         * Refresh the plugin by drawing upon the plot canvas.
         * 
         * @param {canvas} canvas 
         */
        refresh(canvas) {
          if (!this.options.display || this.boxes.length === 0) {
            return;
          }
          const Gx = this.plot._Gx;
          const Mx = this.plot._Mx;
          const ctx = canvas.getContext("2d");
          if (Gx.x_cut_press_on || Gx.y_cut_press_on) {
            return;
          }
          ctx.save();
          ctx.beginPath();
          ctx.rect(Mx.l, Mx.t, Mx.r - Mx.l, Mx.b - Mx.t);
          ctx.clip();
          let box;
          let x, y, w, h;
          let text_w;
          let ii;
          for (ii = 0; ii < this.boxes.length; ii++) {
            box = this.boxes[ii];
            if (box.absolutePlacement === true || this.options.absolutePlacement === true) {
              x = box.x + Mx.l;
              y = box.y + Mx.t;
              w = box.w;
              h = box.h;
            } else {
              const rect = mx.real_box_to_pixel(this.plot._Mx, box.x, box.y, box.w, box.h);
              x = rect.ul.x;
              y = rect.ul.y;
              w = rect.w;
              h = rect.h;
            }
            ctx.strokeStyle = box.strokeStyle || this.options.strokeStyle || Mx.fg;
            ctx.lineWidth = box.lineWidth || this.options.lineWidth;
            if (box.highlight) {
              ctx.lineWidth += 2;
            }
            if (ctx.lineWidth % 2 === 1) {
              x += 0.5;
              y += 0.5;
            }
            if (box.fill || box.selected || this.options.fill) {
              ctx.globalAlpha = box.alpha || this.options.alpha;
              ctx.fillStyle = box.fillStyle || this.options.fillStyle || ctx.strokeStyle;
              ctx.fillRect(x, y, w, h);
              ctx.globalAlpha = 1;
            }
            ctx.strokeRect(
              x,
              y,
              w,
              h
            );
            if (this.options.enableResize) {
              ctx.strokeStyle = box.strokeStyle || this.options.strokeStyle || Mx.fg;
              ctx.fillStyle = box.strokeStyle || this.options.strokeStyle || Mx.fg;
              ctx.fillRect(x - 3, y - 3, 6, 6);
              ctx.fillRect(x + w - 3, y - 3, 6, 6);
              ctx.fillRect(x + w - 3, y + h - 3, 6, 6);
              ctx.fillRect(x - 3, y + h - 3, 6, 6);
              ctx.fillRect(x + w / 2 - 3, y - 3, 6, 6);
              ctx.fillRect(x + w / 2 - 3, y + h - 3, 6, 6);
              ctx.fillRect(x - 3, y + h / 2 - 3, 6, 6);
              ctx.fillRect(x + w - 3, y + h / 2 - 3, 6, 6);
            }
            if (box.text) {
              ctx.save();
              ctx.font = box.font || this.options.font || Mx.text_h + "px Courier New, monospace";
              ctx.globalAlpha = 1;
              ctx.textAlign = "end";
              ctx.fillStyle = box.strokeStyle || this.options.strokeStyle || Mx.fg;
              let letter_w = ctx.measureText("M").width;
              x = x - letter_w;
              y = y - letter_w / 3;
              text_w = ctx.measureText(box.text).width;
              if (x - text_w < Mx.l) {
                x = x + w;
              }
              ctx.fillText(box.text, x, y);
              ctx.restore();
            }
          }
          ctx.restore();
        }
        dispose() {
          this.plot.removeListener("mdown", this._onMouseDown);
          this.plot.removeListener("mmove", this._onMouseMove);
          this.plot.removeListener("mup", this._onMouseClick);
          this.plot.removeListener("mdblclick", this._onMouseClick);
          this.plot = void 0;
          this.boxes = [];
          if (this._clickTimer) {
            clearTimeout(this._clickTimer);
          }
        }
      }
      module.exports = BoxesPlugin;
    })();
  }
});

// node_modules/sigplot/js/sigplot.playback.js
var require_sigplot_playback = __commonJS({
  "node_modules/sigplot/js/sigplot.playback.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var common = require_common();
      var PlaybackControlsPlugin = function(options) {
        this.options = {
          display: true,
          size: 25,
          lineWidth: 2,
          fillStyle: false
        };
        common.update(this.options, options);
        this.state = "paused";
        this.highlight = false;
      };
      PlaybackControlsPlugin.prototype = {
        init: function(plot) {
          this.plot = plot;
          var self2 = this;
          var Mx = this.plot._Mx;
          this.onmousemove = function(evt) {
            if (Mx.warpbox) {
              return;
            }
            if (self2.ismouseover(evt.xpos, evt.ypos)) {
              self2.set_highlight(true);
            } else {
              self2.set_highlight(false);
            }
          };
          this.plot.addListener("mmove", this.onmousemove);
          this.onmousedown = function(evt) {
            if (Mx.warpbox) {
              return;
            }
            if (self2.ismouseover(evt.xpos, evt.ypos)) {
              evt.preventDefault();
            }
          };
          this.plot.addListener("mdown", this.onmousedown);
          this.onmouseclick = function(evt) {
            if (Mx.warpbox) {
              return;
            }
            if (self2.ismouseover(evt.xpos, evt.ypos)) {
              self2.toggle();
              evt.preventDefault();
            }
          };
          this.plot.addListener("mclick", this.onmouseclick);
        },
        set_highlight: function(ishighlight) {
          if (ishighlight !== this.highlight) {
            this.highlight = ishighlight;
            this.plot.redraw();
          }
        },
        toggle: function(new_state) {
          if (!new_state) {
            if (this.state === "paused") {
              new_state = "playing";
            } else {
              new_state = "paused";
            }
          }
          if (new_state !== this.state) {
            if (this.plot) {
              var Mx = this.plot._Mx;
              var evt = document.createEvent("Event");
              evt.initEvent("playbackevt", true, true);
              evt.state = new_state;
              var executeDefault = mx.dispatchEvent(Mx, evt);
              if (executeDefault) {
                this.state = new_state;
              }
              this.plot.redraw();
            }
          }
        },
        addListener: function(what, callback) {
          var Mx = this.plot._Mx;
          mx.addEventListener(Mx, what, callback, false);
        },
        removeListener: function(what, callback) {
          var Mx = this.plot._Mx;
          mx.removeEventListener(Mx, what, callback, false);
        },
        ismouseover: function(xpos, ypos) {
          var position = this.position();
          var distance_from_ctr = Math.pow(xpos - position.x, 2) + Math.pow(ypos - position.y, 2);
          var R = this.options.size / 2;
          return distance_from_ctr < Math.pow(R, 2);
        },
        position: function() {
          if (this.options.position) {
            return this.options.position;
          } else if (this.plot) {
            var Mx = this.plot._Mx;
            var R = this.options.size / 2;
            return {
              x: Mx.l + R + this.options.lineWidth + 1,
              y: Mx.t + R + this.options.lineWidth + 1
            };
          } else {
            return {
              x: null,
              y: null
            };
          }
        },
        refresh: function(canvas) {
          if (!this.options.display) {
            return;
          }
          var Gx = this.plot._Gx;
          var Mx = this.plot._Mx;
          var ctx = canvas.getContext("2d");
          ctx.lineWidth = this.options.lineWidth;
          var R = this.options.size / 2;
          if (this.highlight) {
            ctx.lineWidth += 2;
            R += 1;
          }
          var position = this.position();
          ctx.beginPath();
          ctx.arc(position.x, position.y, R - ctx.lineWidth, 0, Math.PI * 2, true);
          ctx.closePath();
          ctx.strokeStyle = this.options.strokeStyle || Mx.fg;
          ctx.stroke();
          if (this.options.fillStyle) {
            ctx.fillStyle = this.options.fillStyle;
            ctx.fill();
          }
          if (this.state === "paused") {
            var p1 = {
              x: R * 0.8,
              y: R * 0.56
            };
            var p2 = {
              x: R * 1.45,
              y: R
            };
            var p3 = {
              x: R * 0.8,
              y: R * 1.45
            };
            p1.x += position.x - R;
            p2.x += position.x - R;
            p3.x += position.x - R;
            p1.y += position.y - R;
            p2.y += position.y - R;
            p3.y += position.y - R;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.closePath();
            ctx.fillStyle = this.options.strokeStyle || Mx.fg;
            ctx.fill();
          } else {
            ctx.lineCap = "round";
            ctx.lineWidth = Math.floor(Math.min(1, this.options.size / 8));
            var p1 = {
              x: R * 0.8,
              y: R / 2
            };
            var p2 = {
              x: R * 0.8,
              y: R * 1.5
            };
            p1.x += position.x - R;
            p2.x += position.x - R;
            p1.y += position.y - R;
            p2.y += position.y - R;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.closePath();
            ctx.stroke();
            var p1 = {
              x: R + R / 5,
              y: R / 2
            };
            var p2 = {
              x: R + R / 5,
              y: R * 1.5
            };
            p1.x += position.x - R;
            p2.x += position.x - R;
            p1.y += position.y - R;
            p2.y += position.y - R;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.closePath();
            ctx.stroke();
          }
          ctx.restore();
        },
        dispose: function() {
          this.plot = void 0;
          this.boxes = void 0;
        }
      };
      module.exports = PlaybackControlsPlugin;
    })();
  }
});

// node_modules/sigplot/js/sigplot.slider.js
var require_sigplot_slider = __commonJS({
  "node_modules/sigplot/js/sigplot.slider.js"(exports, module) {
    (function() {
      var m = require_m();
      var mx = require_mx();
      var common = require_common();
      var SliderPlugin = function(options) {
        this.options = {
          display: true,
          style: {
            lineWidth: 1,
            lineCap: "square"
            //, strokeStyle: "#FFFFFF", textStyle: "#FFFFFF"
          },
          direction: "vertical",
          // "vertical","horizontal","both" 
          name: "Slider",
          prevent_drag: false,
          add_box: false,
          // add boxes around values
          persistent_style: false,
          // highlights and/or boxes persist
          slider_ID: 0
          // each slider has a numerical int ID
        };
        common.update(this.options, options);
        this.position = void 0;
        this.location = void 0;
        this.paired_slider = void 0;
        this.name = this.options.name;
      };
      SliderPlugin.prototype = {
        /** @lends SliderPlugin */
        /**
         * Initialize the plugin
         */
        init: function(plot) {
          this.plot = plot;
          var Mx = plot._Mx;
          var self2 = this;
          this.onmousemove = function(evt) {
            if (self2.location === void 0) {
              return;
            }
            if (self2.options.prevent_drag) {
              return;
            }
            if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
              self2.set_highlight(false);
              return;
            }
            if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
              self2.set_highlight(false);
              return;
            }
            var lineWidth = self2.options.style.lineWidth;
            if (!self2.dragging) {
              if (Mx.warpbox) {
                return;
              }
              if (self2.options.direction === "vertical") {
                if (Math.abs(self2.location - evt.xpos) < lineWidth + 5) {
                  self2.set_highlight(true);
                } else {
                  self2.set_highlight(false);
                }
              } else if (self2.options.direction === "horizontal") {
                if (Math.abs(self2.location - evt.ypos) < lineWidth + 5) {
                  self2.set_highlight(true);
                } else {
                  self2.set_highlight(false);
                }
              } else if (self2.options.direction === "both") {
                if (Math.abs(self2.location.x - evt.xpos) < lineWidth + 5 && Math.abs(self2.location.y - evt.ypos) < lineWidth + 5) {
                  self2.set_highlight(true);
                } else {
                  self2.set_highlight(false);
                }
              }
              return;
            }
            var pos = mx.pixel_to_real(Mx, evt.xpos, evt.ypos);
            if (self2.options.direction === "vertical") {
              self2.location = evt.xpos;
              self2.position = pos.x;
            } else if (self2.options.direction === "horizontal") {
              self2.location = evt.ypos;
              self2.position = pos.y;
            } else if (self2.options.direction === "both") {
              self2.location.x = evt.xpos;
              self2.position.x = pos.x;
              self2.location.y = evt.ypos;
              self2.position.y = pos.y;
            }
            self2.plot.redraw();
            evt.preventDefault();
          };
          this.plot.addListener("mmove", this.onmousemove);
          this.onmousedown = function(evt) {
            if (self2.location === void 0) {
              return;
            }
            if (self2.options.prevent_drag) {
              return;
            }
            if (evt.xpos < Mx.l || evt.xpos > Mx.r) {
              return;
            }
            if (evt.ypos > Mx.b || evt.ypos < Mx.t) {
              return;
            }
            if (evt.slider_drag) {
              return;
            }
            var lineWidth = self2.options.style.lineWidth;
            if (self2.options.direction === "vertical") {
              if (Math.abs(self2.location - evt.xpos) < lineWidth + 5) {
                self2.dragging = true;
                evt.slider_drag = true;
                evt.preventDefault();
              }
            } else if (self2.options.direction === "horizontal") {
              if (Math.abs(self2.location - evt.ypos) < lineWidth + 5) {
                self2.dragging = true;
                evt.slider_drag = true;
                evt.preventDefault();
              }
            } else if (self2.options.direction === "both") {
              if (Math.abs(self2.location.x - evt.xpos) < lineWidth + 5 && Math.abs(self2.location.y - evt.ypos) < lineWidth + 5) {
                self2.dragging = true;
                evt.slider_drag = true;
                evt.preventDefault();
              }
            }
          };
          this.plot.addListener("mdown", this.onmousedown);
          this.onmouseup = function(evt) {
            if (!self2.dragging) {
              return;
            }
            evt.preventDefault();
            self2.dragging = false;
            var evt = document.createEvent("Event");
            evt.source = self2;
            evt.initEvent("slidertag", true, true);
            if (self2.options.direction === "both") {
              evt.location = self2.location ? JSON.parse(JSON.stringify(self2.location)) : void 0;
              evt.position = self2.position ? JSON.parse(JSON.stringify(self2.position)) : void 0;
            } else {
              evt.location = self2.location;
              evt.position = self2.position;
            }
            mx.dispatchEvent(Mx, evt);
            var evt = document.createEvent("Event");
            evt.initEvent("sliderdrag", true, true);
            if (self2.options.direction === "both") {
              evt.location = self2.location ? JSON.parse(JSON.stringify(self2.location)) : void 0;
              evt.position = self2.position ? JSON.parse(JSON.stringify(self2.position)) : void 0;
            } else {
              evt.location = self2.location;
              evt.position = self2.position;
            }
            mx.dispatchEvent(Mx, evt);
          };
          this.plot.addListener("mup", this.onmouseup);
        },
        menu: function() {
          var _display_handler = /* @__PURE__ */ function(self2) {
            return function() {
              self2.options.display = !self2.options.display;
              self2.plot.redraw();
            };
          }(this);
          var _center_handler = /* @__PURE__ */ function(self2) {
            return function() {
              var Mx = self2.plot._Mx;
              var stk = Mx.stk[Mx.level];
              var xctr = (stk.xmax - stk.xmin) / 2 + stk.xmin;
              var yctr = (stk.ymax - stk.ymin) / 2 + stk.ymin;
              if (self2.options.direction === "vertical") {
                self2.set_position(xctr);
              } else if (self2.options.direction === "horizontal") {
                self2.set_position(yctr);
              } else if (self2.options.direction === "both") {
                self2.set_position({
                  x: xctr,
                  y: yctr
                });
              }
            };
          }(this);
          return {
            text: this.name + "...",
            menu: {
              title: "SLIDER",
              items: [{
                text: "Display",
                checked: this.options.display,
                style: "checkbox",
                handler: _display_handler
              }, {
                text: "Center",
                handler: _center_handler
              }]
            }
          };
        },
        addListener: function(what, callback) {
          var Mx = this.plot._Mx;
          var self2 = this;
          var wrapped_cb = function(evt) {
            if (evt.source === self2) {
              return callback(evt);
            }
          };
          mx.addEventListener(Mx, what, wrapped_cb, false);
        },
        removeListener: function(what, callback) {
          var Mx = this.plot._Mx;
          mx.removeEventListener(Mx, what, callback, false);
        },
        pair: function(other_slider) {
          if (!other_slider) {
            this.paired_slider = null;
            return;
          }
          if (other_slider.direction !== this.direction) {
            throw "paired sliders must use the same direction setting";
          }
          this.paired_slider = other_slider;
        },
        set_highlight: function(ishighlight) {
          if (ishighlight !== this.highlight) {
            this.highlight = ishighlight;
            this.plot.redraw();
          }
        },
        set_position: function(position) {
          if (this.dragging) {
            return;
          }
          if (this.options.direction === "both") {
            if (this.position !== void 0 && this.position.x === position.x && this.position.y === position.y) {
              return;
            }
          } else {
            if (this.position === position) {
              return;
            }
          }
          this.set_highlight(false);
          var Mx = this.plot._Mx;
          if (this.options.direction === "both") {
            this.position = position ? JSON.parse(JSON.stringify(position)) : void 0;
          } else {
            this.position = position;
          }
          var pxl;
          if (this.options.direction === "both") {
            pxl = mx.real_to_pixel(Mx, this.position.x, this.position.y);
          } else {
            pxl = mx.real_to_pixel(Mx, this.position, this.position);
          }
          if (this.options.direction === "vertical") {
            this.location = pxl.x;
          } else if (this.options.direction === "horizontal") {
            this.location = pxl.y;
          } else if (this.options.direction === "both") {
            this.location = {
              x: pxl.x,
              y: pxl.y
            };
          }
          var evt = document.createEvent("Event");
          evt.initEvent("slidertag", true, true);
          if (this.options.direction === "both") {
            evt.location = this.location ? JSON.parse(JSON.stringify(this.location)) : void 0;
            evt.position = this.position ? JSON.parse(JSON.stringify(this.position)) : void 0;
          } else {
            evt.location = this.location;
            evt.position = this.position;
          }
          mx.dispatchEvent(Mx, evt);
          this.plot.redraw();
        },
        set_location: function(location) {
          if (this.dragging) {
            return;
          }
          if (this.options.direction === "both") {
            if (this.location !== void 0 && this.location.x === location.x && this.location.y === location.y) {
              return;
            }
          } else {
            if (this.location === location) {
              return;
            }
          }
          this.set_highlight(false);
          var Mx = this.plot._Mx;
          if (this.options.direction === "both") {
            this.location = location ? JSON.parse(JSON.stringify(location)) : void 0;
          } else {
            this.location = location;
          }
          var pos;
          if (this.options.direction === "both") {
            pos = mx.pixel_to_real(Mx, location.x, location.y);
          } else {
            pos = mx.pixel_to_real(Mx, location, location);
          }
          if (this.options.direction === "vertical") {
            this.position = pos.x;
          } else if (this.options.direction === "horizontal") {
            this.position = pos.y;
          } else if (this.options.direction === "both") {
            this.position = {
              x: pos.x,
              y: pos.y
            };
          }
          var evt = document.createEvent("Event");
          evt.initEvent("slidertag", true, true);
          if (this.options.direction === "both") {
            evt.location = this.location ? JSON.parse(JSON.stringify(this.location)) : void 0;
            evt.position = this.position ? JSON.parse(JSON.stringify(this.position)) : void 0;
          } else {
            evt.location = this.location;
            evt.position = this.position;
          }
          mx.dispatchEvent(Mx, evt);
          this.plot.redraw();
        },
        get_position: function() {
          return this.position;
        },
        get_location: function() {
          return this.location;
        },
        refresh: function(canvas) {
          if (!this.options.display) {
            return;
          }
          if (this.position === void 0) {
            return;
          }
          var Mx = this.plot._Mx;
          var ctx = canvas.getContext("2d");
          ctx.lineWidth = this.options.style.lineWidth;
          ctx.lineCap = this.options.style.lineCap;
          ctx.strokeStyle = this.options.style.strokeStyle !== void 0 ? this.options.style.strokeStyle : Mx.fg;
          if (this.dragging || this.highlight) {
            ctx.lineWidth = Math.ceil(ctx.lineWidth * 1.2);
          }
          var pxl;
          if (this.options.direction === "both") {
            pxl = mx.real_to_pixel(Mx, this.position.x, this.position.y);
          } else {
            pxl = mx.real_to_pixel(Mx, this.position, this.position);
          }
          if (this.options.direction === "vertical") {
            if (pxl.x < Mx.l || pxl.x > Mx.r) {
              return;
            }
            this.location = pxl.x;
          } else if (this.options.direction === "horizontal") {
            if (pxl.y < Mx.t || pxl.y > Mx.b) {
              return;
            }
            this.location = pxl.y;
          } else if (this.options.direction === "both") {
            if (pxl.x < Mx.l || pxl.x > Mx.r || (pxl.y < Mx.t || pxl.y > Mx.b)) {
              return;
            }
            this.location.x = pxl.x;
            this.location.y = pxl.y;
          }
          if (this.options.direction === "vertical") {
            ctx.beginPath();
            ctx.moveTo(this.location + 0.5, Mx.t);
            ctx.lineTo(this.location + 0.5, Mx.b);
            ctx.stroke();
          } else if (this.options.direction === "horizontal") {
            ctx.beginPath();
            ctx.moveTo(Mx.l, this.location + 0.5);
            ctx.lineTo(Mx.r, this.location + 0.5);
            ctx.stroke();
          } else if (this.options.direction === "both") {
            ctx.beginPath();
            ctx.moveTo(Mx.l, this.location.y + 0.5);
            ctx.lineTo(Mx.r, this.location.y + 0.5);
            ctx.closePath();
            ctx.moveTo(this.location.x + 0.5, Mx.t);
            ctx.lineTo(this.location.x + 0.5, Mx.b);
            ctx.stroke();
          }
          if (this.dragging || this.highlight || this.options.persistent_style) {
            var overlap_adjustment = 2 * Mx.text_h * this.options.slider_ID;
            if (this.options.direction === "vertical") {
              ctx.textBaseline = "alphabetic";
              ctx.textAlign = "left";
              ctx.fillStyle = this.options.style.textStyle !== void 0 ? this.options.style.textStyle : Mx.fg;
              ctx.font = Mx.font.font;
              var text = mx.format_g(this.position, 6, 3, true).trim();
              var text_w = ctx.measureText(text).width;
              if (this.location + 2 * text_w > Mx.r) {
                ctx.textAlign = "right";
                ctx.fillText(text, this.location - 15, Mx.t + 40 + overlap_adjustment);
              } else {
                ctx.fillText(text, this.location + 15, Mx.t + 40 + overlap_adjustment);
              }
              if (this.options.add_box) {
                if (this.location + 2 * text_w > Mx.r) {
                  ctx.rect(this.location - 2 * text_w, Mx.t + 20 + overlap_adjustment, 2 * text_w, 2 * Mx.text_h);
                  ctx.strokeStyle = this.options.style.strokeStyle;
                  ctx.stroke();
                } else {
                  ctx.rect(this.location + 0.5, Mx.t + 20 + overlap_adjustment, 2 * text_w, 2 * Mx.text_h);
                  ctx.strokeStyle = this.options.style.strokeStyle;
                  ctx.stroke();
                }
              }
            } else if (this.options.direction === "horizontal") {
              ctx.textBaseline = "alphabetic";
              ctx.textAlign = "left";
              ctx.fillStyle = this.options.style.textStyle !== void 0 ? this.options.style.textStyle : Mx.fg;
              ctx.font = Mx.font.font;
              var text = mx.format_g(this.position, 6, 3, true).trim();
              var text_w = ctx.measureText(text).width;
              overlap_adjustment = 2 * text_w * this.options.slider_ID;
              if (this.location - 2 * Mx.text_h > Mx.t) {
                ctx.fillText(text, Mx.l + 20 + overlap_adjustment, this.location - 5);
              } else {
                ctx.fillText(text, Mx.l + 20 + overlap_adjustment, this.location + 5 + Mx.text_h);
              }
              if (this.options.add_box) {
                if (this.location - 2 * Mx.text_h > Mx.t) {
                  ctx.rect(Mx.l + 15 + overlap_adjustment, this.location - 2 * Mx.text_h, 2 * text_w, 2 * Mx.text_h);
                  ctx.strokeStyle = this.options.style.strokeStyle;
                  ctx.stroke();
                } else {
                  ctx.rect(Mx.l + 15 + overlap_adjustment, this.location, 2 * text_w, 2 * Mx.text_h);
                  ctx.strokeStyle = this.options.style.strokeStyle;
                  ctx.stroke();
                }
              }
            } else if (this.options.direction === "both") {
            }
            if (this.paired_slider) {
              if (this.options.direction === "vertical") {
                var delta = this.position - this.paired_slider.position;
                var locdelta = this.location - this.paired_slider.location;
                var ypos = Mx.t + Math.round((Mx.b - Mx.t) / 2);
                mx.textline(Mx, this.location, ypos, this.paired_slider.location, ypos, {
                  mode: "dashed",
                  on: 3,
                  off: 3
                });
                ctx.textBaseline = "alphabetic";
                ctx.textAlign = "center";
                ctx.fillStyle = this.options.style.textStyle !== void 0 ? this.options.style.textStyle : Mx.fg;
                ctx.font = Mx.font.font;
                var text = mx.format_g(delta, 6, 3, true);
                ctx.fillText(text, this.location - Math.round(locdelta / 2), ypos - 5);
              } else if (this.options.direction === "horizontal") {
                var delta = this.position - this.paired_slider.position;
                var locdelta = this.location - this.paired_slider.location;
                var xpos = Mx.l + Math.round((Mx.r - Mx.l) / 2);
                mx.textline(Mx, xpos, this.location, xpos, this.paired_slider.location, {
                  mode: "dashed",
                  on: 3,
                  off: 3
                });
                ctx.textBaseline = "alphabetic";
                ctx.textAlign = "left";
                ctx.fillStyle = this.options.style.textStyle !== void 0 ? this.options.style.textStyle : Mx.fg;
                ctx.font = Mx.font.font;
                var text = mx.format_g(delta, 6, 3, true);
                ctx.fillText(text, xpos + 5, this.location - Math.round(locdelta / 2));
              } else if (this.options.direction === "both") {
              }
            }
          }
        },
        dispose: function() {
          this.plot.removeListener("mmove", this.onmousemove);
          document.removeEventListener("mouseup", this.onmouseup, false);
          this.plot = void 0;
          this.position = void 0;
        }
      };
      module.exports = SliderPlugin;
    })();
  }
});

// node_modules/sigplot/js/sigplot.js
var require_sigplot = __commonJS({
  "node_modules/sigplot/js/sigplot.js"(exports, module) {
    (function() {
      var version = "version-PLACEHOLDER";
      var _3 = (init_index_all(), __toCommonJS(index_all_exports));
      var Spinner = require_spin();
      var common = require_common();
      var sigfile = require_sigfile();
      var bluefile = sigfile.bluefile;
      var matfile = sigfile.matfile;
      var m = require_m();
      var mx = require_mx();
      var Layer1D = require_sigplot_layer1d();
      var Layer2D = require_sigplot_layer2d();
      var Layer1DSDS = require_sigplot_layer1dSDS();
      var Layer2DSDS = require_sigplot_layer2dSDS();
      var Plugin = require_sigplot_plugin();
      var AccordionPlugin = require_sigplot_accordion();
      var AnnotationPlugin = require_sigplot_annotations();
      var BoxesPlugin = require_sigplot_boxes();
      var PlaybackControlsPlugin = require_sigplot_playback();
      var SliderPlugin = require_sigplot_slider();
      function sigplot2(element, options) {
        if (!(this instanceof sigplot2)) {
          return new sigplot2.Plot(element, options);
        }
      }
      sigplot2.bluefile = bluefile;
      sigplot2.matfile = matfile;
      sigplot2.common = common;
      sigplot2.m = m;
      sigplot2.mx = mx;
      sigplot2.Layer1D = Layer1D;
      sigplot2.Layer2D = Layer2D;
      sigplot2.version = version;
      var KEYPRESS_HELP = "Keypress Table:\n--------------\n?       - Main help box.\nA       - Toggle display x,y readouts:\n          (absc) -> (index) -> (1/absc) -> (time).\nB       - Toggle LM Drag Mode:\n          (box) -> (horizontal) -> (vertical).\nC       - Toggle controls.\nK       - Show Marker.\nL       - Toggle legend.\nM       - Pops up main menu\nR       - Toggle display specs (x/y readout)\nS       - Toggle display specs and axes.\nT       - Popup box with timecode value at mouse.\nX       - In 1D mode, popup box with X value at mouse.\n        - In 2D mode, toggle x-cut display.\nY       - In 1D mode, popup box with Y value at mouse.\n        - In 2D mode, toggle y-cut display.\nP       - In 2D mode, displays p-cuts along side and bottom.\nF       - Toggle fullscreen.\nCntrl+I - Invert colors.";
      var MAIN_HELP = "To zoom, press and drag the left mouse (LM) over the region of interest and release. To unzoom, press right mouse (RM).  Press the middle mouse (MM) button or press the 'M' key to open the main menu.View the function of all keypresses by selecting 'Keypress Info' from the main menu.";
      var SPINNER_OPTS = {
        lines: 13,
        // The number of lines to draw
        length: 7,
        // The length of each line
        width: 4,
        // The line thickness
        radius: 10,
        // The radius of the inner circle
        corners: 1,
        // Corner roundness (0..1)
        rotate: 0,
        // The rotation offset
        color: "#FFF",
        // #rgb or #rrggbb
        speed: 1,
        // Rounds per second
        trail: 60,
        // Afterglow percentage
        shadow: false,
        // Whether to render a shadow
        hwaccel: false,
        // Whether to use hardware acceleration
        className: "spinner",
        // The CSS class to assign to the spinner
        zIndex: 2e9,
        // The z-index (defaults to 2000000000)
        top: "auto",
        // Top position relative to parent in px
        left: "auto"
        // Left position relative to parent in px
      };
      sigplot2.browserIsCompatible = function browserIsCompatible() {
        var test_canvas = document.createElement("canvas");
        var hascanvas = test_canvas.getContext ? true : false;
        var hasarraybuf = "ArrayBuffer" in window;
        return hascanvas && hasarraybuf;
      };
      var Plot = function(element, options) {
        if (!sigplot2.browserIsCompatible()) {
          throw "Browser is not compatible";
        }
        this._Mx = mx.open(element);
        var Mx = this._Mx;
        this._Gx = new GX();
        this._Gx.parent = element;
        this.mouseOnCanvas = false;
        if (!options) {
          options = {};
        }
        plot_init(this, options);
        this.mimicListeners = {
          other: null,
          listeners: {
            zoom: null,
            unzoom: null,
            xpan: null,
            ypan: null
          }
        };
        this._refresh();
        this.onmousemove = /* @__PURE__ */ function(plot) {
          return function(e) {
            var Mx2 = plot._Mx;
            var Gx = plot._Gx;
            var rect = e.target.getBoundingClientRect();
            var xpos = e.offsetX === void 0 ? e.pageX - rect.left - window.scrollX : e.offsetX;
            var ypos = e.offsetX === void 0 ? e.pageY - rect.top - window.scrollY : e.offsetY;
            var re = pixel_to_real(plot, xpos, ypos);
            Gx.retx = re.x;
            Gx.rety = re.y;
            if (Mx2.widget) {
              return;
            }
            display_specs(plot);
            var evt = document.createEvent("Event");
            evt.initEvent("mmove", true, true);
            evt.originalEvent = e;
            evt.xpos = xpos;
            evt.ypos = ypos;
            evt.x = Gx.retx;
            evt.y = Gx.rety;
            var executeDefault = mx.dispatchEvent(Mx2, evt);
            if (!executeDefault) {
              return;
            }
            if (Gx.cross) {
              if (Mx2.warpbox) {
                if (Gx.cross_xpos !== void 0) {
                  mx.rubberline(
                    Mx2,
                    Gx.cross_xpos,
                    Mx2.t,
                    Gx.cross_xpos,
                    Mx2.b
                  );
                }
                if (Gx.cross_ypos !== void 0) {
                  mx.rubberline(
                    Mx2,
                    Mx2.l,
                    Gx.cross_ypos,
                    Mx2.r,
                    Gx.cross_ypos
                  );
                }
                Gx.cross_xpos = void 0;
                Gx.cross_ypos = void 0;
              } else {
                if (plot.mouseOnCanvas) {
                  draw_crosshairs(plot);
                  if (Gx.p_cuts && Gx.lyr.length === 1 && Gx.lyr[0].hcb["class"] === 2) {
                    if (!Gx.y_cut_press_on && !Gx.x_cut_press_on) {
                      draw_p_cuts(plot);
                    }
                  }
                }
              }
            }
            if (Gx.cntrls === 2) {
              var evt = document.createEvent("Event");
              evt.initEvent("mtag", true, true);
              evt.originalEvent = e;
              evt.x = Gx.retx;
              evt.y = Gx.rety;
              evt.xpos = xpos;
              evt.ypos = ypos;
              mx.dispatchEvent(Mx2, evt);
            }
          };
        }(this);
        this.throttledOnMouseMove = m.throttle(
          this._Gx.scroll_time_interval,
          this.onmousemove
        );
        mx.addEventListener(Mx, "mousemove", this.throttledOnMouseMove, false);
        this.onmouseout = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            if (plot.mouseOnCanvas) {
              plot.mouseOnCanvas = false;
              if (Gx.autohide_readout) {
                display_specs(plot);
              }
              if (Gx.autohide_panbars) {
                draw_panbars(plot);
              }
              if (Mx2.prompt) {
                Mx2.prompt.input.enableBlur();
              }
            }
          };
        }(this);
        mx.addEventListener(Mx, "mouseout", this.onmouseout, false);
        this.onmouseover = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            plot.mouseOnCanvas = true;
            if (Gx.autohide_panbars) {
              draw_panbars(plot);
            }
            if (Mx2.prompt) {
              Mx2.prompt.input.disableBlur();
            }
          };
        }(this);
        mx.addEventListener(Mx, "mouseover", this.onmouseover, false);
        this.onmousedown = /* @__PURE__ */ function(plot) {
          return function(event2) {
            event2.preventDefault();
            var Mx2 = plot._Mx;
            var Gx = plot._Gx;
            if (Mx2.widget && Mx2.widget.type === "ONESHOT") {
              Mx2.widget = null;
              plot.refresh();
            }
            Gx.mouseClickActive = true;
            mx.ifevent(Mx2, event2);
            var evt = document.createEvent("Event");
            evt.initEvent("mdown", true, true);
            evt.originalEvent = event2;
            evt.xpos = Mx2.xpos;
            evt.ypos = Mx2.ypos;
            evt.x = Gx.retx;
            evt.y = Gx.rety;
            evt.which = event2.which;
            var executeDefault = mx.dispatchEvent(Mx2, evt);
            if (!executeDefault) {
              return false;
            }
            var inPan = inPanRegion(plot);
            if (inPan.inPanRegion) {
              event2.preventDefault();
              if (inPan.command !== " ") {
                var scrollbar = null;
                var position = null;
                if (inPan.command === "XPAN") {
                  scrollbar = Mx2.scrollbar_x;
                } else if (inPan.command === "YPAN") {
                  scrollbar = Mx2.scrollbar_y;
                }
                if (event2.which === 2) {
                  position = {
                    x: Mx2.xpos,
                    y: Mx2.ypos
                  };
                  if (scrollbar !== void 0 && onScrollbar(position, scrollbar)) {
                    sigplot_scrollScaleMenu(plot, inPan.command);
                  }
                } else {
                  if (inPan.command !== " ") {
                    position = {
                      x: Mx2.xpos,
                      y: Mx2.ypos
                    };
                    if (!onScrollbar(position, scrollbar) && event2.which === 1) {
                      pan(plot, inPan.command, 0, event2);
                      var repeatPan = function() {
                        if (!onScrollbar({
                          "x": Mx2.xpos,
                          "y": Mx2.ypos
                        }, scrollbar)) {
                          pan(plot, inPan.command, 0, event2);
                        } else {
                          if (Gx.stillPanning) {
                            window.clearInterval(Gx.stillPanning);
                            Gx.repeatPanning = void 0;
                          }
                        }
                      };
                      Gx.stillPanning = window.setTimeout(
                        function() {
                          Gx.repeatPanning = window.setInterval(repeatPan, 50);
                        },
                        250
                      );
                    }
                  }
                }
              }
            } else {
              if (event2.which === 1 || event2.which === 3) {
                var lButtonPressed = false;
                if (Gx.legendBtnLocation) {
                  lButtonPressed = coordsInRectangle(
                    Mx2.xpos,
                    Mx2.ypos,
                    Gx.legendBtnLocation.x,
                    Gx.legendBtnLocation.y,
                    Gx.legendBtnLocation.width,
                    Gx.legendBtnLocation.height
                  );
                }
                if (Gx.legend) {
                  var legendPos = get_legend_pos(plot);
                  var layerheight = legendPos.height / Gx.lyr.length;
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    if (legendPos.x <= Mx2.xpos && legendPos.x + legendPos.width >= Mx2.xpos && legendPos.y <= Mx2.ypos && legendPos.y + layerheight >= Mx2.ypos) {
                      Mx2.mouseUpLatch = true;
                      sigplot_legend_menu(plot, i);
                      return false;
                    }
                    legendPos.y += layerheight;
                  }
                }
                if (Gx.lg_colorbar && Gx.lyr[0].hcb["class"] === 2) {
                  if (event2.which === 1 || event2.which === 3) {
                    var mouse_x = Mx2.xpos;
                    var mouse_y = Mx2.ypos;
                    var top_x1 = Gx.cbb_top_x1;
                    var top_y1 = Gx.cbb_top_y1;
                    var top_x2 = top_x1 + Gx.cbb_width;
                    var top_y2 = top_y1;
                    var top_x3 = top_x1 + 1 / 2 * Gx.cbb_width;
                    var top_y3 = top_y1 - Gx.cbb_height;
                    var topButtonPressed = coordsInTriangle(mouse_x, mouse_y, top_x1, top_y1, top_x2, top_y2, top_x3, top_y3);
                    if (topButtonPressed) {
                      var cur_cmap = Gx.cmap;
                      plot.get_layer(0).img = void 0;
                      var current_map = m.Mc.colormap[cur_cmap];
                      for (var i = 0; i < current_map.colors.length; i++) {
                        current_map.colors[i].pos += 5;
                      }
                      mx.colormap(Mx2, current_map.colors, 16);
                      plot.refresh();
                    }
                    var bot_x1 = Gx.cbb_bot_x1;
                    var bot_y1 = Gx.cbb_bot_y1;
                    var bot_x2 = bot_x1 + Gx.cbb_width;
                    var bot_y2 = bot_y1;
                    var bot_x3 = bot_x1 + 1 / 2 * Gx.cbb_width;
                    var bot_y3 = bot_y1 + Gx.cbb_height;
                    var botButtonPressed = coordsInTriangle(mouse_x, mouse_y, bot_x1, bot_y1, bot_x2, bot_y2, bot_x3, bot_y3);
                    if (botButtonPressed) {
                      var cur_cmap = Gx.cmap;
                      var current_map = m.Mc.colormap[cur_cmap];
                      plot.get_layer(0).img = void 0;
                      for (var i = 0; i < current_map.colors.length; i++) {
                        current_map.colors[i].pos -= 5;
                      }
                      mx.colormap(Mx2, current_map.colors, 16);
                      plot.refresh();
                    }
                  }
                }
                if (lButtonPressed) {
                  plot.change_settings({
                    legend: !Gx.legend
                  });
                } else {
                  display_specs(plot);
                  var zoom_style = {
                    opacity: 0,
                    return_value: "zoom"
                  };
                  var select_style = {
                    opacity: 0.4,
                    fill_color: Mx2.hi,
                    return_value: "select"
                  };
                  if (event2.which === 1) {
                    if (Gx.default_rubberbox_action === "zoom") {
                      mx.rubberbox(
                        Mx2,
                        rubberbox_cb(plot, event2.which),
                        Gx.default_rubberbox_mode,
                        zoom_style,
                        select_style
                      );
                    } else if (Gx.default_rubberbox_action === "select") {
                      mx.rubberbox(
                        Mx2,
                        rubberbox_cb(plot, event2.which),
                        Gx.default_rubberbox_mode,
                        select_style,
                        zoom_style
                      );
                    }
                  } else if (event2.which === 3) {
                    if (Gx.default_rightclick_rubberbox_action === "zoom") {
                      mx.rubberbox(
                        Mx2,
                        rubberbox_cb(plot, event2.which),
                        Gx.default_rightclick_rubberbox_mode,
                        zoom_style,
                        select_style
                      );
                    } else if (Gx.default_rightclick_rubberbox_action === "select") {
                      mx.rubberbox(
                        Mx2,
                        rubberbox_cb(plot, event2.which),
                        Gx.default_rightclick_rubberbox_mode,
                        select_style,
                        zoom_style
                      );
                    }
                  }
                }
              } else if (event2.which === 2) {
                if (!Gx.nomenu) {
                  var evt = document.createEvent("Event");
                  evt.initEvent("showmenu", true, true);
                  evt.originalEvent = event2;
                  evt.x = Mx2.x;
                  evt.y = Mx2.y;
                  var executeDefault = mx.dispatchEvent(Mx2, evt);
                  if (executeDefault) {
                    sigplot_mainmenu(plot);
                  }
                }
              }
            }
            return false;
          };
        }(this);
        mx.addEventListener(Mx, "mousedown", this.onmousedown, false);
        this.ontouchstart = /* @__PURE__ */ function(plot) {
          return function(event2) {
            event2.preventDefault();
            if (event2.targetTouches.length === 1) {
              if (Mx.touchClear && Mx.touches) {
                window.clearTimeout(Mx.touchClear);
                plot.unzoom();
                middleClickScrollMenuAction(plot, mx.SB_FULL, "XPAN");
                middleClickScrollMenuAction(plot, mx.SB_FULL, "YPAN");
              } else {
                var touchEvent = event2.targetTouches[0];
                var rect = touchEvent.target.getBoundingClientRect();
                var position = {
                  x: touchEvent.pageX - rect.left - window.scrollX,
                  y: touchEvent.pageY - rect.top - window.scrollY
                };
                Mx.xpos = m.bound(position.x, 0, Mx.width);
                Mx.ypos = m.bound(position.y, 0, Mx.height);
                var inPan = inPanRegion(plot, position);
                if (!inPan.inPanRegion) {
                  Mx.touches = event2.targetTouches;
                }
              }
            } else if (event2.targetTouches.length === 2) {
              Mx.touch_distance = m.touch_distance(event2.targetTouches[0], event2.targetTouches[1]);
            }
          };
        }(this);
        mx.addEventListener(Mx, "touchstart", this.ontouchstart, false);
        this.ontouchmove = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Mx2 = plot._Mx;
            var Gx = plot._Gx;
            var k = Mx2.level;
            event2.preventDefault();
            if (event2.targetTouches.length === 1) {
              var touchStart = Mx2.touches[0];
              var rect = touchStart.target.getBoundingClientRect();
              var startPosition = {
                x: touchStart.pageX - rect.left - window.scrollX,
                y: touchStart.pageY - rect.top - window.scrollY
              };
              var touchEvent = event2.targetTouches[0];
              var rect = touchEvent.target.getBoundingClientRect();
              var position = {
                x: touchEvent.pageX - rect.left - window.scrollX,
                y: touchEvent.pageY - rect.top - window.scrollY
              };
              var new_xpos = m.bound(position.x, 0, Mx2.width);
              var new_ypos = m.bound(position.y, 0, Mx2.height);
              var delta_xpos = new_xpos - Mx2.xpos;
              var delta_ypos = new_ypos - Mx2.ypos;
              Mx2.xpos = new_xpos;
              Mx2.ypos = new_ypos;
              var inPan = inPanRegion(plot, position);
              if (inPan.inPanRegion) {
                return;
              }
              var xdelta = Mx2.stk[k].xscl * delta_xpos;
              var ydelta = Mx2.stk[k].yscl * delta_ypos;
              if (Mx2.origin === 1) {
                xdelta *= -1;
              } else if (Mx2.origin === 2) {
                ydelta *= -1;
              } else if (Mx2.origin === 3) {
                ydelta *= -1;
              } else if (Mx2.origin === 4) {
                xdelta *= -1;
                ydelta *= -1;
              }
              var xmin = Mx2.stk[k].xmin + xdelta;
              var xmax = Mx2.stk[k].xmax + xdelta;
              var ymin = Mx2.stk[k].ymin + ydelta;
              var ymax = Mx2.stk[k].ymax + ydelta;
              if (xmin >= Gx.xmin && xmax <= Gx.xmax) {
                Mx2.stk[k].xmin = xmin;
                Mx2.stk[k].xmax = xmax;
              }
              if (ymin >= Gx.ymin && ymax <= Gx.ymax) {
                Mx2.stk[k].ymin = ymin;
                Mx2.stk[k].ymax = ymax;
              }
              if (Gx.cmode === Gx.basemode && Mx2.level === 1) {
                Gx.xmin = Math.min(Gx.xmin, xmin);
                Gx.xmax = Math.max(Gx.xmax, xmax);
                Gx.ymin = Math.min(Gx.ymin, ymin);
                Gx.ymax = Math.max(Gx.ymax, ymax);
              }
              plot.refresh();
            } else if (event2.targetTouches.length === 2) {
              var cur_distance = m.touch_distance(event2.targetTouches[0], event2.targetTouches[1]);
              var scaling = (1 - Mx2.touch_distance / cur_distance) * 0.05;
              var xran = Mx2.stk[k].xmax - Mx2.stk[k].xmin;
              var yran = Mx2.stk[k].ymax - Mx2.stk[k].ymin;
              var xmin = Mx2.stk[k].xmin + scaling * xran;
              var xmax = Mx2.stk[k].xmax - scaling * xran;
              var ymin = Mx2.stk[k].ymin + scaling * yran;
              var ymax = Mx2.stk[k].ymax - scaling * yran;
              Mx2.stk[k].xmin = Math.max(Gx.xmin, xmin);
              Mx2.stk[k].xmax = Math.min(Gx.xmax, xmax);
              Mx2.stk[k].ymin = Math.max(Gx.ymin, ymin);
              Mx2.stk[k].ymax = Math.min(Gx.ymax, ymax);
              plot.refresh();
            }
          };
        }(this);
        this.throttledOnTouchMove = m.throttle(
          this._Gx.scroll_time_interval,
          this.ontouchmove
        );
        mx.addEventListener(Mx, "touchmove", this.throttledOnTouchMove, false);
        this.ontouchend = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            event2.preventDefault();
            console.log("on touch end ", event2.targetTouches.length);
            Gx.panning = void 0;
            plot._Mx.scrollbar_x.action = 0;
            plot._Mx.scrollbar_y.action = 0;
            Mx2.touch_distance = void 0;
            mx.widget_callback(Mx2, event2);
            Mx2.touchClear = window.setTimeout(
              function() {
                Mx2.touches = void 0;
                Mx2.touchClear = void 0;
              },
              100
            );
          };
        }(this);
        mx.addEventListener(Mx, "touchend", this.ontouchend, false);
        this.docMouseUp = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Gx = plot._Gx;
            if (event2.which === 1) {
              Gx.panning = void 0;
              plot._Mx.scrollbar_x.action = 0;
              plot._Mx.scrollbar_y.action = 0;
            }
            if (Gx.stillPanning) {
              window.clearTimeout(Gx.stillPanning);
              Gx.stillPanning = void 0;
            }
            if (Gx.repeatPanning) {
              window.clearInterval(Gx.repeatPanning);
              Gx.repeatPanning = void 0;
            }
            mx.ifevent(plot._Mx, event2);
            if (Mx.mouseOver === false && Gx.mouseClickActive) {
              var evt = document.createEvent("Event");
              evt.initEvent("mup", true, true);
              evt.originalEvent = event2;
              evt.xpos = Mx.xpos;
              evt.ypos = Mx.ypos;
              evt.x = Gx.retx;
              evt.y = Gx.rety;
              evt.which = event2.which;
              var executeDefault = mx.dispatchEvent(Mx, evt);
            }
            Gx.mouseClickActive = false;
            return false;
          };
        }(this);
        document.addEventListener("mouseup", this.docMouseUp, false);
        this.mouseup = /* @__PURE__ */ function(plot) {
          return function(event2) {
            event2.preventDefault();
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            mx.ifevent(plot._Mx, event2);
            var evt = document.createEvent("Event");
            evt.initEvent("mup", true, true);
            evt.originalEvent = event2;
            evt.xpos = Mx2.xpos;
            evt.ypos = Mx2.ypos;
            evt.x = Gx.retx;
            evt.y = Gx.rety;
            evt.which = event2.which;
            var executeDefault = mx.dispatchEvent(Mx2, evt);
            if (executeDefault) {
              if (Mx2.warpbox || Mx2.widget || Mx2.prompt) {
                return;
              }
              if (event2.which === 1) {
                var inCenter = inPanCenterRegion(plot);
                if (inCenter.inCenterRegion) {
                  if (inCenter.command !== " ") {
                    pan(plot, inCenter.command, 0, event2);
                  }
                } else if (Gx.cntrls === 1) {
                  Gx.xmrk = Gx.retx;
                  Gx.ymrk = Gx.rety;
                  var mtagevt = document.createEvent("Event");
                  mtagevt.initEvent("mtag", true, true);
                  mtagevt.originalEvent = event2;
                  mtagevt.x = Gx.xmrk;
                  mtagevt.y = Gx.ymrk;
                  mtagevt.xpos = event2.x || event2.clientX;
                  mtagevt.ypos = event2.y || event2.clientY;
                  mtagevt.w = void 0;
                  mtagevt.h = void 0;
                  mtagevt.shift = event2.shiftKey;
                  if (mx.dispatchEvent(Mx2, mtagevt)) {
                    var mclkevt = document.createEvent("Event");
                    mclkevt.initEvent("mclick", true, true);
                    mclkevt.originalEvent = event2;
                    mclkevt.xpos = mtagevt.xpos;
                    mclkevt.ypos = mtagevt.ypos;
                    mclkevt.x = mtagevt.x;
                    mclkevt.y = mtagevt.y;
                    mclkevt.which = 1;
                    mx.dispatchEvent(Mx2, mclkevt);
                  }
                  plot.redraw();
                }
              } else if (event2.which === 2) {
                if (Gx.nomenu) {
                  var evt = document.createEvent("Event");
                  evt.initEvent("showmenu", true, true);
                  evt.originalEvent = event2;
                  evt.x = event2.x || event2.clientX;
                  evt.y = event2.y || event2.clientY;
                  var executeDefault = mx.dispatchEvent(Mx2, evt);
                  if (executeDefault) {
                    if (event2.stopPropagation) {
                      event2.stopPropagation();
                    }
                    event2.cancelBubble = true;
                    mx.removeEventListener(Mx2, "mousedown", plot.onmousedown, false);
                    var emit_hidemenu = function() {
                      try {
                        var hideMenuEvt = document.createEvent("Event");
                        hideMenuEvt.initEvent("hidemenu", true, true);
                        if (mx.dispatchEvent(Mx2, hideMenuEvt)) {
                          mx.addEventListener(Mx2, "mousedown", plot.onmousedown, false);
                        }
                      } finally {
                        document.removeEventListener("mouseup", emit_hidemenu, false);
                      }
                    };
                    document.addEventListener("mouseup", emit_hidemenu, false);
                  }
                }
              } else if (event2.which === 3) {
                event2.preventDefault();
                plot.unzoom(1);
                plot.refresh();
              }
            }
          };
        }(this);
        mx.addEventListener(Mx, "mouseup", this.mouseup, false);
        this.mouseclick = /* @__PURE__ */ function(plot) {
          return function(event2) {
            event2.preventDefault();
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            mx.ifevent(plot._Mx, event2);
            return false;
          };
        }(this);
        mx.addEventListener(Mx, "click", this.mouseclick, false);
        this.mousedblclick = /* @__PURE__ */ function(plot) {
          return function(event2) {
            event2.preventDefault();
            var Gx = plot._Gx;
            var Mx2 = plot._Mx;
            mx.ifevent(plot._Mx, event2);
            var evt = document.createEvent("Event");
            evt.initEvent("mdblclick", true, true);
            evt.originalEvent = event2;
            evt.xpos = Mx2.xpos;
            evt.ypos = Mx2.ypos;
            evt.x = Gx.retx;
            evt.y = Gx.rety;
            evt.which = event2.which;
            if (mx.dispatchEvent(Mx2, evt)) {
            }
            return false;
          };
        }(this);
        mx.addEventListener(Mx, "dblclick", this.mousedblclick, false);
        this.dragMouseDownHandler = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Mx2 = plot._Mx;
            var Gx = plot._Gx;
            var inPan = inPanRegion(plot);
            if (inPan.inPanRegion) {
              event2.preventDefault();
              if (inPan.command !== " ") {
                var scrollbar;
                if (inPan.command === "XPAN") {
                  scrollbar = Mx2.scrollbar_x;
                } else if (inPan.command === "YPAN") {
                  scrollbar = Mx2.scrollbar_y;
                }
                var position = {
                  x: Mx2.xpos,
                  y: Mx2.ypos
                };
                if (scrollbar !== void 0 && onScrollbar(position, scrollbar) && event2.which === 1) {
                  Gx.panning = {
                    axis: inPan.command,
                    xpos: event2.screenX,
                    // Use screen-relative
                    // values here instead
                    // of div/page-relative
                    // values
                    ypos: event2.screenY,
                    xmin: Mx2.stk[Mx2.level].xmin,
                    xmax: Mx2.stk[Mx2.level].xmax,
                    ymin: Mx2.stk[Mx2.level].ymin,
                    ymax: Mx2.stk[Mx2.level].ymax
                  };
                }
              }
            }
          };
        }(this);
        window.addEventListener("mousedown", this.dragMouseDownHandler, false);
        this.dragMouseMoveHandler = /* @__PURE__ */ function(plot) {
          return function(e) {
            var Gx = plot._Gx;
            if (Gx.panning !== void 0) {
              try {
                drag_scrollbar(plot, Gx.panning.axis, e);
              } catch (err) {
                console.log("Error: " + err);
              }
            }
          };
        }(this);
        this.throttledDragOnMouseMove = m.throttle(
          this._Gx.scroll_time_interval,
          this.dragMouseMoveHandler
        );
        window.addEventListener(
          "mousemove",
          this.throttledDragOnMouseMove,
          false
        );
        this.dragMouseUpHandler = /* @__PURE__ */ function(plot) {
          return function(event2) {
            var Gx = plot._Gx;
            if (event2.which === 1) {
              Gx.panning = void 0;
            }
          };
        }(this);
        window.addEventListener("mouseup", this.dragMouseUpHandler, false);
        this.onresize = /* @__PURE__ */ function(plot) {
          return function(event2) {
            if (mx.checkresize(plot._Mx)) {
              plot.refresh();
            }
          };
        }(this);
        this.wheelHandler = function(plot) {
          var Mx2 = plot._Mx;
          var Gx = plot._Gx;
          var throttledPan = m.throttle(100, function(inPan) {
            var scrollbar;
            if (inPan.command === "XPAN") {
              scrollbar = Mx2.scrollbar_x;
            } else if (inPan.command === "YPAN") {
              scrollbar = Mx2.scrollbar_y;
            }
            if (Gx.wheelscroll_mode_natural) {
              scrollbar.action = event.deltaY < 0 ? mx.SB_WHEELDOWN : mx.SB_WHEELUP;
            } else {
              scrollbar.action = event.deltaY < 0 ? mx.SB_WHEELUP : mx.SB_WHEELDOWN;
            }
            scrollbar.step = 0.1 * scrollbar.srange;
            scrollbar.page = 9 * scrollbar.step;
            mx.scroll(
              Mx2,
              scrollbar,
              mx.XW_COMMAND,
              void 0,
              scrollbar
            );
            updateViewbox(plot, scrollbar.smin, scrollbar.smin + scrollbar.srange, inPan.command.slice(0, 1));
          });
          var throttledZoom = m.throttle(100, function() {
            var zoomperc = Gx.wheelZoomPercent || 0.2;
            if (Gx.wheelscroll_mode_natural) {
              if (event.deltaY > 0) {
                zoomperc = -1 * zoomperc;
              }
            } else {
              if (event.deltaY < 0) {
                zoomperc = -1 * zoomperc;
              }
            }
            if (Gx.wheelZoom === "x") {
              plot.percent_zoom(zoomperc, 1, true);
            } else if (Gx.wheelZoom === "y") {
              plot.percent_zoom(1, zoomperc, true);
            } else {
              plot.percent_zoom(zoomperc, zoomperc, true);
            }
          });
          return function(event2) {
            mx.ifevent(Mx2, event2);
            var inPan = inPanRegion(plot);
            if (plot.mouseOnCanvas) {
              event2.preventDefault();
              if (inPan.inPanRegion) {
                throttledPan(inPan);
              } else if (Gx.wheelZoom) {
                throttledZoom();
              }
            }
          };
        }(this);
        window.addWheelListener(window, this.wheelHandler, false);
        if (window.ResizeObserver) {
          this.resizeObserver = new ResizeObserver((entries) => {
            if (mx.checkresize(this._Mx)) {
              this.refresh();
            }
          });
          this.resizeObserver.observe(this._Mx.root);
        } else {
          window.addEventListener("resize", this.onresize, false);
        }
        if (!options.nokeypress) {
          this.onkeypress = /* @__PURE__ */ function(plot) {
            return function(event2) {
              var Mx2 = plot._Mx;
              var Gx = plot._Gx;
              if (plot.mouseOnCanvas) {
                if (Mx2.widget && Mx2.widget.type === "MENU") {
                  return;
                }
                if (Mx2.widget && Mx2.widget.type === "ONESHOT") {
                  Mx2.widget = null;
                  plot.refresh();
                  return;
                }
                var keyCode = common.getKeyCode(event2);
                var evt = document.createEvent("Event");
                evt.initEvent("plotkeypress", true, true);
                evt.originalEvent = event2;
                evt.keyCode = keyCode;
                evt.shiftKey = event2.shiftKey;
                evt.ctrlKey = event2.ctrlKey;
                evt.altKey = event2.altKey;
                evt.metaKey = event2.metaKey;
                var executeDefault = mx.dispatchEvent(Mx2, evt);
                if (!executeDefault) {
                  return;
                }
                if (keyCode === 97) {
                  Gx.iabsc = (Gx.iabsc + 1) % 4;
                  display_specs(plot);
                } else if (keyCode === 108) {
                  plot.change_settings({
                    legend: !Gx.legend
                  });
                } else if (keyCode === 103) {
                  plot.change_settings({
                    grid: !Gx.grid
                  });
                } else if (keyCode === 98 || keyCode === 2) {
                  if (Mx2.warpbox) {
                    if (Mx2.warpbox.mode === "box") {
                      Mx2.warpbox.mode = "horizontal";
                    } else if (Mx2.warpbox.mode === "horizontal") {
                      Mx2.warpbox.mode = "vertical";
                    } else {
                      Mx2.warpbox.mode = "box";
                    }
                    mx.redraw_warpbox(Mx2);
                  }
                } else if (keyCode === 99) {
                  plot.change_settings({
                    xcnt: -1 * Gx.cntrls
                  });
                } else if (keyCode === 114) {
                  plot.change_settings({
                    show_readout: !Gx.show_readout
                  });
                } else if (keyCode === 115) {
                  plot.change_settings({
                    specs: !Gx.specs
                  });
                } else if (keyCode === 112) {
                  plot.change_settings({
                    p_cuts: !Gx.p_cuts
                  });
                } else if (keyCode === 120) {
                  if (Gx.x_cut_press_on) {
                    for (var i = 0; i < Gx.lyr.length; i++) {
                      if (Gx.lyr[i].xCut) {
                        Gx.lyr[i].xCut();
                        break;
                      }
                    }
                  } else if (Gx.xyKeys === "pop-up") {
                    if (!Gx.x_pop_now) {
                      sigplot_show_x(plot);
                      Gx.x_pop_now = true;
                    } else {
                      Gx.x_pop_now = false;
                    }
                  } else if (Gx.lyr[0].hcb["class"] === 1 && Gx.xyKeys === "automatic") {
                    if (!Gx.x_pop_now) {
                      sigplot_show_x(plot);
                      Gx.x_pop_now = true;
                    } else {
                      Gx.x_pop_now = false;
                    }
                  } else if (Gx.xyKeys !== "disable" && Gx.lyr[0].hcb["class"] === 2) {
                    if (!Gx.y_cut_press_on) {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        if (Gx.lyr[i].xCut) {
                          Gx.lyr[i].xCut(pixel_to_real(plot, 0, Mx2.ypos).y);
                          break;
                        }
                      }
                    }
                  }
                } else if (keyCode === 121) {
                  if (Gx.y_cut_press_on) {
                    for (var i = 0; i < Gx.lyr.length; i++) {
                      if (Gx.lyr[i].yCut) {
                        Gx.lyr[i].yCut();
                        break;
                      }
                    }
                  } else if (Gx.xyKeys === "pop-up") {
                    if (!Gx.y_pop_now) {
                      sigplot_show_y(plot);
                      Gx.y_pop_now = true;
                    } else {
                      Gx.y_pop_now = false;
                    }
                  } else if (Gx.lyr[0].hcb["class"] === 1 && Gx.xyKeys === "automatic") {
                    if (!Gx.y_pop_now) {
                      sigplot_show_y(plot);
                      Gx.y_pop_now = true;
                    } else {
                      Gx.y_pop_now = false;
                    }
                  } else if (Gx.xyKeys !== "disable" && Gx.lyr[0].hcb["class"] === 2) {
                    if (!Gx.x_cut_press_on) {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        if (Gx.lyr[i].yCut) {
                          Gx.lyr[i].yCut(pixel_to_real(plot, Mx2.xpos, 0).x);
                          break;
                        }
                      }
                    }
                  }
                } else if (keyCode === 122) {
                  sigplot_show_z(plot);
                } else if (keyCode === 116) {
                  sigplot_show_timecode(plot);
                } else if (keyCode === 109) {
                  if (!Gx.nomenu) {
                    var evt = document.createEvent("Event");
                    evt.initEvent("showmenu", true, true);
                    evt.originalEvent = event2;
                    evt.x = Mx2.x;
                    evt.y = Mx2.y;
                    var executeDefault = mx.dispatchEvent(Mx2, evt);
                    if (executeDefault) {
                      sigplot_mainmenu(plot);
                    }
                  }
                } else if (keyCode === 63) {
                  mx.message(Mx2, MAIN_HELP);
                } else if (keyCode === 102) {
                  mx.fullscreen(Mx2);
                  plot.refresh();
                } else if (keyCode === 9 && event2.ctrlKey) {
                  plot.change_settings({
                    invert: null
                  });
                } else if (keyCode === 107) {
                  Gx.show_marker = !Gx.show_marker;
                  plot.redraw();
                }
              }
            };
          }(this);
          common.setKeypressHandler(this.onkeypress);
        }
        return this;
      };
      Plot.prototype = {
        /** @lends Plot **/
        /**
         * Add a plugin to the plot
         *
         * @param plugin
         *            the plugin object
         *
         * @param zorder
         *            the zorder for the plugin to render, all plugins render as
         *            overlays on top of the plot
         */
        add_plugin: function(plugin, zorder) {
          if (zorder === void 0) {
            zorder = Number.MAX_VALUE;
          }
          if (zorder <= 0) {
            throw "Invalid plugin zorder";
          }
          var canvas = document.createElement("canvas");
          canvas.width = this._Mx.canvas.width;
          canvas.height = this._Mx.canvas.height;
          plugin.init(this, canvas);
          this._Gx.plugins.push({
            impl: plugin,
            zorder,
            canvas
          });
          this._Gx.plugins.sort(function(a, b) {
            return a.zorder - b.zorder;
          });
          this.refresh();
        },
        /**
         * Removes a plugin from the plot
         *
         * @param plugin
         *            the plugin object
         */
        remove_plugin: function(plugin) {
          var i = this._Gx.plugins.length;
          while (i--) {
            if (this._Gx.plugins[i].impl === plugin) {
              if (plugin.dispose) {
                plugin.dispose();
              }
              if (this._Gx.plugins[i].canvas.parentNode) {
                this._Gx.plugins[i].canvas.parentNode.removeElement(this._Gx.plugins[i].canvas);
              }
              this._Gx.plugins.splice(i, 1);
            }
          }
          this._Gx.plugins.sort(function(a, b) {
            return a.zorder - b.zorder;
          });
          this.refresh();
        },
        /**
         * Adds a listener to plot events.
         *
         * @example plot.addListener(what, function(event) {});
         *
         * @param what
         *            the name of the event to listen to.  "file_deoverlayed" is
         *            emitted when a file is deoverlayed (the name of the deoverlayed
         *            file can be found in evt.filename), "file_overlayed" is emitted
         *            when a file is overlayed (the name of the overlayed file can
         *            be found in evt.filename), "hidemenu"	is emitted when the
         *            menu should be hidden (a selection is made or a mouse click
         *            occurs away from the menu), "mdown"	is emitted when the mouse
         *            down event occurs (the evt has parts evt.xpos (the mouse x-position
         *            relative to the canvas), evt.ypos (the mouse y-position relative
         *            to the canvas), evt.x (the mouse x-position relative to the data),
         *            evt.y (the mouse y-position relative to the data) and evt.which
         *            (returns which mouse button was pressed for the event)) "mmove"
         *            is emitted when a mouse move event occurs (the evt has parts
         *            evt.xpos (the mouse x-position relative to the canvas), evt.ypos
         *            (the mouse y-position relative to the canvas), evt.x (the mouse
         *            x-position relative to the data), evt.y (the mouse y-position
         *            relative to the data) and evt.which (returns which mouse button
         *            was pressed for the event)), "mtag"	is emitted when a mouse "tag"
         *            event occurs (the evt of an mtag has different parts depending
         *            on what triggered it. It will always contain evt.xpos (the mouse
         *            x-position relative to the canvas), evt.ypos (the mouse y-position
         *            relative to the canvas), evt.x (the mouse x-position relative
         *            to the data), and evt.y (the mouse y-position relative to the data).
         *            If the rubberboxes are enabled, evt.h and evt.w will contain
         *            the width and height of the box. evt.shift will contain info
         *            about the shift key if it is pressed), "mmove" is emitted when
         *            a mouse move event has occurred, "mdown" is emitted when
         *            a mouse down event has occurred (the evt has parts evt.xpos
         *            (the mouse x-position relative to the canvas), evt.ypos (the
         *            mouse y-position relative to the canvas), evt.x (the mouse
         *            x-position relative to the data), evt.y (the mouse y-position
         *            relative to the data) and evt.which (returns which mouse button
         *            was pressed for the event)), "mup" is emitted when a mouse up
         *            event occurs. (the evt has parts evt.xpos (the mouse x-position
         *            relative to the canvas), evt.ypos (the mouse y-position relative
         *            to the canvas), evt.x (the mouse x-position relative to the data),
         *            evt.y (the mouse y-position relative to the data) and evt.which
         *            (returns which mouse button was pressed for the event)),
         *            "reread" is emitted when a reread has been performed, "sigplotexit"
         *            is emitted when an exit plot event occurs, and "showmenu"	is
         *            emitted when the menu should be shown (the evt.x and evt.y
         *            contain the coordinates on the plot where the menu will be displayed.
         *
         * @param [function]
         *            callback the function that will be called when the event is heard
         */
        addListener: function(what, callback) {
          var Mx = this._Mx;
          mx.addEventListener(Mx, what, callback, false);
        },
        /**
         * Removes a listener to plot events.
         *
         * @param what
         *            the event that was listned to
         * @param callback
         */
        removeListener: function(what, callback) {
          var Mx = this._Mx;
          mx.removeEventListener(Mx, what, callback, false);
        },
        /**
         * Change one or more plot settings. For boolean types, passing null
         * will toggle the setting.
         *
         * @example plot.change_settings({[settings]});
         *
         * @param settings
         *            Key-value pairs whose values are the settings to change
         *
         * @param {Boolean}
         *            settings.grid change grid visibility
         *
         * @param {Boolean}
         *            settings.index change index setting
         *
         * @param {Boolean}
         *            settings.all change the plot to show all data
         *
         * @param {Boolean}
         *            settings.show_x_axis true displays the x axis
         *
         * @param {Boolean}
         *            settings.show_y_axis true displays the y axis
         *
         * @param {Boolean}
         *            settings.show_readout true displays the readout
         *
         * @param {Boolean}
         *            settings.specs turns on and off specs
         *
         * @param {String}
         *            settings.xcnt "leftmouse", "continuous", "disable",
         *            "enable"
         *
         * @param {Boolean}
         *            settings.legend true displays the legend
         *
         * @param {Boolean}
         *            settings.pan true will display scrollbars and enable panning
         *
         * @param {Boolean}
         *            settings.cross true displays cross hairs
         *
         * @param {String}
         *            settings.rubberbox_action controls action of rubberbox.
         *            "zoom" (default) = zoom to the selected area, "select" =
         *            select the selected area, and "null" = disabled, no action
         *
         * @param {String}
         *            settings.rubberbox_mode controls the behavior of the rubberbox.
         *            "zoom" = zoom to the selected area, "box" = trigger an mtag
         *            action on the selected area
         *
         * @param {String}
         *            settings.rightclick_rubberbox_action controls action of
         *            rubberbox on rightclick. "zoom" = zoom to the selected area,
         *            "select" = select the selected area, and "null" (the default)
         *            = disabled, no action
         *
         * @param {String}
         *            settings.rightclick_rubberbox_mode controls the behavior of
         *            the rubberbox on rightclck. "zoom" = zoom to the selected area,
         *            "box" = trigger an mtag action on the selected area. By default
         *            is null to disable right-click boxes
         *
         * @param {String}
         *            settings.wheelscroll_mode_natural true indicates natural
         *            mode, where scrolling the mousewheel forward will pan down
         *            and backwards will pan up
         *
         * @param {String}
         *            settings.cmode !!!! CHANGED
         *
         * @param {String}
         *            settings.phunits The phase units "D" = Degrees, "R" = Radians,
         *            "C" = Cycles
         *
         * @param {Boolean}
         *            settings.lg_colorbar true displays the large colorbar
         *
         * @param {Boolean}
         *            settings.p_cuts true displays p_cuts on a 2D plot
         */
        change_settings: function(settings) {
          var Gx = this._Gx;
          var Mx = this._Mx;
          for (var i = 0; i < Gx.lyr.length; i++) {
            Gx.lyr[i].change_settings(settings);
          }
          if (settings.xyKeys !== void 0) {
            if (settings.xyKeys === null) {
              Gx.xyKeys = "automatic";
            } else {
              Gx.xyKeys = settings.xyKeys;
            }
          }
          if (settings.grid !== void 0) {
            if (settings.grid === null) {
              Gx.grid = !Gx.grid;
            } else {
              Gx.grid = settings.grid;
            }
          }
          if (settings.gridBackground !== void 0) {
            Gx.gridBackground = settings.gridBackground;
          }
          if (settings.gridStyle !== void 0) {
            Gx.gridStyle = settings.gridStyle;
          }
          if (settings.wheelZoom !== void 0) {
            Gx.wheelZoom = settings.wheelZoom;
          }
          if (settings.wheelZoomPercent !== void 0) {
            Gx.wheelZoomPercent = settings.wheelZoomPercent;
          }
          if (settings.autol !== void 0) {
            Gx.autol = settings.autol;
          }
          if (settings.index !== void 0 && settings.index !== Gx.index) {
            if (settings.index === null) {
              Gx.index = !Gx.index;
            } else {
              Gx.index = settings.index;
            }
            if (Gx.index && Gx.iabsc !== 1) {
              Gx.iabsc = 1;
            } else if (!Gx.index && Gx.iabsc === 1) {
              Gx.iabsc = 0;
            }
            var xmin;
            var xmax;
            scale_base(this, {
              get_data: false
            }, xmin, xmax);
            this.unzoom();
          }
          if (settings.all !== void 0) {
            if (settings.all === null) {
              Gx.all = !Gx.all;
            } else {
              Gx.all = settings.all;
            }
          }
          if (settings.show_x_axis !== void 0) {
            if (settings.show_x_axis === null) {
              Gx.show_x_axis = !Gx.show_x_axis;
            } else {
              Gx.show_x_axis = settings.show_x_axis;
            }
            Gx.specs = Gx.show_x_axis || Gx.show_y_axis || Gx.show_readout;
          }
          if (settings.show_y_axis !== void 0) {
            if (settings.show_y_axis === null) {
              Gx.show_y_axis = !Gx.show_y_axis;
            } else {
              Gx.show_y_axis = settings.show_y_axis;
            }
            Gx.specs = Gx.show_x_axis || Gx.show_y_axis || Gx.show_readout;
          }
          if (settings.show_readout !== void 0) {
            if (settings.show_readout === null) {
              Gx.show_readout = !Gx.show_readout;
            } else {
              Gx.show_readout = settings.show_readout;
            }
            Gx.specs = Gx.show_x_axis || Gx.show_y_axis || Gx.show_readout;
          }
          if (settings.specs !== void 0) {
            if (settings.specs === null) {
              Gx.specs = !Gx.specs;
            } else {
              Gx.specs = settings.specs;
            }
            if (Gx.specs) {
              Gx.show_x_axis = true;
              Gx.show_y_axis = true;
              Gx.show_readout = true;
            } else {
              Gx.show_x_axis = false;
              Gx.show_y_axis = false;
              Gx.show_readout = false;
            }
          }
          if (settings.xcnt !== void 0) {
            if (settings.xcnt === "leftmouse") {
              Gx.cntrls = 1;
            } else if (settings.xcnt === "continuous") {
              Gx.cntrls = 2;
            } else if (settings.xcnt === "disable" && Gx.cntrls > 0) {
              Gx.cntrls = -1 * Gx.cntrls;
            } else if (settings.xcnt === "enable" && Gx.cntrls < 0) {
              Gx.cntrls = -1 * Gx.cntrls;
            } else {
              Gx.cntrls = settings.xcnt;
            }
          }
          if (settings.legend !== void 0) {
            if (settings.legend === null) {
              Gx.legend = !Gx.legend;
            } else {
              Gx.legend = settings.legend;
            }
          }
          if (settings.pan !== void 0) {
            if (settings.pan === null) {
              Gx.pan = !Gx.pan;
            } else {
              Gx.pan = settings.pan;
            }
          }
          if (settings.cross !== void 0) {
            if (settings.cross === null) {
              Gx.cross = !Gx.cross;
            } else {
              Gx.cross = settings.cross;
            }
            if (!Gx.cross) {
              if (Gx.cross_xpos !== void 0) {
                mx.rubberline(
                  Mx,
                  Gx.cross_xpos,
                  Mx.t,
                  Gx.cross_xpos,
                  Mx.b
                );
              }
              if (Gx.cross_ypos !== void 0) {
                mx.rubberline(
                  Mx,
                  Mx.l,
                  Gx.cross_ypos,
                  Mx.r,
                  Gx.cross_ypos
                );
              }
              Gx.cross_xpos = void 0;
              Gx.cross_ypos = void 0;
            } else {
              Gx.cross_xpos = void 0;
              Gx.cross_ypos = void 0;
              if (!Mx.warpbox && this.mouseOnCanvas) {
                draw_crosshairs(this);
              }
            }
          }
          var cmode;
          var address = settings.cmode === void 0 ? "" : settings.cmode;
          if (typeof address === "string") {
            address = address + "";
            cmode = address.toUpperCase();
          } else {
            cmode = address;
          }
          if (settings.cmode !== void 0) {
            if (cmode === "MA" || cmode === "INMA" || cmode === "ABMA" || cmode === "__MA" || cmode === "MAGNITUDE" || cmode === 1) {
              cmode = 1;
            }
            if (cmode === "PH" || cmode === "INPH" || cmode === "ABPH" || cmode === "__PH" || cmode === "PHASE" || cmode === 2) {
              cmode = 2;
            }
            if (cmode === "RE" || cmode === "INRE" || cmode === "ABRE" || cmode === "__RE" || cmode === "REAL" || cmode === 3) {
              cmode = 3;
            }
            if (cmode === "IM" || cmode === "INIM" || cmode === "ABIM" || cmode === "__IM" || cmode === "IMAGINARY" || cmode === 4) {
              cmode = 4;
            }
            if (cmode === "LO" || cmode === "D1" || cmode === "INLO" || cmode === "IND1" || cmode === "ABIM" || cmode === "ABD1" || cmode === "__LO" || cmode === "__D1" || cmode === "10*LOG10" || cmode === 6) {
              cmode = 6;
            }
            if (cmode === "L2" || cmode === "D2" || cmode === "INL2" || cmode === "IND2" || cmode === "ABLO" || cmode === "ABD2" || cmode === "__L2" || cmode === "__D2" || cmode === "20*LOG10" || cmode === 7) {
              cmode = 7;
            }
            if (cmode === "RI" || cmode === "IR" || cmode === "INRI" || cmode === "INIR" || cmode === "ABRI" || cmode === "ABIR" || cmode === "__RI" || cmode === "__IR" || cmode === "IMAG/REAL" || cmode === "REAL/IMAG" || cmode === 5) {
              if (Gx.index) {
                m.log.error("Imag/Real mode not permitted in INDEX mode");
              } else {
                cmode = 5;
              }
            }
            changemode(this, cmode);
          }
          if (settings.phunits !== void 0) {
            changephunits(this, settings.phunits);
          }
          if (settings.rubberbox_action !== void 0) {
            Gx.default_rubberbox_action = settings.rubberbox_action;
          }
          if (settings.rubberbox_mode !== void 0) {
            Gx.default_rubberbox_mode = settings.rubberbox_mode;
          }
          if (settings.rightclick_rubberbox_action !== void 0) {
            Gx.default_rightclick_rubberbox_action = settings.rightclick_rubberbox_action;
          }
          if (settings.rightclick_rubberbox_mode !== void 0) {
            Gx.default_rightclick_rubberbox_mode = settings.rightclick_rubberbox_mode;
          }
          if (settings.wheelscroll_mode_natural !== void 0) {
            Gx.wheelscroll_mode_natural = settings.wheelscroll_mode_natural;
          }
          if (settings.colors !== void 0) {
            if (!settings.colors.fg) {
              settings.colors.fg = Mx.fg;
            }
            if (!settings.colors.bg) {
              settings.colors.bg = Mx.bg;
            }
            mx.setbgfg(Mx, settings.colors.bg, settings.colors.fg, Mx.xi);
          }
          if (settings.cmap !== void 0) {
            if (settings.cmap === null) {
              if (Gx.cmode === 2) {
                Gx.cmap = 2;
              } else {
                Gx.cmap = 1;
              }
            } else {
              Gx.cmap = settings.cmap;
            }
            setup_cmap(this, Gx.cmap);
          }
          if (settings.yinv !== void 0) {
            if (settings.yinv) {
              Mx.origin = 4;
            } else {
              Mx.origin = 1;
            }
          }
          if (settings.rasterSmoothing !== void 0) {
            if (settings.rasterSmoothing === null) {
              Gx.rasterSmoothing = !Gx.rasterSmoothing;
            } else {
              Gx.rasterSmoothing = settings.rasterSmoothing;
            }
          }
          if (settings.fillStyle !== void 0) {
            Gx.fillStyle = settings.fillStyle;
          }
          if (settings.invert !== void 0) {
            if (settings.invert === null) {
              mx.invertbgfg(Mx);
            } else if (settings.invert === true) {
              mx.setbgfg(this, "white", "black");
            } else {
              mx.setbgfg(this, "black", "white");
            }
          }
          if (settings.nomenu !== void 0) {
            if (settings.nomenu === null) {
              Gx.nomenu = !Gx.nomenu;
            } else {
              Gx.nomenu = settings.nomenu;
            }
          }
          if (settings.ymax !== void 0) {
            if (settings.ymax === null) {
              Gx.autoy = Gx.autoy | 2;
              Gx.panymax = void 0;
              scale_base(this, {});
              Gx.ymax = Gx.panymax;
            } else {
              Gx.autoy = Gx.autoy & 13;
              Gx.ymax = settings.ymax;
              updateViewbox(this, Mx.stk[0].ymin, settings.ymax, "Y");
              this.redraw();
            }
          }
          if (settings.ymin !== void 0) {
            if (settings.ymin === null) {
              Gx.autoy = Gx.autoy | 1;
              Gx.panymin = void 0;
              scale_base(this, {});
              Gx.ymin = Gx.panymin;
            } else {
              Gx.autoy = Gx.autoy & 14;
              Gx.ymin = settings.ymin;
              updateViewbox(this, settings.ymin, Mx.stk[0].ymax, "Y");
              this.redraw();
            }
          }
          if (settings.autoy !== void 0) {
            Gx.autoy = settings.autoy;
            if ((Gx.autoy & 1) !== 0) {
              Gx.ymin = void 0;
            }
            if ((Gx.autoy & 2) !== 0) {
              Gx.ymax = void 0;
            }
          }
          if (settings.xmin !== void 0) {
            updateViewbox(this, settings.xmin, Mx.stk[0].xmax, "X");
            Gx.autox = Gx.autox & 2;
            this.redraw();
          }
          if (settings.xmax !== void 0) {
            updateViewbox(this, Mx.stk[0].xmin, settings.xmax, "X");
            Gx.autox = Gx.autox & 1;
            this.redraw();
          }
          if (settings.zmin !== void 0) {
            Gx.zmin = settings.zmin;
            Gx.autoz = Gx.autoz & 2;
          }
          if (settings.zmax !== void 0) {
            Gx.zmax = settings.zmax;
            Gx.autoz = Gx.autoz & 1;
          }
          if (settings.autoz !== void 0) {
            Gx.autoz = settings.autoz;
            if ((Gx.autoz & 1) !== 0) {
              Gx.zmin = void 0;
            }
            if ((Gx.autoz & 2) !== 0) {
              Gx.zmax = void 0;
            }
          }
          if (settings.note !== void 0) {
            Gx.note = settings.note;
          }
          if (settings.lg_colorbar !== void 0) {
            Gx.lg_colorbar = !Gx.lg_colorbar;
          }
          if (settings.p_cuts !== void 0) {
            if (settings.p_cuts === null) {
              Gx.p_cuts = !Gx.p_cuts;
            } else {
              Gx.p_cuts = settings.p_cuts;
            }
          }
          if (settings.xcut_now !== void 0) {
            Gx.xcut_now = !Gx.xcut_now;
          }
          if (settings.ycut_now !== void 0) {
            Gx.ycut_now = !Gx.ycut_now;
          }
          this.refresh();
          if (settings.pan !== void 0) {
            display_specs(this);
          }
        },
        /**
         * Reread all files and refresh the plot.
         */
        reread: function() {
          var Gx = this._Gx;
          var oldLayerData = [];
          for (var k = 0; k < Gx.lyr.length; k++) {
            oldLayerData[k] = Gx.lyr[k];
          }
          var origHCB = Gx.HCB.slice();
          var origHCB_UUID = _3.clone(Gx.HCB_UUID);
          this.deoverlay();
          for (var i = 0; i < origHCB.length; i++) {
            this.overlay_bluefile(origHCB_UUID[origHCB[i]]);
          }
          for (var j = 0; j < Gx.lyr.length; j++) {
            Gx.lyr[j].symbol = oldLayerData[j].symbol;
            Gx.lyr[j].radius = oldLayerData[j].radius;
          }
          this.refresh();
          var evt = document.createEvent("Event");
          evt.initEvent("reread", true, true);
          mx.dispatchEvent(this._Mx, evt);
        },
        /**
         * Placeholder for cleanup logic.
         */
        cleanup: function() {
        },
        /**
         * Reload data without adjusting other aspects about a plot
         *
         * @param {Number} n
         *            the layer to push data into
         * @param {Number[]} data
         *            data to push
         * @param {Object} hdrmod
         *            optional changes to the file header
         */
        reload: function(lyr, data, hdrmod, rsync) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var n = -1;
          if (_3.has(Gx.HCB_UUID, lyr)) {
            n = this.get_lyrn(lyr);
          }
          if (n < 0 || n >= Gx.lyr.length) {
            if (typeof lyr === "number") {
              throw "reload requires use the layer uuid returned by overlay and no longer supports layer indexes";
            }
            return;
          }
          if (Gx.lyr[n].reload === void 0) {
            return;
          }
          var xbnds = Gx.lyr[n].reload(data, hdrmod);
          if (Mx.level === 0) {
            scale_base(this, {
              get_data: false
            }, xbnds.xmin, xbnds.xmax);
          }
          if (rsync) {
            this._refresh();
          } else {
            this.refresh();
          }
        },
        rescale: function() {
          var Mx = this._Mx;
          if (Mx.level === 0) {
            scale_base(this, {
              get_data: false
            }, void 0, void 0);
          }
          this.refresh();
        },
        /**
         * Change the file header
         *
         * @param {Number} n
         *            the layer to push header changes to
         * @param {Object} hdrmod
         *            changes to the file header
         */
        headermod: function(n, hdrmod) {
          this.change_settings(hdrmod);
          this.push(n, [], hdrmod);
        },
        /**
         * Push data into a layer that was created with overlay_pipe
         *
         * @example plot.push(n, data);
         *
         * @param {Number} n
         *            the layer to push data into
         * @param {Number[]} data
         *            data to push
         * @param {Object} hdrmod
         *            optional changes to the file header
         * @param {boolean} [sync=false]
         *            optional dispatch onpipewrite syncronously
         * @param {boolean} [rsync=false]
         *            optional dispatch refresh syncronously
         */
        push: function(lyr, data, hdrmod, sync, rsync) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var n = -1;
          if (_3.has(Gx.HCB_UUID, lyr)) {
            n = this.get_lyrn(lyr);
          }
          if (n < 0 || n >= Gx.lyr.length) {
            if (typeof lyr === "number") {
              throw "push requires use the layer uuid returned by overlay and no longer supports layer indexes";
            }
            return;
          }
          if (Gx.lyr[n].push === void 0) {
            return;
          }
          if (Gx.lyr[n].display === false) {
            return;
          }
          var hdrmod_clone = hdrmod;
          if (hdrmod) {
            var hdrmod_clone = JSON.parse(JSON.stringify(hdrmod));
            if (data.length === 0) {
              hdrmod_clone.xmin = Mx.stk[0].xmin;
              hdrmod_clone.xmax = Mx.stk[0].xmax;
              hdrmod_clone.ymin = Mx.stk[0].ymin;
              hdrmod_clone.ymax = Mx.stk[0].ymax;
            }
          }
          var rescale = Gx.lyr[n].push(data, hdrmod_clone, sync);
          if (Mx.level === 0 && rescale) {
            scale_base(this, {
              get_data: false
            });
          }
          if (rsync) {
            this._refresh();
          } else {
            this.refresh();
          }
        },
        /**
         * Create a plot layer with an array overlay
         *
         * @example plot.overlay_array(data, {[overrides]}, {[layerOptions]});
         *
         * @param data
         *            data the data that you will be plotting
         *
         * @param [overrides]
         *            Key-value pairs whose values alter plot settings
         *
         * @param {Number}
         *            overrides.type 1000 = one dimensional, 2000 = two dimensional.
         *            this is a convention of X-midas
         *
         * @param {Number}
         *            overrides.subsize the subsize for data being read in by the plot
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framsize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @returns data_layer
         *
         */
        overlay_array: function(data, overrides, layerOptions) {
          m.log.debug("Overlay array");
          var hcb = m.initialize(data, overrides);
          return this.overlay_bluefile(hcb, layerOptions);
        },
        /**
         * Create a plot layer to hold data
         *
         * @example plot.overlay_pipe({[overrides]},{[layerOptions]});
         *
         * @param [overrides]
         *            Key-value pairs whose values alter plot settings
         *
         * @param {Number}
         *            overrides.type 1000 = one dimensional, 2000 = two dimensional.
         *            this is a convention of X-midas
         *
         * @param {Number}
         *            overrides.subsize the subsize for data being read in by the plot
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framsize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @returns data_layer
         *
         */
        overlay_pipe: function(overrides, layerOptions) {
          m.log.debug("Overlay pipe");
          if (!overrides) {
            overrides = {};
          }
          overrides.pipe = true;
          var hcb = m.initialize(null, overrides);
          return this.overlay_bluefile(hcb, layerOptions);
        },
        /**
         * Create a plot layer to hold data
         *
         * @example plot.overlay_websocket({wsurl, {[overrides]}, {[layerOptions]}});
         * @param {url:port_destination}
         *            wsurl the url and port destination for the websocket being used
         * @param [overrides]
         *            Key-value pairs whose values alter plot settings
         *
         * @param {Number}
         *            overrides.type 1000 = one dimensional, 2000 = two dimensional.
         *            this is a convention of X-midas
         *
         * @param {Number}
         *            overrides.subsize the subsize for data being read in by the plot
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framsize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @returns data_layer
         *
         */
        overlay_websocket: function(wsurl, overrides, layerOptions) {
          let ws = null;
          if (typeof wsurl === "string") {
            m.log.debug("Overlay websocket: " + wsurl);
            ws = new WebSocket(wsurl, "plot-data");
          } else {
            m.log.debug("Using provided websocket");
            ws = wsurl;
          }
          ws.binaryType = "arraybuffer";
          var plot = this;
          if (!overrides) {
            overrides = {};
          }
          overrides.pipe = true;
          var hcb = m.initialize(null, overrides, () => ws.close());
          hcb.ws = ws;
          var layer_n = this.overlay_bluefile(hcb, layerOptions);
          ws.addEventListener("open", function(evt) {
          });
          ws.addEventListener("message", /* @__PURE__ */ function(theSocket) {
            return function(evt) {
              if (evt.data instanceof ArrayBuffer) {
                var data = hcb.createArray(evt.data);
                plot.push(layer_n, data);
              } else if (typeof evt.data === "string") {
                var Gx = plot._Gx;
                var hdr = plot.get_layer(layer_n).hcb;
                if (!hdr) {
                  m.log.warning("Couldn't find header for layer " + layer_n);
                }
                var newHdr = JSON.parse(evt.data);
                plot.push(layer_n, [], newHdr);
              }
            };
          }(ws));
          return layer_n;
        },
        /**
         * Create a plot layer from a Midas web pipe
         *
         * @example plot.overlay_wpipe({wsurl, {[overrides]}, {[layerOptions]},fps});
         * @param {url:port_destination}
         *            wsurl the url and port destination for the websocket being used
         * @param [overrides]
         *            Key-value pairs whose values alter plot settings
         *
         * @param {Number}
         *            overrides.type 1000 = one dimensional, 2000 = two dimensional.
         *            this is a convention of X-midas
         *
         * @param {Number}
         *            overrides.subsize the subsize for data being read in by the plot
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framsize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @param {Number} fps
         *            throttles the data flow to the client by the specified
         *            frames-per-second
         *
         * @returns data_layer
         *
         */
        overlay_wpipe: function(wsurl, overrides, layerOptions, fps) {
          let plot = this;
          let wpipe = {
            hcb: null,
            layer_n: null,
            plotLayerOptions: null,
            ws: null
          };
          wpipe.ws = new WebSocket(wsurl, "pipe-data");
          wpipe.ws.binaryType = "arraybuffer";
          m.log.debug("Overlay websocket: " + wsurl);
          wpipe.ws.onopen = function(evt) {
            wpipe.ws.send(
              JSON.stringify({
                event: "open",
                payload: {
                  set_buffer: {
                    fps
                  }
                }
              })
            );
          };
          wpipe.ws.onmessage = /* @__PURE__ */ function(theSocket) {
            return function(evt) {
              if (typeof evt.data === "string") {
                var msg = JSON.parse(evt.data);
                if (msg.event === "version") {
                  m.log.debug("server: " + msg.payload.server + "\nxm-ver: " + msg.payload["xm-ver"]);
                } else if (msg.event === "header") {
                  wpipe.hcb = msg.payload;
                  wpipe.hcb.ws = wpipe.ws;
                  wpipe.hcb.ystart = 0;
                  wpipe.hcb.class = Math.floor(wpipe.hcb.type / 1e3);
                } else if (msg.event === "out_buffer") {
                  if (wpipe.layer_n !== null) {
                    plot.remove_layer(wpipe.layer_n);
                    wpipe.layer_n = null;
                    wpipe.lyr = null;
                  }
                  var bufferLayerOptions = {
                    framesize: msg.payload.framesize,
                    cmode: msg.payload.mode,
                    xcmp: msg.payload.xcmp,
                    ycmp: msg.payload.ycmp,
                    fps: msg.payload.fps
                  };
                  wpipe.plotLayerOptions = layerOptions != null ? Object.assign(bufferLayerOptions, layerOptions) : bufferLayerOptions;
                  if (overrides != null) {
                    wpipe.hcb = Object.assign(wpipe.hcb, overrides);
                  }
                  wpipe.hcb.pipe = true;
                  try {
                    wpipe.hcb = m.initialize(null, wpipe.hcb, () => wpipe.ws.close());
                    wpipe.layer_n = plot.overlay_bluefile(wpipe.hcb, wpipe.plotLayerOptions);
                    wpipe.lyr = plot.get_layer(wpipe.layer_n);
                  } catch (e) {
                    wpipe.ws.close();
                    if (wpipe.layer_n !== null) {
                      plot.remove_layer(wpipe.layer_n);
                      wpipe.layer_n = null;
                      wpipe.lyr = null;
                    }
                    wpipe.lyr = null;
                  }
                } else if (msg.event === "error") {
                  m.log.error(msg);
                } else if (msg.event === "eof") {
                  wpipe.ws.close();
                  return;
                } else if (msg.event === "abscissa_update") {
                  if (wpipe.lyr instanceof Layer1D) {
                    wpipe.hcb.xstart += msg.payload.skip_count * wpipe.hcb.xdelta;
                  } else if (wpipe.lyr instanceof Layer2D) {
                    wpipe.hcb.ystart += msg.payload.skip_count * wpipe.hcb.ydelta;
                  }
                } else {
                  m.log.error('Received unexpected pipe-data event "' + msg.event + '"');
                  wpipe.ws.close();
                }
              } else {
                if (wpipe.lyr instanceof Layer1D) {
                  var array = wpipe.hcb.createArray(evt.data);
                  plot.push(wpipe.layer_n, array);
                } else if (wpipe.lyr instanceof Layer2D) {
                  var numFrames = evt.data.byteLength / wpipe.hcb.bpe;
                  for (var i = 0; i < numFrames; ++i) {
                    var offset = i * wpipe.hcb.bpe;
                    var len = wpipe.hcb.subsize * wpipe.hcb.spa;
                    var z = wpipe.hcb.createArray(evt.data, offset, len);
                    plot.push(wpipe.layer_n, z);
                  }
                }
              }
            };
          }(wpipe.ws);
          return wpipe.layer_n;
        },
        /**
         * Create a plot layer from an HREF that points to a BLUEFILE or MATFILE
         *
         * @example plot.overlay_href(href, function() {}, {[layeroptions]});
         *
         * @param {String}
         *            href or |-delimited hrefs the url to the bluefile or matfile
         * @param [onload]
         *            callback to be called when the file has been loaded
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framesize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @returns data_layer
         *
         */
        overlay_href: function(href, onload, layerOptions, overrides) {
          var self2 = this;
          var lyr_uuids = [];
          href.split("|").forEach(function(hr) {
            var lyr_uuid = self2.overlay_href_single(hr.trim(), onload, layerOptions, overrides);
            lyr_uuids.push(lyr_uuid);
          });
          if (lyr_uuids.length === 0) {
            return null;
          } else if (lyr_uuids.length === 1) {
            return lyr_uuids[0];
          } else {
            return lyr_uuids;
          }
        },
        /**
         * Create a plot layer from an HREF that points to a BLUEFILE or MATFILE
         *
         * @example plot.overlay_href_single(href, function() {}, {[layeroptions]});
         *
         * @param {String}
         *            href the url to the bluefile or matfile
         * 
         * @param [evt_cb]
         *            callback to be called when the file has been loaded.  Can be
         *            a single function, which get's called after successful load
         *            or can be a object with an onload and/or onerror function
         *
         * @param [layerOptions]
         *            Key-value pairs whose values are the settings for the plot
         *
         * @param {String}
         *            layerOptions.name the name of the layer
         *
         * @param {Number}
         *            layerOptions.framesize the framesize of the plot
         *
         * @param {Varies}
         *            layerOptions.etc all of the parameters for the change_settings
         *            function except for lg_colorbar and p_cuts
         *
         * @returns data_layer
         *
         */
        overlay_href_single: function(href, evt_cb, layerOptions, overrides) {
          var lyr_uuid = this.reg_hcb(null);
          let onload_cb = null;
          let onerror_cb = null;
          if (evt_cb && (evt_cb.onload || evt_cb.onerror)) {
            onload_cb = evt_cb.onload;
            onerror_cb = evt_cb.onerror;
          } else {
            onload_cb = evt_cb;
          }
          m.log.debug("Overlay href: " + href + " " + lyr_uuid);
          try {
            this.show_spinner();
            var handleHeader = /* @__PURE__ */ function(plot, _onload, _onerror) {
              return function(hcb) {
                try {
                  if (!hcb) {
                    if (onerror_cb) {
                      onerror_cb("Failed to load data: " + href);
                    } else {
                      m.log.error("Failed to load data: " + href);
                    }
                  } else {
                    hcb._uuid = lyr_uuid;
                    common.update(hcb, overrides);
                    var i;
                    if (href.endsWith(".mat")) {
                      i = plot.overlay_matfile(hcb, layerOptions);
                    } else {
                      i = plot.overlay_bluefile(hcb, layerOptions);
                    }
                    if (_onload) {
                      _onload(hcb, i);
                    }
                  }
                } finally {
                  plot.hide_spinner();
                }
              };
            }(this, onload_cb, onerror_cb);
            var handleSDS = /* @__PURE__ */ function(plot, _onload, _onerror) {
              return function(hcb, layertype) {
                try {
                  var i = null;
                  if (!hcb) {
                    if (onerror_cb) {
                      onerror_cb("Failed to load data: " + href);
                    } else {
                      m.log.error("Failed to load data: " + href);
                    }
                  } else {
                    hcb._uuid = lyr_uuid;
                    common.update(hcb, overrides);
                    if (layertype === "SDS") {
                      if (hcb.file_type === 1e3) {
                        layerOptions.layerType = "1DSDS";
                      } else {
                        layerOptions.layerType = "2DSDS";
                      }
                    } else {
                      layerOptions.layerType = layertype;
                    }
                    i = plot.overlay_bluefile(hcb, layerOptions);
                    if (_onload) {
                      _onload(hcb, i);
                    }
                  }
                } finally {
                  plot.hide_spinner();
                }
              };
            }(this, onload_cb, onerror_cb);
            var reader;
            var oReq;
            if (href.endsWith(".mat")) {
              reader = new matfile.MatFileReader();
              oReq = reader.read_http(href, handleHeader);
            } else if (layerOptions && (layerOptions.layerType === "2DSDS" || layerOptions.layerType === "1DSDS" || layerOptions.layerType === "SDS")) {
              oReq = new XMLHttpRequest();
              oReq.open("GET", href, true);
              oReq.responseType = "";
              oReq.onload = function(oEvent) {
                try {
                  let hcb = JSON.parse(oReq.responseText);
                  if (hcb) {
                    hcb.url = href;
                    handleSDS(hcb, layerOptions.layerType);
                  }
                } catch (error) {
                  if (onerror_cb) {
                    onerror_cb(error);
                  }
                }
              };
              oReq.onerror = function(oEvent) {
                if (onerror_cb) {
                  onerror_cb(oEvent);
                }
              };
              oReq.ontimeout = function(oEvent) {
                if (onerror_cb) {
                  onerror_cb(oEvent);
                }
              };
              oReq.send(null);
            } else {
              reader = new bluefile.BlueFileReader();
              oReq = reader.read_http(href, handleHeader);
            }
            if (oReq) {
              const layer_n = this.get_lyrn(lyr_uuid);
              if (layer_n >= 0) {
                this._Gx.HCB[layer_n].cleanup = () => oReq.abort();
              }
            }
          } catch (error) {
            this.hide_spinner();
            if (onerror_cb) {
              onerror_cb(error);
            }
          }
          return lyr_uuid;
        },
        show_spinner: function() {
          if (!this._Gx.spinner) {
            SPINNER_OPTS.color = this._Mx.xwfg;
            this._Gx.spinner = new Spinner(SPINNER_OPTS).spin(this._Gx.parent);
          }
        },
        hide_spinner: function(force) {
          var cnt_pending = 0;
          _3.mapObject(this._Gx.HCB_UCB, (k, v) => {
            if (v === null) {
              cnt_pending += 1;
            }
          });
          if (cnt_pending === 0 || force) {
            if (this._Gx.spinner) {
              this._Gx.spinner.stop();
            }
            this._Gx.spinner = void 0;
          }
        },
        reg_hcb: function(hcb) {
          var uuid = common.uuidv4();
          this._Gx.HCB_UUID[uuid] = hcb;
          return uuid;
        },
        get_lyrn: function(uuid) {
          return _3.indexOf(this._Gx.HCB, uuid);
        },
        get_lyr_uuid: function(lyrN) {
          return this._Gx.HCB[lyrN];
        },
        get_hcb_by_uuid: function(uuid) {
          return this._Gx.HCB_UUID[uuid];
        },
        get_hcb_by_lyrn: function(lyrN) {
          return this.get_hcb_by_uuid(this.get_lyr_uuid(lyrN));
        },
        add_layer: function(layer) {
          var Gx = this._Gx;
          var Mx = this._Mx;
          var evt = document.createEvent("Event");
          evt.initEvent("lyradd", true, true);
          evt.name = layer.name;
          evt.layer = layer;
          var executeDefault = mx.dispatchEvent(Mx, evt);
          if (executeDefault) {
            Gx.lyr.push(layer);
            layer.index = Gx.lyr.length - 1;
            return true;
          } else {
            return false;
          }
        },
        /**
         * Get a layer of the plot
         *
         * @example plot.get_layer(n);
         *
         * @param {Number}
         *              n the index of the layer
         *
         * @returns data_layer
         *
         */
        get_layer: function(lyr) {
          var Gx = this._Gx;
          if (_3.has(Gx.HCB_UUID, lyr)) {
            lyr = this.get_lyrn(lyr);
          }
          if (lyr >= 0 && lyr < Gx.lyr.length) {
            return Gx.lyr[lyr];
          } else {
            return null;
          }
        },
        overlay_matfile: function(mfile, layerOptions) {
          m.log.debug("Overlay matfile: " + mfile.file_name);
          return this.overlay_array(mfile.dview);
        },
        /**
         * Create a plot layer backed by a bluefile header
         *
         * @param hcb
         *            {BlueHeader} an opened BlueHeader file
         * @returns the index of the new layer
         */
        overlay_bluefile: function(hcb, layerOptions) {
          m.log.debug("Overlay bluefile: " + hcb.file_name);
          var Mx = this._Mx;
          var Gx = this._Gx;
          var size2 = 0;
          layerOptions = layerOptions || {};
          var basefiles = Gx.HCB.length === 0;
          var lyr_uuid = hcb._uuid;
          if (lyr_uuid) {
            if (!_3.has(Gx.HCB_UUID, lyr_uuid)) {
              return;
            }
            Gx.HCB_UUID[lyr_uuid] = hcb;
          } else {
            lyr_uuid = this.reg_hcb(hcb);
          }
          this._Gx.HCB.push(lyr_uuid);
          if (Gx.HCB.length === 1) {
            basefile(this, true);
          }
          var layers = null;
          if (layerOptions.layerType === void 0) {
            if (hcb["class"] === 1) {
              layers = Layer1D.overlay(this, hcb, layerOptions);
            } else if (hcb["class"] === 2) {
              layers = Layer2D.overlay(this, hcb, layerOptions);
            }
          } else {
            if (layerOptions.layerType === "1D") {
              layers = Layer1D.overlay(this, hcb, layerOptions);
            } else if (layerOptions.layerType === "2D") {
              layers = Layer2D.overlay(this, hcb, layerOptions);
            } else if (layerOptions.layerType === "1DSDS") {
              layers = Layer1DSDS.overlay(this, hcb, layerOptions);
            } else if (layerOptions.layerType === "2DSDS") {
              layers = Layer2DSDS.overlay(this, hcb, layerOptions);
            } else {
              layers = layerOptions.layerType.overlay(this, hcb, layerOptions);
            }
          }
          if (layers === null || layers.length === 0) {
            m.log.debug("failed to create layers");
            return;
          }
          if (layerOptions.user_data) {
            layers.forEach(function(layer) {
              layer.user_data = layerOptions.user_data;
            });
          }
          changemode(this, Gx.cmode);
          if (!basefiles && !layerOptions.expand) {
            var plot = this;
            layers.forEach(function(layer) {
              draw_layer(plot, layer);
            });
          } else {
            if (_3.size(Gx.HCB_UUID) === 0) {
              basefile(this, false);
            } else {
              Gx.basemode = Gx.cmode;
              var xmin;
              var xmax;
              if ((Gx.autox & 1) === 0) {
                xmin = Gx.xmin;
              }
              if ((Gx.autox & 2) === 0) {
                xmax = Gx.xmax;
              }
              scale_base(this, {
                get_data: true
              }, xmin, xmax);
              Mx.level = 0;
              if ((Gx.autox & 1) !== 0) {
                Gx.xmin = Mx.stk[0].xmin;
              }
              if ((Gx.autox & 2) !== 0) {
                Gx.xmax = Mx.stk[0].xmax;
              }
              if ((Gx.autoy & 1) !== 0) {
                Gx.ymin = Mx.stk[0].ymin;
              }
              if ((Gx.autoy & 2) !== 0) {
                Gx.ymax = Mx.stk[0].ymax;
              }
              Mx.resize = true;
              if (Gx.lyr[0].preferred_origin) {
                Mx.origin = Gx.lyr[0].preferred_origin;
              } else {
                Mx.origin = 1;
              }
            }
          }
          form_plotnote(this);
          this.refresh();
          return lyr_uuid;
        },
        /**
         * Load one or more files.
         *
         * @param {File[]}
         *            a list of files to plot
         */
        load_files: function(files, layerType) {
          var onload = /* @__PURE__ */ function(plot) {
            return function(hdr) {
              plot.overlay_bluefile(hdr, layerType);
            };
          }(this);
          for (var i = 0; i < files.length; i++) {
            var f = files[i];
            var br = new bluefile.BlueFileReader();
            br.read(f, onload);
          }
        },
        /**
         * Reemove layers
         *
         * @example plot.get_layer(n);
         *
         * @param {Number}
         *             The index of the layer. If not provided, all layers will
         *             be removed
         *
         * @returns data_layer
         *
         */
        deoverlay: function(index) {
          var Gx = this._Gx;
          var Mx = this._Mx;
          if (_3.has(Gx.HCB_UUID, index)) {
            this.remove_layer(index);
          } else {
            if (Gx.HCB.length > 0) {
              if (index === void 0) {
                for (var n = Gx.HCB.length - 1; n >= 0; n--) {
                  this.remove_layer(this.get_lyr_uuid(n));
                }
              } else if (index < 0) {
                var n = Gx.HCB.length + index;
                if (n < 0) {
                  return;
                }
                this.remove_layer(this.get_lyr_uuid(n));
              } else if (index < Gx.HCB.length) {
                this.remove_layer(this.get_lyr_uuid(index));
              }
            }
          }
          if (_3.size(Gx.HCB_UUID) === 0) {
            basefile(this, false);
            scale_base(this, {});
          }
        },
        /**
         * Remove a layer.
         *
         * @param lyr_uuid
         *            the layer to remove
         */
        remove_layer: function(lyr_uuid) {
          var Gx = this._Gx;
          var HCB = Gx.HCB_UUID[lyr_uuid];
          delete Gx.HCB_UUID[lyr_uuid];
          if (HCB && _3.isFunction(HCB.cleanup)) {
            HCB.cleanup();
          }
          var fileName = "";
          if (HCB) {
            fileName = HCB.file_name;
          }
          var index = this.get_lyrn(lyr_uuid);
          if (index >= 0 && index < Gx.HCB.length) {
            Gx.HCB[index] = null;
            for (var n = index; n < Gx.HCB.length - 1; n++) {
              Gx.HCB[n] = Gx.HCB[n + 1];
            }
            Gx.HCB.length -= 1;
          }
          if (HCB && index >= 0) {
            for (var n = Gx.lyr.length - 1; n >= 0; n--) {
              if (Gx.lyr[n].hcb === HCB) {
                delete_layer(this, n);
              }
            }
          }
          form_plotnote(this);
          this.refresh();
          var evt = document.createEvent("Event");
          evt.initEvent("file_deoverlayed", true, true);
          if (fileName !== "") {
            evt.fileName = fileName;
          }
          mx.dispatchEvent(this._Mx, evt);
        },
        /**
         * Zoom onto a given pixel range.
         */
        pixel_zoom: function(x1, y1, x2, y2, continuous) {
          var r1 = pixel_to_real(this, x1, y1);
          var r2 = pixel_to_real(this, x2, y2);
          this.zoom(r1, r2, continuous);
        },
        percent_zoom: function(xperc, yperc, continuous) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var xadj = 0;
          if (Math.abs(xperc) < 1) {
            xadj = Math.abs(Mx.stk[Mx.level].xmax - Mx.stk[Mx.level].xmin);
            xadj = xadj * xperc / 2;
          }
          var yadj = 0;
          if (Math.abs(yperc) < 1) {
            yadj = Math.abs(Mx.stk[Mx.level].ymax - Mx.stk[Mx.level].ymin);
            yadj = yadj * yperc / 2;
          }
          var ul = {
            x: Math.max(Mx.stk[Mx.level].xmin + xadj, Gx.panxmin),
            y: Math.max(Mx.stk[Mx.level].ymin + yadj, Gx.panymin)
          };
          var lr = {
            x: Math.min(Mx.stk[Mx.level].xmax - xadj, Gx.panxmax),
            y: Math.min(Mx.stk[Mx.level].ymax - yadj, Gx.panymax)
          };
          this.zoom(ul, lr, continuous);
        },
        /**
         * Zoom onto a given region.
         *
         * @param ul
         *            the uppler left corner
         * @param {Number}
         *            ul.x the upper left x pos in real plot value
         * @param {Number}
         *            ul.y the upper left y pos in real plot values
         *
         * @param lr
         *            the lower right corner
         * @param {Number}
         *            lr the lower right x pos in real plot value
         * @param {Number}
         *            lr the lower right y pos in real plot values
         *
         * @param continuous
         *            enter continuous zoom mode.  This will create a
         *            new level
         */
        zoom: function(ul, lr, continuous) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          let max_zoom = mx.MAX_ZOOM;
          if (ul.x === void 0) {
            ul.x = Mx.stk[Mx.level].xmin;
          }
          if (ul.y === void 0) {
            ul.y = Mx.stk[Mx.level].ymin;
          }
          if (lr.x === void 0) {
            lr.x = Mx.stk[Mx.level].xmax;
          }
          if (lr.y === void 0) {
            lr.y = Mx.stk[Mx.level].ymax;
          }
          if (lr.x < ul.x) {
            var xtmp = lr.x;
            lr.x = ul.x;
            ul.x = xtmp;
          }
          if (lr.y < ul.y) {
            var ytmp = lr.y;
            lr.y = ul.y;
            ul.y = ytmp;
          }
          var zstk = {};
          zstk.xscl = Mx.stk[Mx.level].xscl;
          zstk.yscl = Mx.stk[Mx.level].yscl;
          zstk.xmin = ul.x;
          zstk.xmax = lr.x;
          zstk.ymin = ul.y;
          zstk.ymax = lr.y;
          if (Gx.index) {
            zstk.xmin = Math.min(zstk.xmin / Gx.xdelta);
            zstk.xmax = Math.min(zstk.xmax / Gx.xdelta);
          }
          if (!continuous || !Gx.inContinuousZoom) {
            if (Mx.level >= max_zoom && max_zoom !== void 0) {
              Mx.stk[Mx.level] = zstk;
            } else {
              Mx.stk.push(zstk);
              Mx.level = Mx.stk.length - 1;
            }
          } else {
            Mx.stk[Mx.level] = zstk;
          }
          Gx.inContinuousZoom = continuous;
          this.inZoom = true;
          var evt = document.createEvent("Event");
          evt.initEvent("zoom", true, true);
          evt.level = Mx.level;
          evt.inContinuousZoom = Gx.inContinuousZoom;
          evt.xmin = Mx.stk[Mx.level].xmin;
          evt.ymin = Mx.stk[Mx.level].ymin;
          evt.xmax = Mx.stk[Mx.level].xmax;
          evt.ymax = Mx.stk[Mx.level].ymax;
          mx.dispatchEvent(Mx, evt);
          this.inZoom = false;
          this.refresh();
        },
        /**
         * Unzoom one or more levels.
         *
         * @param [levels]
         *            the number of levels to unzoom, if not provided unzoom
         *            all.
         */
        unzoom: function(levels) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          if (Mx.level === 0) {
            return;
          }
          if (!levels) {
            levels = Mx.stk.length;
          }
          while (levels > 0) {
            if (Mx.level === 0) {
              break;
            }
            Mx.stk.pop();
            Mx.level = Mx.stk.length - 1;
            levels -= 1;
          }
          if (Mx.level === 0) {
            this.rescale();
          }
          Gx.inContinuousZoom = false;
          this.inZoom = true;
          var evt = document.createEvent("Event");
          evt.initEvent("unzoom", true, true);
          evt.level = Mx.level;
          evt.xmin = Mx.stk[Mx.level].xmin;
          evt.ymin = Mx.stk[Mx.level].ymin;
          evt.xmax = Mx.stk[Mx.level].xmax;
          evt.ymax = Mx.stk[Mx.level].ymax;
          mx.dispatchEvent(Mx, evt);
          this.inZoom = false;
          this.refresh();
        },
        /**
         * Expand pan-bars to the full range
         */
        expand_full: function(xpan, ypan) {
          if (xpan) {
            updateViewbox(this, this._Gx.panxmin, this._Gx.panxmax, "X");
            this._refresh();
          }
          if (ypan) {
            updateViewbox(this, this._Gx.panymin, this._Gx.panymax, "Y");
          }
          this.refresh();
        },
        /**
         * Set the current view bounds, if any bounds are not defined
         * then they are kept as currently set.
         * 
         * Will call an asyncronous refresh() after the new view box
         * values have been set.
         * 
         * @param {Object} ViewBounds 
         * @returns {number} ViewBounds.xmin
         *     the abscissa X minimum value of the view box
         * @returns {number} ViewBounds.xmax
         *     the abscissa X maximum value of the view box
         * @returns {number} ViewBounds.ymin
         *     the abscissa Y minimum value of the view box
         * @returns {number} ViewBounds.ymax
         *     the abscissa Y maximum value of the view box
         */
        set_view: function({
          xmin,
          xmax,
          ymin,
          ymax
        }) {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var k = Mx.level;
          if (xmin !== void 0) {
            Mx.stk[k].xmin = xmin;
          }
          if (xmax !== void 0) {
            Mx.stk[k].xmax = xmax;
          }
          if (ymin !== void 0) {
            Mx.stk[k].ymin = ymin;
          }
          if (ymax !== void 0) {
            Mx.stk[k].ymax = ymax;
          }
          this.refresh();
        },
        /**
         * Get the current view bounds
         * 
         * @returns {Object} ViewBounds
         *     the view bounds
         * @returns {number} ViewBounds.xmin
         *     the abscissa X minimum value of the view box
         * @returns {number} ViewBounds.xmax
         *     the abscissa X maximum value of the view box
         * @returns {number} ViewBounds.ymin
         *     the abscissa Y minimum value of the view box
         * @returns {number} ViewBounds.ymax
         *     the abscissa Y maximum value of the view box
         */
        get_view: function() {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var k = Mx.level;
          return {
            xmin: Mx.stk[k].xmin,
            xmax: Mx.stk[k].xmax,
            ymin: Mx.stk[k].ymin,
            ymax: Mx.stk[k].ymax
          };
        },
        /**
         * Register this plot to mimic zoom/unzoom of other plot
         *
         * @param other
         *     the other plot to mimic
         *
         * @param mask
         *     the set of event to respond to
         *
         * @param mask.zoom
         *     if true, respond to zoom events
         *
         * @param mask.xzoom
         *     if true, respond to zoom events for the x-axis only
         *
         * @param mask.yzoom
         *     if true, respond to zoom events for the y-axis only
         *
         * @param mask.unzoom
         *     if true, respond to unzoom events
         *
         * @param mask.pan
         *     if true, respond to pan events
         *
         * @param mask.xpan
         *     if true, respond to pan events for the x-axis only
         *
         * @param mask.ypan
         *     if true, respond to pan events for the y-axis only
         */
        mimic: function(other, mask) {
          var self2 = this;
          if (!mask) {
            throw "mimic must be called with at least one event mask";
          }
          this.unmimic(other);
          if (mask.zoom) {
            var f = function(event2) {
              if (self2.inZoom) {
                return;
              }
              self2.zoom(
                {
                  x: event2.xmin,
                  y: event2.ymin
                },
                {
                  x: event2.xmax,
                  y: event2.ymax
                },
                event2.inContinuousZoom
              );
            };
            other.addListener("zoom", f);
            this.mimicListeners.listeners.zoom = f;
          } else if (mask.xzoom) {
            var f = function(event2) {
              if (self2.inZoom) {
                return;
              }
              self2.zoom(
                {
                  x: event2.xmin,
                  y: void 0
                },
                {
                  x: event2.xmax,
                  y: void 0
                },
                event2.inContinuousZoom
              );
            };
            other.addListener("zoom", f);
            this.mimicListeners.listeners.zoom = f;
          } else if (mask.yzoom) {
            var f = function(event2) {
              if (self2.inZoom) {
                return;
              }
              self2.zoom(
                {
                  x: void 0,
                  y: event2.ymin
                },
                {
                  x: void 0,
                  y: event2.ymax
                },
                event2.inContinuousZoom
              );
            };
            other.addListener("zoom", f);
            this.mimicListeners.listeners.zoom = f;
          }
          if (mask.unzoom) {
            var f = function(event2) {
              if (self2.inZoom) {
                return;
              }
              if (event2.level < self2._Mx.level) {
                self2.unzoom(self2._Mx.level - event2.level);
              }
            };
            other.addListener("unzoom", f);
            this.mimicListeners.listeners.unzoom = f;
          }
          if (mask.pan || mask.xpan) {
            var f = function(event2) {
              if (self2.inPan) {
                return;
              }
              updateViewbox(self2, event2.xmin, event2.xmax, "X");
            };
            other.addListener("xpan", f);
            this.mimicListeners.listeners.xpan = f;
          }
          if (mask.pan || mask.ypan) {
            var f = function(event2) {
              if (self2.inPan) {
                return;
              }
              updateViewbox(self2, event2.ymin, event2.ymax, "Y");
            };
            other.addListener("ypan", f);
            this.mimicListeners.listeners.ypan = f;
          }
          this.mimicListeners.other = other;
        },
        /**
         * Unregister zoom/unzoom listeners added via previous call to unmimic.
         */
        unmimic: function(other) {
          var other = this.mimicListeners.other;
          if (other) {
            var that = this;
            Object.keys(this.mimicListeners.listeners).forEach(function(evt) {
              if (that.mimicListeners.listeners[evt]) {
                other.removeListener(evt, that.mimicListeners.listeners[evt]);
              }
            });
          }
          this.mimicListeners = {
            other: null,
            listeners: {
              zoom: null,
              unzoom: null,
              xpan: null,
              ypan: null
            }
          };
        },
        /**
         * Like refresh, but doesn't rerender data
         *
         * @example plot.redraw();
         */
        redraw: function() {
          var Gx = this._Gx;
          var Mx = this._Mx;
          var ctx = Mx.canvas.getContext("2d");
          if (!Gx.plotData.valid) {
            this.refresh();
          } else {
            ctx.drawImage(
              Gx.plotData,
              Mx.l - 1,
              Mx.t - 1,
              Mx.r - Mx.l + 2,
              Mx.b - Mx.t + 2,
              Mx.l - 1,
              Mx.t - 1,
              Mx.r - Mx.l + 2,
              Mx.b - Mx.t + 2
            );
            draw_plugins(this);
            Gx.cross_xpos = void 0;
            Gx.cross_ypos = void 0;
            if (!Mx.warpbox && this.mouseOnCanvas) {
              draw_crosshairs(this);
            }
            if (Gx.always_show_marker || Gx.show_marker) {
              draw_marker(this);
            }
          }
        },
        /**
         * Refresh the entire plot
         *
         * @example plot.refresh();
         */
        refresh: function() {
          if (!this._Gx.initialized || this._Gx.refresh_after_ctr > 0) {
            return;
          }
          var self2 = this;
          mx.render(this._Mx, function() {
            self2._refresh();
          });
        },
        /**
         * Refresh the entire plot after a function has been called.
         *
         * The plot will be guaranteed to have refresh called after
         * the provided function is executed; while the function is
         * executed all plot refreshes will be disabled.
         *
         * In most cases, you should not need to use this function because
         * SigPlot will do the right thing and refresh when necessary.  The
         * primary reason for using this is to temporarily disable refreshes
         * while many actions are occuring, but guarantee that the refresh
         * occurs after all those actions have been applied.
         *
         * While calls to refresh() are disabled until after the callback has
         * completed, any calls to _refresh() will continue to be processed.
         *
         * @param {refreshAfterCallback} cb
         *     The function to execute
         * @callback refreshAfterCallback
         * @param {Plot} the plot
         *
         * @example plot.refresh_after((plot) => {plot.push(n, data)});
         */
        refresh_after: function(cb2) {
          this._Gx.refresh_after_ctr += 1;
          try {
            cb2(this);
          } finally {
            this._Gx.refresh_after_ctr = Math.max(this._Gx.refresh_after_ctr - 1, 0);
            if (this._Gx.refresh_after_ctr === 0) {
              this.refresh();
            }
          }
        },
        /**
         * Enable listeners for events on plot
         */
        enable_listeners: function() {
          var Mx = this._Mx;
          mx.addEventListener(Mx, "mousedown", this.onmousedown, false);
          mx.addEventListener(Mx, "mousemove", this.throttledOnMouseMove, false);
          window.addEventListener("mouseup", Mx.onmouseup, false);
          window.addEventListener("keydown", Mx.onkeydown, false);
          window.addEventListener("keyup", Mx.onkeyup, false);
          if (this.resizeObserver) {
            this.resizeObserver.observe(Mx.root);
          } else {
            window.addEventListener("resize", this.onresize, false);
          }
          document.addEventListener("mouseup", this.docMouseUp, false);
          mx.addEventListener(Mx, "mouseup", this.mouseup, false);
          window.addEventListener("mousedown", this.dragMouseDownHandler, false);
          window.addEventListener("mousemove", this.throttledDragOnMouseMove, false);
          window.addEventListener("mouseup", this.dragMouseUpHandler, false);
          window.addEventListener("wheel", this.wheelHandler, false);
          window.addEventListener("mousewheel", this.wheelHandler, false);
          window.addEventListener("DOMMouseScroll", this.wheelHandler, false);
          window.addEventListener("keypress", this.onkeypress, false);
        },
        /**
         * Enable listeners for events on plot
         */
        disable_listeners: function() {
          var Mx = this._Mx;
          mx.removeEventListener(Mx, "mousedown", this.onmousedown, false);
          mx.removeEventListener(
            Mx,
            "mousemove",
            this.throttledOnMouseMove,
            false
          );
          mx.removeEventListener(Mx, "mouseup", this.mouseup, false);
          window.removeEventListener("mouseup", Mx.onmouseup, false);
          window.removeEventListener("keydown", Mx.onkeydown, false);
          window.removeEventListener("keyup", Mx.onkeyup, false);
          if (this.resizeObserver) {
            this.resizeObserver.unobserve(Mx.root);
          } else {
            window.removeEventListener("resize", this.onresize, false);
          }
          document.removeEventListener("mouseup", this.docMouseUp, false);
          window.removeEventListener(
            "mousedown",
            this.dragMouseDownHandler,
            false
          );
          window.removeEventListener(
            "mousemove",
            this.throttledDragOnMouseMove,
            false
          );
          window.removeEventListener("mouseup", this.dragMouseUpHandler, false);
          window.removeEventListener("wheel", this.wheelHandler, false);
          window.removeEventListener("mousewheel", this.wheelHandler, false);
          window.removeEventListener("DOMMouseScroll", this.wheelHandler, false);
          window.removeEventListener("keypress", this.onkeypress, false);
        },
        checkresize: function() {
          if (mx.checkresize(this._Mx)) {
            this.refresh();
          }
        },
        addColorMaps: function(colormaps) {
          colormaps.forEach(function(cmap) {
            if (cmap.hasOwnProperty("name")) {
              m.Mc.colormap.push(cmap);
            }
          });
        },
        _refresh: function() {
          var Mx = this._Mx;
          var Gx = this._Gx;
          var ctx = Mx.canvas.getContext("2d");
          var plugin_index = 0;
          if (Gx.hold) {
            return;
          }
          var font_width = Mx.font_width;
          if (Mx.font_scaled) {
            font_width = Math.min(Mx.font_width, Mx.width / 64);
          }
          mx.set_font(Mx, font_width);
          Gx.pthk = Mx.text_w * 1.5;
          if (Gx.specs) {
            var ytimecode = false;
            if (Gx.ylab === 4) {
              ytimecode = true;
            }
            if (Gx.show_y_axis === true) {
              Mx.l = Mx.text_w * 6;
              if (ytimecode) {
                var need_full_ymd = Math.abs(Mx.stk[0].ymin) >= 31536e3 || Math.abs(Mx.stk[0].ymax) >= 31536e3;
                if (need_full_ymd) {
                  Mx.l = Mx.text_w * 11;
                }
              }
            } else {
              Mx.l = 1;
            }
            if (Gx.pan === true) {
              Mx.r = Mx.width - (Gx.pthk + 2 * Mx.text_w);
            } else {
              Mx.r = Mx.width - 5;
            }
            if (Gx.show_readout) {
              if (Gx.no_legend_button && Gx.xlabel === null && Gx.ylabel === null) {
                Mx.t = Mx.text_h * 1;
              } else {
                Mx.t = Mx.text_h * 2;
              }
              if (Gx.show_x_axis) {
                Mx.b = Mx.height - Mx.text_h * 4;
              } else {
                Mx.b = Mx.height - Mx.text_h * 3;
              }
            } else if (Gx.x_scrollbar_location === "bottom") {
              Mx.t = Mx.text_h * 2;
              if (Gx.pan) {
                if (Gx.show_x_axis) {
                  Mx.b = Mx.height - Mx.text_h * 3;
                } else {
                  Mx.b = Mx.height - Mx.text_h * 2;
                }
              } else {
                if (Gx.show_x_axis) {
                  Mx.b = Mx.height - Mx.text_h * 2;
                } else {
                  Mx.b = Mx.height - 5;
                }
              }
            } else {
              if (Gx.pan) {
                Mx.t = Gx.pthk + 2 * Mx.text_w;
              } else {
                Mx.t = 1;
              }
              if (Gx.show_x_axis) {
                Mx.b = Mx.height - Mx.text_h * 3 / 2;
              } else {
                Mx.b = Mx.height - 2;
              }
            }
            if (Gx.show_readout) {
              Gx.pl = Mx.text_w * 50;
            } else {
              if (Gx.x_scrollbar_location === "bottom") {
                Gx.pl = Mx.l;
              } else {
                Gx.pl = Mx.text_w * 35;
              }
            }
            Gx.pr = Math.max(Gx.pl + Mx.text_w * 9, Mx.r);
            if (Gx.show_readout) {
              if (Gx.show_x_axis) {
                Gx.pt = Mx.b + Mx.text_h + (Mx.height - Mx.b - Mx.text_h - Gx.pthk) / 2;
              } else {
                Gx.pt = Mx.b + (Mx.height - Mx.b - Gx.pthk) / 2;
              }
            } else {
              if (Gx.x_scrollbar_location === "bottom") {
                if (Gx.show_x_axis) {
                  Gx.pt = Mx.b + Mx.text_h + (Mx.height - Mx.b - Mx.text_h - Gx.pthk) / 2;
                } else {
                  Gx.pt = Mx.b + (Mx.height - Mx.b - Gx.pthk) / 2;
                }
              } else {
                Gx.pt = (Mx.t - Gx.pthk) / 2;
              }
            }
            Gx.lbtn = Mx.text_h + Mx.text_w + 2;
          } else {
            if (Gx.pan) {
              Mx.t = Gx.pthk + 2 * Mx.text_w;
              Mx.r = Mx.width - (Gx.pthk + Mx.text_w);
            } else {
              Mx.t = 1;
              Mx.r = Mx.width - 2;
            }
            Mx.b = Mx.height - 2;
            Mx.l = 1;
            Gx.pl = Mx.l;
            Gx.pr = Mx.r;
            Gx.pt = (Mx.t - Gx.pthk) / 2;
            Gx.lbtn = 0;
          }
          Gx.pyl = Mx.r + (Mx.width - Mx.r - Gx.pthk) / 2 + 1;
          if (Gx.lg_colorbar && Gx.lyr[0].hcb["class"] === 2) {
            var prev_Mx_r = Mx.r;
            Mx.r = prev_Mx_r - 100;
          }
          if (Gx.p_cuts && Gx.lyr.length === 1 && Gx.lyr[0].hcb["class"] === 2) {
            Gx.cross = true;
            var prev_Mx_r = Mx.r;
            Mx.r = prev_Mx_r - 100;
            var prev_Mx_b = Mx.b;
            Mx.b = prev_Mx_b - 100;
          }
          if (Gx.xcut_now) {
            Mx.canvas.width = Gx.x_box_w - 1;
            Mx.canvas.height = Gx.x_box_h;
            Mx.r = Gx.x_box_w - 1;
            Mx.l = 0;
            Mx.b = Gx.x_box_h;
            Mx.t = 0;
          }
          if (Gx.ycut_now) {
            Mx.canvas.width = Gx.y_box_h - 1;
            Mx.canvas.height = Gx.y_box_w;
            Mx.r = Gx.y_box_h - 1;
            Mx.l = 0;
            Mx.b = Gx.y_box_w;
            Mx.t = 0;
          }
          if (Gx.panymin === void 0 || Gx.panymax === void 0) {
            scale_base(this, {});
          }
          Mx.l = Math.floor(Mx.l);
          Mx.r = Math.ceil(Mx.r);
          Mx.t = Math.floor(Mx.t);
          Mx.b = Math.ceil(Mx.b);
          var k = Mx.level;
          Mx.stk[k].x1 = Mx.l;
          Mx.stk[k].y1 = Mx.t;
          Mx.stk[k].x2 = Mx.r;
          Mx.stk[k].y2 = Mx.b;
          Mx.stk[k].xscl = (Mx.stk[k].xmax - Mx.stk[k].xmin) / (Mx.r - Mx.l);
          Mx.stk[k].yscl = (Mx.stk[k].ymax - Mx.stk[k].ymin) / (Mx.b - Mx.t);
          var re = pixel_to_real(this, Mx.xpos, Mx.ypos);
          Gx.retx = re.x;
          Gx.rety = re.y;
          if (Gx.panning === 0 || Gx.panning !== 0) {
            Gx.plotData.valid = false;
            mx.clear_window(Mx);
          }
          var xlab = Gx.xlab;
          var ylab = Gx.ylab;
          if (xlab === void 0) {
            xlab = 30;
          }
          if (Gx.index) {
            xlab = 0;
          }
          if (ylab === void 0) {
            var cx = Gx.lyr.length > 0 && Gx.lyr[0].cx;
            if (Gx.cmode === 1) {
              ylab = 28;
            } else if (Gx.cmode === 2) {
              ylab = Gx.plab;
            } else if (Gx.cmode === 3 && cx) {
              ylab = 21;
            } else if (Gx.cmode === 4) {
              ylab = 22;
            } else if (Gx.cmode === 5) {
              ylab = 22;
              xlab = 21;
            } else if (Gx.cmode === 6) {
              ylab = 26;
            } else if (Gx.cmode === 7) {
              ylab = 27;
            } else {
              ylab = 0;
            }
          }
          if (Gx.specs) {
            if (Gx.sections === 0) {
              var drawaxis_flags = {
                grid: Gx.grid
              };
              if (Gx.panning === 2) {
                drawaxis_flags.noxtlab = true;
              }
              if (!Gx.show_x_axis) {
                drawaxis_flags.noxtics = true;
                drawaxis_flags.noxtlab = true;
                drawaxis_flags.noxplab = true;
              }
              if (!Gx.show_y_axis) {
                drawaxis_flags.noytics = true;
                drawaxis_flags.noytlab = true;
                drawaxis_flags.noyplab = true;
              }
              if (Gx.specs && !Gx.show_readout && !Gx.pan) {
                drawaxis_flags.noyplab = true;
                drawaxis_flags.noxplab = true;
              }
              if (Gx.gridBackground) {
                drawaxis_flags.fillStyle = Gx.gridBackground;
              }
              if (Gx.gridStyle) {
                drawaxis_flags.gridStyle = Gx.gridStyle;
              }
              if (Gx.xmult) {
                drawaxis_flags.xmult = Gx.xmult;
              }
              if (Gx.ymult) {
                drawaxis_flags.ymult = Gx.ymult;
              }
              if (xlab === 4) {
                drawaxis_flags.xtimecode = true;
              }
              if (ylab === 4) {
                drawaxis_flags.ytimecode = true;
              }
              if (Gx.xlabel !== void 0) {
                drawaxis_flags.xlabel = Gx.xlabel;
              }
              if (Gx.ylabel !== void 0) {
                drawaxis_flags.ylabel = Gx.ylabel;
              }
              mx.drawaxis(Gx, Mx, Gx.xdiv, Gx.ydiv, xlab, ylab, drawaxis_flags);
            }
            var i = Gx.lbtn - 2;
            if (Gx.show_readout) {
              if (!Gx.no_legend_button) {
                if (Gx.legend) {
                  Gx.legendBtnLocation = {
                    x: Mx.width - Gx.lbtn,
                    y: 2,
                    width: i,
                    height: i
                  };
                  mx.shadowbox(
                    Mx,
                    Mx.width - Gx.lbtn,
                    2,
                    i,
                    i,
                    1,
                    -2,
                    "L"
                  );
                } else {
                  Gx.legendBtnLocation = {
                    x: Mx.width - Gx.lbtn,
                    y: 2,
                    width: i,
                    height: i
                  };
                  mx.shadowbox(
                    Mx,
                    Mx.width - Gx.lbtn,
                    2,
                    i,
                    i,
                    1,
                    2,
                    "L"
                  );
                }
              }
              display_specs(this);
            } else {
              Gx.legendBtnLocation = null;
            }
          } else if (Gx.grid && Gx.sections >= 0) {
            var drawaxis_flags = {
              grid: true,
              noaxisbox: true,
              noxtics: true,
              noxtlab: true,
              noxplab: true,
              noytics: true,
              noytlab: true,
              noyplab: true
            };
            mx.drawaxis(
              Gx,
              Mx,
              Gx.xdiv,
              Gx.ydiv,
              xlab,
              ylab,
              drawaxis_flags
            );
          }
          draw_layers(this);
          draw_accessories(this, 4);
          draw_plugins(this);
          Gx.cross_xpos = void 0;
          Gx.cross_ypos = void 0;
          if (!Mx.warpbox && this.mouseOnCanvas) {
            draw_crosshairs(this);
            if (!Gx.y_cut_press_on && !Gx.x_cut_press_on && Gx.lyr.length === 1 && Gx.lyr[0].hcb["class"] === 2) {
              draw_p_cuts(this);
            }
          }
          if (Gx.always_show_marker || Gx.show_marker) {
            draw_marker(this);
          }
        }
      };
      var cxm = ["Ma", "Ph", "Re", "Im", "IR", "Lo", "L2"];
      var cam = ["(absc)", "(indx)", "(1/ab)", "(dydx)"];
      function SIGPLOTLAYER() {
        this.xbuf = void 0;
        this.ybuf = void 0;
        this.offset = 0;
        this.xstart = 0;
        this.xdelta = 0;
        this.imin = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.name = "";
        this.cx = false;
        this.hcb = void 0;
        this.size = 0;
        this.display = true;
        this.color = 0;
        this.line = 3;
        this.thick = 1;
        this.symbol = 0;
        this.radius = 3;
        this.skip = 0;
        this.xsub = 0;
        this.ysub = 0;
        this.xdata = false;
        this.options = {};
      }
      function GX() {
        this.initialized = false;
        this.xptr = void 0;
        this.yptr = void 0;
        this.retx = 0;
        this.rety = 0;
        this.xmrk = 0;
        this.ymrk = 0;
        this.aretx = 0;
        this.arety = 0;
        this.xstart = 0;
        this.xdelta = 0;
        this.panxmin = 0;
        this.panxmax = 0;
        this.panymin = 0;
        this.panymax = 0;
        this.xmin = 0;
        this.xmax = 0;
        this.xmult = void 0;
        this.ymin = 0;
        this.ymax = 0;
        this.ymult = void 0;
        this.zmin = void 0;
        this.zmax = void 0;
        this.zoff = 0;
        this.dbmin = 0;
        this.pxscl = 0;
        this.pyscl = 0;
        this.pmt = 0;
        this.note = "";
        this.format = "";
        this.pl = 0;
        this.pr = 0;
        this.pt = 0;
        this.pb = 0;
        this.px1 = 0;
        this.px2 = 0;
        this.py1 = 0;
        this.py2 = 0;
        this.pyl = 0;
        this.pthk = 0;
        this.modlayer = 0;
        this.modsource = 0;
        this.modified = false;
        this.modmode = 0;
        this.xdiv = 0;
        this.ydiv = 0;
        this.all = false;
        this.expand = false;
        this.cross = false;
        this.grid = true;
        this.gridBackground = void 0;
        this.index = false;
        this.pan = true;
        this.specs = true;
        this.legend = true;
        this.xdata = false;
        this.show_x_axis = true;
        this.show_y_axis = true;
        this.show_readout = true;
        this.hide_note = false;
        this.autohide_readout = false;
        this.autohide_panbars = false;
        this.panning = void 0;
        this.panmode = 0;
        this.hold = false;
        this.sections = 0;
        this.iysec = 0;
        this.nsec = 0;
        this.isec = 0;
        this.xlab = void 0;
        this.xlabel = void 0;
        this.ylab = void 0;
        this.ylabel = void 0;
        this.xcompression = 0;
        this.default_rubberbox_action = "zoom";
        this.default_rubberbox_mode = "box";
        this.wheelscroll_mode_natural = true;
        this.scroll_time_interval = 10;
        this.repeatPanning = void 0;
        this.stillPanning = void 0;
        this.autol = -1;
        this.lineSmoothing = false;
        this.rasterSmoothing = false;
        this.wheelZoom = false;
        this.wheelZoomPercent = 0.2;
        this.inContinuousZoom = false;
        this.lyr = [];
        this.HCB = [];
        this.HCB_UUID = {};
        this.plugins = [];
        this.plotData = document.createElement("canvas");
        this.plotData.valid = false;
        this.lg_colorbar = false;
        this.cbb_top_x1 = 0;
        this.cbb_top_y1 = 0;
        this.cbb_bot_x1 = 0;
        this.cbb_bot_y1 = 0;
        this.cbb_width = 0;
        this.cbb_height = 0;
        this.p_cuts = false;
        this.x_box_x = 0;
        this.x_box_y = 0;
        this.x_box_h = 0;
        this.x_box_w = 0;
        this.y_box_x = 0;
        this.y_box_y = 0;
        this.y_box_h = 0;
        this.y_box_w = 0;
        this.p_cuts_xpos = void 0;
        this.p_cuts_ypos = void 0;
        this.x_cut_data = [];
        this.y_cut_data = [];
        this.xcut = void 0;
        this.xcut_layer = void 0;
        this.x_cut_press_on = false;
        this.xcut_now = false;
        this.ycut = void 0;
        this.ycut_layer = void 0;
        this.y_cut_press_on = false;
        this.ycut_now = false;
        this.ylabel_stash = void 0;
        this.cut_stash = void 0;
        this.element1 = void 0;
        this.element2 = void 0;
        this.xyKeys = "automatic";
        this.x_pop_now = false;
        this.y_pop_now = false;
        this.old_drawmode = void 0;
        this.old_autol = void 0;
        this.refresh_after_ctr = 0;
      }
      function setup_cmap(plot, cmap) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Array.isArray(cmap)) {
          var custom_cmap = {
            name: "Custom",
            colors: cmap
          };
          if (m.Mc.colormap[m.Mc.colormap.length - 1].name === "Custom") {
            m.Mc.colormap[m.Mc.colormap.length - 1].colors = cmap;
          } else {
            m.Mc.colormap.push(custom_cmap);
          }
          Gx.cmap = m.Mc.colormap.length - 1;
        } else if (typeof cmap === "string") {
          Gx.cmap = -1;
          for (var xc = 0; xc < m.Mc.colormap.length; xc++) {
            if (m.Mc.colormap[xc].name === cmap) {
              Gx.cmap = xc;
              break;
            }
          }
        } else {
          Gx.cmap = cmap;
        }
        if (Gx.ncolors < 0) {
          Gx.ncolors = -1 * Gx.ncolors;
          Gx.cmap = Math.max(1, Gx.cmap);
        }
        if (Gx.cmap < 0 || Gx.cmap > m.Mc.colormap.length) {
          if (Gx.cmode === 2) {
            Gx.cmap = 2;
          } else {
            Gx.cmap = 1;
          }
        }
        mx.colormap(Mx, m.Mc.colormap[Gx.cmap].colors, Gx.ncolors);
      }
      function sigplot_show_x(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var ls = Gx.aretx.toString();
        if (Gx.iabsc === 1) {
          mx.message(Mx, "INDEX = " + ls);
        } else if (Gx.iabsc === 2) {
          mx.message(Mx, "1/X = " + ls);
        } else {
          mx.message(Mx, "X = " + ls);
        }
      }
      function sigplot_show_timecode(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Gx.lyr.length > 0) {
          var hcb = Gx.lyr[0].hcb;
          if (hcb) {
            if (hcb["class"] === 1 && (hcb.xunits === 1 || hcb.xunits === 4)) {
              mx.message(Mx, "Time = " + m.sec2tod(hcb.timecode + Gx.retx), true);
            } else if (hcb["class"] === 2 && (hcb.yunits === 1 || hcb.yunits === 4)) {
              mx.message(Mx, "Time = " + m.sec2tod(hcb.timecode + Gx.rety), true);
            } else {
              mx.message(Mx, "Time = UNK");
            }
          }
        }
      }
      function sigplot_show_y(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var ls = Gx.arety.toString();
        if (Gx.iabsc === 2) {
          mx.message(Mx, "1/Y = " + ls);
        } else {
          mx.message(Mx, "Y = " + ls);
        }
      }
      function sigplot_show_z(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Gx.zmin !== void 0 && Gx.zmax !== void 0) {
          var msg;
          if (Gx.lyr.length === 1) {
            var z = Gx.lyr[0].get_z(Gx.retx, Gx.rety);
            if (z !== void 0) {
              msg = "Z = " + z.toString();
            }
          } else {
            msg = null;
          }
          if (msg) {
            mx.message(Mx, msg);
          }
        }
      }
      function sigplot_scrollScaleMenu(plot, command) {
        var Mx = plot._Mx;
        mx.removeEventListener(Mx, "mousedown", plot.onmousedown, false);
        mx.menu(Mx, {
          title: "SCROLLBAR",
          refresh: function() {
            plot.refresh();
          },
          finalize: function() {
            mx.addEventListener(
              Mx,
              "mousedown",
              plot.onmousedown,
              false
            );
            plot.refresh();
          },
          items: [{
            text: "Expand Range",
            handler: function() {
              middleClickScrollMenuAction(
                plot,
                mx.SB_EXPAND,
                command
              );
            }
          }, {
            text: "Shrink Range",
            handler: function() {
              middleClickScrollMenuAction(
                plot,
                mx.SB_SHRINK,
                command
              );
            }
          }, {
            text: "Expand Full",
            handler: function() {
              middleClickScrollMenuAction(
                plot,
                mx.SB_FULL,
                command
              );
            }
          }]
        });
      }
      function sigplot_mainmenu(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        mx.removeEventListener(Mx, "mousedown", plot.onmousedown, false);
        var CONTROLS_MENU = {
          text: "Cntrls...",
          menu: {
            title: "CONTROLS OPTIONS",
            items: [{
              text: "Continuous (Disabled)",
              checked: Gx.cntrls === -2,
              handler: function() {
                plot.change_settings({
                  xcnt: -2
                });
              }
            }, {
              text: "LM Click (Disabled)",
              checked: Gx.cntrls === -1,
              handler: function() {
                plot.change_settings({
                  xcnt: -1
                });
              }
            }, {
              text: "Off",
              checked: Gx.cntrls === 0,
              handler: function() {
                plot.change_settings({
                  xcnt: 0
                });
              }
            }, {
              text: "LM Click",
              checked: Gx.cntrls === 1,
              handler: function() {
                plot.change_settings({
                  xcnt: 1
                });
              }
            }, {
              text: "Continuous",
              checked: Gx.cntrls === 2,
              handler: function() {
                plot.change_settings({
                  xcnt: 2
                });
              }
            }]
          }
        };
        var CXMODE_MENU = {
          text: "CX Mode...",
          menu: {
            title: "COMPLEX MODE",
            items: [{
              text: "Magnitude",
              checked: Gx.cmode === 1,
              handler: function() {
                plot.change_settings({
                  cmode: 1
                });
              }
            }, {
              text: "Phase",
              checked: Gx.cmode === 2,
              handler: function() {
                plot.change_settings({
                  cmode: 2
                });
              }
            }, {
              text: "Real",
              checked: Gx.cmode === 3,
              handler: function() {
                plot.change_settings({
                  cmode: 3
                });
              }
            }, {
              text: "Imaginary",
              checked: Gx.cmode === 4,
              handler: function() {
                plot.change_settings({
                  cmode: 4
                });
              }
            }, {
              text: "IR: Imag/Real",
              checked: Gx.cmode === 5,
              handler: function() {
                plot.change_settings({
                  cmode: 5
                });
              }
            }, {
              text: "10*Log10",
              checked: Gx.cmode === 6,
              handler: function() {
                plot.change_settings({
                  cmode: 6
                });
              }
            }, {
              text: "20*Log10",
              checked: Gx.cmode === 7,
              handler: function() {
                plot.change_settings({
                  cmode: 7
                });
              }
            }]
          }
        };
        var SCALING_MENU = {
          text: "Scaling...",
          menu: {
            title: "SCALING",
            items: [{
              text: "Y Axis",
              style: "separator"
            }, {
              text: "Parameters...",
              checked: Gx.autoy === 0,
              handler: function() {
                Gx.autoy = 0;
                var nextPrompt = function() {
                  setupPrompt(
                    plot,
                    "Y Axis Max:",
                    mx.floatValidator,
                    function(finalValue) {
                      if (parseFloat(finalValue) !== Mx.stk[Mx.level].ymax) {
                        if (finalValue === "") {
                          finalValue = 0;
                        }
                        updateViewbox(
                          plot,
                          Mx.stk[Mx.level].ymin,
                          parseFloat(finalValue),
                          "Y"
                        );
                      } else {
                        plot.refresh();
                      }
                    },
                    Mx.stk[Mx.level].ymax,
                    void 0,
                    void 0,
                    void 0
                  );
                };
                setupPrompt(
                  plot,
                  "Y Axis Min:",
                  mx.floatValidator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Mx.stk[Mx.level].ymin) {
                      if (finalValue === "") {
                        finalValue = 0;
                      }
                      updateViewbox(
                        plot,
                        parseFloat(finalValue),
                        Mx.stk[Mx.level].ymax,
                        "Y"
                      );
                    } else {
                      plot.refresh();
                    }
                  },
                  Mx.stk[Mx.level].ymin,
                  void 0,
                  void 0,
                  nextPrompt
                );
              }
            }, {
              text: "Min Auto",
              checked: Gx.autoy === 1,
              handler: function() {
                Gx.autoy = 1;
              }
            }, {
              text: "Max Auto",
              checked: Gx.autoy === 2,
              handler: function() {
                Gx.autoy = 2;
              }
            }, {
              text: "Full Auto",
              checked: Gx.autoy === 3,
              handler: function() {
                Gx.autoy = 3;
              }
            }, {
              text: "X Axis",
              style: "separator"
            }, {
              text: "Parameters...",
              checked: Gx.autox === 0,
              handler: function() {
                Gx.autox = 0;
                var nextPrompt = function() {
                  setupPrompt(
                    plot,
                    "X Axis Max:",
                    mx.floatValidator,
                    function(finalValue) {
                      if (parseFloat(finalValue) !== Mx.stk[Mx.level].xmax) {
                        if (finalValue === "") {
                          finalValue = 0;
                        }
                        updateViewbox(
                          plot,
                          Mx.stk[Mx.level].xmin,
                          parseFloat(finalValue),
                          "X"
                        );
                      } else {
                        plot.refresh();
                      }
                    },
                    Mx.stk[Mx.level].xmax,
                    void 0,
                    void 0,
                    void 0
                  );
                };
                setupPrompt(
                  plot,
                  "X Axis Min:",
                  mx.floatValidator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Mx.stk[Mx.level].xmin) {
                      if (finalValue === "") {
                        finalValue = 0;
                      }
                      updateViewbox(
                        plot,
                        parseFloat(finalValue),
                        Mx.stk[Mx.level].xmax,
                        "X"
                      );
                    } else {
                      plot.refresh();
                    }
                  },
                  Mx.stk[Mx.level].xmin,
                  void 0,
                  void 0,
                  nextPrompt
                );
              }
            }, {
              text: "Min Auto",
              checked: Gx.autox === 1,
              handler: function() {
                Gx.autox = 1;
              }
            }, {
              text: "Max Auto",
              checked: Gx.autox === 2,
              handler: function() {
                Gx.autox = 2;
              }
            }, {
              text: "Full Auto",
              checked: Gx.autox === 3,
              handler: function() {
                Gx.autox = 3;
              }
            }, {
              text: "Z Axis",
              style: "separator"
            }, {
              text: "Parameters...",
              checked: Gx.autoz === 0,
              handler: function() {
                Gx.autoz = 0;
                var nextPrompt = function() {
                  setupPrompt(
                    plot,
                    "Z Axis Max:",
                    mx.floatValidator,
                    function(finalValue) {
                      var floatFinalValue = parseFloat(finalValue);
                      if (floatFinalValue !== Gx.zmax) {
                        if (finalValue === "") {
                          floatFinalValue = 0;
                        }
                        plot.change_settings({
                          zmax: floatFinalValue
                        });
                      }
                    },
                    Gx.zmax,
                    void 0,
                    void 0,
                    void 0
                  );
                };
                setupPrompt(
                  plot,
                  "Z Axis Min:",
                  mx.floatValidator,
                  function(finalValue) {
                    var floatFinalValue = parseFloat(finalValue);
                    if (floatFinalValue !== Gx.zmin) {
                      if (finalValue === "") {
                        floatFinalValue = 0;
                      }
                      plot.change_settings({
                        zmin: floatFinalValue
                      });
                    }
                  },
                  Gx.zmin,
                  void 0,
                  void 0,
                  nextPrompt
                );
              }
            }, {
              text: "Min Auto",
              checked: Gx.autoz === 1,
              handler: function() {
                plot.change_settings({
                  autoz: 1
                });
              }
            }, {
              text: "Max Auto",
              checked: Gx.autoz === 2,
              handler: function() {
                plot.change_settings({
                  autoz: 2
                });
              }
            }, {
              text: "Full Auto",
              checked: Gx.autoz === 3,
              handler: function() {
                plot.change_settings({
                  autoz: 3
                });
              }
            }]
          }
        };
        var GRID_MENU = {
          text: "Grid",
          handler: function() {
            plot.change_settings({
              grid: !Gx.grid
            });
          }
        };
        var SETTINGS_MENU = {
          text: "Settings...",
          menu: {
            title: "SETTINGS",
            items: [{
              text: "ALL Mode",
              checked: Gx.all,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  all: !Gx.all
                });
              }
            }, {
              text: "Controls...",
              menu: {
                title: "CONTROLS OPTIONS",
                items: [{
                  text: "Continuous (Disabled)",
                  checked: Gx.cntrls === -2,
                  handler: function() {
                    plot.change_settings({
                      xcnt: -2
                    });
                  }
                }, {
                  text: "LM Click (Disabled)",
                  checked: Gx.cntrls === -1,
                  handler: function() {
                    plot.change_settings({
                      xcnt: -1
                    });
                  }
                }, {
                  text: "Off",
                  checked: Gx.cntrls === 0,
                  handler: function() {
                    plot.change_settings({
                      xcnt: 0
                    });
                  }
                }, {
                  text: "LM Click",
                  checked: Gx.cntrls === 1,
                  handler: function() {
                    plot.change_settings({
                      xcnt: 1
                    });
                  }
                }, {
                  text: "Continuous",
                  checked: Gx.cntrls === 2,
                  handler: function() {
                    plot.change_settings({
                      xcnt: 2
                    });
                  }
                }]
              }
            }, {
              text: "Mouse...",
              menu: {
                title: "MOUSE OPTIONS",
                items: [{
                  text: "LM Drag (Zoom)",
                  checked: Gx.default_rubberbox_action === "zoom",
                  handler: function() {
                    Gx.default_rubberbox_action = "zoom";
                  }
                }, {
                  text: "LM Drag (Select)",
                  checked: Gx.default_rubberbox_action === "select",
                  handler: function() {
                    Gx.default_rubberbox_action = "select";
                  }
                }, {
                  text: "LM Drag (Disabled)",
                  checked: Gx.default_rubberbox_action === null,
                  handler: function() {
                    Gx.default_rubberbox_action = null;
                  }
                }, {
                  text: "RM Drag (Zoom)",
                  checked: Gx.default_rightclick_rubberbox_action === "zoom",
                  handler: function() {
                    Gx.default_rightclick_rubberbox_action = "zoom";
                  }
                }, {
                  text: "RM Drag (Select)",
                  checked: Gx.default_rightclick_rubberbox_action === "select",
                  handler: function() {
                    Gx.default_rightclick_rubberbox_action = "select";
                  }
                }, {
                  text: "RM Drag (Disabled)",
                  checked: Gx.default_rightclick_rubberbox_action === null,
                  handler: function() {
                    Gx.default_rightclick_rubberbox_action = null;
                  }
                }, {
                  text: "Mode...",
                  menu: {
                    title: "MOUSE Mode",
                    items: [{
                      text: "Box",
                      checked: Gx.default_rubberbox_mode === "box",
                      handler: function() {
                        Gx.default_rubberbox_mode = "box";
                      }
                    }, {
                      text: "Horizontal",
                      checked: Gx.default_rubberbox_mode === "horizontal",
                      handler: function() {
                        Gx.default_rubberbox_mode = "horizontal";
                      }
                    }, {
                      text: "Vertical",
                      checked: Gx.default_rubberbox_mode === "vertical",
                      handler: function() {
                        Gx.default_rubberbox_mode = "vertical";
                      }
                    }]
                  }
                }, {
                  text: "CROSShairs...",
                  menu: {
                    title: "Crosshairs Mode",
                    items: [{
                      text: "Off",
                      checked: !Gx.cross,
                      handler: function() {
                        Gx.cross = false;
                      }
                    }, {
                      text: "On",
                      checked: Gx.cross === true,
                      handler: function() {
                        Gx.cross = true;
                      }
                    }, {
                      text: "Horizontal",
                      checked: Gx.cross === "horizontal",
                      handler: function() {
                        Gx.cross = "horizontal";
                      }
                    }, {
                      text: "Vertical",
                      checked: Gx.cross === "vertical",
                      handler: function() {
                        Gx.cross = "vertical";
                      }
                    }]
                  }
                }, {
                  text: "Mousewheel Natural Mode",
                  checked: Gx.wheelscroll_mode_natural,
                  style: "checkbox",
                  handler: function() {
                    plot.change_settings({
                      wheelscroll_mode_natural: !Gx.wheelscroll_mode_natural
                    });
                  }
                }]
              }
            }, {
              text: "CROSShairs",
              checked: Gx.cross,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  cross: !Gx.cross
                });
              }
            }, {
              text: "GRID",
              checked: Gx.grid,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  grid: !Gx.grid
                });
              }
            }, {
              text: "INDEX Mode",
              checked: Gx.index,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  index: !Gx.index
                });
              }
            }, {
              text: "LEGEND",
              checked: Gx.legend,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  legend: !Gx.legend
                });
              }
            }, {
              text: "PAN Scrollbars",
              checked: Gx.pan,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  pan: !Gx.pan
                });
              }
            }, {
              text: "PHase UNITS...",
              menu: {
                title: "PHASE UNITS",
                items: [{
                  text: "Radians",
                  checked: Gx.plab === 23,
                  handler: function() {
                    plot.change_settings({
                      phunits: "R"
                    });
                  }
                }, {
                  text: "Degrees",
                  checked: Gx.plab === 24,
                  handler: function() {
                    plot.change_settings({
                      phunits: "D"
                    });
                  }
                }, {
                  text: "Cycles",
                  checked: Gx.plab === 25,
                  handler: function() {
                    plot.change_settings({
                      phunits: "C"
                    });
                  }
                }]
              }
            }, {
              text: "SPECS",
              checked: Gx.specs,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  specs: !Gx.specs
                });
              }
            }, {
              text: "P-Cuts",
              checked: Gx.p_cuts,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  p_cuts: !Gx.p_cuts
                });
              }
            }, {
              text: "Large Colorbar",
              checked: Gx.lg_colorbar,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  lg_colorbar: !Gx.lg_colorbar
                });
              }
            }, {
              text: "XDIVisions...",
              handler: function() {
                var validator = function(value) {
                  var isValid = mx.intValidator(value);
                  var maxXDIV = m.trunc(Mx.width / 2);
                  if (isValid.valid && value > maxXDIV) {
                    return {
                      valid: false,
                      reason: "Exceeds maximum number of divisions (" + maxXDIV + ")."
                    };
                  } else {
                    return isValid;
                  }
                };
                setupPrompt(
                  plot,
                  "X Divisions:",
                  validator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Gx.xdiv) {
                      if (finalValue === "") {
                        finalValue = 1;
                      }
                      Gx.xdiv = parseFloat(finalValue);
                    }
                    plot.refresh();
                  },
                  Gx.xdiv,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "XLABel...",
              handler: function() {
                var validator = function(value) {
                  console.log("The value is " + value);
                  var isValid = mx.intValidator(value);
                  return isValid;
                };
                setupPrompt(
                  plot,
                  "X Units:",
                  validator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Gx.xlab) {
                      if (finalValue < 0) {
                        finalValue = 0;
                      }
                      Gx.xlab = parseFloat(finalValue);
                    }
                    plot.refresh();
                  },
                  Gx.xlab,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "YDIVisions...",
              handler: function() {
                var validator = function(value) {
                  var isValid = mx.intValidator(value);
                  var maxYDIV = m.trunc(Mx.height / 2);
                  if (isValid.valid && value > maxYDIV) {
                    return {
                      valid: false,
                      reason: "Exceeds maximum number of divisions (" + maxYDIV + ")."
                    };
                  } else {
                    return isValid;
                  }
                };
                setupPrompt(
                  plot,
                  "Y Divisions:",
                  validator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Gx.ydiv) {
                      if (finalValue === "") {
                        finalValue = 1;
                      }
                      Gx.ydiv = parseFloat(finalValue);
                    }
                    plot.refresh();
                  },
                  Gx.ydiv,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "YINVersion",
              checked: Mx.origin === 4,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  yinv: Mx.origin !== 4
                });
              }
            }, {
              text: "YLABel...",
              handler: function() {
                var validator = function(value) {
                  var isValid = mx.intValidator(value);
                  return isValid;
                };
                setupPrompt(
                  plot,
                  "Y Units:",
                  validator,
                  function(finalValue) {
                    if (parseFloat(finalValue) !== Gx.ylab) {
                      if (finalValue < 0) {
                        finalValue = 0;
                      }
                      Gx.ylab = parseFloat(finalValue);
                    }
                    plot.refresh();
                  },
                  Gx.ylab,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "X-axis",
              checked: Gx.show_x_axis,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  show_x_axis: !Gx.show_x_axis
                });
              }
            }, {
              text: "Y-axis",
              checked: Gx.show_y_axis,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  show_y_axis: !Gx.show_y_axis
                });
              }
            }, {
              text: "Readout",
              checked: Gx.show_readout,
              style: "checkbox",
              handler: function() {
                plot.change_settings({
                  show_readout: !Gx.show_readout
                });
              }
            }, {
              text: "Invert Colors",
              checked: Mx.xi,
              style: "checkbox",
              handler: function() {
                mx.invertbgfg(Mx);
              }
            }]
          }
        };
        var COLORMAP_MENU = {
          text: "Colormap...",
          menu: {
            title: "COLORMAP",
            items: []
          }
        };
        var colormap_handler = function(item) {
          plot.change_settings({
            cmap: this.cmap
          });
        };
        for (var xc = 0; xc < m.Mc.colormap.length; xc++) {
          var menuitem = {
            text: m.Mc.colormap[xc].name,
            cmap: xc,
            checked: Gx.cmap === xc,
            handler: colormap_handler
          };
          COLORMAP_MENU.menu.items.push(menuitem);
        }
        var traceoptionsmenu = function(index) {
          return {
            title: "TRACE OPTIONS",
            items: [{
              text: "Dashed...",
              handler: function() {
                var thk = 1;
                if (index !== void 0) {
                  thk = Math.abs(plot._Gx.lyr[index].thick);
                } else {
                  if (Gx.lyr.length === 0) {
                    return;
                  }
                  thk = Math.abs(plot._Gx.lyr[0].thick);
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    if (thk !== Math.abs(plot._Gx.lyr[i].thick)) {
                      thk = 1;
                      break;
                    }
                  }
                }
                setupPrompt(
                  plot,
                  "Line thickness:",
                  mx.intValidator,
                  function(finalValue) {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 3;
                      plot._Gx.lyr[index].thick = -1 * finalValue;
                      plot._Gx.lyr[index].symbol = 0;
                    } else {
                      for (var ii = 0; ii < Gx.lyr.length; ii++) {
                        plot._Gx.lyr[ii].line = 3;
                        plot._Gx.lyr[ii].thick = -1 * finalValue;
                        plot._Gx.lyr[ii].symbol = 0;
                      }
                    }
                  },
                  thk
                );
              }
            }, {
              text: "Colors...",
              menu: {
                title: "COLORS",
                items: [{
                  text: "Retain Current"
                }, {
                  text: "Red",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "red" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "red";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "red";
                      }
                    }
                  }
                }, {
                  text: "Pink",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "pink" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "pink";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "pink";
                      }
                    }
                  }
                }, {
                  text: "Hot Pink",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "#ff009e" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "#ff009e";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "#ff009e";
                      }
                    }
                  }
                }, {
                  text: "Orange",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "orange" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "orange";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "orange";
                      }
                    }
                  }
                }, {
                  text: "Yellow",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "yellow" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "yellow";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "yellow";
                      }
                    }
                  }
                }, {
                  text: "Lime Green",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "#80f741" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "#80f741";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "#80f741";
                      }
                    }
                  }
                }, {
                  text: "Green",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "green" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "green";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "green";
                      }
                    }
                  }
                }, {
                  text: "Blue",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "blue" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "blue";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "blue";
                      }
                    }
                  }
                }, {
                  text: "Purple",
                  checked: index !== void 0 ? plot._Gx.lyr[index].color === "purple" : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = "purple";
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].color = "purple";
                      }
                    }
                  }
                }, {
                  text: "Custom Hexcode",
                  handler: function() {
                    setupPrompt(
                      plot,
                      "Color code (requires #):",
                      mx.hexValidator,
                      function(finalValue) {
                        if (index !== void 0) {
                          plot._Gx.lyr[index].color = finalValue;
                        } else {
                          for (var ii = 0; ii < Gx.lyr.length; index++) {
                            plot._Gx.lyr[ii].color = finalValue;
                          }
                        }
                      },
                      void 0,
                      void 0,
                      void 0,
                      void 0
                    );
                  }
                }]
              }
            }, {
              text: "Dots...",
              handler: function() {
                var radius = 3;
                if (index !== void 0) {
                  radius = Math.abs(plot._Gx.lyr[index].radius);
                } else {
                  if (Gx.lyr.length === 0) {
                    return;
                  }
                  var i;
                  for (i = 0; i < Gx.lyr.length; i++) {
                    if (radius !== Math.abs(plot._Gx.lyr[i].radius)) {
                      radius = 3;
                      break;
                    }
                  }
                }
                setupPrompt(
                  plot,
                  "Radius/Shape:",
                  mx.intValidator,
                  function(finalValue) {
                    var sym;
                    var rad;
                    if (finalValue < 0) {
                      sym = 3;
                      rad = Math.abs(finalValue);
                    } else if (finalValue > 0) {
                      sym = 2;
                      rad = finalValue;
                    } else {
                      sym = 1;
                      rad = 0;
                    }
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 0;
                      plot._Gx.lyr[index].radius = rad;
                      plot._Gx.lyr[index].symbol = sym;
                    } else {
                      var i2;
                      for (i2 = 0; i2 < Gx.lyr.length; i2++) {
                        plot._Gx.lyr[i2].line = 0;
                        plot._Gx.lyr[i2].radius = rad;
                        plot._Gx.lyr[i2].symbol = sym;
                      }
                    }
                  },
                  radius
                );
              }
            }, {
              text: "Radius...",
              handler: function() {
                var radius = 3;
                if (index !== void 0) {
                  radius = Math.abs(plot._Gx.lyr[index].radius);
                } else {
                  if (Gx.lyr.length === 0) {
                    return;
                  }
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    if (radius !== Math.abs(plot._Gx.lyr[i].radius)) {
                      radius = 3;
                      break;
                    }
                  }
                }
                setupPrompt(
                  plot,
                  "Radius:",
                  mx.intValidator,
                  function(finalValue) {
                    var sym;
                    var rad;
                    if (finalValue < 0) {
                      rad = Math.abs(finalValue);
                    } else if (finalValue > 0) {
                      rad = finalValue;
                    } else {
                      sym = 1;
                      rad = 0;
                    }
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 0;
                      plot._Gx.lyr[index].radius = rad;
                    } else {
                      for (var i2 = 0; i2 < Gx.lyr.length; i2++) {
                        plot._Gx.lyr[i2].line = 0;
                        plot._Gx.lyr[i2].radius = rad;
                      }
                    }
                  },
                  radius
                );
              }
            }, {
              text: "Solid...",
              handler: function() {
                var thk = 1;
                if (index !== void 0) {
                  thk = Math.abs(plot._Gx.lyr[index].thick);
                } else {
                  if (Gx.lyr.length === 0) {
                    return;
                  }
                  thk = Math.abs(plot._Gx.lyr[0].thick);
                  var i;
                  for (i = 0; i < Gx.lyr.length; i++) {
                    if (thk !== Math.abs(plot._Gx.lyr[i].thick)) {
                      thk = 1;
                      break;
                    }
                  }
                }
                setupPrompt(
                  plot,
                  "Line thickness:",
                  mx.intValidator,
                  function(finalValue) {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 3;
                      plot._Gx.lyr[index].thick = finalValue;
                      plot._Gx.lyr[index].symbol = 0;
                    } else {
                      var i2;
                      for (i2 = 0; i2 < Gx.lyr.length; i2++) {
                        plot._Gx.lyr[i2].line = 3;
                        plot._Gx.lyr[i2].thick = finalValue;
                        plot._Gx.lyr[i2].symbol = 0;
                      }
                    }
                  },
                  thk
                );
              }
            }, {
              text: "Toggle",
              style: index !== void 0 ? "checkbox" : void 0,
              checked: index !== void 0 ? plot._Gx.lyr[index].display : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].display = !plot._Gx.lyr[index].display;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].display = !plot._Gx.lyr[i].display;
                  }
                }
              }
            }, {
              text: "Symbols...",
              menu: {
                title: "SYMBOLS",
                items: [{
                  text: "Retain Current"
                }, {
                  text: "None",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 0 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 0;
                      plot._Gx.lyr[index].symbol = 0;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 0;
                        plot._Gx.lyr[i].symbol = 0;
                      }
                    }
                  }
                }, {
                  text: "Pixels",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 1 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 1;
                      plot._Gx.lyr[index].symbol = 1;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 1;
                        plot._Gx.lyr[i].symbol = 1;
                      }
                    }
                  }
                }, {
                  text: "Circles",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 2 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 4;
                      plot._Gx.lyr[index].symbol = 2;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 4;
                        plot._Gx.lyr[i].symbol = 2;
                      }
                    }
                  }
                }, {
                  text: "Squares",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 3 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 4;
                      plot._Gx.lyr[index].symbol = 3;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 4;
                        plot._Gx.lyr[i].symbol = 3;
                      }
                    }
                  }
                }, {
                  text: "Plusses",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 4 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 4;
                      plot._Gx.lyr[index].symbol = 4;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 4;
                        plot._Gx.lyr[i].symbol = 4;
                      }
                    }
                  }
                }, {
                  text: "X's",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 5 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 4;
                      plot._Gx.lyr[index].symbol = 5;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 4;
                        plot._Gx.lyr[i].symbol = 5;
                      }
                    }
                  }
                }, {
                  text: "Triangles",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 6 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 6;
                      plot._Gx.lyr[index].symbol = 6;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 6;
                        plot._Gx.lyr[i].symbol = 6;
                      }
                    }
                  }
                }, {
                  text: "Downward Triangles",
                  checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 7 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].radius = 6;
                      plot._Gx.lyr[index].symbol = 7;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].radius = 6;
                        plot._Gx.lyr[i].symbol = 7;
                      }
                    }
                  }
                }]
              }
            }, {
              text: "Line Type...",
              menu: {
                title: "LINE TYPE",
                items: [{
                  text: "Retain Current"
                }, {
                  text: "None",
                  checked: index !== void 0 ? plot._Gx.lyr[index].line === 0 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 0;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].line = 0;
                      }
                    }
                  }
                }, {
                  text: "Verticals",
                  checked: index !== void 0 ? plot._Gx.lyr[index].line === 1 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 1;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].line = 1;
                      }
                    }
                  }
                }, {
                  text: "Horizontals",
                  checked: index !== void 0 ? plot._Gx.lyr[index].line === 2 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 2;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].line = 2;
                      }
                    }
                  }
                }, {
                  text: "Connecting",
                  checked: index !== void 0 ? plot._Gx.lyr[index].line === 3 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].line = 3;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].line = 3;
                      }
                    }
                  }
                }]
              }
            }, {
              text: "Thickness...",
              handler: function() {
                var thickness = 1;
                if (index !== void 0) {
                  thickness = plot._Gx.lyr[index].thick;
                }
                setupPrompt(
                  plot,
                  "Thickness",
                  mx.intValidator,
                  function(finalValue) {
                    if (finalValue === "") {
                      finalValue = 1;
                    }
                    finalValue = Math.max(0, finalValue);
                    if (index !== void 0) {
                      plot._Gx.lyr[index].thick = finalValue;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].thick = finalValue;
                      }
                    }
                  },
                  thickness,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "Opacity...",
              handler: function() {
                var opacity = 1;
                if (index !== void 0) {
                  opacity = plot._Gx.lyr[index].opacity;
                }
                setupPrompt(
                  plot,
                  "Opacity:",
                  mx.floatValidator,
                  function(finalValue) {
                    if (finalValue === "") {
                      finalValue = 1;
                    }
                    finalValue = Math.max(0, finalValue);
                    finalValue = Math.min(1, finalValue);
                    if (index !== void 0) {
                      plot._Gx.lyr[index].opacity = finalValue;
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[i].opacity = finalValue;
                      }
                    }
                  },
                  opacity,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }, {
              text: "XCompression...",
              menu: {
                title: "XCOMPRESSION",
                items: [{
                  text: "Retain Current"
                }, {
                  text: "Smoothing",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 0 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 0
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 0
                        });
                      }
                    }
                  }
                }, {
                  text: "Average",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 1 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 1
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 1
                        });
                      }
                    }
                  }
                }, {
                  text: "Minimum",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 2 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 2
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 2
                        });
                      }
                    }
                  }
                }, {
                  text: "Maximum",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 3 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 3
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 3
                        });
                      }
                    }
                  }
                }, {
                  text: "First",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 4 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 4
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 4
                        });
                      }
                    }
                  }
                }, {
                  text: "Max (Abs)",
                  checked: index !== void 0 ? plot._Gx.lyr[index].xcompression === 5 : void 0,
                  handler: function() {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].change_settings({
                        xcmp: 5
                      });
                    } else {
                      for (var i = 0; i < Gx.lyr.length; i++) {
                        plot._Gx.lyr[index].change_settings({
                          xcmp: 5
                        });
                      }
                    }
                  }
                }]
              }
            }]
          };
        };
        var VIEW_MENU = {
          text: "View...",
          menu: {
            title: "VIEW",
            items: [{
              text: "Reset",
              handler: function() {
                plot.unzoom();
              }
            }, {
              text: "Y Axis",
              style: "separator"
            }, {
              text: "Expand Range",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_EXPAND,
                  "YPAN"
                );
              }
            }, {
              text: "Shrink Range",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_SHRINK,
                  "YPAN"
                );
              }
            }, {
              text: "Expand Full",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_FULL,
                  "YPAN"
                );
              }
            }, {
              text: "X Axis",
              style: "separator"
            }, {
              text: "Expand Range",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_EXPAND,
                  "XPAN"
                );
              }
            }, {
              text: "Shrink Range",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_SHRINK,
                  "XPAN"
                );
              }
            }, {
              text: "Expand Full",
              handler: function() {
                middleClickScrollMenuAction(
                  plot,
                  mx.SB_FULL,
                  "XPAN"
                );
              }
            }]
          }
        };
        var TRACES_MENU = {
          text: "Traces...",
          menu: function() {
            var Gx2 = plot._Gx;
            var tracemenu = {
              title: "TRACE",
              items: []
            };
            tracemenu.items.push({
              text: "All",
              menu: traceoptionsmenu()
            });
            for (var i = 0; i < Gx2.lyr.length; i++) {
              tracemenu.items.push({
                text: Gx2.lyr[i].name,
                menu: traceoptionsmenu(i)
              });
            }
            return tracemenu;
          }
        };
        var FILES_MENU = {
          text: "Files...",
          menu: {
            title: "FILES OPTIONS",
            items: [
              // Overlay File... is disabled
              // because it's actually very
              // difficult to bring up a
              // a file upload browse dialog
              /*
               * { text: "Overlay File...", handler: function() {
               * plot.change_settings( {phunits: 'R'} ); } },
               */
              {
                text: "Deoverlay File...",
                menu: function() {
                  var Gx2 = plot._Gx;
                  var deoverlaymenu = {
                    title: "DEOVERLAY",
                    items: []
                  };
                  deoverlaymenu.items.push({
                    text: "Deoverlay All",
                    handler: function() {
                      plot.deoverlay();
                    }
                  });
                  for (var i = 0; i < Gx2.lyr.length; i++) {
                    var handler = /* @__PURE__ */ function(index) {
                      return function() {
                        plot.deoverlay(index);
                      };
                    }(i);
                    deoverlaymenu.items.push({
                      text: Gx2.lyr[i].name,
                      handler
                    });
                  }
                  return deoverlaymenu;
                }
              }
            ]
          }
        };
        var PLUGINS_MENU = {
          text: "Plugins...",
          menu: {
            title: "PLUGINS",
            items: function() {
              var result2 = [];
              for (var i = 0; i < Gx.plugins.length; i++) {
                var plugin = Gx.plugins[i];
                if (plugin.impl.menu) {
                  if (typeof plugin.impl.menu === "function") {
                    result2.push(plugin.impl.menu());
                  } else {
                    result2.push(plugin.impl.menu);
                  }
                }
              }
              return result2;
            }()
          }
        };
        var SAVE_MENU = {
          text: "Save as...",
          menu: {
            title: "SAVE AS",
            items: [{
              text: "PNG",
              handler: function() {
                var img = plot._Mx.active_canvas.toDataURL("image/png");
                var link = document.createElement("a");
                link.href = img;
                link.download = "SigPlot." + (/* @__PURE__ */ new Date()).getTime() + ".png";
                link.display = "none";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }
            }, {
              text: "JPG",
              handler: function() {
                var img = plot._Mx.active_canvas.toDataURL("image/jpg");
                var link = document.createElement("a");
                link.href = img;
                link.download = "SigPlot." + (/* @__PURE__ */ new Date()).getTime() + ".jpg";
                link.display = "none";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }
            }, {
              text: "SVG",
              handler: function() {
                var img = plot._Mx.active_canvas.toDataURL("image/svg");
                var link = document.createElement("a");
                link.href = img;
                link.download = "SigPlot." + (/* @__PURE__ */ new Date()).getTime() + ".svg";
                link.display = "none";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }
            }]
          }
        };
        var REFRESH_ITEM = {
          text: "Refresh"
          // no handler, just let the finalizer deal with it
        };
        var KEYPRESSINFO_ITEM = {
          text: "Keypress Info",
          handler: function() {
            mx.message(Mx, KEYPRESS_HELP);
          }
        };
        var EXIT_ITEM = {
          text: "Exit",
          handler: function() {
            var evt = document.createEvent("Event");
            evt.initEvent("sigplotexit", true, true);
            mx.dispatchEvent(Mx, evt);
          }
        };
        var MAINMENU = {
          title: "SIG-PLOT",
          finalize: function() {
            if (!Mx.prompt) {
              mx.addEventListener(
                Mx,
                "mousedown",
                plot.onmousedown,
                false
              );
            }
            plot.refresh();
          },
          items: [
            REFRESH_ITEM,
            CONTROLS_MENU,
            CXMODE_MENU,
            SCALING_MENU,
            VIEW_MENU,
            GRID_MENU,
            SETTINGS_MENU,
            COLORMAP_MENU,
            TRACES_MENU,
            FILES_MENU,
            PLUGINS_MENU,
            KEYPRESSINFO_ITEM,
            SAVE_MENU,
            EXIT_ITEM
          ]
        };
        mx.menu(Mx, MAINMENU);
      }
      function sigplot_legend_menu(plot, index) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        mx.removeEventListener(Mx, "mousedown", plot.onmousedown, false);
        var DASHED = {
          text: "Dashed...",
          handler: function() {
            var thk = 1;
            if (index !== void 0) {
              thk = Math.abs(plot._Gx.lyr[index].thick);
            } else {
              if (Gx.lyr.length === 0) {
                return;
              }
              thk = Math.abs(plot._Gx.lyr[0].thick);
              for (var i = 0; i < Gx.lyr.length; i++) {
                if (thk !== Math.abs(plot._Gx.lyr[i].thick)) {
                  thk = 1;
                  break;
                }
              }
            }
            setupPrompt(
              plot,
              "Line thickness:",
              mx.intValidator,
              function(finalValue) {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 3;
                  plot._Gx.lyr[index].thick = -1 * finalValue;
                  plot._Gx.lyr[index].symbol = 0;
                } else {
                  for (var ii = 0; ii < Gx.lyr.length; ii++) {
                    plot._Gx.lyr[ii].line = 3;
                    plot._Gx.lyr[ii].thick = -1 * finalValue;
                    plot._Gx.lyr[ii].symbol = 0;
                  }
                }
              },
              thk
            );
          }
        };
        var COLORS = {
          text: "Colors...",
          menu: {
            title: "COLORS",
            items: [{
              text: "Retain Current"
            }, {
              text: "Red",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "red" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "red";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "red";
                  }
                }
              }
            }, {
              text: "Pink",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "pink" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "pink";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "pink";
                  }
                }
              }
            }, {
              text: "Hot Pink",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "#ff009e" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "#ff009e";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "#ff009e";
                  }
                }
              }
            }, {
              text: "Orange",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "orange" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "orange";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "orange";
                  }
                }
              }
            }, {
              text: "Yellow",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "yellow" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "yellow";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "yellow";
                  }
                }
              }
            }, {
              text: "Lime Green",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "#80f741" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "#80f741";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "#80f741";
                  }
                }
              }
            }, {
              text: "Green",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "green" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "green";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "green";
                  }
                }
              }
            }, {
              text: "Blue",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "blue" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "blue";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "blue";
                  }
                }
              }
            }, {
              text: "Purple",
              checked: index !== void 0 ? plot._Gx.lyr[index].color === "purple" : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].color = "purple";
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].color = "purple";
                  }
                }
              }
            }, {
              text: "Custom Hexcode",
              handler: function() {
                setupPrompt(
                  plot,
                  "Color code (requires #):",
                  mx.hexValidator,
                  function(finalValue) {
                    if (index !== void 0) {
                      plot._Gx.lyr[index].color = finalValue;
                    } else {
                      for (var ii = 0; ii < Gx.lyr.length; ii++) {
                        plot._Gx.lyr[ii].color = finalValue;
                      }
                    }
                  },
                  void 0,
                  void 0,
                  void 0,
                  void 0
                );
              }
            }]
          }
        };
        var SOLID = {
          text: "Solid...",
          handler: function() {
            var thk = 1;
            if (index !== void 0) {
              thk = Math.abs(plot._Gx.lyr[index].thick);
            } else {
              if (Gx.lyr.length === 0) {
                return;
              }
              thk = Math.abs(plot._Gx.lyr[0].thick);
              var i;
              for (i = 0; i < Gx.lyr.length; i++) {
                if (thk !== Math.abs(plot._Gx.lyr[i].thick)) {
                  thk = 1;
                  break;
                }
              }
            }
            setupPrompt(
              plot,
              "Line thickness:",
              mx.intValidator,
              function(finalValue) {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 3;
                  plot._Gx.lyr[index].thick = finalValue;
                  plot._Gx.lyr[index].symbol = 0;
                } else {
                  var i2;
                  for (i2 = 0; i2 < Gx.lyr.length; i2++) {
                    plot._Gx.lyr[i2].line = 3;
                    plot._Gx.lyr[i2].thick = finalValue;
                    plot._Gx.lyr[i2].symbol = 0;
                  }
                }
              },
              thk
            );
          }
        };
        var TOGGLE = {
          text: "Toggle",
          style: index !== void 0 ? "checkbox" : void 0,
          checked: index !== void 0 ? plot._Gx.lyr[index].display : void 0,
          handler: function() {
            if (index !== void 0) {
              plot._Gx.lyr[index].display = !plot._Gx.lyr[index].display;
            } else {
              for (var i = 0; i < Gx.lyr.length; i++) {
                plot._Gx.lyr[i].display = !plot._Gx.lyr[i].display;
              }
            }
          }
        };
        var SYMBOLS = {
          text: "Symbols...",
          menu: {
            title: "SYMBOLS",
            items: [{
              text: "Retain Current"
            }, {
              text: "None",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 0 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 0;
                  plot._Gx.lyr[index].symbol = 0;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 0;
                    plot._Gx.lyr[i].symbol = 0;
                  }
                }
              }
            }, {
              text: "Pixels",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 1 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 1;
                  plot._Gx.lyr[index].symbol = 1;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 1;
                    plot._Gx.lyr[i].symbol = 1;
                  }
                }
              }
            }, {
              text: "Circles",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 2 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 4;
                  plot._Gx.lyr[index].symbol = 2;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 4;
                    plot._Gx.lyr[i].symbol = 2;
                  }
                }
              }
            }, {
              text: "Squares",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 3 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 4;
                  plot._Gx.lyr[index].symbol = 3;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 4;
                    plot._Gx.lyr[i].symbol = 3;
                  }
                }
              }
            }, {
              text: "Plusses",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 4 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 4;
                  plot._Gx.lyr[index].symbol = 4;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 4;
                    plot._Gx.lyr[i].symbol = 4;
                  }
                }
              }
            }, {
              text: "X's",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 5 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 4;
                  plot._Gx.lyr[index].symbol = 5;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 4;
                    plot._Gx.lyr[i].symbol = 5;
                  }
                }
              }
            }, {
              text: "Triangles",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 6 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 6;
                  plot._Gx.lyr[index].symbol = 6;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 6;
                    plot._Gx.lyr[i].symbol = 6;
                  }
                }
              }
            }, {
              text: "Downward Triangles",
              checked: index !== void 0 ? plot._Gx.lyr[index].symbol === 7 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].radius = 6;
                  plot._Gx.lyr[index].symbol = 7;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].radius = 6;
                    plot._Gx.lyr[i].symbol = 7;
                  }
                }
              }
            }]
          }
        };
        var LINE_TYPE = {
          text: "Line Type...",
          menu: {
            title: "LINE TYPE",
            items: [{
              text: "Retain Current"
            }, {
              text: "None",
              checked: index !== void 0 ? plot._Gx.lyr[index].line === 0 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 0;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].line = 0;
                  }
                }
              }
            }, {
              text: "Verticals",
              checked: index !== void 0 ? plot._Gx.lyr[index].line === 1 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 1;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].line = 1;
                  }
                }
              }
            }, {
              text: "Horizontals",
              checked: index !== void 0 ? plot._Gx.lyr[index].line === 2 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 2;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].line = 2;
                  }
                }
              }
            }, {
              text: "Connecting",
              checked: index !== void 0 ? plot._Gx.lyr[index].line === 3 : void 0,
              handler: function() {
                if (index !== void 0) {
                  plot._Gx.lyr[index].line = 3;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].line = 3;
                  }
                }
              }
            }]
          }
        };
        var THICKNESS = {
          text: "Thickness...",
          handler: function() {
            var thickness = 1;
            if (index !== void 0) {
              thickness = plot._Gx.lyr[index].thick;
            }
            setupPrompt(
              plot,
              "Thickness",
              mx.intValidator,
              function(finalValue) {
                if (finalValue === "") {
                  finalValue = 1;
                }
                finalValue = Math.max(0, finalValue);
                if (index !== void 0) {
                  plot._Gx.lyr[index].thick = finalValue;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].thick = finalValue;
                  }
                }
              },
              thickness,
              void 0,
              void 0,
              void 0
            );
          }
        };
        var OPACITY = {
          text: "Opacity...",
          handler: function() {
            var opacity = 1;
            if (index !== void 0) {
              opacity = plot._Gx.lyr[index].opacity;
            }
            setupPrompt(
              plot,
              "Opacity:",
              mx.floatValidator,
              function(finalValue) {
                if (finalValue === "") {
                  finalValue = 1;
                }
                finalValue = Math.max(0, finalValue);
                finalValue = Math.min(1, finalValue);
                if (index !== void 0) {
                  plot._Gx.lyr[index].opacity = finalValue;
                } else {
                  for (var i = 0; i < Gx.lyr.length; i++) {
                    plot._Gx.lyr[i].opacity = finalValue;
                  }
                }
              },
              opacity,
              void 0,
              void 0,
              void 0
            );
          }
        };
        var LEGEND_TRACE = {
          title: Gx.lyr[index].name,
          finalize: function() {
            if (!Mx.prompt) {
              mx.addEventListener(
                Mx,
                "mousedown",
                plot.onmousedown,
                false
              );
            }
            plot.refresh();
          },
          items: [DASHED, COLORS, SOLID, TOGGLE, SYMBOLS, LINE_TYPE, THICKNESS, OPACITY]
        };
        mx.menu(Mx, LEGEND_TRACE);
      }
      function rubberbox_cb(plot, triggerEvent) {
        return function(event2, xo, yo, xl, yl, action, mode) {
          var Gx = plot._Gx;
          var Mx = plot._Mx;
          var x = Math.min(xo, xl);
          var y = Math.min(yo, yl);
          var w = Math.abs(xl - xo);
          var h = Math.abs(yl - yo);
          var takeAction = false;
          if (event2.which === triggerEvent) {
            if (mode === "horizontal") {
              takeAction = w > 2;
            } else if (mode === "vertical") {
              takeAction = h > 2;
            } else {
              takeAction = w > 2 && h > 2;
            }
          }
          if (!takeAction) {
            plot.mouseup(event2);
          } else {
            if (action === void 0 || action === "zoom") {
              plot.pixel_zoom(xo, yo, xl, yl);
              plot.refresh();
            } else if (action === "select") {
              var evt = document.createEvent("Event");
              evt.initEvent("mtag", true, true);
              evt.originalEvent = event2;
              var re = pixel_to_real(plot, x, y);
              var rwh = pixel_to_real(plot, x + w, y + h);
              evt.x = re.x;
              evt.y = re.y;
              evt.xpos = x;
              evt.ypos = y;
              evt.w = Math.abs(rwh.x - re.x);
              evt.h = Math.abs(rwh.y - re.y);
              evt.wpxl = w;
              evt.hpxl = h;
              evt.shift = event2.shiftKey;
              if (mx.dispatchEvent(Mx, evt)) {
                var mclkevt = document.createEvent("Event");
                mclkevt.initEvent("mclick", true, true);
                mclkevt.originalEvent = event2;
                mclkevt.xpos = evt.xpos;
                mclkevt.ypos = evt.ypos;
                mclkevt.x = evt.x;
                mclkevt.y = evt.y;
                mclkevt.which = event2.which;
              }
            }
          }
        };
      }
      function plot_init(plot, o) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (!o.xlab) {
          o.xlab = 0;
        }
        if (!o.ylab) {
          o.ylab = 0;
        }
        if (o.useDomMenu) {
          Mx.useDomMenu = true;
        }
        o.xlab = m.unit_lookup(o.xlab);
        o.ylab = m.unit_lookup(o.ylab);
        Gx.xmin = o.xmin === void 0 ? 0 : o.xmin;
        Gx.xmax = o.xmax === void 0 ? 0 : o.xmax;
        var havexmin = o.xmin !== void 0;
        var havexmax = o.xmax !== void 0;
        var address;
        if (typeof o.cmode === "number") {
          switch (o.cmode) {
            case 1:
              address = "MA";
              break;
            case 2:
              address = "PH";
              break;
            case 3:
              address = "RE";
              break;
            case 4:
              address = "IM";
              break;
            case 5:
              address = "IR";
              break;
            case 6:
              address = "LO";
              break;
            case 7:
              address = "L2";
              break;
            default:
              throw new RangeError("Invalid cmode value");
          }
        } else {
          address = o.cmode === void 0 ? "" : o.cmode.toUpperCase();
        }
        var line = o.line === void 0 ? 3 : o.line;
        Gx.ylab = o.ylab;
        Gx.ylabel = o.ylabel;
        Gx.ymin = o.ymin === void 0 ? 0 : o.ymin;
        Gx.ymax = o.ymax === void 0 ? 0 : o.ymax;
        var haveymin = o.ymin !== void 0;
        var haveymax = o.ymax !== void 0;
        Gx.zmin = o.zmin;
        Gx.zmax = o.zmax;
        var havezmin = o.zmin !== void 0;
        var havezmax = o.zmax !== void 0;
        if (o.colors !== void 0) {
          mx.setbgfg(Mx, o.colors.bg, o.colors.fg, Mx.xi);
        }
        if (o.xi) {
          mx.invertbgfg(Mx);
        }
        Gx.forcelab = o.forcelab === void 0 ? true : o.forcelab;
        Gx.all = o.all === void 0 ? false : o.all;
        Gx.expand = o.expand === void 0 ? false : o.expand;
        Gx.xlab = o.xlab;
        Gx.xlabel = o.xlabel;
        Gx.segment = o.segment === void 0 ? false : o.segment;
        Gx.plab = 24;
        var phunits = o.phunits === void 0 ? "D" : o.phunits;
        if (phunits[0] === "R") {
          Gx.plab = 23;
        } else if (phunits[0] === "C") {
          Gx.plab = 25;
        }
        Gx.xdiv = o.xdiv === void 0 ? 5 : o.xdiv;
        Gx.ydiv = o.ydiv === void 0 ? 5 : o.ydiv;
        Gx.xcompression = o.xcmp || 0;
        Gx.rasterDownscale = o.downscale || 0;
        Gx.rasterSmoothing = o.smoothing || false;
        Mx.origin = 1;
        if (o.yinv) {
          Mx.origin = 4;
        }
        Gx.pmt = o.pmt === void 0 ? 1 : o.pmt;
        Gx.bufmax = o.bufmax === void 0 ? 32768 : o.bufmax;
        Gx.sections = o.nsec === void 0 ? 0 : o.nsec;
        Gx.anno_type = o.anno_type === void 0 ? 0 : o.anno_type;
        Gx.xfmt = o.xfmt === void 0 ? "" : o.xfmt;
        Gx.yfmt = o.yfmt === void 0 ? "" : o.yfmt;
        Gx.index = o.index === void 0 ? false : o.index;
        var imode = Gx.index || address.slice(0, 2) === "IN";
        if (imode) {
          if (havexmin && Gx.xmin === 1) {
            havexmin = false;
          }
          if (havexmax && Gx.xmin === 1) {
            havexmax = false;
          }
        }
        Gx.xdata = false;
        Gx.note = o.note || "";
        Gx.hold = 0;
        Gx.always_show_marker = o.always_show_marker || false;
        m.vstype("D");
        if (!o.inputs) {
          basefile(plot, false);
        } else {
        }
        var cmode = address;
        if (Gx.lyr.length > 0 && Gx.lyr[0].cx) {
          Gx.cmode = 1;
        } else {
          Gx.cmode = 3;
        }
        if (cmode === "MA" || cmode === "INMA" || cmode === "ABMA" || cmode === "__MA" || cmode === "MAGNITUDE") {
          Gx.cmode = 1;
        }
        if (cmode === "PH" || cmode === "INPH" || cmode === "ABPH" || cmode === "__PH" || cmode === "PHASE") {
          Gx.cmode = 2;
        }
        if (cmode === "RE" || cmode === "INRE" || cmode === "ABRE" || cmode === "__RE" || cmode === "REAL") {
          Gx.cmode = 3;
        }
        if (cmode === "IM" || cmode === "INIM" || cmode === "ABIM" || cmode === "__IM" || cmode === "IMAGINARY") {
          Gx.cmode = 4;
        }
        if (cmode === "LO" || cmode === "D1" || cmode === "INLO" || cmode === "IND1" || cmode === "ABIM" || cmode === "ABD1" || cmode === "__LO" || cmode === "__D1" || cmode === "10*LOG10") {
          Gx.cmode = 6;
        }
        if (cmode === "L2" || cmode === "D2" || cmode === "INL2" || cmode === "IND2" || cmode === "ABLO" || cmode === "ABD2" || cmode === "__L2" || cmode === "__D2" || cmode === "20*LOG10") {
          Gx.cmode = 7;
        }
        if (cmode === "RI" || cmode === "IR" || cmode === "INRI" || cmode === "INIR" || cmode === "ABRI" || cmode === "ABIR" || cmode === "__RI" || cmode === "__IR" || cmode === "IMAG/REAL" || cmode === "REAL/IMAG") {
          if (Gx.index) {
            m.log.error("Imag/Real mode not permitted in INDEX mode");
          } else {
            Gx.cmode = 5;
          }
        }
        Gx.basemode = Gx.cmode;
        plot.change_settings({
          cmode: Gx.cmode
        });
        Gx.dbmin = 1e-20;
        if (Gx.cmode >= 6) {
          var dbscale = 10;
          if (Gx.cmode === 7) {
            dbscale = 20;
          }
          if (cmode[0] === "L" || cmode[0] === "1" || cmode[0] === "2") {
            if (Gx.lyr.length > 0 && Gx.lyr[0].cx) {
              Gx.ymin = Math.max(Gx.ymin, 1e-10);
              Gx.ymax = Math.max(Gx.ymax, 1e-10);
            } else {
              Gx.ymin = Math.max(Gx.ymin, 1e-20);
              Gx.ymax = Math.max(Gx.ymax, 1e-20);
            }
            Gx.ymin = m.log10(Gx.ymin) * dbscale;
            Gx.ymax = m.log10(Gx.ymax) * dbscale;
          } else if (Gx.lyr.length > 0 && Gx.lyr[0].cx) {
            Gx.ymin = Math.max(-18 * dbscale, Gx.ymin);
            Gx.ymax = Math.max(-18 * dbscale, Gx.ymax);
            Gx.dbmin = 1e-37;
          } else if (Math.min(Gx.ymin, Gx.ymax) < -20 * dbscale) {
            Gx.ymin = Math.max(-37 * dbscale, Gx.ymin);
            Gx.ymax = Math.max(-37 * dbscale, Gx.ymax);
            Gx.dbmin = Math.pow(10, Math.min(Gx.ymin, Gx.ymax) / dbscale);
          }
        }
        Mx.level = 0;
        if (imode && !Gx.index) {
          if (havexmin) {
            Gx.xmin = Gx.xstart + Gx.xdelta * (Gx.xmin - 1);
          }
          if (havexmin) {
            Gx.xmax = Gx.xstart + Gx.xdelta * (Gx.xmax - 1);
          }
        }
        Gx.xmult = o.xmult;
        Gx.ymult = o.xmult;
        switch (o.autox) {
          case "none":
            o.autox = -1;
            break;
          case "min":
            o.autox = 1;
            break;
          case "max":
            o.autox = 2;
            break;
          case "full":
            o.autox = 3;
            break;
        }
        Gx.autox = o.autox === void 0 ? -1 : o.autox;
        if (Gx.autox < 0) {
          Gx.autox = 0;
          if (!havexmin) {
            Gx.autox += 1;
          }
          if (!havexmax) {
            Gx.autox += 2;
          }
        }
        switch (o.autoy) {
          case "none":
            o.autoy = -1;
            break;
          case "min":
            o.autoy = 1;
            break;
          case "max":
            o.autoy = 2;
            break;
          case "full":
            o.autoy = 3;
            break;
        }
        Gx.autoy = o.autoy === void 0 ? -1 : o.autoy;
        if (Gx.autoy < 0) {
          Gx.autoy = 0;
          if (!haveymin) {
            Gx.autoy += 1;
          }
          if (!haveymax) {
            Gx.autoy += 2;
          }
        }
        switch (o.autoz) {
          case "none":
            o.autoz = -1;
            break;
          case "min":
            o.autoz = 1;
            break;
          case "max":
            o.autoz = 2;
            break;
          case "full":
            o.autoz = 3;
            break;
        }
        Gx.autoz = o.autoz === void 0 ? -1 : o.autoz;
        if (Gx.autoz < 0) {
          Gx.autoz = 0;
          if (!havezmin) {
            Gx.autoz += 1;
          }
          if (!havezmax) {
            Gx.autoz += 2;
          }
        }
        Gx.autol = o.autol === void 0 ? -1 : o.autol;
        if (!havexmin) {
          Gx.xmin = void 0;
        }
        if (!havexmax) {
          Gx.xmax = void 0;
        }
        scale_base(plot, {
          get_data: true
        }, Gx.xmin, Gx.xmax, Gx.xlab, Gx.ylab);
        if (!havexmin) {
          Gx.xmin = Mx.stk[0].xmin;
        }
        if (!havexmax) {
          Gx.xmax = Mx.stk[0].xmax;
        }
        if (!haveymin) {
          Gx.ymin = Mx.stk[0].ymin;
        }
        if (!haveymax) {
          Gx.ymax = Mx.stk[0].ymax;
        }
        if (Gx.xmin > Gx.xmax) {
          Mx.stk[0].xmin = Gx.xmax;
          Gx.xmax = Gx.xmin;
          Gx.xmin = Mx.stk[0].xmin;
        }
        if (Gx.ymin > Gx.ymax) {
          Mx.stk[0].ymin = Gx.ymax;
          Gx.ymax = Gx.ymin;
          Gx.ymin = Mx.stk[0].ymin;
        }
        Mx.stk[0].xmin = Gx.xmin;
        Mx.stk[0].xmax = Gx.xmax;
        Mx.stk[0].ymin = Gx.ymin;
        Mx.stk[0].ymax = Gx.ymax;
        Gx.panxmin = Math.min(Gx.panxmin, Gx.xmin);
        Gx.panxmax = Math.max(Gx.panxmax, Gx.xmax);
        Gx.panymin = Math.min(Gx.panymin, Gx.ymin);
        Gx.panymax = Math.max(Gx.panymax, Gx.ymax);
        Gx.panxpad = o.panxpad;
        Gx.panypad = o.panypad;
        var xran = Gx.panxmax - Gx.panxmin;
        var yran = Gx.panymax - Gx.panymin;
        Gx.panxmin -= m.pad(xran, Gx.panxpad);
        Gx.panxmax += m.pad(xran, Gx.panxpad);
        Gx.panymin -= m.pad(yran, Gx.panypad);
        Gx.panymax += m.pad(yran, Gx.panypad);
        Gx.xmin = Mx.stk[0].xmin;
        Gx.ymin = Mx.stk[0].ymin;
        if (o.font_family) {
          Mx.font_family = o.font_family;
        }
        if (o.font_width) {
          Mx.font_width = o.font_width;
        }
        if (o.font_scaled) {
          Mx.font_scaled = true;
        }
        var font_width = Mx.font_width;
        if (Mx.font_scaled) {
          font_width = Math.min(Mx.font_width, Mx.width / 64);
        }
        mx.set_font(Mx, font_width);
        Gx.ncolors = o.ncolors === void 0 ? 500 : o.ncolors;
        Gx.cmap = null;
        if (o.cmap !== void 0) {
          Gx.cmap = o.cmap;
        } else {
          Gx.cmap = o.xc === void 0 ? -1 : o.xc;
        }
        setup_cmap(plot, Gx.cmap);
        if (o.xcnt === "leftmouse") {
          Gx.cntrls = 1;
        } else if (o.xcnt === "continuous") {
          Gx.cntrls = 2;
        } else {
          Gx.cntrls = o.xcnt === void 0 ? 1 : o.xcnt;
        }
        Gx.default_rubberbox_mode = o.rubberbox_mode === void 0 ? "box" : o.rubberbox_mode;
        Gx.default_rubberbox_action = o.rubberbox_action === void 0 ? "zoom" : o.rubberbox_action;
        Gx.default_rightclick_rubberbox_mode = o.rightclick_rubberbox_mode === void 0 ? "box" : o.rightclick_rubberbox_mode;
        Gx.default_rightclick_rubberbox_action = o.rightclick_rubberbox_action === void 0 ? null : o.rightclick_rubberbox_action;
        Gx.cross = o.cross === void 0 ? false : o.cross;
        Gx.grid = o.nogrid === void 0 ? true : !o.nogrid;
        Gx.fillStyle = o.fillStyle;
        Gx.gridBackground = o.gridBackground;
        Gx.gridStyle = o.gridStyle;
        Gx.wheelZoom = o.wheelZoom;
        Gx.wheelZoomPercent = o.wheelZoomPercent;
        Gx.legend = o.legend === void 0 ? false : o.legend;
        Gx.no_legend_button = o.no_legend_button === void 0 ? false : o.no_legend_button;
        Gx.legendBtnLocation = null;
        Gx.pan = o.nopan === void 0 ? true : !o.nopan;
        Gx.nomenu = o.nomenu === void 0 ? false : o.nomenu;
        Gx.modmode = 0;
        Gx.modlayer = -1;
        Gx.modsource = 0;
        Gx.modified = o.mod && Gx.lyr.length > 0;
        Gx.nmark = 0;
        Gx.iabsc = 0;
        if (Gx.index) {
          Gx.iabsc = 1;
        }
        Gx.specs = !o.nospecs;
        Gx.scroll_time_interval = o.scroll_time_interval === void 0 ? Gx.scroll_time_interval : o.scroll_time_interval;
        Gx.autohide_readout = o.autohide_readout;
        Gx.autohide_panbars = o.autohide_panbars;
        Gx.x_scrollbar_location = o.x_scrollbar_location;
        if (Gx.specs) {
          Gx.show_x_axis = !o.noxaxis;
          Gx.show_y_axis = !o.noyaxis;
          Gx.show_readout = !o.noreadout;
          if (Gx.show_x_axis || Gx.show_y_axis || Gx.show_readout) {
            Gx.specs = true;
          } else {
            Gx.specs = false;
          }
        } else {
          Gx.show_x_axis = false;
          Gx.show_y_axis = false;
          Gx.show_readout = false;
        }
        Gx.hide_note = o.hide_note || false;
        Gx.xmrk = 0;
        Gx.ymrk = 0;
        if (!o.nodragdrop) {
          mx.addEventListener(Mx, "dragover", function(evt) {
            evt.preventDefault();
          }, false);
          mx.addEventListener(Mx, "drop", /* @__PURE__ */ function(plot2) {
            return function(evt) {
              var files = evt.dataTransfer.files;
              if (files.length > 0) {
                evt.preventDefault();
                plot2.load_files(files);
              }
            };
          }(plot), false);
        }
        Gx.initialized = true;
      }
      function basefile(plot, open) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var hcb = plot.get_hcb_by_lyrn(0);
        if (open) {
          if (hcb) {
            Gx.xstart = hcb.xstart;
            Gx.xdelta = hcb.xdelta;
          } else {
            Gx.xstart = 0;
            Gx.xdelta = 1;
          }
          Mx.origin = 1;
          if (Gx.autoz & 1) {
            Gx.zmin = void 0;
          }
          if (Gx.autoz & 2) {
            Gx.zmax = void 0;
          }
        } else {
          Gx.xstart = 0;
          Gx.xdelta = 1;
          Gx.autol = -1;
          Mx.origin = 1;
          if (Gx.autoz & 1) {
            Gx.zmin = void 0;
          }
          if (Gx.autoz & 2) {
            Gx.zmax = void 0;
          }
        }
      }
      function draw_accessories(plot, mode) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (mode > 0) {
          if (mode >= 4 && Gx.show_readout && !Gx.hide_note) {
            var ln = Gx.note.length;
            mx.text(
              Mx,
              Mx.width - Gx.lbtn - (ln + 1) * Mx.text_w,
              Mx.text_h,
              Gx.note
            );
          }
          if (mode >= 4) {
            draw_panbars(plot);
          }
          if (mode >= 1 && Gx.legend) {
            draw_legend(plot);
          }
        }
      }
      function draw_plugins(plot) {
        var Gx = plot._Gx;
        var ctx = plot._Mx.canvas.getContext("2d");
        var canvas;
        var plugin_index = 0;
        while (plugin_index < Gx.plugins.length) {
          var plugin = Gx.plugins[plugin_index].impl;
          if (plugin.refresh) {
            canvas = Gx.plugins[plugin_index].canvas;
            if (canvas.width !== plot._Mx.canvas.width) {
              canvas.width = plot._Mx.canvas.width;
            }
            if (canvas.height !== plot._Mx.canvas.height) {
              canvas.height = plot._Mx.canvas.height;
            }
            if (canvas.height !== 0 && canvas.width !== 0) {
              if (canvas.width !== plot._Mx.canvas.width) {
                canvas.width = plot._Mx.canvas.width;
              }
              if (canvas.height !== plot._Mx.canvas.height) {
                canvas.height = plot._Mx.canvas.height;
              }
              canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
              Gx.plugins[plugin_index].impl.refresh(canvas);
              ctx.drawImage(canvas, 0, 0);
            }
          }
          plugin_index = plugin_index + 1;
        }
      }
      function get_legend_pos(plot) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var tw = Mx.text_w;
        var xs = tw * 23;
        var ys = (Gx.lyr.length + 1) * Mx.text_h;
        var xc = Mx.r - xs;
        var yc = Mx.t;
        var legendPos = {
          x: xc + 2,
          y: yc + 2,
          width: xs - 5,
          height: ys - 5
        };
        return legendPos;
      }
      function draw_legend(plot) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var ctx = Mx.canvas.getContext("2d");
        var i = 0;
        var n = 0;
        var ix = 0;
        var iy = 0;
        var ln = 0;
        var tw = 0;
        var xc = 0;
        var yc = 0;
        var xs = 0;
        var ys = 0;
        var thk = 0;
        var ic = 0;
        tw = Mx.text_w;
        xs = tw * 23;
        ys = (Gx.lyr.length + 1) * Mx.text_h;
        xc = Mx.r - xs;
        yc = Mx.t;
        var legendPos = get_legend_pos(plot);
        var defLabelWidth = 98;
        var maxLabelWidth = 0;
        var labelOffset = 0;
        for (n = 0; n < Gx.lyr.length; n++) {
          var labelLength = ctx.measureText(Gx.lyr[n].name).width;
          if (labelLength > maxLabelWidth) {
            maxLabelWidth = labelLength;
          }
        }
        if (maxLabelWidth > defLabelWidth) {
          labelOffset = maxLabelWidth - defLabelWidth;
          legendPos.width += labelOffset;
          legendPos.x -= labelOffset;
        }
        ctx.strokeStyle = Mx.fg;
        ctx.fillStyle = Mx.bg;
        ctx.fillRect(
          legendPos.x,
          legendPos.y,
          legendPos.width,
          legendPos.height
        );
        ctx.strokeRect(
          legendPos.x,
          legendPos.y,
          legendPos.width,
          legendPos.height
        );
        for (n = 0; n < Gx.lyr.length; n++) {
          ix = Math.floor(xc + 4 * tw);
          iy = Math.floor(yc + n * Mx.text_h + Mx.text_h);
          if (n === Gx.modlayer) {
            mx.text(Mx, xc + tw - labelOffset, iy + Math.floor(Mx.text_w / 2), "**");
          }
          if (Gx.lyr[n].display) {
            if (Gx.lyr[n] instanceof Layer1D) {
              ic = Gx.lyr[n].color;
              if (Gx.lyr[n].line > 0) {
                thk = m.sign(
                  Math.min(tw, Math.abs(Gx.lyr[n].thick)),
                  Gx.lyr[n].thick
                );
                if (thk < 0 || thk === mx.L_dashed) {
                  mx.draw_line(Mx, ic, ix - labelOffset, iy - 3, ix + tw * 2 - labelOffset, iy - 3, Math.abs(thk), {
                    mode: "dashed",
                    on: 4,
                    off: 4
                  });
                } else {
                  mx.draw_line(Mx, ic, ix - labelOffset, iy - 3, ix + tw * 2 - labelOffset, iy - 3, Math.abs(thk));
                }
              }
              if (Gx.lyr[n].symbol > 0) {
                if (Gx.lyr[n].radius < 0) {
                  thk = -m.trunc(0.6 * tw);
                } else {
                  thk = Math.min(Gx.lyr[n].radius, m.trunc(0.6 * tw));
                }
                mx.draw_symbol(
                  Mx,
                  ic,
                  ix + tw - labelOffset,
                  iy - 3,
                  Gx.lyr[n].symbol,
                  thk
                );
              }
            } else if (Gx.lyr[n] instanceof Layer2D) {
              mx.legend_colorbar(
                Mx,
                xc + 2 * tw - labelOffset,
                iy - Mx.text_h / 2,
                tw * 4,
                Mx.text_h / 2
              );
            }
          }
          ix = ix + tw * 3;
          iy = iy + Mx.text_h * 0.3;
          mx.text(Mx, ix - labelOffset, iy, Gx.lyr[n].name);
        }
      }
      function form_plotnote(plot) {
        var Gx = plot._Gx;
        if (Gx.note) {
          return;
        }
        var hcb0 = plot.get_hcb_by_lyrn(0);
        if (_3.size(Gx.HCB_UUID) === 0) {
          Gx.note = "";
        } else if (hcb0 && hcb0.plotnote === void 0) {
          var files = [];
          for (var n = 0; n < Gx.HCB.length; n++) {
            var hcb = plot.get_hcb_by_lyrn(n);
            if (hcb.file_name) {
              files.push(hcb.file_name);
            }
          }
          Gx.note = files.join("|").toUpperCase();
        }
      }
      function draw_pcut_x(plot) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (Gx.zmin === void 0 || Gx.zmax === void 0 || Gx.x_cut_data === void 0) {
          return;
        }
        var plot_width = Mx.r - Mx.l;
        Gx.x_box_x = Math.floor(Mx.l - 2) + 0.5;
        Gx.x_box_y = Math.floor(Mx.b + 25) + 0.5;
        Gx.x_box_w = Math.floor(plot_width + 4);
        Gx.x_box_h = Math.floor(5 * Mx.text_h + 20);
        mx.draw_box(Mx, Mx.fg, Gx.x_box_x, Gx.x_box_y, Gx.x_box_w, Gx.x_box_h, 1, Mx.bg);
        var ctx = Mx.active_canvas.getContext("2d");
        ctx.beginPath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = Mx.fg;
        var x = null;
        var y = null;
        for (var ii = 0; ii < plot._Gx.x_cut_data.length; ii++) {
          var z = plot._Gx.x_cut_data[ii];
          z = Math.min(Math.max(z, Gx.zmin), Gx.zmax);
          var zrt = plot._Gx.x_box_h / (Gx.zmax - Gx.zmin);
          var zpx = Math.round((z - Gx.zmin) * zrt);
          var xrt = plot._Gx.x_box_w / plot._Gx.x_cut_data.length;
          var xpx = Math.round(ii * xrt);
          var xnew = plot._Gx.x_box_x + xpx;
          var ynew = plot._Gx.x_box_y + plot._Gx.x_box_h - zpx;
          if (ii === 0) {
            ctx.moveTo(xnew, ynew);
          } else if (xnew !== x || ynew !== y) {
            ctx.lineTo(xnew, ynew);
            x = xnew;
            y = ynew;
          }
        }
        ctx.stroke();
      }
      function draw_pcut_y(plot) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (Gx.zmin === void 0 || Gx.zmax === void 0 || Gx.y_cut_data === void 0) {
          return;
        }
        var plot_height = Mx.b - Mx.t;
        Gx.y_box_x = Math.floor(Mx.r + 25) + 0.5;
        Gx.y_box_y = Math.floor(Mx.t - 2) + 0.5;
        Gx.y_box_w = Math.floor(5 * Mx.text_w + 20);
        Gx.y_box_h = Math.floor(plot_height + 2);
        if (Gx.lg_colorbar) {
          Gx.y_box_x += 100;
        }
        mx.draw_box(Mx, Mx.fg, Gx.y_box_x, Gx.y_box_y, Gx.y_box_w, Gx.y_box_h, 1, Mx.bg);
        var ctx = Mx.active_canvas.getContext("2d");
        ctx.beginPath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = Mx.fg;
        var x = null;
        var y = null;
        for (var ii = 0; ii < plot._Gx.y_cut_data.length; ii++) {
          var z = plot._Gx.y_cut_data[ii];
          z = Math.min(Math.max(z, Gx.zmin), Gx.zmax);
          var zrt = plot._Gx.y_box_w / (Gx.zmax - Gx.zmin);
          var zpx = Math.round((z - Gx.zmin) * zrt);
          var yrt = plot._Gx.y_box_h / plot._Gx.y_cut_data.length;
          var ypx = Math.round(ii * yrt);
          var xnew = plot._Gx.y_box_x + zpx;
          var ynew = plot._Gx.y_box_y + ypx;
          if (ii === 0) {
            ctx.moveTo(xnew, ynew);
          } else if (xnew !== x || ynew !== y) {
            ctx.lineTo(xnew, ynew);
            x = xnew;
            y = ynew;
          }
        }
        ctx.stroke();
      }
      function draw_layers(plot) {
        let Gx = plot._Gx;
        let Mx = plot._Mx;
        var layers = Gx.lyr;
        for (var n = 0; n < layers.length; n++) {
          draw_layer(plot, layers[n]);
        }
        if (Gx.autol > 1 && Gx.panymin !== void 0 && Gx.panymax !== void 0) {
          var fac = 1 / Math.max(Gx.autol, 1);
          Gx.panymin = void 0;
          Gx.panymax = void 0;
          for (var n = 0; n < Gx.lyr.length; n++) {
            let lyr_bnds = Gx.lyr[n].get_pan_bounds();
            set_panbounds(plot, lyr_bnds);
          }
          Gx.panymin = Gx.panymin * fac + Mx.stk[0].ymin * (1 - fac);
          Gx.panymax = Gx.panymax * fac + Mx.stk[0].ymax * (1 - fac);
          if ((Gx.autoy & 1) !== 0) {
            Mx.stk[0].ymin = Gx.panymin;
          }
          if ((Gx.autoy & 2) !== 0) {
            Mx.stk[0].ymax = Gx.panymax;
          }
        }
      }
      function draw_layer(plot, layer) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (!layer.display || Gx.hold !== 0) {
          return;
        }
        let lyr_bnds = layer.draw();
        if (lyr_bnds && Gx.autol !== 0) {
          set_panbounds(plot, lyr_bnds);
        }
        var evt = document.createEvent("Event");
        evt.initEvent("lyrdraw", true, true);
        evt.index = layer.index;
        evt.name = layer.name;
        evt.layer = layer;
        mx.dispatchEvent(Mx, evt);
      }
      function delete_layer(plot, n) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var evt = document.createEvent("Event");
        evt.initEvent("lyrdel", true, true);
        evt.index = n;
        evt.name = Gx.lyr[n].name;
        evt.layer = Gx.lyr[n];
        var executeDefault = mx.dispatchEvent(Mx, evt);
        if (!executeDefault) {
          return;
        }
        Gx.lyr[n].ybufn = 0;
        Gx.lyr[n].ybuf = null;
        if (n < Gx.lyr.length - 1) {
          var lyr = Gx.lyr[n];
          for (var i = n; i < Gx.lyr.length - 1; i++) {
            Gx.lyr[i] = Gx.lyr[i + 1];
          }
        }
        Gx.lyr.length -= 1;
        if (_3.size(Gx.HCB_UUID) > 0) {
          Gx.panxmin = 1;
          Gx.panxmax = -1;
          Gx.panymin = 1;
          Gx.panymax = -1;
        }
      }
      function draw_p_cuts(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Gx.lyr[0].hcb["class"] !== 2) {
          return;
        }
        var plot_height = Mx.b - Mx.t;
        var plot_width = Mx.r - Mx.l;
        var height = Gx.lyr[0].yframe;
        var width = Gx.lyr[0].xframe;
        if (Gx.p_cuts) {
          if (Mx.xpos >= Mx.l && Mx.xpos <= Mx.r && Gx.p_cuts_xpos !== Mx.xpos) {
            var line = 0;
            var i = 0;
            if (Gx.lyr[0].yCutData) {
              Gx.y_cut_data = Gx.lyr[0].yCutData(
                pixel_to_real(plot, Mx.xpos, 0).x,
                true
              );
              draw_pcut_y(plot);
              if (!Gx.lyr[0].hcb.pipe) {
                Gx.p_cuts_xpos = Mx.xpos;
              }
            }
          }
          if (Mx.ypos >= Mx.t && Mx.ypos <= Mx.b && Gx.p_cuts_ypos !== Mx.ypos) {
            var row = 0;
            var start = 0;
            var finish = 0;
            var i = 0;
            if (Gx.lyr[0].xCutData) {
              Gx.x_cut_data = Gx.lyr[0].xCutData(
                pixel_to_real(plot, 0, Mx.ypos).y,
                true
              );
              draw_pcut_x(plot);
              if (!Gx.lyr[0].hcb.pipe) {
                Gx.p_cuts_ypos = Mx.ypos;
              }
            }
          }
        }
      }
      function draw_crosshairs(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Gx.cross) {
          if (Gx.cross === "vertical" || Gx.cross === true) {
            if (Mx.xpos >= Mx.l && Mx.xpos <= Mx.r && Gx.cross_xpos !== Mx.xpos) {
              if (Gx.cross_xpos !== void 0) {
                mx.rubberline(Mx, Gx.cross_xpos, Mx.t, Gx.cross_xpos, Mx.b);
              }
              mx.rubberline(Mx, Mx.xpos, Mx.t, Mx.xpos, Mx.b);
              Gx.cross_xpos = Mx.xpos;
            }
          }
          if (Gx.cross === "horizontal" || Gx.cross === true) {
            if (Mx.ypos >= Mx.t && Mx.ypos <= Mx.b && Gx.cross_ypos !== Mx.ypos) {
              if (Gx.cross_ypos !== void 0) {
                mx.rubberline(Mx, Mx.l, Gx.cross_ypos, Mx.r, Gx.cross_ypos);
              }
              mx.rubberline(Mx, Mx.l, Mx.ypos, Mx.r, Mx.ypos);
              Gx.cross_ypos = Mx.ypos;
            }
          }
        }
      }
      function draw_marker(plot) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (Gx.xmrk !== null && Gx.ymrk !== null) {
          var pix = mx.real_to_pixel(Mx, Gx.xmrk, Gx.ymrk);
          if (Gx.lyr.length > 0 && Gx.lyr[0].hcb["class"] === 1) {
            if (pix.clipped) {
              return;
            }
          } else if (Gx.lyr.length > 0 && Gx.lyr[0].hcb["class"] === 2) {
            if (pix.clipped_x || !pix.clipped_y) {
              return;
            }
          }
          var ctx = Mx.active_canvas.getContext("2d");
          ctx.beginPath();
          ctx.strokeStyle = Mx.xwfg;
          ctx.fillStyle = Mx.xwfg;
          ctx.arc(pix.x, pix.y, 2, 0, 360);
          ctx.stroke();
          ctx.textBaseline = "alphabetic";
          ctx.textAlign = "left";
          ctx.fillStyle = Mx.fg;
          ctx.font = Mx.font.font;
          var text = "x:" + mx.format_g(Gx.xmrk, 6, 3, true);
          ctx.fillText(text, pix.x + 5, pix.y - 5);
          text = "y:" + mx.format_g(Gx.ymrk, 6, 3, true);
          ctx.fillText(text, pix.x + 5, pix.y - 5 + Mx.text_h);
        }
      }
      function changephunits(plot, newphunits) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var newplab = Gx.plab;
        if (newphunits === "R") {
          newplab = 23;
        } else if (newphunits === "D") {
          newplab = 24;
        }
        if (newphunits === "C") {
          newplab = 25;
        }
        if (newplab !== Gx.plab) {
          var phscale = [Math.PI, 180, 0.5];
          var dscl = phscale[newplab - 23] / phscale[Gx.plab - 23];
          Gx.plab = newplab;
          if (Gx.cmode === 2) {
            for (var i = 0; i <= Mx.level; i++) {
              Mx.stk[i].ymin = Mx.stk[i].ymin * dscl;
              Mx.stk[i].ymax = Mx.stk[i].ymax * dscl;
              Mx.stk[i].yscl = Mx.stk[i].yscl * dscl;
            }
            Gx.panymin = Gx.panymin * dscl;
            Gx.panymax = Gx.panymax * dscl;
            plot.refresh();
          }
        }
      }
      function changemode(plot, newmode) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        Gx.xdata = false;
        for (var n = 0; n < Gx.lyr.length; n++) {
          if (newmode === 5) {
            Gx.lyr[n].xdata = true;
          } else {
            Gx.lyr[n].xdata = false;
          }
          if (Gx.lyr[n].xdata) {
            Gx.xdata = true;
          }
        }
        if (newmode === Gx.cmode) {
          return;
        } else if (newmode === 5 && Gx.index) {
          m.log.error("Imag/Real mode not permitted in INDEX mode");
        } else if (Gx.lyr.length <= 0) {
          Gx.cmode = newmode;
          display_specs(plot);
        } else if (newmode > 0) {
          var oldmode = Gx.cmode;
          Gx.cmode = newmode;
          var autox = Gx.autox;
          var autoy = Gx.autoy;
          Gx.autox = 3;
          Gx.autoy = 3;
          if (newmode === 5 || oldmode === 5) {
            Gx.panxmin = 1;
            Gx.panxmax = -1;
            Gx.panymin = 1;
            Gx.panymax = -1;
            Mx.level = 0;
            if (newmode === Gx.basemode) {
              Mx.stk[0].xmin = Gx.xmin;
              Mx.stk[0].xmax = Gx.xmax;
              Mx.stk[0].ymin = Gx.ymin;
              Mx.stk[0].ymax = Gx.ymax;
            } else if (newmode === 5 || Gx.basemode === 5) {
              scale_base(plot, {
                get_data: true
              });
            } else {
              Mx.stk[0].xmin = Gx.xmin;
              Mx.stk[0].xmax = Gx.xmax;
              scale_base(plot, {
                get_data: true
              }, Gx.xmin, Gx.xmax);
            }
          } else {
            if (_3.size(Gx.HCB_UUID) === 0 && newmode === Gx.basemode) {
              Gx.panymin = 1;
              Gx.panymax = -1;
              Mx.stk[0].ymin = Gx.ymin;
              Mx.stk[0].ymax = Gx.ymax;
            } else {
              scale_base(
                plot,
                {},
                Mx.stk[Mx.level].xmin,
                Mx.stk[Mx.level].xmax
              );
            }
            for (var n = 1; n <= Mx.level; n++) {
              Mx.stk[n].ymin = Mx.stk[0].ymin;
              Mx.stk[n].ymax = Mx.stk[0].ymax;
            }
          }
          Gx.autox = autox;
          Gx.autoy = autoy;
          plot.refresh();
        }
      }
      function draw_panbars(plot) {
        var k;
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        if (!Gx.pan || Mx.widget) {
          return;
        }
        k = Mx.level;
        var out = {
          ps: Mx.stk[k].ymin,
          pe: Mx.stk[k].ymax
        };
        var need_y_scrollbar = out.ps !== Gx.panymin || out.pe !== Gx.panymax;
        need_y_scrollbar = need_y_scrollbar && Mx.level > 0;
        if (Gx.autohide_panbars && (!need_y_scrollbar || !plot.mouseOnCanvas) && !Gx.panning) {
          var ctx = Mx.canvas.getContext("2d");
          ctx.fillStyle = Mx.bg;
          ctx.fillRect(Gx.pyl, Mx.t, Gx.pyl + Gx.pthk, Mx.b - Mx.t);
        } else {
          var i1 = mx.scrollbar(
            Mx,
            0,
            Gx.pyl,
            Gx.pyl + Gx.pthk,
            Mx.t,
            Mx.b,
            out,
            Gx.panymin,
            Gx.panymax,
            void 0,
            Mx.scrollbar_y
          );
          Mx.stk[k].ymin = out.ps;
          Mx.stk[k].ymax = out.pe;
        }
        if (Gx.pl < Mx.width) {
          out = {
            ps: Mx.stk[k].xmin,
            pe: Mx.stk[k].xmax
          };
          var need_x_scrollbar = out.ps !== Gx.panxmin || out.pe !== Gx.panxmax;
          need_x_scrollbar = need_x_scrollbar && (!Gx.all || Mx.level > 0);
          if (Gx.autohide_panbars && (!need_x_scrollbar || !plot.mouseOnCanvas) && !Gx.panning) {
            var ctx = Mx.canvas.getContext("2d");
            ctx.fillStyle = Mx.bg;
            ctx.fillRect(Gx.pl, Gx.pt - 1, Gx.pr - Gx.pl, Gx.pthk + 4);
          } else {
            var i1 = mx.scrollbar(
              Mx,
              0,
              Gx.pl,
              Gx.pr,
              Gx.pt,
              Gx.pt + Gx.pthk,
              out,
              Gx.panxmin,
              Gx.panxmax,
              void 0,
              Mx.scrollbar_x
            );
            Mx.stk[k].xmin = out.ps;
            Mx.stk[k].xmax = out.pe;
          }
        }
      }
      function pan(plot, action, flag, mouseEvent) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var i;
        var k;
        var j;
        var xmin;
        var xmax;
        var xran;
        var ymin;
        var ymax;
        var yran;
        var warn;
        var scrollbarState;
        var sbx = new mx.SCROLLBAR();
        var sby = new mx.SCROLLBAR();
        var SIGPLOT_PAN = false;
        k = Mx.level;
        if (Gx.panmode > 0) {
          sbx.flag = 11;
          sby.flag = 11;
        } else {
          sbx.flag = -12;
          sby.flag = -12;
        }
        if (flag === 0) {
          sbx.action = 0;
          sby.action = 0;
        }
        warn = true;
        if (action.substring(0, 1) === "Y") {
          ymin = Mx.stk[k].ymin;
          ymax = Mx.stk[k].ymax;
          yran = ymax - ymin;
          if (action === "YPAN") {
            scrollbarState = Mx.scrollbar_y;
            var out = {
              ps: ymin,
              pe: ymax
            };
            i = mx.scrollbar(
              Mx,
              sby,
              Gx.pyl,
              Gx.pyl + Gx.pthk,
              Mx.t,
              Mx.b,
              out,
              Gx.panymin,
              Gx.panymax,
              mouseEvent,
              scrollbarState
            );
            ymin = out.ps;
            ymax = out.pe;
            if (sby.action !== 0) {
              j = mx.scroll(
                Mx,
                sby,
                mx.XW_UPDATE,
                void 0,
                scrollbarState
              );
            }
            warn = false;
          } else if (action === "YCENTER") {
            ymin = ymin - yran * (Mx.ypos - (Mx.t + Mx.b) / 2) / (Mx.b - Mx.t);
            ymax = ymin + yran;
            warn = false;
          }
          if (ymin !== Mx.stk[k].ymin || ymax !== Mx.stk[k].ymax) {
            Mx.stk[k].ymin = ymin;
            Mx.stk[k].ymax = ymax;
            if (Gx.cmode === Gx.basemode && Mx.level === 1) {
              Gx.ymin = Math.min(Gx.ymin, ymin);
              Gx.ymax = Math.max(Gx.ymax, ymax);
            }
            plot.inPan = true;
            var evt = document.createEvent("Event");
            evt.initEvent("ypan", true, true);
            evt.level = Mx.level;
            evt.xmin = Mx.stk[Mx.level].xmin;
            evt.ymin = Mx.stk[Mx.level].ymin;
            evt.xmax = Mx.stk[Mx.level].xmax;
            evt.ymax = Mx.stk[Mx.level].ymax;
            mx.dispatchEvent(Mx, evt);
            plot.inPan = false;
            plot.refresh();
            SIGPLOT_PAN = true;
          }
        } else {
          xmin = Mx.stk[k].xmin;
          xmax = Mx.stk[k].xmax;
          xran = xmax - xmin;
          if (action === "XPAN") {
            scrollbarState = Mx.scrollbar_x;
            var out = {
              ps: xmin,
              pe: xmax
            };
            i = mx.scrollbar(
              Mx,
              sbx,
              Gx.pl,
              Gx.pr,
              Gx.pt,
              Gx.pt + Gx.pthk,
              out,
              Gx.panxmin,
              Gx.panxmax,
              mouseEvent,
              scrollbarState
            );
            xmin = out.ps;
            xmax = out.pe;
            if (sbx.action !== 0) {
              j = mx.scroll(
                Mx,
                sbx,
                mx.XW_UPDATE,
                void 0,
                scrollbarState
              );
            }
            warn = false;
          } else if (action === "XCENTER") {
            xmin = xmin + xran * (Mx.xpos - (Mx.l + Mx.r) / 2) / (Mx.r - Mx.l);
            if (xmin !== Mx.stk[k].xmin) {
              xmax = xmin + xran;
            }
            warn = false;
          }
          if (Mx.stk[k].xmin !== xmin || Mx.stk[k].xmax !== xmax) {
            Mx.stk[k].xmin = xmin;
            Mx.stk[k].xmax = xmax;
            if (!Gx.xdata && Mx.level === 1) {
              Gx.xmin = Mx.stk[1].xmin;
              Gx.xmax = Mx.stk[1].xmax;
            }
            plot.inPan = true;
            var evt = document.createEvent("Event");
            evt.initEvent("xpan", true, true);
            evt.level = Mx.level;
            evt.xmin = Mx.stk[Mx.level].xmin;
            evt.ymin = Mx.stk[Mx.level].ymin;
            evt.xmax = Mx.stk[Mx.level].xmax;
            evt.ymax = Mx.stk[Mx.level].ymax;
            mx.dispatchEvent(Mx, evt);
            plot.inPan = false;
            plot.refresh();
            SIGPLOT_PAN = true;
          }
        }
        return SIGPLOT_PAN;
      }
      function drag_scrollbar(plot, scrollAction, event2) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var min2;
        var max2;
        var scrollbar;
        if (scrollAction === "XPAN") {
          scrollbar = plot._Mx.scrollbar_x;
        } else if (scrollAction === "YPAN") {
          scrollbar = plot._Mx.scrollbar_y;
        } else {
          throw "Unable to drag scrollbar - scrollAction is not 'XPAN' or 'YPAN'!!";
        }
        scrollbar.flag = -12;
        var k = Mx.level;
        if (scrollAction === "XPAN") {
          min2 = Mx.stk[k].xmin;
          max2 = Mx.stk[k].xmax;
        } else if (scrollAction === "YPAN") {
          min2 = Mx.stk[k].ymin;
          max2 = Mx.stk[k].ymax;
        } else {
          min2 = void 0;
          max2 = void 0;
        }
        var rangeOut = {
          "min": min2,
          "max": max2
        };
        drag_updateRange(Mx, Gx, scrollbar, scrollAction, rangeOut, event2);
        min2 = rangeOut.min;
        max2 = rangeOut.max;
        scrollbar.smin = min2;
        scrollbar.srange = max2 - min2;
        mx.redrawScrollbar(scrollbar, Mx, void 0);
        updateViewbox(
          plot,
          scrollbar.smin,
          scrollbar.smin + scrollbar.srange,
          scrollAction.slice(0, 1)
        );
        plot.inPan = true;
        var evt = document.createEvent("Event");
        if (scrollAction === "XPAN") {
          evt.initEvent("xpan", true, true);
        } else if (scrollAction === "YPAN") {
          evt.initEvent("ypan", true, true);
        }
        evt.level = Mx.level;
        evt.xmin = Mx.stk[Mx.level].xmin;
        evt.ymin = Mx.stk[Mx.level].ymin;
        evt.xmax = Mx.stk[Mx.level].xmax;
        evt.ymax = Mx.stk[Mx.level].ymax;
        mx.dispatchEvent(Mx, evt);
        plot.inPan = false;
        scrollbar.action = 0;
        plot.refresh();
      }
      function drag_updateRange(Mx, Gx, scrollbar, scrollAction, range2, event2) {
        scrollbar.action = mx.SB_DRAG;
        if (scrollAction === "YPAN") {
          var scaleFactor = Mx.scrollbar_y.trange / Mx.scrollbar_y.h;
          if (scrollbar.origin === 4) {
            scaleFactor *= -1;
          }
          var mouseOffset = event2.screenY - Gx.panning.ypos;
          var realOffset = mouseOffset * scaleFactor;
          if (Gx.panning.ymin - realOffset < Gx.panymin) {
            range2.max = Gx.panymin + (range2.max - range2.min);
            range2.min = Gx.panymin;
          } else if (Gx.panning.ymax - realOffset > Gx.panymax) {
            range2.min = Gx.panymax - (range2.max - range2.min);
            range2.max = Gx.panymax;
          } else {
            range2.min = Gx.panning.ymin - realOffset;
            range2.max = Gx.panning.ymax - realOffset;
          }
        } else if (scrollAction === "XPAN") {
          var scaleFactor = Mx.scrollbar_x.trange / Mx.scrollbar_x.w;
          if (scrollbar.origin === 3) {
            scaleFactor *= -1;
          }
          var mouseOffset = event2.screenX - Gx.panning.xpos;
          var realOffset = mouseOffset * scaleFactor;
          if (Gx.panning.xmin + realOffset < Gx.panxmin) {
            range2.max = Gx.panxmin + (range2.max - range2.min);
            range2.min = Gx.panxmin;
          } else if (Gx.panning.xmax + realOffset > Gx.panxmax) {
            range2.min = Gx.panxmax - (range2.max - range2.min);
            range2.max = Gx.panxmax;
          } else {
            range2.min = Gx.panning.xmin + realOffset;
            range2.max = Gx.panning.xmax + realOffset;
          }
        }
      }
      function setupPrompt(plot, promptText, isValid, onSuccess, inputValue, xpos, ypos, callback) {
        var Mx = plot._Mx;
        if (Mx.prompt) {
          throw "Prompt already exists! Can only have one prompt at a time!";
        }
        mx.disableListeners(Mx);
        plot.disable_listeners();
        var realOnSuccess = function(plot2, onSuccess2) {
          return function(value) {
            onSuccess2(value);
            mx.enableListeners(Mx);
            plot2.enable_listeners();
            plot2.refresh();
            if (callback !== void 0) {
              callback();
            }
          };
        };
        var refresh = function() {
          plot.refresh();
        };
        var errorMessageTimeout = 5e3;
        try {
          mx.prompt(
            Mx,
            promptText,
            isValid,
            realOnSuccess(plot, onSuccess),
            refresh,
            inputValue,
            xpos,
            ypos,
            errorMessageTimeout
          );
        } catch (err) {
          console.log("ERROR: Failed to set up prompt due to: " + err);
        }
      }
      function enable_listeners(plot) {
        var Mx = plot._Mx;
        mx.addEventListener(Mx, "mousedown", plot.onmousedown, false);
        mx.addEventListener(Mx, "mousemove", plot.throttledOnMouseMove, false);
        document.addEventListener("mouseup", plot.docMouseUp, false);
        mx.addEventListener(Mx, "mouseup", plot.mouseup, false);
        window.addEventListener("mousedown", plot.dragMouseDownHandler, false);
        window.addEventListener("mousemove", plot.throttledDragOnMouseMove, false);
        window.addEventListener("mouseup", plot.dragMouseUpHandler, false);
        window.addEventListener("wheel", plot.wheelHandler, false);
        window.addEventListener("mousewheel", plot.wheelHandler, false);
        window.addEventListener("DOMMouseScroll", plot.wheelHandler, false);
        window.addEventListener("keypress", plot.onkeypress, false);
      }
      function disable_listeners(plot) {
        var Mx = plot._Mx;
        mx.removeEventListener(Mx, "mousedown", plot.onmousedown, false);
        mx.removeEventListener(
          Mx,
          "mousemove",
          plot.throttledOnMouseMove,
          false
        );
        document.removeEventListener("mouseup", plot.docMouseUp, false);
        mx.removeEventListener(Mx, "mouseup", plot.mouseup, false);
        window.removeEventListener(
          "mousedown",
          plot.dragMouseDownHandler,
          false
        );
        window.removeEventListener(
          "mousemove",
          plot.throttledDragOnMouseMove,
          false
        );
        window.removeEventListener("mouseup", plot.dragMouseUpHandler, false);
        window.removeEventListener("wheel", plot.wheelHandler, false);
        window.removeEventListener("mousewheel", plot.wheelHandler, false);
        window.removeEventListener("DOMMouseScroll", plot.wheelHandler, false);
        window.removeEventListener("keypress", plot.onkeypress, false);
      }
      function display_specs(plot) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var ctx = Mx.canvas.getContext("2d");
        if (Gx.sections !== 0) {
        } else {
          Gx.isec = 0;
        }
        if (Mx.warpbox) {
          var re = pixel_to_real(plot, Mx.warpbox.xo, Mx.warpbox.yo);
          var rwh = pixel_to_real(plot, Mx.warpbox.xl, Mx.warpbox.yl);
          Gx.aretx = re.x;
          Gx.arety = re.y;
          Gx.dretx = rwh.x - re.x;
          Gx.drety = rwh.y - re.y;
        } else {
          Gx.aretx = Gx.retx;
          Gx.arety = Gx.rety;
          Gx.dretx = Gx.retx - Gx.xmrk;
          Gx.drety = Gx.rety - Gx.ymrk;
        }
        if (Gx.cmode === 5 && Gx.iabsc === 1) {
          Gx.iabsc = 2;
        }
        if (Gx.iabsc === 1) {
          var hcb = plot.get_hcb_by_lyrn(0);
          if (hcb) {
            Gx.aretx = Math.round((Gx.aretx - hcb.xstart) / hcb.xdelta);
            Gx.dretx = Math.round(Gx.dretx / hcb.xdelta);
          } else {
            Gx.aretx = 0;
            Gx.dretx = 1;
          }
          if (!Gx.index) {
            Gx.aretx += 1;
          }
        } else if (Gx.iabsc === 2) {
          if (Gx.aretx !== 0) {
            Gx.aretx = 1 / Gx.aretx;
          }
          if (Gx.arety !== 0) {
            Gx.arety = 1 / Gx.arety;
          }
          if (Gx.dretx !== 0) {
            Gx.dretx = 1 / Gx.dretx;
          }
          if (Gx.drety !== 0) {
            Gx.drety = 1 / Gx.drety;
          }
        }
        if (!Gx.show_readout || Mx.widget) {
          return;
        }
        ctx.fillStyle = Mx.bg;
        var iy = Math.floor(Mx.height - 2.5 * Mx.text_h);
        ctx.fillRect(Mx.text_w, iy - 1, 49 * Mx.text_w, iy + 1.5 * Mx.text_h);
        iy = Math.floor(Mx.height - 0.5 * Mx.text_h);
        var k = Math.max(Gx.pr + Mx.text_w, Mx.width - Mx.text_w * 2);
        ctx.fillStyle = Mx.bg;
        ctx.fillRect(k, iy - Mx.text_h, Mx.text_w, Mx.text_h);
        if (Gx.autohide_readout && !plot.mouseOnCanvas && !Gx.panning) {
          return;
        }
        var xval, yval, xdelta, ydelta;
        if (Gx.iabsc === 0 && Gx.ylab === 4) {
          yval = (m.sec2tspec(Gx.arety) + "                ").substring(0, 16);
          ydelta = (m.sec2tspec(Gx.drety, "delta") + "                ").substring(0, 16);
        } else {
          yval = mx.format_g(Gx.arety, 16, 9, true);
          ydelta = mx.format_g(Gx.drety, 16, 9);
        }
        if (Gx.iabsc === 0 && Gx.xlab === 4) {
          xval = (m.sec2tspec(Gx.aretx) + "                ").substring(0, 16);
          xdelta = (m.sec2tspec(Gx.dretx, "delta") + "                ").substring(0, 16);
        } else {
          xval = mx.format_g(Gx.aretx, 16, 9, true);
          xdelta = mx.format_g(Gx.dretx, 16, 9);
        }
        var chara = "y: " + yval + " dy: " + ydelta + " L=" + Mx.level + " " + cxm[Gx.cmode - 1];
        var charb = "x: " + xval + " dx: " + xdelta + " " + cam[Gx.iabsc];
        if (Gx.iabsc === 3) {
          if (Gx.dretx === 0) {
            chara = chara.substr(0, 20) + "sl: Inf             " + chara.substr(40, chara.length);
          } else {
            chara = chara.substr(0, 20) + "sl: " + mx.format_g(Gx.drety / Gx.dretx, 16, 9) + chara.substr(40, chara.length);
          }
        }
        iy = Math.floor(Mx.height - 1.5 * Mx.text_h);
        mx.text(Mx, Mx.text_w, iy, chara);
        iy = Math.floor(Mx.height - 0.5 * Mx.text_h);
        mx.text(Mx, Mx.text_w, iy, charb);
        if (mx.LEGACY_RENDER) {
          if (k < Mx.width) {
            if (Gx.cntrls > 0) {
              mx.text(Mx, k, iy, "C");
            } else {
              mx.text(Mx, k, iy, " ");
            }
          }
        }
        var needsColorBar = Gx.lyr.some(function(lyr) {
          return lyr instanceof Layer2D;
        });
        if (needsColorBar) {
          var x = 0;
          var y = 0;
          var w = 0;
          var h = 0;
          if (Gx.lg_colorbar) {
            var plot_height = Mx.b - Mx.t;
            x = Mx.r + 35;
            y = Mx.t + 1 / 8 * plot_height;
            w = 5 * Mx.text_w;
            h = 3 / 4 * plot_height;
            var ctx = Mx.active_canvas.getContext("2d");
            ctx.strokeStyle = "rgba(124, 123, 121, 0.8)";
            ctx.fillStyle = " rgba(124, 123, 121, 0.8)";
            var colorbar_x = x;
            var colorbar_y = y;
            var colorbar_width = w;
            var colorbar_height = h;
            var button_width = colorbar_width - 2;
            var button_height = button_width / 2;
            var button_x = colorbar_x + (colorbar_width - button_width) / 2;
            var button_y = colorbar_y - 10;
            ctx.beginPath();
            ctx.moveTo(button_x, button_y);
            ctx.lineTo(button_x + button_width, button_y);
            ctx.lineTo(button_x + 1 / 2 * button_width, button_y - button_height);
            ctx.lineTo(button_x, button_y);
            ctx.stroke();
            ctx.fill();
            var button_y_2 = button_y + colorbar_height + 20;
            ctx.beginPath();
            ctx.moveTo(button_x, button_y_2);
            ctx.lineTo(button_x + button_width, button_y_2);
            ctx.lineTo(button_x + 1 / 2 * button_width, button_y_2 + button_height);
            ctx.lineTo(button_x, button_y_2);
            ctx.stroke();
            ctx.fill();
            Gx.cbb_top_x1 = button_x;
            Gx.cbb_top_y1 = button_y;
            Gx.cbb_bot_x1 = button_x;
            Gx.cbb_bot_y1 = button_y_2;
            Gx.cbb_width = button_width;
            Gx.cbb_height = button_height;
          } else {
            x = 49 * Mx.text_w - 3;
            y = Mx.height - Mx.text_h * 2.5;
            w = Mx.text_w;
            h = Mx.text_h * 2;
          }
          mx.colorbar(Mx, x, y, w, h);
        }
        if (Gx.p_cuts && Gx.lyr.length === 1 && Gx.lyr[0].hcb["class"] === 2) {
          draw_pcut_y(plot);
          draw_pcut_x(plot);
        }
      }
      function scale_base(plot, mode, xxmin, xxmax, xlab, ylab) {
        const Mx = plot._Mx;
        const Gx = plot._Gx;
        Gx.panxmin = void 0;
        Gx.panxmax = void 0;
        Gx.panymin = void 0;
        Gx.panymax = void 0;
        let xmin = xxmin;
        let xmax = xxmax;
        const noxmin = xmin === void 0;
        const noxmax = xmax === void 0;
        if (Gx.lyr.length === 0) {
          Gx.panxmin = -1;
          Gx.panxmax = 1;
          Gx.panymin = -1;
          Gx.panymax = 1;
        } else {
          if (xlab === void 0) {
            Gx.xlab = Gx.lyr[0].xlab;
          }
          if (ylab === void 0) {
            Gx.ylab = Gx.lyr[0].ylab;
          }
          for (var n = 0; n < Gx.lyr.length; n++) {
            if (Gx.lyr[n].display === false) {
              continue;
            }
            if (noxmin) {
              xmin = Gx.lyr[n].xmin;
            } else {
              xmin = xxmin;
            }
            if (noxmax) {
              xmax = Gx.lyr[n].xmax;
            } else {
              xmax = xxmax;
            }
            if (Gx.xlab !== Gx.lyr[n].xlab) {
              Gx.xlab = 0;
            }
            if (Gx.ylab !== Gx.lyr[n].ylab) {
              Gx.ylab = 0;
            }
            let lyr_bnds = Gx.lyr[n].get_pan_bounds();
            set_panbounds(plot, lyr_bnds);
          }
        }
        var xran = Gx.panxmax - Gx.panxmin;
        if (xran < 0) {
          Gx.panxmax = Gx.panxmin;
          Gx.panxmin = Gx.panxmax + xran;
          xran = -xran;
        }
        if (xran <= 1e-20) {
          Gx.panxmin = Gx.panxmin - 1;
          Gx.panxmax = Gx.panxmax + 1;
        }
        xran = Gx.panxmax - Gx.panxmin;
        Gx.panxmin -= m.pad(xran, Gx.panxpad);
        Gx.panxmax += m.pad(xran, Gx.panxpad);
        if ((Gx.autox & 1) !== 0 && noxmin) {
          Mx.stk[0].xmin = Gx.panxmin;
        }
        if ((Gx.autox & 2) !== 0 && noxmax) {
          Mx.stk[0].xmax = Gx.panxmax;
          if (!(Gx.all || Gx.xdata)) {
            for (var n = 0; n < Gx.lyr.length; n++) {
              if (Gx.lyr[n].display === false) {
                continue;
              }
              xmax = Math.min(Gx.lyr[n].xmax, Mx.stk[0].xmax);
              var dpts = Math.abs((xmax - Gx.lyr[n].xmin) / Gx.lyr[n].xdelta) - Gx.bufmax + 1;
              if (dpts > 0) {
                Mx.stk[0].xmax = xmax - dpts * Math.abs(Gx.lyr[n].xdelta);
              }
            }
          }
        }
        if ((Gx.autoy & 1) !== 0) {
          Mx.stk[0].ymin = Gx.panymin;
          for (var i = 0; i < Mx.stk.length; i++) {
            if (Mx.stk[i].ymin === void 0) {
              Mx.stk[i].ymin = Gx.panymin;
            }
          }
        }
        if ((Gx.autoy & 2) !== 0) {
          Mx.stk[0].ymax = Gx.panymax;
          for (var j = 0; j < Mx.stk.length; j++) {
            if (Mx.stk[j].ymax === void 0) {
              Mx.stk[j].ymax = Gx.panymax;
            }
          }
        }
        if (Gx.panymin !== void 0 && Gx.panymax !== void 0) {
          var yran = Gx.panymax - Gx.panymin;
          Gx.panymin -= m.pad(yran, Gx.panypad);
          Gx.panymax += m.pad(yran, Gx.panypad);
        }
      }
      function set_panbounds(plot, {
        xmin,
        xmax,
        ymin,
        ymax
      }) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        if (xmin !== void 0) {
          if (Gx.panxmin === void 0) {
            Gx.panxmin = xmin;
          } else {
            Gx.panxmin = Math.min(Gx.panxmin, xmin);
          }
        }
        if (xmax !== void 0) {
          if (Gx.panxmax === void 0) {
            Gx.panxmax = xmax;
          } else {
            Gx.panxmax = Math.max(Gx.panxmax, xmax);
          }
        }
        if (ymin !== void 0) {
          if (Gx.panymin === void 0) {
            Gx.panymin = ymin;
          } else {
            Gx.panymin = Math.min(Gx.panymin, ymin);
          }
        }
        if (ymax !== void 0) {
          if (Gx.panymax === void 0) {
            Gx.panymax = ymax;
          } else {
            Gx.panymax = Math.max(Gx.panymax, ymax);
          }
        }
      }
      function pixel_to_real(plot, xpos, ypos) {
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var ret = mx.pixel_to_real(Mx, xpos, ypos);
        if (Gx.index) {
          ret.x = ret.x * Gx.xdelta;
        }
        return ret;
      }
      function coordsInRectangle(x, y, rect_x, rect_y, rect_width, rect_height) {
        return x >= rect_x && x <= rect_x + rect_width && y >= rect_y && y <= rect_y + rect_height;
      }
      function coordsInTriangle(x, y, tri_x1, tri_y1, tri_x2, tri_y2, tri_x3, tri_y3) {
        var v0 = [tri_x3 - tri_x1, tri_y3 - tri_y1];
        var v1 = [tri_x2 - tri_x1, tri_y2 - tri_y1];
        var v2 = [x - tri_x1, y - tri_y1];
        var dot00 = v0[0] * v0[0] + v0[1] * v0[1];
        var dot01 = v0[0] * v1[0] + v0[1] * v1[1];
        var dot02 = v0[0] * v2[0] + v0[1] * v2[1];
        var dot11 = v1[0] * v1[0] + v1[1] * v1[1];
        var dot12 = v1[0] * v2[0] + v1[1] * v2[1];
        var inv_denom = 1 / (dot00 * dot11 - dot01 * dot01);
        var u = (dot11 * dot02 - dot01 * dot12) * inv_denom;
        var v = (dot00 * dot12 - dot01 * dot02) * inv_denom;
        return u >= 0 && v >= 0 && u + v < 1;
      }
      function inPanRegion(plot, coord) {
        var inPanRegion2 = false;
        var Gx = plot._Gx;
        var Mx = plot._Mx;
        var x = 0;
        var y = 0;
        if (coord === void 0) {
          x = Mx.xpos;
          y = Mx.ypos;
          if (!plot.mouseOnCanvas) {
            return false;
          }
        } else {
          x = coord.x;
          y = coord.y;
        }
        var command = " ";
        if (!Gx.pan) {
          return false;
        }
        var outside_right_border = x > Mx.r;
        var above_top_border = y <= Gx.pt + Gx.pthk + 2;
        var below_bottom_border = y > Gx.pt - 2;
        var between_top_and_bottom = y >= Mx.t && y <= Mx.b;
        var between_left_and_right = x >= Gx.pl && x <= Gx.pr;
        var has_bottom_scrollbar = Gx.show_readout || Gx.x_scrollbar_location === "bottom";
        if (outside_right_border && between_top_and_bottom) {
          command = "YPAN";
          if (Gx.lg_colorbar && Gx.lyr[0].hcb["class"] === 2) {
            var right_of_colorbar = x > Mx.r + 100;
            if (right_of_colorbar) {
              inPanRegion2 = true;
            } else {
              inPanRegion2 = false;
            }
          } else {
            Mx.xpos = Gx.pyl + m.trunc(Gx.pthk / 2);
            inPanRegion2 = true;
          }
        } else if (has_bottom_scrollbar && between_left_and_right && below_bottom_border) {
          command = "XPAN";
          Mx.ypos = Gx.pt + m.trunc(Gx.pthk / 2);
          inPanRegion2 = true;
        } else if (!has_bottom_scrollbar && between_left_and_right && above_top_border) {
          command = "XPAN";
          Mx.ypos = Gx.pt + m.trunc(Gx.pthk / 2);
          inPanRegion2 = true;
        }
        return {
          inPanRegion: inPanRegion2,
          command
        };
      }
      function inPanCenterRegion(plot) {
        var inCenterRegion = false;
        var Mx = plot._Mx;
        var x = Mx.xpos;
        var y = Mx.ypos;
        var th = Mx.text_h;
        var tw = Mx.text_w;
        var command = " ";
        if (x < Mx.l - tw && y <= Mx.b && y >= Mx.t) {
          command = "YCENTER";
          inCenterRegion = true;
        } else if (y > Mx.b + m.trunc(0.5 * tw) && y <= Mx.b + m.trunc(m.trunc(3 * th) / 2) && x >= Mx.l && x <= Mx.r) {
          command = "XCENTER";
          inCenterRegion = true;
        }
        return {
          inCenterRegion,
          command
        };
      }
      function onScrollbar(position, scrollbar) {
        var s1;
        var sw;
        var s;
        if (scrollbar.origin & 1) {
          s = position.x - scrollbar.x;
          if (scrollbar.origin & 2) {
            s = scrollbar.w - s;
          }
        } else {
          s = position.y - scrollbar.y;
          if (scrollbar.origin <= 2) {
            s = scrollbar.h - s;
          }
        }
        var scrollReal2PixOut = mx.scroll_real2pix(scrollbar);
        s1 = scrollReal2PixOut.s1;
        sw = scrollReal2PixOut.sw;
        if (s >= s1 && s <= s1 + sw) {
          return true;
        } else {
          return false;
        }
      }
      function middleClickScrollMenuAction(plot, action, direction) {
        var Mx = plot._Mx;
        var scrollbar;
        if (direction === "XPAN") {
          scrollbar = Mx.scrollbar_x;
        } else if (direction === "YPAN") {
          scrollbar = Mx.scrollbar_y;
        }
        scrollbar.action = action;
        scrollbar.step = 0.1 * scrollbar.srange;
        scrollbar.page = 9 * scrollbar.step;
        scrollbar.scale = 2;
        mx.scroll(Mx, scrollbar, mx.XW_COMMAND, void 0, scrollbar);
        updateViewbox(
          plot,
          scrollbar.smin,
          scrollbar.smin + scrollbar.srange,
          direction.slice(0, 1)
        );
        plot.inPan = true;
        var evt = document.createEvent("Event");
        if (direction === "XPAN") {
          evt.initEvent("xpan", true, true);
        } else if (direction === "YPAN") {
          evt.initEvent("ypan", true, true);
        }
        evt.level = Mx.level;
        evt.xmin = Mx.stk[Mx.level].xmin;
        evt.ymin = Mx.stk[Mx.level].ymin;
        evt.xmax = Mx.stk[Mx.level].xmax;
        evt.ymax = Mx.stk[Mx.level].ymax;
        mx.dispatchEvent(Mx, evt);
        plot.inPan = false;
      }
      function updateViewbox(plot, newMin, newMax, axis) {
        var Mx = plot._Mx;
        var Gx = plot._Gx;
        var k = Mx.level;
        if (axis === "X") {
          var xmin = newMin;
          var xmax = newMax;
          if (Mx.stk[k].xmin !== xmin || Mx.stk[k].xmax !== xmax) {
            Mx.stk[k].xmin = xmin;
            Mx.stk[k].xmax = xmax;
            if (!Gx.xdata && Mx.level === 1) {
              Gx.xmin = Mx.stk[1].xmin;
              Gx.xmax = Mx.stk[1].xmax;
            }
            plot.refresh();
          }
        } else if (axis === "Y") {
          var ymin = newMin;
          var ymax = newMax;
          if (ymin !== Mx.stk[k].ymin || ymax !== Mx.stk[k].ymax) {
            Mx.stk[k].ymin = ymin;
            Mx.stk[k].ymax = ymax;
            if (Gx.cmode === Gx.basemode && Mx.level === 1) {
              Gx.ymin = Math.min(Gx.ymin, ymin);
              Gx.ymax = Math.max(Gx.ymax, ymax);
            }
            plot.refresh();
          }
        }
      }
      sigplot2.Plot = Plot;
      sigplot2.plugins = {
        AccordionPlugin,
        AnnotationPlugin,
        BoxesPlugin,
        PlaybackControlsPlugin,
        SliderPlugin
      };
      module.exports = sigplot2;
    })();
  }
});

// src/widget.js
var import_sigplot = __toESM(require_sigplot());
function render({ model, el }) {
  const container = document.createElement("div");
  container.style.width = "100%";
  container.style.minHeight = "350px";
  container.style.height = "350px";
  container.style.position = "relative";
  container.style.display = "block";
  el.appendChild(container);
  container.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  let plot = null;
  let observer = null;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      plot = new import_sigplot.default.Plot(container, model.get("plot_options"));
      plot.checkresize();
      captureScreenshot();
      observer = new ResizeObserver(() => {
        plot.checkresize();
      });
      observer.observe(container);
      handleCommand();
    });
  });
  let screenshotTimer = null;
  function captureScreenshot() {
    if (screenshotTimer) clearTimeout(screenshotTimer);
    screenshotTimer = setTimeout(() => {
      if (!plot || !plot._Mx || !plot._Mx.active_canvas) return;
      try {
        const canvas = plot._Mx.active_canvas;
        canvas.toBlob((blob) => {
          if (!blob) return;
          blob.arrayBuffer().then((buf) => {
            model.set("_screenshot", new DataView(buf));
            model.save_changes();
          });
        }, "image/png");
      } catch (e) {
      }
    }, 500);
  }
  function handleCommand() {
    if (!plot) return;
    const cmd = model.get("command_and_arguments");
    if (!cmd || !cmd.command) return;
    const command = cmd.command;
    const args = [...cmd.arguments || []];
    if (command === "overlay_array" && args[0]) {
      if (args[0].buffer) {
        args[0] = new Float32Array(args[0].buffer);
      } else if (args[0] instanceof ArrayBuffer) {
        args[0] = new Float32Array(args[0]);
      }
      plot[command].apply(plot, args);
      captureScreenshot();
    } else if (command === "overlay_href") {
      const hrefData = model.get("href_data");
      if (hrefData && hrefData.byteLength > 0) {
        const filename = args[0];
        const blob = new Blob([hrefData], { type: "application/octet-stream" });
        const blobUrl = URL.createObjectURL(blob);
        args[0] = blobUrl + "#" + filename;
        plot.overlay_href.apply(plot, args);
        captureScreenshot();
      }
    } else if (typeof plot[command] === "function") {
      plot[command].apply(plot, args);
      captureScreenshot();
    }
  }
  model.on("change:command_and_arguments", handleCommand);
  model.on("change:progress", () => {
    const progress = model.get("progress");
    console.debug("jupyter-sigplot download progress:", progress);
  });
  model.on("change:done", () => {
    if (model.get("done")) {
      console.debug("jupyter-sigplot: plot done");
    }
  });
  return () => {
    if (observer) observer.disconnect();
  };
}
var widget_default = { render };
export {
  widget_default as default
};
/*! Bundled license information:

sigplot/js/common.js:
  (**
   * @license
   * File: common.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *
   *)

sigfile/dist/sigfile.js:
  (**
   * @license apache-2.0
   * @file util.src
   * Copyright (c) 2012-2020, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigFile.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)
  (**
   * @license apache-2.0
   * @file bluefile.src
   * Copyright (c) 2012-2020, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigFile.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)
  (**
   * @license
   * File: matfile.src
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/m.js:
  (**
   * @license
   * File: m.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/CanvasInput.js:
  (**
   * @license
   * File: CanvasInput.js
   *  CanvasInput v1.0.10
   *  http://goldfirestudios.com/blog/108/CanvasInput-HTML5-Canvas-Text-Input
   *
   *  (c) 2013, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  (c) 2013, Axios, Inc.
   *  Modifications made by Axios, Inc.
   *  axiosengineering.com
   *
   *  MIT License
   *)

sigplot/js/mx.js:
  (**
   * @license
   * File: mx.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.layer1d.js:
  (**
   * @license
   * File: sigplot.layer1d.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.layer2d.js:
  (**
   * @license
   * File: sigplot.layer2d.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License
   *)

sigplot/js/sigplot.layer1dSDS.js:
  (**
   * @license
   * File: sigplot.layer1d.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.layer2dSDS.js:
  (**
   * @license
   * File: sigplot.layer2dSDS.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License
   *)

sigplot/js/sigplot.plugin.js:
  (**
   * @license
   * File: sigplot.plugin.js
   * Copyright (c) 2012-2019, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.accordion.js:
  (**
   * @license
   * File: sigplot.accordion.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.annotations.js:
  (**
   * @license
   * File: sigplot.annotations.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.boxes.js:
  (**
   * @license
   * File: sigplot.boxes.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.playback.js:
  (**
   * @license
   * File: sigplot.playback.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.slider.js:
  (**
   * @license
   * File: sigplot.slider.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)

sigplot/js/sigplot.js:
  (**
   * @license
   * File: sigplot.js
   * Copyright (c) 2012-2017, LGS Innovations Inc., All rights reserved.
   *
   * This file is part of SigPlot.
   *
   * Licensed to the LGS Innovations (LGS) under one
   * or more contributor license agreements.  See the NOTICE file
   * distributed with this work for additional information
   * regarding copyright ownership.  LGS licenses this file
   * to you under the Apache License, Version 2.0 (the
   * "License"); you may not use this file except in compliance
   * with the License.  You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing,
   * software distributed under the License is distributed on an
   * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
   * KIND, either express or implied.  See the License for the
   * specific language governing permissions and limitations
   * under the License.
   *)
*/
