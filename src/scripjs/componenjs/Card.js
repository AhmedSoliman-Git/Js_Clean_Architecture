"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Card = void 0;
var _ProductType = require("../utils/ProductType");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Card = exports.Card = /*#__PURE__*/function () {
  function Card() {
    _classCallCheck(this, Card);
    _defineProperty(this, "_template", void 0);
    this._template = document.getElementById("card_temp");
  }
  return _createClass(Card, [{
    key: "createCard",
    value: function createCard(product) {
      var content = document.importNode(this._template.content, true);
      var element = content.firstElementChild;
      element.id = String(product.id);
      element.querySelector(".card_id").textContent = "ID CODE : " + String(product.id);
      element.querySelector(".card_title").innerHTML = product.title;
      element.querySelector("img").src = product.category.image;
      element.querySelector(".card_price").textContent = "Price " + String(product.price) + "$";
      element.querySelector(".card_category").innerHTML = product.category.name == "QueryreteFailedError" ? "Not categored" : product.category.name;
      element.querySelector(".quantity").innerHTML = String(product.quantity);
      return element;
    }
  }]);
}();