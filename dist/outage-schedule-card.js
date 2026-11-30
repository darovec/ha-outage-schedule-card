const Co = [
  "show_today",
  "show_tomorrow",
  "show_totals",
  "show_intervals",
  "show_current_time",
  "show_countdown",
  "show_grid_status"
];
function ga(n) {
  if (!/^calendar\.[a-z0-9_]+$/.test(n?.calendar) || typeof n.calendar != "string")
    throw new Error("calendar: expected a calendar entity ID");
  const t = {
    ...Object.fromEntries(Co.map((r) => [r, !0])),
    refresh_interval: 300,
    language: "auto",
    grid_on_state: "on",
    ...n
  };
  for (const r of Co)
    if (typeof t[r] != "boolean")
      throw new Error(`${r}: expected a boolean`);
  if (t.title !== void 0 && typeof t.title != "string")
    throw new Error("title: expected a string");
  for (const [r, o] of [
    ["grid_sensor", /^binary_sensor\.[a-z0-9_]+$/],
    ["publication_today_sensor", /^(sensor|binary_sensor)\.[a-z0-9_]+$/],
    ["publication_tomorrow_sensor", /^(sensor|binary_sensor)\.[a-z0-9_]+$/]
  ]) {
    const i = t[r];
    if (i !== void 0 && (typeof i != "string" || !o.test(i)))
      throw new Error(`${r}: expected an entity ID`);
  }
  if (!["on", "off"].includes(t.grid_on_state))
    throw new Error("grid_on_state: expected on or off");
  if (!["auto", "en", "uk", "ru"].includes(t.language))
    throw new Error("language: expected auto, en, uk or ru");
  if (!Number.isSafeInteger(t.refresh_interval) || t.refresh_interval < 1 || t.refresh_interval > 2147483)
    throw new Error(
      "refresh_interval: expected a positive number of whole seconds within the browser timer range"
    );
  if (t.publication_time_zone !== void 0) {
    if (typeof t.publication_time_zone != "string")
      throw new Error("publication_time_zone: expected a time zone");
    new Intl.DateTimeFormat("en", {
      timeZone: t.publication_time_zone
    });
  }
  const e = xr(n.publication_states);
  return t.todayMapping = xr(n.publication_today_states, e), t.tomorrowMapping = xr(
    n.publication_tomorrow_states,
    e
  ), t;
}
function xr(n, t = {
  published: ["published", "no_outages"],
  unpublished: ["unpublished"]
}) {
  if (n !== void 0 && (!n || typeof n != "object" || Array.isArray(n)))
    throw new Error("publication states: expected a mapping");
  const e = {};
  for (const r of ["published", "unpublished"]) {
    const o = n?.[r] ?? t[r];
    if (!Array.isArray(o) || o.some((i) => typeof i != "string" || !i))
      throw new Error(`publication states.${r}: expected a list of states`);
    e[r] = [...o];
  }
  if (e.published.some((r) => e.unpublished.includes(r)))
    throw new Error("publication states: overlapping mappings");
  return e;
}
class l extends Array {
  constructor(t, e) {
    if (super(t), this.sign = e, Object.setPrototypeOf(this, l.prototype), t > l.__kMaxLength) throw new RangeError("Maximum BigInt size exceeded");
  }
  static BigInt(t) {
    var e = Math.floor, r = Number.isFinite;
    if (typeof t == "number") {
      if (t === 0) return l.__zero();
      if (l.__isOneDigitInt(t)) return 0 > t ? l.__oneDigit(-t, !0) : l.__oneDigit(t, !1);
      if (!r(t) || e(t) !== t) throw new RangeError("The number " + t + " cannot be converted to BigInt because it is not an integer");
      return l.__fromDouble(t);
    }
    if (typeof t == "string") {
      const o = l.__fromString(t);
      if (o === null) throw new SyntaxError("Cannot convert " + t + " to a BigInt");
      return o;
    }
    if (typeof t == "boolean") return t === !0 ? l.__oneDigit(1, !1) : l.__zero();
    if (typeof t == "object") {
      if (t.constructor === l) return t;
      const o = l.__toPrimitive(t);
      return l.BigInt(o);
    }
    throw new TypeError("Cannot convert " + t + " to a BigInt");
  }
  toDebugString() {
    const t = ["BigInt["];
    for (const e of this) t.push((e && (e >>> 0).toString(16)) + ", ");
    return t.push("]"), t.join("");
  }
  toString(t = 10) {
    if (2 > t || 36 < t) throw new RangeError("toString() radix argument must be between 2 and 36");
    return this.length === 0 ? "0" : (t & t - 1) == 0 ? l.__toStringBasePowerOfTwo(this, t) : l.__toStringGeneric(this, t, !1);
  }
  valueOf() {
    throw new Error("Convert JSBI instances to native numbers using `toNumber`.");
  }
  static toNumber(t) {
    const e = t.length;
    if (e === 0) return 0;
    if (e === 1) {
      const w = t.__unsignedDigit(0);
      return t.sign ? -w : w;
    }
    const r = t.__digit(e - 1), o = l.__clz30(r), i = 30 * e - o;
    if (1024 < i) return t.sign ? -1 / 0 : 1 / 0;
    let a = i - 1, s = r, c = e - 1;
    const u = o + 3;
    let d = u === 32 ? 0 : s << u;
    d >>>= 12;
    const m = u - 12;
    let f = 12 <= u ? 0 : s << 20 + u, g = 20 + u;
    for (0 < m && 0 < c && (c--, s = t.__digit(c), d |= s >>> 30 - m, f = s << m + 2, g = m + 2); 0 < g && 0 < c; ) c--, s = t.__digit(c), f |= 30 <= g ? s << g - 30 : s >>> 30 - g, g -= 30;
    const y = l.__decideRounding(t, g, c, s);
    if ((y === 1 || y === 0 && (1 & f) == 1) && (f = f + 1 >>> 0, f === 0 && (d++, d >>> 20 != 0 && (d = 0, a++, 1023 < a)))) return t.sign ? -1 / 0 : 1 / 0;
    const p = t.sign ? -2147483648 : 0;
    return a = a + 1023 << 20, l.__kBitConversionInts[l.__kBitConversionIntHigh] = p | a | d, l.__kBitConversionInts[l.__kBitConversionIntLow] = f, l.__kBitConversionDouble[0];
  }
  static unaryMinus(t) {
    if (t.length === 0) return t;
    const e = t.__copy();
    return e.sign = !t.sign, e;
  }
  static bitwiseNot(t) {
    return t.sign ? l.__absoluteSubOne(t).__trim() : l.__absoluteAddOne(t, !0);
  }
  static exponentiate(t, e) {
    if (e.sign) throw new RangeError("Exponent must be positive");
    if (e.length === 0) return l.__oneDigit(1, !1);
    if (t.length === 0) return t;
    if (t.length === 1 && t.__digit(0) === 1) return t.sign && (1 & e.__digit(0)) == 0 ? l.unaryMinus(t) : t;
    if (1 < e.length) throw new RangeError("BigInt too big");
    let r = e.__unsignedDigit(0);
    if (r === 1) return t;
    if (r >= l.__kMaxLengthBits) throw new RangeError("BigInt too big");
    if (t.length === 1 && t.__digit(0) === 2) {
      const a = 1 + (0 | r / 30), s = t.sign && (1 & r) != 0, c = new l(a, s);
      c.__initializeDigits();
      const u = 1 << r % 30;
      return c.__setDigit(a - 1, u), c;
    }
    let o = null, i = t;
    for ((1 & r) != 0 && (o = t), r >>= 1; r !== 0; r >>= 1) i = l.multiply(i, i), (1 & r) != 0 && (o === null ? o = i : o = l.multiply(o, i));
    return o;
  }
  static multiply(t, e) {
    if (t.length === 0) return t;
    if (e.length === 0) return e;
    let r = t.length + e.length;
    30 <= t.__clzmsd() + e.__clzmsd() && r--;
    const o = new l(r, t.sign !== e.sign);
    o.__initializeDigits();
    for (let i = 0; i < t.length; i++) l.__multiplyAccumulate(e, t.__digit(i), o, i);
    return o.__trim();
  }
  static divide(t, e) {
    if (e.length === 0) throw new RangeError("Division by zero");
    if (0 > l.__absoluteCompare(t, e)) return l.__zero();
    const r = t.sign !== e.sign, o = e.__unsignedDigit(0);
    let i;
    if (e.length === 1 && 32767 >= o) {
      if (o === 1) return r === t.sign ? t : l.unaryMinus(t);
      i = l.__absoluteDivSmall(t, o, null);
    } else i = l.__absoluteDivLarge(t, e, !0, !1);
    return i.sign = r, i.__trim();
  }
  static remainder(t, e) {
    if (e.length === 0) throw new RangeError("Division by zero");
    if (0 > l.__absoluteCompare(t, e)) return t;
    const r = e.__unsignedDigit(0);
    if (e.length === 1 && 32767 >= r) {
      if (r === 1) return l.__zero();
      const i = l.__absoluteModSmall(t, r);
      return i === 0 ? l.__zero() : l.__oneDigit(i, t.sign);
    }
    const o = l.__absoluteDivLarge(t, e, !1, !0);
    return o.sign = t.sign, o.__trim();
  }
  static add(t, e) {
    const r = t.sign;
    return r === e.sign ? l.__absoluteAdd(t, e, r) : 0 <= l.__absoluteCompare(t, e) ? l.__absoluteSub(t, e, r) : l.__absoluteSub(e, t, !r);
  }
  static subtract(t, e) {
    const r = t.sign;
    return r === e.sign ? 0 <= l.__absoluteCompare(t, e) ? l.__absoluteSub(t, e, r) : l.__absoluteSub(e, t, !r) : l.__absoluteAdd(t, e, r);
  }
  static leftShift(t, e) {
    return e.length === 0 || t.length === 0 ? t : e.sign ? l.__rightShiftByAbsolute(t, e) : l.__leftShiftByAbsolute(t, e);
  }
  static signedRightShift(t, e) {
    return e.length === 0 || t.length === 0 ? t : e.sign ? l.__leftShiftByAbsolute(t, e) : l.__rightShiftByAbsolute(t, e);
  }
  static unsignedRightShift() {
    throw new TypeError("BigInts have no unsigned right shift; use >> instead");
  }
  static lessThan(t, e) {
    return 0 > l.__compareToBigInt(t, e);
  }
  static lessThanOrEqual(t, e) {
    return 0 >= l.__compareToBigInt(t, e);
  }
  static greaterThan(t, e) {
    return 0 < l.__compareToBigInt(t, e);
  }
  static greaterThanOrEqual(t, e) {
    return 0 <= l.__compareToBigInt(t, e);
  }
  static equal(t, e) {
    if (t.sign !== e.sign || t.length !== e.length) return !1;
    for (let r = 0; r < t.length; r++) if (t.__digit(r) !== e.__digit(r)) return !1;
    return !0;
  }
  static notEqual(t, e) {
    return !l.equal(t, e);
  }
  static bitwiseAnd(t, e) {
    var r = Math.max;
    if (!t.sign && !e.sign) return l.__absoluteAnd(t, e).__trim();
    if (t.sign && e.sign) {
      const o = r(t.length, e.length) + 1;
      let i = l.__absoluteSubOne(t, o);
      const a = l.__absoluteSubOne(e);
      return i = l.__absoluteOr(i, a, i), l.__absoluteAddOne(i, !0, i).__trim();
    }
    return t.sign && ([t, e] = [e, t]), l.__absoluteAndNot(t, l.__absoluteSubOne(e)).__trim();
  }
  static bitwiseXor(t, e) {
    var r = Math.max;
    if (!t.sign && !e.sign) return l.__absoluteXor(t, e).__trim();
    if (t.sign && e.sign) {
      const a = r(t.length, e.length), s = l.__absoluteSubOne(t, a), c = l.__absoluteSubOne(e);
      return l.__absoluteXor(s, c, s).__trim();
    }
    const o = r(t.length, e.length) + 1;
    t.sign && ([t, e] = [e, t]);
    let i = l.__absoluteSubOne(e, o);
    return i = l.__absoluteXor(i, t, i), l.__absoluteAddOne(i, !0, i).__trim();
  }
  static bitwiseOr(t, e) {
    var r = Math.max;
    const o = r(t.length, e.length);
    if (!t.sign && !e.sign) return l.__absoluteOr(t, e).__trim();
    if (t.sign && e.sign) {
      let a = l.__absoluteSubOne(t, o);
      const s = l.__absoluteSubOne(e);
      return a = l.__absoluteAnd(a, s, a), l.__absoluteAddOne(a, !0, a).__trim();
    }
    t.sign && ([t, e] = [e, t]);
    let i = l.__absoluteSubOne(e, o);
    return i = l.__absoluteAndNot(i, t, i), l.__absoluteAddOne(i, !0, i).__trim();
  }
  static asIntN(t, e) {
    var r = Math.floor;
    if (e.length === 0) return e;
    if (t = r(t), 0 > t) throw new RangeError("Invalid value: not (convertible to) a safe integer");
    if (t === 0) return l.__zero();
    if (t >= l.__kMaxLengthBits) return e;
    const o = 0 | (t + 29) / 30;
    if (e.length < o) return e;
    const i = e.__unsignedDigit(o - 1), a = 1 << (t - 1) % 30;
    if (e.length === o && i < a) return e;
    if ((i & a) !== a) return l.__truncateToNBits(t, e);
    if (!e.sign) return l.__truncateAndSubFromPowerOfTwo(t, e, !0);
    if ((i & a - 1) == 0) {
      for (let s = o - 2; 0 <= s; s--) if (e.__digit(s) !== 0) return l.__truncateAndSubFromPowerOfTwo(t, e, !1);
      return e.length === o && i === a ? e : l.__truncateToNBits(t, e);
    }
    return l.__truncateAndSubFromPowerOfTwo(t, e, !1);
  }
  static asUintN(t, e) {
    var r = Math.floor;
    if (e.length === 0) return e;
    if (t = r(t), 0 > t) throw new RangeError("Invalid value: not (convertible to) a safe integer");
    if (t === 0) return l.__zero();
    if (e.sign) {
      if (t > l.__kMaxLengthBits) throw new RangeError("BigInt too big");
      return l.__truncateAndSubFromPowerOfTwo(t, e, !1);
    }
    if (t >= l.__kMaxLengthBits) return e;
    const o = 0 | (t + 29) / 30;
    if (e.length < o) return e;
    const i = t % 30;
    return e.length == o && (i === 0 || !(e.__digit(o - 1) >>> i)) ? e : l.__truncateToNBits(t, e);
  }
  static ADD(t, e) {
    if (t = l.__toPrimitive(t), e = l.__toPrimitive(e), typeof t == "string") return typeof e != "string" && (e = e.toString()), t + e;
    if (typeof e == "string") return t.toString() + e;
    if (t = l.__toNumeric(t), e = l.__toNumeric(e), l.__isBigInt(t) && l.__isBigInt(e)) return l.add(t, e);
    if (typeof t == "number" && typeof e == "number") return t + e;
    throw new TypeError("Cannot mix BigInt and other types, use explicit conversions");
  }
  static LT(t, e) {
    return l.__compare(t, e, 0);
  }
  static LE(t, e) {
    return l.__compare(t, e, 1);
  }
  static GT(t, e) {
    return l.__compare(t, e, 2);
  }
  static GE(t, e) {
    return l.__compare(t, e, 3);
  }
  static EQ(t, e) {
    for (; ; ) {
      if (l.__isBigInt(t)) return l.__isBigInt(e) ? l.equal(t, e) : l.EQ(e, t);
      if (typeof t == "number") {
        if (l.__isBigInt(e)) return l.__equalToNumber(e, t);
        if (typeof e != "object") return t == e;
        e = l.__toPrimitive(e);
      } else if (typeof t == "string") {
        if (l.__isBigInt(e)) return t = l.__fromString(t), t !== null && l.equal(t, e);
        if (typeof e != "object") return t == e;
        e = l.__toPrimitive(e);
      } else if (typeof t == "boolean") {
        if (l.__isBigInt(e)) return l.__equalToNumber(e, +t);
        if (typeof e != "object") return t == e;
        e = l.__toPrimitive(e);
      } else if (typeof t == "symbol") {
        if (l.__isBigInt(e)) return !1;
        if (typeof e != "object") return t == e;
        e = l.__toPrimitive(e);
      } else if (typeof t == "object") {
        if (typeof e == "object" && e.constructor !== l) return t == e;
        t = l.__toPrimitive(t);
      } else return t == e;
    }
  }
  static NE(t, e) {
    return !l.EQ(t, e);
  }
  static DataViewGetBigInt64(t, e, r = !1) {
    return l.asIntN(64, l.DataViewGetBigUint64(t, e, r));
  }
  static DataViewGetBigUint64(t, e, r = !1) {
    const [o, i] = r ? [4, 0] : [0, 4], a = t.getUint32(e + o, r), s = t.getUint32(e + i, r), c = new l(3, !1);
    return c.__setDigit(0, 1073741823 & s), c.__setDigit(1, (268435455 & a) << 2 | s >>> 30), c.__setDigit(2, a >>> 28), c.__trim();
  }
  static DataViewSetBigInt64(t, e, r, o = !1) {
    l.DataViewSetBigUint64(t, e, r, o);
  }
  static DataViewSetBigUint64(t, e, r, o = !1) {
    r = l.asUintN(64, r);
    let i = 0, a = 0;
    if (0 < r.length && (a = r.__digit(0), 1 < r.length)) {
      const u = r.__digit(1);
      a |= u << 30, i = u >>> 2, 2 < r.length && (i |= r.__digit(2) << 28);
    }
    const [s, c] = o ? [4, 0] : [0, 4];
    t.setUint32(e + s, i, o), t.setUint32(e + c, a, o);
  }
  static __zero() {
    return new l(0, !1);
  }
  static __oneDigit(t, e) {
    const r = new l(1, e);
    return r.__setDigit(0, t), r;
  }
  __copy() {
    const t = new l(this.length, this.sign);
    for (let e = 0; e < this.length; e++) t[e] = this[e];
    return t;
  }
  __trim() {
    let t = this.length, e = this[t - 1];
    for (; e === 0; ) t--, e = this[t - 1], this.pop();
    return t === 0 && (this.sign = !1), this;
  }
  __initializeDigits() {
    for (let t = 0; t < this.length; t++) this[t] = 0;
  }
  static __decideRounding(t, e, r, o) {
    if (0 < e) return -1;
    let i;
    if (0 > e) i = -e - 1;
    else {
      if (r === 0) return -1;
      r--, o = t.__digit(r), i = 29;
    }
    let a = 1 << i;
    if ((o & a) == 0) return -1;
    if (a -= 1, (o & a) != 0) return 1;
    for (; 0 < r; ) if (r--, t.__digit(r) !== 0) return 1;
    return 0;
  }
  static __fromDouble(t) {
    l.__kBitConversionDouble[0] = t;
    const e = 2047 & l.__kBitConversionInts[l.__kBitConversionIntHigh] >>> 20, r = e - 1023, o = (0 | r / 30) + 1, i = new l(o, 0 > t);
    let a = 1048575 & l.__kBitConversionInts[l.__kBitConversionIntHigh] | 1048576, s = l.__kBitConversionInts[l.__kBitConversionIntLow];
    const c = 20, u = r % 30;
    let d, m = 0;
    if (u < 20) {
      const f = c - u;
      m = f + 32, d = a >>> f, a = a << 32 - f | s >>> f, s <<= 32 - f;
    } else if (u === 20) m = 32, d = a, a = s, s = 0;
    else {
      const f = u - c;
      m = 32 - f, d = a << f | s >>> 32 - f, a = s << f, s = 0;
    }
    i.__setDigit(o - 1, d);
    for (let f = o - 2; 0 <= f; f--) 0 < m ? (m -= 30, d = a >>> 2, a = a << 30 | s >>> 2, s <<= 30) : d = 0, i.__setDigit(f, d);
    return i.__trim();
  }
  static __isWhitespace(t) {
    return 13 >= t && 9 <= t || (159 >= t ? t == 32 : 131071 >= t ? t == 160 || t == 5760 : 196607 >= t ? (t &= 131071, 10 >= t || t == 40 || t == 41 || t == 47 || t == 95 || t == 4096) : t == 65279);
  }
  static __fromString(t, e = 0) {
    let r = 0;
    const o = t.length;
    let i = 0;
    if (i === o) return l.__zero();
    let a = t.charCodeAt(i);
    for (; l.__isWhitespace(a); ) {
      if (++i === o) return l.__zero();
      a = t.charCodeAt(i);
    }
    if (a === 43) {
      if (++i === o) return null;
      a = t.charCodeAt(i), r = 1;
    } else if (a === 45) {
      if (++i === o) return null;
      a = t.charCodeAt(i), r = -1;
    }
    if (e === 0) {
      if (e = 10, a === 48) {
        if (++i === o) return l.__zero();
        if (a = t.charCodeAt(i), a === 88 || a === 120) {
          if (e = 16, ++i === o) return null;
          a = t.charCodeAt(i);
        } else if (a === 79 || a === 111) {
          if (e = 8, ++i === o) return null;
          a = t.charCodeAt(i);
        } else if (a === 66 || a === 98) {
          if (e = 2, ++i === o) return null;
          a = t.charCodeAt(i);
        }
      }
    } else if (e === 16 && a === 48) {
      if (++i === o) return l.__zero();
      if (a = t.charCodeAt(i), a === 88 || a === 120) {
        if (++i === o) return null;
        a = t.charCodeAt(i);
      }
    }
    if (r != 0 && e !== 10) return null;
    for (; a === 48; ) {
      if (++i === o) return l.__zero();
      a = t.charCodeAt(i);
    }
    const s = o - i;
    let c = l.__kMaxBitsPerChar[e], u = l.__kBitsPerCharTableMultiplier - 1;
    if (s > 1073741824 / c) return null;
    const d = c * s + u >>> l.__kBitsPerCharTableShift, m = new l(0 | (d + 29) / 30, !1), f = 10 > e ? e : 10, g = 10 < e ? e - 10 : 0;
    if ((e & e - 1) == 0) {
      c >>= l.__kBitsPerCharTableShift;
      const y = [], p = [];
      let w = !1;
      do {
        let v = 0, D = 0;
        for (; ; ) {
          let E;
          if (a - 48 >>> 0 < f) E = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) E = (32 | a) - 87;
          else {
            w = !0;
            break;
          }
          if (D += c, v = v << c | E, ++i === o) {
            w = !0;
            break;
          }
          if (a = t.charCodeAt(i), 30 < D + c) break;
        }
        y.push(v), p.push(D);
      } while (!w);
      l.__fillFromParts(m, y, p);
    } else {
      m.__initializeDigits();
      let y = !1, p = 0;
      do {
        let w = 0, v = 1;
        for (; ; ) {
          let E;
          if (a - 48 >>> 0 < f) E = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) E = (32 | a) - 87;
          else {
            y = !0;
            break;
          }
          const k = v * e;
          if (1073741823 < k) break;
          if (v = k, w = w * e + E, p++, ++i === o) {
            y = !0;
            break;
          }
          a = t.charCodeAt(i);
        }
        u = 30 * l.__kBitsPerCharTableMultiplier - 1;
        const D = 0 | (c * p + u >>> l.__kBitsPerCharTableShift) / 30;
        m.__inplaceMultiplyAdd(v, w, D);
      } while (!y);
    }
    if (i !== o) {
      if (!l.__isWhitespace(a)) return null;
      for (i++; i < o; i++) if (a = t.charCodeAt(i), !l.__isWhitespace(a)) return null;
    }
    return m.sign = r == -1, m.__trim();
  }
  static __fillFromParts(t, e, r) {
    let o = 0, i = 0, a = 0;
    for (let s = e.length - 1; 0 <= s; s--) {
      const c = e[s], u = r[s];
      i |= c << a, a += u, a === 30 ? (t.__setDigit(o++, i), a = 0, i = 0) : 30 < a && (t.__setDigit(o++, 1073741823 & i), a -= 30, i = c >>> u - a);
    }
    if (i !== 0) {
      if (o >= t.length) throw new Error("implementation bug");
      t.__setDigit(o++, i);
    }
    for (; o < t.length; o++) t.__setDigit(o, 0);
  }
  static __toStringBasePowerOfTwo(t, e) {
    const r = t.length;
    let o = e - 1;
    o = (85 & o >>> 1) + (85 & o), o = (51 & o >>> 2) + (51 & o), o = (15 & o >>> 4) + (15 & o);
    const i = o, a = e - 1, s = t.__digit(r - 1), c = l.__clz30(s);
    let u = 0 | (30 * r - c + i - 1) / i;
    if (t.sign && u++, 268435456 < u) throw new Error("string too long");
    const d = Array(u);
    let m = u - 1, f = 0, g = 0;
    for (let p = 0; p < r - 1; p++) {
      const w = t.__digit(p), v = (f | w << g) & a;
      d[m--] = l.__kConversionChars[v];
      const D = i - g;
      for (f = w >>> D, g = 30 - D; g >= i; ) d[m--] = l.__kConversionChars[f & a], f >>>= i, g -= i;
    }
    const y = (f | s << g) & a;
    for (d[m--] = l.__kConversionChars[y], f = s >>> i - g; f !== 0; ) d[m--] = l.__kConversionChars[f & a], f >>>= i;
    if (t.sign && (d[m--] = "-"), m != -1) throw new Error("implementation bug");
    return d.join("");
  }
  static __toStringGeneric(t, e, r) {
    const o = t.length;
    if (o === 0) return "";
    if (o === 1) {
      let p = t.__unsignedDigit(0).toString(e);
      return r === !1 && t.sign && (p = "-" + p), p;
    }
    const i = 30 * o - l.__clz30(t.__digit(o - 1)), a = l.__kMaxBitsPerChar[e], s = a - 1;
    let c = i * l.__kBitsPerCharTableMultiplier;
    c += s - 1, c = 0 | c / s;
    const u = c + 1 >> 1, d = l.exponentiate(l.__oneDigit(e, !1), l.__oneDigit(u, !1));
    let m, f;
    const g = d.__unsignedDigit(0);
    if (d.length === 1 && 32767 >= g) {
      m = new l(t.length, !1), m.__initializeDigits();
      let p = 0;
      for (let w = 2 * t.length - 1; 0 <= w; w--) {
        const v = p << 15 | t.__halfDigit(w);
        m.__setHalfDigit(w, 0 | v / g), p = 0 | v % g;
      }
      f = p.toString(e);
    } else {
      const p = l.__absoluteDivLarge(t, d, !0, !0);
      m = p.quotient;
      const w = p.remainder.__trim();
      f = l.__toStringGeneric(w, e, !0);
    }
    m.__trim();
    let y = l.__toStringGeneric(m, e, !0);
    for (; f.length < u; ) f = "0" + f;
    return r === !1 && t.sign && (y = "-" + y), y + f;
  }
  static __unequalSign(t) {
    return t ? -1 : 1;
  }
  static __absoluteGreater(t) {
    return t ? -1 : 1;
  }
  static __absoluteLess(t) {
    return t ? 1 : -1;
  }
  static __compareToBigInt(t, e) {
    const r = t.sign;
    if (r !== e.sign) return l.__unequalSign(r);
    const o = l.__absoluteCompare(t, e);
    return 0 < o ? l.__absoluteGreater(r) : 0 > o ? l.__absoluteLess(r) : 0;
  }
  static __compareToNumber(t, e) {
    if (l.__isOneDigitInt(e)) {
      const r = t.sign, o = 0 > e;
      if (r !== o) return l.__unequalSign(r);
      if (t.length === 0) {
        if (o) throw new Error("implementation bug");
        return e === 0 ? 0 : -1;
      }
      if (1 < t.length) return l.__absoluteGreater(r);
      const i = Math.abs(e), a = t.__unsignedDigit(0);
      return a > i ? l.__absoluteGreater(r) : a < i ? l.__absoluteLess(r) : 0;
    }
    return l.__compareToDouble(t, e);
  }
  static __compareToDouble(t, e) {
    if (e !== e) return e;
    if (e === 1 / 0) return -1;
    if (e === -1 / 0) return 1;
    const r = t.sign;
    if (r !== 0 > e) return l.__unequalSign(r);
    if (e === 0) throw new Error("implementation bug: should be handled elsewhere");
    if (t.length === 0) return -1;
    l.__kBitConversionDouble[0] = e;
    const o = 2047 & l.__kBitConversionInts[l.__kBitConversionIntHigh] >>> 20;
    if (o == 2047) throw new Error("implementation bug: handled elsewhere");
    const i = o - 1023;
    if (0 > i) return l.__absoluteGreater(r);
    const a = t.length;
    let s = t.__digit(a - 1);
    const c = l.__clz30(s), u = 30 * a - c, d = i + 1;
    if (u < d) return l.__absoluteLess(r);
    if (u > d) return l.__absoluteGreater(r);
    let m = 1048576 | 1048575 & l.__kBitConversionInts[l.__kBitConversionIntHigh], f = l.__kBitConversionInts[l.__kBitConversionIntLow];
    const g = 20, y = 29 - c;
    if (y !== (0 | (u - 1) % 30)) throw new Error("implementation bug");
    let p, w = 0;
    if (20 > y) {
      const v = g - y;
      w = v + 32, p = m >>> v, m = m << 32 - v | f >>> v, f <<= 32 - v;
    } else if (y === 20) w = 32, p = m, m = f, f = 0;
    else {
      const v = y - g;
      w = 32 - v, p = m << v | f >>> 32 - v, m = f << v, f = 0;
    }
    if (s >>>= 0, p >>>= 0, s > p) return l.__absoluteGreater(r);
    if (s < p) return l.__absoluteLess(r);
    for (let v = a - 2; 0 <= v; v--) {
      0 < w ? (w -= 30, p = m >>> 2, m = m << 30 | f >>> 2, f <<= 30) : p = 0;
      const D = t.__unsignedDigit(v);
      if (D > p) return l.__absoluteGreater(r);
      if (D < p) return l.__absoluteLess(r);
    }
    if (m !== 0 || f !== 0) {
      if (w === 0) throw new Error("implementation bug");
      return l.__absoluteLess(r);
    }
    return 0;
  }
  static __equalToNumber(t, e) {
    var r = Math.abs;
    return l.__isOneDigitInt(e) ? e === 0 ? t.length === 0 : t.length === 1 && t.sign === 0 > e && t.__unsignedDigit(0) === r(e) : l.__compareToDouble(t, e) === 0;
  }
  static __comparisonResultToBool(t, e) {
    return e === 0 ? 0 > t : e === 1 ? 0 >= t : e === 2 ? 0 < t : e === 3 ? 0 <= t : void 0;
  }
  static __compare(t, e, r) {
    if (t = l.__toPrimitive(t), e = l.__toPrimitive(e), typeof t == "string" && typeof e == "string") switch (r) {
      case 0:
        return t < e;
      case 1:
        return t <= e;
      case 2:
        return t > e;
      case 3:
        return t >= e;
    }
    if (l.__isBigInt(t) && typeof e == "string") return e = l.__fromString(e), e !== null && l.__comparisonResultToBool(l.__compareToBigInt(t, e), r);
    if (typeof t == "string" && l.__isBigInt(e)) return t = l.__fromString(t), t !== null && l.__comparisonResultToBool(l.__compareToBigInt(t, e), r);
    if (t = l.__toNumeric(t), e = l.__toNumeric(e), l.__isBigInt(t)) {
      if (l.__isBigInt(e)) return l.__comparisonResultToBool(l.__compareToBigInt(t, e), r);
      if (typeof e != "number") throw new Error("implementation bug");
      return l.__comparisonResultToBool(l.__compareToNumber(t, e), r);
    }
    if (typeof t != "number") throw new Error("implementation bug");
    if (l.__isBigInt(e)) return l.__comparisonResultToBool(l.__compareToNumber(e, t), 2 ^ r);
    if (typeof e != "number") throw new Error("implementation bug");
    return r === 0 ? t < e : r === 1 ? t <= e : r === 2 ? t > e : r === 3 ? t >= e : void 0;
  }
  __clzmsd() {
    return l.__clz30(this.__digit(this.length - 1));
  }
  static __absoluteAdd(t, e, r) {
    if (t.length < e.length) return l.__absoluteAdd(e, t, r);
    if (t.length === 0) return t;
    if (e.length === 0) return t.sign === r ? t : l.unaryMinus(t);
    let o = t.length;
    (t.__clzmsd() === 0 || e.length === t.length && e.__clzmsd() === 0) && o++;
    const i = new l(o, r);
    let a = 0, s = 0;
    for (; s < e.length; s++) {
      const c = t.__digit(s) + e.__digit(s) + a;
      a = c >>> 30, i.__setDigit(s, 1073741823 & c);
    }
    for (; s < t.length; s++) {
      const c = t.__digit(s) + a;
      a = c >>> 30, i.__setDigit(s, 1073741823 & c);
    }
    return s < i.length && i.__setDigit(s, a), i.__trim();
  }
  static __absoluteSub(t, e, r) {
    if (t.length === 0) return t;
    if (e.length === 0) return t.sign === r ? t : l.unaryMinus(t);
    const o = new l(t.length, r);
    let i = 0, a = 0;
    for (; a < e.length; a++) {
      const s = t.__digit(a) - e.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    for (; a < t.length; a++) {
      const s = t.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    return o.__trim();
  }
  static __absoluteAddOne(t, e, r = null) {
    const o = t.length;
    r === null ? r = new l(o, e) : r.sign = e;
    let i = 1;
    for (let a = 0; a < o; a++) {
      const s = t.__digit(a) + i;
      i = s >>> 30, r.__setDigit(a, 1073741823 & s);
    }
    return i != 0 && r.__setDigitGrow(o, 1), r;
  }
  static __absoluteSubOne(t, e) {
    const r = t.length;
    e = e || r;
    const o = new l(e, !1);
    let i = 1;
    for (let a = 0; a < r; a++) {
      const s = t.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    if (i != 0) throw new Error("implementation bug");
    for (let a = r; a < e; a++) o.__setDigit(a, 0);
    return o;
  }
  static __absoluteAnd(t, e, r = null) {
    let o = t.length, i = e.length, a = i;
    if (o < i) {
      a = o;
      const u = t, d = o;
      t = e, o = i, e = u, i = d;
    }
    let s = a;
    r === null ? r = new l(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, t.__digit(c) & e.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteAndNot(t, e, r = null) {
    const o = t.length, i = e.length;
    let a = i;
    o < i && (a = o);
    let s = o;
    r === null ? r = new l(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, t.__digit(c) & ~e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteOr(t, e, r = null) {
    let o = t.length, i = e.length, a = i;
    if (o < i) {
      a = o;
      const u = t, d = o;
      t = e, o = i, e = u, i = d;
    }
    let s = o;
    r === null ? r = new l(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, t.__digit(c) | e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteXor(t, e, r = null) {
    let o = t.length, i = e.length, a = i;
    if (o < i) {
      a = o;
      const u = t, d = o;
      t = e, o = i, e = u, i = d;
    }
    let s = o;
    r === null ? r = new l(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, t.__digit(c) ^ e.__digit(c));
    for (; c < o; c++) r.__setDigit(c, t.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteCompare(t, e) {
    const r = t.length - e.length;
    if (r != 0) return r;
    let o = t.length - 1;
    for (; 0 <= o && t.__digit(o) === e.__digit(o); ) o--;
    return 0 > o ? 0 : t.__unsignedDigit(o) > e.__unsignedDigit(o) ? 1 : -1;
  }
  static __multiplyAccumulate(t, e, r, o) {
    if (e === 0) return;
    const i = 32767 & e, a = e >>> 15;
    let s = 0, c = 0;
    for (let u, d = 0; d < t.length; d++, o++) {
      u = r.__digit(o);
      const m = t.__digit(d), f = 32767 & m, g = m >>> 15, y = l.__imul(f, i), p = l.__imul(f, a), w = l.__imul(g, i), v = l.__imul(g, a);
      u += c + y + s, s = u >>> 30, u &= 1073741823, u += ((32767 & p) << 15) + ((32767 & w) << 15), s += u >>> 30, c = v + (p >>> 15) + (w >>> 15), r.__setDigit(o, 1073741823 & u);
    }
    for (; s != 0 || c !== 0; o++) {
      let u = r.__digit(o);
      u += s + c, c = 0, s = u >>> 30, r.__setDigit(o, 1073741823 & u);
    }
  }
  static __internalMultiplyAdd(t, e, r, o, i) {
    let a = r, s = 0;
    for (let c = 0; c < o; c++) {
      const u = t.__digit(c), d = l.__imul(32767 & u, e), m = l.__imul(u >>> 15, e), f = d + ((32767 & m) << 15) + s + a;
      a = f >>> 30, s = m >>> 15, i.__setDigit(c, 1073741823 & f);
    }
    if (i.length > o) for (i.__setDigit(o++, a + s); o < i.length; ) i.__setDigit(o++, 0);
    else if (a + s !== 0) throw new Error("implementation bug");
  }
  __inplaceMultiplyAdd(t, e, r) {
    r > this.length && (r = this.length);
    const o = 32767 & t, i = t >>> 15;
    let a = 0, s = e;
    for (let c = 0; c < r; c++) {
      const u = this.__digit(c), d = 32767 & u, m = u >>> 15, f = l.__imul(d, o), g = l.__imul(d, i), y = l.__imul(m, o), p = l.__imul(m, i);
      let w = s + f + a;
      a = w >>> 30, w &= 1073741823, w += ((32767 & g) << 15) + ((32767 & y) << 15), a += w >>> 30, s = p + (g >>> 15) + (y >>> 15), this.__setDigit(c, 1073741823 & w);
    }
    if (a != 0 || s !== 0) throw new Error("implementation bug");
  }
  static __absoluteDivSmall(t, e, r = null) {
    r === null && (r = new l(t.length, !1));
    let o = 0;
    for (let i, a = 2 * t.length - 1; 0 <= a; a -= 2) {
      i = (o << 15 | t.__halfDigit(a)) >>> 0;
      const s = 0 | i / e;
      o = 0 | i % e, i = (o << 15 | t.__halfDigit(a - 1)) >>> 0;
      const c = 0 | i / e;
      o = 0 | i % e, r.__setDigit(a >>> 1, s << 15 | c);
    }
    return r;
  }
  static __absoluteModSmall(t, e) {
    let r = 0;
    for (let o = 2 * t.length - 1; 0 <= o; o--)
      r = 0 | ((r << 15 | t.__halfDigit(o)) >>> 0) % e;
    return r;
  }
  static __absoluteDivLarge(t, e, r, o) {
    const i = e.__halfDigitLength(), a = e.length, s = t.__halfDigitLength() - i;
    let c = null;
    r && (c = new l(s + 2 >>> 1, !1), c.__initializeDigits());
    const u = new l(i + 2 >>> 1, !1);
    u.__initializeDigits();
    const d = l.__clz15(e.__halfDigit(i - 1));
    0 < d && (e = l.__specialLeftShift(e, d, 0));
    const m = l.__specialLeftShift(t, d, 1), f = e.__halfDigit(i - 1);
    let g = 0;
    for (let y, p = s; 0 <= p; p--) {
      y = 32767;
      const w = m.__halfDigit(p + i);
      if (w !== f) {
        const D = (w << 15 | m.__halfDigit(p + i - 1)) >>> 0;
        y = 0 | D / f;
        let E = 0 | D % f;
        const k = e.__halfDigit(i - 2), $ = m.__halfDigit(p + i - 2);
        for (; l.__imul(y, k) >>> 0 > (E << 16 | $) >>> 0 && (y--, E += f, !(32767 < E)); ) ;
      }
      l.__internalMultiplyAdd(e, y, 0, a, u);
      let v = m.__inplaceSub(u, p, i + 1);
      v !== 0 && (v = m.__inplaceAdd(e, p, i), m.__setHalfDigit(p + i, 32767 & m.__halfDigit(p + i) + v), y--), r && (1 & p ? g = y << 15 : c.__setDigit(p >>> 1, g | y));
    }
    if (o) return m.__inplaceRightShift(d), r ? { quotient: c, remainder: m } : m;
    if (r) return c;
    throw new Error("unreachable");
  }
  static __clz15(t) {
    return l.__clz30(t) - 15;
  }
  __inplaceAdd(t, e, r) {
    let o = 0;
    for (let i = 0; i < r; i++) {
      const a = this.__halfDigit(e + i) + t.__halfDigit(i) + o;
      o = a >>> 15, this.__setHalfDigit(e + i, 32767 & a);
    }
    return o;
  }
  __inplaceSub(t, e, r) {
    let o = 0;
    if (1 & e) {
      e >>= 1;
      let i = this.__digit(e), a = 32767 & i, s = 0;
      for (; s < r - 1 >>> 1; s++) {
        const d = t.__digit(s), m = (i >>> 15) - (32767 & d) - o;
        o = 1 & m >>> 15, this.__setDigit(e + s, (32767 & m) << 15 | 32767 & a), i = this.__digit(e + s + 1), a = (32767 & i) - (d >>> 15) - o, o = 1 & a >>> 15;
      }
      const c = t.__digit(s), u = (i >>> 15) - (32767 & c) - o;
      if (o = 1 & u >>> 15, this.__setDigit(e + s, (32767 & u) << 15 | 32767 & a), e + s + 1 >= this.length) throw new RangeError("out of bounds");
      (1 & r) == 0 && (i = this.__digit(e + s + 1), a = (32767 & i) - (c >>> 15) - o, o = 1 & a >>> 15, this.__setDigit(e + t.length, 1073709056 & i | 32767 & a));
    } else {
      e >>= 1;
      let i = 0;
      for (; i < t.length - 1; i++) {
        const d = this.__digit(e + i), m = t.__digit(i), f = (32767 & d) - (32767 & m) - o;
        o = 1 & f >>> 15;
        const g = (d >>> 15) - (m >>> 15) - o;
        o = 1 & g >>> 15, this.__setDigit(e + i, (32767 & g) << 15 | 32767 & f);
      }
      const a = this.__digit(e + i), s = t.__digit(i), c = (32767 & a) - (32767 & s) - o;
      o = 1 & c >>> 15;
      let u = 0;
      (1 & r) == 0 && (u = (a >>> 15) - (s >>> 15) - o, o = 1 & u >>> 15), this.__setDigit(e + i, (32767 & u) << 15 | 32767 & c);
    }
    return o;
  }
  __inplaceRightShift(t) {
    if (t === 0) return;
    let e = this.__digit(0) >>> t;
    const r = this.length - 1;
    for (let o = 0; o < r; o++) {
      const i = this.__digit(o + 1);
      this.__setDigit(o, 1073741823 & i << 30 - t | e), e = i >>> t;
    }
    this.__setDigit(r, e);
  }
  static __specialLeftShift(t, e, r) {
    const o = t.length, i = new l(o + r, !1);
    if (e === 0) {
      for (let s = 0; s < o; s++) i.__setDigit(s, t.__digit(s));
      return 0 < r && i.__setDigit(o, 0), i;
    }
    let a = 0;
    for (let s = 0; s < o; s++) {
      const c = t.__digit(s);
      i.__setDigit(s, 1073741823 & c << e | a), a = c >>> 30 - e;
    }
    return 0 < r && i.__setDigit(o, a), i;
  }
  static __leftShiftByAbsolute(t, e) {
    const r = l.__toShiftAmount(e);
    if (0 > r) throw new RangeError("BigInt too big");
    const o = 0 | r / 30, i = r % 30, a = t.length, s = i !== 0 && t.__digit(a - 1) >>> 30 - i != 0, c = a + o + (s ? 1 : 0), u = new l(c, t.sign);
    if (i === 0) {
      let d = 0;
      for (; d < o; d++) u.__setDigit(d, 0);
      for (; d < c; d++) u.__setDigit(d, t.__digit(d - o));
    } else {
      let d = 0;
      for (let m = 0; m < o; m++) u.__setDigit(m, 0);
      for (let m = 0; m < a; m++) {
        const f = t.__digit(m);
        u.__setDigit(m + o, 1073741823 & f << i | d), d = f >>> 30 - i;
      }
      if (s) u.__setDigit(a + o, d);
      else if (d !== 0) throw new Error("implementation bug");
    }
    return u.__trim();
  }
  static __rightShiftByAbsolute(t, e) {
    const r = t.length, o = t.sign, i = l.__toShiftAmount(e);
    if (0 > i) return l.__rightShiftByMaximum(o);
    const a = 0 | i / 30, s = i % 30;
    let c = r - a;
    if (0 >= c) return l.__rightShiftByMaximum(o);
    let u = !1;
    if (o) {
      if ((t.__digit(a) & (1 << s) - 1) != 0) u = !0;
      else for (let m = 0; m < a; m++) if (t.__digit(m) !== 0) {
        u = !0;
        break;
      }
    }
    u && s === 0 && ~t.__digit(r - 1) == 0 && c++;
    let d = new l(c, o);
    if (s === 0) {
      d.__setDigit(c - 1, 0);
      for (let m = a; m < r; m++) d.__setDigit(m - a, t.__digit(m));
    } else {
      let m = t.__digit(a) >>> s;
      const f = r - a - 1;
      for (let g = 0; g < f; g++) {
        const y = t.__digit(g + a + 1);
        d.__setDigit(g, 1073741823 & y << 30 - s | m), m = y >>> s;
      }
      d.__setDigit(f, m);
    }
    return u && (d = l.__absoluteAddOne(d, !0, d)), d.__trim();
  }
  static __rightShiftByMaximum(t) {
    return t ? l.__oneDigit(1, !0) : l.__zero();
  }
  static __toShiftAmount(t) {
    if (1 < t.length) return -1;
    const e = t.__unsignedDigit(0);
    return e > l.__kMaxLengthBits ? -1 : e;
  }
  static __toPrimitive(t, e = "default") {
    if (typeof t != "object" || t.constructor === l) return t;
    if (typeof Symbol < "u" && typeof Symbol.toPrimitive == "symbol" && t[Symbol.toPrimitive]) {
      const i = t[Symbol.toPrimitive](e);
      if (typeof i != "object") return i;
      throw new TypeError("Cannot convert object to primitive value");
    }
    const r = t.valueOf;
    if (r) {
      const i = r.call(t);
      if (typeof i != "object") return i;
    }
    const o = t.toString;
    if (o) {
      const i = o.call(t);
      if (typeof i != "object") return i;
    }
    throw new TypeError("Cannot convert object to primitive value");
  }
  static __toNumeric(t) {
    return l.__isBigInt(t) ? t : +t;
  }
  static __isBigInt(t) {
    return typeof t == "object" && t !== null && t.constructor === l;
  }
  static __truncateToNBits(t, e) {
    const r = 0 | (t + 29) / 30, o = new l(r, e.sign), i = r - 1;
    for (let s = 0; s < i; s++) o.__setDigit(s, e.__digit(s));
    let a = e.__digit(i);
    if (t % 30 != 0) {
      const s = 32 - t % 30;
      a = a << s >>> s;
    }
    return o.__setDigit(i, a), o.__trim();
  }
  static __truncateAndSubFromPowerOfTwo(t, e, r) {
    var o = Math.min;
    const i = 0 | (t + 29) / 30, a = new l(i, r);
    let s = 0;
    const c = i - 1;
    let u = 0;
    for (const g = o(c, e.length); s < g; s++) {
      const y = 0 - e.__digit(s) - u;
      u = 1 & y >>> 30, a.__setDigit(s, 1073741823 & y);
    }
    for (; s < c; s++) a.__setDigit(s, 0 | 1073741823 & -u);
    let d = c < e.length ? e.__digit(c) : 0;
    const m = t % 30;
    let f;
    if (m == 0) f = 0 - d - u, f &= 1073741823;
    else {
      const g = 32 - m;
      d = d << g >>> g;
      const y = 1 << 32 - g;
      f = y - d - u, f &= y - 1;
    }
    return a.__setDigit(c, f), a.__trim();
  }
  __digit(t) {
    return this[t];
  }
  __unsignedDigit(t) {
    return this[t] >>> 0;
  }
  __setDigit(t, e) {
    this[t] = 0 | e;
  }
  __setDigitGrow(t, e) {
    this[t] = 0 | e;
  }
  __halfDigitLength() {
    const t = this.length;
    return 32767 >= this.__unsignedDigit(t - 1) ? 2 * t - 1 : 2 * t;
  }
  __halfDigit(t) {
    return 32767 & this[t >>> 1] >>> 15 * (1 & t);
  }
  __setHalfDigit(t, e) {
    const r = t >>> 1, o = this.__digit(r), i = 1 & t ? 32767 & o | e << 15 : 1073709056 & o | 32767 & e;
    this.__setDigit(r, i);
  }
  static __digitPow(t, e) {
    let r = 1;
    for (; 0 < e; ) 1 & e && (r *= t), e >>>= 1, t *= t;
    return r;
  }
  static __detectBigEndian() {
    return l.__kBitConversionDouble[0] = -0, l.__kBitConversionInts[0] !== 0;
  }
  static __isOneDigitInt(t) {
    return (1073741823 & t) === t;
  }
}
l.__kMaxLength = 33554432, l.__kMaxLengthBits = l.__kMaxLength << 5, l.__kMaxBitsPerChar = [0, 0, 32, 51, 64, 75, 83, 90, 96, 102, 107, 111, 115, 119, 122, 126, 128, 131, 134, 136, 139, 141, 143, 145, 147, 149, 151, 153, 154, 156, 158, 159, 160, 162, 163, 165, 166], l.__kBitsPerCharTableShift = 5, l.__kBitsPerCharTableMultiplier = 1 << l.__kBitsPerCharTableShift, l.__kConversionChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"], l.__kBitConversionBuffer = new ArrayBuffer(8), l.__kBitConversionDouble = new Float64Array(l.__kBitConversionBuffer), l.__kBitConversionInts = new Int32Array(l.__kBitConversionBuffer), l.__kBitConversionIntHigh = l.__detectBigEndian() ? 0 : 1, l.__kBitConversionIntLow = l.__detectBigEndian() ? 1 : 0, l.__clz30 = Math.clz32 ? function(n) {
  return Math.clz32(n) - 2;
} : function(n) {
  return n === 0 ? 30 : 0 | 29 - (0 | Math.log(n >>> 0) / Math.LN2);
}, l.__imul = Math.imul || function(n, t) {
  return 0 | n * t;
};
const Nt = l.BigInt(0), On = l.BigInt(1), ao = l.BigInt(2), ya = l.BigInt(10), pa = l.BigInt(24), wa = l.BigInt(60), ba = l.BigInt(1e3), An = l.BigInt(1e6), Dn = l.BigInt(1e9), ci = l.multiply(l.BigInt(3600), Dn), va = l.multiply(wa, Dn), _e = l.multiply(ci, pa);
function re(n) {
  return typeof n == "bigint" ? l.BigInt(n.toString(10)) : n;
}
function ui(n) {
  return l.equal(l.remainder(n, ao), Nt);
}
function Ce(n) {
  return l.lessThan(n, Nt) ? l.unaryMinus(n) : n;
}
function rr(n, t) {
  return l.lessThan(n, t) ? -1 : l.greaterThan(n, t) ? 1 : 0;
}
function fn(n, t) {
  return { quotient: l.divide(n, t), remainder: l.remainder(n, t) };
}
var ko, Oo;
const M = "slot-epochNanoSeconds", C = "slot-iso-date", U = "slot-iso-date-time", q = "slot-time", _ = "slot-calendar", li = "slot-date-brand", di = "slot-year-month-brand", hi = "slot-month-day-brand", j = "slot-time-zone", lt = "slot-years", dt = "slot-months", Mt = "slot-weeks", ht = "slot-days", mt = "slot-hours", ft = "slot-minutes", gt = "slot-seconds", yt = "slot-milliseconds", pt = "slot-microseconds", Ct = "slot-nanoseconds", mi = "date", fi = "ym", gi = "md", yi = "time", pi = "datetime", wi = "instant", Ie = "original", He = "timezone-canonical", Ur = "timezone-original", gn = "calendar-id", bi = "locale", zr = "options", vi = /* @__PURE__ */ new WeakMap(), Zr = /* @__PURE__ */ Symbol.for("@@Temporal__GetSlots");
(ko = globalThis)[Zr] || (ko[Zr] = function(n) {
  return vi.get(n);
});
const yr = globalThis[Zr], Fr = /* @__PURE__ */ Symbol.for("@@Temporal__CreateSlots");
(Oo = globalThis)[Fr] || (Oo[Fr] = function(n) {
  vi.set(n, /* @__PURE__ */ Object.create(null));
});
const me = globalThis[Fr];
function Dt(n, ...t) {
  if (!n || typeof n != "object") return !1;
  const e = yr(n);
  return !!e && t.every(((r) => r in e));
}
function h(n, t) {
  const e = yr(n)?.[t];
  if (e === void 0) throw new TypeError(`Missing internal slot ${t}`);
  return e;
}
function x(n, t, e) {
  const r = yr(n);
  if (r === void 0) throw new TypeError("Missing slots for the given container");
  if (r[t]) throw new TypeError(`${t} already has set`);
  r[t] = e;
}
const qr = {};
function fe(n, t) {
  Object.defineProperty(n.prototype, Symbol.toStringTag, { value: t, writable: !1, enumerable: !1, configurable: !0 });
  const e = Object.getOwnPropertyNames(n);
  for (let o = 0; o < e.length; o++) {
    const i = e[o], a = Object.getOwnPropertyDescriptor(n, i);
    a.configurable && a.enumerable && (a.enumerable = !1, Object.defineProperty(n, i, a));
  }
  const r = Object.getOwnPropertyNames(n.prototype);
  for (let o = 0; o < r.length; o++) {
    const i = r[o], a = Object.getOwnPropertyDescriptor(n.prototype, i);
    a.configurable && a.enumerable && (a.enumerable = !1, Object.defineProperty(n.prototype, i, a));
  }
  Hr(t, n), Hr(`${t}.prototype`, n.prototype);
}
function Hr(n, t) {
  const e = `%${n}%`;
  if (qr[e] !== void 0) throw new Error(`intrinsic ${n} already exists`);
  qr[e] = t;
}
function nt(n) {
  return qr[n];
}
function Se(n, t) {
  let e = n;
  if (e === 0) return { div: e, mod: e };
  const r = Math.sign(e);
  e = Math.abs(e);
  const o = Math.trunc(1 + Math.log10(e));
  if (t >= o) return { div: 0 * r, mod: r * e };
  if (t === 0) return { div: r * e, mod: 0 * r };
  const i = e.toPrecision(o);
  return { div: r * Number.parseInt(i.slice(0, o - t), 10), mod: r * Number.parseInt(i.slice(o - t), 10) };
}
function Rr(n, t, e) {
  let r = n, o = e;
  if (r === 0) return o;
  const i = Math.sign(r) || Math.sign(o);
  r = Math.abs(r), o = Math.abs(o);
  const a = r.toPrecision(Math.trunc(1 + Math.log10(r)));
  if (o === 0) return i * Number.parseInt(a + "0".repeat(t), 10);
  const s = a + o.toPrecision(Math.trunc(1 + Math.log10(o))).padStart(t, "0");
  return i * Number.parseInt(s, 10);
}
function pr(n, t) {
  const e = t === "negative";
  switch (n) {
    case "ceil":
      return e ? "zero" : "infinity";
    case "floor":
      return e ? "infinity" : "zero";
    case "expand":
      return "infinity";
    case "trunc":
      return "zero";
    case "halfCeil":
      return e ? "half-zero" : "half-infinity";
    case "halfFloor":
      return e ? "half-infinity" : "half-zero";
    case "halfExpand":
      return "half-infinity";
    case "halfTrunc":
      return "half-zero";
    case "halfEven":
      return "half-even";
  }
}
function wr(n, t, e, r, o) {
  return o === "zero" ? n : o === "infinity" ? t : e < 0 ? n : e > 0 ? t : o === "half-zero" ? n : o === "half-infinity" ? t : r ? n : t;
}
class Y {
  constructor(t) {
    this.totalNs = re(t), this.sec = l.toNumber(l.divide(this.totalNs, Dn)), this.subsec = l.toNumber(l.remainder(this.totalNs, Dn));
  }
  static validateNew(t, e) {
    if (l.greaterThan(Ce(t), Y.MAX)) throw new RangeError(`${e} of duration time units cannot exceed ${Y.MAX} s`);
    return new Y(t);
  }
  static fromEpochNsDiff(t, e) {
    const r = l.subtract(re(t), re(e));
    return new Y(r);
  }
  static fromComponents(t, e, r, o, i, a) {
    const s = l.add(l.add(l.add(l.add(l.add(l.BigInt(a), l.multiply(l.BigInt(i), ba)), l.multiply(l.BigInt(o), An)), l.multiply(l.BigInt(r), Dn)), l.multiply(l.BigInt(e), va)), l.multiply(l.BigInt(t), ci));
    return Y.validateNew(s, "total");
  }
  abs() {
    return new Y(Ce(this.totalNs));
  }
  add(t) {
    return Y.validateNew(l.add(this.totalNs, t.totalNs), "sum");
  }
  add24HourDays(t) {
    return Y.validateNew(l.add(this.totalNs, l.multiply(l.BigInt(t), _e)), "sum");
  }
  addToEpochNs(t) {
    return l.add(re(t), this.totalNs);
  }
  cmp(t) {
    return rr(this.totalNs, t.totalNs);
  }
  divmod(t) {
    const { quotient: e, remainder: r } = fn(this.totalNs, l.BigInt(t));
    return { quotient: l.toNumber(e), remainder: new Y(r) };
  }
  fdiv(t) {
    const e = re(t), r = l.BigInt(e);
    let { quotient: o, remainder: i } = fn(this.totalNs, r);
    const a = [];
    let s;
    const c = (l.lessThan(this.totalNs, Nt) ? -1 : 1) * Math.sign(l.toNumber(e));
    for (; !l.equal(i, Nt) && a.length < 50; ) i = l.multiply(i, ya), { quotient: s, remainder: i } = fn(i, r), a.push(Math.abs(l.toNumber(s)));
    return c * +(Ce(o).toString() + "." + a.join(""));
  }
  isZero() {
    return l.equal(this.totalNs, Nt);
  }
  round(t, e) {
    const r = re(t);
    if (l.equal(r, On)) return this;
    const { quotient: o, remainder: i } = fn(this.totalNs, r), a = l.lessThan(this.totalNs, Nt) ? "negative" : "positive", s = l.multiply(Ce(o), r), c = l.add(s, r), u = rr(Ce(l.multiply(i, ao)), r), d = pr(e, a), m = l.equal(Ce(this.totalNs), s) ? s : wr(s, c, u, ui(o), d), f = a === "positive" ? m : l.unaryMinus(m);
    return Y.validateNew(f, "rounding");
  }
  sign() {
    return this.cmp(new Y(Nt));
  }
  subtract(t) {
    return Y.validateNew(l.subtract(this.totalNs, t.totalNs), "difference");
  }
}
Y.MAX = l.BigInt("9007199254740991999999999"), Y.ZERO = new Y(Nt);
const $o = /[A-Za-z._][A-Za-z._0-9+-]*/, Un = new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${$o.source})(?:\\/(?:${$o.source}))*)`), _i = /(?:[+-]\d{6}|\d{4})/, or = /(?:0[1-9]|1[0-2])/, Wr = /(?:0[1-9]|[12]\d|3[01])/, _a = new RegExp(`(${_i.source})(?:-(${or.source})-(${Wr.source})|(${or.source})(${Wr.source}))`), Di = /(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/, Ei = /((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/, Ti = new RegExp(`([zZ])|${Ei.source}?`), Ke = /\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g, Da = new RegExp([`^${_a.source}`, `(?:(?:[tT]|\\s+)${Di.source}(?:${Ti.source})?)?`, `(?:\\[!?(${Un.source})\\])?`, `((?:${Ke.source})*)$`].join("")), Ea = new RegExp([`^[tT]?${Di.source}`, `(?:${Ti.source})?`, `(?:\\[!?${Un.source}\\])?`, `((?:${Ke.source})*)$`].join("")), Ta = new RegExp(`^(${_i.source})-?(${or.source})(?:\\[!?${Un.source}\\])?((?:${Ke.source})*)$`), Ma = new RegExp(`^(?:--)?(${or.source})-?(${Wr.source})(?:\\[!?${Un.source}\\])?((?:${Ke.source})*)$`), Yr = /(\d+)(?:[.,](\d{1,9}))?/, Ca = new RegExp(`(?:${Yr.source}H)?(?:${Yr.source}M)?(?:${Yr.source}S)?`), ka = new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${Ca.source})?$`, "i"), De = 864e5, ir = 1e6 * De, Oa = 6e10, Mi = 1e8 * De, Qe = Kt(Mi), $n = l.unaryMinus(Qe), $a = l.add(l.subtract($n, _e), On), xa = l.subtract(l.add(Qe, _e), On), Ra = 146097 * De, xo = -271821, Ro = 275760, En = Date.UTC(1847, 0, 1), Ya = ["iso8601", "hebrew", "islamic", "islamic-umalqura", "islamic-tbla", "islamic-civil", "islamic-rgsa", "islamicc", "persian", "ethiopic", "ethioaa", "ethiopic-amete-alem", "coptic", "chinese", "dangi", "roc", "indian", "buddhist", "japanese", "gregory"], Na = /* @__PURE__ */ new Set(["ACT", "AET", "AGT", "ART", "AST", "BET", "BST", "CAT", "CNT", "CST", "CTT", "EAT", "ECT", "IET", "IST", "JST", "MIT", "NET", "NST", "PLT", "PNT", "PRT", "PST", "SST", "VST"]);
function H(n) {
  return typeof n == "object" && n !== null || typeof n == "function";
}
function br(n) {
  if (typeof n == "bigint") throw new TypeError("Cannot convert BigInt to number");
  return Number(n);
}
function vr(n) {
  if (typeof n == "symbol") throw new TypeError("Cannot convert a Symbol value to a String");
  return String(n);
}
function O(n) {
  const t = br(n);
  if (t === 0) return 0;
  if (Number.isNaN(t) || t === 1 / 0 || t === -1 / 0) throw new RangeError("invalid number value");
  const e = Math.trunc(t);
  return e === 0 ? 0 : e;
}
function Yo(n, t) {
  const e = O(n);
  if (e <= 0)
    throw t !== void 0 ? new RangeError(`property '${t}' cannot be a a number less than one`) : new RangeError("Cannot convert a number less than one to a positive integer");
  return e;
}
function qt(n) {
  const t = br(n);
  if (Number.isNaN(t)) throw new RangeError("not a number");
  if (t === 1 / 0 || t === -1 / 0) throw new RangeError("infinity is out of range");
  if (!(function(e) {
    if (typeof e != "number" || Number.isNaN(e) || e === 1 / 0 || e === -1 / 0) return !1;
    const r = Math.abs(e);
    return Math.floor(r) === r;
  })(t)) throw new RangeError(`unsupported fractional value ${n}`);
  return t === 0 ? 0 : t;
}
function xn(n, t) {
  return String(n).padStart(t, "0");
}
function V(n) {
  if (typeof n != "string") throw new TypeError(`expected a string, not ${String(n)}`);
  return n;
}
function Sr(n, t) {
  if (H(n)) {
    const e = n?.toString();
    if (typeof e == "string" || typeof e == "number") return e;
    throw new TypeError("Cannot convert object to primitive value");
  }
  return n;
}
const Gr = ["era", "eraYear", "year", "month", "monthCode", "day", "hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], La = { era: vr, eraYear: O, year: O, month: Yo, monthCode: function(n) {
  const t = V(Sr(n));
  if (t.length < 3 || t.length > 4 || t[0] !== "M" || "0123456789".indexOf(t[1]) === -1 || "0123456789".indexOf(t[2]) === -1 || t[1] + t[2] === "00" && t[3] !== "L" || t[3] !== "L" && t[3] !== void 0) throw new RangeError(`bad month code ${t}; must match M01-M99 or M00L-M99L`);
  return t;
}, day: Yo, hour: O, minute: O, second: O, millisecond: O, microsecond: O, nanosecond: O, offset: function(n) {
  const t = V(Sr(n));
  return cn(t), t;
}, timeZone: vt }, ja = { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, Be = [["years", "year", "date"], ["months", "month", "date"], ["weeks", "week", "date"], ["days", "day", "date"], ["hours", "hour", "time"], ["minutes", "minute", "time"], ["seconds", "second", "time"], ["milliseconds", "millisecond", "time"], ["microseconds", "microsecond", "time"], ["nanoseconds", "nanosecond", "time"]], No = Object.fromEntries(Be.map(((n) => [n[0], n[1]]))), Ia = Object.fromEntries(Be.map((([n, t]) => [t, n]))), Tn = Be.map((([, n]) => n)), Je = { day: ir, hour: 36e11, minute: 6e10, second: 1e9, millisecond: 1e6, microsecond: 1e3, nanosecond: 1 }, ar = ["days", "hours", "microseconds", "milliseconds", "minutes", "months", "nanoseconds", "seconds", "weeks", "years"], Pa = Intl.DateTimeFormat, Lo = /* @__PURE__ */ new Map();
function Ci(n) {
  const t = jn(n);
  let e = Lo.get(t);
  return e === void 0 && (e = new Pa("en-us", { timeZone: t, hour12: !1, era: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }), Lo.set(t, e)), e;
}
function J(n) {
  return Dt(n, M) && !Dt(n, j, _);
}
function Z(n) {
  return Dt(n, lt, dt, ht, mt, ft, gt, yt, pt, Ct);
}
function F(n) {
  return Dt(n, li);
}
function W(n) {
  return Dt(n, q);
}
function P(n) {
  return Dt(n, U);
}
function tt(n) {
  return Dt(n, di);
}
function Yt(n) {
  return Dt(n, hi);
}
function R(n) {
  return Dt(n, M, j, _);
}
function b(n, t) {
  if (!t(n)) throw new TypeError("invalid receiver: method called with the wrong type of this-object");
}
function on(n) {
  if (Dt(n, _) || Dt(n, j)) throw new TypeError("with() does not support a calendar or timeZone property");
  if (W(n)) throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");
  if (n.calendar !== void 0) throw new TypeError("with() does not support a calendar property");
  if (n.timeZone !== void 0) throw new TypeError("with() does not support a timeZone property");
}
function zn(n, t) {
  return t === "never" || t === "auto" && n === "iso8601" ? "" : `[${t === "critical" ? "!" : ""}u-ca=${n}]`;
}
function _r(n) {
  let t, e, r = !1;
  for (Ke.lastIndex = 0; e = Ke.exec(n); ) {
    const { 1: o, 2: i, 3: a } = e;
    if (i === "u-ca") {
      if (t === void 0) t = a, r = o === "!";
      else if (o === "!" || r) throw new RangeError(`Invalid annotations in ${n}: more than one u-ca present with critical flag`);
    } else if (o === "!") throw new RangeError(`Unrecognized annotation: !${i}=${a}`);
  }
  return t;
}
function ee(n) {
  const t = Da.exec(n);
  if (!t) throw new RangeError(`invalid RFC 9557 string: ${n}`);
  const e = _r(t[16]);
  let r = t[1];
  if (r === "-000000") throw new RangeError(`invalid RFC 9557 string: ${n}`);
  const o = +r, i = +(t[2] ?? t[4] ?? 1), a = +(t[3] ?? t[5] ?? 1), s = t[6] !== void 0, c = +(t[6] ?? 0), u = +(t[7] ?? t[10] ?? 0);
  let d = +(t[8] ?? t[11] ?? 0);
  d === 60 && (d = 59);
  const m = (t[9] ?? t[12] ?? "") + "000000000", f = +m.slice(0, 3), g = +m.slice(3, 6), y = +m.slice(6, 9);
  let p, w = !1;
  t[13] ? (p = void 0, w = !0) : t[14] && (p = t[14]);
  const v = t[15];
  return mo(o, i, a, c, u, d, f, g, y), { year: o, month: i, day: a, time: s ? { hour: c, minute: u, second: d, millisecond: f, microsecond: g, nanosecond: y } : "start-of-day", tzAnnotation: v, offset: p, z: w, calendar: e };
}
function ki(n) {
  const t = Ea.exec(n);
  let e, r, o, i, a, s, c;
  if (t) {
    c = _r(t[10]), e = +(t[1] ?? 0), r = +(t[2] ?? t[5] ?? 0), o = +(t[3] ?? t[6] ?? 0), o === 60 && (o = 59);
    const u = (t[4] ?? t[7] ?? "") + "000000000";
    if (i = +u.slice(0, 3), a = +u.slice(3, 6), s = +u.slice(6, 9), t[8]) throw new RangeError("Z designator not supported for PlainTime");
  } else {
    let u, d;
    if ({ time: u, z: d, calendar: c } = ee(n), u === "start-of-day") throw new RangeError(`time is missing in string: ${n}`);
    if (d) throw new RangeError("Z designator not supported for PlainTime");
    ({ hour: e, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s } = u);
  }
  if (Mr(e, r, o, i, a, s), /[tT ][0-9][0-9]/.test(n)) return { hour: e, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
  try {
    const { month: u, day: d } = co(n);
    Re(1972, u, d);
  } catch {
    try {
      const { year: u, month: d } = so(n);
      Re(u, d, 1);
    } catch {
      return { hour: e, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
    }
  }
  throw new RangeError(`invalid RFC 9557 time-only string ${n}; may need a T prefix`);
}
function so(n) {
  const t = Ta.exec(n);
  let e, r, o, i;
  if (t) {
    o = _r(t[3]);
    let a = t[1];
    if (a === "-000000") throw new RangeError(`invalid RFC 9557 string: ${n}`);
    if (e = +a, r = +t[2], i = 1, o !== void 0 && o !== "iso8601") throw new RangeError("YYYY-MM format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ year: e, month: r, calendar: o, day: i, z: a } = ee(n), a) throw new RangeError("Z designator not supported for PlainYearMonth");
  }
  return { year: e, month: r, calendar: o, referenceISODay: i };
}
function co(n) {
  const t = Ma.exec(n);
  let e, r, o, i;
  if (t) {
    if (o = _r(t[3]), e = +t[1], r = +t[2], o !== void 0 && o !== "iso8601") throw new RangeError("MM-DD format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ month: e, day: r, calendar: o, year: i, z: a } = ee(n), a) throw new RangeError("Z designator not supported for PlainMonthDay");
  }
  return { month: e, day: r, calendar: o, referenceISOYear: i };
}
const Oi = new RegExp(`^${Un.source}$`, "i"), $i = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);
function xi(n) {
  const t = Ua.test(n) ? "Seconds not allowed in offset time zone" : "Invalid time zone";
  throw new RangeError(`${t}: ${n}`);
}
function ve(n) {
  return Oi.test(n) || xi(n), $i.test(n) ? { offsetMinutes: cn(n) / 6e10 } : { tzName: n };
}
function Mn(n, t, e, r) {
  let o = n, i = t, a = e;
  switch (r) {
    case "reject":
      Re(o, i, a);
      break;
    case "constrain":
      ({ year: o, month: i, day: a } = Gi(o, i, a));
  }
  return { year: o, month: i, day: a };
}
function Dr(n, t, e, r, o, i, a) {
  let s = n, c = t, u = e, d = r, m = o, f = i;
  switch (a) {
    case "reject":
      Mr(s, c, u, d, m, f);
      break;
    case "constrain":
      s = wt(s, 0, 23), c = wt(c, 0, 59), u = wt(u, 0, 59), d = wt(d, 0, 999), m = wt(m, 0, 999), f = wt(f, 0, 999);
  }
  return { hour: s, minute: c, second: u, millisecond: d, microsecond: m, nanosecond: f };
}
function Ri(n) {
  if (!H(n)) throw new TypeError("invalid duration-like");
  const t = { years: void 0, months: void 0, weeks: void 0, days: void 0, hours: void 0, minutes: void 0, seconds: void 0, milliseconds: void 0, microseconds: void 0, nanoseconds: void 0 };
  let e = !1;
  for (let r = 0; r < ar.length; r++) {
    const o = ar[r], i = n[o];
    i !== void 0 && (e = !0, t[o] = qt(i));
  }
  if (!e) throw new TypeError("invalid duration-like");
  return t;
}
function ot({ years: n, months: t, weeks: e, days: r }, o, i, a) {
  return { years: n, months: a ?? t, weeks: i ?? e, days: o ?? r };
}
function L(n, t) {
  return { isoDate: n, time: t };
}
function N(n) {
  return le(n, "overflow", ["constrain", "reject"], "constrain");
}
function Cn(n) {
  return le(n, "disambiguation", ["compatible", "earlier", "later", "reject"], "compatible");
}
function Ht(n, t) {
  return le(n, "roundingMode", ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"], t);
}
function nr(n, t) {
  return le(n, "offset", ["prefer", "use", "ignore", "reject"], t);
}
function Zn(n) {
  return le(n, "calendarName", ["auto", "always", "never", "critical"], "auto");
}
function an(n) {
  let t = n.roundingIncrement;
  if (t === void 0) return 1;
  const e = O(t);
  if (e < 1 || e > 1e9) throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${t}`);
  return e;
}
function sn(n, t, e) {
  const r = e ? t : t - 1;
  if (n > r) throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${n}`);
  if (t % n != 0) throw new RangeError(`Rounding increment must divide evenly into ${t}`);
}
function Fn(n) {
  const t = n.fractionalSecondDigits;
  if (t === void 0) return "auto";
  if (typeof t != "number") {
    if (vr(t) !== "auto") throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);
    return "auto";
  }
  const e = Math.floor(t);
  if (!Number.isFinite(e) || e < 0 || e > 9) throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);
  return e;
}
function qn(n, t) {
  switch (n) {
    case "minute":
      return { precision: "minute", unit: "minute", increment: 1 };
    case "second":
      return { precision: 0, unit: "second", increment: 1 };
    case "millisecond":
      return { precision: 3, unit: "millisecond", increment: 1 };
    case "microsecond":
      return { precision: 6, unit: "microsecond", increment: 1 };
    case "nanosecond":
      return { precision: 9, unit: "nanosecond", increment: 1 };
  }
  switch (t) {
    case "auto":
      return { precision: t, unit: "nanosecond", increment: 1 };
    case 0:
      return { precision: t, unit: "second", increment: 1 };
    case 1:
    case 2:
    case 3:
      return { precision: t, unit: "millisecond", increment: 10 ** (3 - t) };
    case 4:
    case 5:
    case 6:
      return { precision: t, unit: "microsecond", increment: 10 ** (6 - t) };
    case 7:
    case 8:
    case 9:
      return { precision: t, unit: "nanosecond", increment: 10 ** (9 - t) };
    default:
      throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${t}`);
  }
}
const he = /* @__PURE__ */ Symbol("~required~");
function Ot(n, t, e, r, o = []) {
  let i = [];
  for (let u = 0; u < Be.length; u++) {
    const d = Be[u], m = d[1], f = d[2];
    e !== "datetime" && e !== f || i.push(m);
  }
  i = i.concat(o);
  let a = r;
  a === he ? a = void 0 : a !== void 0 && i.push(a);
  let s = [];
  s = s.concat(i);
  for (let u = 0; u < i.length; u++) {
    const d = i[u], m = Ia[d];
    m !== void 0 && s.push(m);
  }
  let c = le(n, t, s, a);
  if (c === void 0 && r === he) throw new RangeError(`${t} is required`);
  return c && c in No ? No[c] : c;
}
function Nr(n) {
  const t = n.relativeTo;
  if (t === void 0) return {};
  let e, r, o, i, a, s = "option", c = !1;
  if (H(t)) {
    if (R(t)) return { zonedRelativeTo: t };
    if (F(t)) return { plainRelativeTo: t };
    if (P(t)) return { plainRelativeTo: bt(h(t, U).isoDate, h(t, _)) };
    o = Vn(t);
    const u = It(o, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], []);
    ({ isoDate: e, time: r } = Wn(o, u, "constrain")), { offset: a, timeZone: i } = u, a === void 0 && (s = "wall");
  } else {
    let u, d, m, f, g;
    if ({ year: m, month: f, day: g, time: r, calendar: o, tzAnnotation: u, offset: a, z: d } = ee(V(t)), u) i = vt(u), d ? s = "exact" : a || (s = "wall"), c = !0;
    else if (d) throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");
    o || (o = "iso8601"), o = Et(o), e = { year: m, month: f, day: g };
  }
  return i === void 0 ? { plainRelativeTo: bt(e, o) } : { zonedRelativeTo: rt(sr(e, r, s, s === "option" ? cn(a) : 0, i, "compatible", "reject", c), i, o) };
}
function oe(n) {
  return h(n, lt) !== 0 ? "year" : h(n, dt) !== 0 ? "month" : h(n, Mt) !== 0 ? "week" : h(n, ht) !== 0 ? "day" : h(n, mt) !== 0 ? "hour" : h(n, ft) !== 0 ? "minute" : h(n, gt) !== 0 ? "second" : h(n, yt) !== 0 ? "millisecond" : h(n, pt) !== 0 ? "microsecond" : "nanosecond";
}
function ce(n, t) {
  return Tn.indexOf(n) > Tn.indexOf(t) ? t : n;
}
function St(n) {
  return n === "year" || n === "month" || n === "week";
}
function ie(n) {
  return St(n) || n === "day" ? "date" : "time";
}
function Te(n) {
  return nt("%calendarImpl%")(n);
}
function Hn(n) {
  return nt("%calendarImpl%")(h(n, _));
}
function _t(n, t, e = "date") {
  const r = /* @__PURE__ */ Object.create(null), o = Te(n).isoToDate(t, { year: !0, monthCode: !0, day: !0 });
  return r.monthCode = o.monthCode, e !== "month-day" && e !== "date" || (r.day = o.day), e !== "year-month" && e !== "date" || (r.year = o.year), r;
}
function It(n, t, e, r, o) {
  const i = Te(n).extraFields(e), a = e.concat(r, i), s = /* @__PURE__ */ Object.create(null);
  let c = !1;
  a.sort();
  for (let u = 0; u < a.length; u++) {
    const d = a[u], m = t[d];
    if (m !== void 0) c = !0, s[d] = (0, La[d])(m);
    else if (o !== "partial") {
      if (o.includes(d)) throw new TypeError(`required property '${d}' missing or undefined`);
      s[d] = ja[d];
    }
  }
  if (o === "partial" && !c) throw new TypeError("no supported properties found");
  return s;
}
function Vr(n, t = "complete") {
  const e = ["hour", "microsecond", "millisecond", "minute", "nanosecond", "second"];
  let r = !1;
  const o = /* @__PURE__ */ Object.create(null);
  for (let i = 0; i < e.length; i++) {
    const a = e[i], s = n[a];
    s !== void 0 ? (o[a] = O(s), r = !0) : t === "complete" && (o[a] = 0);
  }
  if (!r) throw new TypeError("invalid time-like");
  return o;
}
function yn(n, t) {
  if (H(n)) {
    if (F(n)) return N(T(t)), bt(h(n, C), h(n, _));
    if (R(n)) {
      const c = Zt(h(n, j), h(n, M));
      return N(T(t)), bt(c.isoDate, h(n, _));
    }
    if (P(n)) return N(T(t)), bt(h(n, U).isoDate, h(n, _));
    const s = Vn(n);
    return bt(Ee(s, It(s, n, ["year", "month", "monthCode", "day"], [], []), N(T(t))), s);
  }
  let { year: e, month: r, day: o, calendar: i, z: a } = ee(V(n));
  if (a) throw new RangeError("Z designator not supported for PlainDate");
  return i || (i = "iso8601"), i = Et(i), N(T(t)), bt({ year: e, month: r, day: o }, i);
}
function Wn(n, t, e) {
  return L(Ee(n, t, e), Dr(t.hour, t.minute, t.second, t.millisecond, t.microsecond, t.nanosecond, e));
}
function pn(n, t) {
  let e, r, o;
  if (H(n)) {
    if (P(n)) return N(T(t)), Pt(h(n, U), h(n, _));
    if (R(n)) {
      const s = Zt(h(n, j), h(n, M));
      return N(T(t)), Pt(s, h(n, _));
    }
    if (F(n)) return N(T(t)), Pt(L(h(n, C), { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), h(n, _));
    o = Vn(n);
    const i = It(o, n, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], []), a = N(T(t));
    ({ isoDate: e, time: r } = Wn(o, i, a));
  } else {
    let i, a, s, c;
    if ({ year: a, month: s, day: c, time: r, calendar: o, z: i } = ee(V(n)), i) throw new RangeError("Z designator not supported for PlainDateTime");
    r === "start-of-day" && (r = { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), mo(a, s, c, r.hour, r.minute, r.second, r.millisecond, r.microsecond, r.nanosecond), o || (o = "iso8601"), o = Et(o), N(T(t)), e = { year: a, month: s, day: c };
  }
  return Pt(L(e, r), o);
}
function zt(n) {
  const t = nt("%Temporal.Duration%");
  if (Z(n)) return new t(h(n, lt), h(n, dt), h(n, Mt), h(n, ht), h(n, mt), h(n, ft), h(n, gt), h(n, yt), h(n, pt), h(n, Ct));
  if (!H(n)) return (function(o) {
    const { years: i, months: a, weeks: s, days: c, hours: u, minutes: d, seconds: m, milliseconds: f, microseconds: g, nanoseconds: y } = (function(p) {
      const w = ka.exec(p);
      if (!w) throw new RangeError(`invalid duration: ${p}`);
      if (w.every(((ma, fa) => fa < 2 || ma === void 0))) throw new RangeError(`invalid duration: ${p}`);
      const v = w[1] === "-" ? -1 : 1, D = w[2] === void 0 ? 0 : O(w[2]) * v, E = w[3] === void 0 ? 0 : O(w[3]) * v, k = w[4] === void 0 ? 0 : O(w[4]) * v, $ = w[5] === void 0 ? 0 : O(w[5]) * v, S = w[6] === void 0 ? 0 : O(w[6]) * v, Q = w[7], G = w[8], z = w[9], Tt = w[10], B = w[11];
      let A = 0, at = 0, Rt = 0;
      if (Q !== void 0) {
        if (G ?? z ?? Tt ?? B) throw new RangeError("only the smallest unit can be fractional");
        Rt = 3600 * O((Q + "000000000").slice(0, 9)) * v;
      } else if (A = G === void 0 ? 0 : O(G) * v, z !== void 0) {
        if (Tt ?? B) throw new RangeError("only the smallest unit can be fractional");
        Rt = 60 * O((z + "000000000").slice(0, 9)) * v;
      } else at = Tt === void 0 ? 0 : O(Tt) * v, B !== void 0 && (Rt = O((B + "000000000").slice(0, 9)) * v);
      const ge = Rt % 1e3, Ue = Math.trunc(Rt / 1e3) % 1e3, ze = Math.trunc(Rt / 1e6) % 1e3;
      return at += Math.trunc(Rt / 1e9) % 60, A += Math.trunc(Rt / 6e10), Cr(D, E, k, $, S, A, at, ze, Ue, ge), { years: D, months: E, weeks: k, days: $, hours: S, minutes: A, seconds: at, milliseconds: ze, microseconds: Ue, nanoseconds: ge };
    })(o);
    return new (nt("%Temporal.Duration%"))(i, a, s, c, u, d, m, f, g, y);
  })(V(n));
  const e = { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 };
  let r = Ri(n);
  for (let o = 0; o < ar.length; o++) {
    const i = ar[o], a = r[i];
    a !== void 0 && (e[i] = a);
  }
  return new t(e.years, e.months, e.weeks, e.days, e.hours, e.minutes, e.seconds, e.milliseconds, e.microseconds, e.nanoseconds);
}
function wn(n) {
  let t;
  if (H(n)) {
    if (J(n) || R(n)) return Vt(h(n, M));
    t = Sr(n);
  } else t = n;
  const { year: e, month: r, day: o, time: i, offset: a, z: s } = (function(p) {
    const w = ee(p);
    if (!w.z && !w.offset) throw new RangeError("Temporal.Instant requires a time zone offset");
    return w;
  })(V(t)), { hour: c = 0, minute: u = 0, second: d = 0, millisecond: m = 0, microsecond: f = 0, nanosecond: g = 0 } = i === "start-of-day" ? {} : i, y = Ln(e, r, o, c, u, d, m, f, g - (s ? 0 : cn(a)));
  return Xe(y.isoDate), Vt(et(y));
}
function jo(n, t) {
  if (H(n)) {
    if (Yt(n)) return N(T(t)), Ge(h(n, C), h(n, _));
    let s;
    return Dt(n, _) ? s = h(n, _) : (s = n.calendar, s === void 0 && (s = "iso8601"), s = Gn(s)), Ge(cr(s, It(s, n, ["year", "month", "monthCode", "day"], [], []), N(T(t))), s);
  }
  let { month: e, day: r, referenceISOYear: o, calendar: i } = co(V(n));
  if (i === void 0 && (i = "iso8601"), i = Et(i), N(T(t)), i === "iso8601") return Ge({ year: 1972, month: e, day: r }, i);
  let a = { year: o, month: e, day: r };
  return Pe(a), a = cr(i, _t(i, a, "month-day"), "constrain"), Ge(a, i);
}
function we(n, t) {
  let e;
  if (H(n)) {
    if (W(n)) return N(T(t)), ae(h(n, q));
    if (P(n)) return N(T(t)), ae(h(n, U).time);
    if (R(n)) {
      const u = Zt(h(n, j), h(n, M));
      return N(T(t)), ae(u.time);
    }
    const { hour: r, minute: o, second: i, millisecond: a, microsecond: s, nanosecond: c } = Vr(n);
    e = Dr(r, o, i, a, s, c, N(T(t)));
  } else e = ki(V(n)), N(T(t));
  return ae(e);
}
function Yi(n) {
  return n === void 0 ? { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 } : h(we(n), q);
}
function bn(n, t) {
  if (H(n)) {
    if (tt(n)) return N(T(t)), Ve(h(n, C), h(n, _));
    const s = Vn(n);
    return Ve(Rn(s, It(s, n, ["year", "month", "monthCode"], [], []), N(T(t))), s);
  }
  let { year: e, month: r, referenceISODay: o, calendar: i } = so(V(n));
  i === void 0 && (i = "iso8601"), i = Et(i), N(T(t));
  let a = { year: e, month: r, day: o };
  return fo(a), a = Rn(i, _t(i, a, "year-month"), "constrain"), Ve(a, i);
}
function sr(n, t, e, r, o, i, a, s) {
  if (t === "start-of-day") return ye(o, n);
  const c = L(n, t);
  if (e === "wall" || a === "ignore") return it(o, c, i);
  if (e === "exact" || a === "use") {
    const m = Ln(n.year, n.month, n.day, t.hour, t.minute, t.second, t.millisecond, t.microsecond, t.nanosecond - r);
    Xe(m.isoDate);
    const f = et(m);
    return Jt(f), f;
  }
  Xe(n);
  const u = et(c), d = Yn(o, c);
  for (let m = 0; m < d.length; m++) {
    const f = d[m], g = l.toNumber(l.subtract(u, f)), y = be(g, 6e10, "halfExpand");
    if (g === r || s && y === r) return f;
  }
  if (a === "reject") {
    const m = Xr(r), f = Nn(c, "iso8601", "auto");
    throw new RangeError(`Offset ${m} is invalid for ${f} in ${o}`);
  }
  return Zi(d, o, c, i);
}
function vn(n, t) {
  let e, r, o, i, a, s, c, u = !1, d = "option";
  if (H(n)) {
    if (R(n)) {
      const p = T(t);
      return Cn(p), nr(p, "reject"), N(p), rt(h(n, M), h(n, j), h(n, _));
    }
    a = Vn(n);
    const f = It(a, n, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], ["timeZone"]);
    ({ offset: i, timeZone: o } = f), i === void 0 && (d = "wall");
    const g = T(t);
    s = Cn(g), c = nr(g, "reject");
    const y = N(g);
    ({ isoDate: e, time: r } = Wn(a, f, y));
  } else {
    let f, g, y, p, w;
    ({ year: y, month: p, day: w, time: r, tzAnnotation: f, offset: i, z: g, calendar: a } = (function(D) {
      const E = ee(D);
      if (!E.tzAnnotation) throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");
      return E;
    })(V(n))), o = vt(f), g ? d = "exact" : i || (d = "wall"), a || (a = "iso8601"), a = Et(a), u = !0;
    const v = T(t);
    s = Cn(v), c = nr(v, "reject"), N(v), e = { year: y, month: p, day: w };
  }
  let m = 0;
  return d === "option" && (m = cn(i)), rt(sr(e, r, d, m, o, s, c, u), o, a);
}
function Ni(n, t, e) {
  Pe(t), me(n), x(n, C, t), x(n, _, e), x(n, li, !0);
}
function bt(n, t) {
  const e = nt("%Temporal.PlainDate%"), r = Object.create(e.prototype);
  return Ni(r, n, t), r;
}
function Li(n, t, e) {
  Ye(t), me(n), x(n, U, t), x(n, _, e);
}
function Pt(n, t) {
  const e = nt("%Temporal.PlainDateTime%"), r = Object.create(e.prototype);
  return Li(r, n, t), r;
}
function ji(n, t, e) {
  Pe(t), me(n), x(n, C, t), x(n, _, e), x(n, hi, !0);
}
function Ge(n, t) {
  const e = nt("%Temporal.PlainMonthDay%"), r = Object.create(e.prototype);
  return ji(r, n, t), r;
}
function Ii(n, t) {
  me(n), x(n, q, t);
}
function ae(n) {
  const t = nt("%Temporal.PlainTime%"), e = Object.create(t.prototype);
  return Ii(e, n), e;
}
function Pi(n, t, e) {
  fo(t), me(n), x(n, C, t), x(n, _, e), x(n, di, !0);
}
function Ve(n, t) {
  const e = nt("%Temporal.PlainYearMonth%"), r = Object.create(e.prototype);
  return Pi(r, n, t), r;
}
function Ai(n, t) {
  Jt(t), me(n), x(n, M, t);
}
function Vt(n) {
  const t = nt("%Temporal.Instant%"), e = Object.create(t.prototype);
  return Ai(e, n), e;
}
function Ui(n, t, e, r) {
  Jt(t), me(n), x(n, M, t), x(n, j, e), x(n, _, r);
}
function rt(n, t, e = "iso8601") {
  const r = nt("%Temporal.ZonedDateTime%"), o = Object.create(r.prototype);
  return Ui(o, n, t, e), o;
}
function Io(n) {
  return Gr.filter(((t) => n[t] !== void 0));
}
function xe(n, t, e) {
  const r = Io(e), o = Te(n).fieldKeysToIgnore(r), i = /* @__PURE__ */ Object.create(null), a = Io(t);
  for (let s = 0; s < Gr.length; s++) {
    let c;
    const u = Gr[s];
    a.includes(u) && !o.includes(u) && (c = t[u]), r.includes(u) && (c = e[u]), c !== void 0 && (i[u] = c);
  }
  return i;
}
function Lt(n, t, e, r) {
  const o = Te(n).dateAdd(t, e, r);
  return Pe(o), o;
}
function Sn(n, t, e, r) {
  return Te(n).dateUntil(t, e, r);
}
function Gn(n) {
  if (H(n) && Dt(n, _)) return h(n, _);
  const t = V(n);
  try {
    return Et(t);
  } catch {
  }
  let e;
  try {
    ({ calendar: e } = ee(t));
  } catch {
    try {
      ({ calendar: e } = ki(t));
    } catch {
      try {
        ({ calendar: e } = so(t));
      } catch {
        ({ calendar: e } = co(t));
      }
    }
  }
  return e || (e = "iso8601"), Et(e);
}
function Vn(n) {
  if (Dt(n, _)) return h(n, _);
  const { calendar: t } = n;
  return t === void 0 ? "iso8601" : Gn(t);
}
function Bt(n, t) {
  return Et(n) === Et(t);
}
function Ee(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "date");
  const o = r.dateToISO(t, e);
  return Pe(o), o;
}
function Rn(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "year-month"), t.day = 1;
  const o = r.dateToISO(t, e);
  return fo(o), o;
}
function cr(n, t, e) {
  const r = Te(n);
  r.resolveFields(t, "month-day");
  const o = r.monthDayToISOReferenceDate(t, e);
  return Pe(o), o;
}
function vt(n) {
  if (H(n) && R(n)) return h(n, j);
  const t = V(n);
  if (t === "UTC") return "UTC";
  const { tzName: e, offsetMinutes: r } = (function(i) {
    const { tzAnnotation: a, offset: s, z: c } = (function(u) {
      if (Oi.test(u)) return { tzAnnotation: u, offset: void 0, z: !1 };
      try {
        const { tzAnnotation: d, offset: m, z: f } = ee(u);
        if (f || d || m) return { tzAnnotation: d, offset: m, z: f };
      } catch {
      }
      xi(u);
    })(i);
    return a ? ve(a) : c ? ve("UTC") : s ? ve(s) : void 0;
  })(t);
  if (r !== void 0) return uo(r);
  const o = ur(e);
  if (!o) throw new RangeError(`Unrecognized time zone ${e}`);
  return o.identifier;
}
function zi(n, t) {
  if (n === t) return !0;
  const e = ve(n).offsetMinutes, r = ve(t).offsetMinutes;
  if (e === void 0 && r === void 0) {
    const o = ur(t);
    if (!o) return !1;
    const i = ur(n);
    return !!i && i.primaryIdentifier === o.primaryIdentifier;
  }
  return e === r;
}
function se(n, t) {
  const e = ve(n).offsetMinutes;
  return e !== void 0 ? 6e10 * e : Kr(n, t);
}
function Xr(n) {
  const t = n < 0 ? "-" : "+", e = Math.abs(n), r = Math.floor(e / 36e11), o = Math.floor(e / 6e10) % 60, i = Math.floor(e / 1e9) % 60, a = e % 1e9;
  return `${t}${Er(r, o, i, a, i === 0 && a === 0 ? "minute" : "auto")}`;
}
function Zt(n, t) {
  const e = se(n, t);
  let { isoDate: { year: r, month: o, day: i }, time: { hour: a, minute: s, second: c, millisecond: u, microsecond: d, nanosecond: m } } = Hi(t);
  return Ln(r, o, i, a, s, c, u, d, m + e);
}
function it(n, t, e) {
  return Zi(Yn(n, t), n, t, e);
}
function Zi(n, t, e, r) {
  const o = n.length;
  if (o === 1) return n[0];
  if (o) switch (r) {
    case "compatible":
    case "earlier":
      return n[0];
    case "later":
      return n[o - 1];
    case "reject":
      throw new RangeError("multiple instants found");
  }
  if (r === "reject") throw new RangeError("multiple instants found");
  const i = et(e), a = l.subtract(i, _e);
  Jt(a);
  const s = se(t, a), c = l.add(i, _e);
  Jt(c);
  const u = se(t, c) - s;
  switch (r) {
    case "earlier": {
      const d = Y.fromComponents(0, 0, 0, 0, 0, -u), m = tn(e.time, d);
      return Yn(t, L($t(e.isoDate.year, e.isoDate.month, e.isoDate.day + m.deltaDays), m))[0];
    }
    case "compatible":
    case "later": {
      const d = Y.fromComponents(0, 0, 0, 0, 0, u), m = tn(e.time, d), f = Yn(t, L($t(e.isoDate.year, e.isoDate.month, e.isoDate.day + m.deltaDays), m));
      return f[f.length - 1];
    }
  }
}
function Yn(n, t) {
  if (n === "UTC") return Xe(t.isoDate), [et(t)];
  const e = ve(n).offsetMinutes;
  if (e !== void 0) {
    const r = Ln(t.isoDate.year, t.isoDate.month, t.isoDate.day, t.time.hour, t.time.minute - e, t.time.second, t.time.millisecond, t.time.microsecond, t.time.nanosecond);
    Xe(r.isoDate);
    const o = et(r);
    return Jt(o), [o];
  }
  return Xe(t.isoDate), (function(r, o) {
    let i = et(o), a = l.subtract(i, _e);
    l.lessThan(a, $n) && (a = i);
    let s = l.add(i, _e);
    l.greaterThan(s, Qe) && (s = i);
    const c = Kr(r, a), u = Kr(r, s);
    return (c === u ? [c] : [c, u]).map(((m) => {
      const f = l.subtract(i, l.BigInt(m)), g = (function(y, p) {
        const { epochMilliseconds: w, time: { millisecond: v, microsecond: D, nanosecond: E } } = Hi(p), { year: k, month: $, day: S, hour: Q, minute: G, second: z } = Wi(y, w);
        return Ln(k, $, S, Q, G, z, v, D, E);
      })(r, f);
      if (en(o, g) === 0) return Jt(f), f;
    })).filter(((m) => m !== void 0));
  })(n, t);
}
function ye(n, t) {
  const e = L(t, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), r = Yn(n, e);
  if (r.length) return r[0];
  const o = et(e), i = l.subtract(o, _e);
  return Jt(i), ho(n, i);
}
function Xn(n) {
  let t;
  return t = n < 0 || n > 9999 ? (n < 0 ? "-" : "+") + xn(Math.abs(n), 6) : xn(n, 4), t;
}
function jt(n) {
  return xn(n, 2);
}
function Fi(n, t) {
  let e;
  if (t === "auto") {
    if (n === 0) return "";
    e = xn(n, 9).replace(/0+$/, "");
  } else {
    if (t === 0) return "";
    e = xn(n, 9).slice(0, t);
  }
  return `.${e}`;
}
function Er(n, t, e, r, o) {
  let i = `${jt(n)}:${jt(t)}`;
  return o === "minute" || (i += `:${jt(e)}`, i += Fi(r, o)), i;
}
function Po(n, t, e) {
  let r = t;
  r === void 0 && (r = "UTC");
  const o = h(n, M), i = Nn(Zt(r, o), "iso8601", e, "never");
  let a = "Z";
  return t !== void 0 && (a = qi(se(r, o))), `${i}${a}`;
}
function tr(n, t) {
  const e = h(n, lt), r = h(n, dt), o = h(n, Mt), i = h(n, ht), a = h(n, mt), s = h(n, ft), c = dr(n);
  let u = "";
  e !== 0 && (u += `${Math.abs(e)}Y`), r !== 0 && (u += `${Math.abs(r)}M`), o !== 0 && (u += `${Math.abs(o)}W`), i !== 0 && (u += `${Math.abs(i)}D`);
  let d = "";
  a !== 0 && (d += `${Math.abs(a)}H`), s !== 0 && (d += `${Math.abs(s)}M`);
  const m = Y.fromComponents(0, 0, h(n, gt), h(n, yt), h(n, pt), h(n, Ct));
  m.isZero() && !["second", "millisecond", "microsecond", "nanosecond"].includes(oe(n)) && t === "auto" || (d += `${Math.abs(m.sec)}${Fi(Math.abs(m.subsec), t)}S`);
  let f = `${c < 0 ? "-" : ""}P${u}`;
  return d && (f = `${f}T${d}`), f;
}
function Ao(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, C);
  return `${Xn(e)}-${jt(r)}-${jt(o)}${zn(h(n, _), t)}`;
}
function Uo({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, a) {
  return Er(n, t, e, 1e6 * r + 1e3 * o + i, a);
}
function Nn(n, t, e, r = "auto") {
  const { isoDate: { year: o, month: i, day: a }, time: { hour: s, minute: c, second: u, millisecond: d, microsecond: m, nanosecond: f } } = n;
  return `${Xn(o)}-${jt(i)}-${jt(a)}T${Er(s, c, u, 1e6 * d + 1e3 * m + f, e)}${zn(t, r)}`;
}
function zo(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, C);
  let i = `${jt(r)}-${jt(o)}`;
  const a = h(n, _);
  t !== "always" && t !== "critical" && a === "iso8601" || (i = `${Xn(e)}-${i}`);
  const s = zn(a, t);
  return s && (i += s), i;
}
function Zo(n, t = "auto") {
  const { year: e, month: r, day: o } = h(n, C);
  let i = `${Xn(e)}-${jt(r)}`;
  const a = h(n, _);
  t !== "always" && t !== "critical" && a === "iso8601" || (i += `-${jt(o)}`);
  const s = zn(a, t);
  return s && (i += s), i;
}
function Fo(n, t, e = "auto", r = "auto", o = "auto", i = void 0) {
  let a = h(n, M);
  if (i) {
    const { unit: d, increment: m, roundingMode: f } = i;
    a = to(a, m, d, f);
  }
  const s = h(n, j), c = se(s, a);
  let u = Nn(Zt(s, a), "iso8601", t, "never");
  return o !== "never" && (u += qi(c)), r !== "never" && (u += `[${r === "critical" ? "!" : ""}${s}]`), u += zn(h(n, _), e), u;
}
function qo(n) {
  return $i.test(n);
}
function cn(n) {
  const t = za.exec(n);
  if (!t) throw new RangeError(`invalid time zone offset: ${n}; must match ±HH:MM[:SS.SSSSSSSSS]`);
  return (t[1] === "-" ? -1 : 1) * (1e9 * (60 * (60 * +t[2] + +(t[3] || 0)) + +(t[4] || 0)) + +((t[5] || 0) + "000000000").slice(0, 9));
}
let dn;
const Aa = Object.assign(/* @__PURE__ */ Object.create(null), { "/": !0, "-": !0, _: !0 });
function ur(n) {
  if (dn === void 0) {
    const i = Intl.supportedValuesOf?.("timeZone");
    if (i) {
      dn = /* @__PURE__ */ new Map();
      for (let a = 0; a < i.length; a++) {
        const s = i[a];
        dn.set(jn(s), s);
      }
    } else dn = null;
  }
  const t = jn(n);
  let e = dn?.get(t);
  if (e) return { identifier: e, primaryIdentifier: e };
  try {
    e = Ci(n).resolvedOptions().timeZone;
  } catch {
    return;
  }
  if (t === "antarctica/south_pole" && (e = "Antarctica/McMurdo"), Na.has(n)) throw new RangeError(`${n} is a legacy time zone identifier from ICU. Use ${e} instead`);
  const r = [...t].map(((i, a) => a === 0 || Aa[t[a - 1]] ? i.toUpperCase() : i)).join("").split("/");
  if (r.length === 1) return t === "gb-eire" ? { identifier: "GB-Eire", primaryIdentifier: e } : { identifier: t.length <= 3 || /[-0-9]/.test(t) ? t.toUpperCase() : r[0], primaryIdentifier: e };
  if (r[0] === "Etc") return { identifier: `Etc/${["Zulu", "Greenwich", "Universal"].includes(r[1]) ? r[1] : r[1].toUpperCase()}`, primaryIdentifier: e };
  if (r[0] === "Us") return { identifier: `US/${r[1]}`, primaryIdentifier: e };
  const o = /* @__PURE__ */ new Map([["Act", "ACT"], ["Lhi", "LHI"], ["Nsw", "NSW"], ["Dar_Es_Salaam", "Dar_es_Salaam"], ["Port_Of_Spain", "Port_of_Spain"], ["Port-Au-Prince", "Port-au-Prince"], ["Isle_Of_Man", "Isle_of_Man"], ["Comodrivadavia", "ComodRivadavia"], ["Knox_In", "Knox_IN"], ["Dumontdurville", "DumontDUrville"], ["Mcmurdo", "McMurdo"], ["Denoronha", "DeNoronha"], ["Easterisland", "EasterIsland"], ["Bajanorte", "BajaNorte"], ["Bajasur", "BajaSur"]]);
  return r[1] = o.get(r[1]) ?? r[1], r.length > 2 && (r[2] = o.get(r[2]) ?? r[2]), { identifier: r.join("/"), primaryIdentifier: e };
}
function Oe(n, t) {
  const { year: e, month: r, day: o, hour: i, minute: a, second: s } = Wi(n, t);
  let c = t % 1e3;
  return c < 0 && (c += 1e3), 1e6 * (lo({ isoDate: { year: e, month: r, day: o }, time: { hour: i, minute: a, second: s, millisecond: c } }) - t);
}
function Kr(n, t) {
  return Oe(n, Ft(t, "floor"));
}
function uo(n) {
  const t = n < 0 ? "-" : "+", e = Math.abs(n);
  return `${t}${Er(Math.floor(e / 60), e % 60, 0, 0, "minute")}`;
}
function qi(n) {
  return uo(be(n, Oa, "halfExpand") / 6e10);
}
function lo({ isoDate: { year: n, month: t, day: e }, time: { hour: r, minute: o, second: i, millisecond: a } }) {
  const s = n % 400, c = (n - s) / 400, u = /* @__PURE__ */ new Date();
  return u.setUTCHours(r, o, i, a), u.setUTCFullYear(s, t - 1, e), u.getTime() + Ra * c;
}
function et(n) {
  const t = lo(n), e = 1e3 * n.time.microsecond + n.time.nanosecond;
  return l.add(Kt(t), l.BigInt(e));
}
function Hi(n) {
  let t = Ft(n, "trunc"), e = l.toNumber(l.remainder(n, An));
  e < 0 && (e += 1e6, t -= 1);
  const r = Math.floor(e / 1e3) % 1e3, o = e % 1e3, i = new Date(t);
  return { epochMilliseconds: t, isoDate: { year: i.getUTCFullYear(), month: i.getUTCMonth() + 1, day: i.getUTCDate() }, time: { hour: i.getUTCHours(), minute: i.getUTCMinutes(), second: i.getUTCSeconds(), millisecond: i.getUTCMilliseconds(), microsecond: r, nanosecond: o } };
}
function ho(n, t) {
  if (n === "UTC") return null;
  const e = Ft(t, "floor");
  if (e < En) return ho(n, Kt(En));
  const r = Date.now(), o = Math.max(e, r) + 366 * De * 3;
  let i = e, a = Oe(n, i), s = i, c = a;
  for (; a === c && i < o; ) {
    if (s = i + 2 * De * 7, s > Mi) return null;
    c = Oe(n, s), a === c && (i = s);
  }
  return a === c ? null : Kt(ea(((u) => Oe(n, u)), i, s, a, c));
}
function Qr(n, t) {
  if (n === "UTC") return null;
  const e = Ft(t, "ceil"), r = Date.now(), o = r + 366 * De * 3;
  if (e > o) {
    const u = Qr(n, Kt(o));
    if (u === null || l.lessThan(u, Kt(r))) return u;
  }
  if (n === "Africa/Casablanca" || n === "Africa/El_Aaiun") {
    const u = Date.UTC(2088, 0, 1);
    if (u < e) return Qr(n, Kt(u));
  }
  let i = e - 1;
  if (i < En) return null;
  let a = Oe(n, i), s = i, c = a;
  for (; a === c && i > En; ) {
    if (s = i - 2 * De * 7, s < En) return null;
    c = Oe(n, s), a === c && (i = s);
  }
  return a === c ? null : Kt(ea(((u) => Oe(n, u)), s, i, c, a));
}
function Wi(n, t) {
  return (function(e) {
    const r = e.split(/[^\w]+/);
    if (r.length !== 7) throw new RangeError(`expected 7 parts in "${e}`);
    const o = +r[0], i = +r[1];
    let a = +r[2];
    const s = r[3];
    if (s[0] === "b" || s[0] === "B") a = 1 - a;
    else if (s[0] !== "a" && s[0] !== "A") throw new RangeError(`Unknown era ${s} in "${e}`);
    const c = r[4] === "24" ? 0 : +r[4], u = +r[5], d = +r[6];
    if (!(Number.isFinite(a) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(c) && Number.isFinite(u) && Number.isFinite(d))) throw new RangeError(`Invalid number in "${e}`);
    return { year: a, month: o, day: i, hour: c, minute: u, second: d };
  })(Ci(n).format(t));
}
function lr(n) {
  return n !== void 0 && !(n % 4 != 0 || n % 100 == 0 && n % 400 != 0);
}
function $e(n, t) {
  return { standard: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], leapyear: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] }[lr(n) ? "leapyear" : "standard"][t - 1];
}
function dr(n) {
  const t = [h(n, lt), h(n, dt), h(n, Mt), h(n, ht), h(n, mt), h(n, ft), h(n, gt), h(n, yt), h(n, pt), h(n, Ct)];
  for (let e = 0; e < t.length; e++) {
    const r = t[e];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function Tr(n) {
  const t = ["years", "months", "weeks", "days"];
  for (let e = 0; e < t.length; e++) {
    const r = n[t[e]];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function Si(n) {
  const t = Tr(n.date);
  return t !== 0 ? t : n.time.sign();
}
function ke(n, t) {
  let e = n, r = t;
  if (!Number.isFinite(e) || !Number.isFinite(r)) throw new RangeError("infinity is out of range");
  return r -= 1, e += Math.floor(r / 12), r %= 12, r < 0 && (r += 12), r += 1, { year: e, month: r };
}
function $t(n, t, e) {
  let r = n, o = t, i = e;
  if (!Number.isFinite(i)) throw new RangeError("infinity is out of range");
  ({ year: r, month: o } = ke(r, o));
  const a = 146097;
  if (Math.abs(i) > a) {
    const u = Math.trunc(i / a);
    r += 400 * u, i -= u * a;
  }
  let s = 0, c = o > 2 ? r : r - 1;
  for (; s = lr(c) ? 366 : 365, i < -s; ) r -= 1, c -= 1, i += s;
  for (c += 1; s = lr(c) ? 366 : 365, i > s; ) r += 1, c += 1, i -= s;
  for (; i < 1; ) ({ year: r, month: o } = ke(r, o - 1)), i += $e(r, o);
  for (; i > $e(r, o); ) i -= $e(r, o), { year: r, month: o } = ke(r, o + 1);
  return { year: r, month: o, day: i };
}
function Ln(n, t, e, r, o, i, a, s, c) {
  const u = pe(r, o, i, a, s, c);
  return L($t(n, t, e + u.deltaDays), u);
}
function pe(n, t, e, r, o, i) {
  let a, s = n, c = t, u = e, d = r, m = o, f = i;
  ({ div: a, mod: f } = Se(f, 3)), m += a, f < 0 && (m -= 1, f += 1e3), { div: a, mod: m } = Se(m, 3), d += a, m < 0 && (d -= 1, m += 1e3), u += Math.trunc(d / 1e3), d %= 1e3, d < 0 && (u -= 1, d += 1e3), c += Math.trunc(u / 60), u %= 60, u < 0 && (c -= 1, u += 60), s += Math.trunc(c / 60), c %= 60, c < 0 && (s -= 1, c += 60);
  let g = Math.trunc(s / 24);
  return s %= 24, s < 0 && (g -= 1, s += 24), g += 0, s += 0, c += 0, u += 0, d += 0, m += 0, f += 0, { deltaDays: g, hour: s, minute: c, second: u, millisecond: d, microsecond: m, nanosecond: f };
}
function Ho(n, t) {
  const e = ot(n, 0);
  if (Tr(e) === 0) return n.days;
  const r = h(t, C), o = Lt(h(t, _), r, e, "constrain"), i = Ne(r.year, r.month - 1, r.day), a = Ne(o.year, o.month - 1, o.day) - i;
  return n.days + a;
}
function xt(n) {
  return new (nt("%Temporal.Duration%"))(-h(n, lt), -h(n, dt), -h(n, Mt), -h(n, ht), -h(n, mt), -h(n, ft), -h(n, gt), -h(n, yt), -h(n, pt), -h(n, Ct));
}
function wt(n, t, e) {
  return Math.min(e, Math.max(t, n));
}
function Gi(n, t, e) {
  const r = wt(t, 1, 12);
  return { year: n, month: r, day: wt(e, 1, $e(n, r)) };
}
function K(n, t, e) {
  if (n < t || n > e) throw new RangeError(`value out of range: ${t} <= ${n} <= ${e}`);
}
function Re(n, t, e) {
  K(t, 1, 12), K(e, 1, $e(n, t));
}
function Pe(n) {
  Ye(L(n, { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }));
}
function Mr(n, t, e, r, o, i) {
  K(n, 0, 23), K(t, 0, 59), K(e, 0, 59), K(r, 0, 999), K(o, 0, 999), K(i, 0, 999);
}
function mo(n, t, e, r, o, i, a, s, c) {
  Re(n, t, e), Mr(r, o, i, a, s, c);
}
function Ye(n) {
  const t = et(n);
  (l.lessThan(t, $a) || l.greaterThan(t, xa)) && Jt(t);
}
function Br(n) {
  et(n);
}
function Jt(n) {
  if (l.lessThan(n, $n) || l.greaterThan(n, Qe)) throw new RangeError("date/time value is outside of supported range");
}
function fo({ year: n, month: t }) {
  K(n, xo, Ro), n === xo ? K(t, 4, 12) : n === Ro && K(t, 1, 9);
}
function Cr(n, t, e, r, o, i, a, s, c, u) {
  let d = 0;
  const m = [n, t, e, r, o, i, a, s, c, u];
  for (let v = 0; v < m.length; v++) {
    const D = m[v];
    if (D === 1 / 0 || D === -1 / 0) throw new RangeError("infinite values not allowed as duration fields");
    if (D !== 0) {
      const E = D < 0 ? -1 : 1;
      if (d !== 0 && E !== d) throw new RangeError("mixed-sign values not allowed as duration fields");
      d = E;
    }
  }
  if (Math.abs(n) >= 2 ** 32 || Math.abs(t) >= 2 ** 32 || Math.abs(e) >= 2 ** 32) throw new RangeError("years, months, and weeks must be < 2³²");
  const f = Se(s, 3), g = Se(c, 6), y = Se(u, 9), p = Se(1e6 * f.mod + 1e3 * g.mod + y.mod, 9).div, w = 86400 * r + 3600 * o + 60 * i + a + f.div + g.div + y.div + p;
  if (!Number.isSafeInteger(w)) throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s");
}
function We(n) {
  return { date: { years: h(n, lt), months: h(n, dt), weeks: h(n, Mt), days: h(n, ht) }, time: Y.fromComponents(h(n, mt), h(n, ft), h(n, gt), h(n, yt), h(n, pt), h(n, Ct)) };
}
function Xt(n) {
  const t = Y.fromComponents(h(n, mt), h(n, ft), h(n, gt), h(n, yt), h(n, pt), h(n, Ct)).add24HourDays(h(n, ht));
  return { date: { years: h(n, lt), months: h(n, dt), weeks: h(n, Mt), days: 0 }, time: t };
}
function Vi(n) {
  const t = Xt(n), e = Math.trunc(t.time.sec / 86400);
  return Cr(t.date.years, t.date.months, t.date.weeks, e, 0, 0, 0, 0, 0, 0), { ...t.date, days: e };
}
function At(n, t) {
  const e = n.time.sign();
  let r = n.time.abs().subsec, o = 0, i = 0, a = n.time.abs().sec, s = 0, c = 0, u = 0;
  switch (t) {
    case "year":
    case "month":
    case "week":
    case "day":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60, c = Math.trunc(s / 60), s %= 60, u = Math.trunc(c / 24), c %= 24;
      break;
    case "hour":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60, c = Math.trunc(s / 60), s %= 60;
      break;
    case "minute":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60;
      break;
    case "second":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3;
      break;
    case "millisecond":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Rr(a, 3, Math.trunc(o / 1e3)), o %= 1e3, a = 0;
      break;
    case "microsecond":
      o = Rr(a, 6, Math.trunc(r / 1e3)), r %= 1e3, a = 0;
      break;
    case "nanosecond":
      r = Rr(a, 9, r), a = 0;
  }
  return new (nt("%Temporal.Duration%"))(n.date.years, n.date.months, n.date.weeks, n.date.days + e * u, e * c, e * s, e * a, e * i, e * o, e * r);
}
function ue(n, t) {
  return Tr(n), t.sign(), { date: n, time: t };
}
function Ne(n, t, e) {
  return lo({ isoDate: { year: n, month: t + 1, day: e }, time: { hour: 0, minute: 0, second: 0, millisecond: 0 } }) / De;
}
function Xe({ year: n, month: t, day: e }) {
  if (Math.abs(Ne(n, t - 1, e)) > 1e8) throw new RangeError("date/time value is outside the supported range");
}
function go(n, t) {
  const e = t.hour - n.hour, r = t.minute - n.minute, o = t.second - n.second, i = t.millisecond - n.millisecond, a = t.microsecond - n.microsecond, s = t.nanosecond - n.nanosecond;
  return Y.fromComponents(e, r, o, i, a, s);
}
function yo(n, t, e, r, o) {
  let i = Y.fromEpochNsDiff(t, n);
  return i = hr(i, e, r, o), ue({ years: 0, months: 0, weeks: 0, days: 0 }, i);
}
function Xi(n, t, e, r) {
  Br(n), Br(t);
  let o = go(n.time, t.time);
  const i = o.sign(), a = te(n.isoDate, t.isoDate);
  let s = t.isoDate;
  a === i && (s = $t(s.year, s.month, s.day + i), o = o.add24HourDays(-i));
  const c = ce("day", r), u = Sn(e, n.isoDate, s, c);
  return r !== c && (o = o.add24HourDays(u.days), u.days = 0), ue(u, o);
}
function Ki(n, t, e, r, o) {
  const i = l.subtract(t, n);
  if (l.equal(i, Nt)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: Y.ZERO };
  const a = l.lessThan(i, Nt) ? -1 : 1, s = Zt(e, n), c = Zt(e, t);
  let u, d = 0, m = a === 1 ? 2 : 1, f = go(s.time, c.time);
  for (f.sign() === -a && d++; d <= m; d++) {
    u = L($t(c.isoDate.year, c.isoDate.month, c.isoDate.day - d * a), s.time);
    const y = it(e, u, "compatible");
    if (f = Y.fromEpochNsDiff(t, y), f.sign() !== -a) break;
  }
  const g = ce("day", o);
  return ue(Sn(r, s.isoDate, u.isoDate, g), f);
}
function Qi(n, t, e, r, o, i, a, s, c) {
  let u, d, m, f, g = t;
  switch (s) {
    case "year": {
      const A = be(g.date.years, a, "trunc");
      u = A, d = A + a * n, m = { years: u, months: 0, weeks: 0, days: 0 }, f = { ...m, years: d };
      break;
    }
    case "month": {
      const A = be(g.date.months, a, "trunc");
      u = A, d = A + a * n, m = ot(g.date, 0, 0, u), f = ot(g.date, 0, 0, d);
      break;
    }
    case "week": {
      const A = ot(g.date, 0, 0), at = Lt(i, r.isoDate, A, "constrain"), Rt = Sn(i, at, $t(at.year, at.month, at.day + g.date.days), "week"), ge = be(g.date.weeks + Rt.weeks, a, "trunc");
      u = ge, d = ge + a * n, m = ot(g.date, 0, u), f = ot(g.date, 0, d);
      break;
    }
    case "day": {
      const A = be(g.date.days, a, "trunc");
      u = A, d = A + a * n, m = ot(g.date, u), f = ot(g.date, d);
      break;
    }
  }
  const y = Lt(i, r.isoDate, m, "constrain"), p = Lt(i, r.isoDate, f, "constrain");
  let w, v;
  const D = L(y, r.time), E = L(p, r.time);
  o ? (w = it(o, D, "compatible"), v = it(o, E, "compatible")) : (w = et(D), v = et(E));
  const k = Y.fromEpochNsDiff(e, w), $ = Y.fromEpochNsDiff(v, w), S = pr(c, n < 0 ? "negative" : "positive"), Q = k.add(k).abs().subtract($.abs()).sign(), G = Math.abs(u) / a % 2 == 0, z = k.isZero() ? Math.abs(u) : k.cmp($) ? wr(Math.abs(u), Math.abs(d), Q, G, S) : Math.abs(d), Tt = new Y(l.add(l.multiply($.totalNs, l.BigInt(u)), l.multiply(k.totalNs, l.BigInt(a * n)))).fdiv($.totalNs), B = z === Math.abs(d);
  return g = { date: B ? f : m, time: Y.ZERO }, { nudgeResult: { duration: g, nudgedEpochNs: B ? v : w, didExpandCalendarUnit: B }, total: Tt };
}
function kr(n, t, e, r, o, i, a, s, c) {
  let u = n;
  const d = St(s) || r && s === "day", m = Si(u) < 0 ? -1 : 1;
  let f;
  return d ? { nudgeResult: f } = Qi(m, u, t, e, r, o, a, s, c) : f = r ? (function(g, y, p, w, v, D, E, k) {
    let $ = y;
    const S = Lt(v, p.isoDate, $.date, "constrain"), Q = L(S, p.time), G = L($t(S.year, S.month, S.day + g), p.time), z = it(w, Q, "compatible"), Tt = it(w, G, "compatible"), B = Y.fromEpochNsDiff(Tt, z);
    if (B.sign() !== g) throw new RangeError("time zone returned inconsistent Instants");
    const A = l.BigInt(Je[E] * D);
    let at = $.time.round(A, k);
    const Rt = at.subtract(B), ge = Rt.sign() !== -g;
    let Ue, ze;
    return ge ? (Ue = g, at = Rt.round(A, k), ze = at.addToEpochNs(Tt)) : (Ue = 0, ze = at.addToEpochNs(z)), { duration: ue(ot($.date, $.date.days + Ue), at), nudgedEpochNs: ze, didExpandCalendarUnit: ge };
  })(m, u, e, r, o, a, s, c) : (function(g, y, p, w, v, D) {
    let E = g;
    const k = E.time.add24HourDays(E.date.days), $ = k.round(l.BigInt(w * Je[v]), D), S = $.subtract(k), { quotient: Q } = k.divmod(ir), { quotient: G } = $.divmod(ir), z = Math.sign(G - Q) === k.sign(), Tt = S.addToEpochNs(y);
    let B = 0, A = $;
    return ie(p) === "date" && (B = G, A = $.add(Y.fromComponents(24 * -G, 0, 0, 0, 0, 0))), { duration: { date: ot(E.date, B), time: A }, nudgedEpochNs: Tt, didExpandCalendarUnit: z };
  })(u, t, i, a, s, c), u = f.duration, f.didExpandCalendarUnit && s !== "week" && (u = (function(g, y, p, w, v, D, E, k) {
    let $ = y;
    if (k === E) return $;
    const S = Tn.indexOf(E);
    for (let Q = Tn.indexOf(k) - 1; Q >= S; Q--) {
      const G = Tn[Q];
      if (G === "week" && E !== "week") continue;
      let z;
      switch (G) {
        case "year":
          z = { years: $.date.years + g, months: 0, weeks: 0, days: 0 };
          break;
        case "month": {
          const A = $.date.months + g;
          z = ot($.date, 0, 0, A);
          break;
        }
        case "week": {
          const A = $.date.weeks + g;
          z = ot($.date, 0, A);
          break;
        }
      }
      const Tt = L(Lt(D, w.isoDate, z, "constrain"), w.time);
      let B;
      if (B = v ? it(v, Tt, "compatible") : et(Tt), rr(p, B) === -g) break;
      $ = { date: z, time: Y.ZERO };
    }
    return $;
  })(m, u, f.nudgedEpochNs, e, r, o, i, ce(s, "day"))), u;
}
function Wo(n, t, e, r, o, i) {
  return St(i) || r && i === "day" ? Qi(Si(n) < 0 ? -1 : 1, n, t, e, r, o, 1, i, "trunc").total : kn(n.time.add24HourDays(n.date.days), i);
}
function Bi(n, t, e, r, o, i, a) {
  if (en(n, t) == 0) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: Y.ZERO };
  Ye(n), Ye(t);
  const s = Xi(n, t, e, r);
  return i === "nanosecond" && o === 1 ? s : kr(s, et(t), n, null, e, r, o, i, a);
}
function Ji(n, t, e, r, o, i, a, s) {
  if (ie(o) === "time") return yo(n, t, i, a, s);
  const c = Ki(n, t, e, r, o);
  return a === "nanosecond" && i === 1 ? c : kr(c, t, Zt(e, n), e, r, o, i, a, s);
}
function un(n, t, e, r, o, i) {
  const a = Be.reduce(((g, y) => {
    const p = y[0], w = y[1], v = y[2];
    return e !== "datetime" && v !== e || r.includes(w) || g.push(w, p), g;
  }), []);
  let s = Ot(t, "largestUnit", e, "auto");
  if (r.includes(s)) throw new RangeError(`largestUnit must be one of ${a.join(", ")}, not ${s}`);
  const c = an(t);
  let u = Ht(t, "trunc");
  n === "since" && (u = (function(g) {
    switch (g) {
      case "ceil":
        return "floor";
      case "floor":
        return "ceil";
      case "halfCeil":
        return "halfFloor";
      case "halfFloor":
        return "halfCeil";
      default:
        return g;
    }
  })(u));
  const d = Ot(t, "smallestUnit", e, o);
  if (r.includes(d)) throw new RangeError(`smallestUnit must be one of ${a.join(", ")}, not ${d}`);
  const m = ce(i, d);
  if (s === "auto" && (s = m), ce(s, d) !== s) throw new RangeError(`largestUnit ${s} cannot be smaller than smallestUnit ${d}`);
  const f = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[d];
  return f !== void 0 && sn(c, f, !1), { largestUnit: s, roundingIncrement: c, roundingMode: u, smallestUnit: d };
}
function So(n, t, e, r) {
  const o = wn(e), i = un(n, T(r), "time", [], "nanosecond", "second");
  let a = At(yo(h(t, M), h(o, M), i.roundingIncrement, i.smallestUnit, i.roundingMode), i.largestUnit);
  return n === "since" && (a = xt(a)), a;
}
function Go(n, t, e, r) {
  const o = yn(e), i = h(t, _), a = h(o, _);
  if (!Bt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = un(n, T(r), "date", [], "day", "day"), c = nt("%Temporal.Duration%"), u = h(t, C), d = h(o, C);
  if (te(u, d) === 0) return new c();
  let m = { date: Sn(i, u, d, s.largestUnit), time: Y.ZERO };
  if (s.smallestUnit !== "day" || s.roundingIncrement !== 1) {
    const g = L(u, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    m = kr(m, et(L(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), g, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let f = At(m, "day");
  return n === "since" && (f = xt(f)), f;
}
function Vo(n, t, e, r) {
  const o = pn(e), i = h(t, _), a = h(o, _);
  if (!Bt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = un(n, T(r), "datetime", [], "nanosecond", "day"), c = nt("%Temporal.Duration%"), u = h(t, U), d = h(o, U);
  if (en(u, d) === 0) return new c();
  let m = At(Bi(u, d, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  return n === "since" && (m = xt(m)), m;
}
function Xo(n, t, e, r) {
  const o = we(e), i = un(n, T(r), "time", [], "nanosecond", "hour");
  let a = go(h(t, q), h(o, q));
  a = hr(a, i.roundingIncrement, i.smallestUnit, i.roundingMode);
  let s = At(ue({ years: 0, months: 0, weeks: 0, days: 0 }, a), i.largestUnit);
  return n === "since" && (s = xt(s)), s;
}
function Ko(n, t, e, r) {
  const o = bn(e), i = h(t, _), a = h(o, _);
  if (!Bt(i, a)) throw new RangeError(`cannot compute difference between months of ${i} and ${a} calendars`);
  const s = un(n, T(r), "date", ["week", "day"], "month", "year"), c = nt("%Temporal.Duration%");
  if (te(h(t, C), h(o, C)) == 0) return new c();
  const u = _t(i, h(t, C), "year-month");
  u.day = 1;
  const d = Ee(i, u, "constrain"), m = _t(i, h(o, C), "year-month");
  m.day = 1;
  const f = Ee(i, m, "constrain");
  let g = { date: ot(Sn(i, d, f, s.largestUnit), 0, 0), time: Y.ZERO };
  if (s.smallestUnit !== "month" || s.roundingIncrement !== 1) {
    const p = L(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    g = kr(g, et(L(f, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), p, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let y = At(g, "day");
  return n === "since" && (y = xt(y)), y;
}
function Qo(n, t, e, r) {
  const o = vn(e), i = h(t, _), a = h(o, _);
  if (!Bt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = un(n, T(r), "datetime", [], "nanosecond", "hour"), c = h(t, M), u = h(o, M), d = nt("%Temporal.Duration%");
  let m;
  if (ie(s.largestUnit) !== "date") m = At(yo(c, u, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  else {
    const f = h(t, j);
    if (!zi(f, h(o, j))) throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");
    if (l.equal(c, u)) return new d();
    m = At(Ji(c, u, f, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), "hour");
  }
  return n === "since" && (m = xt(m)), m;
}
function tn({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, a) {
  let s = e, c = i;
  return s += a.sec, c += a.subsec, pe(n, t, s, r, o, c);
}
function Jr(n, t) {
  const e = t.addToEpochNs(n);
  return Jt(e), e;
}
function _n(n, t, e, r, o = "constrain") {
  if (Tr(r.date) === 0) return Jr(n, r.time);
  const i = Zt(t, n);
  return Jr(it(t, L(Lt(e, i.isoDate, r.date, o), i.time), "compatible"), r.time);
}
function Bo(n, t, e) {
  let r = zt(e);
  n === "subtract" && (r = xt(r));
  const o = ce(oe(t), oe(r));
  if (St(o)) throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");
  const i = Xt(t), a = Xt(r);
  return At(ue({ years: 0, months: 0, weeks: 0, days: 0 }, i.time.add(a.time)), o);
}
function Jo(n, t, e) {
  let r = zt(e);
  n === "subtract" && (r = xt(r));
  const o = oe(r);
  if (ie(o) === "date") throw new RangeError(`Duration field ${o} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);
  const i = Xt(r);
  return Vt(Jr(h(t, M), i.time));
}
function ti(n, t, e, r) {
  const o = h(t, _);
  let i = zt(e);
  n === "subtract" && (i = xt(i));
  const a = Vi(i), s = N(T(r));
  return bt(Lt(o, h(t, C), a, s), o);
}
function ei(n, t, e, r) {
  let o = zt(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), a = h(t, _), s = Xt(o), c = h(t, U), u = tn(c.time, s.time), d = ot(s.date, u.deltaDays);
  return Cr(d.years, d.months, d.weeks, d.days, 0, 0, 0, 0, 0, 0), Pt(L(Lt(a, c.isoDate, d, i), u), a);
}
function ni(n, t, e) {
  let r = zt(e);
  n === "subtract" && (r = xt(r));
  const o = Xt(r), { hour: i, minute: a, second: s, millisecond: c, microsecond: u, nanosecond: d } = tn(h(t, q), o.time);
  return ae(Dr(i, a, s, c, u, d, "reject"));
}
function ri(n, t, e, r) {
  let o = zt(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), a = dr(o), s = h(t, _), c = _t(s, h(t, C), "year-month");
  c.day = 1;
  let u = Ee(s, c, "constrain");
  if (a < 0) {
    const m = Lt(s, u, { months: 1 }, "constrain");
    u = $t(m.year, m.month, m.day - 1);
  }
  const d = Vi(o);
  return Pe(u), Ve(Rn(s, _t(s, Lt(s, u, d, i), "year-month"), i), s);
}
function oi(n, t, e, r) {
  let o = zt(e);
  n === "subtract" && (o = xt(o));
  const i = N(T(r)), a = h(t, j), s = h(t, _), c = We(o);
  return rt(_n(h(t, M), a, s, c, i), a, s);
}
function be(n, t, e) {
  const r = Math.trunc(n / t), o = n % t, i = n < 0 ? "negative" : "positive", a = Math.abs(r), s = a + 1, c = kt(Math.abs(2 * o) - t), u = a % 2 == 0, d = pr(e, i), m = o === 0 ? a : wr(a, s, c, u, d);
  return t * (i === "positive" ? m : -m);
}
function to(n, t, e, r) {
  const o = Je[e] * t;
  return (function(i, a, s) {
    const c = re(i), u = re(a), d = l.divide(c, u), m = l.remainder(c, u), f = pr(s, "positive");
    let g, y;
    l.lessThan(c, Nt) ? (g = l.subtract(d, On), y = d) : (g = d, y = l.add(d, On));
    const p = rr(Ce(l.multiply(m, ao)), u) * (l.lessThan(c, Nt) ? -1 : 1) + 0, w = l.equal(m, Nt) ? d : wr(g, y, p, ui(g), f);
    return l.multiply(w, u);
  })(n, l.BigInt(o), r);
}
function eo(n, t, e, r) {
  Br(n);
  const { year: o, month: i, day: a } = n.isoDate, s = no(n.time, t, e, r);
  return L($t(o, i, a + s.deltaDays), s);
}
function no({ hour: n, minute: t, second: e, millisecond: r, microsecond: o, nanosecond: i }, a, s, c) {
  let u;
  switch (s) {
    case "day":
    case "hour":
      u = 1e3 * (1e3 * (1e3 * (60 * (60 * n + t) + e) + r) + o) + i;
      break;
    case "minute":
      u = 1e3 * (1e3 * (1e3 * (60 * t + e) + r) + o) + i;
      break;
    case "second":
      u = 1e3 * (1e3 * (1e3 * e + r) + o) + i;
      break;
    case "millisecond":
      u = 1e3 * (1e3 * r + o) + i;
      break;
    case "microsecond":
      u = 1e3 * o + i;
      break;
    case "nanosecond":
      u = i;
  }
  const d = Je[s], m = be(u, d * a, c) / d;
  switch (s) {
    case "day":
      return { deltaDays: m, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
    case "hour":
      return pe(m, 0, 0, 0, 0, 0);
    case "minute":
      return pe(n, m, 0, 0, 0, 0);
    case "second":
      return pe(n, t, m, 0, 0, 0);
    case "millisecond":
      return pe(n, t, e, m, 0, 0);
    case "microsecond":
      return pe(n, t, e, r, m, 0);
    case "nanosecond":
      return pe(n, t, e, r, o, m);
    default:
      throw new Error(`Invalid unit ${s}`);
  }
}
function hr(n, t, e, r) {
  const o = Je[e];
  return n.round(l.BigInt(o * t), r);
}
function kn(n, t) {
  const e = Je[t];
  return n.fdiv(l.BigInt(e));
}
function te(n, t) {
  return n.year !== t.year ? kt(n.year - t.year) : n.month !== t.month ? kt(n.month - t.month) : n.day !== t.day ? kt(n.day - t.day) : 0;
}
function ro(n, t) {
  return n.hour !== t.hour ? kt(n.hour - t.hour) : n.minute !== t.minute ? kt(n.minute - t.minute) : n.second !== t.second ? kt(n.second - t.second) : n.millisecond !== t.millisecond ? kt(n.millisecond - t.millisecond) : n.microsecond !== t.microsecond ? kt(n.microsecond - t.microsecond) : n.nanosecond !== t.nanosecond ? kt(n.nanosecond - t.nanosecond) : 0;
}
function en(n, t) {
  const e = te(n.isoDate, t.isoDate);
  return e !== 0 ? e : ro(n.time, t.time);
}
function ta(n) {
  const t = mr(n);
  return globalThis.BigInt !== void 0 ? globalThis.BigInt(t.toString(10)) : t;
}
function Ft(n, t) {
  const e = re(n), { quotient: r, remainder: o } = fn(e, An);
  let i = l.toNumber(r);
  return t === "floor" && l.toNumber(o) < 0 && (i -= 1), t === "ceil" && l.toNumber(o) > 0 && (i += 1), i;
}
function Kt(n) {
  if (!Number.isInteger(n)) throw new RangeError("epoch milliseconds must be an integer");
  return l.multiply(l.BigInt(n), An);
}
function mr(n) {
  let t = n;
  if (typeof n == "object") {
    const e = n[Symbol.toPrimitive];
    e && typeof e == "function" && (t = e.call(n, "number"));
  }
  if (typeof t == "number") throw new TypeError("cannot convert number to bigint");
  return typeof t == "bigint" ? l.BigInt(t.toString(10)) : l.BigInt(t);
}
const oo = (() => {
  let n = l.BigInt(Date.now() % 1e6);
  return () => {
    const t = Date.now(), e = l.BigInt(t), r = l.add(Kt(t), n);
    return n = l.remainder(e, An), l.greaterThan(r, Qe) ? Qe : l.lessThan(r, $n) ? $n : r;
  };
})();
function hn() {
  return new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function kt(n) {
  return n < 0 ? -1 : n > 0 ? 1 : n;
}
function T(n) {
  if (n === void 0) return /* @__PURE__ */ Object.create(null);
  if (H(n) && n !== null) return n;
  throw new TypeError("Options parameter must be an object, not " + (n === null ? "null" : typeof n));
}
function Le(n, t) {
  const e = /* @__PURE__ */ Object.create(null);
  return e[n] = t, e;
}
function le(n, t, e, r) {
  let o = n[t];
  if (o !== void 0) {
    if (o = vr(o), !e.includes(o)) throw new RangeError(`${t} must be one of ${e.join(", ")}, not ${o}`);
    return o;
  }
  if (r === he) throw new RangeError(`${t} option is required`);
  return r;
}
function Et(n) {
  const t = jn(n);
  if (!Ya.includes(jn(t))) throw new RangeError(`invalid calendar identifier ${t}`);
  switch (t) {
    case "ethiopic-amete-alem":
      return "ethioaa";
    case "islamicc":
      return "islamic-civil";
  }
  return t;
}
function jn(n) {
  let t = "";
  for (let e = 0; e < n.length; e++) {
    const r = n.charCodeAt(e);
    t += r >= 65 && r <= 90 ? String.fromCharCode(r + 32) : String.fromCharCode(r);
  }
  return t;
}
function Me(n) {
  throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${n === "PlainMonthDay" ? "Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))" : `Temporal.${n}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`);
}
const Ua = new RegExp(`^${Ei.source}$`), za = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);
function ea(n, t, e, r = n(t), o = n(e)) {
  let i = t, a = e, s = r, c = o;
  for (; a - i > 1; ) {
    let u = Math.trunc((i + a) / 2);
    const d = n(u);
    d === s ? (i = u, s = d) : d === c && (a = u, c = d);
  }
  return a;
}
function na(n) {
  return [...n];
}
function ra(n, t) {
  if (n !== "gregory" && n !== "iso8601") return;
  const e = Kn[n];
  let r = t.year;
  const { dayOfWeek: o, dayOfYear: i, daysInYear: a } = e.isoToDate(t, { dayOfWeek: !0, dayOfYear: !0, daysInYear: !0 }), s = e.getFirstDayOfWeek(), c = e.getMinimalDaysInFirstWeek();
  let u = (o + 7 - s) % 7, d = (o - i + 7001 - s) % 7, m = Math.floor((i - 1 + d) / 7);
  if (7 - d >= c && ++m, m == 0) m = (function(f, g, y, p) {
    let w = (p - f - y + 1) % 7;
    w < 0 && (w += 7);
    let v = Math.floor((y + w - 1) / 7);
    return 7 - w >= g && ++v, v;
  })(s, c, i + e.isoToDate(e.dateAdd(t, { years: -1 }, "constrain"), { daysInYear: !0 }).daysInYear, o), r--;
  else if (i >= a - 5) {
    let f = (u + a - i) % 7;
    f < 0 && (f += 7), 6 - f >= c && i + 7 - u > a && (m = 1, r++);
  }
  return { week: m, year: r };
}
function ii(n, t, e, r, o) {
  if (t !== o.year) {
    if (n * (t - o.year) > 0) return !0;
  } else if (e !== o.month) {
    if (n * (e - o.month) > 0) return !0;
  } else if (r !== o.day && n * (r - o.day) > 0) return !0;
  return !1;
}
const Kn = {};
function je(n) {
  if (!n.startsWith("M")) throw new RangeError(`Invalid month code: ${n}.  Month codes must start with M.`);
  const t = +n.slice(1);
  if (Number.isNaN(t)) throw new RangeError(`Invalid month code: ${n}`);
  return t;
}
function Qt(n, t = !1) {
  return `M${`${n}`.padStart(2, "0")}${t ? "L" : ""}`;
}
function po(n, t = void 0, e = 12) {
  let { month: r, monthCode: o } = n;
  if (o === void 0) {
    if (r === void 0) throw new TypeError("Either month or monthCode are required");
    t === "reject" && K(r, 1, e), t === "constrain" && (r = wt(r, 1, e)), o = Qt(r);
  } else {
    const i = je(o);
    if (o !== Qt(i)) throw new RangeError(`Invalid month code: ${o}`);
    if (r !== void 0 && r !== i) throw new RangeError(`monthCode ${o} and month ${r} must match if both are present`);
    if (r = i, r < 1 || r > e) throw new RangeError(`Invalid monthCode: ${o}`);
  }
  return { ...n, month: r, monthCode: o };
}
Kn.iso8601 = { resolveFields(n, t) {
  if ((t === "date" || t === "year-month") && n.year === void 0) throw new TypeError("year is required");
  if ((t === "date" || t === "month-day") && n.day === void 0) throw new TypeError("day is required");
  Object.assign(n, po(n));
}, dateToISO: (n, t) => Mn(n.year, n.month, n.day, t), monthDayToISOReferenceDate(n, t) {
  const { month: e, day: r } = Mn(n.year ?? 1972, n.month, n.day, t);
  return { month: e, day: r, year: 1972 };
}, extraFields: () => [], fieldKeysToIgnore(n) {
  const t = /* @__PURE__ */ new Set();
  for (let e = 0; e < n.length; e++) {
    const r = n[e];
    t.add(r), r === "month" ? t.add("monthCode") : r === "monthCode" && t.add("month");
  }
  return na(t);
}, dateAdd(n, { years: t = 0, months: e = 0, weeks: r = 0, days: o = 0 }, i) {
  let { year: a, month: s, day: c } = n;
  return a += t, s += e, { year: a, month: s } = ke(a, s), { year: a, month: s, day: c } = Mn(a, s, c, i), c += o + 7 * r, $t(a, s, c);
}, dateUntil(n, t, e) {
  const r = -te(n, t);
  if (r === 0) return { years: 0, months: 0, weeks: 0, days: 0 };
  let o, i = 0, a = 0;
  if (e === "year" || e === "month") {
    let d = t.year - n.year;
    for (d !== 0 && (d -= r); !ii(r, n.year + d, n.month, n.day, t); ) i = d, d += r;
    let m = r;
    for (o = ke(n.year + i, n.month + m); !ii(r, o.year, o.month, n.day, t); ) a = m, m += r, o = ke(o.year, o.month + r);
    e === "month" && (a += 12 * i, i = 0);
  }
  o = ke(n.year + i, n.month + a);
  const s = Gi(o.year, o.month, n.day);
  let c = 0, u = Ne(t.year, t.month - 1, t.day) - Ne(s.year, s.month - 1, s.day);
  return e === "week" && (c = Math.trunc(u / 7), u %= 7), { years: i, months: a, weeks: c, days: u };
}, isoToDate({ year: n, month: t, day: e }, r) {
  const o = { era: void 0, eraYear: void 0, year: n, month: t, day: e, daysInWeek: 7, monthsInYear: 12 };
  if (r.monthCode && (o.monthCode = Qt(t)), r.dayOfWeek) {
    const i = t + (t < 3 ? 10 : -2), a = n - (t < 3 ? 1 : 0), s = Math.floor(a / 100), c = a - 100 * s, u = (e + Math.floor(2.6 * i - 0.2) + (c + Math.floor(c / 4)) + (Math.floor(s / 4) - 2 * s)) % 7;
    o.dayOfWeek = u + (u <= 0 ? 7 : 0);
  }
  if (r.dayOfYear) {
    let i = e;
    for (let a = t - 1; a > 0; a--) i += $e(n, a);
    o.dayOfYear = i;
  }
  return r.weekOfYear && (o.weekOfYear = ra("iso8601", { year: n, month: t, day: e })), r.daysInMonth && (o.daysInMonth = $e(n, t)), (r.daysInYear || r.inLeapYear) && (o.inLeapYear = lr(n), o.daysInYear = o.inLeapYear ? 366 : 365), o;
}, getFirstDayOfWeek: () => 1, getMinimalDaysInFirstWeek: () => 4 };
class X {
  constructor(t) {
    if (this.map = /* @__PURE__ */ new Map(), this.calls = 0, this.hits = 0, this.misses = 0, t !== void 0) {
      let e = 0;
      for (const r of t.map.entries()) {
        if (++e > X.MAX_CACHE_ENTRIES) break;
        this.map.set(...r);
      }
    }
  }
  get(t) {
    const e = this.map.get(t);
    return e && (this.hits++, this.report()), this.calls++, e;
  }
  set(t, e) {
    this.map.set(t, e), this.misses++, this.report();
  }
  report() {
  }
  setObject(t) {
    if (X.objectMap.get(t)) throw new RangeError("object already cached");
    X.objectMap.set(t, this), this.report();
  }
  static getCacheForObject(t) {
    let e = X.objectMap.get(t);
    return e || (e = new X(), X.objectMap.set(t, e)), e;
  }
}
function oa({ isoYear: n, isoMonth: t, isoDay: e }) {
  return `${Xn(n)}-${jt(t)}-${jt(e)}T00:00Z`;
}
function Lr(n, t) {
  return { years: n.year - t.year, months: n.month - t.month, days: n.day - t.day };
}
X.objectMap = /* @__PURE__ */ new WeakMap(), X.MAX_CACHE_ENTRIES = 1e3;
class Ae {
  constructor() {
    this.eras = [], this.hasEra = !1, this.erasBeginMidYear = !1;
  }
  getFormatter() {
    return this.formatter === void 0 && (this.formatter = new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`, { day: "numeric", month: "numeric", year: "numeric", era: "short", timeZone: "UTC" })), this.formatter;
  }
  getCalendarParts(t) {
    let e = this.getFormatter(), r = new Date(t);
    if (t === "-271821-04-19T00:00Z") {
      const o = e.resolvedOptions();
      e = new Intl.DateTimeFormat(o.locale, { ...o, timeZone: "Etc/GMT+1" }), r = /* @__PURE__ */ new Date("-271821-04-20T00:00Z");
    }
    try {
      return e.formatToParts(r);
    } catch {
      throw new RangeError(`Invalid ISO date: ${t}`);
    }
  }
  isoToCalendarDate(t, e) {
    const { year: r, month: o, day: i } = t, a = JSON.stringify({ func: "isoToCalendarDate", isoYear: r, isoMonth: o, isoDay: i, id: this.id }), s = e.get(a);
    if (s) return s;
    const c = oa({ isoYear: r, isoMonth: o, isoDay: i }), u = this.getCalendarParts(c), d = {};
    for (let f = 0; f < u.length; f++) {
      const { type: g, value: y } = u[f];
      if (g !== "year" && g !== "relatedYear" || (this.hasEra ? d.eraYear = +y : d.year = +y), g === "month") {
        const p = /^([0-9]*)(.*?)$/.exec(y);
        if (!p || p.length != 3 || !p[1] && !p[2]) throw new RangeError(`Unexpected month: ${y}`);
        if (d.month = p[1] ? +p[1] : 1, d.month < 1) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);
        if (d.month > 13) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
        p[2] && (d.monthExtra = p[2]);
      }
      g === "day" && (d.day = +y), this.hasEra && g === "era" && y != null && y !== "" && (d.era = y.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu, "").replace(/ /g, "-").toLowerCase());
    }
    if (this.hasEra && d.eraYear === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
    if (this.hasEra) {
      const f = this.eras.find(((g) => d.era === g.genericName));
      f && (d.era = f.code);
    }
    if (this.reviseIntlEra) {
      const { era: f, eraYear: g } = this.reviseIntlEra(d, t);
      d.era = f, d.eraYear = g;
    }
    this.checkIcuBugs && this.checkIcuBugs(t);
    const m = this.adjustCalendarDate(d, e, "constrain", !0);
    if (m.year === void 0) throw new RangeError(`Missing year converting ${JSON.stringify(t)}`);
    if (m.month === void 0) throw new RangeError(`Missing month converting ${JSON.stringify(t)}`);
    if (m.day === void 0) throw new RangeError(`Missing day converting ${JSON.stringify(t)}`);
    return e.set(a, m), ["constrain", "reject"].forEach(((f) => {
      const g = JSON.stringify({ func: "calendarToIsoDate", year: m.year, month: m.month, day: m.day, overflow: f, id: this.id });
      e.set(g, t);
    })), m;
  }
  validateCalendarDate(t) {
    const { month: e, year: r, day: o, eraYear: i, monthCode: a, monthExtra: s } = t;
    if (s !== void 0) throw new RangeError("Unexpected `monthExtra` value");
    if (r === void 0 && i === void 0) throw new TypeError("year or eraYear is required");
    if (e === void 0 && a === void 0) throw new TypeError("month or monthCode is required");
    if (o === void 0) throw new RangeError("Missing day");
    if (a !== void 0) {
      if (typeof a != "string") throw new RangeError("monthCode must be a string, not " + typeof a);
      if (!/^M([01]?\d)(L?)$/.test(a)) throw new RangeError(`Invalid monthCode: ${a}`);
    }
    if (this.hasEra && t.era === void 0 != (t.eraYear === void 0)) throw new TypeError("properties era and eraYear must be provided together");
  }
  adjustCalendarDate(t, e = void 0, r = "constrain", o = !1) {
    if (this.calendarType === "lunisolar") throw new RangeError("Override required for lunisolar calendars");
    let i = t;
    this.validateCalendarDate(i);
    const a = this.monthsInYear(i, e);
    let { month: s, monthCode: c } = i;
    return { month: s, monthCode: c } = po(i, r, a), { ...i, month: s, monthCode: c };
  }
  regulateMonthDayNaive(t, e, r) {
    const o = this.monthsInYear(t, r);
    let { month: i, day: a } = t;
    return e === "reject" ? (K(i, 1, o), K(a, 1, this.maximumMonthLength(t))) : (i = wt(i, 1, o), a = wt(a, 1, this.maximumMonthLength({ ...t, month: i }))), { ...t, month: i, day: a };
  }
  calendarToIsoDate(t, e = "constrain", r) {
    const o = t;
    let i = this.adjustCalendarDate(t, r, e, !1);
    i = this.regulateMonthDayNaive(i, e, r);
    const { year: a, month: s, day: c } = i, u = JSON.stringify({ func: "calendarToIsoDate", year: a, month: s, day: c, overflow: e, id: this.id });
    let d, m = r.get(u);
    if (m || o.year !== void 0 && o.month !== void 0 && o.day !== void 0 && (o.year !== i.year || o.month !== i.month || o.day !== i.day) && (d = JSON.stringify({ func: "calendarToIsoDate", year: o.year, month: o.month, day: o.day, overflow: e, id: this.id }), m = r.get(d), m)) return m;
    let f = this.estimateIsoDate({ year: a, month: s, day: c });
    const g = (D) => {
      let E = this.addDaysIso(f, D);
      if (i.day > this.minimumMonthLength(i)) {
        let k = this.isoToCalendarDate(E, r);
        for (; k.month !== s || k.year !== a; ) {
          if (e === "reject") throw new RangeError(`day ${c} does not exist in month ${s} of year ${a}`);
          E = this.addDaysIso(E, -1), k = this.isoToCalendarDate(E, r);
        }
      }
      return E;
    };
    let y = 0, p = this.isoToCalendarDate(f, r), w = Lr(i, p);
    if (w.years !== 0 || w.months !== 0 || w.days !== 0) {
      const D = 365 * w.years + 30 * w.months + w.days;
      f = this.addDaysIso(f, D), p = this.isoToCalendarDate(f, r), w = Lr(i, p), w.years === 0 && w.months === 0 ? f = g(w.days) : y = this.compareCalendarDates(i, p);
    }
    let v = 8;
    for (; y; ) {
      f = this.addDaysIso(f, y * v);
      const D = p;
      p = this.isoToCalendarDate(f, r);
      const E = y;
      if (y = this.compareCalendarDates(i, p), y) {
        if (w = Lr(i, p), w.years === 0 && w.months === 0) f = g(w.days), y = 0;
        else if (E && y !== E) if (v > 1) v /= 2;
        else {
          if (e === "reject") throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({ ...o })}`);
          this.compareCalendarDates(p, D) > 0 && (f = this.addDaysIso(f, -1)), y = 0;
        }
      }
    }
    if (r.set(u, f), d && r.set(d, f), i.year === void 0 || i.month === void 0 || i.day === void 0 || i.monthCode === void 0 || this.hasEra && (i.era === void 0 || i.eraYear === void 0)) throw new RangeError("Unexpected missing property");
    return f;
  }
  compareCalendarDates(t, e) {
    return t.year !== e.year ? kt(t.year - e.year) : t.month !== e.month ? kt(t.month - e.month) : t.day !== e.day ? kt(t.day - e.day) : 0;
  }
  regulateDate(t, e = "constrain", r) {
    const o = this.calendarToIsoDate(t, e, r);
    return this.isoToCalendarDate(o, r);
  }
  addDaysIso(t, e) {
    return $t(t.year, t.month, t.day + e);
  }
  addDaysCalendar(t, e, r) {
    const o = this.calendarToIsoDate(t, "constrain", r), i = this.addDaysIso(o, e);
    return this.isoToCalendarDate(i, r);
  }
  addMonthsCalendar(t, e, r, o) {
    let i = t;
    const { day: a } = i;
    for (let s = 0, c = Math.abs(e); s < c; s++) {
      const { month: u } = i, d = i, m = e < 0 ? -Math.max(a, this.daysInPreviousMonth(i, o)) : this.daysInMonth(i, o), f = this.calendarToIsoDate(i, "constrain", o);
      let g = this.addDaysIso(f, m);
      if (i = this.isoToCalendarDate(g, o), e > 0) {
        const y = this.monthsInYear(d, o);
        for (; i.month - 1 != u % y; ) g = this.addDaysIso(g, -1), i = this.isoToCalendarDate(g, o);
      }
      i.day !== a && (i = this.regulateDate({ ...i, day: a }, "constrain", o));
    }
    if (r === "reject" && i.day !== a) throw new RangeError(`Day ${a} does not exist in resulting calendar month`);
    return i;
  }
  addCalendar(t, { years: e = 0, months: r = 0, weeks: o = 0, days: i = 0 }, a, s) {
    const { year: c, day: u, monthCode: d } = t, m = this.adjustCalendarDate({ year: c + e, monthCode: d, day: u }, s), f = this.addMonthsCalendar(m, r, a, s), g = i + 7 * o;
    return this.addDaysCalendar(f, g, s);
  }
  untilCalendar(t, e, r, o) {
    let i = 0, a = 0, s = 0, c = 0;
    switch (r) {
      case "day":
        i = this.calendarDaysUntil(t, e, o);
        break;
      case "week": {
        const u = this.calendarDaysUntil(t, e, o);
        i = u % 7, a = (u - i) / 7;
        break;
      }
      case "month":
      case "year": {
        const u = this.compareCalendarDates(e, t);
        if (!u) return { years: 0, months: 0, weeks: 0, days: 0 };
        const d = e.year - t.year, m = e.day - t.day;
        if (r === "year" && d) {
          let y = 0;
          e.monthCode > t.monthCode && (y = 1), e.monthCode < t.monthCode && (y = -1), y || (y = Math.sign(m)), c = y * u < 0 ? d - u : d;
        }
        let f, g = c ? this.addCalendar(t, { years: c }, "constrain", o) : t;
        do
          s += u, f = g, g = this.addMonthsCalendar(f, u, "constrain", o), g.day !== t.day && (g = this.regulateDate({ ...g, day: t.day }, "constrain", o));
        while (this.compareCalendarDates(e, g) * u >= 0);
        s -= u, i = this.calendarDaysUntil(f, e, o);
        break;
      }
    }
    return { years: c, months: s, weeks: a, days: i };
  }
  daysInMonth(t, e) {
    const { day: r } = t, o = this.maximumMonthLength(t), i = this.minimumMonthLength(t);
    if (i === o) return i;
    const a = r <= o - i ? o : i, s = this.calendarToIsoDate(t, "constrain", e), c = this.addDaysIso(s, a), u = this.isoToCalendarDate(c, e), d = this.addDaysIso(c, -u.day);
    return this.isoToCalendarDate(d, e).day;
  }
  daysInPreviousMonth(t, e) {
    const { day: r, month: o, year: i } = t;
    let a = { year: o > 1 ? i : i - 1, month: o, day: 1 };
    const s = o > 1 ? o - 1 : this.monthsInYear(a, e);
    a = { ...a, month: s };
    const c = this.minimumMonthLength(a), u = this.maximumMonthLength(a);
    if (c === u) return u;
    const d = this.calendarToIsoDate(t, "constrain", e), m = this.addDaysIso(d, -r);
    return this.isoToCalendarDate(m, e).day;
  }
  startOfCalendarYear(t) {
    return { year: t.year, month: 1, monthCode: "M01", day: 1 };
  }
  startOfCalendarMonth(t) {
    return { year: t.year, month: t.month, day: 1 };
  }
  calendarDaysUntil(t, e, r) {
    const o = this.calendarToIsoDate(t, "constrain", r), i = this.calendarToIsoDate(e, "constrain", r);
    return Ne(i.year, i.month - 1, i.day) - Ne(o.year, o.month - 1, o.day);
  }
  monthDaySearchStartYear(t, e) {
    return 1972;
  }
  monthDayFromFields(t, e, r) {
    let o, i, a, s, c, { era: u, eraYear: d, year: m, month: f, monthCode: g, day: y } = t;
    if (f !== void 0 && m === void 0 && (!this.hasEra || u === void 0 || d === void 0)) throw new TypeError("when month is present, year (or era and eraYear) are required");
    (g === void 0 || m !== void 0 || this.hasEra && d !== void 0) && ({ monthCode: g, day: y } = this.isoToCalendarDate(this.calendarToIsoDate(t, e, r), r));
    const p = { year: this.monthDaySearchStartYear(g, y), month: 12, day: 31 }, w = this.isoToCalendarDate(p, r), v = w.monthCode > g || w.monthCode === g && w.day >= y ? w.year : w.year - 1;
    for (let D = 0; D < 20; D++) {
      const E = this.adjustCalendarDate({ day: y, monthCode: g, year: v - D }, r), k = this.calendarToIsoDate(E, "constrain", r), $ = this.isoToCalendarDate(k, r);
      if ({ year: o, month: i, day: a } = k, $.monthCode === g && $.day === y) return { month: i, day: a, year: o };
      if (e === "constrain") {
        const S = this.maxLengthOfMonthCodeInAnyYear($.monthCode);
        if ($.monthCode === g && $.day === S && y > S) return { month: i, day: a, year: o };
        (s === void 0 || $.monthCode === s.monthCode && $.day > s.day) && (s = $, c = k);
      }
    }
    if (e === "constrain" && c !== void 0) return c;
    throw new RangeError(`No recent ${this.id} year with monthCode ${g} and day ${y}`);
  }
  getFirstDayOfWeek() {
  }
  getMinimalDaysInFirstWeek() {
  }
}
class Za extends Ae {
  constructor() {
    super(...arguments), this.id = "hebrew", this.calendarType = "lunisolar", this.months = { Tishri: { leap: 1, regular: 1, monthCode: "M01", days: 30 }, Heshvan: { leap: 2, regular: 2, monthCode: "M02", days: { min: 29, max: 30 } }, Kislev: { leap: 3, regular: 3, monthCode: "M03", days: { min: 29, max: 30 } }, Tevet: { leap: 4, regular: 4, monthCode: "M04", days: 29 }, Shevat: { leap: 5, regular: 5, monthCode: "M05", days: 30 }, Adar: { leap: void 0, regular: 6, monthCode: "M06", days: 29 }, "Adar I": { leap: 6, regular: void 0, monthCode: "M05L", days: 30 }, "Adar II": { leap: 7, regular: void 0, monthCode: "M06", days: 29 }, Nisan: { leap: 8, regular: 7, monthCode: "M07", days: 30 }, Iyar: { leap: 9, regular: 8, monthCode: "M08", days: 29 }, Sivan: { leap: 10, regular: 9, monthCode: "M09", days: 30 }, Tamuz: { leap: 11, regular: 10, monthCode: "M10", days: 29 }, Av: { leap: 12, regular: 11, monthCode: "M11", days: 30 }, Elul: { leap: 13, regular: 12, monthCode: "M12", days: 29 } };
  }
  inLeapYear(t) {
    const { year: e } = t;
    return (7 * e + 1) % 19 < 7;
  }
  monthsInYear(t) {
    return this.inLeapYear(t) ? 13 : 12;
  }
  minimumMonthLength(t) {
    return this.minMaxMonthLength(t, "min");
  }
  maximumMonthLength(t) {
    return this.minMaxMonthLength(t, "max");
  }
  minMaxMonthLength(t, e) {
    const { month: r, year: o } = t, i = this.getMonthCode(o, r), a = Object.entries(this.months).find(((c) => c[1].monthCode === i));
    if (a === void 0) throw new RangeError(`unmatched Hebrew month: ${r}`);
    const s = a[1].days;
    return typeof s == "number" ? s : s[e];
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    return ["M04", "M06", "M08", "M10", "M12"].includes(t) ? 29 : 30;
  }
  estimateIsoDate(t) {
    const { year: e } = t;
    return { year: e - 3760, month: 1, day: 1 };
  }
  getMonthCode(t, e) {
    return this.inLeapYear({ year: t }) ? e === 6 ? Qt(5, !0) : Qt(e < 6 ? e : e - 1) : Qt(e);
  }
  adjustCalendarDate(t, e, r = "constrain", o = !1) {
    let { year: i, month: a, monthCode: s, day: c, monthExtra: u } = t;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (u) {
        const d = this.months[u];
        if (!d) throw new RangeError(`Unrecognized month from formatToParts: ${u}`);
        a = this.inLeapYear({ year: i }) ? d.leap : d.regular;
      }
      return s = this.getMonthCode(i, a), { year: i, month: a, day: c, monthCode: s };
    }
    if (this.validateCalendarDate(t), a === void 0) if (s.endsWith("L")) {
      if (s !== "M05L") throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${s}`);
      if (a = 6, !this.inLeapYear({ year: i })) {
        if (r === "reject") throw new RangeError(`Hebrew monthCode M05L is invalid in year ${i} which is not a leap year`);
        a = 6, s = "M06";
      }
    } else {
      a = je(s), this.inLeapYear({ year: i }) && a >= 6 && a++;
      const d = this.monthsInYear({ year: i });
      if (a < 1 || a > d) throw new RangeError(`Invalid monthCode: ${s}`);
    }
    else if (r === "reject" ? (K(a, 1, this.monthsInYear({ year: i })), K(c, 1, this.maximumMonthLength({ year: i, month: a }))) : (a = wt(a, 1, this.monthsInYear({ year: i })), c = wt(c, 1, this.maximumMonthLength({ year: i, month: a }))), s === void 0) s = this.getMonthCode(i, a);
    else if (this.getMonthCode(i, a) !== s) throw new RangeError(`monthCode ${s} doesn't correspond to month ${a} in Hebrew year ${i}`);
    return { ...t, day: c, month: a, monthCode: s, year: i };
  }
}
class ln extends Ae {
  constructor() {
    super(...arguments), this.calendarType = "lunar", this.DAYS_PER_ISLAMIC_YEAR = 354 + 11 / 30, this.DAYS_PER_ISO_YEAR = 365.2425;
  }
  inLeapYear(t, e) {
    const r = { year: t.year, month: 1, monthCode: "M01", day: 1 }, o = { year: t.year + 1, month: 1, monthCode: "M01", day: 1 };
    return this.calendarDaysUntil(r, o, e) === 355;
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength() {
    return 29;
  }
  maximumMonthLength() {
    return 30;
  }
  maxLengthOfMonthCodeInAnyYear() {
    return 30;
  }
  estimateIsoDate(t) {
    const { year: e } = this.adjustCalendarDate(t);
    return { year: Math.floor(e * this.DAYS_PER_ISLAMIC_YEAR / this.DAYS_PER_ISO_YEAR) + 622, month: 1, day: 1 };
  }
}
class Fa extends ln {
  constructor() {
    super(...arguments), this.id = "islamic";
  }
}
class qa extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-umalqura";
  }
}
class Ha extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-tbla";
  }
}
class Wa extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-civil";
  }
}
class Sa extends ln {
  constructor() {
    super(...arguments), this.id = "islamic-rgsa";
  }
}
class Ga extends ln {
  constructor() {
    super(...arguments), this.id = "islamicc";
  }
}
class Va extends Ae {
  constructor() {
    super(...arguments), this.id = "persian", this.calendarType = "solar";
  }
  inLeapYear(t, e) {
    return this.daysInMonth({ year: t.year, month: 12, day: 1 }, e) === 30;
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(t) {
    const { month: e } = t;
    return e === 12 ? 29 : e <= 6 ? 31 : 30;
  }
  maximumMonthLength(t) {
    const { month: e } = t;
    return e === 12 ? 30 : e <= 6 ? 31 : 30;
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    return je(t) <= 6 ? 31 : 30;
  }
  estimateIsoDate(t) {
    const { year: e } = this.adjustCalendarDate(t);
    return { year: e + 621, month: 1, day: 1 };
  }
}
class Xa extends Ae {
  constructor() {
    super(...arguments), this.id = "indian", this.calendarType = "solar", this.months = { 1: { length: 30, month: 3, day: 22, leap: { length: 31, month: 3, day: 21 } }, 2: { length: 31, month: 4, day: 21 }, 3: { length: 31, month: 5, day: 22 }, 4: { length: 31, month: 6, day: 22 }, 5: { length: 31, month: 7, day: 23 }, 6: { length: 31, month: 8, day: 23 }, 7: { length: 30, month: 9, day: 23 }, 8: { length: 30, month: 10, day: 23 }, 9: { length: 30, month: 11, day: 22 }, 10: { length: 30, month: 12, day: 22 }, 11: { length: 30, month: 1, nextYear: !0, day: 21 }, 12: { length: 30, month: 2, nextYear: !0, day: 20 } }, this.vulnerableToBceBug = (/* @__PURE__ */ new Date("0000-01-01T00:00Z")).toLocaleDateString("en-US-u-ca-indian", { timeZone: "UTC" }) !== "10/11/-79 Saka";
  }
  inLeapYear(t) {
    return wo(t.year + 78);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(t) {
    return this.getMonthInfo(t).length;
  }
  maximumMonthLength(t) {
    return this.getMonthInfo(t).length;
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    const e = je(t);
    let r = this.months[e];
    return r = r.leap ?? r, r.length;
  }
  getMonthInfo(t) {
    const { month: e } = t;
    let r = this.months[e];
    if (r === void 0) throw new RangeError(`Invalid month: ${e}`);
    return this.inLeapYear(t) && r.leap && (r = r.leap), r;
  }
  estimateIsoDate(t) {
    const e = this.adjustCalendarDate(t), r = this.getMonthInfo(e);
    return $t(e.year + 78 + (r.nextYear ? 1 : 0), r.month, r.day + e.day - 1);
  }
  checkIcuBugs(t) {
    if (this.vulnerableToBceBug && t.year < 1) throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
  }
}
function wo(n) {
  return n % 4 == 0 && (n % 100 != 0 || n % 400 == 0);
}
class ia extends Ae {
  constructor(t, e) {
    super(), this.calendarType = "solar", this.id = t, this.isoEpoch = e;
  }
  inLeapYear(t) {
    const { year: e } = this.estimateIsoDate({ month: 1, day: 1, year: t.year });
    return wo(e);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(t) {
    const { month: e } = t;
    return e === 2 ? this.inLeapYear(t) ? 29 : 28 : [4, 6, 9, 11].indexOf(e) >= 0 ? 30 : 31;
  }
  maximumMonthLength(t) {
    return this.minimumMonthLength(t);
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][je(t) - 1];
  }
  estimateIsoDate(t) {
    const e = this.adjustCalendarDate(t);
    return Mn(e.year + this.isoEpoch.year, e.month + this.isoEpoch.month, e.day + this.isoEpoch.day, "constrain");
  }
}
class aa extends Ae {
  constructor(t, e) {
    super(), this.hasEra = !0, this.calendarType = "solar", this.id = t;
    const { eras: r, anchorEra: o } = (function(i) {
      let a, s = i;
      if (s.length === 0) throw new RangeError("Invalid era data: eras are required");
      if (s.length === 1 && s[0].reverseOf) throw new RangeError("Invalid era data: anchor era cannot count years backwards");
      if (s.length === 1 && !s[0].code) throw new RangeError("Invalid era data: at least one named era is required");
      if (s.filter(((u) => u.reverseOf != null)).length > 1) throw new RangeError("Invalid era data: only one era can count years backwards");
      s.forEach(((u) => {
        if (u.isAnchor || !u.anchorEpoch && !u.reverseOf) {
          if (a) throw new RangeError("Invalid era data: cannot have multiple anchor eras");
          a = u, u.anchorEpoch = { year: u.hasYearZero ? 0 : 1 };
        } else if (!u.code) throw new RangeError("If era name is blank, it must be the anchor era");
      })), s = s.filter(((u) => u.code)), s.forEach(((u) => {
        const { reverseOf: d } = u;
        if (d) {
          const m = s.find(((f) => f.code === d));
          if (m === void 0) throw new RangeError(`Invalid era data: unmatched reverseOf era: ${d}`);
          u.reverseOf = m, u.anchorEpoch = m.anchorEpoch, u.isoEpoch = m.isoEpoch;
        }
        u.anchorEpoch.month === void 0 && (u.anchorEpoch.month = 1), u.anchorEpoch.day === void 0 && (u.anchorEpoch.day = 1);
      })), s.sort(((u, d) => {
        if (u.reverseOf) return 1;
        if (d.reverseOf) return -1;
        if (!u.isoEpoch || !d.isoEpoch) throw new RangeError("Invalid era data: missing ISO epoch");
        return d.isoEpoch.year - u.isoEpoch.year;
      }));
      const c = s[s.length - 1].reverseOf;
      if (c && c !== s[s.length - 2]) throw new RangeError("Invalid era data: invalid reverse-sign era");
      return s.forEach(((u, d) => {
        u.genericName = "era" + (s.length - 1 - d);
      })), { eras: s, anchorEra: a || s[0] };
    })(e);
    this.anchorEra = o, this.eras = r;
  }
  inLeapYear(t) {
    const { year: e } = this.estimateIsoDate({ month: 1, day: 1, year: t.year });
    return wo(e);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(t) {
    const { month: e } = t;
    return e === 2 ? this.inLeapYear(t) ? 29 : 28 : [4, 6, 9, 11].indexOf(e) >= 0 ? 30 : 31;
  }
  maximumMonthLength(t) {
    return this.minimumMonthLength(t);
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][je(t) - 1];
  }
  completeEraYear(t) {
    const e = (s, c, u) => {
      const d = t[s];
      if (d != null && d != c && !(u || []).includes(d)) {
        const m = u?.[0];
        throw new RangeError(`Input ${s} ${d} doesn't match calculated value ${m ? `${c} (also called ${m})` : c}`);
      }
    }, r = (s) => {
      let c;
      const u = { ...t, year: s }, d = this.eras.find(((m, f) => {
        if (f === this.eras.length - 1) {
          if (m.reverseOf) {
            if (s > 0) throw new RangeError(`Signed year ${s} is invalid for era ${m.code}`);
            return c = m.anchorEpoch.year - s, !0;
          }
          return c = s - m.anchorEpoch.year + (m.hasYearZero ? 0 : 1), !0;
        }
        return this.compareCalendarDates(u, m.anchorEpoch) >= 0 && (c = s - m.anchorEpoch.year + (m.hasYearZero ? 0 : 1), !0);
      }));
      if (!d) throw new RangeError(`Year ${s} was not matched by any era`);
      return { eraYear: c, era: d.code, eraNames: d.names };
    };
    let { year: o, eraYear: i, era: a } = t;
    if (o != null) {
      const s = r(o);
      ({ eraYear: i, era: a } = s), e("era", a, s?.eraNames), e("eraYear", i);
    } else {
      if (i == null) throw new RangeError("Either year or eraYear and era are required");
      {
        if (a === void 0) throw new RangeError("era and eraYear must be provided together");
        const s = this.eras.find((({ code: c, names: u = [] }) => c === a || u.includes(a)));
        if (!s) throw new RangeError(`Era ${a} (ISO year ${i}) was not matched by any era`);
        o = s.reverseOf ? s.anchorEpoch.year - i : i + s.anchorEpoch.year - (s.hasYearZero ? 0 : 1), e("year", o), { eraYear: i, era: a } = r(o);
      }
    }
    return { ...t, year: o, eraYear: i, era: a };
  }
  adjustCalendarDate(t, e, r = "constrain") {
    let o = t;
    const { month: i, monthCode: a } = o;
    return i === void 0 && (o = { ...o, month: je(a) }), this.validateCalendarDate(o), o = this.completeEraYear(o), super.adjustCalendarDate(o, e, r);
  }
  estimateIsoDate(t) {
    const e = this.adjustCalendarDate(t), { year: r, month: o, day: i } = e, { anchorEra: a } = this;
    return Mn(r + a.isoEpoch.year - (a.hasYearZero ? 0 : 1), o, i, "constrain");
  }
}
class bo extends aa {
  constructor(t, e) {
    super(t, e);
  }
  isoToCalendarDate(t) {
    const { year: e, month: r, day: o } = t, i = Qt(r), a = e - this.anchorEra.isoEpoch.year + 1;
    return this.completeEraYear({ year: a, month: r, monthCode: i, day: o });
  }
}
const Gt = { inLeapYear(n) {
  const { year: t } = n;
  return (t + 1) % 4 == 0;
}, monthsInYear: () => 13, minimumMonthLength(n) {
  const { month: t } = n;
  return t === 13 ? this.inLeapYear(n) ? 6 : 5 : 30;
}, maximumMonthLength(n) {
  return this.minimumMonthLength(n);
}, maxLengthOfMonthCodeInAnyYear: (n) => n === "M13" ? 6 : 30 };
class Ka extends ia {
  constructor(t, e) {
    super(t, e), this.inLeapYear = Gt.inLeapYear, this.monthsInYear = Gt.monthsInYear, this.minimumMonthLength = Gt.minimumMonthLength, this.maximumMonthLength = Gt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Gt.maxLengthOfMonthCodeInAnyYear;
  }
}
class sa extends aa {
  constructor(t, e) {
    super(t, e), this.inLeapYear = Gt.inLeapYear, this.monthsInYear = Gt.monthsInYear, this.minimumMonthLength = Gt.minimumMonthLength, this.maximumMonthLength = Gt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Gt.maxLengthOfMonthCodeInAnyYear;
  }
}
class Qa extends Ka {
  constructor() {
    super("ethioaa", { year: -5492, month: 7, day: 17 });
  }
}
class Ba extends sa {
  constructor() {
    super("coptic", [{ code: "coptic", isoEpoch: { year: 284, month: 8, day: 29 } }, { code: "coptic-inverse", reverseOf: "coptic" }]);
  }
}
class Ja extends sa {
  constructor() {
    super("ethiopic", [{ code: "ethioaa", names: ["ethiopic-amete-alem", "mundi"], isoEpoch: { year: -5492, month: 7, day: 17 } }, { code: "ethiopic", names: ["incar"], isoEpoch: { year: 8, month: 8, day: 27 }, anchorEpoch: { year: 5501 } }]);
  }
}
class ts extends bo {
  constructor() {
    super("roc", [{ code: "roc", names: ["minguo"], isoEpoch: { year: 1912, month: 1, day: 1 } }, { code: "roc-inverse", names: ["before-roc"], reverseOf: "roc" }]);
  }
}
class es extends ia {
  constructor() {
    super("buddhist", { year: -543, month: 1, day: 1 });
  }
}
class ns extends bo {
  constructor() {
    super("gregory", [{ code: "gregory", names: ["ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "gregory-inverse", names: ["be", "bce"], reverseOf: "gregory" }]);
  }
  reviseIntlEra(t) {
    let { era: e, eraYear: r } = t;
    return e === "b" && (e = "gregory-inverse"), e === "a" && (e = "gregory"), { era: e, eraYear: r };
  }
  getFirstDayOfWeek() {
    return 1;
  }
  getMinimalDaysInFirstWeek() {
    return 1;
  }
}
class rs extends bo {
  constructor() {
    super("japanese", [{ code: "reiwa", isoEpoch: { year: 2019, month: 5, day: 1 }, anchorEpoch: { year: 2019, month: 5, day: 1 } }, { code: "heisei", isoEpoch: { year: 1989, month: 1, day: 8 }, anchorEpoch: { year: 1989, month: 1, day: 8 } }, { code: "showa", isoEpoch: { year: 1926, month: 12, day: 25 }, anchorEpoch: { year: 1926, month: 12, day: 25 } }, { code: "taisho", isoEpoch: { year: 1912, month: 7, day: 30 }, anchorEpoch: { year: 1912, month: 7, day: 30 } }, { code: "meiji", isoEpoch: { year: 1868, month: 9, day: 8 }, anchorEpoch: { year: 1868, month: 9, day: 8 } }, { code: "japanese", names: ["japanese", "gregory", "ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "japanese-inverse", names: ["japanese-inverse", "gregory-inverse", "bc", "bce"], reverseOf: "japanese" }]), this.erasBeginMidYear = !0;
  }
  reviseIntlEra(t, e) {
    const { era: r, eraYear: o } = t, { year: i } = e;
    return this.eras.find(((a) => a.code === r)) ? { era: r, eraYear: o } : i < 1 ? { era: "japanese-inverse", eraYear: 1 - i } : { era: "japanese", eraYear: i };
  }
}
class ca extends Ae {
  constructor() {
    super(...arguments), this.calendarType = "lunisolar";
  }
  inLeapYear(t, e) {
    const r = this.getMonthList(t.year, e);
    return Object.entries(r).length === 13;
  }
  monthsInYear(t, e) {
    return this.inLeapYear(t, e) ? 13 : 12;
  }
  minimumMonthLength() {
    return 29;
  }
  maximumMonthLength() {
    return 30;
  }
  maxLengthOfMonthCodeInAnyYear(t) {
    return ["M01L", "M09L", "M10L", "M11L", "M12L"].includes(t) ? 29 : 30;
  }
  monthDaySearchStartYear(t, e) {
    const r = { M01L: [1651, 1651], M02L: [1947, 1765], M03L: [1966, 1955], M04L: [1963, 1944], M05L: [1971, 1952], M06L: [1960, 1941], M07L: [1968, 1938], M08L: [1957, 1718], M09L: [1832, 1832], M10L: [1870, 1870], M11L: [1814, 1814], M12L: [1890, 1890] }[t] ?? [1972, 1972];
    return e < 30 ? r[0] : r[1];
  }
  getMonthList(t, e) {
    if (t === void 0) throw new TypeError("Missing year");
    const r = JSON.stringify({ func: "getMonthList", calendarYear: t, id: this.id }), o = e.get(r);
    if (o) return o;
    const i = this.getFormatter(), a = (w, v) => {
      const D = oa({ isoYear: w, isoMonth: 2, isoDay: 1 }), E = new Date(D);
      E.setUTCDate(v + 1);
      const k = i.formatToParts(E), $ = k.find(((z) => z.type === "month")).value, S = +k.find(((z) => z.type === "day")).value, Q = k.find(((z) => z.type === "relatedYear"));
      let G;
      if (Q === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
      return G = +Q.value, { calendarMonthString: $, calendarDay: S, calendarYearToVerify: G };
    };
    let s = 17, { calendarMonthString: c, calendarDay: u, calendarYearToVerify: d } = a(t, s);
    c !== "1" && (s += 29, { calendarMonthString: c, calendarDay: u } = a(t, s)), s -= u - 5;
    const m = {};
    let f, g, y = 1, p = !1;
    do
      ({ calendarMonthString: c, calendarDay: u, calendarYearToVerify: d } = a(t, s)), f && (m[g].daysInMonth = f + 30 - u), d !== t ? p = !0 : (m[c] = { monthIndex: y++ }, s += 30), f = u, g = c;
    while (!p);
    return m[g].daysInMonth = f + 30 - u, e.set(r, m), m;
  }
  estimateIsoDate(t) {
    const { year: e, month: r } = t;
    return { year: e, month: r >= 12 ? 12 : r + 1, day: 1 };
  }
  adjustCalendarDate(t, e, r = "constrain", o = !1) {
    let { year: i, month: a, monthExtra: s, day: c, monthCode: u } = t;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (s && s !== "bis") throw new RangeError(`Unexpected leap month suffix: ${s}`);
      const d = Qt(a, s !== void 0), m = `${a}${s || ""}`, f = this.getMonthList(i, e)[m];
      if (f === void 0) throw new RangeError(`Unmatched month ${m} in Chinese year ${i}`);
      return a = f.monthIndex, { year: i, month: a, day: c, monthCode: d };
    }
    if (this.validateCalendarDate(t), a === void 0) {
      const d = this.getMonthList(i, e);
      let m = u.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      m[0] === "0" && (m = m.slice(1));
      let f = d[m];
      if (a = f && f.monthIndex, a === void 0 && u.endsWith("L") && u != "M13L" && r === "constrain") {
        const g = +u.replace(/^M0?|L$/g, "");
        f = d[g], f && (a = f.monthIndex, u = Qt(g));
      }
      if (a === void 0) throw new RangeError(`Unmatched month ${u} in Chinese year ${i}`);
    } else if (u === void 0) {
      const d = this.getMonthList(i, e), m = Object.entries(d), f = m.length;
      r === "reject" ? (K(a, 1, f), K(c, 1, this.maximumMonthLength())) : (a = wt(a, 1, f), c = wt(c, 1, this.maximumMonthLength()));
      const g = m.find(((y) => y[1].monthIndex === a));
      if (g === void 0) throw new RangeError(`Invalid month ${a} in Chinese year ${i}`);
      u = Qt(+g[0].replace("bis", ""), g[0].indexOf("bis") !== -1);
    } else {
      const d = this.getMonthList(i, e);
      let m = u.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      m[0] === "0" && (m = m.slice(1));
      const f = d[m];
      if (!f) throw new RangeError(`Unmatched monthCode ${u} in Chinese year ${i}`);
      if (a !== f.monthIndex) throw new RangeError(`monthCode ${u} doesn't correspond to month ${a} in Chinese year ${i}`);
    }
    return { ...t, year: i, month: a, monthCode: u, day: c };
  }
}
class os extends ca {
  constructor() {
    super(...arguments), this.id = "chinese";
  }
}
class is extends ca {
  constructor() {
    super(...arguments), this.id = "dangi";
  }
}
class as {
  constructor(t) {
    this.helper = t;
  }
  extraFields(t) {
    return this.helper.hasEra && t.includes("year") ? ["era", "eraYear"] : [];
  }
  resolveFields(t) {
    if (this.helper.calendarType !== "lunisolar") {
      const e = new X();
      po(t, void 0, this.helper.monthsInYear({ year: t.year ?? 1972 }, e));
    }
  }
  dateToISO(t, e) {
    const r = new X(), o = this.helper.calendarToIsoDate(t, e, r);
    return r.setObject(o), o;
  }
  monthDayToISOReferenceDate(t, e) {
    const r = new X(), o = this.helper.monthDayFromFields(t, e, r);
    return r.setObject(o), o;
  }
  fieldKeysToIgnore(t) {
    const e = /* @__PURE__ */ new Set();
    for (let r = 0; r < t.length; r++) {
      const o = t[r];
      switch (e.add(o), o) {
        case "era":
          e.add("eraYear"), e.add("year");
          break;
        case "eraYear":
          e.add("era"), e.add("year");
          break;
        case "year":
          e.add("era"), e.add("eraYear");
          break;
        case "month":
          e.add("monthCode"), this.helper.erasBeginMidYear && (e.add("era"), e.add("eraYear"));
          break;
        case "monthCode":
          e.add("month"), this.helper.erasBeginMidYear && (e.add("era"), e.add("eraYear"));
          break;
        case "day":
          this.helper.erasBeginMidYear && (e.add("era"), e.add("eraYear"));
      }
    }
    return na(e);
  }
  dateAdd(t, { years: e, months: r, weeks: o, days: i }, a) {
    const s = X.getCacheForObject(t), c = this.helper.isoToCalendarDate(t, s), u = this.helper.addCalendar(c, { years: e, months: r, weeks: o, days: i }, a, s), d = this.helper.calendarToIsoDate(u, "constrain", s);
    return X.getCacheForObject(d) || new X(s).setObject(d), d;
  }
  dateUntil(t, e, r) {
    const o = X.getCacheForObject(t), i = X.getCacheForObject(e), a = this.helper.isoToCalendarDate(t, o), s = this.helper.isoToCalendarDate(e, i);
    return this.helper.untilCalendar(a, s, r, o);
  }
  isoToDate(t, e) {
    const r = X.getCacheForObject(t), o = this.helper.isoToCalendarDate(t, r);
    if (e.dayOfWeek && (o.dayOfWeek = Kn.iso8601.isoToDate(t, { dayOfWeek: !0 }).dayOfWeek), e.dayOfYear) {
      const i = this.helper.startOfCalendarYear(o), a = this.helper.calendarDaysUntil(i, o, r);
      o.dayOfYear = a + 1;
    }
    if (e.weekOfYear && (o.weekOfYear = ra(this.helper.id, t)), o.daysInWeek = 7, e.daysInMonth && (o.daysInMonth = this.helper.daysInMonth(o, r)), e.daysInYear) {
      const i = this.helper.startOfCalendarYear(o), a = this.helper.addCalendar(i, { years: 1 }, "constrain", r);
      o.daysInYear = this.helper.calendarDaysUntil(i, a, r);
    }
    return e.monthsInYear && (o.monthsInYear = this.helper.monthsInYear(o, r)), e.inLeapYear && (o.inLeapYear = this.helper.inLeapYear(o, r)), o;
  }
  getFirstDayOfWeek() {
    return this.helper.getFirstDayOfWeek();
  }
  getMinimalDaysInFirstWeek() {
    return this.helper.getMinimalDaysInFirstWeek();
  }
}
for (const n of [Za, Va, Ja, Qa, Ba, os, is, ts, Xa, es, ns, rs, Fa, qa, Ha, Wa, Sa, Ga]) {
  const t = new n();
  Kn[t.id] = new as(t);
}
Hr("calendarImpl", (function(n) {
  return Kn[n];
}));
const In = Intl.DateTimeFormat;
function Ze(n, t) {
  let e = h(n, t);
  return typeof e == "function" && (e = new In(h(n, bi), e(h(n, zr))), (function(r, o, i) {
    const a = yr(r);
    if (a === void 0) throw new TypeError("Missing slots for the given container");
    if (a[o] === void 0) throw new TypeError(`tried to reset ${o} which was not set`);
    a[o] = i;
  })(n, t, e)), e;
}
function mn(n) {
  return Dt(n, Ie);
}
class Pn {
  constructor(t = void 0, e = void 0) {
    (function(r, o, i) {
      const a = i !== void 0;
      let s;
      if (a) {
        const m = ["localeMatcher", "calendar", "numberingSystem", "hour12", "hourCycle", "timeZone", "weekday", "era", "year", "month", "day", "dayPeriod", "hour", "minute", "second", "fractionalSecondDigits", "timeZoneName", "formatMatcher", "dateStyle", "timeStyle"];
        s = (function(g) {
          if (g == null) throw new TypeError(`Expected object not ${g}`);
          return Object(g);
        })(i);
        const f = /* @__PURE__ */ Object.create(null);
        for (let g = 0; g < m.length; g++) {
          const y = m[g];
          Object.prototype.hasOwnProperty.call(s, y) && (f[y] = s[y]);
        }
        s = f;
      } else s = /* @__PURE__ */ Object.create(null);
      const c = new In(o, s), u = c.resolvedOptions();
      if (me(r), a) {
        const m = Object.assign(/* @__PURE__ */ Object.create(null), u);
        for (const f in m) Object.prototype.hasOwnProperty.call(s, f) || delete m[f];
        m.hour12 = s.hour12, m.hourCycle = s.hourCycle, x(r, zr, m);
      } else x(r, zr, s);
      x(r, bi, u.locale), x(r, Ie, c), x(r, He, u.timeZone), x(r, gn, u.calendar), x(r, mi, gs), x(r, fi, ms), x(r, gi, fs), x(r, yi, hs), x(r, pi, ys), x(r, wi, ps);
      const d = a ? s.timeZone : void 0;
      if (d === void 0) x(r, Ur, u.timeZone);
      else {
        const m = vr(d);
        if (m.startsWith("−")) throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");
        x(r, Ur, vt(m));
      }
    })(this, t, e);
  }
  get format() {
    b(this, mn);
    const t = cs.bind(this);
    return Object.defineProperties(t, { length: { value: 1, enumerable: !1, writable: !1, configurable: !0 }, name: { value: "", enumerable: !1, writable: !1, configurable: !0 } }), t;
  }
  formatRange(t, e) {
    return b(this, mn), ls.call(this, t, e);
  }
  formatToParts(t, ...e) {
    return b(this, mn), us.call(this, t, ...e);
  }
  formatRangeToParts(t, e) {
    return b(this, mn), ds.call(this, t, e);
  }
  resolvedOptions() {
    return b(this, mn), ss.call(this);
  }
}
"formatToParts" in In.prototype || delete Pn.prototype.formatToParts, "formatRangeToParts" in In.prototype || delete Pn.prototype.formatRangeToParts;
const Ut = function(n = void 0, t = void 0) {
  return new Pn(n, t);
};
function ss() {
  const n = h(this, Ie).resolvedOptions();
  return n.timeZone = h(this, Ur), n;
}
function cs(n, ...t) {
  let e, r, o = nn(n, this);
  return o.formatter ? (e = o.formatter, r = [Ft(o.epochNs, "floor")]) : (e = h(this, Ie), r = [n, ...t]), e.format(...r);
}
function us(n, ...t) {
  let e, r, o = nn(n, this);
  return o.formatter ? (e = o.formatter, r = [Ft(o.epochNs, "floor")]) : (e = h(this, Ie), r = [n, ...t]), e.formatToParts(...r);
}
function ls(n, t) {
  if (n === void 0 || t === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const e = fr(n), r = fr(t);
  let o, i = [e, r];
  if (de(e) !== de(r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
  if (de(e)) {
    if (!ua(e, r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
    const { epochNs: a, formatter: s } = nn(e, this), { epochNs: c, formatter: u } = nn(r, this);
    s && (o = s, i = [Ft(a, "floor"), Ft(c, "floor")]);
  }
  return o || (o = h(this, Ie)), o.formatRange(...i);
}
function ds(n, t) {
  if (n === void 0 || t === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const e = fr(n), r = fr(t);
  let o, i = [e, r];
  if (de(e) !== de(r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
  if (de(e)) {
    if (!ua(e, r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
    const { epochNs: a, formatter: s } = nn(e, this), { epochNs: c, formatter: u } = nn(r, this);
    s && (o = s, i = [Ft(a, "floor"), Ft(c, "floor")]);
  }
  return o || (o = h(this, Ie)), o.formatRangeToParts(...i);
}
function Qn(n = {}, t = {}) {
  const e = Object.assign({}, n), r = ["year", "month", "day", "hour", "minute", "second", "weekday", "dayPeriod", "timeZoneName", "dateStyle", "timeStyle"];
  for (let o = 0; o < r.length; o++) {
    const i = r[o];
    e[i] = i in t ? t[i] : e[i], e[i] !== !1 && e[i] !== void 0 || delete e[i];
  }
  return e;
}
function hs(n) {
  const t = Qn(n, { year: !1, month: !1, day: !1, weekday: !1, timeZoneName: !1, dateStyle: !1 });
  if (t.timeStyle !== "long" && t.timeStyle !== "full" || (delete t.timeStyle, Object.assign(t, { hour: "numeric", minute: "2-digit", second: "2-digit" })), !$r(t)) {
    if (Bn(n)) throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(n)}]`);
    Object.assign(t, { hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return t;
}
function ms(n) {
  const t = { short: { year: "2-digit", month: "numeric" }, medium: { year: "numeric", month: "short" }, long: { year: "numeric", month: "long" }, full: { year: "numeric", month: "long" } }, e = Qn(n, { day: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in e && e.dateStyle) {
    const r = e.dateStyle;
    delete e.dateStyle, Object.assign(e, t[r]);
  }
  if (!("year" in e || "month" in e || "era" in e)) {
    if (Bn(n)) throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(n)}]`);
    Object.assign(e, { year: "numeric", month: "numeric" });
  }
  return e;
}
function fs(n) {
  const t = { short: { month: "numeric", day: "numeric" }, medium: { month: "short", day: "numeric" }, long: { month: "long", day: "numeric" }, full: { month: "long", day: "numeric" } }, e = Qn(n, { year: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in e && e.dateStyle) {
    const r = e.dateStyle;
    delete e.dateStyle, Object.assign(e, t[r]);
  }
  if (!("month" in e) && !("day" in e)) {
    if (Bn(n)) throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(n)}]`);
    Object.assign(e, { month: "numeric", day: "numeric" });
  }
  return e;
}
function gs(n) {
  const t = Qn(n, { hour: !1, minute: !1, second: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if (!Or(t)) {
    if (Bn(n)) throw new TypeError(`cannot format PlainDate with options [${Object.keys(n)}]`);
    Object.assign(t, { year: "numeric", month: "numeric", day: "numeric" });
  }
  return t;
}
function ys(n) {
  const t = Qn(n, { timeZoneName: !1 });
  if ((t.timeStyle === "long" || t.timeStyle === "full") && (delete t.timeStyle, Object.assign(t, { hour: "numeric", minute: "2-digit", second: "2-digit" }), t.dateStyle) && (Object.assign(t, { short: { year: "numeric", month: "numeric", day: "numeric" }, medium: { year: "numeric", month: "short", day: "numeric" }, long: { year: "numeric", month: "long", day: "numeric" }, full: { year: "numeric", month: "long", day: "numeric", weekday: "long" } }[t.dateStyle]), delete t.dateStyle), !$r(t) && !Or(t)) {
    if (Bn(n)) throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(n)}]`);
    Object.assign(t, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return t;
}
function ps(n) {
  let t = n;
  return $r(t) || Or(t) || (t = Object.assign({}, t, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })), t;
}
function Or(n) {
  return "year" in n || "month" in n || "day" in n || "weekday" in n || "dateStyle" in n || "era" in n;
}
function $r(n) {
  return "hour" in n || "minute" in n || "second" in n || "timeStyle" in n || "dayPeriod" in n || "fractionalSecondDigits" in n;
}
function Bn(n) {
  return Or(n) || $r(n) || "dateStyle" in n || "timeStyle" in n || "timeZoneName" in n;
}
function de(n) {
  return F(n) || W(n) || P(n) || R(n) || tt(n) || Yt(n) || J(n);
}
function fr(n) {
  return de(n) ? n : br(n);
}
function ua(n, t) {
  return !(!de(n) || !de(t) || W(n) && !W(t) || F(n) && !F(t) || P(n) && !P(t) || R(n) && !R(t) || tt(n) && !tt(t) || Yt(n) && !Yt(t) || J(n) && !J(t));
}
function nn(n, t) {
  if (W(n)) {
    const e = { isoDate: { year: 1970, month: 1, day: 1 }, time: h(n, q) };
    return { epochNs: it(h(t, He), e, "compatible"), formatter: Ze(t, yi) };
  }
  if (tt(n)) {
    const e = h(n, _), r = h(t, gn);
    if (e !== r) throw new RangeError(`cannot format PlainYearMonth with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, C), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, fi) };
  }
  if (Yt(n)) {
    const e = h(n, _), r = h(t, gn);
    if (e !== r) throw new RangeError(`cannot format PlainMonthDay with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, C), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, gi) };
  }
  if (F(n)) {
    const e = h(n, _), r = h(t, gn);
    if (e !== "iso8601" && e !== r) throw new RangeError(`cannot format PlainDate with calendar ${e} in locale with calendar ${r}`);
    const o = L(h(n, C), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, mi) };
  }
  if (P(n)) {
    const e = h(n, _), r = h(t, gn);
    if (e !== "iso8601" && e !== r) throw new RangeError(`cannot format PlainDateTime with calendar ${e} in locale with calendar ${r}`);
    const o = h(n, U);
    return { epochNs: it(h(t, He), o, "compatible"), formatter: Ze(t, pi) };
  }
  if (R(n)) throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");
  return J(n) ? { epochNs: h(n, M), formatter: Ze(t, wi) } : {};
}
function la(n) {
  const t = /* @__PURE__ */ Object.create(null);
  return t.years = h(n, lt), t.months = h(n, dt), t.weeks = h(n, Mt), t.days = h(n, ht), t.hours = h(n, mt), t.minutes = h(n, ft), t.seconds = h(n, gt), t.milliseconds = h(n, yt), t.microseconds = h(n, pt), t.nanoseconds = h(n, Ct), t;
}
Pn.prototype.constructor = Ut, Object.defineProperty(Ut, "prototype", { value: Pn.prototype, writable: !1, enumerable: !1, configurable: !1 }), Ut.supportedLocalesOf = In.supportedLocalesOf, fe(Ut, "Intl.DateTimeFormat");
const { format: ws, formatToParts: bs } = Intl.DurationFormat?.prototype ?? /* @__PURE__ */ Object.create(null);
function da(n) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const t = la(zt(n));
  return ws.call(this, t);
}
Intl.DurationFormat?.prototype && (Intl.DurationFormat.prototype.format = da, Intl.DurationFormat.prototype.formatToParts = function(n) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const t = la(zt(n));
  return bs.call(this, t);
});
class vo {
  constructor(t) {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    Ai(this, mr(t));
  }
  get epochMilliseconds() {
    return b(this, J), Ft(h(this, M), "floor");
  }
  get epochNanoseconds() {
    return b(this, J), ta(l.BigInt(h(this, M)));
  }
  add(t) {
    return b(this, J), Jo("add", this, t);
  }
  subtract(t) {
    return b(this, J), Jo("subtract", this, t);
  }
  until(t, e = void 0) {
    return b(this, J), So("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, J), So("since", this, t, e);
  }
  round(t) {
    if (b(this, J), t === void 0) throw new TypeError("options parameter is required");
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = an(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he);
    return sn(r, { hour: 24, minute: 1440, second: 86400, millisecond: 864e5, microsecond: 864e8, nanosecond: 864e11 }[i], !0), Vt(to(h(this, M), r, i, o));
  }
  equals(t) {
    b(this, J);
    const e = wn(t), r = h(this, M), o = h(e, M);
    return l.equal(l.BigInt(r), l.BigInt(o));
  }
  toString(t = void 0) {
    b(this, J);
    const e = T(t), r = Fn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    let a = e.timeZone;
    a !== void 0 && (a = vt(a));
    const { precision: s, unit: c, increment: u } = qn(i, r);
    return Po(Vt(to(h(this, M), u, c, o)), a, s);
  }
  toJSON() {
    return b(this, J), Po(this, void 0, "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, J), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("Instant");
  }
  toZonedDateTimeISO(t) {
    b(this, J);
    const e = vt(t);
    return rt(h(this, M), e, "iso8601");
  }
  static fromEpochMilliseconds(t) {
    return Vt(Kt(br(t)));
  }
  static fromEpochNanoseconds(t) {
    return Vt(mr(t));
  }
  static from(t) {
    return wn(t);
  }
  static compare(t, e) {
    const r = wn(t), o = wn(e), i = h(r, M), a = h(o, M);
    return l.lessThan(i, a) ? -1 : l.greaterThan(i, a) ? 1 : 0;
  }
}
fe(vo, "Temporal.Instant");
class _o {
  constructor(t, e, r, o = "iso8601") {
    const i = O(t), a = O(e), s = O(r), c = Et(o === void 0 ? "iso8601" : V(o));
    Re(i, a, s), Ni(this, { year: i, month: a, day: s }, c);
  }
  get calendarId() {
    return b(this, F), h(this, _);
  }
  get era() {
    return st(this, "era");
  }
  get eraYear() {
    return st(this, "eraYear");
  }
  get year() {
    return st(this, "year");
  }
  get month() {
    return st(this, "month");
  }
  get monthCode() {
    return st(this, "monthCode");
  }
  get day() {
    return st(this, "day");
  }
  get dayOfWeek() {
    return st(this, "dayOfWeek");
  }
  get dayOfYear() {
    return st(this, "dayOfYear");
  }
  get weekOfYear() {
    return st(this, "weekOfYear")?.week;
  }
  get yearOfWeek() {
    return st(this, "weekOfYear")?.year;
  }
  get daysInWeek() {
    return st(this, "daysInWeek");
  }
  get daysInMonth() {
    return st(this, "daysInMonth");
  }
  get daysInYear() {
    return st(this, "daysInYear");
  }
  get monthsInYear() {
    return st(this, "monthsInYear");
  }
  get inLeapYear() {
    return st(this, "inLeapYear");
  }
  with(t, e = void 0) {
    if (b(this, F), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _);
    let o = _t(r, h(this, C));
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode", "day"], [], "partial")), bt(Ee(r, o, N(T(e))), r);
  }
  withCalendar(t) {
    b(this, F);
    const e = Gn(t);
    return bt(h(this, C), e);
  }
  add(t, e = void 0) {
    return b(this, F), ti("add", this, t, e);
  }
  subtract(t, e = void 0) {
    return b(this, F), ti("subtract", this, t, e);
  }
  until(t, e = void 0) {
    return b(this, F), Go("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, F), Go("since", this, t, e);
  }
  equals(t) {
    b(this, F);
    const e = yn(t);
    return te(h(this, C), h(e, C)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, F), Ao(this, Zn(T(t)));
  }
  toJSON() {
    return b(this, F), Ao(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, F), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("PlainDate");
  }
  toPlainDateTime(t = void 0) {
    b(this, F);
    const e = Yi(t);
    return Pt(L(h(this, C), e), h(this, _));
  }
  toZonedDateTime(t) {
    let e, r;
    if (b(this, F), H(t)) {
      const a = t.timeZone;
      a === void 0 ? e = vt(t) : (e = vt(a), r = t.plainTime);
    } else e = vt(t);
    const o = h(this, C);
    let i;
    return r === void 0 ? i = ye(e, o) : (r = we(r), i = it(e, L(o, h(r, q)), "compatible")), rt(i, e, h(this, _));
  }
  toPlainYearMonth() {
    b(this, F);
    const t = h(this, _);
    return Ve(Rn(t, _t(t, h(this, C)), "constrain"), t);
  }
  toPlainMonthDay() {
    b(this, F);
    const t = h(this, _);
    return Ge(cr(t, _t(t, h(this, C)), "constrain"), t);
  }
  static from(t, e = void 0) {
    return yn(t, e);
  }
  static compare(t, e) {
    const r = yn(t), o = yn(e);
    return te(h(r, C), h(o, C));
  }
}
function st(n, t) {
  b(n, F);
  const e = h(n, C);
  return Hn(n).isoToDate(e, { [t]: !0 })[t];
}
fe(_o, "Temporal.PlainDate");
class Do {
  constructor(t, e, r, o = 0, i = 0, a = 0, s = 0, c = 0, u = 0, d = "iso8601") {
    const m = O(t), f = O(e), g = O(r), y = o === void 0 ? 0 : O(o), p = i === void 0 ? 0 : O(i), w = a === void 0 ? 0 : O(a), v = s === void 0 ? 0 : O(s), D = c === void 0 ? 0 : O(c), E = u === void 0 ? 0 : O(u), k = Et(d === void 0 ? "iso8601" : V(d));
    mo(m, f, g, y, p, w, v, D, E), Li(this, { isoDate: { year: m, month: f, day: g }, time: { hour: y, minute: p, second: w, millisecond: v, microsecond: D, nanosecond: E } }, k);
  }
  get calendarId() {
    return b(this, P), h(this, _);
  }
  get year() {
    return ct(this, "year");
  }
  get month() {
    return ct(this, "month");
  }
  get monthCode() {
    return ct(this, "monthCode");
  }
  get day() {
    return ct(this, "day");
  }
  get hour() {
    return Fe(this, "hour");
  }
  get minute() {
    return Fe(this, "minute");
  }
  get second() {
    return Fe(this, "second");
  }
  get millisecond() {
    return Fe(this, "millisecond");
  }
  get microsecond() {
    return Fe(this, "microsecond");
  }
  get nanosecond() {
    return Fe(this, "nanosecond");
  }
  get era() {
    return ct(this, "era");
  }
  get eraYear() {
    return ct(this, "eraYear");
  }
  get dayOfWeek() {
    return ct(this, "dayOfWeek");
  }
  get dayOfYear() {
    return ct(this, "dayOfYear");
  }
  get weekOfYear() {
    return ct(this, "weekOfYear")?.week;
  }
  get yearOfWeek() {
    return ct(this, "weekOfYear")?.year;
  }
  get daysInWeek() {
    return ct(this, "daysInWeek");
  }
  get daysInYear() {
    return ct(this, "daysInYear");
  }
  get daysInMonth() {
    return ct(this, "daysInMonth");
  }
  get monthsInYear() {
    return ct(this, "monthsInYear");
  }
  get inLeapYear() {
    return ct(this, "inLeapYear");
  }
  with(t, e = void 0) {
    if (b(this, P), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _), o = h(this, U);
    let i = { ..._t(r, o.isoDate), ...o.time };
    return i = xe(r, i, It(r, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], "partial")), Pt(Wn(r, i, N(T(e))), r);
  }
  withPlainTime(t = void 0) {
    b(this, P);
    const e = Yi(t);
    return Pt(L(h(this, U).isoDate, e), h(this, _));
  }
  withCalendar(t) {
    b(this, P);
    const e = Gn(t);
    return Pt(h(this, U), e);
  }
  add(t, e = void 0) {
    return b(this, P), ei("add", this, t, e);
  }
  subtract(t, e = void 0) {
    return b(this, P), ei("subtract", this, t, e);
  }
  until(t, e = void 0) {
    return b(this, P), Vo("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, P), Vo("since", this, t, e);
  }
  round(t) {
    if (b(this, P), t === void 0) throw new TypeError("options parameter is required");
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = an(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    sn(r, a, a === 1);
    const s = h(this, U);
    return Pt(r === 1 && i === "nanosecond" ? s : eo(s, r, i, o), h(this, _));
  }
  equals(t) {
    b(this, P);
    const e = pn(t);
    return en(h(this, U), h(e, U)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    b(this, P);
    const e = T(t), r = Zn(e), o = Fn(e), i = Ht(e, "trunc"), a = Ot(e, "smallestUnit", "time", void 0);
    if (a === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: s, unit: c, increment: u } = qn(a, o), d = eo(h(this, U), u, c, i);
    return Ye(d), Nn(d, h(this, _), s, r);
  }
  toJSON() {
    return b(this, P), Nn(h(this, U), h(this, _), "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, P), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("PlainDateTime");
  }
  toZonedDateTime(t, e = void 0) {
    b(this, P);
    const r = vt(t), o = Cn(T(e));
    return rt(it(r, h(this, U), o), r, h(this, _));
  }
  toPlainDate() {
    return b(this, P), bt(h(this, U).isoDate, h(this, _));
  }
  toPlainTime() {
    return b(this, P), ae(h(this, U).time);
  }
  static from(t, e = void 0) {
    return pn(t, e);
  }
  static compare(t, e) {
    const r = pn(t), o = pn(e);
    return en(h(r, U), h(o, U));
  }
}
function ct(n, t) {
  b(n, P);
  const e = h(n, U).isoDate;
  return Hn(n).isoToDate(e, { [t]: !0 })[t];
}
function Fe(n, t) {
  return b(n, P), h(n, U).time[t];
}
fe(Do, "Temporal.PlainDateTime");
class rn {
  constructor(t = 0, e = 0, r = 0, o = 0, i = 0, a = 0, s = 0, c = 0, u = 0, d = 0) {
    const m = t === void 0 ? 0 : qt(t), f = e === void 0 ? 0 : qt(e), g = r === void 0 ? 0 : qt(r), y = o === void 0 ? 0 : qt(o), p = i === void 0 ? 0 : qt(i), w = a === void 0 ? 0 : qt(a), v = s === void 0 ? 0 : qt(s), D = c === void 0 ? 0 : qt(c), E = u === void 0 ? 0 : qt(u), k = d === void 0 ? 0 : qt(d);
    Cr(m, f, g, y, p, w, v, D, E, k), me(this), x(this, lt, m), x(this, dt, f), x(this, Mt, g), x(this, ht, y), x(this, mt, p), x(this, ft, w), x(this, gt, v), x(this, yt, D), x(this, pt, E), x(this, Ct, k);
  }
  get years() {
    return b(this, Z), h(this, lt);
  }
  get months() {
    return b(this, Z), h(this, dt);
  }
  get weeks() {
    return b(this, Z), h(this, Mt);
  }
  get days() {
    return b(this, Z), h(this, ht);
  }
  get hours() {
    return b(this, Z), h(this, mt);
  }
  get minutes() {
    return b(this, Z), h(this, ft);
  }
  get seconds() {
    return b(this, Z), h(this, gt);
  }
  get milliseconds() {
    return b(this, Z), h(this, yt);
  }
  get microseconds() {
    return b(this, Z), h(this, pt);
  }
  get nanoseconds() {
    return b(this, Z), h(this, Ct);
  }
  get sign() {
    return b(this, Z), dr(this);
  }
  get blank() {
    return b(this, Z), dr(this) === 0;
  }
  with(t) {
    b(this, Z);
    const e = Ri(t), { years: r = h(this, lt), months: o = h(this, dt), weeks: i = h(this, Mt), days: a = h(this, ht), hours: s = h(this, mt), minutes: c = h(this, ft), seconds: u = h(this, gt), milliseconds: d = h(this, yt), microseconds: m = h(this, pt), nanoseconds: f = h(this, Ct) } = e;
    return new rn(r, o, i, a, s, c, u, d, m, f);
  }
  negated() {
    return b(this, Z), xt(this);
  }
  abs() {
    return b(this, Z), new rn(Math.abs(h(this, lt)), Math.abs(h(this, dt)), Math.abs(h(this, Mt)), Math.abs(h(this, ht)), Math.abs(h(this, mt)), Math.abs(h(this, ft)), Math.abs(h(this, gt)), Math.abs(h(this, yt)), Math.abs(h(this, pt)), Math.abs(h(this, Ct)));
  }
  add(t) {
    return b(this, Z), Bo("add", this, t);
  }
  subtract(t) {
    return b(this, Z), Bo("subtract", this, t);
  }
  round(t) {
    if (b(this, Z), t === void 0) throw new TypeError("options parameter is required");
    const e = oe(this), r = typeof t == "string" ? Le("smallestUnit", t) : T(t);
    let o = Ot(r, "largestUnit", "datetime", void 0, ["auto"]), { plainRelativeTo: i, zonedRelativeTo: a } = Nr(r);
    const s = an(r), c = Ht(r, "halfExpand");
    let u = Ot(r, "smallestUnit", "datetime", void 0), d = !0;
    u || (d = !1, u = "nanosecond");
    const m = ce(e, u);
    let f = !0;
    if (o || (f = !1, o = m), o === "auto" && (o = m), !d && !f) throw new RangeError("at least one of smallestUnit or largestUnit is required");
    if (ce(o, u) !== o) throw new RangeError(`largestUnit ${o} cannot be smaller than smallestUnit ${u}`);
    const g = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[u];
    if (g !== void 0 && sn(s, g, !1), s > 1 && ie(u) === "date" && o !== u) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    if (a) {
      let p = We(this);
      const w = h(a, j), v = h(a, _), D = h(a, M);
      return p = Ji(D, _n(D, w, v, p), w, v, o, s, u, c), ie(o) === "date" && (o = "hour"), At(p, o);
    }
    if (i) {
      let p = Xt(this);
      const w = tn({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, p.time), v = h(i, C), D = h(i, _), E = Lt(D, v, ot(p.date, w.deltaDays), "constrain");
      return p = Bi(L(v, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), L(E, w), D, o, s, u, c), At(p, o);
    }
    if (St(e)) throw new RangeError(`a starting point is required for ${e}s balancing`);
    if (St(o)) throw new RangeError(`a starting point is required for ${o}s balancing`);
    let y = Xt(this);
    if (u === "day") {
      const { quotient: p, remainder: w } = y.time.divmod(ir);
      let v = y.date.days + p + kn(w, "day");
      v = be(v, s, c), y = ue({ years: 0, months: 0, weeks: 0, days: v }, Y.ZERO);
    } else y = ue({ years: 0, months: 0, weeks: 0, days: 0 }, hr(y.time, s, u, c));
    return At(y, o);
  }
  total(t) {
    if (b(this, Z), t === void 0) throw new TypeError("options argument is required");
    const e = typeof t == "string" ? Le("unit", t) : T(t);
    let { plainRelativeTo: r, zonedRelativeTo: o } = Nr(e);
    const i = Ot(e, "unit", "datetime", he);
    if (o) {
      const s = We(this), c = h(o, j), u = h(o, _), d = h(o, M);
      return (function(m, f, g, y, p) {
        return ie(p) === "time" ? kn(Y.fromEpochNsDiff(f, m), p) : Wo(Ki(m, f, g, y, p), f, Zt(g, m), g, y, p);
      })(d, _n(d, c, u, s), c, u, i);
    }
    if (r) {
      const s = Xt(this);
      let c = tn({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, s.time);
      const u = h(r, C), d = h(r, _), m = Lt(d, u, ot(s.date, c.deltaDays), "constrain");
      return (function(f, g, y, p) {
        if (en(f, g) == 0) return 0;
        Ye(f), Ye(g);
        const w = Xi(f, g, y, p);
        return p === "nanosecond" ? l.toNumber(w.time.totalNs) : Wo(w, et(g), f, null, y, p);
      })(L(u, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), L(m, c), d, i);
    }
    const a = oe(this);
    if (St(a)) throw new RangeError(`a starting point is required for ${a}s total`);
    if (St(i)) throw new RangeError(`a starting point is required for ${i}s total`);
    return kn(Xt(this).time, i);
  }
  toString(t = void 0) {
    b(this, Z);
    const e = T(t), r = Fn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour" || i === "minute") throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');
    const { precision: a, unit: s, increment: c } = qn(i, r);
    if (s === "nanosecond" && c === 1) return tr(this, a);
    const u = oe(this);
    let d = We(this);
    const m = hr(d.time, c, s, o);
    return d = ue(d.date, m), tr(At(d, ce(u, "second")), a);
  }
  toJSON() {
    return b(this, Z), tr(this, "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    if (b(this, Z), typeof Intl.DurationFormat == "function") {
      const r = new Intl.DurationFormat(t, e);
      return da.call(r, this);
    }
    return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."), tr(this, "auto");
  }
  valueOf() {
    Me("Duration");
  }
  static from(t) {
    return zt(t);
  }
  static compare(t, e, r = void 0) {
    const o = zt(t), i = zt(e), a = T(r), { plainRelativeTo: s, zonedRelativeTo: c } = Nr(a);
    if (h(o, lt) === h(i, lt) && h(o, dt) === h(i, dt) && h(o, Mt) === h(i, Mt) && h(o, ht) === h(i, ht) && h(o, mt) === h(i, mt) && h(o, ft) === h(i, ft) && h(o, gt) === h(i, gt) && h(o, yt) === h(i, yt) && h(o, pt) === h(i, pt) && h(o, Ct) === h(i, Ct)) return 0;
    const u = oe(o), d = oe(i), m = We(o), f = We(i);
    if (c && (ie(u) === "date" || ie(d) === "date")) {
      const v = h(c, j), D = h(c, _), E = h(c, M), k = _n(E, v, D, m), $ = _n(E, v, D, f);
      return kt(l.toNumber(l.subtract(k, $)));
    }
    let g = m.date.days, y = f.date.days;
    if (St(u) || St(d)) {
      if (!s) throw new RangeError("A starting point is required for years, months, or weeks comparison");
      g = Ho(m.date, s), y = Ho(f.date, s);
    }
    const p = m.time.add24HourDays(g), w = f.time.add24HourDays(y);
    return p.cmp(w);
  }
}
fe(rn, "Temporal.Duration");
class Eo {
  constructor(t, e, r = "iso8601", o = 1972) {
    const i = O(t), a = O(e), s = Et(r === void 0 ? "iso8601" : V(r)), c = O(o);
    Re(c, i, a), ji(this, { year: c, month: i, day: a }, s);
  }
  get monthCode() {
    return ai(this, "monthCode");
  }
  get day() {
    return ai(this, "day");
  }
  get calendarId() {
    return b(this, Yt), h(this, _);
  }
  with(t, e = void 0) {
    if (b(this, Yt), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _);
    let o = _t(r, h(this, C), "month-day");
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode", "day"], [], "partial")), Ge(cr(r, o, N(T(e))), r);
  }
  equals(t) {
    b(this, Yt);
    const e = jo(t);
    return te(h(this, C), h(e, C)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, Yt), zo(this, Zn(T(t)));
  }
  toJSON() {
    return b(this, Yt), zo(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, Yt), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("PlainMonthDay");
  }
  toPlainDate(t) {
    if (b(this, Yt), !H(t)) throw new TypeError("argument should be an object");
    const e = h(this, _);
    return bt(Ee(e, xe(e, _t(e, h(this, C), "month-day"), It(e, t, ["year"], [], [])), "constrain"), e);
  }
  static from(t, e = void 0) {
    return jo(t, e);
  }
}
function ai(n, t) {
  b(n, Yt);
  const e = h(n, C);
  return Hn(n).isoToDate(e, { [t]: !0 })[t];
}
function jr(n) {
  return Zt(n, oo());
}
fe(Eo, "Temporal.PlainMonthDay");
const ha = { instant: () => Vt(oo()), plainDateTimeISO: (n = hn()) => Pt(jr(vt(n)), "iso8601"), plainDateISO: (n = hn()) => bt(jr(vt(n)).isoDate, "iso8601"), plainTimeISO: (n = hn()) => ae(jr(vt(n)).time), timeZoneId: () => hn(), zonedDateTimeISO: (n = hn()) => {
  const t = vt(n);
  return rt(oo(), t, "iso8601");
}, [Symbol.toStringTag]: "Temporal.Now" };
Object.defineProperty(ha, Symbol.toStringTag, { value: "Temporal.Now", writable: !1, enumerable: !1, configurable: !0 });
class Jn {
  constructor(t = 0, e = 0, r = 0, o = 0, i = 0, a = 0) {
    const s = t === void 0 ? 0 : O(t), c = e === void 0 ? 0 : O(e), u = r === void 0 ? 0 : O(r), d = o === void 0 ? 0 : O(o), m = i === void 0 ? 0 : O(i), f = a === void 0 ? 0 : O(a);
    Mr(s, c, u, d, m, f), Ii(this, { hour: s, minute: c, second: u, millisecond: d, microsecond: m, nanosecond: f });
  }
  get hour() {
    return b(this, W), h(this, q).hour;
  }
  get minute() {
    return b(this, W), h(this, q).minute;
  }
  get second() {
    return b(this, W), h(this, q).second;
  }
  get millisecond() {
    return b(this, W), h(this, q).millisecond;
  }
  get microsecond() {
    return b(this, W), h(this, q).microsecond;
  }
  get nanosecond() {
    return b(this, W), h(this, q).nanosecond;
  }
  with(t, e = void 0) {
    if (b(this, W), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = Vr(t, "partial"), o = Vr(this);
    let { hour: i, minute: a, second: s, millisecond: c, microsecond: u, nanosecond: d } = Object.assign(o, r);
    const m = N(T(e));
    return { hour: i, minute: a, second: s, millisecond: c, microsecond: u, nanosecond: d } = Dr(i, a, s, c, u, d, m), new Jn(i, a, s, c, u, d);
  }
  add(t) {
    return b(this, W), ni("add", this, t);
  }
  subtract(t) {
    return b(this, W), ni("subtract", this, t);
  }
  until(t, e = void 0) {
    return b(this, W), Xo("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, W), Xo("since", this, t, e);
  }
  round(t) {
    if (b(this, W), t === void 0) throw new TypeError("options parameter is required");
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = an(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he);
    return sn(r, { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i], !1), ae(no(h(this, q), r, i, o));
  }
  equals(t) {
    b(this, W);
    const e = we(t);
    return ro(h(this, q), h(e, q)) === 0;
  }
  toString(t = void 0) {
    b(this, W);
    const e = T(t), r = Fn(e), o = Ht(e, "trunc"), i = Ot(e, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: a, unit: s, increment: c } = qn(i, r);
    return Uo(no(h(this, q), c, s, o), a);
  }
  toJSON() {
    return b(this, W), Uo(h(this, q), "auto");
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, W), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("PlainTime");
  }
  static from(t, e = void 0) {
    return we(t, e);
  }
  static compare(t, e) {
    const r = we(t), o = we(e);
    return ro(h(r, q), h(o, q));
  }
}
fe(Jn, "Temporal.PlainTime");
class To {
  constructor(t, e, r = "iso8601", o = 1) {
    const i = O(t), a = O(e), s = Et(r === void 0 ? "iso8601" : V(r)), c = O(o);
    Re(i, a, c), Pi(this, { year: i, month: a, day: c }, s);
  }
  get year() {
    return ne(this, "year");
  }
  get month() {
    return ne(this, "month");
  }
  get monthCode() {
    return ne(this, "monthCode");
  }
  get calendarId() {
    return b(this, tt), h(this, _);
  }
  get era() {
    return ne(this, "era");
  }
  get eraYear() {
    return ne(this, "eraYear");
  }
  get daysInMonth() {
    return ne(this, "daysInMonth");
  }
  get daysInYear() {
    return ne(this, "daysInYear");
  }
  get monthsInYear() {
    return ne(this, "monthsInYear");
  }
  get inLeapYear() {
    return ne(this, "inLeapYear");
  }
  with(t, e = void 0) {
    if (b(this, tt), !H(t)) throw new TypeError("invalid argument");
    on(t);
    const r = h(this, _);
    let o = _t(r, h(this, C), "year-month");
    return o = xe(r, o, It(r, t, ["year", "month", "monthCode"], [], "partial")), Ve(Rn(r, o, N(T(e))), r);
  }
  add(t, e = void 0) {
    return b(this, tt), ri("add", this, t, e);
  }
  subtract(t, e = void 0) {
    return b(this, tt), ri("subtract", this, t, e);
  }
  until(t, e = void 0) {
    return b(this, tt), Ko("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, tt), Ko("since", this, t, e);
  }
  equals(t) {
    b(this, tt);
    const e = bn(t);
    return te(h(this, C), h(e, C)) === 0 && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    return b(this, tt), Zo(this, Zn(T(t)));
  }
  toJSON() {
    return b(this, tt), Zo(this);
  }
  toLocaleString(t = void 0, e = void 0) {
    return b(this, tt), new Ut(t, e).format(this);
  }
  valueOf() {
    Me("PlainYearMonth");
  }
  toPlainDate(t) {
    if (b(this, tt), !H(t)) throw new TypeError("argument should be an object");
    const e = h(this, _);
    return bt(Ee(e, xe(e, _t(e, h(this, C), "year-month"), It(e, t, ["day"], [], [])), "constrain"), e);
  }
  static from(t, e = void 0) {
    return bn(t, e);
  }
  static compare(t, e) {
    const r = bn(t), o = bn(e);
    return te(h(r, C), h(o, C));
  }
}
function ne(n, t) {
  b(n, tt);
  const e = h(n, C);
  return Hn(n).isoToDate(e, { [t]: !0 })[t];
}
fe(To, "Temporal.PlainYearMonth");
const vs = Ut.prototype.resolvedOptions;
class Mo {
  constructor(t, e, r = "iso8601") {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    const o = mr(t);
    let i = V(e);
    const { tzName: a, offsetMinutes: s } = ve(i);
    if (s === void 0) {
      const c = ur(a);
      if (!c) throw new RangeError(`unknown time zone ${a}`);
      i = c.identifier;
    } else i = uo(s);
    Ui(this, o, i, Et(r === void 0 ? "iso8601" : V(r)));
  }
  get calendarId() {
    return b(this, R), h(this, _);
  }
  get timeZoneId() {
    return b(this, R), h(this, j);
  }
  get year() {
    return ut(this, "year");
  }
  get month() {
    return ut(this, "month");
  }
  get monthCode() {
    return ut(this, "monthCode");
  }
  get day() {
    return ut(this, "day");
  }
  get hour() {
    return qe(this, "hour");
  }
  get minute() {
    return qe(this, "minute");
  }
  get second() {
    return qe(this, "second");
  }
  get millisecond() {
    return qe(this, "millisecond");
  }
  get microsecond() {
    return qe(this, "microsecond");
  }
  get nanosecond() {
    return qe(this, "nanosecond");
  }
  get era() {
    return ut(this, "era");
  }
  get eraYear() {
    return ut(this, "eraYear");
  }
  get epochMilliseconds() {
    return b(this, R), Ft(h(this, M), "floor");
  }
  get epochNanoseconds() {
    return b(this, R), ta(h(this, M));
  }
  get dayOfWeek() {
    return ut(this, "dayOfWeek");
  }
  get dayOfYear() {
    return ut(this, "dayOfYear");
  }
  get weekOfYear() {
    return ut(this, "weekOfYear")?.week;
  }
  get yearOfWeek() {
    return ut(this, "weekOfYear")?.year;
  }
  get hoursInDay() {
    b(this, R);
    const t = h(this, j), e = Wt(this).isoDate, r = $t(e.year, e.month, e.day + 1), o = ye(t, e), i = ye(t, r);
    return kn(Y.fromEpochNsDiff(i, o), "hour");
  }
  get daysInWeek() {
    return ut(this, "daysInWeek");
  }
  get daysInMonth() {
    return ut(this, "daysInMonth");
  }
  get daysInYear() {
    return ut(this, "daysInYear");
  }
  get monthsInYear() {
    return ut(this, "monthsInYear");
  }
  get inLeapYear() {
    return ut(this, "inLeapYear");
  }
  get offset() {
    return b(this, R), Xr(se(h(this, j), h(this, M)));
  }
  get offsetNanoseconds() {
    return b(this, R), se(h(this, j), h(this, M));
  }
  with(t, e = void 0) {
    if (b(this, R), !H(t)) throw new TypeError("invalid zoned-date-time-like");
    on(t);
    const r = h(this, _), o = h(this, j), i = se(o, h(this, M)), a = Wt(this);
    let s = { ..._t(r, a.isoDate), ...a.time, offset: Xr(i) };
    s = xe(r, s, It(r, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset"], "partial"));
    const c = T(e), u = Cn(c), d = nr(c, "prefer"), m = Wn(r, s, N(c)), f = cn(s.offset);
    return rt(sr(m.isoDate, m.time, "option", f, o, u, d, !1), o, r);
  }
  withPlainTime(t = void 0) {
    b(this, R);
    const e = h(this, j), r = h(this, _), o = Wt(this).isoDate;
    let i;
    return i = t === void 0 ? ye(e, o) : it(e, L(o, h(we(t), q)), "compatible"), rt(i, e, r);
  }
  withTimeZone(t) {
    b(this, R);
    const e = vt(t);
    return rt(h(this, M), e, h(this, _));
  }
  withCalendar(t) {
    b(this, R);
    const e = Gn(t);
    return rt(h(this, M), h(this, j), e);
  }
  add(t, e = void 0) {
    return b(this, R), oi("add", this, t, e);
  }
  subtract(t, e = void 0) {
    return b(this, R), oi("subtract", this, t, e);
  }
  until(t, e = void 0) {
    return b(this, R), Qo("until", this, t, e);
  }
  since(t, e = void 0) {
    return b(this, R), Qo("since", this, t, e);
  }
  round(t) {
    if (b(this, R), t === void 0) throw new TypeError("options parameter is required");
    const e = typeof t == "string" ? Le("smallestUnit", t) : T(t), r = an(e), o = Ht(e, "halfExpand"), i = Ot(e, "smallestUnit", "time", he, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    if (sn(r, a, a === 1), i === "nanosecond" && r === 1) return rt(h(this, M), h(this, j), h(this, _));
    const s = h(this, j), c = h(this, M), u = Wt(this);
    let d;
    if (i === "day") {
      const m = u.isoDate, f = $t(m.year, m.month, m.day + 1), g = ye(s, m), y = ye(s, f), p = l.subtract(y, g);
      d = Y.fromEpochNsDiff(c, g).round(p, o).addToEpochNs(g);
    } else {
      const m = eo(u, r, i, o), f = se(s, c);
      d = sr(m.isoDate, m.time, "option", f, s, "compatible", "prefer", !1);
    }
    return rt(d, s, h(this, _));
  }
  equals(t) {
    b(this, R);
    const e = vn(t), r = h(this, M), o = h(e, M);
    return !!l.equal(l.BigInt(r), l.BigInt(o)) && !!zi(h(this, j), h(e, j)) && Bt(h(this, _), h(e, _));
  }
  toString(t = void 0) {
    b(this, R);
    const e = T(t), r = Zn(e), o = Fn(e), i = (function(f) {
      return le(f, "offset", ["auto", "never"], "auto");
    })(e), a = Ht(e, "trunc"), s = Ot(e, "smallestUnit", "time", void 0);
    if (s === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const c = (function(f) {
      return le(f, "timeZoneName", ["auto", "never", "critical"], "auto");
    })(e), { precision: u, unit: d, increment: m } = qn(s, o);
    return Fo(this, u, r, c, i, { unit: d, increment: m, roundingMode: a });
  }
  toLocaleString(t = void 0, e = void 0) {
    b(this, R);
    const r = T(e), o = /* @__PURE__ */ Object.create(null);
    if ((function(c, u, d, m) {
      if (u == null) return;
      const f = Reflect.ownKeys(u);
      for (let g = 0; g < f.length; g++) {
        const y = f[g];
        if (!d.some(((p) => Object.is(p, y))) && Object.prototype.propertyIsEnumerable.call(u, y)) {
          const p = u[y];
          c[y] = p;
        }
      }
    })(o, r, ["timeZone"]), r.timeZone !== void 0) throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");
    if (o.year === void 0 && o.month === void 0 && o.day === void 0 && o.era === void 0 && o.weekday === void 0 && o.dateStyle === void 0 && o.hour === void 0 && o.minute === void 0 && o.second === void 0 && o.fractionalSecondDigits === void 0 && o.timeStyle === void 0 && o.dayPeriod === void 0 && o.timeZoneName === void 0 && (o.timeZoneName = "short"), o.timeZone = h(this, j), qo(o.timeZone)) throw new RangeError("toLocaleString does not currently support offset time zones");
    const i = new Ut(t, o), a = vs.call(i).calendar, s = h(this, _);
    if (s !== "iso8601" && a !== "iso8601" && !Bt(a, s)) throw new RangeError(`cannot format ZonedDateTime with calendar ${s} in locale with calendar ${a}`);
    return i.format(Vt(h(this, M)));
  }
  toJSON() {
    return b(this, R), Fo(this, "auto");
  }
  valueOf() {
    Me("ZonedDateTime");
  }
  startOfDay() {
    b(this, R);
    const t = h(this, j);
    return rt(ye(t, Wt(this).isoDate), t, h(this, _));
  }
  getTimeZoneTransition(t) {
    b(this, R);
    const e = h(this, j);
    if (t === void 0) throw new TypeError("options parameter is required");
    const r = le(typeof t == "string" ? Le("direction", t) : T(t), "direction", ["next", "previous"], he);
    if (r === void 0) throw new TypeError("direction option is required");
    if (qo(e) || e === "UTC") return null;
    const o = h(this, M), i = r === "next" ? ho(e, o) : Qr(e, o);
    return i === null ? null : rt(i, e, h(this, _));
  }
  toInstant() {
    return b(this, R), Vt(h(this, M));
  }
  toPlainDate() {
    return b(this, R), bt(Wt(this).isoDate, h(this, _));
  }
  toPlainTime() {
    return b(this, R), ae(Wt(this).time);
  }
  toPlainDateTime() {
    return b(this, R), Pt(Wt(this), h(this, _));
  }
  static from(t, e = void 0) {
    return vn(t, e);
  }
  static compare(t, e) {
    const r = vn(t), o = vn(e), i = h(r, M), a = h(o, M);
    return l.lessThan(l.BigInt(i), l.BigInt(a)) ? -1 : l.greaterThan(l.BigInt(i), l.BigInt(a)) ? 1 : 0;
  }
}
function Wt(n) {
  return Zt(h(n, j), h(n, M));
}
function ut(n, t) {
  b(n, R);
  const e = Wt(n).isoDate;
  return Hn(n).isoToDate(e, { [t]: !0 })[t];
}
function qe(n, t) {
  return b(n, R), Wt(n).time[t];
}
fe(Mo, "Temporal.ZonedDateTime");
var gr = Object.freeze({ __proto__: null, Duration: rn, Instant: vo, Now: ha, PlainDate: _o, PlainDateTime: Do, PlainMonthDay: Eo, PlainTime: Jn, PlainYearMonth: To, ZonedDateTime: Mo });
const _s = [vo, _o, Do, rn, Eo, Jn, To, Mo];
for (const n of _s) {
  const t = Object.getOwnPropertyDescriptor(n, "prototype");
  (t.configurable || t.enumerable || t.writable) && (t.configurable = !1, t.enumerable = !1, t.writable = !1, Object.defineProperty(n, "prototype", t));
}
function io(n, t) {
  return n.toZonedDateTime(t).epochMilliseconds;
}
function Ir(n, t) {
  const e = gr.Instant.fromEpochMilliseconds(n).toZonedDateTimeISO(t).toPlainDate();
  return [e, e.add({ days: 1 })].map((r) => ({
    date: r.toString(),
    start: io(r, t),
    end: io(r.add({ days: 1 }), t)
  }));
}
function Ds(n, t) {
  const e = gr.PlainDate.from(n);
  return ["06:00", "12:00", "18:00"].map((r) => ({
    label: r,
    at: e.toZonedDateTime({ timeZone: t, plainTime: r }).epochMilliseconds
  }));
}
function si(n, t) {
  const e = typeof n == "string" ? n : n?.dateTime ?? n?.date;
  if (typeof e != "string") throw new TypeError();
  return /^\d{4}-\d{2}-\d{2}$/.test(e) ? { ms: io(gr.PlainDate.from(e), t), allDay: !0 } : { ms: gr.Instant.from(e).epochMilliseconds, allDay: !1 };
}
function Es(n, t) {
  if (!Array.isArray(n)) throw new TypeError();
  let e = !1;
  const r = [];
  for (const o of n)
    try {
      const i = si(o?.start, t), a = si(o?.end, t);
      if (i.allDay !== a.allDay || i.ms >= a.ms) {
        e = !0;
        continue;
      }
      r.push({ start: i.ms, end: a.ms });
    } catch {
      e = !0;
    }
  return { outages: Ts(r), incomplete: e };
}
function Ts(n) {
  const t = [];
  for (const e of [...n].sort((r, o) => r.start - o.start)) {
    const r = t.at(-1);
    r && e.start <= r.end ? r.end = Math.max(r.end, e.end) : t.push({ ...e });
  }
  return t;
}
function Ms(n, t) {
  return !n || n === "unknown" || n === "unavailable" ? "unknown" : t.published.includes(n) ? "published" : t.unpublished.includes(n) ? "unpublished" : "unknown";
}
function Cs(n, t, e) {
  const { start: r, end: o } = n, i = t === "published" && e && !e.incomplete, a = i ? "on" : "unknown", s = t === "unpublished" ? [] : (e?.outages ?? []).map((m) => ({
    start: Math.max(r, m.start),
    end: Math.min(o, m.end),
    type: "off"
  })).filter((m) => m.start < m.end), c = [];
  let u = r;
  for (const m of s)
    u < m.start && c.push({ start: u, end: m.start, type: a }), c.push(m), u = m.end;
  u < o && c.push({ start: u, end: o, type: a });
  let d = null;
  if (i) {
    const m = s.reduce(
      (f, g) => f + g.end - g.start,
      0
    );
    d = { off: m, on: o - r - m };
  }
  return { ...n, publication: t, segments: c, outages: s, totals: d };
}
function ks(n, t) {
  const e = n.flatMap((i) => i.segments), r = e.findIndex(
    ({ start: i, end: a }) => i <= t && t < a
  );
  if (r < 0 || e[r].type === "unknown") return null;
  let o = e[r];
  for (const i of e.slice(r + 1)) {
    if (i.start !== o.end || i.type === "unknown")
      return null;
    if (i.type !== o.type)
      return { at: i.start, type: i.type };
    o = i;
  }
  return null;
}
async function Os(n, t, e, r) {
  const o = new URLSearchParams({
    start: new Date(e).toISOString(),
    end: new Date(r).toISOString()
  });
  return n.callApi(
    "GET",
    `calendars/${encodeURIComponent(t)}?${o}`
  );
}
class $s {
  active = !1;
  pending = !1;
  running = !1;
  snapshot = null;
  status = "loading";
  constructor(t, e = Date.now, r = Os) {
    this.changed = t, this.clock = e, this.fetchEvents = r;
  }
  setConfig(t) {
    this.config = t, this.range = null, this.snapshot = null, this.status = "loading", this.sync(!0);
  }
  setHass(t) {
    const e = this.hass;
    if (this.hass = t, !this.config) return;
    const {
      calendar: r,
      publication_today_sensor: o,
      publication_tomorrow_sensor: i,
      grid_sensor: a
    } = this.config;
    ([
      o,
      i
    ].some(
      (u) => u && e?.states[u]?.state !== t.states[u]?.state
    ) || e?.states[r]?.state !== t.states[r]?.state && !this.calendarAvailable(t, r)) && (this.snapshot = null, this.status = "loading");
    const c = [
      r,
      o,
      i
    ].some((u) => u && e?.states[u] !== t.states[u]);
    c || !this.range || e?.config?.time_zone !== t.config?.time_zone || this.clock() >= this.range.days[0].end ? this.sync(c) : (e?.language !== t.language || a && e?.states[a]?.state !== t.states[a]?.state) && this.changed();
  }
  connect() {
    this.active = !0, this.sync(!0);
  }
  disconnect() {
    this.active = !1, this.range = null, this.snapshot = null, this.status = "loading", this.pending = !1, clearTimeout(this.timer);
  }
  sync(t = !1) {
    if (!this.active || !this.config || !this.hass?.config?.time_zone)
      return !1;
    const e = this.clock(), r = this.hass.config.time_zone, o = Ir(e, r), { calendar: i, publication_time_zone: a } = this.config, s = a ? Ir(e, a) : o, c = JSON.stringify([i, r, o[0].start, o[1].end]), u = this.range?.key !== c;
    return u && (this.range = { key: c, zone: r, days: o, calendar: i }, this.snapshot = null, this.status = "loading"), (u || t || e >= this.refreshAt) && (this.refreshAt = e + this.config.refresh_interval * 1e3, this.pending = !0, this.load()), clearTimeout(this.timer), this.timer = setTimeout(
      () => this.sync(),
      Math.max(
        1,
        Math.min(o[0].end, s[0].end, this.refreshAt) - e
      )
    ), this.changed(), !0;
  }
  publication(t, e) {
    const { zone: r } = this.range, o = Ir(e, this.config.publication_time_zone ?? r), i = o.findIndex(({ date: c }) => c === t.date);
    if (i < 0) return "unknown";
    const a = i === 0 ? this.config.publication_today_sensor : this.config.publication_tomorrow_sensor, s = i === 0 ? this.config.todayMapping : this.config.tomorrowMapping;
    return !a || o[i].start > t.start || o[i].end < t.end ? "unknown" : Ms(this.hass.states[a]?.state, s);
  }
  calendarAvailable(t, e) {
    const r = t.states[e]?.state;
    return !!(r && !["unavailable", "unknown"].includes(r));
  }
  async load() {
    if (this.running || !this.pending) return;
    this.pending = !1, this.running = !0;
    const { range: t, hass: e } = this, { calendar: r, zone: o, days: i } = t;
    try {
      if (!this.calendarAvailable(e, r)) throw new Error();
      const a = await this.fetchEvents(
        e,
        r,
        i[0].start,
        i[1].end
      );
      t === this.range && !this.pending && (this.snapshot = Es(a, o), this.status = this.snapshot.incomplete ? "incomplete" : "ready");
    } catch {
      t === this.range && !this.pending && (this.snapshot = null, this.status = "error");
    } finally {
      this.running = !1, t === this.range && this.changed(), this.active && this.load();
    }
  }
}
const xs = `
  :host { display: block; min-width: 0; }
  ha-card {
    box-sizing: border-box;
    padding: 16px;
    color: var(--primary-text-color, #212121);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, 12px);
    overflow-wrap: anywhere;
  }
  [hidden] { display: none !important; }
  h2, h3, p, dl, dd, ul { margin: 0; }
  h2 { font-size: 1.2rem; font-weight: 600; }
  h3 { font-size: 1rem; }
  header, section { display: grid; gap: 8px; }
  section {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color, #d9d9d9);
  }
  .heading, dl > div { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: space-between; }
  .muted, dt, .axis { color: var(--secondary-text-color, #666); }
  .track { display: block; width: 100%; height: 28px; border-radius: 6px; overflow: hidden; }
  .segment { cursor: pointer; }
  .segment.on { fill: var(--success-color, #388e3c); }
  .segment.off { fill: var(--error-color, #d32f2f); }
  .segment.unknown { fill: var(--disabled-text-color, #858585); }
  .segment:focus-visible { outline: none; stroke: var(--primary-text-color, #212121); stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .marker-halo, .marker { stroke-width: 4px; vector-effect: non-scaling-stroke; pointer-events: none; }
  .marker-halo { stroke: #fff; }
  .marker { stroke: #212121; stroke-width: 2px; }
  .axis { position: relative; direction: ltr; display: flex; justify-content: space-between; font-size: .8rem; }
  .tick { position: absolute; transform: translateX(-50%); }
  .detail { color: var(--secondary-text-color, #666); font-size: .875rem; }
  .intervals { padding-inline-start: 1.3em; }
  .intervals li + li { margin-top: 3px; }
  time, dd, .axis { font-variant-numeric: tabular-nums; }
`, Pr = {
  en: {
    title: "Outage schedule",
    today: "Today",
    tomorrow: "Tomorrow",
    grid: "Power grid",
    gridOn: "Available",
    gridOff: "Down",
    gridUnknown: "Unknown",
    next: "Next scheduled change",
    nextUnknown: "No known upcoming change",
    remaining: "In",
    on: "No scheduled outage",
    off: "Scheduled outage",
    unknown: "Unknown schedule",
    onTotal: "With power (scheduled)",
    offTotal: "Without power (scheduled)",
    unpublished: "Schedule not published",
    loading: "Loading schedule…",
    error: "Schedule unavailable",
    incomplete: "Schedule data is incomplete",
    noOutages: "No scheduled outages",
    now: "Current time",
    intervals: "Outage intervals",
    hour: "h",
    minute: "min",
    second: "s"
  },
  uk: {
    title: "Графік відключень",
    today: "Сьогодні",
    tomorrow: "Завтра",
    grid: "Електромережа",
    gridOn: "Є живлення",
    gridOff: "Немає живлення",
    gridUnknown: "Невідомо",
    next: "Найближча зміна за графіком",
    nextUnknown: "Найближча зміна невідома",
    remaining: "Через",
    on: "Відключення не заплановано",
    off: "Планове відключення",
    unknown: "Графік невідомий",
    onTotal: "Зі світлом за графіком",
    offTotal: "Без світла за графіком",
    unpublished: "Графік ще не опубліковано",
    loading: "Завантаження графіка…",
    error: "Графік недоступний",
    incomplete: "Дані графіка неповні",
    noOutages: "Планових відключень немає",
    now: "Поточний час",
    intervals: "Інтервали відключень",
    hour: "год",
    minute: "хв",
    second: "с"
  },
  ru: {
    title: "График отключений",
    today: "Сегодня",
    tomorrow: "Завтра",
    grid: "Электросеть",
    gridOn: "Есть питание",
    gridOff: "Нет питания",
    gridUnknown: "Неизвестно",
    next: "Ближайшее изменение по графику",
    nextUnknown: "Ближайшее изменение неизвестно",
    remaining: "Через",
    on: "Отключение не запланировано",
    off: "Плановое отключение",
    unknown: "График неизвестен",
    onTotal: "Со светом по графику",
    offTotal: "Без света по графику",
    unpublished: "График ещё не опубликован",
    loading: "Загрузка графика…",
    error: "График недоступен",
    incomplete: "Данные графика неполные",
    noOutages: "Плановых отключений нет",
    now: "Текущее время",
    intervals: "Интервалы отключений",
    hour: "ч",
    minute: "мин",
    second: "с"
  }
};
function Rs(n, t) {
  const r = (n.language === "auto" ? t?.language : n.language)?.toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(Pr, r) ? { language: r, labels: Pr[r] } : { language: "en", labels: Pr.en };
}
function Ar(n, t, e = !1) {
  const r = Math.ceil(n / 1e3), o = Math.floor(r / 3600), i = Math.floor(r % 3600 / 60), a = r % 60, s = [];
  return o && s.push(`${o} ${t.hour}`), i && s.push(`${i} ${t.minute}`), a && (!e || o === 0) && s.push(`${a} ${t.second}`), s.join(" ") || `0 ${t.minute}`;
}
const Ys = "http://www.w3.org/2000/svg";
function I(n, t, e) {
  const r = document.createElement(n);
  return t !== void 0 && (r.textContent = t), e && (r.className = e), r;
}
function er(n, t) {
  const e = document.createElementNS(Ys, n);
  for (const [r, o] of Object.entries(t))
    e.setAttribute(r, o);
  return e;
}
class Ns extends HTMLElement {
  constructor() {
    super(), this.controller = new $s(() => this.render()), this.attachShadow({ mode: "open" }), this.card = I("ha-card"), this.shadowRoot.append(I("style", xs), this.card);
  }
  setConfig(t) {
    this.controller.setConfig(ga(t)), this.render();
  }
  set hass(t) {
    this.controller.setHass(t);
  }
  getCardSize() {
    const t = this.controller.config;
    return 2 + (Number(t?.show_today ?? !0) + Number(t?.show_tomorrow ?? !0)) * 3;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }
  connectedCallback() {
    this.controller.connect(), this.render(), this.ticker = setInterval(() => this.tick(), 1e3), document.addEventListener("visibilitychange", this.onVisibility);
  }
  disconnectedCallback() {
    this.controller.disconnect(), clearInterval(this.ticker), document.removeEventListener("visibilitychange", this.onVisibility);
  }
  onVisibility = () => {
    document.visibilityState === "visible" && this.controller.sync();
  };
  render() {
    const { config: t, hass: e, status: r, range: o, snapshot: i } = this.controller;
    if (!t) return;
    const { language: a, labels: s } = Rs(t, e);
    this.labels = s, this.marker = null, this.days = [];
    const c = I("header");
    if (t.title !== "" && c.append(I("h2", t.title ?? s.title)), t.show_grid_status && t.grid_sensor) {
      const f = e?.states[t.grid_sensor]?.state, g = f === t.grid_on_state ? s.gridOn : ["on", "off"].includes(f) ? s.gridOff : s.gridUnknown;
      c.append(I("p", `${s.grid}: ${g}`));
    }
    if (this.next = I("p", void 0, "muted"), c.append(this.next), this.card.replaceChildren(c), !o) {
      this.card.append(I("p", s.loading, "muted")), this.next.hidden = !0;
      return;
    }
    const { zone: u, days: d } = o;
    this.date = new Intl.DateTimeFormat(a, {
      timeZone: u,
      dateStyle: "medium"
    }), this.time = new Intl.DateTimeFormat(a, {
      timeZone: u,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }), this.timeWithOffset = new Intl.DateTimeFormat(a, {
      timeZone: u,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "shortOffset"
    });
    const m = Date.now();
    this.days = d.map(
      (f) => Cs(f, this.controller.publication(f, m), i)
    ), this.days.forEach((f, g) => {
      (g === 0 ? t.show_today : t.show_tomorrow) && this.card.append(this.renderDay(f, g, r));
    }), this.tick(m);
  }
  renderDay(t, e, r) {
    const { config: o } = this.controller, { labels: i } = this, a = I("section"), s = I("div", void 0, "heading"), c = I("time", this.date.format(t.start), "muted");
    if (c.dateTime = t.date, s.append(
      I("h3", e === 0 ? i.today : i.tomorrow),
      c
    ), a.append(s), t.publication === "unpublished") {
      if (a.append(I("p", i.unpublished, "muted")), e === 1) return a;
    } else (r !== "ready" || t.publication === "unknown") && a.append(
      I("p", i[r === "ready" ? "unknown" : r], "muted")
    );
    if (a.append(
      this.renderTimeline(t, e === 0 && o.show_current_time)
    ), o.show_totals && t.totals) {
      const u = I("dl");
      for (const d of ["on", "off"]) {
        const m = I("div");
        m.append(
          I("dt", i[`${d}Total`]),
          I("dd", Ar(t.totals[d], i))
        ), u.append(m);
      }
      a.append(u);
    }
    if (o.show_intervals && t.outages.length) {
      const u = I("ul", void 0, "intervals");
      u.setAttribute("aria-label", i.intervals);
      for (const d of t.outages)
        u.append(I("li", this.intervalText(t, d)));
      a.append(u);
    } else o.show_intervals && t.totals && a.append(I("p", i.noOutages, "muted"));
    return a;
  }
  intervalText(t, e) {
    const o = t.end - t.start === 864e5 ? this.time : this.timeWithOffset, i = o.format(e.start), a = e.end === t.end ? "24:00" : o.format(e.end);
    return `${i}–${a} · ${Ar(e.end - e.start, this.labels)}`;
  }
  renderTimeline(t, e) {
    const r = I("div"), o = er("svg", {
      class: "track",
      viewBox: "0 0 1000 28",
      preserveAspectRatio: "none",
      role: "group",
      "aria-label": `${this.date.format(t.start)} · 00:00–24:00`
    }), i = I("p", void 0, "detail");
    i.hidden = !0;
    let a = null;
    function s(u) {
      i.textContent = u ?? "", i.hidden = !u;
    }
    for (const u of t.segments) {
      const d = er("rect", {
        x: this.position(t, u.start),
        y: 0,
        height: 28,
        width: this.position(t, u.end) - this.position(t, u.start),
        class: `segment ${u.type}`,
        tabindex: 0,
        role: "button",
        "aria-pressed": "false"
      }), m = `${this.labels[u.type]} · ${this.intervalText(t, u)}`;
      d.setAttribute("aria-label", m);
      const f = () => {
        const g = a?.rect === d;
        a?.rect.setAttribute("aria-pressed", "false"), a = g ? null : { rect: d, text: m }, d.setAttribute("aria-pressed", String(!g)), s(a?.text);
      };
      d.addEventListener("pointerenter", () => s(m)), d.addEventListener("pointerleave", () => s(a?.text)), d.addEventListener("focus", () => s(m)), d.addEventListener("blur", () => s(a?.text)), d.addEventListener("click", f), d.addEventListener("keydown", (g) => {
        (g.key === " " || g.key === "Enter") && (g.preventDefault(), f()), g.key === "Escape" && a && (a.rect.setAttribute("aria-pressed", "false"), a = null, s());
      }), o.append(d);
    }
    if (e) {
      const u = er("g", { "aria-hidden": "true" });
      for (const d of ["marker-halo", "marker"])
        u.append(
          er("line", { x1: 0, x2: 0, y1: 0, y2: 28, class: d })
        );
      o.append(u), this.marker = u;
    }
    const c = I("div", void 0, "axis");
    c.append(I("span", "00:00"));
    for (const { label: u, at: d } of Ds(
      t.date,
      this.controller.range.zone
    )) {
      if (d <= t.start || d >= t.end) continue;
      const m = I("span", u, "tick");
      m.style.left = `${this.position(t, d) / 10}%`, c.append(m);
    }
    return c.append(I("span", "24:00")), r.append(o, c, i), r;
  }
  position(t, e) {
    return 1e3 * (e - t.start) / (t.end - t.start);
  }
  tick(t = Date.now()) {
    if (!this.days?.length) return;
    if (t < this.days[0].start || t >= this.days[0].end) {
      this.controller.sync();
      return;
    }
    this.marker && this.marker.setAttribute(
      "transform",
      `translate(${this.position(this.days[0], t)} 0)`
    );
    const e = ks(this.days, t), r = this.controller.config.show_countdown && e ? ` · ${this.labels.remaining} ${Ar(e.at - t, this.labels, !0)}` : "", o = e ? `${this.labels.next}: ${this.date.format(e.at)}, ${this.timeWithOffset.format(e.at)} · ${this.labels[e.type]}${r}` : this.labels.nextUnknown;
    this.next.textContent !== o && (this.next.textContent = o);
  }
}
customElements.get("outage-schedule-card") || (customElements.define("outage-schedule-card", Ns), window.customCards ??= [], window.customCards.push({
  type: "outage-schedule-card",
  name: "Outage Schedule Card"
}));
