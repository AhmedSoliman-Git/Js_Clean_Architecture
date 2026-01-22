"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.projectState = void 0;
var _ProjectRule = require("../utils/ProjectRule.js");
var _ProductType = require("../utils/ProductType.js");
var _Card = require("../components/Card.js");
var _ProjectListener = require("./ProjectListener.js");
var _ProjectState;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var ProjectState = /*#__PURE__*/function () {
  function ProjectState() {
    _classCallCheck(this, ProjectState);
    _defineProperty(this, "_cards", []);
  }
  return _createClass(ProjectState, [{
    key: "getItems",
    value: function () {
      var _getItems = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(father) {
        var _this = this;
        var finalData;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return this.FetchData();
            case 1:
              finalData = _context.v;
              this.setLocalStorage(finalData);
              finalData.forEach(function (item) {
                item.quantity = 0;
                var card = _this.cardFactory().createCard(item);
                father.append(card);
                var btn = card.querySelector(".add_item");
                var decreaseButton = card.querySelector(".clear_item");
                var quantity = card.querySelector(".quantity");
                _ProjectListener.productStore.subscribe(function () {
                  quantity.textContent = item.quantity.toString();
                });
                _this.defineButton(btn, finalData, item.id, "increase");
                _this.defineButton(decreaseButton, finalData, item.id, "decrease");
              });
            case 2:
              return _context.a(2);
          }
        }, _callee, this);
      }));
      function getItems(_x) {
        return _getItems.apply(this, arguments);
      }
      return getItems;
    }()
  }, {
    key: "cardFactory",
    value: function cardFactory() {
      var card = new _Card.Card();
      return card;
    }
  }, {
    key: "addItem",
    value: function addItem(products, product_id) {
      console.log(products);
      var item = products.find(function (el) {
        return el.id == product_id;
      });
      if (!item) return;else if (item) item.quantity++;
      _ProjectListener.productStore.notify();
    }
  }, {
    key: "decreaseItem",
    value: function decreaseItem(products, product_id) {
      console.log(products);
      var item = products.find(function (el) {
        return el.id == product_id;
      });
      if (!item) return;else if (item.quantity > 0) item.quantity--;else if (item.quantity === 0) return;
      _ProjectListener.productStore.notify();
    }
  }, {
    key: "defineButton",
    value: function defineButton(btn, data, itemId, type) {
      var _this2 = this;
      if (type == "decrease") {
        btn.addEventListener("click", function () {
          _this2.decreaseItem(data, itemId);
        });
      } else {
        btn.addEventListener("click", function () {
          _this2.addItem(data, itemId);
        });
      }
    }
  }, {
    key: "FetchData",
    value: function () {
      var _FetchData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var response, data, finalData;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return fetch("https://api.escuelajs.co/api/v1/products");
            case 1:
              response = _context2.v;
              _context2.n = 2;
              return response.json();
            case 2:
              data = _context2.v;
              this._cards.push(data);
              finalData = this._cards.flat();
              return _context2.a(2, finalData);
          }
        }, _callee2, this);
      }));
      function FetchData() {
        return _FetchData.apply(this, arguments);
      }
      return FetchData;
    }()
  }, {
    key: "setLocalStorage",
    value: function setLocalStorage(data) {
      window.localStorage.setItem("data", JSON.stringify(data));
    }
  }, {
    key: "getLocalStorageData",
    value: function getLocalStorageData() {
      var data = JSON.parse(window.localStorage.getItem("data"));
      return data;
    }
  }], [{
    key: "_getInstance",
    value: function _getInstance() {
      if (!this._instance) {
        this._instance = new ProjectState();
        return new ProjectState();
      }
      return this._instance;
    }
  }]);
}();
_ProjectState = ProjectState;
_defineProperty(ProjectState, "_instance", void 0);
var projectState = exports.projectState = ProjectState._getInstance();